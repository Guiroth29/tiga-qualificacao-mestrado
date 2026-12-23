/* =========================================================================
   TIGA: conta opcional (login com Google) e fichas na nuvem.
   Fala com o Supabase só por REST, com fetch: nenhuma biblioteca.
   A URL e a chave abaixo são públicas por natureza; quem protege os dados é
   a regra por usuário (RLS) no banco. Nunca colocar chave secreta aqui.
   ========================================================================= */
const Cloud = (() => {
  'use strict';

  const URL_BASE = 'https://yoeaayltqieopguhxjwc.supabase.co';
  const KEY = 'sb_publishable_JMFIrGnqfFvSR-Xu9Jah1w_C9-8FB8o';
  const SESSION = 'tiga-web-session-v1';
  const PENDING = 'tiga-web-pending-v1'; // fichas da conta que ainda não chegaram ao servidor
  const VERIFIER = 'tiga-web-pkce-v1';   // sessionStorage: só durante a ida ao Google
  const TIMEOUT = 15000;

  let session = read(localStorage, SESSION);
  let cache = null;      // fichas da conta, só em memória
  let stale = true;
  let failed = false;    // a última leitura das fichas falhou
  let refreshing = null;
  let ended = () => {};  // chamado quando a sessão cai sem a pessoa pedir

  function read(area, key) {
    try { return JSON.parse(area.getItem(key)); } catch (_) { return null; }
  }
  function write(key, value) {
    try {
      if (value == null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) { return false; }
  }
  const fail = (kind, status) => Object.assign(new Error(kind), { kind, status });

  /* Aberto como arquivo, ou sem contexto seguro, não há login. */
  const possible = () => /^https?:$/.test(location.protocol) && !!window.crypto?.subtle;
  const user = () => (possible() && session?.user) || null;
  const uid = () => user()?.id || '';

  async function http(path, { method = 'GET', body, headers = {}, token } = {}) {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT);
    let res, text;
    try {
      res = await fetch(URL_BASE + path, {
        method,
        headers: {
          apikey: KEY,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
          ...headers
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: abort.signal
      });
      text = await res.text();
    } catch (_) {
      throw fail('net');
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) throw fail('http', res.status);
    try { return text ? JSON.parse(text) : null; } catch (_) { throw fail('http', res.status); }
  }

  /* --- Sessão ----------------------------------------------------------- */
  // Só aceita a foto se ela vier do próprio Google.
  const photoOf = url => /^https:\/\/[a-z0-9-]+\.googleusercontent\.com\/[^"'<>\s]+$/i.test(url || '') ? url : '';
  function keep(data) {
    const u = data.user || {};
    const meta = u.user_metadata || {};
    const before = session?.user?.id === u.id ? session.user : null;
    session = {
      access: data.access_token,
      refresh: data.refresh_token,
      expires: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      user: {
        id: String(u.id),
        email: String(u.email || ''),
        name: String(before?.name || meta.full_name || meta.name || ''),
        photo: photoOf(meta.avatar_url || meta.picture)
      }
    };
    write(SESSION, session);
  }
  function forget() {
    session = null;
    cache = null;
    stale = true;
    failed = false;
    write(SESSION, null);
  }

  async function renew() {
    // Outra aba pode já ter renovado: o refresh token só vale uma vez.
    const stored = read(localStorage, SESSION);
    if (stored && stored.refresh !== session?.refresh) {
      session = stored;
      if (session.expires - Date.now() > 60000) return;
    }
    if (!session) throw fail('auth');
    const used = session.refresh;
    try {
      const data = await http('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: used } });
      if (session?.refresh === used) keep(data);
    } catch (e) {
      if (![400, 401, 403].includes(e.status)) throw e;
      const now = read(localStorage, SESSION);
      if (now && now.refresh !== used) { session = now; return; }
      forget();
      ended();
      throw fail('auth');
    }
  }
  function refresh() {
    refreshing ||= renew().finally(() => { refreshing = null; });
    return refreshing;
  }
  /* Pedido em nome da pessoa: renova o token antes de vencer, ou uma vez no 401. */
  async function authed(path, opts = {}) {
    if (!session) throw fail('auth');
    if (session.expires - Date.now() < 60000) await refresh();
    try {
      return await http(path, { ...opts, token: session.access });
    } catch (e) {
      if (e.status !== 401 || !session) throw e;
      await refresh();
      return http(path, { ...opts, token: session.access });
    }
  }

  /* Quem entrou antes de o botão mostrar a foto: renova a sessão uma vez. */
  async function syncPhoto() {
    if (!session || session.user.photo !== undefined) return false;
    await refresh();
    return true;
  }

  /* --- Entrar e sair ---------------------------------------------------- */
  /* O botão só aparece quando o projeto tem o Google ligado. */
  async function googleOn() {
    if (!possible()) return false;
    try { return (await http('/auth/v1/settings'))?.external?.google === true; } catch (_) { return false; }
  }
  const base64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function signIn() {
    const verifier = base64url(crypto.getRandomValues(new Uint8Array(48)));
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    try { sessionStorage.setItem(VERIFIER, verifier); } catch (_) { throw fail('storage'); }
    const query = new URLSearchParams({
      provider: 'google',
      redirect_to: location.origin + location.pathname,
      code_challenge: base64url(new Uint8Array(hash)),
      code_challenge_method: 's256'
    });
    location.assign(`${URL_BASE}/auth/v1/authorize?${query}`);
  }
  /* Na volta do Google: limpa a URL e troca o code pela sessão.
     Devolve '' quando não há volta, 'ok' ou 'error'. */
  async function finishSignIn() {
    if (!possible()) return '';
    const url = new URL(location.href);
    const hash = new URLSearchParams(url.hash.slice(1));
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error') || hash.get('error');
    if (!code && !error) return '';
    for (const k of ['code', 'error', 'error_code', 'error_description']) url.searchParams.delete(k);
    if (hash.has('error')) url.hash = '';
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    let verifier = null;
    try { verifier = sessionStorage.getItem(VERIFIER); sessionStorage.removeItem(VERIFIER); } catch (_) { /* sem armazenamento */ }
    if (!verifier) return '';
    if (!code) return 'error';
    try {
      keep(await http('/auth/v1/token?grant_type=pkce', { method: 'POST', body: { auth_code: code, code_verifier: verifier } }));
      return 'ok';
    } catch (_) { return 'error'; }
  }
  async function signOut() {
    const token = session?.access;
    forget();
    // Encerra a sessão no servidor; sem rede, o token vence sozinho.
    if (token) await http('/auth/v1/logout?scope=local', { method: 'POST', token }).catch(() => {});
  }
  /* Outra aba entrou ou saiu. Devolve true quando a pessoa mudou. */
  function sync(e) {
    if (e.key !== SESSION && e.key !== null) return false;
    const before = uid();
    session = read(localStorage, SESSION);
    if (uid() === before) return false;
    cache = null;
    stale = true;
    return true;
  }

  /* --- Fichas ----------------------------------------------------------- */
  const text = v => (typeof v === 'string' ? v : '');
  const num = v => (Number.isFinite(v) ? v : undefined);
  /* O que vem do servidor é conferido antes de chegar às telas. */
  function clean(id, data) {
    if (!data || typeof data !== 'object' || !data.answers || typeof data.answers !== 'object') return null;
    const s = data.scores || {};
    return {
      id: String(id),
      fp: text(data.fp),
      createdAt: text(data.createdAt) || text(data.savedAt),
      savedAt: text(data.savedAt),
      projectName: text(data.projectName),
      otherModel: text(data.otherModel),
      components: text(data.components),
      study: typeof data.study === 'boolean' ? data.study : null,
      answers: data.answers,
      scores: { autonomy: num(s.autonomy), tech: num(s.tech), social: num(s.social), silence: num(s.silence) },
      badge: ['low', 'mid', 'high'].includes(data.badge) ? data.badge : 'mid'
    };
  }
  /* Fila local: { uid, items: { id: ficha } }. */
  function pending() {
    const box = read(localStorage, PENDING);
    return box?.uid === uid() && box.items ? box.items : {};
  }
  function setPending(items) {
    return write(PENDING, Object.keys(items).length ? { uid: uid(), items } : null);
  }
  function unqueue(id, savedAt) {
    const items = pending();
    if (!items[id] || (savedAt !== undefined && items[id].savedAt !== savedAt)) return;
    delete items[id];
    setPending(items);
  }
  /* Tira da fila tudo o que não foi enviado, seja de quem for. */
  function takePending() {
    const box = read(localStorage, PENDING);
    write(PENDING, null);
    return Object.values(box?.items || {});
  }
  const foreignPending = () => {
    const box = read(localStorage, PENDING);
    return !!box && box.uid !== uid();
  };

  function upsert(list, resolution) {
    const id = uid();
    return authed('/rest/v1/sheets?on_conflict=user_id,id', {
      method: 'POST',
      headers: { Prefer: `resolution=${resolution},return=minimal` },
      body: list.map(sheet => ({ user_id: id, id: sheet.id, data: sheet, updated_at: new Date().toISOString() }))
    });
  }
  /* Tenta enviar o que ficou na fila. Uma ficha recusada não segura as outras. */
  async function flush() {
    for (const sheet of Object.values(pending())) {
      try {
        await upsert([sheet], 'merge-duplicates');
        unqueue(sheet.id, sheet.savedAt);
        put(sheet);
      } catch (e) { if (e.kind !== 'http') return; }
    }
  }
  function put(sheet) {
    if (!cache) return;
    const i = cache.findIndex(x => x.id === sheet.id);
    if (i < 0) cache.unshift(sheet);
    else cache[i] = sheet;
  }
  async function load() {
    const who = uid();
    try {
      await flush();
      const rows = await authed('/rest/v1/sheets?select=id,data&order=updated_at.desc');
      if (who !== uid()) return;
      cache = (Array.isArray(rows) ? rows : []).map(r => clean(r.id, r.data)).filter(Boolean);
      stale = failed = false;
    } catch (_) { failed = true; }
  }
  const sheets = {
    async list() {
      if (stale || !cache) await load();
      const waiting = pending();
      const list = (cache || []).filter(x => !waiting[x.id]);
      return [...Object.values(waiting).map(x => ({ ...x, unsent: true })), ...list];
    },
    /* true: está na conta. 'pending': ficou guardada aqui. false: não deu. */
    async save({ unsent, ...sheet }) {
      try {
        await upsert([sheet], 'merge-duplicates');
        unqueue(sheet.id);
        put(sheet);
        return true;
      } catch (_) {
        if (!uid()) return false;
        return setPending({ ...pending(), [sheet.id]: sheet }) && 'pending';
      }
    },
    async remove(id) {
      try {
        await authed(`/rest/v1/sheets?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
      } catch (_) { return false; }
      unqueue(id);
      if (cache) cache = cache.filter(x => x.id !== id);
      return true;
    },
    /* Copia sem escrever por cima do que já está na conta. */
    async copy(list) {
      try {
        if (list.length) await upsert(list, 'ignore-duplicates');
        stale = true;
        return true;
      } catch (_) { return false; }
    },
    async removeAll() {
      try {
        await authed(`/rest/v1/sheets?user_id=eq.${encodeURIComponent(uid())}`, { method: 'DELETE' });
      } catch (_) { return false; }
      write(PENDING, null);
      cache = [];
      return true;
    }
  };

  /* --- Perfil e conta --------------------------------------------------- */
  /* null: a conta ainda não tem perfil, ou seja, é o primeiro acesso. */
  async function profile() {
    const rows = await authed('/rest/v1/profiles?select=name,role,institution');
    const row = rows?.[0];
    return row ? { name: text(row.name), role: text(row.role), institution: text(row.institution) } : null;
  }
  async function saveProfile({ name, role, institution }) {
    await authed('/rest/v1/profiles?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: { id: uid(), name, role, institution, updated_at: new Date().toISOString() }
    });
    if (session) { session.user.name = name; write(SESSION, session); }
  }
  async function deleteAccount() {
    await authed('/rest/v1/rpc/delete_my_account', { method: 'POST', body: {} });
    write(PENDING, null);
    forget();
  }

  return {
    syncPhoto,
    user, googleOn, signIn, finishSignIn, signOut, sync,
    sheets, profile, saveProfile, deleteAccount,
    takePending, foreignPending,
    waiting: () => Object.keys(pending()).length,
    loadFailed: () => failed,
    loaded: () => !!cache,
    invalidate() { stale = true; },
    onEnded(fn) { ended = fn; }
  };
})();
