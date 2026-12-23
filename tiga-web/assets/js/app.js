/* =========================================================================
   TIGA: formulário, pontuação e ficha
   ========================================================================= */
(() => {
  'use strict';

  const STORAGE = 'tiga-web-v1';
  const HISTORY = 'tiga-web-history-v1';
  const DRAFT = 'tiga-web-draft-v1'; // sessionStorage: vale só para esta aba
  const FORM_STEPS = [1, 2, 3, 4];
  const byName = (a, b) => (a.projectName || ui('histUntitled')).localeCompare(b.projectName || ui('histUntitled'), state.lang, { numeric: true, sensitivity: 'base' });
  const byDate = (a, b) => String(a.createdAt).localeCompare(String(b.createdAt));
  const SORTS = {
    newest: { key: 'sortNewest', by: (a, b) => byDate(b, a) },
    oldest: { key: 'sortOldest', by: byDate },
    az:     { key: 'sortAZ', by: byName },
    za:     { key: 'sortZA', by: (a, b) => byName(b, a) }
  };
  const SILENCE_IDS = FACETS.filter(f => f.options.some(o => o.silence)).map(f => f.id);
  const RING = 2 * Math.PI * 52;

  const ICONS = {
    clapper: '<path d="M3 9h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><path d="m3 9 4-6 4 6 4-6 4 6"/>',
    steering: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5v4M7 14.5l3-2M17 14.5l-3-2"/>',
    cursor: '<path d="M4 4l7 16 2.5-6.5L20 11z"/>',
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    box: '<path d="M3 8l9-5 9 5v11l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v11"/>',
    export: '<path d="M12 3v10"/><path d="m8 7 4-4 4 4"/><rect x="4" y="13" width="16" height="8" rx="1"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 9v5"/><path d="M12 17h.01"/>',
    signature: '<path d="M4 19c4-6 7-4 9 0 3-7 6-5 7 0"/><path d="M4 19h16"/>',
    balance: '<path d="M12 3v18"/><path d="M5 8h14"/><path d="M5 8l-3 6h6zM19 8l-3 6h6z"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6"/><circle cx="17" cy="9" r="2.5"/><path d="M21 20c0-2.8-2.2-5-5-5"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 14-5l2 2"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M4 20v-5h5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 10.6A3 3 0 0 0 13.4 13.4"/><path d="M7 7C4 9 2 12 2 12s4 7 10 7c1.7 0 3.2-.4 4.6-1.1M17 7.4C19.7 9 22 12 22 12s-1.3 2.3-3.5 4.2"/>',
    pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L3 18v3h3l6.1-6.1a4 4 0 0 0 5.6-5.6L16 11z"/>',
    handshake: '<path d="M8 13 4.5 9.5a2 2 0 0 1 0-3L7 4l5 5"/><path d="m16 13 3.5-3.5a2 2 0 0 0 0-3L17 4l-5 5"/><path d="M8 13c2 3 6 3 8 0"/>',
    robot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 8V5M9 13h.01M15 13h.01M9 17h6"/>',
    text: '<path d="M4 6h16M12 6v13M8 19h8"/>',
    sliders: '<path d="M4 6h16M4 12h10M4 18h13"/><circle cx="14" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    multi: '<rect x="3" y="4" width="8" height="8" rx="1"/><rect x="13" y="12" width="8" height="8" rx="1"/><path d="M14 8h4v4"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
    grain: '<circle cx="7" cy="7" r="1.4"/><circle cx="12" cy="5" r="1.2"/><circle cx="17" cy="8" r="1.4"/><circle cx="6" cy="13" r="1.2"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="14" r="1.2"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.2"/>',
    merge: '<path d="M8 4v6a4 4 0 0 0 4 4 4 4 0 0 0 4-4V4"/><path d="M12 14v6"/>',
    swap: '<path d="M7 7h11l-3-3"/><path d="M17 17H6l3 3"/>',
    dots: '<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.8.4-1.4 1-1.4 2v.2"/><path d="M12 17h.01"/>',
    sail: '<path d="M6 21h12"/><path d="M8 21V5l10 10H8"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2.5 2.5 0 0 0 0-5h-1"/><circle cx="7.5" cy="10" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',
    link: '<path d="M9 14l6-6"/><path d="M8 9H6a4 4 0 0 0 0 8h3"/><path d="M16 15h2a4 4 0 0 0 0-8h-3"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 15-5-4-8 8"/>',
    wave: '<path d="M3 12c2-6 3 6 5 0s3 6 5 0 3 6 5 0 3 6 5 0"/>',
    cube: '<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M12 13 4 7m8 6 8-6M12 13v10"/>',
    sparkle: '<path d="M12 3v4M12 17v4M4.5 7.5l2.8 2.8M16.7 16.7l2.8 2.8M3 12h4M17 12h4M4.5 16.5l2.8-2.8M16.7 7.3l2.8-2.8"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
    cloud: '<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11.3-1.8A4.5 4.5 0 0 0 7 18z"/>',
    shuffle: '<path d="M16 4h4v4"/><path d="m20 4-6 6"/><path d="M4 20l6-6"/><path d="M16 20h4v-4"/><path d="m20 20-5-5"/><path d="M4 4l5 5"/>',
    flicker: '<path d="M8 3v4M16 3v4M5 14h14M8 21v-4M16 21v-4"/><path d="M9 10h.01M15 10h.01"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>',
    stack: '<path d="M4 17h16M4 12h16M4 7h16"/>',
    grid: '<rect x="4" y="4" width="16" height="16"/><path d="M4 12h16M12 4v16"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c.6-.7 1.5-1 2.5-1s2 .4 2.5 1M9.5 14.5c.6.7 1.5 1 2.5 1s2-.4 2.5-1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/>',
    doc: '<path d="M7 3h8l5 5v13H7z"/><path d="M15 3v5h5M9 13h6M9 17h6"/>',
    ghost: '<path d="M8 20c1-1.5 2-1.5 4 0s3 1.5 4 0V10a4 4 0 0 0-8 0z"/><path d="M10 10h.01M14 10h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    half: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
    warn: '<path d="M12 3 2 20h20z"/><path d="M12 9v5"/><path d="M12 17h.01"/>'
  };

  const state = {
    lang: 'pt',
    theme: 'system',
    expert: false,
    view: 'home',
    step: 1,
    answers: {},
    projectName: '',
    otherModel: '',
    components: '',
    study: null,  // null = ainda sem escolha entre projeto e estudo
    sort: 'newest',
    sheetId: '',  // ficha guardada que estas respostas atualizam ao salvar
    error: false,
    open: null,   // exemplo ou ficha guardada em exibição: { kind, id }
    draft: null   // respostas da pessoa enquanto outra ficha está aberta
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function t(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.pt || obj.en || '';
  }
  /* Com a conta aberta, vale o texto com o sufixo Cloud, quando existe. */
  function ui(key) { return t(Cloud.user() && UI[`${key}Cloud`] || UI[key]); }
  function icon(name) {
    const d = ICONS[name] || ICONS.dots;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  }

  /* No localStorage ficam só as preferências e as fichas guardadas. Versões
     anteriores também gravavam ali as respostas em andamento, que reapareciam
     marcadas na classificação seguinte: esses campos são ignorados. */
  function load() {
    const read = (area, key) => { try { return JSON.parse(window[area].getItem(key)) || {}; } catch (_) { return {}; } };
    const prefs = read('localStorage', STORAGE);
    state.lang = prefs.lang || 'pt';
    state.theme = prefs.theme || 'system';
    state.expert = !!prefs.expert;
    state.sort = SORTS[prefs.sort] ? prefs.sort : 'newest';
    Object.assign(state, draftFrom(read('sessionStorage', DRAFT)));
  }
  function draftFrom(saved) {
    return {
      answers: normalize(saved.answers || {}),
      projectName: saved.projectName || '',
      otherModel: saved.otherModel || '',
      components: saved.components || '',
      sheetId: saved.sheetId || '',
      autoFamily: saved.autoFamily || '',
      study: typeof saved.study === 'boolean' ? saved.study : null
    };
  }
  /* Sem espaço ou com o armazenamento bloqueado, a ferramenta segue sem salvar. */
  function store(key, value, area = 'localStorage') {
    try { window[area].setItem(key, JSON.stringify(value)); return true; } catch (_) { return false; }
  }
  function currentDraft() {
    const { answers, projectName, otherModel, components, study, sheetId, autoFamily } = state;
    return { answers, projectName, otherModel, components, study, sheetId, autoFamily };
  }
  function persist() {
    store(STORAGE, { lang: state.lang, theme: state.theme, expert: state.expert, sort: state.sort });
    store(DRAFT, state.draft || currentDraft(), 'sessionStorage');
  }

  function fingerprint({ answers, projectName, otherModel, components }) {
    return JSON.stringify({ a: answers, n: projectName || '', o: otherModel || '', c: components || undefined });
  }
  /* Fichas deste navegador. Fichas antigas não tinham createdAt: vale a data em
     que foram guardadas. */
  const localSheets = {
    async list() {
      try {
        const list = JSON.parse(localStorage.getItem(HISTORY)) || [];
        return list.filter(x => x?.id).map(x => ({ ...x, createdAt: x.createdAt || x.savedAt }));
      } catch (_) { return []; }
    },
    /* Grava por cima quando o id já existe. Devolve false se não deu. */
    async save(sheet) {
      const list = await localSheets.list();
      const i = list.findIndex(x => x.id === sheet.id);
      if (i < 0) list.unshift(sheet);
      else list[i] = sheet;
      return store(HISTORY, list);
    },
    async remove(id) { return store(HISTORY, (await localSheets.list()).filter(x => x.id !== id)); }
  };
  /* O resto da tela só conhece estas três funções. Sem conta, as fichas ficam
     neste navegador; com conta, na nuvem (cloud.js). save devolve true, false,
     'pending' (sem rede, na fila) ou 'local' (a sessão acabou no caminho). */
  const sheets = {
    list: () => (Cloud.user() ? Cloud.sheets : localSheets).list(),
    async save(sheet) {
      if (!Cloud.user()) return localSheets.save(sheet);
      const done = await Cloud.sheets.save(sheet);
      if (done || Cloud.user()) return done;
      return await keepHere([sheet]) && 'local';
    },
    remove: id => (Cloud.user() ? Cloud.sheets : localSheets).remove(id)
  };
  /* Traz para este navegador o que não chegou à conta, sem escrever por cima
     de uma ficha local diferente com o mesmo id. */
  async function keepHere(list) {
    let ok = true;
    for (const { unsent, ...sheet } of list) {
      const clash = (await localSheets.list()).some(x => x.id === sheet.id && x.fp !== sheet.fp);
      ok = await localSheets.save(clash ? { ...sheet, id: newId() } : sheet) && ok;
    }
    return ok;
  }
  const newId = () => 'h-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  /* Atualiza a ficha de onde as respostas vieram; sem ela, ou com asNew, cria outra. */
  async function saveCurrentSheet(asNew) {
    const s = scores(state.answers);
    const list = await sheets.list();
    if (asNew && state.projectName) state.projectName = freeName(state.projectName, list);
    const fp = fingerprint(state);
    const old = asNew ? null : list.find(x => state.sheetId ? x.id === state.sheetId : x.fp === fp);
    const now = new Date().toISOString();
    const sheet = {
      // Sem rede a lista pode vir incompleta: a ficha de origem mantém o id.
      id: old?.id || (!asNew && state.sheetId) || newId(),
      fp,
      createdAt: old?.createdAt || now,
      savedAt: now,
      projectName: state.projectName,
      otherModel: state.otherModel,
      components: state.components,
      study: state.study,
      answers: JSON.parse(JSON.stringify(state.answers)),
      scores: s,
      badge: badgeOf(s)
    };
    const done = await sheets.save(sheet);
    if (!done) return false;
    state.sheetId = done === 'local' ? '' : sheet.id;
    persist();
    return done;
  }
  /* "Nome", "Nome (2)", "Nome (3)": para distinguir a cópia da original na lista. */
  function freeName(name, list) {
    const taken = new Set(list.map(x => x.projectName));
    const base = name.replace(/ \(\d+\)$/, '');
    let next = name;
    for (let n = 2; taken.has(next); n++) next = `${base} (${n})`;
    return next;
  }
  let saving = false;
  /* Botões de salvar, na ficha e no formulário. */
  async function pressSave(btn, asNew) {
    const gap = FORM_STEPS.find(n => !stepValid(n));
    if (gap) {
      if (gap !== state.step) goStep(gap);
      showMissing();
      return;
    }
    if (saving) return; // um segundo clique, com a rede lenta, criaria outra ficha
    saving = true;
    let done = false;
    try { done = await saveCurrentSheet(asNew); } finally { saving = false; }
    if (!done) { ask(ui('histFail')); return; }
    if (done === 'pending') ask(ui('cloudPending'));
    const place = Math.max(0, $$('#result-root .sheet-actions').indexOf(btn.closest('.sheet-actions')));
    if (state.view === 'form') showView('result');
    $$('#result-root .sheet-actions').forEach((bar, i) => { bar.innerHTML = actionsHTML(i > 0); });
    if (asNew && state.projectName) $('.project-kicker').textContent = state.projectName;
    const again = $$('#result-root [data-save]')[place];
    again.focus({ preventScroll: true });
    flash(again, 'histSaved', 'histUpdate');
  }

  /* Pergunta ou aviso dentro da página. Sem o texto do botão "yes", só avisa.
     Com a rede no meio, dois avisos podem chegar juntos: um espera o outro. */
  let asking = Promise.resolve();
  function ask(text, yes, danger, extra) {
    const run = asking.then(() => openAsk(text, yes, danger, extra));
    asking = run.catch(() => {});
    return run;
  }
  function openAsk(text, yes, danger, { no, more } = {}) {
    const box = $('#ask');
    $('#ask-text').textContent = text;
    $('#ask-more').hidden = !more;
    $('#ask-no').textContent = no || ui(yes ? 'cancel' : 'close');
    $('#ask-yes').textContent = yes || '';
    $('#ask-yes').hidden = !yes;
    $('#ask-yes').classList.toggle('btn-danger', !!danger);
    box.returnValue = '';
    box.showModal();
    return new Promise(done => box.addEventListener('close', () => done(box.returnValue === 'yes'), { once: true }));
  }

  /* Só leitura: cada pergunta com o que foi respondido, sem mexer na ficha. */
  async function openReview(ref) {
    const d = ref ? await sheetData(ref) : currentDraft();
    if (!d) return;
    const study = ref ? d.study : state.study;
    const rows = FACETS.map(facet => {
      const value = d.answers[facet.id];
      const ids = [].concat(value || []);
      const said = ids.map(id => {
        const o = optionOf(facet, id);
        const extra = study && STUDY_OPTIONS[facet.id]?.[id];
        return o ? t(extra?.label || o.label) : escapeAttr(id);
      });
      if (facet.id === 'baseModel' && d.otherModel) said.push(escapeAttr(d.otherModel));
      const question = t((study ? STUDY[facet.id] : facet).question);
      return `<div><dt>${question}</dt><dd>${said.length ? said.join('; ') : ui('notAnswered')}</dd></div>`;
    });
    if (d.components) rows.push(`<div><dt>${ui('componentsLabel')}</dt><dd>${escapeAttr(d.components)}</dd></div>`);
    $('#review-title').textContent = d.projectName ? `${ui('reviewTitle')}: ${d.projectName}` : ui('reviewTitle');
    $('#review-list').innerHTML = rows.join('');
    $('#review-close').textContent = ui('close');
    $('#review').showModal();
    $('#review-list').scrollTop = 0;
  }

  /* Exemplo e ficha guardada abrem por cima do rascunho, sem apagá-lo. */
  async function sheetData({ kind, id }) {
    if (kind === 'case') {
      const c = CASES.find(x => x.id === id);
      return c && { answers: { ...c.answers }, projectName: c.name, otherModel: '', components: '', study: true };
    }
    const item = (await sheets.list()).find(x => x.id === id);
    return item && draftFrom({ ...item, sheetId: id });
  }
  async function openSheet(ref, opts) {
    const data = await sheetData(ref);
    if (!data) return false;
    leaveSheet();
    state.draft = currentDraft();
    state.open = ref;
    Object.assign(state, data);
    showView('result', null, opts);
    return true;
  }
  function leaveSheet() {
    if (!state.open) return;
    Object.assign(state, state.draft);
    state.open = state.draft = null;
  }
  /* O rascunho da pessoa tem respostas que não estão em nenhuma ficha guardada? */
  async function unsaved() {
    const mine = state.draft || currentDraft();
    return hasAnswers(mine.answers)
      && !(await sheets.list()).some(x => x.id === mine.sheetId && x.fp === fingerprint(mine));
  }
  async function newForm() {
    if (await unsaved() && !await ask(ui('newConfirm'), ui('restart'), true)) return;
    startForm();
  }
  /* A ficha aberta, ou a indicada na lista, passa a ser o rascunho. Só pergunta
     antes quando isso apagaria respostas que ainda não foram guardadas. */
  async function editSheet(id) {
    const next = id ? await sheetData({ kind: 'hist', id }) : state.open && currentDraft();
    if (next) {
      if (await unsaved() && fingerprint(state.draft || currentDraft()) !== fingerprint(next)
        && !await ask(ui('adoptConfirm'), ui('next'))) return;
      leaveSheet();
      Object.assign(state, next);
      persist();
    }
    goStep(1);
  }
  async function deleteHistory(id) {
    const item = (await sheets.list()).find(x => x.id === id);
    const text = ui('histDeleteQ').replace('{name}', () => item.projectName || ui('histUntitled'));
    if (!await ask(text, ui('histDelete'), true)) return;
    if (!await sheets.remove(id)) { ask(ui('histDeleteFail')); return; }
    if (state.sheetId === id) { state.sheetId = ''; persist(); }
    await renderHistory(true);
    ($('.hist-card .btn') || $('#history-root .btn')).focus();
  }
  let renaming = '';  // ficha com o nome aberto para edição
  async function openRename(id) {
    renaming = id;
    await renderHistory();
    $('.hist-rename input')?.select();
  }
  async function closeRename(name) {
    const id = renaming;
    const item = (await sheets.list()).find(x => x.id === id);
    renaming = '';
    if (item && name != null && name !== item.projectName) {
      const next = { ...item, projectName: name, savedAt: new Date().toISOString() };
      next.fp = fingerprint(next);
      const done = await sheets.save(next);
      if (!done) ask(ui('histFail'));
      else {
        if (done === 'pending') ask(ui('cloudPending'));
        // Rascunho desta mesma ficha: sem isto, salvar traria o nome antigo de volta.
        if (state.sheetId === id) { state.projectName = name; persist(); }
      }
    }
    await renderHistory(true);
    $$('[data-hist-name]').find(b => b.dataset.histName === id)?.focus();
  }
  function formatWhen(iso) {
    try {
      return new Date(iso).toLocaleString(state.lang === 'en' ? 'en-GB' : 'pt-BR', {
        dateStyle: 'short', timeStyle: 'short'
      });
    } catch (_) { return iso; }
  }
  function getButtons(of) {
    return ['csv', 'xlsx'].map(type => `<button type="button" class="btn btn-quiet" data-get="${type}" data-of="${of}">${type === 'csv' ? 'CSV' : 'Excel'}</button>`).join('');
  }
  /* Com move, os cartões deslizam do lugar antigo para o novo. */
  async function renderHistory(move) {
    const root = $('#history-root');
    if (Cloud.user() && !Cloud.loaded()) root.innerHTML = `<p class="hist-empty">${ui('cloudLoading')}</p>`;
    const list = (await sheets.list()).sort(SORTS[state.sort].by);
    const notice = !Cloud.user()
      ? (googleReady ? `<div class="notice"><p>${ui('signInHint')}</p>
          <button type="button" class="btn btn-ghost" data-signin>${GOOGLE_ICON}${ui('signIn')}</button></div>` : '')
      : Cloud.loadFailed() ? `<div class="notice" data-level="warn" role="status"><p>${ui('cloudLoadFail')}</p>
          <button type="button" class="btn btn-ghost" data-retry>${ui('retry')}</button></div>`
      : Cloud.waiting() ? `<div class="notice" data-level="warn" role="status"><p>${ui('cloudWaiting').replace('{n}', Cloud.waiting())}</p>
          <button type="button" class="btn btn-ghost" data-retry>${ui('retry')}</button></div>` : '';
    const from = new Map(move && moving() ? $$('.hist-card', root).map(c => [c.dataset.id, c.getBoundingClientRect()]) : []);
    if (!list.length) {
      // Sem resposta do servidor, não dá para afirmar que a conta está vazia.
      root.innerHTML = `${notice}${Cloud.user() && Cloud.loadFailed() ? '' : `<p class="hist-empty">${ui('histEmpty')}</p>`}
        <button type="button" class="btn btn-primary" data-go="form">${ui('heroCta')}</button>`;
      markTerms();
      return;
    }
    const bar = list.length > 1 ? `<div class="hist-bar">
      <label class="hist-sort">${ui('sortBy')}
        <select class="text-input" id="hist-sort">${Object.entries(SORTS).map(([id, s]) => `<option value="${id}"${id === state.sort ? ' selected' : ''}>${ui(s.key)}</option>`).join('')}</select>
      </label>
      <div class="hist-get" role="group" aria-label="${ui('getAll')}"><span>${ui('getAll')}</span>${getButtons('all')}</div>
    </div>` : '';
    root.innerHTML = `${notice}${bar}<div class="hist-list">${list.map(item => {
      const name = item.projectName || ui('histUntitled');
      const id = escapeAttr(item.id);
      const badge = item.badge || 'mid';
      const sc = item.scores || {};
      const title = item.id === renaming ? `<form class="hist-rename">
          <input class="text-input" name="name" value="${escapeAttr(item.projectName || '')}" aria-label="${ui('histName')}" placeholder="${ui('histUntitled')}" autocomplete="off">
          <button class="btn btn-primary">${ui('save')}</button>
          <button type="button" class="btn btn-quiet" data-hist-name="">${ui('cancel')}</button>
        </form>` : `<div class="hist-top"><h3 data-raw>${escapeHtml(name)}</h3>
          <button type="button" class="icon-btn" data-hist-name="${id}" title="${ui('histRename')}" aria-label="${escapeAttr(`${ui('histRename')}: ${name}`)}">${icon('pencil')}</button></div>`;
      const [born, saved] = [item.createdAt, item.savedAt].map(formatWhen);
      const changed = saved !== born ? ` · ${ui('histChanged').replace('{d}', saved)}` : '';
      return `<article class="hist-card" data-id="${id}">
        ${title}
        <div class="hist-meta">
          ${item.unsent ? `<span class="tag tag-unsent">${ui('unsent')}</span>` : ''}
          <span class="tag">${ui(badge === 'low' ? 'badgeLow' : badge === 'high' ? 'badgeHigh' : 'badgeMid')}</span>
          <span class="tag">${ui('gaugeAutonomy')} ${sc.autonomy ?? '-'}</span>
          <span class="tag">${ui('gaugeTech')} ${sc.tech ?? '-'}</span>
          <span class="tag">${ui('gaugeSocial')} ${sc.social ?? '-'}</span>
        </div>
        <p class="hist-when">${ui('histCreated').replace('{d}', born)}${changed}</p>
        <div class="hist-foot">
          <button type="button" class="btn btn-primary" data-hist-open="${id}">${ui('histOpen')}</button>
          <button type="button" class="btn btn-ghost" data-review="${id}">${ui('histReview')}</button>
          <button type="button" class="btn btn-ghost" data-hist-edit="${id}">${ui('histEdit')}</button>
          <button type="button" class="btn btn-quiet" data-hist-del="${id}">${ui('histDelete')}</button>
        </div>
        <div class="hist-get" role="group" aria-label="${ui('getOne')}"><span>${ui('getOne')}</span>${getButtons(id)}</div>
      </article>`;
    }).join('')}</div>`;
    markTerms();
    for (const card of $$('.hist-card', root)) {
      const was = from.get(card.dataset.id);
      const now = card.getBoundingClientRect();
      if (was && (was.x !== now.x || was.y !== now.y)) {
        card.animate({ transform: [`translate(${was.x - now.x}px, ${was.y - now.y}px)`, 'none'] }, { duration: 420, easing: EASE });
      }
    }
  }

  function applyTheme() {
    const root = document.documentElement;
    if (state.theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', state.theme);
    const dark = state.theme === 'dark' || (state.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    // SVG não tem a propriedade .hidden: é preciso mexer no atributo.
    $('#icon-moon').toggleAttribute('hidden', dark);
    $('#icon-sun').toggleAttribute('hidden', !dark);
    flow.paint();
    const btn = $('#theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', dark ? ui('themeLight') : ui('themeDark'));
      btn.setAttribute('title', dark ? ui('themeLight') : ui('themeDark'));
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
  }

  function applyLang() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'pt-BR';
    document.title = `TIGA: ${ui('brandFull')}`;
    $$('[data-i18n]').forEach(el => { el.textContent = ui(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(el => {
      if (el.id === 'theme-toggle') return; // rótulo definido em applyTheme, conforme o estado
      el.setAttribute('aria-label', ui(el.dataset.i18nAria));
    });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = ui(el.dataset.i18nPlaceholder); });
    $$('[data-i18n-title]').forEach(el => { el.setAttribute('title', ui(el.dataset.i18nTitle)); });
    $$('.flag-btn').forEach(btn => { btn.setAttribute('aria-pressed', btn.dataset.lang === state.lang ? 'true' : 'false'); });
  }

  /* --- Conta ------------------------------------------------------------- */
  const GOOGLE_ICON = '<svg class="g-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.500-.2-2.3H12v4.3h5.900a5 5 0 0 1-2.2 3.300v2.800h3.6c2.100-2 3.3-4.800 3.3-8.1z"/><path fill="#34A853" d="M12 23c3 0 5.500-1 7.300-2.7l-3.6-2.8c-1 .7-2.300 1.1-3.700 1.1-2.9 0-5.300-1.9-6.2-4.5H2.100v2.800A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.100a6.6 6.600 0 0 1 0-4.2V7.100H2.1a11 11 0 0 0 0 9.800z"/><path fill="#EA4335" d="M12 5.400c1.6 0 3.100.6 4.200 1.600l3.2-3.100C17.500 2.1 15 1 12 1A11 11 0 0 0 2.100 7.100l3.700 2.8C6.700 7.300 9.100 5.4 12 5.4z"/></svg>';
  let googleReady = false;  // o projeto está com o login do Google ligado

  function renderAccountButton() {
    const btn = $('#account-btn');
    if (state.view === 'account') btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
    const me = Cloud.user();
    btn.hidden = !me && !googleReady;
    const name = me ? (me.name || me.email).trim() : '';
    const label = me ? `${ui('account')}: ${name}` : ui('signIn');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.innerHTML = me
      ? `<span class="acct-initial" data-raw>${escapeHtml([...name][0]?.toUpperCase() || '?')}</span><span class="acct-label" data-raw>${escapeHtml(name.split(/\s+/)[0])}</span>`
      : `${GOOGLE_ICON}<span class="acct-label">${ui('signIn')}</span><span class="acct-short">${ui('signInShort')}</span>`;
    if (me?.photo) {
      // A inicial fica até a foto carregar, e continua se ela falhar.
      const img = new Image();
      img.className = 'acct-photo';
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => btn.querySelector('.acct-initial')?.replaceWith(img);
      img.src = me.photo;
    }
  }
  async function askSignIn() {
    if (!await ask(ui('signInNote'), ui('signInGo'), false, { more: true })) return;
    persist();
    try { await Cloud.signIn(); } catch (_) { ask(ui('signInFail')); }
  }
  /* Entrou, saiu ou a sessão caiu: redesenha tudo o que depende disso. */
  function accountChanged() {
    profileForm = null;
    renderAccountButton();
    if (state.view === 'account' && !Cloud.user()) showView('home');
    else if (state.open?.kind === 'hist') showView('history');
    refresh();
    // Quem abriu o site já com a conta ainda não sabe se o botão deve voltar.
    if (!Cloud.user() && !googleReady) {
      Cloud.googleOn().then(on => {
        googleReady = on;
        renderAccountButton();
        if (state.view === 'history') renderHistory();
      });
    }
  }

  /* --- Perfil ------------------------------------------------------------ */
  const PROFILE_FIELDS = [['name', 'profName', 120, 'name'], ['role', 'profRole', 120, 'organization-title'], ['institution', 'profInstitution', 160, 'organization']];
  let profileForm = null;  // { uid, name, role, institution }, com o que foi digitado

  async function renderAccount() {
    const root = $('#account-root');
    const me = Cloud.user();
    if (!me) return;
    if (profileForm?.uid !== me.id) {
      root.innerHTML = `<p class="hist-empty" role="status">${ui('profLoading')}</p>`;
      let found;
      try { found = await Cloud.profile(); } catch (_) {
        // Sem ler o perfil, o formulário não abre: salvar apagaria o que há lá.
        root.innerHTML = `<div class="notice" data-level="warn" role="status"><p>${ui('profLoadFail')}</p>
          <button type="button" class="btn btn-ghost" data-profile-retry>${ui('retry')}</button></div>${accountActions(0)}`;
        return;
      }
      if (Cloud.user()?.id !== me.id) return;
      profileForm = { uid: me.id, role: '', institution: '', ...found, name: found?.name || me.name };
    }
    const mine = (await localSheets.list()).length;
    if (!profileForm) return;
    root.innerHTML = `
      <form class="profile-form" id="profile-form">
        <p class="profile-mail">${ui('profEmail')}: <strong data-raw>${escapeHtml(me.email)}</strong></p>
        ${PROFILE_FIELDS.map(([key, label, max, auto]) => `<div>
          <label class="field-label" for="prof-${key}">${ui(label)}</label>
          <input class="text-input" id="prof-${key}" name="${key}" maxlength="${max}" autocomplete="${auto}" value="${escapeAttr(profileForm[key])}">
        </div>`).join('')}
        <div class="account-row"><button class="btn btn-primary">${ui('save')}</button><span id="prof-status" role="status"></span></div>
      </form>${accountActions(mine)}`;
    markTerms();
  }
  function accountActions(mine) {
    return `<div class="account-block">
        <div class="account-row">
          ${mine ? `<button type="button" class="btn btn-ghost" data-copy-local>${ui('copyLocal').replace('{n}', mine)}</button>` : ''}
          <button type="button" class="btn btn-ghost" data-signout>${ui('signOut')}</button>
        </div>
      </div>
      <div class="account-block">
        <h2>${ui('dangerTitle')}</h2>
        <p>${ui('dangerBody')}</p>
        <div class="account-row">
          <button type="button" class="btn btn-ghost" data-delete-sheets>${ui('delSheets')}</button>
          <button type="button" class="btn btn-danger" data-delete-account>${ui('delAccount')}</button>
        </div>
        <p><button type="button" class="link-btn" data-go="privacy">${ui('privacyLink')}</button></p>
      </div>`;
  }
  async function saveProfile(form) {
    const status = $('#prof-status');
    const data = Object.fromEntries(PROFILE_FIELDS.map(([key]) => [key, form.elements[key].value.trim()]));
    status.textContent = ui('profSaving');
    try { await Cloud.saveProfile(data); } catch (_) {
      status.textContent = '';
      ask(ui('profFail'));
      return;
    }
    status.textContent = ui('profSaved');
    renderAccountButton();
  }
  async function deleteSheets() {
    if (!await ask(ui('delSheetsQ'), ui('delSheets'), true)) return;
    if (!await Cloud.sheets.removeAll()) { ask(ui('delFail')); return; }
    leaveSheet();
    state.sheetId = '';
    persist();
    ask(ui('delSheetsDone'));
  }
  async function deleteAccount() {
    if (!await ask(ui('delAccountQ'), ui('delAccount'), true)) return;
    leaveSheet();
    const saved = state.sheetId && !await unsaved();
    try { await Cloud.deleteAccount(); } catch (_) { ask(ui('delFail')); return; }
    if (saved) Object.assign(state, draftFrom({}));
    state.sheetId = '';
    persist();
    accountChanged();
    ask(ui('delAccountDone'));
  }
  /* Primeiro acesso (conta ainda sem perfil): oferece copiar as fichas daqui. */
  async function welcome() {
    let found;
    try { found = await Cloud.profile(); } catch (_) { return; }
    if (found) return;
    const mine = await localSheets.list();
    if (mine.length && await ask(ui('copyQ').replace('{n}', mine.length), ui('copyYes'), false, { no: ui('copyNo') })) {
      // Se a cópia falhar, o perfil não é criado e a oferta volta na próxima visita.
      if (!await copyLocal()) return;
    }
    try { await Cloud.saveProfile({ name: (Cloud.user()?.name || '').slice(0, 120), role: '', institution: '' }); } catch (_) { /* fica para depois */ }
  }
  async function copyLocal() {
    const done = await Cloud.sheets.copy((await localSheets.list()).map(({ unsent, ...s }) => s));
    if (state.view === 'history') await renderHistory();
    ask(ui(done ? 'copyDone' : 'copyError'));
    return done;
  }
  /* Ao sair, o rascunho que veio de uma ficha da conta não fica para trás. */
  async function releaseDraft() {
    leaveSheet();
    if (state.sheetId && !await unsaved()) Object.assign(state, draftFrom({}));
    state.sheetId = '';
    persist();
  }
  async function signOut() {
    if (Cloud.waiting()) { Cloud.invalidate(); await sheets.list(); } // última tentativa de envio
    const left = Cloud.waiting();
    if (!await ask(left ? ui('signOutPending').replace('{n}', left) : ui('signOutQ'), ui('signOut'))) return;
    await releaseDraft();
    const unsent = Cloud.takePending();
    Cloud.signOut();
    await keepHere(unsent);
    accountChanged();
  }
  async function sessionEnded() {
    await keepHere(Cloud.takePending());
    state.sheetId = '';
    persist();
    accountChanged();
    ask(ui('sessionEnded'));
  }
  async function startAccount() {
    Cloud.onEnded(sessionEnded);
    window.addEventListener('storage', e => { if (Cloud.sync(e)) accountChanged(); });
    window.addEventListener('online', async () => {
      if (!Cloud.user()) return;
      Cloud.invalidate();
      if (state.view === 'history') renderHistory();
      else if (Cloud.waiting()) await sheets.list();
    });
    renderAccountButton();
    if (await Cloud.finishSignIn() === 'error') ask(ui('signInFail'));
    // Fila de outra conta, ou de sessão que sumiu: vai para este navegador.
    if (!Cloud.user() || Cloud.foreignPending()) await keepHere(Cloud.takePending());
    if (Cloud.user()) {
      accountChanged();
      await welcome();
    } else {
      googleReady = await Cloud.googleOn();
      renderAccountButton();
      if (state.view === 'history') renderHistory();
    }
  }

  function facetsFor(step) { return FACETS.filter(f => f.step === step); }

  function selected(facet) {
    if (facet.multi) return state.answers[facet.id] || [];
    return state.answers[facet.id] || '';
  }
  function isChecked(facet, id) {
    const v = selected(facet);
    return facet.multi ? v.includes(id) : v === id;
  }

  function optionOf(facet, id) { return facet.options.find(o => o.id === id); }

  /* Regra em dois passos: primeiro se o tema foi discutido, depois o nível. */
  function gatedBlock(facet) {
    const gate = { ...facet.gate, ...(state.study && STUDY[facet.id].gate) };
    const value = state.answers[facet.id];
    const open = state.answers[`${facet.id}Gate`] === 'yes' || (!!value && value !== facet.gate.value);
    const closed = value === facet.gate.value;
    const choice = (id, checked) => `<label class="opt" data-multi="false">
      <input class="opt-input" type="radio" name="${facet.id}Gate" value="${id}" ${checked ? 'checked' : ''}>
      <span class="opt-inner"><span class="opt-mark">${icon('check')}</span><span class="opt-glyph">${icon(id === 'yes' ? 'check' : 'minus')}</span>
        <span><span class="opt-label">${ui(id)}</span><span class="opt-desc">${t(gate[id])}</span></span></span></label>`;
    return `<p class="field-label opts-title">${t(gate.question)}</p>`
      + choice('yes', open) + choice('no', closed)
      + (open ? `<hr class="opts-title"><p class="field-label opts-title">${t(gate.then)}</p>` + facet.options.filter(o => o.id !== facet.gate.value).map(o => optionCard(facet, o)).join('') : '');
  }

  function setGate(facet, choice) {
    state.answers[`${facet.id}Gate`] = choice;
    if (choice === 'no') state.answers[facet.id] = facet.gate.value;
    else if (state.answers[facet.id] === facet.gate.value) state.answers[facet.id] = '';
    persist();
  }

  /* Respostas salvas antes da v2 podiam ter vários gargalos. */
  function normalize(answers) {
    const out = { ...answers };
    if (Array.isArray(out.bottleneck)) out.bottleneck = out.bottleneck.slice(0, 2);
    if (Array.isArray(out.baseModel)) out.baseModel = out.baseModel.filter(m => m !== 'clip');
    return out;
  }

  function setRanked(facet, rank, id) {
    const [main, second] = state.answers[facet.id] || [];
    let next = rank === 0 ? [id, second] : [main, id];
    if (optionOf(facet, next[0])?.exclusive || next[0] === next[1]) next = [next[0]];
    state.answers[facet.id] = next.filter(Boolean);
    persist();
  }

  function rankedBlock(facet) {
    const [main, second] = state.answers[facet.id] || [];
    const card = (o, name, checked) => (o = worded(facet, o), `<label class="opt" data-multi="false">
      <input class="opt-input" type="radio" name="${name}" value="${o.id}" ${checked ? 'checked' : ''}>
      <span class="opt-inner"><span class="opt-mark">${icon('check')}</span><span class="opt-glyph">${icon(o.icon)}</span>
        <span><span class="opt-label">${t(o.label)}</span><span class="opt-desc">${t(o.desc || '')}</span></span></span></label>`);
    let html = `<p class="field-label opts-title">${ui('mainLabel')}</p>`
      + facet.options.map(o => optionCard(facet, o, { type: 'radio', checked: main === o.id })).join('');
    if (main && !optionOf(facet, main)?.exclusive) {
      html += `<p class="field-label opts-title">${ui('secondLabel')}</p>`
        + card({ id: '', label: UI.noSecond, icon: 'minus' }, `${facet.id}2`, !second)
        + facet.options.filter(o => o.id !== main && !o.exclusive).map(o => card(o, `${facet.id}2`, second === o.id)).join('');
    }
    return html;
  }

  function setAnswer(facet, id, on) {
    if (facet.multi) {
      let cur = [...(state.answers[facet.id] || [])];
      const opt = optionOf(facet, id);
      if (opt?.exclusive) {
        cur = on ? [id] : [];
      } else {
        cur = cur.filter(x => !optionOf(facet, x)?.exclusive);
        if (on) { if (!cur.includes(id)) cur.push(id); }
        else cur = cur.filter(x => x !== id);
      }
      state.answers[facet.id] = cur;
    } else {
      state.answers[facet.id] = on ? id : '';
    }
    persist();
  }

  /* Pelo nome da ferramenta dá para sugerir a tecnologia, a pergunta mais
     difícil. Vale só para projeto próprio: num estudo, conta o que ele declara. */
  const FAMILY_OF = { sd: 'diffusion', mj: 'diffusion', dalle: 'diffusion', video: 'diffusion', gpt: 'transformer' };
  function suggestFamily() {
    if (state.study) return;
    const kinds = [...new Set((state.answers.baseModel || []).map(id => FAMILY_OF[id]).filter(Boolean))];
    const next = kinds.length > 1 ? 'hybrid' : kinds[0] || '';
    const mine = state.answers.family && state.answers.family !== state.autoFamily;
    if (mine) return;
    state.answers.family = next;
    state.autoFamily = next;
    const family = FACETS.find(f => f.id === 'family');
    $$('.opt-input[name="family"]').forEach(i => { i.checked = i.value === next; });
    const note = $('#family-auto');
    if (note) note.hidden = !next;
    if (next && optionOf(family, next)) $('.opt-input[name="family"]')?.closest('.qblock')?.removeAttribute('data-missing');
  }

  function scoreOf(facet, answers) {
    if (facet.multi) {
      const ids = answers[facet.id] || [];
      const vals = ids.map(id => optionOf(facet, id)?.score).filter(v => v != null);
      if (!vals.length) return null;
      return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    }
    const s = optionOf(facet, answers[facet.id])?.score;
    return s == null ? null : s;
  }

  /* Temas de risco que ficaram sem tratamento. */
  function silentIds(answers) {
    return SILENCE_IDS.filter(id => optionOf(FACETS.find(f => f.id === id), answers[id])?.silence);
  }
  function scores(answers) {
    const autoF = FACETS.find(f => f.id === 'autonomy');
    const autonomy = scoreOf(autoF, answers) ?? 50;
    const techIds = ['family', 'output', 'infra', 'bottleneck'];
    const techVals = techIds.map(id => scoreOf(FACETS.find(f => f.id === id), answers)).filter(v => v != null);
    const tech = techVals.length ? Math.round(techVals.reduce((a, b) => a + b, 0) / techVals.length) : 50;
    const riskIds = ['authorship', 'bias', 'labor', 'reproducibility', 'perceptibility'];
    const riskVals = riskIds.map(id => scoreOf(FACETS.find(f => f.id === id), answers)).filter(v => v != null);
    const social = riskVals.length ? Math.round(riskVals.reduce((a, b) => a + b, 0) / riskVals.length) : 50;
    return { autonomy, tech, social, silence: silentIds(answers).length };
  }

  /* Os números dizem quanto, em palavras próprias e em uma cor só. Verde,
     amarelo e vermelho ficam para o nível de cada tema. */
  function sayOf(s, key) { return ui(`${key}Say${s[key] < 34 ? 0 : s[key] < 67 ? 1 : 2}`); }
  function badgeOf(s) {
    if (s.social < 35 && s.autonomy < 50) return 'low';
    if (s.social >= 62 || s.autonomy >= 90) return 'high';
    return 'mid';
  }
  /* Ações marcadas como feitas ficam neste navegador, só como um código:
     sem o nome do projeto nem as respostas. */
  const DONE = 'tiga-web-done-v1';
  function doneList() {
    try { const v = JSON.parse(localStorage.getItem(DONE)); return Array.isArray(v) ? v : []; } catch (_) { return []; }
  }
  function doneKey(answers, id, level) {
    let h = 5381;
    for (const ch of `${state.projectName || JSON.stringify(answers)}|${id}|${level}`) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
    return h.toString(36);
  }
  function setDone(key, on) {
    store(DONE, [...doneList().filter(k => k !== key), ...(on ? [key] : [])]);
  }
  /* Ficha de artigo não fala como se o projeto fosse de quem lê: usa o texto com
     final "Study", quando existe, e o que o estudo diz em cada tema. */
  function voice(key) { return state.study && UI[`${key}Study`] ? `${key}Study` : key; }
  function say(key) { return ui(voice(key)); }
  function topicText(v, key) {
    const own = state.study && STUDY_VERDICTS[v.id][key];
    return {
      why: t(own ? own.why : TOPIC_WHY[v.id][key]),
      body: own ? `${t(own.why)} ${t(own.so)}` : t(v.body[key]),
      action: own?.act || v.action[key]
    };
  }
  const ruleText = r => ({ title: r.title, body: r.body, ...(state.study && r.study) });

  let todoNow = [];
  let todoMore = '';  // aviso dos temas que não couberam nas três ações

  function levelLabel(lv) {
    return { ok: ui('levelOk'), warn: ui('levelWarn'), alert: ui('levelAlert') }[lv] || lv;
  }
  function formalValue(facet, answers, other = state.otherModel) {
    const v = answers[facet.id];
    const ids = facet.multi ? (v || []) : (v ? [v] : []);
    if (!ids.length) return ui('notAnswered');
    return ids.map(id => {
      const o = optionOf(facet, id);
      return o ? t(o.formal || o.label) : id;
    }).join('; ') + (facet.id === 'baseModel' && other ? `; ${other}` : '');
  }

  /* Uma ficha: uma linha por faceta, para comparar avaliadores lado a lado. */
  function sheetRows(d) {
    const row = (id, name, value) => [d.projectName, id, name, value];
    const rows = [['projeto', 'faceta_id', 'faceta', 'valor'],
      ...FACETS.map(f => row(f.id, t(f.formalName), formalValue(f, d.answers, d.otherModel)))];
    if (d.components) rows.push(row('components', ui('componentsLabel'), d.components));
    return rows;
  }
  /* Todas juntas: uma linha por ficha, com os índices e uma coluna por faceta. */
  function allRows(list) {
    const head = ['histName', 'colCreated', 'colChanged', 'gaugeAutonomy', 'gaugeTech', 'gaugeSocial', 'silenceTitle'].map(ui);
    return [[...head, ...FACETS.map(f => t(f.formalName)), ui('componentsLabel')], ...list.map(item => {
      const d = draftFrom(item);
      const r = scores(d.answers);
      return [d.projectName, new Date(item.createdAt), new Date(item.savedAt), r.autonomy, r.tech, r.social, r.silence,
        ...FACETS.map(f => formalValue(f, d.answers, d.otherModel)), d.components];
    })];
  }
  /* what: '' = ficha na tela, 'all' = todas as guardadas, ou o id de uma delas. */
  async function download(what, type) {
    const all = what === 'all';
    const data = all || !what ? state : await sheetData({ kind: 'hist', id: what });
    const rows = all ? allRows((await sheets.list()).sort(SORTS[state.sort].by)) : sheetRows(data);
    const slug = (all ? ui('histTitle') : data.projectName || 'ficha').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(type === 'xlsx' ? TABLES.xlsx(rows, 'TIGA') : TABLES.csv(rows));
    a.download = `tiga-${slug}.${type}`;
    a.click();
    // O Safari só começa a baixar depois do clique: revogar na hora cancelaria.
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  /* --- Movimento ---------------------------------------------------------
     O conteúdo nunca nasce escondido: cada bloco só fica transparente enquanto
     a própria animação roda, a partir do instante em que entra na janela. Sem
     suporte, com erro ou com movimento reduzido, a página aparece pronta. */
  const CALM = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.2, .8, .2, 1)';
  const BLOCKS = `.hero > *, .how-title, .how-lead, .how-cell, .what-is, .page-head, .about > *, .hist-card, .hist-empty,
    .step-head, .qblock, .result-head, .gauge, .caveat, .silence-box, .topics li, .result-block > :is(h2, .lead), .viz-card, .verdict,
    .rec, .case-card, .sheet, .built-block > :is(h2, h3, p), .funnel li, .facts > div, .stats li, .charts-group summary,
    .cycle li, .timeline li`;
  let watcher = null;
  function moving() { return !CALM.matches && 'IntersectionObserver' in window && !!Element.prototype.animate; }
  function slide(el, from, delay = 0, duration = 480) {
    el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration, delay, easing: EASE, fill: 'backwards' });
  }
  /* Gráficos: cada marca cresce a partir da própria base quando a linha ou o
     desenho entra na janela. */
  const GROW = [
    ['.hbars li, .mini-g', '.fill, .mini-track span', 'scaleX(0)'],
    ['.bars-svg', 'rect', 'scaleY(0)'],
    ['.map-svg', 'circle', 'scale(0)'],
    ['.gauge', '.gauge-ring .fill', 'rotate(-200deg)'],
    ['.dots', '[data-on]', 'scale(0)']
  ];
  const COUNT = '.gauge-num b, .mini-g .n, .silence-n, .built-block .num';
  function grow(el) {
    const found = GROW.find(([sel]) => el.matches(sel));
    if (found) $$(found[1], el).forEach((mark, i) => slide(mark, found[2], 120 + i * 45, 800));
    if (el.matches('.funnel li')) {
      el.animate({ transform: ['scaleX(0)', `scaleX(${el.style.getPropertyValue('--v')})`] }, { duration: 900, delay: 120, easing: EASE, fill: 'backwards', pseudoElement: '::before' });
    }
    if (el.matches(COUNT)) count(el);
  }
  /* Conta do zero até o número já escrito; o resto do texto não muda. */
  const counting = new Map();
  function count(el) {
    const text = el.textContent;
    const goal = parseInt(text, 10);
    if (!goal || /^\d+[.,]/.test(text) || counting.has(el)) return;
    const start = performance.now();
    counting.set(el, text);
    const tick = now => {
      if (!counting.has(el)) return;
      const p = Math.min(1, Math.max(0, (now - start) / 900));
      el.textContent = p < 1 ? text.replace(/^\d+/, Math.round(goal * (1 - (1 - p) ** 3))) : text;
      if (p < 1) requestAnimationFrame(tick);
      else counting.delete(el);
    };
    requestAnimationFrame(tick);
  }
  /* from: deslocamento inicial; os passos do formulário entram de lado. */
  function enter(scope, from = 'translateY(20px)') {
    watcher?.disconnect();
    if (!moving()) return;
    let i = 0;
    const play = el => {
      if (el.matches(BLOCKS)) slide(el, from, Math.min(i++, 8) * 55);
      grow(el);
    };
    watcher = new IntersectionObserver(entries => {
      i = 0;
      entries.filter(e => e.isIntersecting).forEach(e => { watcher.unobserve(e.target); play(e.target); });
    });
    // O que já está na janela começa agora: esperar o aviso do observador
    // mostraria o bloco pronto por um quadro antes de ele entrar.
    const now = [];
    for (const el of $$([BLOCKS, COUNT, ...GROW.map(g => g[0])].join(), scope)) {
      const r = el.getBoundingClientRect();
      if (r.width && r.top < innerHeight && r.bottom > 0) now.push(el);
      else watcher.observe(el);
    }
    now.forEach(play);
  }
  /* Impressão mostra o estado final, sem esperar nem começar animação. */
  function settle() {
    watcher?.disconnect();
    counting.forEach((text, el) => { el.textContent = text; });
    counting.clear();
    document.getAnimations?.().forEach(a => { try { a.finish(); } catch (_) { a.cancel(); } });
  }

  /* --- Fundo fluido -------------------------------------------------------
     Manchas de cor que se dobram umas nas outras e correm com a rolagem. São
     cerca de 6 mil pixels por quadro, sem biblioteca. Parado com movimento
     reduzido ou aba oculta. Na tela de toque a deriva é mais rápida, porque a
     tela estreita mostra só uma fatia das formas e o movimento quase sumia. */
  const flow = (() => {
    const canvas = $('#flow');
    const pen = canvas.getContext('2d');
    const TOUCH = matchMedia('(pointer: coarse)');
    let img, colors, frame = 0, last = 0, time = 0, pos = 0;
    const goal = () => scrollY * .0011;
    const soft = (lo, hi, v) => { const x = Math.min(1, Math.max(0, (v - lo) / (hi - lo))); return x * x * (3 - 2 * x); };
    function draw() {
      const { width: w, height: h, data } = img;
      const [base, one, two, three] = colors;
      const { sin } = Math;
      for (let j = 0, k = 0; j < h; j++) {
        for (let i = 0; i < w; i++, k += 4) {
          // Coordenadas pela altura da tela: as formas têm o mesmo tamanho em pé ou deitada.
          const x = i / h * 1.5, y = j / h * 1.5 + pos;
          let u = x + .55 * sin(y * 1.9 + time * .23 + 1.3) + .3 * sin(y * .8 - pos * .9);
          let v = y + .55 * sin(x * 1.7 - time * .19) + .25 * sin(u * 2.3 + pos * 1.4);
          u += .32 * sin(v * 2.9 + time * .17);
          v += .32 * sin(u * 2.4 - time * .21);
          const a = soft(.42, .95, .5 + .5 * sin(u * 1.7 + v * 1.2));
          const b = soft(.5, 1, .5 + .5 * sin(u * 1.3 - v * 1.9 + 2));
          const c = soft(.72, 1, .5 + .5 * sin(v * 1.5 - u * .9 + 4)) * .85;
          for (let n = 0; n < 3; n++) {
            let q = base[n] + (one[n] - base[n]) * a;
            q += (two[n] - q) * b;
            data[k + n] = q + (three[n] - q) * c;
          }
          data[k + 3] = 255;
        }
      }
      pen.putImageData(img, 0, 0);
    }
    function tick(now) {
      frame = 0;
      const gap = goal() - pos;
      const scrolling = Math.abs(gap) > .0005;
      // Sem rolagem, a deriva é lenta: 30 quadros por segundo bastam.
      if (scrolling || now - last > 32) {
        const dt = Math.min(now - last, 60) / 1000;
        pos += gap * Math.min(1, dt * 5);
        time += dt * (TOUCH.matches ? 2.2 : 1);
        last = now;
        draw();
      }
      wake();
    }
    function wake() {
      if (img && !frame && !CALM.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function paint() {
      if (!pen) return;
      const css = getComputedStyle(document.documentElement);
      colors = ['--ground', '--flow-1', '--flow-2', '--flow-3'].map(name => {
        const hex = css.getPropertyValue(name).trim();
        return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
      });
      const ratio = (innerWidth || 1) / (innerHeight || 1);  // zero dentro de moldura oculta
      const h = Math.round(Math.min(150, Math.max(30, Math.sqrt(6000 / ratio))));
      const w = Math.round(6000 / h);
      if (img?.width !== w || img?.height !== h) {
        canvas.width = w;
        canvas.height = h;
        img = pen.createImageData(w, h);
      }
      draw();
      wake();
    }
    addEventListener('resize', paint);
    addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    CALM.addEventListener('change', wake);
    return { paint };
  })();

  /* --- Home extras ----------------------------------------------------- */
  function renderHow() {
    $('#how-grid').innerHTML = HOW_STEPS.map(s => `
      <article class="how-cell">
        <div class="how-top"><span class="q-icon">${icon(s.icon)}</span><span class="n">${s.n}</span></div>
        <h3>${t(s.title)}</h3>
        <p>${t(s.body)}</p>
      </article>`).join('');
  }
  function renderResume() { $('#hero-resume').hidden = !hasAnswers(state.answers); }
  function renderSample() {
    const c = CASES.find(x => x.id === 'magicvfx') || CASES[0];
    const s = scores(c.answers);
    $('#sample-card').innerHTML = `
      <div class="sample-head">
        <div>
          <p class="eyebrow">${ui('sampleLabel')}</p>
          <p class="sample-name">${c.name}</p>
          <p class="sample-note">${t(c.note)}</p>
        </div>
      </div>
      <div class="sample-body">
        <p class="sample-verdict" data-level="${badgeOf(s)}">${ui('sampleResult')}: <strong>${ui({ low: 'badgeLow', mid: 'badgeMid', high: 'badgeHigh' }[badgeOf(s)])}</strong></p>
        <div class="mini-gauges">
          ${[[s.autonomy, 'gaugeAutonomy'], [s.tech, 'gaugeTech'], [s.social, 'gaugeSocial']].map(([n, key]) => `<div class="mini-g">
            <div class="n">${n}</div><div class="l">${ui(key)}</div>
            <div class="mini-track"><span style="--v:${n}"></span></div></div>`).join('')}
        </div>
        <div class="sample-chips">
          ${[['stage', 'sampleStage'], ['autonomy', 'sampleRole'], ['output', 'sampleOutput']].map(([id, key]) => `<span class="tag">${ui(key)}: ${formalValue(FACETS.find(f => f.id === id), c.answers)}</span>`).join('')}
        </div>
        <p class="sample-note">${ui('sampleNote')}</p>
      </div>
      <div class="sample-foot">
        <button type="button" class="btn btn-ghost" data-example="${c.id}">${ui('openCase')}</button>
      </div>`;
  }

  /* --- Glossário --------------------------------------------------------
     Painel ao lado da página, não uma tela: fica aberto ao trocar de tela e de
     idioma. Só no celular ele cobre tudo, e aí a página de trás fica inerte. */
  const GLOSS_COVERS = matchMedia('(max-width: 40rem)');
  const plain = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  let glossHit = -1;       // termo aberto a partir de um texto
  let glossOpener = null;  // palavra clicada, para devolver o foco ao fechar
  function renderGloss() {
    const q = plain($('#gloss-search').value.trim());
    const hits = GLOSSARY.map((g, i) => ({ i, term: t(g.term), def: t(g.def) }))
      .filter(g => plain(`${g.term} ${g.def}`).includes(q))
      .sort((a, b) => a.term.localeCompare(b.term, state.lang));
    $('#gloss-list').innerHTML = hits.map(g => `
      <div class="gloss-item" data-i="${g.i}" tabindex="-1"${g.i === glossHit ? ' data-hit' : ''}><dt>${g.term}</dt><dd>${g.def}</dd></div>`).join('');
    $('#gloss-empty').textContent = hits.length ? '' : ui('glossNone');
  }
  function glossOpen() { return 'gloss' in document.documentElement.dataset; }
  function syncGloss() { $('#page').inert = glossOpen() && GLOSS_COVERS.matches; }
  function toggleGloss(open) {
    const hadFocus = $('#gloss-panel').contains(document.activeElement);
    // O painel estreita a página e reflui o texto: a palavra clicada fica onde estava.
    const word = glossOpener?.isConnected ? glossOpener : null;
    const top = word?.getBoundingClientRect().top;
    document.documentElement.toggleAttribute('data-gloss', open);
    if (word && top > 0 && top < innerHeight) scrollBy({ top: word.getBoundingClientRect().top - top, behavior: 'instant' });
    $('#gloss-toggle').setAttribute('aria-expanded', open);
    syncGloss();
    // No celular, focar a busca abriria o teclado por cima dos termos.
    if (open) $(GLOSS_COVERS.matches ? '#gloss-close' : '#gloss-search').focus({ preventScroll: true });
    else {
      if (hadFocus) (word || $('#gloss-toggle')).focus({ preventScroll: true });
      glossOpener = null;
      glossHit = -1;
      renderGloss();
    }
  }
  /* No celular o painel cobriria a tela toda: a palavra abre um cartão junto dela,
     que rola com a página e se fecha quando sai da vista. */
  const PHONE = matchMedia('(max-width: 44rem)');
  let pop = null;
  function closeTermPop(refocus) {
    if (!pop) return;
    const { el, word, watch } = pop;
    pop = null;
    watch.disconnect();
    el.remove();
    if (refocus && word.isConnected) word.focus({ preventScroll: true });
  }
  function openTermPop(word) {
    closeTermPop();
    const g = GLOSSARY[+word.dataset.term];
    const el = document.createElement('div');
    el.className = 'term-pop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-labelledby', 'term-pop-title');
    el.innerHTML = `<button type="button" class="term-pop-close" aria-label="${ui('glossCardClose')}">&times;</button>
      <p class="term-pop-title" id="term-pop-title">${t(g.term)}</p><p>${t(g.def)}</p>`;
    document.body.append(el);
    // Abaixo da palavra; acima quando embaixo não couber (há a barra de botões).
    const r = word.getBoundingClientRect(), h = el.offsetHeight;
    const above = r.bottom + h + 96 > innerHeight && r.top - h - 8 > 0;
    el.style.top = `${scrollY + (above ? r.top - h - 8 : r.bottom + 8)}px`;
    let seen = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) seen = true;
      else if (seen) closeTermPop();
    });
    watch.observe(el);
    pop = { el, word, watch };
    el.querySelector('button').focus({ preventScroll: true });
  }

  /* Abre o painel já no termo da palavra clicada, rolado e destacado. */
  function openTerm(word) {
    if (PHONE.matches) { openTermPop(word); return; }
    const was = glossOpen();
    glossOpener = word;
    glossHit = +word.dataset.term;
    $('#gloss-search').value = '';
    renderGloss();
    if (!was) toggleGloss(true);
    const item = $('.gloss-item[data-hit]');
    const list = $('.gloss-body');
    list.scrollTo({
      top: list.scrollTop + item.getBoundingClientRect().top - list.getBoundingClientRect().top - 12,
      behavior: was && moving() ? 'smooth' : 'instant'
    });
    item.focus({ preventScroll: true });
  }

  /* --- Termos clicáveis --------------------------------------------------
     Depois de desenhar a tela, a primeira vez que cada termo do glossário
     aparece em um bloco vira um atalho. Só mexe em nós de texto prontos, então
     nada do que a pessoa digitou é lido como HTML. */
  const TERM_BLOCK = `.qblock, .step-head, .result-head, .gauge, .caveat, .silence-box, .viz-card, .verdict, .rec, .case-card,
    .sheet, .hero > *, .how-cell, .what-is, .hist-card, .about, .built-block, .page-head, .result-block`;
  const TERM_SKIP = 'button, a, input, summary, svg, h1, legend, .term, .num, [data-raw]';
  const termIndex = {};
  function terms() {
    return termIndex[state.lang] ||= (() => {
      const ids = new Map(GLOSSARY.flatMap((g, i) => g.match[state.lang].map(w => [w.toLowerCase(), i])));
      const words = [...ids.keys()].sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
      return { ids, find: new RegExp(`(^|[^\\p{L}\\p{N}-])(${words.join('|')})(?![\\p{L}\\p{N}])`, 'giu') };
    })();
  }
  function markTerms() {
    if (pop && !pop.word.isConnected) closeTermPop();
    const { ids, find } = terms();
    const seen = new Map();
    const blockOf = el => el.closest(TERM_BLOCK) || el.closest('.view');
    const seenIn = block => seen.get(block) || seen.set(block, new Set($$('.term', block)
      .filter(w => blockOf(w) === block).map(w => +w.dataset.term))).get(block);
    const texts = [];
    const walk = document.createTreeWalker($('.view:not([hidden])'), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const node = walk.currentNode;
      if (node.data.trim() && !node.parentElement.closest(TERM_SKIP)) texts.push(node);
    }
    // Os textos do modo técnico podem estar ocultos: a vez deles vem depois.
    const expert = node => !!node.parentElement.closest('.expert-only');
    for (let node of texts.sort((a, b) => expert(a) - expert(b))) {
      const used = seenIn(blockOf(node.parentElement));
      find.lastIndex = 0;
      for (let m; (m = find.exec(node.data));) {
        const id = ids.get(m[2].toLowerCase());
        if (used.has(id)) continue;
        used.add(id);
        const word = document.createElement('span');
        word.className = 'term';
        word.dataset.term = id;
        word.tabIndex = 0;
        word.setAttribute('role', 'button');
        word.title = `${t(GLOSSARY[id].def)} (${ui('glossTerm')})`;
        const rest = node.splitText(m.index + m[1].length).splitText(m[2].length);
        word.textContent = m[2];
        rest.previousSibling.replaceWith(word);
        node = rest;
        find.lastIndex = 0;
      }
    }
  }

  function renderAbout() {
    $('#about-root').innerHTML = `
      <p class="lead">${t(ABOUT.lead)}</p>
      <p>${t(ABOUT.p1)}</p>
      <p>${t(ABOUT.p2)}</p>
      <p><a href="https://doi.org/10.5753/webmedia.2026.29899" target="_blank" rel="noopener">${ui('paperLink')}: 10.5753/webmedia.2026.29899</a></p>
      <p><button type="button" class="btn btn-ghost" data-go="built">${ui('navBuilt')}</button></p>
      <p class="about-credit">${t(ABOUT.author)}</p>`;
  }

  function renderContact() {
    $('#contact-root').innerHTML = `
      <p class="lead">${t(CONTACT.lead)}</p>
      <dl class="contact-list">${CONTACT.items.map(c => `
        <div><dt>${t(c.label)}</dt><dd><a href="${c.href}"${c.href.startsWith('https:') ? ' target="_blank" rel="noopener"' : ''}>${c.text}</a></dd></div>`).join('')}
      </dl>`;
  }

  function renderPrivacy() {
    $('#privacy-root').innerHTML = `
      <p class="lead">${t(PRIVACY.lead)}</p>
      ${PRIVACY.blocks.map(b => `<h2>${t(b.title)}</h2><p>${t(b.body)}</p>`).join('')}`;
  }

  /* --- Como a TIGA foi construída --------------------------------------- */
  function renderBuilt() {
    const B = BUILT;
    // Na tela estreita os gráficos somam muita rolagem: só o primeiro grupo abre sozinho.
    const narrow = $('#page').clientWidth < 640;
    const facetName = id => t(FACETS.find(f => f.id === id).formalName);
    const section = (id, title, html) => `<section class="built-block" id="${id}" tabindex="-1"><h2>${title}</h2>${html}</section>`;

    const survey = `<p>${t(B.survey.body)}</p>
      <ol class="funnel">${B.survey.funnel.map(f => `<li style="--v:${f.n / B.survey.funnel[0].n}">
        <strong class="num">${f.n}</strong><span>${t(f.label)}</span></li>`).join('')}</ol>
      <dl class="facts">${B.survey.facts.map(f => `<div><dt>${t(f.k)}</dt><dd>${t(f.v)}</dd></div>`).join('')}</dl>`;

    const chart = c => `<article class="viz-card">
      <h4>${t(c.title)}</h4>
      <ul class="hbars">${c.rows.map(([n, label, rest]) => `<li${rest ? ' data-rest' : ''} title="${ui('builtOf').replace('{n}', n).replace('{total}', B.total)} (${Math.round(100 * n / B.total)}%)">
        <span class="k">${t(label)}</span><span class="n">${n}</span>
        <span class="track"><span class="fill" style="--v:${n / B.total}"></span></span></li>`).join('')}</ul>
    </article>`;
    const findings = `<ul class="stats">${B.findings.top.map(s => `<li><strong class="num">${s.n}</strong><span>${t(s.label)}</span></li>`).join('')}</ul>
      <p>${t(B.findings.note)}</p>
      ${B.findings.groups.map((g, i) => `<details class="charts-group"${narrow && i ? '' : ' open'}><summary>${ui(g.dim)}</summary><div class="charts">${g.charts.map(chart).join('')}</div></details>`).join('')}`;

    const structure = `<p>${t(B.structure.body)}</p>
      <ol class="cycle">${B.structure.steps.map((s, i) => `<li><span class="n">${i + 1}</span><div><h3>${t(s.title)}</h3><p>${t(s.body)}</p></div></li>`).join('')}</ol>
      <h3>${t(B.structure.outcome)}</h3>
      <div class="dims">${[['operational', 'dimOp'], ['technical', 'dimTe'], ['risk', 'dimRi']].map(([dim, key]) => `<article class="viz-card">
        <h4>${ui(key)}</h4><ul>${FACETS.filter(f => f.dim === dim).map(f => `<li>${t(f.formalName)} <small>${t(FACET_PLAIN[f.id])}</small></li>`).join('')}</ul></article>`).join('')}</div>`;

    const paper = `<p>${t(B.paper.body)}</p>
      <article class="viz-card paper" data-raw>
        <h3 lang="en">${B.paper.name}</h3>
        <p>${B.paper.ref}</p>
        <a class="btn btn-primary" href="https://doi.org/${B.paper.doi}" target="_blank" rel="noopener">${t(B.paper.open)}</a>
        <span class="doi">DOI ${B.paper.doi}</span>
      </article>`;

    const trial = `<p>${t(B.trial.body)}</p>
      <ul class="stats">${B.trial.stats.map(s => `<li><strong class="num">${t(s.n)}</strong><span>${t(s.label)}</span></li>`).join('')}</ul>
      <p>${t(B.trial.limits)}</p>
      <h3>${t(B.trial.facetsTitle)}</h3>
      <ul class="agree viz-card">${Object.entries(B.trial.equal).map(([id, n]) => `<li><span>${facetName(id)}</span>
        <span class="dots" aria-hidden="true">${[1, 2, 3].map(i => `<i${i <= n ? ' data-on' : ''}></i>`).join('')}</span><span class="n">${n}/3</span></li>`).join('')}</ul>
      <h3>${t(B.trial.changesTitle)}</h3>
      <p>${t(B.trial.changesBody)}</p>
      <div class="changes">${B.trial.changes.map(c => `<article class="viz-card"><h4>${facetName(c.id)}</h4>
        <dl><dt>${t(B.trial.before)}</dt><dd>${t(c.before)}</dd><dt>${t(B.trial.after)}</dt><dd>${t(c.after)}</dd></dl></article>`).join('')}</div>`;

    const status = `<ol class="timeline">${B.status.items.map(s => `<li data-state="${s.state}">
      <span class="tag">${t(B.status[s.state])}</span><h3>${t(s.title)}</h3>${s.body ? `<p>${t(s.body)}</p>` : ''}</li>`).join('')}</ol>`;

    const html = { levantamento: [B.survey, survey], achados: [B.findings, findings], estrutura: [B.structure, structure],
      artigo: [B.paper, paper], experimento: [B.trial, trial], situacao: [B.status, status] };
    $('#built-root').innerHTML = `
      <div class="page-head">
        <h1>${ui('navBuilt')}</h1>
        <p class="lead">${t(B.lead)}</p>
      </div>
      <nav class="built-nav" aria-label="${ui('builtNav')}"><ol>${B.nav.map(n => `<li><a href="#${n.id}">${t(n.label)}</a></li>`).join('')}</ol></nav>
      ${B.nav.map(n => section(n.id, t(html[n.id][0].title), html[n.id][1])).join('')}`;
  }

  /* --- Form ------------------------------------------------------------ */
  function renderStepper() {
    const track = $('#stepper');
    // Os itens ficam no lugar entre um passo e outro, para a barra correr em vez de saltar.
    if (!track.children.length) {
      track.innerHTML = STEPS.map(s => `<li class="stepper-item">
        <div class="stepper-bar"></div>
        <div class="stepper-label"><span class="stepper-num">${s.n}</span><span class="stepper-text"></span></div>
      </li>`).join('');
    }
    STEPS.forEach((s, i) => {
      const li = track.children[i];
      const current = s.n === state.step;
      li.dataset.state = s.n < state.step ? 'done' : current ? 'current' : 'todo';
      if (current) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
      li.style.setProperty('--p', s.n < state.step ? 1 : current ? Math.max(.08, stepShare(s.n)) : 0);
      $('.stepper-text', li).textContent = t(s.label);
    });
  }
  /* Parte das perguntas obrigatórias do passo que já tem resposta. */
  function stepShare(step) {
    const done = facetsFor(step).filter(f => f.required).map(answered);
    if (step === 1) done.push(state.study !== null);
    return done.filter(Boolean).length / done.length;
  }

  /* No modo estudo, troca rótulo e descrição pela versão em terceira pessoa. */
  function worded(facet, opt) {
    return state.study ? { ...opt, ...STUDY_OPTIONS[facet.id]?.[opt.id] } : opt;
  }

  function optionCard(facet, opt, as) {
    opt = worded(facet, opt);
    const type = as?.type || (facet.multi ? 'checkbox' : 'radio');
    const checked = (as ? as.checked : isChecked(facet, opt.id)) ? 'checked' : '';
    const formal = opt.formal
      ? `<span class="tag">${ui('formalLabel')}: ${t(opt.formal)}</span>` : '';
    return `<label class="opt" data-multi="${type === 'checkbox'}">
      <input class="opt-input" type="${type}" name="${facet.id}" value="${opt.id}" ${checked}>
      <span class="opt-inner">
        <span class="opt-mark">${icon('check')}</span>
        <span class="opt-glyph">${icon(opt.icon)}</span>
        <span>
          <span class="opt-label">${t(opt.label)}</span>
          <span class="opt-desc">${t(opt.desc)}</span>
          ${formal ? `<span class="opt-foot expert-only">${formal}</span>` : ''}
        </span>
      </span>
    </label>`;
  }

  function errorNote(id) {
    return `<p class="q-error" id="err-${id}">${icon('alert')}<span>${ui('required')}</span></p>`;
  }

  function questionBlock(facet) {
    const ask = state.study ? STUDY[facet.id] : facet;
    const cols = facet.options.length > 3 ? 2 : 1;
    const hintBits = [
      facet.required ? '' : `<span class="tag">${ui('optional')}</span>`,
      // A pergunta das etapas já diz "marque todas" na própria dica.
      facet.multi && !facet.ranked && facet.id !== 'stage' ? `<span class="tag">${ui('multiHint')}</span>` : ''
    ].join('');
    const other = facet.allowOther ? `
      <div class="other-field">
        <label class="field-label" for="other-${facet.id}">${ui('otherLabel')}</label>
        <input class="text-input" id="other-${facet.id}" data-other="${facet.id}" value="${escapeAttr(state.otherModel)}" placeholder="${ui('otherPh')}">
        <label class="field-label" for="components">${ui('componentsField')}</label>
        <input class="text-input" id="components" value="${escapeAttr(state.components)}" placeholder="${ui('componentsPh')}">
      </div>` : '';
    const missing = state.error && !answered(facet);
    return `<fieldset class="qblock"${missing ? ` data-missing aria-describedby="err-${facet.id}"` : ''}>
      <legend class="sr-only">${t(ask.question)}</legend>
      ${whoChip(facet)}
      <div class="q-head">
        <span class="q-icon">${icon(facet.icon)}</span>
        <div>
          <p class="dim-chip expert-only">${t(DIMS[facet.dim === 'operational' ? 'operational' : facet.dim === 'technical' ? 'technical' : 'risk'])}</p>
          <h2 class="q-title">${t(ask.question)}</h2>
          <p class="q-hint">${t(ask.hint)}</p>
          ${facet.id === 'family' ? `<p class="q-hint q-auto" id="family-auto"${state.autoFamily && state.answers.family === state.autoFamily && !state.study ? '' : ' hidden'}>${ui('familyAuto')}</p>` : ''}
          <p class="q-hint expert-only">${t(facet.help)}</p>
          <div class="q-meta">
            ${hintBits}
            <span class="tag tag-sq expert-only">${ui('sqLabel')} ${facet.sq}</span>
            <span class="tag expert-only">${ui('formalLabel')}: ${t(facet.formalName)}</span>
          </div>
        </div>
      </div>
      ${missing ? errorNote(facet.id) : ''}
      <div class="opts" data-cols="${cols}">
        ${facet.ranked ? rankedBlock(facet) : facet.gate ? gatedBlock(facet) : facet.options.map(o => optionCard(facet, o)).join('')}
        ${other}
      </div>
    </fieldset>`;
  }

  /* Diz de quem a pergunta fala, para a resposta sobre a própria experiência
     não se misturar com a descrição da ferramenta. */
  const ABOUT_TOOL = ['family', 'baseModel', 'output', 'infra'];
  function whoChip(facet) {
    if (state.study === null) return '';
    const key = state.study ? 'whoStudy' : ABOUT_TOOL.includes(facet.id) ? 'whoTool' : 'whoYou';
    const glyph = { whoYou: 'user', whoTool: 'desktop', whoStudy: 'text' }[key];
    return `<p class="who-chip" data-who="${key}">${icon(glyph)}<span>${ui(key)}</span></p>`;
  }

  /* Primeira pergunta: define se o formulário fala de um projeto ou de um
     artigo (state.study). Não é faceta, por isso fica fora de FACETS. */
  function subjectBlock() {
    const card = (value, label, desc, glyph, checked) => `<label class="opt" data-multi="false">
      <input class="opt-input" type="radio" name="subject" value="${value}" ${checked ? 'checked' : ''}>
      <span class="opt-inner"><span class="opt-mark">${icon('check')}</span><span class="opt-glyph">${icon(glyph)}</span>
        <span><span class="opt-label">${ui(label)}</span><span class="opt-desc">${ui(desc)}</span></span></span></label>`;
    const missing = state.error && state.study === null;
    return `<fieldset class="qblock"${missing ? ' data-missing aria-describedby="err-subject"' : ''}>
      <legend class="sr-only">${ui('subjectQ')}</legend>
      <div class="q-head">
        <span class="q-icon">${icon('doc')}</span>
        <h2 class="q-title">${ui('subjectQ')}</h2>
      </div>
      ${missing ? errorNote('subject') : ''}
      <div class="opts" data-cols="2">
        ${card('project', 'subjectProject', 'subjectProjectD', 'film', state.study === false)}
        ${card('study', 'subjectStudy', 'subjectStudyD', 'text', state.study === true)}
      </div>
    </fieldset>`;
  }

  function nameKey() {
    return state.study === null ? 'projectName' : state.study ? 'projectNameStudy' : 'projectNameMine';
  }

  function renderForm() {
    renderStepper();
    // A ferramenta vem antes da tecnologia, para a sugestão aparecer a tempo.
    const facets = [...facetsFor(state.step)].sort((x, y) => (y.id === 'baseModel') - (x.id === 'baseModel'));
    const titles = {
      1: { pt: 'Etapa da produção', en: 'Production stage' },
      2: { pt: 'Decisão criativa', en: 'Creative decision' },
      3: { pt: 'O que a ferramenta exige', en: 'What the tool demands' },
      4: { pt: 'Efeitos sobre as pessoas e o público', en: 'Effects on people and the audience' }
    };
    const nameField = state.step === 1 ? `
      <div class="qblock">
        <label class="field-label" for="project-name">${ui(nameKey())} <small>(${ui('projectOptional')})</small></label>
        <input class="text-input" id="project-name" value="${escapeAttr(state.projectName)}" placeholder="${ui(state.study ? 'projectPhStudy' : 'projectPh')}" autocomplete="off">
      </div>` : '';
    const last = state.step === 4;
    $('#form-root').innerHTML = `
      <header class="step-head">
        <p class="eyebrow">${ui(state.study ? 'formTitleStudy' : 'formTitle')} · ${ui('stepOf').replace('{n}', state.step).replace('{total}', STEPS.length)}</p>
        <h1 class="step-title">${t(titles[state.step])}</h1>
        ${state.step === 1 ? `<p class="step-lead">${ui('termHint')}</p>` : ''}
        ${state.step === 4 ? `<p class="step-lead">${ui(state.study ? 'silenceLeadStudy' : 'silenceLead')}</p>` : ''}
        ${state.sheetId ? `<p class="step-lead">${ui('editing')}</p>` : ''}
        ${state.step === 1 ? `<p class="expert-note">${ui('expertNudge')}</p>` : ''}
      </header>
      ${state.step === 1 ? subjectBlock() : ''}
      ${nameField}
      ${facets.map(questionBlock).join('')}
      <div class="form-nav">
        <button type="button" class="btn btn-ghost" data-back>${ui('back')}</button>
        <span class="spacer"></span>
        ${state.sheetId ? `<button type="button" class="btn btn-ghost" data-save>${ui('histUpdate')}</button>` : ''}
        <button type="button" class="btn btn-primary" data-next>${last ? ui('seeResult') : ui('next')}</button>
      </div>`;
    markTerms();
  }

  function answered(facet) { return !facet.required || selected(facet).length > 0; }
  function stepValid(step) {
    return (step !== 1 || state.study !== null) && facetsFor(step).every(answered);
  }
  function hasAnswers(answers) { return Object.values(answers).some(v => v.length > 0); }

  /* Classificação nova começa sempre em branco. */
  function startForm() {
    leaveSheet();
    Object.assign(state, draftFrom({}));
    persist();
    goStep(1);
  }
  /* Volta ao primeiro passo incompleto da classificação desta aba. */
  function resumeForm() { goStep(FORM_STEPS.find(n => !stepValid(n)) || 1); }
  function goStep(n) {
    state.step = n;
    showView('form');
  }

  /* Leva até a primeira pergunta sem resposta, em vez de avisar longe dela. */
  function showMissing() {
    state.error = true;
    renderForm();
    const block = $('.qblock[data-missing]');
    block.scrollIntoView({ block: 'start' });
    if (moving()) block.animate({ transform: ['none', 'translateX(-7px)', 'translateX(6px)', 'translateX(-3px)', 'none'] }, { duration: 380, easing: 'ease-out' });
    $('.opt-input', block)?.focus({ preventScroll: true });
  }

  /* --- Result ---------------------------------------------------------- */
  function gaugeSVG(value) {
    const off = RING - RING * Math.max(0, Math.min(100, value)) / 100;
    return `<div class="gauge-ring">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="track" cx="60" cy="60" r="52"></circle>
        <circle class="fill" cx="60" cy="60" r="52" stroke-dasharray="${RING.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"></circle>
      </svg>
      <div class="gauge-num"><b>${value}</b><small>${ui('costOf')}</small></div>
    </div>`;
  }

  /* Os sete temas, do mais grave ao mais tranquilo. A mesma ordem vale para a
     lista de problemas, para as explicações e para "O que fazer agora". */
  const LEVELS = ['alert', 'warn', 'ok'];
  function rankedTopics(answers) {
    return VERDICTS.map(v => {
      const level = v.level(answers);
      return { v, level, key: v.textKey?.(answers) || level };
    }).sort((x, y) => LEVELS.indexOf(x.level) - LEVELS.indexOf(y.level));
  }

  /* "O que fazer agora" mostra só os primeiros; aqui a lista é completa. */
  function renderTopics(answers) {
    const rows = rankedTopics(answers);
    const lines = LEVELS.map(level => {
      const n = rows.filter(r => r.level === level).length;
      const sum = TOPIC_SUM[level];
      const text = n === rows.length && sum.all || sum[n === 0 ? 'none' : n === 1 ? 'one' : 'many'];
      return text ? t(text).replace('{n}', n).replace('{total}', rows.length) : '';
    }).filter(Boolean).join(' ');
    return `<p class="topics-sum">${lines}</p>
      <p class="lead">${say('topicsLead')}</p>
      <ul class="topics">${rows.map(r => `<li data-level="${r.level}">
        <span class="level-pill">${levelLabel(r.level)}</span>
        <div><h3>${t(r.v.title)}</h3><p>${topicText(r.v, r.key).why}</p></div>
      </li>`).join('')}</ul>`;
  }

  function renderPipe(answers) {
    const facet = FACETS.find(f => f.id === 'stage');
    const on = answers.stage || [];
    return `<div class="pipe-row">${facet.options.map(o => `
      <div class="pipe-cell" data-on="${on.includes(o.id) ? 'true' : 'false'}">
        <span class="st">${t(o.label)}</span>
        <span class="on">${on.includes(o.id) ? ui('pipeOn') : ui('pipeOff')}</span>
      </div>`).join('')}</div>`;
  }

  /* Um exemplo aberto não se compara com ele mesmo. */
  function casesToCompare() {
    return CASES.filter(c => !(state.open?.kind === 'case' && state.open.id === c.id));
  }

  function renderCompareBars(s, cases) {
    const metrics = [
      { key: 'autonomy', label: ui('gaugeAutonomy') },
      { key: 'tech', label: ui('gaugeTech') },
      { key: 'social', label: ui('gaugeSocial') }
    ];
    const series = [
      { cls: 'you', name: ui('mapYou'), scores: s },
      ...cases.map((c, i) => ({ cls: 'c' + i, name: c.name, scores: scores(c.answers) }))
    ];
    const W = 520, H = 300, p = { l: 8, r: 8, t: 24, b: 38 };
    const groupW = (W - p.l - p.r) / metrics.length;
    const barW = 32, gap = 5;
    const nBars = series.length;
    const cluster = nBars * barW + (nBars - 1) * gap;
    const yScale = v => H - p.b - (Math.max(0, Math.min(100, v)) / 100) * (H - p.t - p.b);
    const bars = metrics.map((m, gi) => {
      const gx = p.l + gi * groupW + (groupW - cluster) / 2;
      const rects = series.map((ser, si) => {
        const val = ser.scores[m.key] ?? 0;
        const x = gx + si * (barW + gap);
        const y = yScale(val);
        const h = Math.max(1, H - p.b - y);
        return `<rect class="${ser.cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="2">
          <title>${escapeHtml(ser.name)}, ${escapeHtml(m.label)}: ${val}</title></rect>
          <text class="val" x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle">${val}</text>`;
      }).join('');
      const lx = p.l + gi * groupW + groupW / 2;
      return `${rects}<text class="lbl" x="${lx.toFixed(1)}" y="${H - 14}" text-anchor="middle">${escapeHtml(m.label)}</text>`;
    }).join('');
    const legend = series.map(ser =>
      `<span><i class="${ser.cls}"></i>${escapeHtml(ser.name)}</span>`
    ).join('');
    return `<div class="bars-scroll">
      <svg class="bars-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ui('barsTitle')}">
        <line class="axis" x1="${p.l}" y1="${H - p.b}" x2="${W - p.r}" y2="${H - p.b}"/>
        ${bars}
      </svg>
    </div>
    <div class="viz-legend">${legend}</div>`;
  }

  /* A conta de cada número: resposta, pontos e média. Sem cor nem nível, para
     não disputar com a lista de problemas. */
  function renderCalc(answers, s) {
    const groups = [
      { key: 'operational', title: ui('gaugeAutonomy'), total: s.autonomy },
      { key: 'technical', title: ui('gaugeTech'), total: s.tech },
      { key: 'risk', title: ui('gaugeSocial'), total: s.social }
    ];
    const answer = f => [answers[f.id]].flat().map(id => optionOf(f, id)).filter(Boolean).map(o => t(worded(f, o).label)).join('; ');
    return groups.map(g => {
      const rows = FACETS.filter(f => f.dim === g.key).map(f => ({ f, n: scoreOf(f, answers) })).filter(r => r.n != null);
      return `<table class="calc-table">
        <caption>${g.title}</caption>
        <thead><tr><th scope="col">${ui('calcAnswer')}</th><th scope="col">${ui('calcPoints')}</th></tr></thead>
        <tbody>${rows.map(({ f, n }) => `<tr><th scope="row">${escapeHtml(t(FACET_PLAIN[f.id]))}<small>${escapeHtml(answer(f))}</small></th><td>${n}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">${rows.length > 1 ? ui('calcMean').replace('{n}', rows.length) : ui('calcOne')}</th><td>${g.total}</td></tr></tfoot>
      </table>`;
    }).join('');
  }

  function renderMap(s, cases) {
    const W = 420, H = 300, p = { l: 48, r: 18, t: 18, b: 42 };
    const x = v => p.l + (v / 100) * (W - p.l - p.r);
    const y = v => H - p.b - (v / 100) * (H - p.t - p.b);
    const youX = x(s.autonomy), youY = y(s.social);
    const youRight = youX > W * 0.62;
    // Perto de um estudo, o rótulo desce para não ficar em cima do outro nome.
    const crowded = cases.some(c => {
      const cs = scores(c.answers);
      return Math.abs(x(cs.autonomy) - youX) < 90 && Math.abs(y(cs.social) - youY) < 24;
    });
    const dots = cases.map(c => {
      const cs = scores(c.answers);
      const cx = x(cs.autonomy), cy = y(cs.social);
      const right = cx > W * 0.62;
      return `<circle class="dot-case" cx="${cx}" cy="${cy}" r="6">
        <title>${c.name}</title></circle>
        <text class="lbl" x="${right ? cx - 10 : cx + 8}" y="${cy < p.t + 24 ? cy + 18 : cy - 8}"
          text-anchor="${right ? 'end' : 'start'}">${c.name}</text>`;
    }).join('');
    return `<div class="map-wrap">
      <svg class="map-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ui('mapTitle')}">
        <line class="grid" x1="${x(50)}" y1="${y(0)}" x2="${x(50)}" y2="${y(100)}"/>
        <line class="grid" x1="${x(0)}" y1="${y(50)}" x2="${x(100)}" y2="${y(50)}"/>
        <line class="axis" x1="${p.l}" y1="${H - p.b}" x2="${W - p.r}" y2="${H - p.b}"/>
        <line class="axis" x1="${p.l}" y1="${H - p.b}" x2="${p.l}" y2="${p.t}"/>
        <text class="lbl" x="${x(50)}" y="${H - 6}" text-anchor="middle">${ui('mapAxisX')}</text>
        <text class="lbl" x="14" y="${y(50)}" text-anchor="middle" transform="rotate(-90 14 ${y(50)})">${ui('mapAxisY')}</text>
        <text class="lbl" x="${x(0)}" y="${H - p.b + 16}">${ui('mapLow')}</text>
        <text class="lbl" x="${p.l - 6}" y="${y(0)}" text-anchor="end">${ui('mapLow')}</text>
        <text class="lbl" x="${p.l - 6}" y="${y(100) + 8}" text-anchor="end">${ui('mapHigh')}</text>
        <text class="lbl" x="${x(100)}" y="${H - p.b + 16}" text-anchor="end">${ui('mapHigh')}</text>
        ${dots}
        <circle class="dot-you" cx="${youX}" cy="${youY}" r="8">
          <title>${ui('mapYou')}</title></circle>
        <text class="lbl lbl-you" x="${youRight ? youX - 12 : youX + 12}"
          y="${youY + (crowded ? 20 : 4)}" text-anchor="${youRight ? 'end' : 'start'}">${ui('mapYou')}</text>
      </svg>
      <div class="map-legend">
        <span><i class="you"></i>${ui('mapYou')}</span>
        <span><i class="case"></i>${ui('mapCases')}</span>
      </div>
    </div>`;
  }

  /* O que a pessoa marcou, ao lado do nome acadêmico, quando os dois diferem. */
  function plainValue(facet, answers) {
    const ids = [answers[facet.id] || []].flat();
    const labels = ids.map(id => optionOf(facet, id)).filter(Boolean).map(o => t(worded(facet, o).label));
    const text = labels.join('; ');
    const same = formalValue(facet, answers, '').toLowerCase().includes(text.toLowerCase());
    return text && !same ? `<small class="sheet-plain">${escapeHtml(text)}</small>` : '';
  }

  function sheetHTML(answers) {
    const groups = [
      { key: 'operational', ids: FACETS.filter(f => f.dim === 'operational') },
      { key: 'technical', ids: FACETS.filter(f => f.dim === 'technical') },
      { key: 'risk', ids: FACETS.filter(f => f.dim === 'risk') }
    ];
    return `<div class="sheet">${groups.map(g => `
      <div class="sheet-dim">
        <h3>${ui(g.key === 'operational' ? 'dimOp' : g.key === 'technical' ? 'dimTe' : 'dimRi')}</h3>
        ${g.ids.map(f => `<div class="sheet-row"><span class="sheet-k">${t(f.formalName)}<span class="tag tag-sq expert-only sheet-sq">${ui('sqLabel')} ${f.sq}</span></span><span class="sheet-v"${f.id === 'baseModel' && state.otherModel ? ' data-raw' : ''}>${escapeHtml(formalValue(f, answers))}${plainValue(f, answers)}</span></div>`).join('')}
        ${g.key === 'technical' && state.components ? `<div class="sheet-row"><span class="sheet-k">${ui('componentsLabel')}</span><span class="sheet-v" data-raw>${escapeHtml(state.components)}</span></div>` : ''}
      </div>`).join('')}</div>`;
  }

  function sheetText(answers, s) {
    const lines = [
      `TIGA: ${say('resultEyebrow')}`,
      state.projectName ? `${ui(nameKey())}: ${state.projectName}` : '',
      `${ui('gaugeAutonomy')}: ${s.autonomy}/100`,
      `${ui('gaugeTech')}: ${s.tech}/100`,
      `${ui('gaugeSocial')}: ${s.social}/100`,
      ''
    ];
    for (const f of FACETS) lines.push(`${t(f.formalName)}: ${formalValue(f, answers)}`);
    if (state.components) lines.push(`${ui('componentsLabel')}: ${state.components}`);
    return lines.filter(Boolean).join('\n');
  }

  /* Ficha guardada em consulta só oferece editar: não há o que salvar nela. */
  function actionsHTML(full) {
    const btn = (attr, kind, key) => `<button type="button" class="btn btn-${kind}" ${attr}>${ui(key)}</button>`;
    const kept = state.open?.kind === 'hist';
    return [
      kept ? btn('data-edit', 'primary', 'histEdit') : btn('data-save', 'primary', state.sheetId ? 'histUpdate' : 'histSave'),
      !kept && state.sheetId ? btn('data-save-new', 'ghost', 'histSaveNew') : '',
      full ? btn('data-copy', 'ghost', 'copySheet') + btn('data-get="csv"', 'ghost', 'csvSheet') + btn('data-get="xlsx"', 'ghost', 'xlsxSheet') : '',
      btn('data-print', 'ghost', 'printSheet'),
      btn('data-review=""', 'ghost', 'histReview'),
      kept ? '' : btn('data-edit', 'ghost', 'edit'),
      full ? (state.open ? btn('data-go="form"', 'quiet', 'heroCta') : btn('data-restart', 'quiet', 'restart')) : ''
    ].join('');
  }

  function renderResult(answers) {
    const s = scores(answers);
    const badge = badgeOf(s);
    const name = state.projectName;
    const rules = RULES.filter(r => r.when(answers, s));
    // Esta regra já abre "O que fazer agora": não se repete nas recomendações.
    const recs = rules.filter(r => r.id !== 'underreported');
    const recHTML = recs.length
      ? recs.map(r => ({ tone: r.tone, ...ruleText(r) })).map(r => `<article class="rec" data-tone="${r.tone}"><h3>${t(r.title)}</h3><p>${t(r.body)}</p></article>`).join('')
      : `<p class="rec-empty">${ui('recEmpty')}</p>`;
    const others = casesToCompare();
    const cases = others.map(c => {
      const cs = scores(c.answers);
      const auto = optionOf(FACETS.find(f => f.id === 'autonomy'), c.answers.autonomy);
      return `<article class="case-card">
        <h3>${c.name}</h3>
        <p class="note">${t(c.note)}</p>
        <div class="case-meta">
          <span class="tag">${ui('sampleRole')}: ${auto ? t(auto.formal) : ''}</span>
          <span class="tag">${ui('gaugeSocial')}: ${cs.social} ${ui('costOf')}</span>
        </div>
        <button type="button" class="btn btn-quiet" data-example="${c.id}">${ui('openCase')}</button>
      </article>`;
    }).join('');

    /* Primeiro a resposta: até três ações, das mais graves para as menos. */
    const topics = rankedTopics(answers);
    const all = [
      ...rules.filter(r => r.id === 'underreported').map(r => ({ id: r.id, level: 'alert', title: ruleText(r).title, text: ruleText(r).body })),
      ...topics.filter(x => x.level !== 'ok').map(({ v, level, key }) => ({ id: v.id, level, title: v.title, text: topicText(v, key).action, key }))
    ];
    const todo = all.slice(0, 3);
    const rest = all.slice(3).map(x => `“${t(x.title)}”`);
    todoMore = rest.length
      ? ui(rest.length === 1 ? 'todoMoreOne' : 'todoMoreMany').replace('{n}', rest.length)
        .replace('{list}', new Intl.ListFormat(state.lang === 'pt' ? 'pt-BR' : 'en').format(rest))
      : '';
    todoNow = todo.map(x => ({ ...x, route: ROUTES[x.id]?.[x.key] ? x.key : null, key: doneKey(answers, x.id, x.level) }));
    const done = new Set(doneList());
    const todoHTML = todo.length
      ? `<p class="todo-hint">${say('todoHint')}</p><ol class="todo">${todoNow.map(x => `<li data-level="${x.level}"><div class="todo-row">${state.study ? `<strong>${t(x.title)}</strong>` : `<label class="todo-check"><input type="checkbox" data-done="${x.key}"${done.has(x.key) ? ' checked' : ''}><strong>${t(x.title)}</strong></label>`}<span class="level-pill">${levelLabel(x.level)}</span></div>${x.route ? routeHTML(x.id, x.route, x.text) : `<span>${t(x.text)}</span>`}</li>`).join('')}</ol>${todoMore ? `<p class="todo-more">${todoMore} <button type="button" class="link-btn" data-topics>${ui('todoMoreGo')}</button></p>` : ''}<button type="button" class="btn btn-ghost todo-team" data-team>${say('teamCopy')}</button>`
      : `<p class="rec-empty">${say('todoNone')}</p>`;
    const verdicts = topics.map(({ v, level, key }) => {
      const above = todo.some(x => x.id === v.id);
      const text = topicText(v, key);
      const action = ROUTES[v.id]?.[key] ? routeHTML(v.id, key, text.action) : t(text.action);
      return `<article class="verdict" data-level="${level}">
        <div class="verdict-top">
          <span class="verdict-ico">${icon(v.icon)}</span>
          <h3>${t(v.title)}</h3>
          <span class="level-pill">${levelLabel(level)}</span>
        </div>
        <p class="verdict-body">${text.body}</p>
        <div class="verdict-action">${above ? say('actionAbove') : `<strong>${say('actionLabel')}</strong>${action}`}</div>
      </article>`;
    }).join('');
    const formal = key => `<small class="formal-name expert-only">${ui(key)}</small>`;

    $('#result-root').innerHTML = `
      <header class="result-head">
        <p class="eyebrow">${say('resultEyebrow')}</p>
        <h1 class="result-title">${ui('resultTitle')}</h1>
        ${name ? `<p class="project-kicker" data-raw>${escapeHtml(name)}</p>` : ''}
        <div class="badge" data-level="${badge}">
          <span class="badge-name">${ui(badge === 'low' ? 'badgeLow' : badge === 'high' ? 'badgeHigh' : 'badgeMid')}</span>
          ${formal(badge === 'low' ? 'badgeLowFormal' : badge === 'high' ? 'badgeHighFormal' : 'badgeMidFormal')}
          <span class="badge-desc">${say(badge === 'low' ? 'badgeLowD' : badge === 'high' ? 'badgeHighD' : 'badgeMidD')}</span>
        </div>
        <section class="todo-block">
          <h2>${say('todoTitle')}</h2>
          ${todoHTML}
        </section>
        <div class="sheet-actions">${actionsHTML()}</div>
      </header>

      <details class="result-more"${state.details ? ' open' : ''}>
      <summary>${ui('detailsOpen')}</summary>

      <section class="result-block" id="problemas">
        <h2>${ui('topicsTitle')}</h2>
        ${renderTopics(answers)}
      </section>

      <div class="caveat">
        <h2>${ui('scaleTitle')}</h2>
        <p>${ui('scaleBody')}</p>
        <p class="scale">${['scaleLow', 'scaleMid', 'scaleHigh'].map(key => `<span>${ui(key)}</span>`).join('')}</p>
        <p class="badge-how">${ui('badgeHow')}</p>
      </div>
      <div class="gauges">
        <article class="gauge">
          ${gaugeSVG(s.autonomy)}
          <h3>${ui('gaugeAutonomy')}</h3>
          <p class="gauge-say">${sayOf(s, 'autonomy')}</p>
          <p>${ui('gaugeAutoHelp')}</p>
        </article>
        <article class="gauge">
          ${gaugeSVG(s.tech)}
          <h3>${ui('gaugeTech')}</h3>
          ${formal('gaugeTechFormal')}
          <p class="gauge-say">${sayOf(s, 'tech')}</p>
          <p>${ui('gaugeTechHelp')}</p>
        </article>
        <article class="gauge">
          ${gaugeSVG(s.social)}
          <h3>${ui('gaugeSocial')}</h3>
          ${formal('gaugeSocialFormal')}
          <p class="gauge-say">${sayOf(s, 'social')}</p>
          <p>${ui('gaugeSocHelp')}</p>
        </article>
      </div>

      <details class="calc"${state.calc ? ' open' : ''}>
        <summary>${ui('calcTitle')}</summary>
        <p class="lead">${ui('calcLead')}</p>
        <div class="calc-grid">${renderCalc(answers, s)}</div>
      </details>

      <div class="silence-box" data-n="${s.silence}">
        <div class="silence-n">${s.silence}</div>
        <div>
          <h3>${say('silenceTitle')}</h3>
          ${formal('silenceTitleFormal')}
          <p>${s.silence ? `${say('silenceOf').replace('{n}', s.silence).replace('{total}', SILENCE_IDS.length).replace('{list}', silentIds(answers).map(id => t(FACET_PLAIN[id]).toLowerCase()).join(', '))} ${say('silenceHelp')}` : say('silenceNone')}</p>
        </div>
      </div>

      <article class="viz-card viz-solo">
        <h3>${ui('pipeTitle')}</h3>
        ${renderPipe(answers)}
      </article>

      <section class="result-block">
        <h2>${ui('verdictTitle')}</h2>
        <p class="lead">${say('verdictLead')}</p>
        <div class="verdicts">${verdicts}</div>
      </section>

      <section class="result-block">
        <h2>${say('recTitle')}</h2>
        <div class="recs">${recHTML}</div>
      </section>

      <section class="result-block">
        <h2>${ui('compareTitle')}</h2>
        <p class="lead">${ui('compareLead')}</p>
        <div class="viz-grid">
          <article class="viz-card">
            <h3>${ui('mapTitle')}</h3>
            <p class="lead">${ui('mapLead')}</p>
            ${renderMap(s, others)}
          </article>
          <article class="viz-card">
            <h3>${ui('barsTitle')}</h3>
            <p class="lead">${ui('barsLead')}</p>
            ${renderCompareBars(s, others)}
          </article>
        </div>
        <div class="compare">${cases}</div>
      </section>

      <section class="result-block">
        <h2>${ui('sheetTitle')}</h2>
        <p class="lead">${ui('sheetLead')}</p>
        ${sheetHTML(answers)}
        <div class="sheet-actions">${actionsHTML(true)}</div>
        <p class="lead actions-help">${ui('actionsHelp')}</p>
      </section>
      </details>`;
    $('.result-more').addEventListener('toggle', e => { state.details = e.target.open; });
    $('.calc').addEventListener('toggle', e => { state.calc = e.target.open; });
  }

  /* --- Navigation ------------------------------------------------------ */
  /* Cada tela e cada passo entram no histórico, para o botão voltar do
     navegador (e do celular) não tirar a pessoa do site. */
  function pushNav(hash) {
    const entry = { view: state.view, step: state.step, open: state.open, hash: hash || null };
    if (JSON.stringify(entry) === JSON.stringify(history.state)) return;
    try { history.pushState(entry, ''); } catch (_) { /* moldura sem histórico */ }
  }
  async function restoreNav(entry, opts) {
    leaveSheet();
    if (entry.open && await openSheet(entry.open, opts)) return;
    let view = document.getElementById(`view-${entry.view}`) ? entry.view : 'home';
    state.step = FORM_STEPS.includes(entry.step) ? entry.step : 1;
    const gap = FORM_STEPS.find(n => !stepValid(n));
    if (view === 'result' && (gap || entry.open)) view = entry.open ? 'history' : 'form';
    if (view === 'account' && !Cloud.user()) view = 'home';
    if (view === 'form' && gap && gap < state.step) state.step = gap;
    showView(view, entry.hash, opts);
  }

  let shown = {};  // tela e passo desenhados por último
  function showView(name, hash, opts) {
    closeTermPop();
    opts = opts || {};
    const back = name === 'form' && shown.view === 'form' && state.step < shown.step;
    const ahead = name === 'form' && shown.view === 'form' && state.step > shown.step;
    const same = name === shown.view && name !== 'form' && name !== 'result';
    shown = { view: name, step: state.step };
    if (name !== 'result') leaveSheet();
    state.view = name;
    state.error = false;
    renderAccountButton();
    if (!opts.nav) pushNav(hash);
    $$('.view').forEach(v => { v.hidden = v.id !== `view-${name}`; });
    $$('.header-nav [data-go]').forEach(b => {
      const on = b.dataset.go === name && (!b.dataset.hash || b.dataset.hash === hash);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
      // No celular o menu rola de lado: o item aberto precisa estar à vista.
      if (on) b.parentElement.scrollTo({ left: b.offsetLeft - b.parentElement.offsetLeft - 16 });
    });
    if (name === 'account') { profileForm = null; renderAccount(); }
    if (name === 'form') renderForm();
    if (name === 'result') renderResult(state.answers);
    if (name === 'built') renderBuilt();
    if (name === 'about') renderAbout();
    if (name === 'contact') renderContact();
    if (name === 'privacy') renderPrivacy();
    renaming = '';
    if (name === 'history') Cloud.invalidate(); // pega o que mudou em outro aparelho
    if (name === 'history') renderHistory().then(() => { if (!same) enter($('#history-root')); });
    if (name === 'home') { renderHow(); renderSample(); renderResume(); }
    markTerms();
    const from = ahead ? 'translateX(36px)' : back ? 'translateX(-36px)' : undefined;
    if (opts.silent) { enter($(`#view-${name}`), from); return; }
    const target = hash ? document.getElementById(hash) : $('#main');
    const el = target || $('#main');
    const smooth = hash && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' });
    if (!same) enter($(`#view-${name}`), from);
    moveFocus(hash ? el : $(`#view-${name}`));
  }

  /* Leva o foco para o primeiro título da tela aberta, sem deixar um
     tabindex permanente no documento. */
  function moveFocus(scope) {
    const heading = scope.querySelector('h1, h2, .step-title, .result-title') || scope;
    if (!heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
    }
    try { heading.focus({ preventScroll: true }); } catch (_) { heading.focus(); }
  }

  async function restart() {
    if (!await ask(ui('restartConfirm'), ui('restart'), true)) return;
    startForm();
  }

  function flash(btn, done, label) {
    btn.textContent = ui(done);
    setTimeout(() => { btn.textContent = ui(label); }, 1800);
  }

  async function copySheet(btn) {
    const s = scores(state.answers);
    const text = sheetText(state.answers, s);
    try {
      await navigator.clipboard.writeText(text);
      flash(btn, 'copied', 'copySheet');
    } catch (_) {
      ask(ui('copyFail'));
    }
  }

  /* Texto curto para colar numa conversa com a equipe. */
  /* Os três passos de um conselho: agora, antes de entregar e se não resolver. */
  const routeSteps = (id, key, now) => [[voice('routeNow'), now], ['routeCheck', ROUTES[id][key][0]], ['routeElse', ROUTES[id][key][1]]];
  const routeHTML = (id, key, now) => `<dl class="route">${routeSteps(id, key, now)
    .map(([k, v], i) => `<div><dt>${i + 1}. ${ui(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl>`;

  async function copyTeam(btn) {
    const badge = badgeOf(scores(state.answers));
    const done = new Set(state.study ? [] : doneList());
    const text = [
      `TIGA: ${state.projectName || say('teamUnnamed')}`,
      ui(badge === 'low' ? 'badgeLow' : badge === 'high' ? 'badgeHigh' : 'badgeMid'),
      '',
      say('todoTitle') + ':',
      ...todoNow.map((x, i) => `${i + 1}. ${t(x.title)} (${levelLabel(x.level)}${done.has(x.key) ? `, ${ui('teamDone')}` : ''}): ${x.route ? routeSteps(x.id, x.route, x.text).map(([k, v]) => `\n   ${ui(k)}: ${t(v)}`).join('') : t(x.text)}`),
      ...(todoMore ? ['', todoMore] : []),
      '',
      'https://guiroth29.github.io/tiga-qualificacao-mestrado/'
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      flash(btn, 'teamCopied', voice('teamCopy'));
    } catch (_) {
      ask(ui('copyFail'));
    }
  }

  /* Redesenha o formulário sem tirar o foco de quem navega por teclado. */
  function rerender(input) {
    const key = i => `${i.name}=${i.value}`;
    const had = new Set($$('.opt-input').map(key));
    renderForm();
    const again = $(`input[name="${input.name}"][value="${input.value}"]`);
    again?.focus({ preventScroll: true });
    if (!moving()) return;
    // O cartão foi redesenhado já marcado: repete o gesto da marca, e o que é novo entra.
    if (again) $('.opt-mark svg', again.closest('.opt')).animate({ transform: ['scale(0)', 'scale(1)'] }, { duration: 300, easing: 'cubic-bezier(.3, 1.6, .5, 1)' });
    $$('.opt-input').filter(i => !had.has(key(i))).forEach((i, n) => slide(i.closest('.opt'), 'translateY(-10px)', n * 35, 320));
  }

  function bind() {
    $('#expert-toggle').checked = state.expert;
    document.documentElement.dataset.expert = state.expert ? 'on' : 'off';

    window.addEventListener('popstate', e => { if (e.state?.view) restoreNav(e.state, { nav: true }); });

    document.addEventListener('click', e => {
      // Âncora comum criaria uma entrada no histórico sem tela associada.
      const jump = e.target.closest('a[href^="#"]');
      if (jump) {
        e.preventDefault();
        const to = $(jump.getAttribute('href'));
        to.scrollIntoView({ block: 'start' });
        to.focus({ preventScroll: true });
        return;
      }
      if (e.target.closest('.term-pop')) { if (e.target.closest('.term-pop-close')) closeTermPop(true); return; }
      const word = e.target.closest('.term');
      if (!word) closeTermPop();
      if (word) {
        e.preventDefault(); // dentro de uma alternativa, o clique também a marcaria
        openTerm(word);
        return;
      }
      if (e.target.closest('#account-btn')) { if (Cloud.user()) showView('account'); else askSignIn(); return; }
      if (e.target.closest('[data-signout]')) { signOut(); return; }
      if (e.target.closest('[data-copy-local]')) { copyLocal(); return; }
      if (e.target.closest('[data-delete-sheets]')) { deleteSheets(); return; }
      if (e.target.closest('[data-delete-account]')) { deleteAccount(); return; }
      if (e.target.closest('[data-profile-retry]')) { renderAccount(); return; }
      if (e.target.closest('[data-signin]')) { askSignIn(); return; }
      if (e.target.closest('[data-retry]')) { Cloud.invalidate(); renderHistory(); return; }
      if (e.target.closest('#menu-btn')) { $('#menu').showModal(); return; }
      // Fecha ao escolher um item, no X ou no fundo escuro; o clique segue para o item.
      if ($('#menu').open && (e.target === $('#menu') || e.target.closest('#menu-close, .header-nav button'))) $('#menu').close();
      if (e.target.closest('#gloss-toggle')) { toggleGloss(!glossOpen()); return; }
      if (e.target.closest('#gloss-close')) { toggleGloss(false); return; }
      const go = e.target.closest('[data-go]');
      if (go) {
        if (go.closest('#ask')) $('#ask').close();
        if (go.dataset.go === 'form') { newForm(); return; }
        if (go.dataset.go === 'resume') { resumeForm(); return; }
        showView(go.dataset.go, go.dataset.hash);
        return;
      }
      const ex = e.target.closest('[data-example]');
      if (ex) { openSheet({ kind: 'case', id: ex.dataset.example }); return; }
      const langBtn = e.target.closest('[data-lang]');
      if (langBtn) {
        state.lang = langBtn.dataset.lang;
        persist();
        refresh();
        return;
      }
      if (e.target.closest('#theme-toggle')) {
        const darkNow = document.documentElement.getAttribute('data-theme') === 'dark'
          || (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
        state.theme = darkNow ? 'light' : 'dark';
        persist();
        if (moving() && document.startViewTransition) document.startViewTransition(applyTheme);
        else applyTheme();
        return;
      }
      if (e.target.closest('[data-next]')) {
        if (!stepValid(state.step)) showMissing();
        else if (state.step < 4) goStep(state.step + 1);
        else showView('result');
        return;
      }
      if (e.target.closest('[data-back]')) {
        if (state.step > 1) goStep(state.step - 1);
        else showView('home');
        return;
      }
      if (e.target.closest('[data-edit]')) { editSheet(); return; }
      if (e.target.closest('[data-restart]')) { restart(); return; }
      if (e.target.closest('[data-topics]')) {
        $('.result-more').open = true;
        $('#problemas').scrollIntoView({ block: 'start' });
        moveFocus($('#problemas'));
        return;
      }
      const team = e.target.closest('[data-team]');
      if (team) { copyTeam(team); return; }
      const copy = e.target.closest('[data-copy]');
      if (copy) { copySheet(copy); return; }
      const get = e.target.closest('[data-get]');
      if (get) { download(get.dataset.of || '', get.dataset.get); return; }
      if (e.target.closest('[data-print]')) { window.print(); return; }
      const save = e.target.closest('[data-save], [data-save-new]');
      if (save) { pressSave(save, save.hasAttribute('data-save-new')); return; }
      const hop = e.target.closest('[data-hist-open]');
      if (hop) { openSheet({ kind: 'hist', id: hop.dataset.histOpen }); return; }
      const review = e.target.closest('[data-review]');
      if (review) { openReview(review.dataset.review ? { kind: 'hist', id: review.dataset.review } : null); return; }
      const hedit = e.target.closest('[data-hist-edit]');
      if (hedit) { editSheet(hedit.dataset.histEdit); return; }
      const hname = e.target.closest('[data-hist-name]');
      if (hname) { if (hname.dataset.histName) openRename(hname.dataset.histName); else closeRename(); return; }
      const hdel = e.target.closest('[data-hist-del]');
      if (hdel) { deleteHistory(hdel.dataset.histDel); return; }
    });

    document.addEventListener('submit', e => {
      if (e.target.id === 'profile-form') { e.preventDefault(); saveProfile(e.target); return; }
      if (!e.target.matches('.hist-rename')) return;
      e.preventDefault();
      closeRename(e.target.elements.name.value.trim());
    });

    document.addEventListener('change', e => {
      if (e.target.id === 'hist-sort') {
        state.sort = e.target.value;
        persist();
        renderHistory(true).then(() => $('#hist-sort').focus());
        return;
      }
      if (e.target.dataset.done) { setDone(e.target.dataset.done, e.target.checked); return; }
      if (e.target.id === 'expert-toggle') {
        state.expert = e.target.checked;
        document.documentElement.dataset.expert = state.expert ? 'on' : 'off';
        persist();
        return;
      }
      const input = e.target.closest('.opt-input');
      if (input?.name === 'subject') {
        state.study = input.value === 'study';
        persist();
        rerender(input);
        return;
      }
      if (input && input.name.endsWith('Gate')) {
        setGate(FACETS.find(f => `${f.id}Gate` === input.name), input.value);
        rerender(input);
        return;
      }
      if (input) {
        const facet = FACETS.find(f => f.id === input.name.replace(/2$/, ''));
        if (!facet) return;
        if (facet.ranked) {
          setRanked(facet, input.name.endsWith('2') ? 1 : 0, input.value);
          rerender(input);
        } else {
          setAnswer(facet, input.value, input.checked);
          if (facet.id === 'family') { state.autoFamily = ''; const note = $('#family-auto'); if (note) note.hidden = true; }
          if (facet.id === 'baseModel') { suggestFamily(); persist(); }
          renderStepper();
          const block = input.closest('.qblock');
          if (answered(facet) && block.hasAttribute('data-missing')) {
            block.removeAttribute('data-missing');
            block.removeAttribute('aria-describedby');
            $('.q-error', block).remove();
          }
        }
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && e.target.closest('.hist-rename')) { closeRename(); return; }
      if (e.key === 'Escape' && glossOpen() && !$('#ask').open) toggleGloss(false);
      if (e.key === 'Escape') closeTermPop(true);
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.term')) {
        e.preventDefault();
        openTerm(e.target);
      }
    });
    GLOSS_COVERS.addEventListener('change', syncGloss);

    document.addEventListener('input', e => {
      if (e.target.form?.id === 'profile-form' && profileForm) { profileForm[e.target.name] = e.target.value; return; }
      if (e.target.id === 'gloss-search') { glossHit = -1; renderGloss(); return; }
      if (e.target.id === 'project-name') {
        state.projectName = e.target.value;
        persist();
      }
      if (e.target.id === 'components') {
        state.components = e.target.value;
        persist();
      }
      if (e.target.dataset.other) {
        state.otherModel = e.target.value;
        persist();
      }
    });

    window.addEventListener('beforeprint', () => {
      $$('.result-more, .calc').forEach(d => { d.open = true; });
      settle();
    });
    window.addEventListener('scroll', () => {
      document.documentElement.toggleAttribute('data-scrolled', scrollY > 8);
    }, { passive: true });

    // No celular, as seções e a chave de termos técnicos vão para o menu lateral.
    const narrow = PHONE;
    narrow.addEventListener('change', () => closeTermPop());
    const placeMenu = () => {
      const nav = $('.header-nav'), expert = $('.expert-toggle'), group = $('.ctl-group');
      if (narrow.matches) $('#menu-sheet').append(nav, expert);
      else { group.before(nav); group.prepend(expert); $('#menu').close(); }
    };
    narrow.addEventListener('change', placeMenu);
    placeMenu();

    Cloud.syncPhoto().then(ok => { if (ok) renderAccountButton(); }).catch(() => {});

    new ResizeObserver(([entry]) => {
      document.documentElement.style.setProperty('--header-h', `${entry.target.offsetHeight}px`);
    }).observe($('.app-header'));

    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (state.theme === 'system') applyTheme();
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function escapeAttr(str) { return escapeHtml(str); }

  function refresh() {
    applyLang();
    renderAccountButton();
    applyTheme();
    renderGloss();
    if (state.view === 'home') { renderHow(); renderSample(); renderResume(); }
    else if (state.view === 'form') renderForm();
    else if (state.view === 'result') renderResult(state.answers);
    else if (state.view === 'built') renderBuilt();
    else if (state.view === 'about') renderAbout();
    else if (state.view === 'contact') renderContact();
    else if (state.view === 'privacy') renderPrivacy();
    else if (state.view === 'history') renderHistory();
    else if (state.view === 'account') renderAccount();
    markTerms();
  }

  load();
  bind();
  applyTheme();
  applyLang();
  renderGloss();
  // O estado sobrevive ao recarregar: a pessoa volta para a tela em que estava.
  try { history.scrollRestoration = 'manual'; } catch (_) { /* moldura sem histórico */ }
  // #privacidade é o endereço direto do aviso, para quem precisa apontar para ele.
  const first = location.hash === '#privacidade' ? { view: 'privacy' } : { view: 'home' };
  restoreNav(history.state?.view ? history.state : first, { nav: true, silent: true });
  try { history.replaceState(history.state?.view ? history.state : { ...first, step: 1 }, ''); } catch (_) { /* idem */ }
  startAccount();
})();
