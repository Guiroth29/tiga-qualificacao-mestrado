/* =========================================================================
   TIGA: tabelas para baixar, em CSV e em Excel (.xlsx)
   Recebe linhas com texto, número ou Date. Um .xlsx é um zip com alguns XML;
   como o zip aceita arquivos sem compressão, não é preciso biblioteca.
   ========================================================================= */
const TABLES = (() => {
  'use strict';

  const two = n => String(n).padStart(2, '0');
  const stamp = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;

  /* --- CSV ------------------------------------------------------------- */
  /* Texto começado por = + - @ viraria fórmula ao abrir a planilha: o apóstrofo
     faz o programa tratar a célula como texto. */
  function csv(rows) {
    const cell = v => {
      const s = v instanceof Date ? stamp(v) : String(v ?? '');
      return `"${(typeof v === 'string' && /^[=+\-@\t\r\n]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`;
    };
    return new Blob(['\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  }

  /* --- Excel ----------------------------------------------------------- */
  const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const MAIN = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const RELS = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const DOC = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml';

  // Caracteres de controle e metades soltas de emoji são inválidos em XML.
  const xml = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]|\p{Surrogate}/gu, '')
    .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const column = i => (i >= 26 ? column(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + i % 26);
  /* O Excel conta os dias desde 30/12/1899, no horário local. */
  const serial = d => (d.getTime() - d.getTimezoneOffset() * 60000) / 864e5 + 25569;

  // Estilos, na ordem de cellXfs: 1 = texto, 2 = cabeçalho, 3 = data e hora.
  // Texto vai sempre com formato "@" e quotePrefix: nunca é lido como fórmula,
  // nem se a pessoa editar a célula.
  const STYLES = `${XML}<styleSheet xmlns="${MAIN}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" quotePrefix="1" applyNumberFormat="1"/><xf numFmtId="49" fontId="1" fillId="0" borderId="0" xfId="0" quotePrefix="1" applyNumberFormat="1" applyFont="1"/><xf numFmtId="22" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;

  function sheetXml(rows) {
    const cell = (v, r, c) => {
      const ref = `r="${column(c)}${r + 1}"`;
      if (v instanceof Date) return `<c ${ref} s="3"><v>${serial(v)}</v></c>`;
      if (typeof v === 'number') return `<c ${ref}><v>${v}</v></c>`;
      if (v == null || v === '') return '';
      // 32.767 é o limite de caracteres de uma célula.
      return `<c ${ref} s="${r ? 1 : 2}" t="inlineStr"><is><t xml:space="preserve">${xml(String(v).slice(0, 32767))}</t></is></c>`;
    };
    const width = c => Math.min(60, Math.max(...rows.map(r => (r[c] instanceof Date ? 16 : String(r[c] ?? '').length))) + 3);
    const last = `${column(rows[0].length - 1)}${rows.length}`;
    return `${XML}<worksheet xmlns="${MAIN}"><dimension ref="A1:${last}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${rows[0].map((_, c) => `<col min="${c + 1}" max="${c + 1}" width="${width(c)}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((row, r) => `<row r="${r + 1}">${row.map((v, c) => cell(v, r, c)).join('')}</row>`).join('')}</sheetData></worksheet>`;
  }

  function xlsx(rows, name) {
    return zip([
      ['[Content_Types].xml', `${XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${TYPE}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${TYPE}.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${TYPE}.styles+xml"/></Types>`],
      ['_rels/.rels', `${XML}<Relationships xmlns="${RELS}"><Relationship Id="rId1" Type="${DOC}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
      ['xl/workbook.xml', `${XML}<workbook xmlns="${MAIN}" xmlns:r="${DOC}"><sheets><sheet name="${xml(name)}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
      ['xl/_rels/workbook.xml.rels', `${XML}<Relationships xmlns="${RELS}"><Relationship Id="rId1" Type="${DOC}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${DOC}/styles" Target="styles.xml"/></Relationships>`],
      ['xl/styles.xml', STYLES],
      ['xl/worksheets/sheet1.xml', sheetXml(rows)]
    ], `${TYPE}.sheet`);
  }

  /* --- Zip sem compressão ----------------------------------------------- */
  function crc32(bytes) {
    let crc = -1;
    for (const b of bytes) {
      crc ^= b;
      for (let k = 0; k < 8; k++) crc = crc >>> 1 ^ (crc & 1 ? 0xEDB88320 : 0);
    }
    return ~crc >>> 0;
  }
  function zip(files, type) {
    const encoder = new TextEncoder();
    // Campos em ordem: [tamanho em bytes, valor], sempre little-endian.
    const pack = fields => {
      const view = new DataView(new ArrayBuffer(fields.reduce((n, [size]) => n + size, 0)));
      let at = 0;
      for (const [size, value] of fields) {
        if (size === 4) view.setUint32(at, value, true);
        else view.setUint16(at, value, true);
        at += size;
      }
      return new Uint8Array(view.buffer);
    };
    const parts = [];
    const index = [];
    let offset = 0;
    for (const [path, text] of files) {
      const name = encoder.encode(path);
      const data = encoder.encode(text);
      // Versão, opções, método 0 (sem compressão), hora, data (1/1/1980), CRC, tamanhos.
      const common = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 0x21], [4, crc32(data)], [4, data.length], [4, data.length], [2, name.length], [2, 0]];
      const head = pack([[4, 0x04034b50], ...common]);
      parts.push(head, name, data);
      index.push(pack([[4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, offset]]), name);
      offset += head.length + name.length + data.length;
    }
    const size = index.reduce((n, p) => n + p.length, 0);
    const end = pack([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, size], [4, offset], [2, 0]]);
    return new Blob([...parts, ...index, end], { type });
  }

  return { csv, xlsx };
})();
