/* Read the OOXML parts that ExcelJS does not expose, with bounded local parsing and no upload. */
(function () {
  'use strict';

  const LIMIT = 16 * 1024 * 1024;
  const decoder = new TextDecoder();
  const relationshipNamespace = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const children = (node, name) => Array.from(node?.children || []).filter((el) => el.localName === name);
  const child = (node, name) => children(node, name)[0];
  const descendants = (node, name) => Array.from(node?.getElementsByTagNameNS('*', name) || []);

  async function open(buffer) {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    const u16 = (offset) => view.getUint16(offset, true);
    const u32 = (offset) => view.getUint32(offset, true);
    let end = bytes.length - 22;
    for (; end >= Math.max(0, bytes.length - 65557); end--) {
      if (u32(end) === 0x06054b50 && end + 22 + u16(end + 20) === bytes.length) break;
    }
    if (end < Math.max(0, bytes.length - 65557)) throw new Error('文件不是有效的 .xlsx 压缩包');
    const count = u16(end + 10);
    let offset = u32(end + 16);
    const directoryEnd = offset + u32(end + 12);
    if (!count || count > 1000 || u16(end + 4) || u16(end + 6) || u16(end + 8) !== count || directoryEnd !== end) {
      throw new Error('工作簿目录超出读取范围');
    }
    const parts = new Map();
    let total = 0;
    for (let i = 0; i < count; i++) {
      if (offset + 46 > end || u32(offset) !== 0x02014b50) throw new Error('工作簿目录损坏');
      const method = u16(offset + 10);
      const packed = u32(offset + 20);
      const size = u32(offset + 24);
      const nameSize = u16(offset + 28);
      const local = u32(offset + 42);
      const next = offset + 46 + nameSize + u16(offset + 30) + u16(offset + 32);
      total += size;
      if (next > end || u16(offset + 8) & 1 || ![0, 8].includes(method) || size > LIMIT || total > 64 * 1024 * 1024 ||
          local + 30 > end || u32(local) !== 0x04034b50) throw new Error('工作簿条目超出读取范围');
      const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameSize));
      const start = local + 30 + u16(local + 26) + u16(local + 28);
      if (start + packed > end || parts.has(name)) throw new Error('工作簿条目损坏');
      parts.set(name, { method, size, data: bytes.subarray(start, start + packed) });
      offset = next;
    }
    if (offset !== directoryEnd) throw new Error('工作簿目录损坏');

    async function read(part) {
      if (!part) return null;
      const { method, size, data } = part;
      if (method === 0) {
        if (size !== data.length) throw new Error('工作簿条目大小不符');
        return data;
      }
      const reader = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      const result = new Uint8Array(size);
      let written = 0;
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          if (written + value.length > size) throw new Error('工作簿条目大小不符');
          result.set(value, written);
          written += value.length;
        }
      } finally {
        await reader.cancel();
      }
      if (written !== size) throw new Error('工作簿条目大小不符');
      return result;
    }

    // Validate actual expanded lengths before reading worksheet XML.
    for (const part of parts.values()) await read(part);
    async function xml(path) {
      const data = await read(parts.get(path));
      if (!data) return null;
      const source = decoder.decode(data);
      if (/<!DOCTYPE/i.test(source)) throw new Error('工作簿含不支持的 XML 声明');
      const doc = new DOMParser().parseFromString(source, 'application/xml');
      if (doc.getElementsByTagName('parsererror').length) throw new Error('工作簿 XML 损坏');
      return doc.documentElement;
    }

    async function targets(path, type) {
      const slash = path.lastIndexOf('/') + 1;
      const directory = path.slice(0, slash);
      const root = await xml(directory + '_rels/' + path.slice(slash) + '.rels');
      const out = new Map();
      for (const rel of children(root, 'Relationship')) {
        if (!rel.getAttribute('Type')?.endsWith('/' + type) || rel.getAttribute('TargetMode') === 'External') continue;
        const url = new URL(rel.getAttribute('Target'), 'https://xlsx.invalid/' + path);
        if (url.origin === 'https://xlsx.invalid') out.set(rel.getAttribute('Id'), decodeURIComponent(url.pathname.slice(1)));
      }
      return out;
    }
    const workbook = await xml('xl/workbook.xml');
    const sheet = children(child(workbook, 'sheets'), 'sheet').find((item) => item.getAttribute('name') === '数据表');
    const id = (el) => el?.getAttributeNS(relationshipNamespace, 'id') || el?.getAttribute('r:id');
    const sheetPath = (await targets('xl/workbook.xml', 'worksheet')).get(id(sheet));
    if (!sheetPath) throw new Error('找不到“数据表”工作表，请上传本题的完成工作簿');
    const sheetXml = await xml(sheetPath);
    if (!sheetXml) throw new Error('工作表内容缺失');
    if (children(child(workbook, 'sheets'), 'sheet').length > 10) throw new Error('工作簿超过 10 张表');

    const styles = await xml('xl/styles.xml');
    const strings = children(await xml('xl/sharedStrings.xml'), 'si').map((item) =>
      descendants(item, 't').map((text) => text.textContent).join(''));
    const formats = new Map(children(child(styles, 'numFmts'), 'numFmt').map((item) =>
      [item.getAttribute('numFmtId'), item.getAttribute('formatCode')]));
    const fonts = children(child(styles, 'fonts'), 'font');
    const fills = children(child(styles, 'fills'), 'fill');
    const styleList = children(child(styles, 'cellXfs'), 'xf');
    const attribute = (node, key = 'val') => node?.getAttribute(key);
    const cells = new Map();
    const shared = new Map();
    for (const row of children(child(sheetXml, 'sheetData'), 'row')) {
      if (Number(attribute(row, 'r')) > 1000) throw new Error('工作表超过 1000 行');
      for (const cell of children(row, 'c')) {
        const address = attribute(cell, 'r');
        const column = address?.match(/^[A-Z]+/)?.[0] || '';
        if (!column || [...column].reduce((n, char) => n * 26 + char.charCodeAt(0) - 64, 0) > 100) {
          throw new Error('工作表超过 100 列');
        }
        const style = styleList[Number(attribute(cell, 's'))];
        const font = fonts[Number(attribute(style, 'fontId'))];
        const fill = child(fills[Number(attribute(style, 'fillId'))], 'patternFill');
        const kind = attribute(cell, 't');
        const raw = child(cell, 'v')?.textContent;
        let value = raw === undefined || raw === '' ? null : Number(raw);
        if (kind === 's') value = strings[Number(raw)];
        if (kind === 'inlineStr') value = descendants(child(cell, 'is'), 't').map((item) => item.textContent).join('');
        if (kind === 'str' || kind === 'e') value = raw;
        if (kind === 'b') value = raw === '1';
        const formulaNode = child(cell, 'f');
        const group = attribute(formulaNode, 'si');
        const formula = formulaNode?.textContent;
        if (group !== null && group !== undefined && formula) shared.set(group, { address, formula });
        const bold = child(font, 'b');
        cells.set(address, {
          value,
          text: String(value ?? ''),
          formula,
          result: formulaNode ? value : undefined,
          sharedGroup: group,
          alignment: { horizontal: attribute(child(style, 'alignment'), 'horizontal') },
          font: { name: attribute(child(font, 'name')), size: attribute(child(font, 'sz')), bold: Boolean(bold && !['0', 'false'].includes(attribute(bold))) },
          fill: { pattern: attribute(fill, 'patternType'), fgColor: { argb: attribute(child(fill, 'fgColor'), 'rgb') } },
          numFmt: formats.get(attribute(style, 'numFmtId'))
        });
      }
    }
    for (const [address, cell] of cells) {
      const base = shared.get(cell.sharedGroup);
      if (!cell.formula && base) {
        const delta = Number(address.match(/\d+$/)[0]) - Number(base.address.match(/\d+$/)[0]);
        cell.formula = base.formula.replace(/(\$?[CD])(\$?)(\d+)/gi, (_, col, anchor, row) =>
          col + anchor + (anchor ? row : Number(row) + delta));
      }
    }
    const widths = children(child(sheetXml, 'cols'), 'col');
    const sheetModel = {
      model: { merges: children(child(sheetXml, 'mergeCells'), 'mergeCell').map((item) => attribute(item, 'ref')) },
      getCell: (address, column) => cells.get(column ? String.fromCharCode(64 + column) + address : address) || {},
      getColumn: (column) => ({
        width: Number(attribute(widths.find((item) => Number(attribute(item, 'min')) <= column && Number(attribute(item, 'max')) >= column), 'width'))
      })
    };
    return {
      sheetXml,
      sheetModel,
      async charts() {
        const drawings = await targets(sheetPath, 'drawing');
        const charts = [];
        for (const drawing of children(sheetXml, 'drawing')) {
          const path = drawings.get(id(drawing));
          if (!path) continue;
          const chartPaths = await targets(path, 'chart');
          for (const ref of descendants(await xml(path), 'chart')) {
            const chartPath = chartPaths.get(id(ref));
            if (chartPath) charts.push(child(await xml(chartPath), 'chart'));
          }
        }
        return charts.filter(Boolean);
      }
    };
  }

  window.XXKExcelPackage = { open, child, children, descendants };
})();
