/* 信考通 · 应用逻辑
 * 无第三方依赖、无需构建；数据在本机 localStorage 中。
 */
(function () {
  'use strict';

  const XXK = window.XXK;
  const { exam, modules, questions, mocks, notes, labs, mustKnow, sources, disclaimer } = XXK;

  const qMap = new Map(questions.map((q) => [q.id, q]));
  const moduleMap = new Map(modules.map((m) => [m.id, m]));
  const mockMap = new Map(mocks.map((m) => [m.id, m]));
  const labMap = new Map(labs.map((lab) => [lab.id, lab]));
  const DEPLOY = Object.assign({ mode: 'local', pythonLab: true }, (XXK.deploy || {}));
  const PYTHON_LAB_ENABLED = DEPLOY.pythonLab !== false;
  const PYTHON_LAB_ENGINE = DEPLOY.pythonLabEngine || (DEPLOY.mode === 'static' ? 'pyodide' : 'server');
  const STORAGE_KEY = 'xinkao-tong-2027-v1';
  const DAY_MS = 86400000;
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const TYPE_LABEL = { single: '单选题', judge: '判断题', multi: '多选题', fill: '填空题', order: '排序题' };
  const PRACTICE_TYPES = [
    { id: 'all', label: '全部题型', match: () => true },
    { id: 'single', label: '单选 / 判断', match: (q) => q.type === 'single' || q.type === 'judge' },
    { id: 'fill', label: '填空', match: (q) => q.type === 'fill' },
    { id: 'multi', label: '多选', match: (q) => q.type === 'multi' },
    { id: 'order', label: '排序', match: (q) => q.type === 'order' }
  ];
  const NAV = [
    { id: 'home', label: '首页', icon: 'home', path: 'home', mobile: true },
    { id: 'practice', label: '刷题', icon: 'edit', path: 'practice', mobile: true },
    { id: 'labs', label: '操作题', shortLabel: '操作', icon: 'terminal', path: 'labs', mobile: true },
    { id: 'mock', label: '模考', icon: 'timer', path: 'mock', mobile: true },
    { id: 'wrong', label: '错题本', shortLabel: '错题', icon: 'notebook', path: 'wrong', mobile: true },
    { id: 'notes', label: '速记手册', shortLabel: '速记', icon: 'book', path: 'notes', mobile: true },
    { id: 'report', label: '学习报告', shortLabel: '报告', icon: 'chart', path: 'report', mobile: false }
  ];

  /* ── 图标 ────────────────────────────────────────────────────────────── */
  const ICONS = {
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/><path d="m18 5 2-2"/>',
    notebook: '<path d="M5 4a2 2 0 0 1 2-2h12v20H7a2 2 0 0 1-2-2Z"/><path d="M9 2v20"/><path d="M13 7h5M13 11h5"/>',
    book: '<path d="M12 7c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V5c-3.5 0-6 .5-8 2Z"/><path d="M12 7v14"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z"/>',
    flag: '<path d="M5 22V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
    play: '<path d="m7 4 12 8-12 8Z"/>',
    spark: '<path d="m12 2 1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>',
    code: '<path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 5-4 14"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    binary: '<rect x="3" y="3" width="7" height="8" rx="2"/><path d="M6.5 5v4"/><rect x="14" y="13" width="7" height="8" rx="2"/><path d="M17.5 15v4"/>',
    network: '<rect x="9" y="3" width="6" height="5" rx="1.5"/><rect x="3" y="16" width="6" height="5" rx="1.5"/><rect x="15" y="16" width="6" height="5" rx="1.5"/><path d="M12 8v4M6 16v-2h12v2"/>',
    flow: '<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v5a2 2 0 0 0 2 2H14"/><path d="m18.5 3 3 3-3 3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M7 7l1 13h8l1-13"/><path d="M10 11v5M14 11v5"/>'
  };
  function icon(name, size = 20, cls = '') {
    return `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
  }

  /* ── 通用工具 ────────────────────────────────────────────────────────── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
  function fmt(value) {
    return esc(value)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }
  function plain(value) {
    return String(value ?? '').replace(/`/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  }
  function snippet(value, max = 82) {
    const text = plain(value);
    return text.length > max ? text.slice(0, max) + '…' : text;
  }
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function dayKey(ts = Date.now()) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function addDays(date, n) {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  }
  function formatDateTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return `${d.getMonth() + 1} 月 ${d.getDate()} 日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  function formatClock(ts) {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  function formatMinutes(seconds) {
    const s = Math.max(0, Math.round(seconds));
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m === 0) return `${r} 秒`;
    return `${m} 分 ${String(r).padStart(2, '0')} 秒`;
  }
  function getTypeChoice(id) { return PRACTICE_TYPES.find((t) => t.id === id) || PRACTICE_TYPES[0]; }

  /* ── 学习状态 ────────────────────────────────────────────────────────── */
  function defaultState() {
    return { version: 1, attempts: {}, wrong: {}, daily: {}, mockHistory: [], activeMock: null, activePractice: null, labs: {} };
  }
  let state = loadState();
  const ui = {
    practiceModule: 'all',
    practiceType: 'all',
    practiceCount: 10,
    wrongFilter: 'all',
    resultFilter: 'wrong',
    resultHistoryId: null,
    notesQuery: '',
    submittingMock: false,
    labRunBusy: false,
    storageWarned: false
  };

  function loadState() {
    const blank = defaultState();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return blank;
      const loaded = Object.assign(blank, raw);
      loaded.attempts = loaded.attempts && typeof loaded.attempts === 'object' ? loaded.attempts : {};
      loaded.wrong = loaded.wrong && typeof loaded.wrong === 'object' ? loaded.wrong : {};
      loaded.daily = loaded.daily && typeof loaded.daily === 'object' ? loaded.daily : {};
      loaded.mockHistory = Array.isArray(loaded.mockHistory) ? loaded.mockHistory : [];
      loaded.labs = loaded.labs && typeof loaded.labs === 'object' ? loaded.labs : {};
      if (loaded.activePractice && (!Array.isArray(loaded.activePractice.ids) || !loaded.activePractice.ids.length)) loaded.activePractice = null;
      if (loaded.activeMock && (!loaded.activeMock.paperId || !mockMap.has(loaded.activeMock.paperId))) loaded.activeMock = null;
      return loaded;
    } catch (err) {
      return blank;
    }
  }
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      if (!ui.storageWarned) {
        ui.storageWarned = true;
        setTimeout(() => showToast('浏览器没有允许本地存储，关闭页面后进度可能丢失。', 'warn'), 500);
      }
    }
  }
  function getToday() {
    const entry = state.daily[dayKey()];
    return entry && typeof entry.answered === 'number' ? entry : { answered: 0, correct: 0 };
  }
  function getStreak() {
    let cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    if (!(state.daily[dayKey(cursor)]?.answered > 0)) cursor = addDays(cursor, -1);
    let streak = 0;
    while (state.daily[dayKey(cursor)]?.answered > 0) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }
  function getStats() {
    let totalAttempts = 0;
    let totalCorrect = 0;
    let seen = 0;
    for (const a of Object.values(state.attempts)) {
      totalAttempts += a.total || 0;
      totalCorrect += a.correct || 0;
      seen += (a.total || 0) > 0 ? 1 : 0;
    }
    const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : null;
    const wrongCount = Object.keys(state.wrong).filter((id) => qMap.has(id)).length;
    return {
      totalAttempts,
      totalCorrect,
      seen,
      accuracy,
      wrongCount,
      streak: getStreak(),
      today: getToday(),
      totalQuestions: questions.length
    };
  }
  function getModuleStats() {
    return modules.map((m) => {
      const pool = questions.filter((q) => q.module === m.id);
      let seen = 0;
      let total = 0;
      let correct = 0;
      let wrong = 0;
      for (const q of pool) {
        const a = state.attempts[q.id];
        if (a && a.total > 0) {
          seen += 1;
          total += a.total;
          correct += a.correct || 0;
        }
        if (state.wrong[q.id]) wrong += 1;
      }
      return {
        ...m,
        totalQ: pool.length,
        seen,
        totalAttempts: total,
        correctAttempts: correct,
        accuracy: total ? Math.round((correct / total) * 100) : null,
        coverage: pool.length ? Math.round((seen / pool.length) * 100) : 0,
        wrong
      };
    });
  }
  function getRecommendation() {
    const stats = getModuleStats();
    const attempted = stats.filter((m) => m.totalAttempts > 0);
    if (!attempted.length) {
      return {
        module: moduleMap.get('python'),
        text: '还没有练习记录。先用一组 12 题的每日一练，把题型和节奏摸清楚；系统会按你的正确率调整建议。',
        label: '从每日一练开始'
      };
    }
    const weak = attempted.filter((m) => m.totalAttempts >= 4 && m.accuracy < 80).sort((a, b) => a.accuracy - b.accuracy)[0];
    if (weak) {
      return {
        module: weak,
        text: `这一块目前正确率 ${weak.accuracy}%，是当前最该补的知识点。先翻一遍速记，再做 10 题专项，把错因收进错题本。`,
        label: '去练 10 题'
      };
    }
    const low = stats.slice().sort((a, b) => a.coverage - b.coverage || (a.accuracy ?? 101) - (b.accuracy ?? 101))[0];
    return {
      module: low,
      text: `这一块只覆盖了 ${low.coverage}% 的题目，题库还有 ${low.totalQ - low.seen} 题没练。补完这块，知识地图会更完整。`,
      label: '去练 10 题'
    };
  }
  function examWindow(year) {
    return {
      year,
      start: Date.parse(`${year}-01-09T00:00:00+08:00`),
      endExclusive: Date.parse(`${year}-01-12T00:00:00+08:00`)
    };
  }
  function getCountdown(now = Date.now()) {
    // 按北京时间取“今年”，避免本机时区不同导致跨年那天算错一年。
    const shanghaiYear = new Date(now + 8 * 3600000).getUTCFullYear();
    let window = examWindow(shanghaiYear);
    if (now >= window.endExclusive) window = examWindow(shanghaiYear + 1);
    if (now < window.start) {
      return {
        phase: 'before',
        days: Math.max(0, Math.ceil((window.start - now) / DAY_MS)),
        year: window.year
      };
    }
    return { phase: 'during', year: window.year };
  }
  function getHistoryById(id) { return state.mockHistory.find((h) => h.id === id) || null; }
  function getBestHistory(paperId) {
    const list = state.mockHistory.filter((h) => h.paperId === paperId);
    if (!list.length) return null;
    return list.slice().sort((a, b) => b.score - a.score || b.submittedAt - a.submittedAt)[0];
  }

  /* ── 作答判定 ────────────────────────────────────────────────────────── */
  function canonical(value) {
    return String(value ?? '')
      .normalize('NFKC')
      .trim()
      .toLowerCase()
      .replace(/[“”„‟″]/g, '"')
      .replace(/[‘’‚‛′]/g, "'")
      .replace(/'/g, '"')
      .replace(/\s+/g, '')
      .replace(/^=+/, '')
      .replace(/[;；。]+$/, '')
      .replace(/[:：]+$/, '');
  }
  function isBlankAnswer(q, value) {
    if (value === null || value === undefined) return true;
    if (q.type === 'fill') return typeof value !== 'string' || !value.trim();
    if (q.type === 'multi' || q.type === 'order') return !Array.isArray(value) || value.length === 0;
    return false;
  }
  function checkAnswer(q, value) {
    if (!q || value === null || value === undefined) return false;
    if (q.type === 'single' || q.type === 'judge') {
      return Number.isInteger(value) && value === q.answer;
    }
    if (q.type === 'multi') {
      if (!Array.isArray(value) || !value.length) return false;
      const got = value.map(Number).sort((a, b) => a - b);
      const expected = q.answers.slice().sort((a, b) => a - b);
      return got.length === expected.length && got.every((v, i) => v === expected[i]);
    }
    if (q.type === 'fill') {
      if (typeof value !== 'string' || !value.trim()) return false;
      return q.answers.some((a) => canonical(a) === canonical(value));
    }
    if (q.type === 'order') {
      if (!Array.isArray(value) || value.length !== q.answer.length) return false;
      return value.every((v, i) => v === q.answer[i]);
    }
    return false;
  }
  function optionLetter(i) { return LETTERS[i] || String.fromCharCode(65 + i); }
  function correctAnswerText(q) {
    if (q.type === 'single' || q.type === 'judge') return `${optionLetter(q.answer)}. ${q.options[q.answer]}`;
    if (q.type === 'multi') return q.answers.map((i) => `${optionLetter(i)}. ${q.options[i]}`).join('；');
    if (q.type === 'fill') return q.answers[0];
    if (q.type === 'order') return q.answer.map((i) => q.items[i]).join(' → ');
    return '';
  }
  function userAnswerText(q, value) {
    if (isBlankAnswer(q, value)) return '未作答';
    if (q.type === 'single' || q.type === 'judge') {
      return Number.isInteger(value) && q.options[value] !== undefined ? `${optionLetter(value)}. ${q.options[value]}` : '未作答';
    }
    if (q.type === 'multi') {
      if (!Array.isArray(value)) return '未作答';
      return value.slice().sort((a, b) => a - b).map((i) => `${optionLetter(i)}. ${q.options[i]}`).join('；');
    }
    if (q.type === 'fill') return String(value);
    if (q.type === 'order') {
      if (!Array.isArray(value)) return '未作答';
      return value.map((i) => q.items[i]).join(' → ');
    }
    return '未作答';
  }
  function getOrderValue(q, value) {
    if (Array.isArray(value) && value.length === q.items.length) return value.slice();
    return q.items.map((_, i) => i);
  }
  function hasAnswer(q, value) {
    if (q.type === 'order') return Array.isArray(value) && value.length === q.items.length;
    return !isBlankAnswer(q, value);
  }

  /* ── 记录一次作答 ────────────────────────────────────────────────────── */
  function recordAttempt(qid, correct, value) {
    const now = Date.now();
    const a = state.attempts[qid] || { total: 0, correct: 0 };
    a.total += 1;
    if (correct) a.correct += 1;
    a.lastCorrect = correct;
    a.lastAnswer = value;
    a.lastAt = now;
    state.attempts[qid] = a;

    const key = dayKey(now);
    const d = state.daily[key] || { answered: 0, correct: 0 };
    d.answered += 1;
    if (correct) d.correct += 1;
    state.daily[key] = d;

    if (correct) {
      if (state.wrong[qid]) delete state.wrong[qid];
    } else {
      const w = state.wrong[qid] || { count: 0, addedAt: now };
      w.count += 1;
      w.lastAt = now;
      state.wrong[qid] = w;
    }
  }

  /* ── 题目渲染 ────────────────────────────────────────────────────────── */
  function renderQMeta(q, opts = {}) {
    const m = moduleMap.get(q.module) || { short: q.module, color: '#4f5c53', soft: '#eee8da' };
    const num = opts.num ? `<span class="q-id">第 ${opts.num} 题${opts.total ? ` / ${opts.total}` : ''}</span>` : '';
    return `<div class="q-meta">
      <span class="badge" style="background:${m.soft};color:${m.color}"><span class="dot"></span>${esc(m.short)}</span>
      <span class="badge badge-soft">${TYPE_LABEL[q.type] || '题目'}</span>
      ${q.level ? `<span class="badge badge-soft">${esc(q.level)}</span>` : ''}
      ${q.topic ? `<span class="badge badge-soft">${esc(q.topic)}</span>` : ''}
      ${num}
    </div>`;
  }
  function renderPrompt(q, opts = {}) {
    return `<h2 class="q-stem">${fmt(q.stem)}</h2>${q.code ? `<pre class="code-block"><code>${esc(q.code)}</code></pre>` : ''}`;
  }
  function optionStateClass(q, value, i, checked) {
    let cls = 'option' + (q.type === 'multi' ? ' multi' : '');
    if (!checked) return cls;
    const isCorrectOption = q.type === 'multi' ? q.answers.includes(i) : i === q.answer;
    const chosen = q.type === 'multi' ? (Array.isArray(value) && value.includes(i)) : value === i;
    if (isCorrectOption) cls += ' is-correct';
    else if (chosen) cls += ' is-wrong';
    else cls += ' is-muted';
    return cls;
  }
  function renderAnswerArea(q, response, mode) {
    const value = response ? response.value : null;
    const checked = !!(response && response.checked);
    const reviewing = mode === 'review';
    const disabled = checked || reviewing ? ' disabled' : '';
    const dataChoice = mode === 'practice' ? 'data-practice-choice' : mode === 'mock' ? 'data-mock-choice' : '';
    const dataFill = mode === 'practice' ? 'data-practice-fill' : mode === 'mock' ? 'data-mock-fill' : '';

    if (q.type === 'single' || q.type === 'judge') {
      const name = `${mode}-${q.id}`;
      return `<div class="option-list" role="radiogroup" aria-label="${q.type === 'judge' ? '判断题选项' : '单选题选项'}">${q.options.map((opt, i) => {
        const isChecked = value === i ? ' checked' : '';
        return `<label class="${optionStateClass(q, value, i, checked)}">
          <input type="radio" name="${esc(name)}" value="${i}" ${dataChoice} data-qid="${q.id}"${isChecked}${disabled}>
          <span class="opt-mark"><span class="opt-letter">${optionLetter(i)}</span></span>
          <span class="opt-text">${fmt(opt)}</span>
        </label>`;
      }).join('')}</div>`;
    }

    if (q.type === 'multi') {
      const name = `${mode}-${q.id}`;
      const arr = Array.isArray(value) ? value : [];
      return `<div class="option-list" role="group" aria-label="多选题选项，选出所有正确项">${q.options.map((opt, i) => {
        const isChecked = arr.includes(i) ? ' checked' : '';
        return `<label class="${optionStateClass(q, value, i, checked)}">
          <input type="checkbox" name="${esc(name)}" value="${i}" ${dataChoice} data-qid="${q.id}"${isChecked}${disabled}>
          <span class="opt-mark"><span class="opt-letter">${optionLetter(i)}</span></span>
          <span class="opt-text">${fmt(opt)}</span>
        </label>`;
      }).join('')}</div>`;
    }

    if (q.type === 'fill') {
      const cls = checked ? (response.correct ? ' is-correct' : ' is-wrong') : '';
      const text = value === null || value === undefined ? '' : String(value);
      const helper = mode === 'review' ? '' : '<div class="fill-help">不区分大小写和空格；公式开头的 = 可写可不写。</div>';
      return `<div class="fill-wrap">
        <input class="fill-input${cls}" type="text" ${dataFill} data-qid="${q.id}" value="${esc(text)}" placeholder="${esc(q.placeholder || '在这里作答')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${disabled} aria-label="答案输入框">
        ${helper}
      </div>`;
    }

    if (q.type === 'order') {
      const order = getOrderValue(q, value);
      const rows = order.map((itemIndex, pos) => {
        const stateCls = checked ? (itemIndex === q.answer[pos] ? ' is-correct' : ' is-wrong') : '';
        const controls = !checked && !reviewing ? `<div class="order-controls">
          <button type="button" data-action="order-move" data-context="${mode}" data-pos="${pos}" data-dir="-1" aria-label="把第 ${pos + 1} 项上移" ${pos === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" data-action="order-move" data-context="${mode}" data-pos="${pos}" data-dir="1" aria-label="把第 ${pos + 1} 项下移" ${pos === order.length - 1 ? 'disabled' : ''}>↓</button>
        </div>` : '';
        return `<li class="order-item${stateCls}">
          <span class="order-text">${fmt(q.items[itemIndex])}</span>
          ${controls}
        </li>`;
      }).join('');
      return `<ol class="order-list">${rows}</ol>`;
    }
    return '';
  }
  function renderFeedback(q, response) {
    const correct = !!(response && response.correct);
    const blank = isBlankAnswer(q, response ? response.value : null);
    const head = blank ? '未作答' : correct ? '回答正确' : '这题没答对';
    const headIcon = blank ? icon('info', 17) : icon(correct ? 'check' : 'x', 17);
    const answerLine = correct || blank ? '' : `<p class="feedback-answer"><b>你的答案：</b>${fmt(userAnswerText(q, response.value))}<br><b>正确答案：</b>${fmt(correctAnswerText(q))}</p>`;
    return `<div class="feedback${correct ? '' : ' is-wrong'}" role="status">
      <div class="feedback-head">${headIcon}${head}</div>
      ${answerLine}
      <div class="explain"><span class="explain-label">解析</span>${fmt(q.explain)}</div>
    </div>`;
  }
  function renderReviewItem(q, userValue, opts = {}) {
    const correct = checkAnswer(q, userValue);
    const blank = isBlankAnswer(q, userValue);
    const open = opts.open === true ? ' open' : '';
    const statusCls = blank ? 'skip' : correct ? 'ok' : 'bad';
    const statusChar = blank ? '–' : correct ? '✓' : '×';
    return `<details class="review-item"${open} data-qid="${q.id}">
      <summary>
        <span class="review-status ${statusCls}" aria-hidden="true">${statusChar}</span>
        <span class="review-summary-text">${opts.num ? `<b>第 ${opts.num} 题</b> · ` : ''}${esc(snippet(q.stem, 78))}</span>
      </summary>
      <div class="review-detail">
        ${renderQMeta(q, { num: opts.num, total: opts.total })}
        ${renderPrompt(q)}
        ${renderAnswerArea(q, { value: userValue, checked: true, correct }, 'review')}
        ${renderFeedback(q, { value: userValue, checked: true, correct })}
      </div>
    </details>`;
  }
  function renderReviewDetail(q, userValue) {
    const correct = checkAnswer(q, userValue);
    return `${renderQMeta(q)}
      ${renderPrompt(q)}
      ${renderAnswerArea(q, { value: userValue, checked: true, correct }, 'review')}
      ${renderFeedback(q, { value: userValue, checked: true, correct })}`;
  }

  /* ── 弹窗 / Toast ────────────────────────────────────────────────────── */
  let modalCallback = null;
  let modalPreviousFocus = null;
  function openModal({ eyebrow = 'CONFIRM', title, body, confirmLabel = '确认', cancelLabel = '取消', confirmClass = 'btn-primary', onConfirm }) {
    modalPreviousFocus = document.activeElement;
    modalCallback = onConfirm || null;
    $('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="modal-backdrop">
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <span class="modal-eyebrow">${esc(eyebrow)}</span>
        <h2 id="modal-title">${esc(title)}</h2>
        <p>${body}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-sm btn-outline" data-action="modal-close">${esc(cancelLabel)}</button>
          <button type="button" class="btn btn-sm ${confirmClass}" data-action="modal-confirm">${esc(confirmLabel)}</button>
        </div>
      </div>
    </div>`;
    document.body.classList.add('modal-open');
    const focusTarget = $('.modal-actions [data-action="modal-confirm"]');
    if (focusTarget) setTimeout(() => focusTarget.focus(), 20);
  }
  function closeModal(restoreFocus = true) {
    const root = $('#modal-root');
    if (!root || !root.firstChild) return;
    root.innerHTML = '';
    document.body.classList.remove('modal-open');
    modalCallback = null;
    if (restoreFocus && modalPreviousFocus && typeof modalPreviousFocus.focus === 'function') {
      try { modalPreviousFocus.focus(); } catch (err) { /* 忽略已消失的元素 */ }
    }
    modalPreviousFocus = null;
  }
  function showToast(message, type = 'info') {
    const root = $('#toast-root');
    if (!root) return;
    const node = document.createElement('div');
    node.className = 'toast' + (type === 'warn' ? ' is-warn' : '');
    node.textContent = message;
    root.appendChild(node);
    setTimeout(() => {
      node.classList.add('is-hide');
      setTimeout(() => node.remove(), 280);
    }, 2700);
  }

  /* ── 页面外壳 ────────────────────────────────────────────────────────── */
  function routeSection(route) {
    if (route === 'mock/run' || route.startsWith('result/')) return 'mock';
    return route.split('/')[0] || 'home';
  }
  function renderChrome(route) {
    const isExam = route === 'mock/run';
    document.body.classList.toggle('is-exam', isExam);
    const headerEl = $('#site-header');
    const bottomEl = $('#bottom-nav');
    const footerEl = $('#site-footer');

    if (isExam) {
      headerEl.hidden = true;
      headerEl.innerHTML = '';
      bottomEl.innerHTML = '';
      footerEl.hidden = true;
      return;
    }
    headerEl.hidden = false;
    footerEl.hidden = false;

    const active = routeSection(route);
    const s = getStats();
    const today = getToday();
    headerEl.innerHTML = `<header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#/home" aria-label="信考通首页">
          <span class="brand-mark" aria-hidden="true">信</span>
          <span class="brand-copy"><strong>信考通</strong><small>江苏信息技术合格考</small></span>
        </a>
        <nav class="topnav" aria-label="主导航">
          ${NAV.map((n) => `<a href="#/${n.path}" class="${active === n.id ? 'is-active' : ''}"${active === n.id ? ' aria-current="page"' : ''}>${n.label}</a>`).join('')}
        </nav>
        <div class="top-stats">
          <a class="chip chip-streak" href="#/report" title="连续学习天数：每天至少作答 1 题">${icon('spark', 13)} 连续 <b>${s.streak}</b> 天</a>
          <a class="chip chip-today" href="#/practice" title="今日已作答 / 每日目标">${icon('edit', 13)} 今日 <b>${today.answered}</b>/${exam.dailyGoal}</a>
        </div>
      </div>
    </header>`;
    bottomEl.innerHTML = `<nav class="mobile-nav" aria-label="移动端主导航">
      ${NAV.filter((n) => n.mobile).map((n) => `<a href="#/${n.path}" class="${active === n.id ? 'is-active' : ''}"${active === n.id ? ' aria-current="page"' : ''}>
        <span class="mobile-ico">${icon(n.icon, 20)}</span><span>${n.shortLabel || n.label}</span>
      </a>`).join('')}
    </nav>`;
  }

  /* ── 首页 ────────────────────────────────────────────────────────────── */
  function admitCard(cd) {
    let countMarkup;
    let countNote;
    if (cd.phase === 'before') {
      countMarkup = `<span class="count-num">${cd.days}</span><span class="count-side"><b>天</b>距 1 月 9 日首场</span>`;
      countNote = '准备时间';
    } else if (cd.phase === 'during') {
      countMarkup = `<span class="count-num count-phase">考试进行中</span><span class="count-side"><b>稳住</b>正常发挥</span>`;
      countNote = '考试周';
    }
    // 2027 是已有官方公告的考试年；之后的年份按“每年 1 月 9 日”滚动推算，不能冒充官方通知。
    const official = cd.year === exam.year;
    const timeNote = official ? '时间来自江苏省教育考试院公开信息' : '按每年 1 月 9 日窗口推算';
    return `<div class="admit-card" aria-label="考试信息卡">
      <div class="admit-top"><span>${cd.year} · 江苏</span><span>ADMIT CARD</span></div>
      <div class="admit-title">信息技术<br><span>合格性考试</span></div>
      <div class="admit-meta">
        <div><label>考试形式</label><b>上机 · 60 分钟</b></div>
        <div><label>卷面满分</label><b>100 分</b></div>
        <div><label>考试时间</label><b>1 月 9—11 日</b></div>
        <div><label>你的战场</label><b>Python · 表格 · Access</b></div>
      </div>
      <div class="admit-divider" aria-hidden="true"></div>
      <div class="admit-count">${countMarkup}</div>
      <div class="admit-bottom">
        <div class="admit-barcode" aria-hidden="true"></div>
        <div class="admit-id">${countNote}<br>JSDZ / XXK / ${String(cd.year).slice(-2)}</div>
      </div>
      <div class="admit-note"><span>${timeNote}</span><span>场次以准考证为准</span></div>
      <div class="stamp" aria-hidden="true">必过<small>GOOD LUCK</small></div>
    </div>`;
  }

  function renderHome() {
    const s = getStats();
    const cd = getCountdown();
    const today = getToday();
    const goal = exam.dailyGoal;
    const goalPct = Math.min(100, Math.round((today.answered / goal) * 100));
    const activePractice = state.activePractice && !state.activePractice.finished ? state.activePractice : null;
    const resumeAction = activePractice ? 'resume-practice' : 'start-daily';
    const resumeLabel = activePractice ? '继续上次练习' : '开始今日一练';
    const modStats = getModuleStats();
    const rec = getRecommendation();
    const readMins = notes.reduce((sum, n) => sum + n.readMins, 0);
    const mainModules = modules.slice(0, 3);
    const otherModules = modules.slice(3);
    const activeMock = state.activeMock ? mockMap.get(state.activeMock.paperId) : null;

    const labsDone = labs.filter((lab) => state.labs[lab.id]?.passed).length;
    const labCallout = `<a class="lab-callout" href="#/labs">
      <div class="lab-callout-copy">
        <span class="kicker">HANDS-ON LAB · 上机操作题</span>
        <h2>真正的操作题：<br>下载素材，动手做。</h2>
        <p>Python ×${labs.filter((l) => l.kind === 'python').length} · Excel ×${labs.filter((l) => l.kind === 'excel').length} · Access ×${labs.filter((l) => l.kind === 'access').length}。${labs.length} 道完整上机题，每题 10 分、5 个评分点。${PYTHON_LAB_ENABLED ? 'Python 是程序填空题，可以在线运行判分；' : 'Python 可以在线编辑、下载到本机运行；'}Excel 和 Access 有真实素材、详细步骤和参考答案。</p>
        <div class="lab-callout-tags"><span class="badge badge-soft">${icon('code', 13)} Python × ${labs.filter((l) => l.kind === 'python').length}</span><span class="badge badge-soft">${icon('table', 13)} Excel × ${labs.filter((l) => l.kind === 'excel').length}</span><span class="badge badge-soft">${icon('database', 13)} Access × ${labs.filter((l) => l.kind === 'access').length}</span><span class="badge badge-soft">${icon('file', 13)} 可下载素材</span></div>
      </div>
      <div class="lab-callout-side">
        <span class="lab-callout-mark" aria-hidden="true">LAB</span>
        <span class="btn btn-primary">进入操作题 ${icon('arrowRight', 17)}</span>
        <small>${labsDone} / ${labs.length} 道已完成</small>
      </div>
    </a>`;

    const quickDaily = `<a class="quick-card primary" href="#/${activePractice ? 'practice/run' : 'practice'}" data-action="${resumeAction}">
      <span class="quick-top"><span class="quick-icon">${icon(activePractice ? 'play' : 'spark', 20)}</span><span class="quick-no">01 / DAILY</span></span>
      <h3>${activePractice ? '继续上次练习' : '每日一练'}</h3>
      <p class="quick-desc">8 道单选 + 2 道 Python + 2 道办公操作，刚好 12 题。按你的错题和未练题智能拼卷。</p>
      <div class="quick-progress" aria-hidden="true"><i style="width:${goalPct}%"></i></div>
      <div class="quick-foot"><span>${today.answered >= goal ? '今日目标已达成' : `今日进度 ${Math.min(today.answered, goal)} / ${goal}`}</span><span class="quick-arrow">${icon('arrowRight', 17)}</span></div>
    </a>`;

    const quickWrong = `<a class="quick-card warm" href="#/wrong">
      <span class="quick-top"><span class="quick-icon">${icon('notebook', 20)}</span><span class="quick-no">02 / REVIEW</span></span>
      <h3>错题回收站</h3>
      <p class="quick-desc">${s.wrongCount ? `还有 ${s.wrongCount} 道错题等你回收。打开看解析，再练到会。` : '现在没有待收错题。答错的题会自动进来，答对一次就移出。'}</p>
      <div class="quick-foot"><span>${s.wrongCount ? `待收 ${s.wrongCount} 道` : '错题本空空的'}</span><span class="quick-arrow">${icon('arrowRight', 17)}</span></div>
    </a>`;

    const quickNotes = `<a class="quick-card sunny" href="#/notes">
      <span class="quick-top"><span class="quick-icon">${icon('book', 20)}</span><span class="quick-no">03 / NOTES</span></span>
      <h3>考前速记</h3>
      <p class="quick-desc">${mustKnow.length} 条必背 + ${notes.length} 份手册：Python 套路、表格函数、Access 与 SQL，考前只看这一本。</p>
      <div class="quick-foot"><span>${notes.length} 份 · 约 ${readMins} 分钟</span><span class="quick-arrow">${icon('arrowRight', 17)}</span></div>
    </a>`;

    const battleCards = mainModules.map((m) => {
      const ms = modStats.find((x) => x.id === m.id);
      const tip = `${m.name}：题库 ${ms.totalQ} 题，已练覆盖 ${ms.coverage}%${ms.accuracy === null ? '' : `，正确率 ${ms.accuracy}%`}`;
      return `<a class="battle-card" href="#/practice" data-action="goto-module-practice" data-module="${m.id}" style="--mc:${m.color};--ms:${m.soft}" aria-label="${esc(tip)}" title="${esc(tip)}">
        <span class="bc-top"><span class="module-icon">${icon(m.icon, 22)}</span><span class="bc-no">${m.no}</span></span>
        <span class="bc-kicker">${esc(m.kicker)}</span>
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <span class="bc-foot"><span>${ms.totalQ} 题</span><span class="mini-progress" aria-hidden="true"><i style="width:${ms.coverage}%"></i></span><span class="bc-arrow">${icon('arrowRight', 15)}</span></span>
      </a>`;
    }).join('');

    const miniCards = otherModules.map((m) => {
      const ms = modStats.find((x) => x.id === m.id);
      return `<a class="mini-module" href="#/practice" data-action="goto-module-practice" data-module="${m.id}" style="--mc:${m.color};--ms:${m.soft}">
        <span class="module-icon">${icon(m.icon, 16)}</span>
        <span class="mini-copy">${esc(m.short)}<small>${ms.totalQ} 题 · 覆盖 ${ms.coverage}%</small></span>
      </a>`;
    }).join('');

    const examRows = exam.structure.map((row) => `<div class="exam-row tone-${row.tone}" title="${esc(row.detail)}">
      <div class="exam-row-head"><b>${esc(row.label)}</b><span>${row.score} 分</span></div>
      <div class="exam-track"><i class="exam-fill" style="--w:${row.score}%"></i></div>
    </div>`).join('');

    const mapRows = modStats.map((m) => `<a class="map-row" href="#/practice" data-action="goto-module-practice" data-module="${m.id}" style="--mc:${m.color}" aria-label="去练${esc(m.name)}，已练覆盖 ${m.coverage}%${m.accuracy === null ? '' : `，正确率 ${m.accuracy}%`}">
      <span class="map-no">${m.no}</span>
      <span class="map-name">${esc(m.name)}</span>
      <span class="map-bar" aria-hidden="true"><i style="width:${m.coverage}%"></i></span>
      <span class="map-rate">${m.coverage}%</span>
      <span class="map-arrow" aria-hidden="true">→</span>
    </a>`).join('');

    return `<div class="page home-page">
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow"><span class="eyebrow-dot"></span>${cd.year} 江苏 · 高中信息技术 · 合格考</span>
          <h1>把合格考，<br><span class="marker">练成送分题。</span></h1>
          <p class="hero-lead">先把 <strong>Python、表格、Access</strong> 三个主战场练熟，再用整卷模拟找节奏。答错的题自动收进错题本，答对一次就移出——每天 12 题，把会做的变成稳拿的分。</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="#/${activePractice ? 'practice/run' : 'practice'}" data-action="${resumeAction}">${icon(activePractice ? 'play' : 'spark', 19)} ${resumeLabel} ${icon('arrowRight', 18)}</a>
            <a class="btn btn-outline btn-lg" href="#/mock">${icon('timer', 18)} 做一套 60 分钟模考</a>
          </div>
          <div class="hero-meta">
            <span>${icon('check', 14)} ${questions.length} 道原创仿真题</span><span class="sep" aria-hidden="true"></span>
            <span>${icon('book', 14)} ${notes.length} 份速记手册</span><span class="sep" aria-hidden="true"></span>
            <span>${icon('timer', 14)} 2 套全真结构卷</span><span class="sep" aria-hidden="true"></span>
            <span>${icon('terminal', 14)} ${labs.length} 道上机操作题</span>
            ${activeMock ? `<a class="meta-link" href="#/mock/run">模考进行中 · ${esc(activeMock.title)} →</a>` : ''}
          </div>
        </div>
        <div class="hero-visual"><img class="hero-desk-art" src="assets/3d/hero-study-desk-720.webp" srcset="assets/3d/hero-study-desk-720.webp 1x, assets/3d/hero-study-desk-1440.webp 2x" width="720" height="720" alt="" aria-hidden="true" fetchpriority="high">${admitCard(cd)}</div>
      </section>

      <section class="stats-band" aria-label="学习数据概览">
        <div class="stat-cell">
          <span class="stat-label">${icon('check', 14)} 已练题目</span>
          <div class="stat-value"><b>${s.seen}</b><small>/ ${s.totalQuestions} 题</small></div>
          <div class="stat-sub">累计作答 ${s.totalAttempts} 次</div>
        </div>
        <div class="stat-cell">
          <span class="stat-label">${icon('chart', 14)} 总体正确率</span>
          <div class="stat-value"><b>${s.accuracy === null ? '—' : s.accuracy + '%'}</b><small>${s.accuracy === null ? '等待第一题' : '包括所有练习与模考'}</small></div>
          <div class="stat-sub">${s.accuracy === null ? '先做一组，数据才会亮起来' : `答对 ${s.totalCorrect} / ${s.totalAttempts} 次`}</div>
        </div>
        <div class="stat-cell">
          <span class="stat-label">${icon('spark', 14)} 连续学习</span>
          <div class="stat-value"><b>${s.streak}</b><small>天</small></div>
          <div class="stat-sub">今日已答 ${today.answered} 题 · 目标 ${goal} 题</div>
        </div>
        <div class="stat-cell">
          <span class="stat-label">${icon('notebook', 14)} 待收错题</span>
          <div class="stat-value"><b>${s.wrongCount}</b><small>道</small></div>
          <div class="stat-sub">答错自动收录，答对一次移出</div>
        </div>
      </section>

      <section class="page-section">
        <div class="section-head">
          <div><span class="kicker">START HERE</span><h2>今天，从哪开始？</h2></div>
          <p>不用想太多：想练手感就点每日一练，想补洞就开错题本，想背重点就翻速记。</p>
        </div>
        <div class="quick-grid">${quickDaily}${quickWrong}${quickNotes}</div>
        ${labCallout}
      </section>

      <section class="page-section">
        <div class="section-head">
          <div><span class="kicker">THE BIG THREE</span><h2>三科主战场</h2></div>
          <a class="section-link" href="#/practice">全部模块和题型 ${icon('arrowRight', 15)}</a>
        </div>
        <div class="home-split">
          <div>
            <div class="battle-grid">${battleCards}</div>
            <div class="mini-modules">${miniCards}</div>
          </div>
          <aside class="exam-panel">
            <span class="kicker">EXAM MAP</span>
            <h3>100 分，<br>长这样。</h3>
            <p>上机 60 分钟 · 公开题型结构拆分 · 以正式考试说明为准</p>
            ${examRows}
            <div class="exam-foot"><span>${icon('clock', 14)} 60 分钟 · 100 分</span><a href="#/about">来源与说明 ${icon('arrowRight', 13)}</a></div>
          </aside>
        </div>
      </section>

      <section class="page-section">
        <div class="section-head">
          <div><span class="kicker">KNOWLEDGE MAP</span><h2>你的知识地图</h2></div>
          <a class="section-link" href="#/report">看完整学习报告 ${icon('arrowRight', 15)}</a>
        </div>
        <div class="home-split">
          <div class="card map-card">
            <div class="map-head">
              <div><span class="kicker">COVERAGE</span><h3>已练覆盖度</h3></div>
              <p>进度 = 已练 ÷ 模块总题数<br>点任意一行去练</p>
            </div>
            ${mapRows}
          </div>
          <aside class="rec-card">
            <span class="rec-sticker">${icon('spark', 12)} 下一站建议</span>
            <h3>${rec.module ? `先补「${esc(rec.module.short)}」` : '从每日一练开始'}</h3>
            <p>${esc(rec.text)}</p>
            <a class="btn btn-primary" href="#/practice" data-action="goto-module-practice" data-module="${rec.module.id}">${icon('arrowRight', 17)} ${esc(rec.label)}</a>
            <div class="rec-note">不确定从哪开始？<a href="#/notes">先花 5 分钟翻速记</a>，再回来练专项。操作题的答题流程也写在手册里。</div>
          </aside>
        </div>
        <div class="home-source">
          <span>${cd.year === exam.year ? `官方机考时间：${exam.year} 年 1 月 9—11 日，每场 60 分钟。来源：江苏省教育考试院。` : `${cd.year} 年倒计时按“每年 1 月 9 日”滚动计算；具体安排以江苏省教育考试院公布为准。`}</span>
          <a href="#/about">考试信息与来源 →</a>
        </div>
      </section>
    </div>`;
  }

  /* ── 刷题：选题与组卷 ────────────────────────────────────────────────── */
  function practicePool(moduleId = 'all', typeId = 'all') {
    const type = getTypeChoice(typeId);
    return questions.filter((q) => (moduleId === 'all' || q.module === moduleId) && type.match(q));
  }
  function smartPick(pool, n, exclude = new Set()) {
    const candidates = pool.filter((q) => !exclude.has(q.id));
    const score = (q) => {
      const a = state.attempts[q.id];
      if (state.wrong[q.id]) return 3.2 + Math.random();
      if (!a || !a.total) return 1.5 + Math.random();
      return Math.max(0, 1 - a.correct / a.total) * 2 + Math.random() * 0.8;
    };
    return candidates.slice().sort((a, b) => score(b) - score(a)).slice(0, n);
  }
  function dailyPick(pool, n, exclude) {
    const unseen = shuffle(pool.filter((q) => !exclude.has(q.id) && !(state.attempts[q.id] && state.attempts[q.id].total)));
    const got = unseen.slice(0, n);
    if (got.length < n) {
      const restExclude = new Set([...exclude, ...got.map((q) => q.id)]);
      got.push(...smartPick(pool, n - got.length, restExclude));
    }
    return got;
  }
  function dailyCapacityDays() {
    const single = (q) => q.type === 'single' || q.type === 'judge';
    const fill = (q) => q.type === 'fill' || q.type === 'order';
    const counts = [];
    for (const m of modules) counts.push(Math.floor(questions.filter((q) => q.module === m.id && single(q)).length / (m.id === 'python' ? 2 : 1)));
    for (const mid of ['python', 'excel', 'access']) counts.push(Math.floor(questions.filter((q) => q.module === mid && fill(q)).length / (mid === 'python' ? 2 : 1)));
    return Math.min(...counts);
  }
  function buildDailyIds() {
    const used = new Set();
    const picked = [];
    const add = (pool, n) => {
      const got = dailyPick(pool, n, used);
      got.forEach((q) => { used.add(q.id); picked.push(q.id); });
    };
    const singlePool = questions.filter((q) => q.type === 'single' || q.type === 'judge');
    [['python', 2], ['excel', 1], ['access', 1], ['data', 1], ['system', 1], ['algo', 1], ['security', 1]].forEach(([mid, n]) => {
      add(singlePool.filter((q) => q.module === mid), n);
    });
    add(questions.filter((q) => q.module === 'python' && (q.type === 'fill' || q.type === 'order')), 2);
    add(questions.filter((q) => q.module === 'excel' && (q.type === 'fill' || q.type === 'order')), 1);
    add(questions.filter((q) => q.module === 'access' && (q.type === 'fill' || q.type === 'order')), 1);
    if (picked.length < exam.dailyGoal) add(questions, exam.dailyGoal - picked.length);
    return picked.slice(0, exam.dailyGoal);
  }
  function ensurePracticeResponse(qid, p = state.activePractice) {
    if (!p) return null;
    if (!p.responses) p.responses = {};
    if (!p.responses[qid]) p.responses[qid] = { value: null, checked: false, correct: null };
    return p.responses[qid];
  }
  function practiceAnsweredCount(p) {
    return p.ids.filter((id) => p.responses?.[id]?.checked).length;
  }
  function practiceCorrectCount(p) {
    return p.ids.filter((id) => p.responses?.[id]?.checked && p.responses[id].correct).length;
  }
  function startSession({ ids, label, mode }) {
    const clean = Array.from(new Set(ids)).filter((id) => qMap.has(id));
    if (!clean.length) { showToast('这里暂时没有可练的题目', 'warn'); return; }
    state.activePractice = { ids: clean, index: 0, responses: {}, startedAt: Date.now(), finished: false, finishedAt: null, label, mode };
    persist();
    go('practice/run');
  }
  function startDaily() {
    const current = state.activePractice;
    if (current && !current.finished) {
      go('practice/run');
      return;
    }
    startSession({ ids: buildDailyIds(), label: '每日一练', mode: 'daily' });
  }
  function startWrongSession(moduleId = 'all') {
    const ids = Object.keys(state.wrong)
      .filter((id) => qMap.has(id) && (moduleId === 'all' || qMap.get(id).module === moduleId))
      .sort((a, b) => (state.wrong[b].lastAt || 0) - (state.wrong[a].lastAt || 0));
    if (!ids.length) { showToast('当前范围没有错题', 'warn'); return; }
    startSession({ ids: shuffle(ids), label: moduleId === 'all' ? '错题重练' : `错题重练 · ${moduleMap.get(moduleId)?.short || ''}`, mode: 'wrong' });
  }

  function renderPracticeLanding() {
    const s = getStats();
    const today = getToday();
    const goal = exam.dailyGoal;
    const p = state.activePractice;
    const active = p && !p.finished ? p : null;
    const type = getTypeChoice(ui.practiceType);
    const pool = practicePool(ui.practiceModule, ui.practiceType);
    const actualCount = Math.min(pool.length, ui.practiceCount);
    const selectedModule = ui.practiceModule === 'all' ? null : moduleMap.get(ui.practiceModule);
    const availableNote = actualCount === 0
      ? '这个组合暂时没有题，换一个模块或题型试试。'
      : pool.length < ui.practiceCount
        ? `这个筛选下只有 ${pool.length} 题，会按实际数量开始。`
        : `范围：${selectedModule ? selectedModule.name : '全部模块'} · ${type.label}。开始新练习会替换当前未完成的一组。`;
    const banner = p ? `<div class="active-banner">
      <span>${p.finished ? `${icon('check', 16)} 上一组「${esc(p.label)}」已完成：答对 ${practiceCorrectCount(p)} / ${p.ids.length} 题。` : `${icon('clock', 16)} <strong>上次练习还没做完</strong><span class="progress-inline">「${esc(p.label)}」第 ${Math.min(p.index + 1, p.ids.length)} / ${p.ids.length} 题 · 已答对 ${practiceCorrectCount(p)} 题</span>`}</span>
      <span class="active-banner-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="resume-practice">${p.finished ? '查看上次结果' : '继续练习'} ${icon('arrowRight', 14)}</button>
      </span>
    </div>` : '';

    const moduleOptions = [{ id: 'all', name: '全部模块', count: questions.length, color: '#18231d' }].concat(
      modules.map((m) => ({ id: m.id, name: m.name, count: questions.filter((q) => q.module === m.id).length, color: m.color }))
    );
    const moduleChips = moduleOptions.map((m) => `<button type="button" class="filter-chip${ui.practiceModule === m.id ? ' is-active' : ''}" data-action="pick-module" data-value="${m.id}" style="--mc:${m.color}" aria-pressed="${ui.practiceModule === m.id}">
      <span class="fname"><i class="fdot"></i>${esc(m.name)}</span><small>${m.count}</small>
    </button>`).join('');

    const typeChips = PRACTICE_TYPES.map((t) => {
      const count = practicePool(ui.practiceModule, t.id).length;
      return `<button type="button" class="pill-choice${ui.practiceType === t.id ? ' is-active' : ''}" data-action="pick-ptype" data-value="${t.id}" aria-pressed="${ui.practiceType === t.id}">${t.label}<small>${count}</small></button>`;
    }).join('');
    const countChips = [5, 10, 20].map((n) => `<button type="button" class="pill-choice${ui.practiceCount === n ? ' is-active' : ''}" data-action="pick-pcount" data-value="${n}" aria-pressed="${ui.practiceCount === n}">${n} 题</button>`).join('');

    return `<div class="page practice-landing">
      <div class="page-head">
        <div>
          <span class="kicker">PRACTICE · 刷题</span>
          <h1>把每一题，<br>练成条件反射。</h1>
          <p>选择题练手感，操作题练流程。每题提交后立刻有解析，答错自动进错题本；下次答对，它就自己出去。</p>
        </div>
        <div class="page-head-side"><a class="btn btn-sm btn-outline" href="#/wrong">${icon('notebook', 16)} 错题本 · ${s.wrongCount}</a></div>
      </div>
      ${banner}
      <section class="daily-card">
        <div>
          <span class="kicker">DAILY MIX · 12 题</span>
          <h2>今日一练</h2>
          <p>8 道单选 + 2 道 Python + 2 道表格 / Access 操作。题量不大，刚好把今天的手感热起来。新题优先；题库 ${questions.length} 题，按此结构可组约 <b>${dailyCapacityDays()} 天</b>不重样的每日一练。</p>
          <div class="daily-progress" aria-hidden="true"><i style="width:${Math.min(100, Math.round((today.answered / goal) * 100))}%"></i></div>
          <div class="daily-state">今日已作答 ${today.answered} / ${goal} 题${today.answered >= goal ? ' · 今日目标已达成，想多练也欢迎' : ''}</div>
        </div>
        <div class="daily-right">
          <div class="big-num">${Math.max(0, goal - today.answered)}<small> 题到今日目标</small></div>
          <button type="button" class="btn btn-lime" data-action="start-daily">${icon('play', 17)} ${active ? '还有一组未完成，去继续' : '开始今日一练'} ${icon('arrowRight', 17)}</button>
        </div>
      </section>

      <section class="card setup-card">
        <div class="setup-head">
          <span class="step-num">CUSTOM</span>
          <h2>自选练习</h2>
          <p>选模块 → 选题型 → 定题量，三步开练。</p>
        </div>
        <div class="setup-block">
          <h3><span>01</span> 选模块</h3>
          <div class="filter-grid">${moduleChips}</div>
        </div>
        <div class="setup-block">
          <h3><span>02</span> 选题型</h3>
          <div class="type-row">${typeChips}</div>
        </div>
        <div class="setup-block">
          <h3><span>03</span> 定题量</h3>
          <div class="count-row">${countChips}</div>
        </div>
        <div class="setup-footer">
          <div class="setup-avail"><b>${actualCount ? `可练 ${actualCount} 题` : '暂无可用题目'}</b><small>${availableNote}</small></div>
          <div class="setup-actions">
            <button type="button" class="btn btn-primary" data-action="practice-start" ${actualCount ? '' : 'disabled'}>${icon('play', 17)} 开始练习 ${icon('arrowRight', 17)}</button>
          </div>
        </div>
        ${s.wrongCount ? `<button type="button" class="wrong-shortcut" data-action="start-wrong-practice">
          <span>${icon('notebook', 16)} 错题本里还有 <b>${s.wrongCount}</b> 道待巩固，要不要先去回收？</span><em>重练错题 →</em>
        </button>` : ''}
      </section>
    </div>`;
  }

  function readChoiceFromDom(q, mode) {
    const inputs = $$(`.q-card [data-${mode}-choice]`);
    if (q.type === 'multi') {
      const arr = inputs.filter((x) => x.checked).map((x) => Number(x.value)).sort((a, b) => a - b);
      return arr.length ? arr : null;
    }
    const chosen = inputs.find((x) => x.checked);
    return chosen ? Number(chosen.value) : null;
  }
  function readAnswerFromDom(p, q) {
    if (q.type === 'single' || q.type === 'judge' || q.type === 'multi') return readChoiceFromDom(q, 'practice');
    if (q.type === 'fill') {
      const input = $('.q-card [data-practice-fill]');
      const value = input ? input.value.trim() : '';
      return value || null;
    }
    if (q.type === 'order') {
      const resp = p.responses?.[q.id];
      return getOrderValue(q, resp ? resp.value : null);
    }
    return null;
  }
  function renderPracticeRun() {
    const p = state.activePractice;
    if (!p) return '';
    if (p.finished) return renderPracticeSummary(p);
    if (p.index < 0) p.index = 0;
    if (p.index >= p.ids.length) p.index = p.ids.length - 1;
    const q = qMap.get(p.ids[p.index]);
    if (!q) return '';
    const response = ensurePracticeResponse(q.id, p);
    const checked = !!response.checked;
    const total = p.ids.length;
    const correctCount = practiceCorrectCount(p);
    const width = Math.round(((p.index + 1) / total) * 100);
    const last = p.index === total - 1;
    const primary = checked
      ? `<button type="button" class="btn btn-primary btn-lg" data-action="practice-next">${last ? '查看本组结果' : '下一题'} ${icon('arrowRight', 18)}</button>`
      : `<button type="button" class="btn btn-primary btn-lg" data-action="practice-submit">检查答案 ${icon('check', 18)}</button>`;

    return `<div class="page practice-run">
      <div class="quiz-card-wrap">
        <div class="quiz-top">
          <button type="button" class="text-link" data-action="practice-exit">${icon('arrowLeft', 16)} 退出本组</button>
          <span class="quiz-counter">第 <b>${p.index + 1}</b> / ${total} 题</span>
          <span class="quiz-live">已答对 <b>${correctCount}</b> 题</span>
        </div>
        <div class="quiz-progress" aria-hidden="true"><i style="width:${width}%"></i></div>
        <article class="q-card" aria-label="第 ${p.index + 1} 题">
          ${renderQMeta(q, { num: p.index + 1, total })}
          ${renderPrompt(q)}
          ${renderAnswerArea(q, response, 'practice')}
          ${checked ? renderFeedback(q, response) : ''}
        </article>
        <div class="quiz-actions">
          <div>${p.index > 0 ? `<button type="button" class="btn btn-sm btn-outline" data-action="practice-prev">${icon('arrowLeft', 15)} 上一题</button>` : ''}</div>
          <div class="quiz-actions-right">${primary}</div>
        </div>
        <p class="quiz-hint">${checked ? '看清解析，再继续下一题。答对一次后，这道题会自动移出错题本。' : '填空题不区分大小写和空格；按 Enter 也可以提交。'}</p>
      </div>
    </div>`;
  }
  function renderPracticeSummary(p) {
    const total = p.ids.length;
    const correctIds = p.ids.filter((id) => p.responses?.[id]?.correct);
    const wrongIds = p.ids.filter((id) => !p.responses?.[id]?.correct);
    const correct = correctIds.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const seconds = Math.max(1, Math.round(((p.finishedAt || Date.now()) - p.startedAt) / 1000));
    const headline = pct >= 90 ? '这一组，稳得漂亮。' : pct >= 75 ? '基本盘很稳，再收几个漏洞。' : pct >= 60 ? '大方向对了，把错题回炉一遍。' : '别急，先把错题里的“为什么”看明白。';
    const wrongList = wrongIds.map((id) => {
      const q = qMap.get(id);
      return q ? renderReviewItem(q, p.responses[id].value, { open: true }) : '';
    }).join('');
    return `<div class="page">
      <div class="quiz-top" style="margin-bottom:16px">
        <a class="text-link" href="#/practice">${icon('arrowLeft', 16)} 回到刷题</a>
        <span class="quiz-counter">${esc(p.label || '练习')} · 本组结果</span>
      </div>
      <section class="card summary-hero">
        <div>
          <span class="kicker">SESSION COMPLETE</span>
          <h2>${headline}</h2>
          <p>本组 ${total} 题，答对 ${correct} 题，答错 ${wrongIds.length} 题。${wrongIds.length ? '错题已经收进错题本，下次答对会自动移出。' : '全部答对，这一组没有错题。'}</p>
          <div class="summary-stats"><span>用时 <b>${formatMinutes(seconds)}</b></span><span>正确率 <b>${pct}%</b></span><span>错题 <b>${wrongIds.length}</b> 道</span></div>
          <div class="summary-actions">
            <a class="btn btn-primary" href="#/practice" data-action="practice-again">${icon('refresh', 16)} 再练一组</a>
            ${wrongIds.length ? `<button type="button" class="btn btn-outline" data-action="retry-session-wrong">${icon('notebook', 16)} 只练本组错题</button>` : ''}
            <a class="btn btn-ghost" href="#/home">回首页</a>
          </div>
        </div>
        <div class="score-ring" style="--pct:${pct}" role="img" aria-label="本组正确率 ${pct}%"><div><b>${pct}%</b><span>本组正确率</span></div></div>
      </section>
      <section class="review-section">
        <div class="review-section-head">
          <h3>${wrongIds.length ? '把这几个洞补上' : '全对，没有错题'}</h3>
          <span class="kicker">${wrongIds.length ? `${wrongIds.length} 道错题 · 点开看解析` : 'PERFECT'}</span>
        </div>
        ${wrongIds.length ? `<div class="review-list">${wrongList}</div>` : `<div class="centered-note">这一组全部答对。可以回刷题页换一个模块，或者去挑战一套 60 分钟模考。</div>`}
      </section>
    </div>`;
  }

  /* ── 模考 ────────────────────────────────────────────────────────────── */
  let mockTimerId = null;
  function paperItems(paper) {
    const items = [];
    let number = 0;
    paper.sections.forEach((section, sectionIndex) => {
      section.ids.forEach((qid, within) => {
        number += 1;
        const q = qMap.get(qid);
        if (q) items.push({ qid, q, section, sectionIndex, within, num: number, index: number - 1 });
      });
    });
    return items;
  }
  function formatTimer(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(totalSec / 60)).padStart(2, '0')}:${String(totalSec % 60).padStart(2, '0')}`;
  }
  function answeredInMock(paper, active) {
    return paperItems(paper).filter((it) => hasAnswer(it.q, active.answers ? active.answers[it.qid] : null)).length;
  }
  function startMock(paperId, force = false) {
    const paper = mockMap.get(paperId);
    if (!paper) return;
    if (state.activeMock && !force) {
      const oldPaper = mockMap.get(state.activeMock.paperId);
      openModal({
        eyebrow: 'NEW EXAM',
        title: '要开始新的模考吗？',
        body: `「${esc(oldPaper ? oldPaper.title : '上一场模考')}」还没有交卷，开始新卷会放弃那场作答。`,
        confirmLabel: '放弃旧卷，开始',
        confirmClass: 'btn-orange',
        onConfirm: () => startMock(paperId, true)
      });
      return;
    }
    const now = Date.now();
    state.activeMock = { paperId, answers: {}, marked: [], current: 0, startedAt: now, endAt: now + paper.duration * 60000 };
    ui.submittingMock = false;
    persist();
    go('mock/run');
  }
  function mockResume() {
    const active = state.activeMock;
    if (!active) { go('mock'); return; }
    if (Date.now() >= active.endAt) { submitMock(true); return; }
    go('mock/run');
  }
  function requestMockSubmit() {
    const active = state.activeMock;
    if (!active) return;
    const paper = mockMap.get(active.paperId);
    const total = paperItems(paper).length;
    const unanswered = total - answeredInMock(paper, active);
    openModal({
      eyebrow: 'SUBMIT PAPER',
      title: unanswered ? '还有题目没做完' : '确认交卷？',
      body: unanswered
        ? `还有 <strong>${unanswered}</strong> 题没有作答（共 ${total} 题）。未作答按 0 分计，交卷后不能修改。确定现在交卷吗？`
        : `已全部作答，共 ${total} 题。交卷后会立刻出分，并生成逐题解析。`,
      confirmLabel: unanswered ? '仍然交卷' : '确认交卷',
      confirmClass: unanswered ? 'btn-orange' : 'btn-primary',
      onConfirm: () => submitMock(false)
    });
  }
  function submitMock(auto = false) {
    const active = state.activeMock;
    if (!active || ui.submittingMock) return;
    const paper = mockMap.get(active.paperId);
    if (!paper) { state.activeMock = null; persist(); go('mock'); return; }
    ui.submittingMock = true;
    stopMockTimer();
    const items = paperItems(paper);
    const now = Date.now();
    const sectionScores = paper.sections.map((s) => ({ id: s.id, title: s.title, score: 0, total: s.ids.length * s.perQuestion }));
    let score = 0;
    let correctCount = 0;
    items.forEach((it) => {
      const ans = active.answers && Object.prototype.hasOwnProperty.call(active.answers, it.qid) ? active.answers[it.qid] : null;
      const correct = checkAnswer(it.q, ans);
      recordAttempt(it.qid, correct, ans);
      if (correct) {
        score += it.section.perQuestion;
        correctCount += 1;
        const row = sectionScores.find((x) => x.id === it.section.id);
        if (row) row.score += it.section.perQuestion;
      }
    });
    const history = {
      id: `h-${now.toString(36)}-${Math.floor(Math.random() * 46656).toString(36)}`,
      paperId: paper.id,
      title: paper.title,
      score,
      correctCount,
      totalCount: items.length,
      answers: JSON.parse(JSON.stringify(active.answers || {})),
      sectionScores,
      startedAt: active.startedAt,
      submittedAt: now,
      durationSec: Math.min(paper.duration * 60, Math.max(0, Math.round((now - active.startedAt) / 1000)))
    };
    state.mockHistory.unshift(history);
    state.activeMock = null;
    ui.submittingMock = false;
    persist();
    go(`result/${history.id}`);
    showToast(auto ? '时间到，已自动交卷并生成成绩单' : '已交卷，成绩单生成好了');
  }

  function renderPalette(paper, active, items) {
    let cursor = 0;
    return paper.sections.map((section) => {
      const btn = section.ids.map(() => {
        const index = cursor;
        cursor += 1;
        const item = items[index];
        const answered = hasAnswer(item.q, active.answers ? active.answers[item.qid] : null);
        const marked = Array.isArray(active.marked) && active.marked.includes(item.qid);
        const cls = `palette-btn${answered ? ' is-answered' : ''}${index === active.current ? ' is-current' : ''}${marked ? ' is-marked' : ''}`;
        return `<button type="button" class="${cls}" data-action="mock-nav" data-index="${index}" data-palette-index="${index}" data-palette-qid="${item.qid}" aria-label="第 ${index + 1} 题，${answered ? '已作答' : '未作答'}${marked ? '，已标记' : ''}"${index === active.current ? ' aria-current="true"' : ''}>${index + 1}</button>`;
      }).join('');
      return `<div class="sheet-section">
        <div class="sheet-section-label"><span>${esc(section.title)}</span><small>${section.ids.length} 题</small></div>
        <div class="sheet-grid">${btn}</div>
      </div>`;
    }).join('');
  }
  const SHEET_LEGEND = `<div class="sheet-legend">
    <span class="legend-item"><i class="legend-swatch"></i>未作答</span>
    <span class="legend-item"><i class="legend-swatch ans"></i>已作答</span>
    <span class="legend-item"><i class="legend-swatch cur"></i>当前题</span>
    <span class="legend-item"><i class="legend-swatch mark"></i>已标记</span>
  </div>`;

  function renderMockList() {
    const active = state.activeMock;
    const activePaper = active ? mockMap.get(active.paperId) : null;
    const activeLeft = active ? Math.max(0, active.endAt - Date.now()) : 0;
    const banner = active ? `<div class="active-banner">
      <span>${icon('timer', 16)} <strong>模考进行中</strong> ·「${esc(activePaper ? activePaper.title : '')}」第 ${active.current + 1} / ${activePaper ? paperItems(activePaper).length : 0} 题 · ${activeLeft > 0 ? `剩余 ${formatMinutes(activeLeft / 1000)}` : '时间已到，继续作答会自动交卷'}</span>
      <span class="active-banner-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="mock-resume">${icon('play', 14)} 继续作答</button>
        <button type="button" class="btn btn-sm btn-ghost" data-action="mock-discard">放弃本次</button>
      </span>
    </div>` : '';

    const cards = mocks.map((paper, index) => {
      const best = getBestHistory(paper.id);
      const isActive = active && active.paperId === paper.id;
      return `<article class="card paper-card paper-${index}">
        <div class="paper-top">
          <div class="paper-letter" aria-hidden="true">${paper.code}</div>
          <div class="paper-title-wrap">
            <h2>${esc(paper.title)}</h2>
            <p class="paper-sub">${esc(paper.subtitle)}</p>
          </div>
        </div>
        <div class="paper-tags">${paper.tags.map((t) => `<span class="badge badge-soft">${esc(t)}</span>`).join('')}</div>
        <p class="paper-desc">${esc(paper.desc)}</p>
        <div class="paper-line">
          <span><b>50</b> 个得分点</span><span>25 单选</span><span>3 操作</span><span>1 综合</span>
          <span class="score">100 分</span>
        </div>
        <div class="paper-foot">
          <span class="paper-last">${best ? `${formatDateTime(best.submittedAt)} · 最高 <b>${best.score}</b> 分` : paper.code === 'A' ? '还没有做过 · 建议先做 A 卷' : '还没有做过 · 和 A 卷搭配练'}</span>
          <button type="button" class="btn btn-primary ${best ? 'btn-sm' : ''}" data-action="${isActive ? 'mock-resume' : 'mock-start'}" data-paper="${paper.id}">
            ${icon(isActive ? 'play' : best ? 'refresh' : 'timer', 17)} ${isActive ? '继续作答' : best ? '再练一次' : '开始作答'} ${icon('arrowRight', 16)}
          </button>
        </div>
      </article>`;
    }).join('');

    return `<div class="page mock-list">
      <div class="page-head">
        <div>
          <span class="kicker">MOCK EXAM · 60 MIN</span>
          <h1>60 分钟，<br>按真考节奏来一遍。</h1>
          <p>两套原创仿真卷，按公开题型结构组织：25 道单选、3 道操作、1 道综合，每题 2 分，共 100 分。交卷即出分，逐题有解析。</p>
        </div>
        <div class="page-head-side"><span class="chip chip-streak">${icon('timer', 14)} 上机 60 分钟 · 100 分</span></div>
      </div>
      ${banner}
      <div class="paper-grid">${cards}</div>
      <div class="paper-info">
        <div class="info-cell"><b>${icon('layers', 15)} 跟真考结构对齐</b><span>25 道单选 × 2 分 + 3 道操作 × 10 分 + 1 道综合 × 20 分。A 卷操作三练表格，B 卷练 Access。</span></div>
        <div class="info-cell"><b>${icon('timer', 15)} 计时不会停</b><span>中途暂离、刷新或关掉页面，计时仍继续；再次打开可以接着作答。时间到会自动交卷。</span></div>
        <div class="info-cell"><b>${icon('notebook', 15)} 交卷后会做什么</b><span>生成分项成绩和逐题复盘；答错的题自动收进错题本。多选题须全部选对才得分。</span></div>
      </div>
      <p class="home-source"><span>这是网页仿真卷：操作题用填空、排序练采分点。想真机操作，去“操作题”页下载素材，做 ${labs.length} 道完整上机题。</span><a href="#/labs">去操作题 →</a></p>
    </div>`;
  }

  function renderMockRun() {
    const active = state.activeMock;
    const paper = active ? mockMap.get(active.paperId) : null;
    if (!active || !paper) return '';
    const items = paperItems(paper);
    if (!items.length) return '';
    if (active.current < 0) active.current = 0;
    if (active.current >= items.length) active.current = items.length - 1;
    const current = items[active.current];
    const q = current.q;
    const section = current.section;
    if (q.type === 'order' && active.answers[q.id] === undefined) {
      active.answers[q.id] = getOrderValue(q, null);
      persist();
    }
    const response = { value: active.answers[q.id] === undefined ? null : active.answers[q.id], checked: false, correct: null };
    const marked = Array.isArray(active.marked) && active.marked.includes(q.id);
    const width = Math.round(((active.current + 1) / items.length) * 100);
    const left = Math.max(0, active.endAt - Date.now());
    const timerText = formatTimer(left);
    const palette = renderPalette(paper, active, items);
    const answeredCount = answeredInMock(paper, active);
    const last = active.current === items.length - 1;

    return `<div class="exam-page">
      <header class="exam-top">
        <div class="exam-left">
          <button type="button" class="exam-leave" data-action="mock-leave">${icon('arrowLeft', 15)} 暂离</button>
          <span class="exam-title">${esc(paper.title)}<small>${esc(paper.subtitle)}</small></span>
        </div>
        <div class="exam-timer${left <= 300000 ? ' is-warn' : ''}" id="mock-timer" role="timer" aria-label="剩余时间">${icon('clock', 17)}<span id="mock-timer-text">${timerText}</span></div>
        <button type="button" class="btn btn-sm btn-orange" data-action="mock-submit-request">交卷</button>
      </header>
      <div class="exam-layout">
        <main class="exam-main">
          <details class="sheet-mobile">
            <summary>答题卡 · 已答 <b data-sheet-answered>${answeredCount}</b> / ${items.length} · 点开快速跳题</summary>
            ${palette}
            ${SHEET_LEGEND}
          </details>
          <div class="exam-info">
            <b>${esc(section.title)}</b>
            <span>本大题 ${section.ids.length} 题 · 每题 ${section.perQuestion} 分 · 本大题内第 ${current.within + 1} / ${section.ids.length} 题</span>
          </div>
          ${section.context ? `<div class="context-box"><b>材料</b>${fmt(section.context)}</div>` : ''}
          <article class="q-card exam-card" aria-label="第 ${current.num} 题">
            ${renderQMeta(q, { num: current.num, total: items.length })}
            ${renderPrompt(q)}
            ${renderAnswerArea(q, response, 'mock')}
          </article>
          <div class="quiz-progress" style="margin-top:15px" aria-hidden="true"><i style="width:${width}%"></i></div>
          <div class="exam-actions">
            <div class="left">
              <button type="button" class="btn btn-sm btn-outline" data-action="mock-prev"${active.current === 0 ? ' disabled' : ''}>${icon('arrowLeft', 15)} 上一题</button>
            </div>
            <div class="right">
              <button type="button" class="btn btn-sm ${marked ? 'btn-orange' : 'btn-outline'}" data-action="mock-mark">${icon('flag', 15)} ${marked ? '已标记' : '标记本题'}</button>
              ${last
                ? `<button type="button" class="btn btn-sm btn-primary" data-action="mock-submit-request">检查并交卷 ${icon('check', 16)}</button>`
                : `<button type="button" class="btn btn-sm btn-primary" data-action="mock-next">下一题 ${icon('arrowRight', 16)}</button>`}
            </div>
          </div>
          <p class="quiz-hint">答案会自动保存；暂离考场或刷新页面不会暂停计时。剩余 5 分钟时计时器会变红。</p>
        </main>
        <aside class="exam-sheet sheet-desktop">
          <div class="sheet-head"><h2>答题卡</h2><span>已答 <b data-sheet-answered>${answeredCount}</b> / ${items.length}</span></div>
          ${palette}
          ${SHEET_LEGEND}
          <button type="button" class="btn btn-primary btn-block" data-action="mock-submit-request">${icon('check', 17)} 交卷并查看成绩</button>
        </aside>
      </div>
    </div>`;
  }

  function updateMockTimerDom() {
    const active = state.activeMock;
    if (!active) return;
    const left = Math.max(0, active.endAt - Date.now());
    const text = $('#mock-timer-text');
    const wrap = $('#mock-timer');
    if (text) text.textContent = formatTimer(left);
    if (wrap) wrap.classList.toggle('is-warn', left <= 300000);
    if (left <= 0) {
      stopMockTimer();
      submitMock(true);
    }
  }
  function stopMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }
  function startMockTimer() {
    stopMockTimer();
    updateMockTimerDom();
    if (!state.activeMock) return;
    mockTimerId = setInterval(() => {
      if (!state.activeMock || currentRoute() !== 'mock/run') { stopMockTimer(); return; }
      updateMockTimerDom();
    }, 500);
  }
  function updateMockPalette() {
    const active = state.activeMock;
    if (!active) return;
    const paper = mockMap.get(active.paperId);
    if (!paper) return;
    const items = paperItems(paper);
    let answered = 0;
    items.forEach((it) => { if (hasAnswer(it.q, active.answers ? active.answers[it.qid] : null)) answered += 1; });
    $$('[data-palette-index]').forEach((btn) => {
      const index = Number(btn.dataset.paletteIndex);
      const item = items[index];
      if (!item) return;
      btn.classList.toggle('is-answered', hasAnswer(item.q, active.answers ? active.answers[item.qid] : null));
      btn.classList.toggle('is-current', index === active.current);
      btn.classList.toggle('is-marked', Array.isArray(active.marked) && active.marked.includes(item.qid));
    });
    $$('[data-sheet-answered]').forEach((el) => { el.textContent = String(answered); });
  }
  function updateMockMarkButton() {
    const active = state.activeMock;
    if (!active) return;
    const paper = mockMap.get(active.paperId);
    const item = paper ? paperItems(paper)[active.current] : null;
    if (!item) return;
    const button = $('[data-action="mock-mark"]');
    if (!button) return;
    const marked = Array.isArray(active.marked) && active.marked.includes(item.q.id);
    button.className = 'btn btn-sm ' + (marked ? 'btn-orange' : 'btn-outline');
    button.innerHTML = `${icon('flag', 15)} ${marked ? '已标记' : '标记本题'}`;
  }

  /* ── 模考成绩单 ──────────────────────────────────────────────────────── */
  function renderResult(historyId) {
    const history = getHistoryById(historyId);
    const paper = history ? mockMap.get(history.paperId) : null;
    if (!history || !paper) {
      return `<div class="page"><div class="centered-note">
        <h1 style="margin-top:0;font-family:var(--serif)">没有找到这张成绩单</h1>
        <p>它可能来自另一台设备、另一个浏览器，或者本机学习记录已被清除。</p>
        <a class="btn btn-primary" href="#/mock">回到模考列表 ${icon('arrowRight', 16)}</a>
      </div></div>`;
    }
    const items = paperItems(paper).map((it) => {
      const answer = history.answers && Object.prototype.hasOwnProperty.call(history.answers, it.qid) ? history.answers[it.qid] : null;
      return { ...it, answer, correct: checkAnswer(it.q, answer) };
    });
    const wrongItems = items.filter((it) => !it.correct);
    if (ui.resultHistoryId !== historyId) {
      ui.resultHistoryId = historyId;
      ui.resultFilter = wrongItems.length ? 'wrong' : 'all';
    }
    if (ui.resultFilter === 'wrong' && !wrongItems.length) ui.resultFilter = 'all';
    const filter = ui.resultFilter === 'wrong' ? 'wrong' : 'all';
    const shown = filter === 'wrong' ? wrongItems : items;
    const score = Number(history.score) || 0;
    const pct = Math.max(0, Math.min(100, score));
    const headline = pct >= 90 ? '很稳！把错题收尾，保持手感。' : pct >= 80 ? '基础扎实，再补几个漏洞就更稳。' : pct >= 70 ? '大方向没问题，回看错题解析。' : pct >= 60 ? '基本盘有了，优先救最常错的模块。' : '别慌，先把选择题和操作题的基础分捡回来。';
    const duration = Number(history.durationSec) || 0;
    const sectionScores = paper.sections.map((s) => {
      const secItems = items.filter((it) => it.section.id === s.id);
      const secCorrect = secItems.filter((it) => it.correct).length;
      return { ...s, correct: secCorrect, earned: secCorrect * s.perQuestion, total: s.ids.length * s.perQuestion };
    });
    const sectionRows = sectionScores.map((s) => `<div class="section-score-row">
      <span class="section-score-name" title="${esc(s.title)}">${esc(s.title)}</span>
      <span class="section-score-bar" aria-hidden="true"><i style="width:${Math.round((s.earned / s.total) * 100)}%"></i></span>
      <span class="section-score-val"><b>${s.earned}</b> / ${s.total}</span>
    </div>`).join('');
    const wrongByModule = modules.map((m) => ({ ...m, count: wrongItems.filter((it) => it.q.module === m.id).length })).filter((m) => m.count > 0).sort((a, b) => b.count - a.count);
    const maxWrong = Math.max(1, ...wrongByModule.map((m) => m.count));
    const moduleBars = wrongByModule.length ? `<div class="module-bars">${wrongByModule.map((m) => `<div class="module-bar-row">
      <span>${esc(m.short)}</span>
      <span class="module-bar-track" aria-hidden="true"><i style="width:${Math.round((m.count / maxWrong) * 100)}%;background:${m.color}"></i></span>
      <span class="module-bar-count">${m.count} 题</span>
    </div>`).join('')}</div>` : `<p class="result-note">这次没有错题。想保持手感，可以再开一套限时模考，或者去速记手册过一遍易错点。</p>`;

    let reviewMarkup = '';
    if (filter === 'wrong' && !wrongItems.length) {
      reviewMarkup = `<div class="centered-note">没有错题。可以在上方切到“全部 50 题”，把做对的题也快速扫一眼解析。</div>`;
    } else {
      reviewMarkup = paper.sections.map((section) => {
        const group = shown.filter((it) => it.section.id === section.id);
        if (!group.length) return '';
        const correctInGroup = items.filter((it) => it.section.id === section.id && it.correct).length;
        return `<div class="review-group">
          <div class="review-group-head"><h3>${esc(section.title)}</h3><span>本大题答对 ${correctInGroup} / ${section.ids.length}</span></div>
          <div class="review-list">${group.map((it) => renderReviewItem(it.q, it.answer, { num: it.num, total: items.length, open: false })).join('')}</div>
        </div>`;
      }).join('');
    }

    return `<div class="page result-page">
      <section class="result-hero">
        <div>
          <span class="kicker">MOCK REPORT · ${paper.code} 卷</span>
          <div class="result-scoreline"><h1>${score}</h1><span class="denom">/ 100 分</span></div>
          <p class="result-headline">${headline}</p>
          <p>答对 ${history.correctCount} / ${history.totalCount} 个得分点（每题 2 分） · 用时 ${formatMinutes(duration)} · ${formatDateTime(history.submittedAt)} 提交</p>
          <div class="result-meta">
            <span>${icon('check', 14)} 正确率 <b>${Math.round((history.correctCount / history.totalCount) * 100)}%</b></span>
            <span>${icon('notebook', 14)} 错题 <b>${wrongItems.length}</b> 道</span>
            <span>${icon('layers', 14)} 卷型 <b>${esc(paper.subtitle)}</b></span>
          </div>
          <div class="result-actions">
            <button type="button" class="btn btn-lime" data-action="mock-retry" data-paper="${paper.id}">${icon('refresh', 16)} 再考一次</button>
            <a class="btn btn-outline" href="#/wrong">${icon('notebook', 16)} 去错题本</a>
            <a class="btn btn-outline" href="#/mock">回模考列表</a>
          </div>
        </div>
        <div class="score-ring" style="--pct:${pct}" role="img" aria-label="模考得分 ${score} 分"><div><b>${pct}%</b><span>卷面得分率</span></div></div>
      </section>

      <div class="result-grid">
        <section class="card result-card">
          <h2>分项得分</h2>
          ${sectionRows}
          <p class="result-note">本页按“每题 2 分、选择 / 判断答对得分、多选全部选对得分、填空按标准答案、排序完全一致”计分。仅用于网页仿真练习。</p>
        </section>
        <section class="card result-card">
          <h2>错题分布</h2>
          ${moduleBars}
          ${wrongItems.length ? '<p class="result-note">错题已经收进错题本。下次在练习里答对一次，就会自动移出。</p>' : ''}
        </section>
      </div>

      <section class="review-section">
        <div class="review-toolbar">
          <div><span class="kicker">REVIEW</span><h2>逐题复盘</h2></div>
          <div class="filter-tabs" role="group" aria-label="复盘范围">
            <button type="button" class="filter-tab${filter === 'wrong' ? ' is-active' : ''}" data-action="result-filter" data-value="wrong" aria-pressed="${filter === 'wrong'}">只看错题 ${wrongItems.length}</button>
            <button type="button" class="filter-tab${filter === 'all' ? ' is-active' : ''}" data-action="result-filter" data-value="all" aria-pressed="${filter === 'all'}">全部 ${items.length} 题</button>
          </div>
        </div>
        ${reviewMarkup}
      </section>
    </div>`;
  }

  /* ── 错题本 ──────────────────────────────────────────────────────────── */
  function renderWrong() {
    const totalCount = Object.keys(state.wrong).filter((id) => qMap.has(id)).length;
    if (ui.wrongFilter !== 'all' && !moduleMap.has(ui.wrongFilter)) ui.wrongFilter = 'all';
    const allIds = Object.keys(state.wrong)
      .filter((id) => qMap.has(id))
      .sort((a, b) => (state.wrong[b].lastAt || 0) - (state.wrong[a].lastAt || 0));
    const counts = { all: allIds.length };
    modules.forEach((m) => { counts[m.id] = allIds.filter((id) => qMap.get(id).module === m.id).length; });
    if (ui.wrongFilter !== 'all' && !counts[ui.wrongFilter]) ui.wrongFilter = 'all';
    const filtered = allIds.filter((id) => ui.wrongFilter === 'all' || qMap.get(id).module === ui.wrongFilter);
    const filterPills = [{ id: 'all', name: '全部' }].concat(modules.filter((m) => counts[m.id] > 0).map((m) => ({ id: m.id, name: m.short }))).map((f) => `<button type="button" class="wrong-filter-pill${ui.wrongFilter === f.id ? ' is-active' : ''}" data-action="wrong-filter" data-value="${f.id}" aria-pressed="${ui.wrongFilter === f.id}">${esc(f.name)}<small>${counts[f.id] || 0}</small></button>`).join('');

    if (!totalCount) {
      return `<div class="page wrong-page">
        <div class="page-head">
          <div><span class="kicker">WRONG ANSWERS · 错题本</span><h1>错题，是下一次的得分点。</h1><p>答错的题会自动收进来；在这里看解析、重新练，直到把它变成会做的题。</p></div>
        </div>
        <div class="card empty-state">
          <div class="empty-art">${icon('check', 34)}</div>
          <h2>错题本是空的</h2>
          <p>现在还没有待收错题。去刷一组每日一练或专项练习，答错的题会自动出现在这里。</p>
          <a class="btn btn-primary" href="#/practice">去刷一组题 ${icon('arrowRight', 17)}</a>
        </div>
      </div>`;
    }

    const list = filtered.map((id) => {
      const q = qMap.get(id);
      const w = state.wrong[id] || {};
      const lastAnswer = state.attempts[id] ? state.attempts[id].lastAnswer : null;
      const m = moduleMap.get(q.module);
      return `<details class="wrong-item">
        <summary>
          <span class="review-status bad" aria-hidden="true">×</span>
          <span class="wrong-summary-main">
            <span class="wrong-summary-top">
              <span class="badge" style="background:${m.soft};color:${m.color}"><span class="dot"></span>${esc(m.short)}</span>
              <span class="badge badge-soft">${TYPE_LABEL[q.type] || '题目'}</span>
              ${q.topic ? `<span class="badge badge-soft">${esc(q.topic)}</span>` : ''}
            </span>
            <span class="wrong-summary-text">${esc(snippet(q.stem, 88))}</span>
          </span>
          <span class="wrong-count">错 ${w.count || 1} 次</span>
          <span class="wrong-chevron" aria-hidden="true">${icon('arrowRight', 16)}</span>
        </summary>
        <div class="wrong-detail">
          ${renderReviewDetail(q, lastAnswer)}
          <div class="wrong-detail-actions">
            <button type="button" class="btn btn-sm btn-outline" data-action="wrong-retry-single" data-qid="${q.id}">${icon('play', 14)} 只练这题</button>
            <button type="button" class="btn btn-sm btn-ghost" data-action="wrong-remove" data-qid="${q.id}">移出错题本</button>
          </div>
        </div>
      </details>`;
    }).join('');

    return `<div class="page wrong-page">
      <div class="page-head">
        <div><span class="kicker">WRONG ANSWERS · 错题本</span><h1>错题，是下一次的得分点。</h1><p>答错的题会自动收进来；在这里看解析、重新练，直到把它变成会做的题。答对一次后，它会从错题本移出。</p></div>
        <div class="page-head-side"><span class="chip">${icon('clock', 14)} 自动保存到本机</span></div>
      </div>
      <section class="card wrong-summary">
        <div class="wrong-big"><b>${filtered.length}</b><span>道待巩固</span></div>
        <p>${ui.wrongFilter === 'all' ? '别只收藏不看。挑一道最没把握的题，先遮住解析，自己在心里讲一遍判断依据，再重练当前错题。' : `当前只看「${esc(moduleMap.get(ui.wrongFilter).name)}」的错题。`}</p>
        <button type="button" class="btn btn-primary" data-action="wrong-start" data-module="${ui.wrongFilter}">${icon('refresh', 16)} 重练当前错题 ${icon('arrowRight', 16)}</button>
      </section>
      <div class="wrong-filter-row">${filterPills}</div>
      <div class="wrong-toolbar">
        <div><h2>${ui.wrongFilter === 'all' ? '全部错题' : esc(moduleMap.get(ui.wrongFilter).name) + ' · 错题'}</h2><p>点开任意一题看解析和上次你的答案</p></div>
      </div>
      <div class="wrong-list">${list}</div>
    </div>`;
  }

  /* ── 速记手册 ────────────────────────────────────────────────────────── */
  function moduleLabelOfNote(note) {
    if (note.module === 'exam') return { name: '考务', color: '#b94422', soft: '#fbe7db' };
    const m = moduleMap.get(note.module);
    return m ? { name: m.short, color: m.color, soft: m.soft } : { name: '速记', color: '#174d3a', soft: '#e6f0e8' };
  }
  function blockPlainText(block) {
    const bits = [];
    if (block.text) bits.push(block.text);
    if (block.title) bits.push(block.title);
    if (Array.isArray(block.items)) bits.push(block.items.join(' '));
    if (Array.isArray(block.head)) bits.push(block.head.join(' '));
    if (Array.isArray(block.rows)) bits.push(block.rows.flat().join(' '));
    return bits.join(' ');
  }
  function noteSearchText(note) {
    return plain([note.title, note.kicker, ...note.blocks.map(blockPlainText)].join(' ')).toLowerCase();
  }
  function renderBlocks(blocks) {
    return blocks.map((b) => {
      if (b.type === 'h') return `<h3>${fmt(b.text)}</h3>`;
      if (b.type === 'p') return `<p>${fmt(b.text)}</p>`;
      if (b.type === 'ul' || b.type === 'ol') return `<${b.type}>${b.items.map((it) => `<li>${fmt(it)}</li>`).join('')}</${b.type}>`;
      if (b.type === 'code') return `<div class="note-code"><button type="button" class="copy-code" data-action="copy-code">复制</button><pre><code>${esc(b.text)}</code></pre></div>`;
      if (b.type === 'tip') return `<div class="note-tip"><span class="note-tip-icon" aria-hidden="true">!</span><div class="note-tip-body"><b>${fmt(b.title || '提醒')}</b>${fmt(b.text)}</div></div>`;
      if (b.type === 'table') return `<div class="table-wrap"><table class="cheat-table"><thead><tr>${b.head.map((h) => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((row) => `<tr>${row.map((cell) => `<td>${fmt(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      return '';
    }).join('');
  }
  function renderNotes() {
    const mustMarkup = mustKnow.map((text, i) => `<li><span class="must-num">${String(i + 1).padStart(2, '0')}</span><span>${fmt(text)}</span></li>`).join('');
    const indexMarkup = notes.map((n, i) => `<button type="button" class="note-index-link" data-action="scroll-note" data-note="${n.id}" data-note-link>
      <span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${esc(n.title)}</span>
    </button>`).join('');
    const cards = notes.map((n, i) => {
      const m = moduleLabelOfNote(n);
      return `<details class="note-card" id="${n.id}" data-note-card data-search="${esc(noteSearchText(n))}"${window.matchMedia('(min-width: 921px)').matches ? ' open' : ''} style="--link-color:${m.color}">
        <summary>
          <span class="note-no">${String(i + 1).padStart(2, '0')}</span>
          <span class="note-sum-title"><small>${esc(m.name)} · ${esc(n.kicker)}</small><strong>${esc(n.title)}</strong></span>
          <span class="note-read">${n.readMins} 分钟</span>
        </summary>
        <div class="note-body">${renderBlocks(n.blocks)}</div>
      </details>`;
    }).join('');

    return `<div class="page notes-page">
      <div class="page-head">
        <div><span class="kicker">QUICK NOTES · 速记手册</span><h1>考前，就看这一本。</h1><p>把零散的知识点压成能一眼扫完的清单。先默念必背 10 条，再按模块补洞；每个代码块、公式和对比表都按合格考的基础要求写。</p></div>
        <div class="page-head-side"><span class="chip">${icon('book', 14)} ${notes.length} 份 · 约 ${notes.reduce((a, n) => a + n.readMins, 0)} 分钟</span></div>
      </div>
      <section class="must-know" aria-label="考前必背 10 条">
        <div class="must-know-head"><div><span class="kicker">MUST REMEMBER</span><h2>上考场前，先默念这 ${mustKnow.length} 条</h2></div><p>都能在下面的手册里找到出处<br>先理解，再记结论</p></div>
        <ol class="must-list">${mustMarkup}</ol>
      </section>
      <div class="notes-toolbar">
        <label class="search-box">${icon('search', 18)}<input id="notes-search" type="search" value="${esc(ui.notesQuery)}" placeholder="搜索知识点，例如：range、主键、分类汇总……" autocomplete="off" aria-label="搜索速记手册"><button type="button" data-action="notes-clear" aria-label="清空搜索">${icon('x', 15)}</button></label>
        <span class="notes-count" id="notes-count">显示 ${notes.length} / ${notes.length} 份</span>
      </div>
      <div class="notes-layout">
        <aside class="notes-side">
          <div class="card notes-index"><h3>手册目录</h3>${indexMarkup}</div>
          <div class="notes-side-tip"><strong>怎么用：</strong>先看目录锁定最没底的那一份；读完立刻去刷对应模块 5 题。错题回到解析，再回来查一次，记忆会更深。</div>
        </aside>
        <div class="notes-main">
          ${cards}
          <div class="notes-empty" id="notes-empty" hidden>没有搜到相关内容。换个关键词试试，比如“函数”“SQL”“进制”。</div>
        </div>
      </div>
    </div>`;
  }
  function filterNotes() {
    const input = $('#notes-search');
    if (!input) return;
    const query = input.value.trim().toLowerCase();
    ui.notesQuery = input.value;
    let hits = 0;
    $$('[data-note-card]').forEach((card) => {
      const ok = !query || (card.dataset.search || '').includes(query);
      card.hidden = !ok;
      if (ok) {
        hits += 1;
        if (query) card.open = true;
      }
    });
    $$('[data-note-link]').forEach((link) => {
      const card = document.getElementById(link.dataset.note);
      link.hidden = !card || card.hidden;
    });
    const count = $('#notes-count');
    if (count) count.textContent = query ? `找到 ${hits} / ${notes.length} 份` : `显示 ${notes.length} / ${notes.length} 份`;
    const empty = $('#notes-empty');
    if (empty) empty.hidden = hits > 0;
  }

  /* ── 学习报告 ────────────────────────────────────────────────────────── */
  function renderActivityChart() {
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = addDays(today, -i);
      const key = dayKey(d);
      days.push({
        key,
        date: d,
        answered: state.daily[key]?.answered || 0,
        label: i === 0 ? '今天' : `周${'日一二三四五六'[d.getDay()]}`
      });
    }
    const max = Math.max(1, exam.dailyGoal, ...days.map((d) => d.answered));
    const total = days.reduce((sum, d) => sum + d.answered, 0);
    const bars = days.map((d) => {
      const height = d.answered ? Math.max(6, Math.round((d.answered / max) * 108)) : 4;
      return `<div class="activity-day${d.answered ? ' has-work' : ''}${d.key === dayKey() ? ' is-today' : ''}" title="${esc(d.key)} 作答 ${d.answered} 题">
        <span class="activity-count">${d.answered || ''}</span>
        <div class="activity-bar-wrap"><span class="activity-bar" style="height:${height}px"></span></div>
        <span class="activity-label">${d.label}</span>
      </div>`;
    }).join('');
    return `<div class="activity-chart" role="img" aria-label="最近 7 天每日作答量，共 ${total} 题">${bars}</div>
      <p class="activity-total">最近 7 天共作答 <b>${total}</b> 题${total ? '' : ' · 从今天的第一题开始吧'}</p>`;
  }
  function renderReport() {
    const s = getStats();
    const mods = getModuleStats();
    const bestMock = state.mockHistory.length ? Math.max(...state.mockHistory.map((h) => h.score)) : null;
    const labsDone = labs.filter((lab) => state.labs[lab.id]?.passed).length;
    const moduleRows = mods.map((m) => `<div class="module-report-row">
      <span class="module-report-name" title="${esc(m.name)}">${esc(m.short)}</span>
      <span class="module-report-bar" aria-hidden="true"><i style="width:${m.coverage}%;background:${m.color}"></i></span>
      <span class="module-report-cov">${m.coverage}%</span>
      <span class="module-report-acc">${m.accuracy === null ? '—' : m.accuracy + '%'}</span>
    </div>`).join('');
    const historyRows = state.mockHistory.slice().sort((a, b) => b.submittedAt - a.submittedAt).slice(0, 10).map((h) => `<div class="mock-history-row">
      <div class="mock-history-name"><b>${esc(h.title || h.paperId)}</b><small>${formatDateTime(h.submittedAt)} · 用时 ${formatMinutes(h.durationSec || 0)} · 答对 ${h.correctCount} / ${h.totalCount}</small></div>
      <div class="mock-history-score">${h.score}<small> 分</small></div>
      <a class="mock-history-link" href="#/result/${h.id}">看成绩单 →</a>
    </div>`).join('');
    const noHistory = state.mockHistory.length
      ? historyRows
      : `<p class="report-empty">还没有模考记录。找一段完整的 60 分钟，做一套 A 卷或 B 卷，看看离 100 分还差哪几步。</p>`;
    return `<div class="page report-page">
      <div class="page-head">
        <div><span class="kicker">LEARNING REPORT · 学习报告</span><h1>你练过的每一步，<br>都算数。</h1><p>这里只统计这台设备、这个浏览器里的练习记录。数据不会上传；换设备或清除浏览器记录后，需要重新开始。</p></div>
        <div class="page-head-side"><a class="btn btn-sm btn-outline" href="#/practice">${icon('edit', 15)} 去刷题</a></div>
      </div>
      <div class="report-stats">
        <div class="card report-stat"><span>累计作答</span><b>${s.totalAttempts}</b><small>答对 ${s.totalCorrect} 次 · 含模考与重复练习</small></div>
        <div class="card report-stat"><span>已练题目</span><b>${s.seen}<small style="display:inline;font-family:var(--sans);font-size:.65rem;font-weight:600;color:var(--muted)"> / ${s.totalQuestions}</small></b><small>题库覆盖 ${Math.round((s.seen / s.totalQuestions) * 100)}%</small></div>
        <div class="card report-stat"><span>总体正确率</span><b>${s.accuracy === null ? '—' : s.accuracy + '%'}</b><small>根据全部作答次数计算</small></div>
        <div class="card report-stat"><span>模考最高分</span><b>${bestMock === null ? '—' : bestMock}<small style="display:inline;font-family:var(--sans);font-size:.65rem;font-weight:600;color:var(--muted)">${bestMock === null ? '' : ' / 100'}</small></b><small>${state.mockHistory.length ? `已做 ${state.mockHistory.length} 次模考` : '还没做过模考'}</small></div>
      </div>
      <div class="report-grid">
        <section class="card report-card">
          <h2>知识地图 <small>覆盖度 / 正确率</small></h2>
          ${moduleRows}
          <div class="module-report-legend"><span><b>覆盖度</b> · 已练题目 ÷ 模块总题数</span><span><b>正确率</b> · 依作答次数计算</span></div>
        </section>
        <section class="card report-card">
          <h2>最近 7 天 <small>每日作答量</small></h2>
          ${renderActivityChart()}
          <p class="report-empty" style="margin-top:14px">连续学习 <b>${s.streak}</b> 天${s.streak ? '，今天也保持住。' : '。每天 1 题也算开始。'} 每日目标 ${exam.dailyGoal} 题，今日已答 ${s.today.answered} 题。</p>
        </section>
      </div>
      <section class="card report-card report-labstrip">
        <div>
          <h2>上机操作题 <small>${labsDone} / ${labs.length} 道已完成</small></h2>
          <p>Python 20 道、Excel 20 道、Access 20 道。去操作题页做程序填空、下载素材，在真实软件里练完整流程。</p>
        </div>
        <a class="btn btn-sm btn-outline" href="#/labs">去操作题 ${icon('arrowRight', 15)}</a>
      </section>
      <section class="card report-card mock-history">
        <h2>模考记录 <small>最近 ${Math.min(state.mockHistory.length, 10)} 次</small></h2>
        ${noHistory}
      </section>
      <div class="danger-zone">
        <div><p><b>备份或清除学习记录</b> 备份文件保存在下载目录。导入会替换当前浏览器中的记录，请先导出当前记录以免覆盖。</p>
        <div class="progress-backup-actions"><button type="button" class="btn btn-sm btn-outline" data-action="export-progress">${icon('download', 15)} 导出备份</button>
        <button type="button" class="btn btn-sm btn-outline" data-action="import-progress">导入备份</button>
        <button type="button" class="btn btn-sm btn-danger" data-action="reset-progress">${icon('trash', 15)} 清除本机记录</button></div></div>
        <input id="progress-import-file" type="file" accept=".json,application/json" hidden aria-label="选择信考通学习记录备份文件">
      </div>
    </div>`;
  }

  /* ── 关于与来源 ──────────────────────────────────────────────────────── */
  function renderAbout() {
    const sourceCards = sources.map((src) => `<a class="source-item" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">
      <span class="source-top"><span class="badge badge-soft">${esc(src.tag)}</span><span class="badge">${esc(src.org)}</span></span>
      <strong>${esc(src.title)}</strong>
      <p>${esc(src.used)}</p>
      <span class="source-meta"><span>${esc(src.date)}</span><span>点击打开原始页面 ${icon('external', 12)}</span></span>
      <span class="source-url">${esc(src.url)}</span>
    </a>`).join('');
    return `<div class="page about-page">
      <div class="page-head">
        <div><span class="kicker">ABOUT · 关于信考通</span><h1>少一点焦虑，<br>多一点确定。</h1><p>信考通把 2027 江苏信息技术合格考的高频考点、练习和反馈放在同一个地方：不用注册，没有广告，打开就能学。</p></div>
      </div>
      <section class="about-lead">
        <div class="about-story">
          <span class="kicker">WHY THIS SITE</span>
          <h2>不是资料越多越好，<br>是每一步都知道为什么。</h2>
          <p>这个网站为江苏高二同学备考信息技术合格考而做。复习主干来自必修《数据与计算》和《信息系统与社会》：Python 程序设计、电子表格、Access 数据库，以及数据编码、网络系统、算法与信息安全等基础选择题。</p>
          <p>练习不是“做完就算”。选择题和操作题都配了解析；答错自动进错题本，重练答对后移出；两套限时卷按公开题型结构组织，交卷后给你分项得分和逐题复盘。另外备有 ${labs.length} 道完整上机操作题，可下载真实素材，${PYTHON_LAB_ENABLED ? 'Python 还能直接在线写代码判分。' : 'Python 可以在网页里编辑并下载到本机运行。'}学习记录只保存在你当前浏览器的 localStorage 里。</p>
          <div class="about-cta"><a class="btn btn-primary" href="#/practice">去刷一组题 ${icon('arrowRight', 16)}</a><a class="btn btn-outline" href="#/labs">看上机操作题</a><a class="btn btn-outline" href="#/notes">先看速记手册</a></div>
        </div>
        <div class="about-quote">
          <blockquote>选择题练手感，<br>操作题练流程，<br>错题回到“为什么”。</blockquote>
          <p>—— 信考通的复习主张<br><br>别用“看了很多”代替“做对一次”。每天 12 题，把错题说清楚，比周末突击 3 小时更有用。</p>
        </div>
      </section>
      <section class="page-section">
        <div class="section-head"><div><span class="kicker">SOURCES</span><h2>考试信息与公开来源</h2><p>考试时间、题型结构和范围均以官方发布及学校通知为准。以下页面检索整理于 2026 年 12 月 21 日。</p></div></div>
        <div class="source-list">${sourceCards}</div>
      </section>
      <div class="about-grid">
        <section class="card about-usecard">
          <h2>怎么用最省时间</h2>
          <ol>
            <li><b>先诊断：</b>做一组每日一练，或去“刷题”里按模块选 10 题，看看哪块正确率最低。</li>
            <li><b>再补洞：</b>打开对应模块速记，读完立刻做 5 题专项；错题点开解析，回到速记里查原句。</li>
            <li><b>练操作：</b>打开“操作题”，下载真实素材；${PYTHON_LAB_ENABLED ? 'Python 可在网页写代码自动判分，' : 'Python 可在网页编辑代码并下载到本机运行，'}Excel 和 Access 在 WPS 表格 / Excel、Access 里完成，再按评分点打勾。模拟卷里的填空、排序只用于练采分点。</li>
            <li><b>做整卷：</b>找一段完整的 60 分钟做 A 卷或 B 卷，重点看时间分配和错题分布，不要只盯分数。</li>
            <li><b>考前回看：</b>只看速记手册、错题本和考试流程，不再开新难题。</li>
          </ol>
        </section>
        <section class="card about-usecard">
          <h2>边界与声明</h2>
          <ul class="disclaimer-list">${disclaimer.map((d) => `<li><span>${esc(d)}</span></li>`).join('')}</ul>
          <span class="privacy-line">${icon('shield', 15)} 无需注册 · 无广告 · 无追踪，学习数据只留在这台设备</span>
        </section>
      </div>
      <section class="card about-usecard" style="margin-top:18px">
        <h2>关于题目与判分</h2>
        <p style="margin:0;color:var(--ink-soft);font-size:.82rem;line-height:1.9">题库共 ${questions.length} 题（${modules.length} 个知识模块，含单选、判断、多选、填空、排序），另配 ${labs.length} 道完整上机操作题（Python、Excel、Access 各 20 道），全部为本站原创仿真练习，依据公开考试结构与常见教材主干编写，<b>不是官方真题</b>，不承诺命中原题。填空题按“忽略大小写、空格、末尾标点，公式开头可省略 =”判分，并接受有限的标准写法；多选题须全部选对；排序题须完全一致；Python 操作题在浏览器内或本机服务中运行代码，并按 5 个判分点给分。不同版本的软件按钮名称可能略有差异，操作题请以学校使用的版本和考试系统为准。</p>
      </section>
    </div>`;
  }

  /* ── 上机操作题 ──────────────────────────────────────────────────────── */
  function labKindIcon(lab) {
    return lab.kind === 'python' ? 'code' : lab.kind === 'excel' ? 'table' : 'database';
  }
  function labKindColors(lab) {
    const m = moduleMap.get(lab.module) || { color: '#174d3a', soft: '#e6f0e8' };
    return { color: m.color, soft: m.soft };
  }
  function ensureLabState(labId) {
    if (!state.labs) state.labs = {};
    if (!state.labs[labId]) {
      state.labs[labId] = {
        code: null,
        lastResult: null,
        lastResultFor: null,
        lastError: null,
        passed: false,
        selfChecks: [false, false, false, false, false],
        openedAt: Date.now(),
        completedAt: null
      };
    }
    const ls = state.labs[labId];
    if (!Array.isArray(ls.selfChecks) || ls.selfChecks.length !== 5) ls.selfChecks = [false, false, false, false, false];
    return ls;
  }
  function labCodeValue(lab, ls) {
    return ls && typeof ls.code === 'string' ? ls.code : lab.starterCode;
  }
  function labLineNumbers(code) {
    return code.replace(/\r\n/g, '\n').split('\n').map((_, i) => i + 1).join('\n');
  }
  function labCheckCount(lab, ls) {
    if (!ls) return 0;
    if (lab.kind === 'python' && PYTHON_LAB_ENABLED) return ls.lastResult ? Number(ls.lastResult.passedCount) || 0 : 0;
    return Math.max((ls.selfChecks || []).filter(Boolean).length, ls.excelAutoResult?.passedCount || 0);
  }
  function labEarnedPoints(lab, ls) {
    if (!ls) return 0;
    if (lab.kind === 'python' && PYTHON_LAB_ENABLED) return ls.lastResult ? Number(ls.lastResult.score) || 0 : 0;
    return labCheckCount(lab, ls) * 2;
  }
  function labInProgress(lab, ls) {
    if (!ls) return false;
    if (ls.passed || ls.excelAutoResult) return true;
    if ((ls.selfChecks || []).some(Boolean)) return true;
    if (lab.kind === 'python') return !!ls.lastResult || !!ls.lastError || (typeof ls.code === 'string' && ls.code !== lab.starterCode);
    return false;
  }
  function renderLabFiles(lab) {
    const note = lab.kind === 'python'
      ? '也可以直接在右侧在线编辑；下载后用 IDLE 或 VS Code 打开。'
      : lab.kind === 'excel'
        ? '用 WPS 表格 / Excel 打开素材，先“另存为”自己的版本。'
        : '这里没有现成 .accdb：新建空白 Access 数据库并导入三个工作表，正是本题第一步。';
    const files = lab.files.map((f) => `<a class="lab-file${f.primary ? ' is-primary' : ''}" href="${esc(f.href)}" download="${esc(f.filename || '')}">
      <span class="lab-file-icon">${icon(f.primary ? 'download' : 'file', 18)}</span>
      <span class="lab-file-copy"><b>${esc(f.label)}</b><small>${esc(f.filename || f.href)}</small></span>
      <span class="lab-file-arrow">${icon('download', 15)}</span>
    </a>`).join('');
    return `<section class="card lab-files-card">
      <div class="lab-section-label"><span class="kicker">FILES</span><h2>素材与参考答案</h2></div>
      <div class="lab-file-list">${files}</div>
      <p class="lab-file-note">${esc(note)}</p>
    </section>`;
  }
  function renderLabGuide(lab) {
    const answerFold = lab.kind === 'python' ? `<details class="lab-fold lab-answer-fold">
      <summary>做完再看：参考代码</summary>
      <div class="note-code"><button type="button" class="copy-code" data-action="copy-code">复制</button><pre><code>${esc(lab.answerCode)}</code></pre></div>
    </details>` : '';
    return `<details class="lab-fold" open>
      <summary>建议操作步骤</summary>
      <ol class="lab-guide">${lab.guide.map((step) => `<li>${fmt(step)}</li>`).join('')}</ol>
    </details>
    <details class="lab-fold">
      <summary>卡住了？看提示</summary>
      <ul class="lab-hint-list">${lab.hints.map((hint) => `<li>${fmt(hint)}</li>`).join('')}</ul>
    </details>
    ${answerFold}`;
  }
  function renderLabSolution(lab) {
    if (!lab.solution) return '';
    const s = lab.solution;
    let body = '';
    if (Array.isArray(s.steps)) {
      body += `<h3>操作步骤参考</h3><ol class="lab-guide">${s.steps.map((step) => `<li>${fmt(step)}</li>`).join('')}</ol>`;
    }
    if (Array.isArray(s.formulas)) {
      body += `<h3>公式参考</h3><div class="table-wrap"><table class="cheat-table"><thead><tr><th>单元格 / 项目</th><th>参考公式</th></tr></thead><tbody>${s.formulas.map((f) => `<tr><td>${fmt(f.where)}</td><td><code>${esc(f.formula)}</code></td></tr>`).join('')}</tbody></table></div>`;
    }
    if (Array.isArray(s.sql)) {
      body += s.sql.map((q) => `<h3>${esc(q.name)}</h3><div class="note-code"><button type="button" class="copy-code" data-action="copy-code">复制</button><pre><code>${esc(q.sql)}</code></pre></div>`).join('');
    }
    if (Array.isArray(s.expected)) {
      body += `<h3>完成后核对</h3><div class="table-wrap"><table class="cheat-table"><thead><tr><th>项目</th><th>参考结果</th></tr></thead><tbody>${s.expected.map((row) => `<tr><td>${fmt(row[0])}</td><td>${fmt(row[1])}</td></tr>`).join('')}</tbody></table></div>`;
    }
    if (s.extra) body += `<p class="lab-solution-extra">${fmt(s.extra)}</p>`;
    return `<section class="card lab-solution">
      <details class="lab-solution-details">
        <summary>${icon('lightbulb', 17)} 做完再看：参考答案</summary>
        <div class="lab-solution-body">${body}</div>
      </details>
    </section>`;
  }
  function renderLabPythonResult(lab, ls, code) {
    const r = ls ? ls.lastResult : null;
    const errorBlock = ls && ls.lastError
      ? `<div class="lab-result is-error" role="status"><div class="lab-result-head"><div><span class="kicker">RUN RESULT</span><h3>本次运行没有完成</h3><p>${esc(ls.lastError)}</p></div></div></div>`
      : '';
    if (!r) {
      return errorBlock || `<div class="lab-result lab-result-empty"><span class="lab-result-icon">${icon('terminal', 21)}</span><div><b>还没有判分结果</b><p>补全代码后点“运行并判分”。系统会逐项检查输出，每题 2 分、共 10 分。</p></div></div>`;
    }
    const allPassed = !!r.allPassed;
    const passedCount = Number(r.passedCount) || 0;
    const total = Number(r.total) || 5;
    const score = Number(r.score) || 0;
    const stale = ls.lastResultFor !== null && ls.lastResultFor !== undefined && ls.lastResultFor !== code;
    const checks = Array.isArray(r.checks) ? r.checks : [];
    const stdout = String(r.stdout || '');
    const stderr = String(r.stderr || '');
    return `${errorBlock}<div class="lab-result ${allPassed ? 'is-pass' : 'is-retry'}" role="status">
      <div class="lab-result-head">
        <div>
          <span class="kicker">RUN RESULT</span>
          <h3>${allPassed ? '全部通过，10 / 10 分' : `通过 ${passedCount} / ${total} 项 · ${score} / 10 分`}</h3>
          <p>${allPassed ? '这题过关了，可以继续下一题。' : '对照下面没有通过的项目，改完再运行一次。'}</p>
          ${stale ? '<p class="lab-stale-note">代码在判分后改过，当前结果对应上一次版本，请重新运行。</p>' : ''}
        </div>
        <div class="lab-score-stamp"><b>${score}</b><small>/ 10</small></div>
      </div>
      <ul class="lab-check-result">${checks.map((c) => `<li class="${c.passed ? 'ok' : 'bad'}"><span class="check-mark" aria-hidden="true">${c.passed ? '✓' : '×'}</span><div><b>${esc(c.label)}</b><small>${esc(c.detail || '')}</small></div></li>`).join('')}</ul>
      ${(stdout || stderr) ? `<details class="lab-run-output"${stderr ? ' open' : ''}><summary>查看运行输出${stderr ? '与报错' : ''}</summary>${stdout ? `<pre class="lab-stdout">${esc(stdout)}</pre>` : ''}${stderr ? `<pre class="lab-stderr">${esc(stderr)}</pre>` : ''}</details>` : ''}
    </div>`;
  }
  function renderLabPythonPanel(lab, ls) {
    const code = labCodeValue(lab, ls);
    const fileMode = location.protocol === 'file:';
    const engine = lab.pyodideOnly ? 'pyodide' : PYTHON_LAB_ENGINE;
    const busy = ui.labRunBusy === lab.id;
    const runButton = PYTHON_LAB_ENABLED
      ? `<button type="button" class="btn btn-sm btn-primary" data-action="lab-run" data-lab="${lab.id}"${busy ? ' disabled' : ''}>${icon('play', 15)} ${busy ? '运行中…' : '运行并判分'}</button>`
      : `<span class="lab-static-pill">${icon('info', 14)} 公网静态版</span>`;
    const editorNote = !PYTHON_LAB_ENABLED
      ? '当前部署未开启在线判分。你仍可编辑 / 复制代码，或下载 .py 素材在本机 Python 运行，再按评分点自检。'
      : fileMode
        ? '当前是直接打开文件，在线判分不可用；请从本地服务打开，或下载 .py 素材在本机运行。'
        : engine === 'pyodide'
          ? 'Python 会在你的浏览器里运行（WebAssembly），不会上传代码。首次运行需加载约 13 MB 的 Python 环境，公共网络较慢时可能要等几分钟，请保持页面打开；按 Tab 可以缩进 4 个空格。'
          : '代码只在本机运行和判分，不会上传。按 Tab 可以缩进 4 个空格。';
    return `<section class="card lab-workbench">
      <div class="lab-workbench-head">
        <div><span class="kicker">CODE LAB</span><h2>${esc(lab.fileLabel || 'code.py')}</h2></div>
        <div class="lab-editor-actions">
          <button type="button" class="btn btn-sm btn-outline" data-action="lab-reset-code" data-lab="${lab.id}">重置</button>
          ${runButton}
        </div>
      </div>
      <div class="code-shell">
        <div class="code-gutter" aria-hidden="true"><pre>${labLineNumbers(code)}</pre></div>
        <textarea class="code-area" data-lab-code="${lab.id}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="${esc(lab.title)} Python 代码编辑器">${esc(code)}</textarea>
      </div>
      <p class="lab-editor-note">${editorNote}</p>
      ${PYTHON_LAB_ENABLED ? renderLabPythonResult(lab, ls, code) : `<div class="lab-result lab-result-empty"><span class="lab-result-icon">${icon('info', 20)}</span><div><b>公网静态版：在线判分未开启</b><p>下载 .py 素材，在本机 Python 中运行；完成后在下方按 5 个评分点自检。</p></div></div>`}
    </section>`;
  }
  function renderLabChecklist(lab, ls, note) {
    const checks = ls ? ls.selfChecks || [] : [];
    const count = checks.filter(Boolean).length;
    const items = lab.checkpoints.map((text, i) => `<li>
      <label class="selfcheck-item${checks[i] ? ' is-checked' : ''}">
        <input type="checkbox" data-lab-self-check data-lab="${lab.id}" data-index="${i}"${checks[i] ? ' checked' : ''}>
        <span class="selfcheck-mark" aria-hidden="true">${icon('check', 14)}</span>
        <span class="selfcheck-text">${fmt(text)}</span>
        <span class="selfcheck-pts">2 分</span>
      </label>
    </li>`).join('');
    return `<section class="card lab-selfcheck">
      <div class="lab-section-label"><span class="kicker">CHECKLIST</span><h2>完成自检</h2></div>
      <p class="lab-selfcheck-note">${note} 全部打勾后本题记为“已完成”；这是自评，不会上传你的文件。</p>
      <ul class="lab-selfcheck-list">${items}</ul>
      <div class="selfcheck-foot"><span>已打勾 <b>${count}</b> / 5 项</span><button type="button" class="text-link" data-action="lab-reset-checks" data-lab="${lab.id}">清空自检</button></div>
    </section>`;
  }
  function excelRule(lab) {
    const formula = lab.solution.formulas[0].formula.match(/^=([CD])3([+*/])([CD])3$/);
    const finalStep = lab.checkpoints[4];
    const chart = finalStep.match(/插入(簇状柱形图|折线图|饼图)，标题为“([^”]+)”/);
    const threshold = finalStep.match(/不低于 ([\d.]+)/);
    if (!formula || (!chart && !threshold)) throw new Error('本题验收规则无法读取');
    return {
      operator: formula[2],
      firstColumn: formula[1],
      secondColumn: formula[3],
      percent: lab.checkpoints[1].includes('百分比'),
      chart: chart && { label: chart[1], title: chart[2] },
      threshold: threshold && Number(threshold[1])
    };
  }
  const excelChecksInFlight = new Map();
  const excelSourceRows = new Map();
  const excelErrors = new Map();
  function renderLabExcelChecker(lab, ls) {
    const rule = excelRule(lab);
    const busy = excelChecksInFlight.has(lab.id);
    const error = excelErrors.get(lab.id);
    const result = ls?.excelAutoResult;
    const items = result?.checks?.map((c) => `<li class="${c.passed ? 'ok' : 'bad'}"><span aria-hidden="true">${c.passed ? '✓' : '×'}</span><div><b>${esc(c.label)}</b><small>${esc(c.detail)}</small></div></li>`).join('') || '';
    return `<section class="card excel-auto-card" data-excel-auto="${lab.id}">
      <div class="lab-section-label"><span class="kicker">LOCAL XLSX CHECK</span><h2>Excel 文件自动验收</h2></div>
      <p>选择你完成后的 .xlsx 文件。文件在浏览器中解析。第五项检查${rule.chart ? rule.chart.label : '筛选条件与可见记录'}。</p>
      <div class="excel-auto-controls"><label class="btn btn-sm btn-primary" for="excel-auto-file" aria-disabled="${busy}">${icon('table', 15)} ${busy ? '正在检查…' : '选择完成的 .xlsx'}</label><input id="excel-auto-file" data-lab-excel-file="${lab.id}" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"${busy ? ' disabled' : ''}><span class="excel-auto-file-name">${result ? `上次检查：${esc(result.filename)} · ${formatDateTime(result.checkedAt)}` : '支持 .xlsx，最大 5 MB'}</span></div>
      ${error ? `<p class="excel-auto-error" role="alert">${esc(error)}</p>` : ''}
      ${result ? `<div class="excel-auto-result" role="status"><div class="excel-auto-score"><b>${result.passedCount} / 5</b><span>自动验收项 · ${result.passedCount * 2} / 10 分</span></div><ul>${items}</ul></div>` : '<p class="excel-auto-empty">尚未选择文件。将检查标题格式、数据区居中与列宽、公式、排序及本题规定的图表或筛选。</p>'}
    </section>`;
  }
  function excelNumber(cell) {
    const value = cell?.value;
    if (typeof value === 'number') return value;
    return value && typeof value === 'object' && typeof value.result === 'number' ? value.result : null;
  }
  function excelFormulaValue(sheet, rowNo, rule) {
    const cell = sheet.getCell(`E${rowNo}`);
    const formula = String(cell.formula || '').toUpperCase().replace(/[\s$]/g, '').replace(/^=/, '').replace(/^\((.*)\)$/, '$1');
    const first = `${rule.firstColumn}${rowNo}`;
    const second = `${rule.secondColumn}${rowNo}`;
    const forward = `${first}${rule.operator}${second}`;
    const reverse = `${second}${rule.operator}${first}`;
    const sum = rule.operator === '+' && [`SUM(${first},${second})`, `SUM(${second},${first})`, `SUM(C${rowNo}:D${rowNo})`].includes(formula);
    if (formula !== forward && !(rule.operator !== '/' && formula === reverse) && !sum) return null;
    const left = excelNumber(sheet.getCell(first));
    const right = excelNumber(sheet.getCell(second));
    if (!Number.isFinite(left) || !Number.isFinite(right) || (rule.operator === '/' && right === 0)) return null;
    const computed = rule.operator === '+' ? left + right : rule.operator === '*' ? left * right : left / right;
    const cached = cell.result;
    return (cached == null || (typeof cached === 'number' && Math.abs(cached - computed) <= Math.max(1e-8, Math.abs(computed) * 1e-8))) ? computed : null;
  }

  function excelRowSignatures(sheet) {
    return Array.from({ length: 12 }, (_, index) => {
      const cells = [1, 2, 3, 4].map((col) => sheet.getCell(index + 3, col));
      return JSON.stringify([(cells[0].text || '').trim(), (cells[1].text || '').trim(), cells[2].value, cells[3].value]);
    }).sort();
  }

  async function excelExpectedRows(lab) {
    if (!excelSourceRows.has(lab.id)) {
      const response = await fetch(lab.files.find((item) => item.primary).href);
      if (!response.ok) throw new Error('本题素材无法加载，请刷新后重试');
      const source = await window.XXKExcelPackage.open(await response.arrayBuffer());
      excelSourceRows.set(lab.id, excelRowSignatures(source.sheetModel));
    }
    return excelSourceRows.get(lab.id);
  }

  async function checkExcelChart(archive, rule) {
    const { child, children, descendants } = window.XXKExcelPackage;
    const type = { '簇状柱形图': 'barChart', '折线图': 'lineChart', '饼图': 'pieChart' }[rule.label];
    const reference = (node) => descendants(node, 'f')[0]?.textContent.replace(/[$']/g, '').trim().toUpperCase();
    const valueEnabled = (node) => ['1', 'true'].includes(node?.getAttribute('val') ?? (node ? '1' : '0'));
    const candidates = (await archive.charts()).flatMap((chart) => {
      const title = descendants(child(chart, 'title'), 't').map((item) => item.textContent).join('').trim();
      return children(child(chart, 'plotArea'), type).map((plot) => ({ title, plot }));
    }).filter(({ plot }) => type !== 'barChart' ||
      (child(plot, 'barDir')?.getAttribute('val') === 'col' && child(plot, 'grouping')?.getAttribute('val') === 'clustered'));
    if (!candidates.length) return `在“数据表”工作表插入${rule.label}。`;
    const titled = candidates.filter(({ title }) => title === rule.title);
    if (!titled.length) return `将图表标题改为“${rule.title}”。`;
    const sourced = titled.filter(({ plot }) => {
      const series = children(plot, 'ser');
      return series.length === 1 && reference(child(series[0], 'cat')) === '数据表!B3:B14' &&
        reference(child(series[0], 'val')) === '数据表!E3:E14';
    });
    if (!sourced.length) return '设置一组数据系列：分类标签为 B3:B14，系列值为 E3:E14。';
    const labelFlags = ['showVal', 'showCatName', 'showSerName', 'showPercent', 'showBubbleSize'];
    const hasVisibleLabel = (labels) => {
      if (!labels || valueEnabled(child(labels, 'delete'))) return false;
      const points = children(labels, 'dLbl');
      // Excel/WPS 会把“值”等选项写进 showVal，也允许逐点使用自定义文字；只有 dLbls 外壳不算显示标签。
      const content = labelFlags.some((name) => valueEnabled(child(labels, name))) || points.some((item) =>
        !valueEnabled(child(item, 'delete')) && (labelFlags.some((name) => valueEnabled(child(item, name))) ||
          descendants(item, 't').some((text) => text.textContent.trim())));
      return content && !points.some((item) => valueEnabled(child(item, 'delete')) || (child(item, 'showVal') && !valueEnabled(child(item, 'showVal'))));
    };
    const labeled = sourced.some(({ plot }) => hasVisibleLabel(child(child(plot, 'ser'), 'dLbls')) || hasVisibleLabel(child(plot, 'dLbls')));
    return labeled ? '' : '开启数据标签，并勾选“值”或其他标签内容（例如类别名称）。';
  }

  function checkExcelFilter(archive, values, threshold) {
    const { child, children } = window.XXKExcelPackage;
    const filter = child(archive.sheetXml, 'autoFilter');
    const columns = children(filter, 'filterColumn');
    const condition = children(child(columns[0], 'customFilters'), 'customFilter');
    if (filter?.getAttribute('ref')?.replace(/\$/g, '') !== 'A2:E14' || columns.length !== 1 ||
        columns[0].getAttribute('colId') !== '4' || condition.length !== 1 ||
        condition[0].getAttribute('operator') !== 'greaterThanOrEqual' || Number(condition[0].getAttribute('val')) !== threshold) return false;
    const hidden = new Set(children(child(archive.sheetXml, 'sheetData'), 'row')
      .filter((row) => ['1', 'true'].includes(row.getAttribute('hidden'))).map((row) => Number(row.getAttribute('r'))));
    return values.every((value, index) => value !== null && hidden.has(index + 3) === (value < threshold));
  }

  function syncManualLabStatus(ls) {
    ls.passed = ls.selfChecks.every(Boolean) || ls.excelAutoResult?.passedCount === 5;
    ls.completedAt = ls.passed ? (ls.completedAt || Date.now()) : null;
  }

  async function runExcelAutoCheck(input) {
    const lab = labMap.get(input.dataset.labExcelFile);
    const file = input.files?.[0];
    if (lab?.kind !== 'excel' || !file || excelChecksInFlight.has(lab.id)) return;
    const originalState = state;
    const request = {};
    excelChecksInFlight.set(lab.id, request);
    excelErrors.delete(lab.id);
    const refresh = () => { if (currentRoute() === `labs/${lab.id}`) rerenderKeepScroll(); };
    refresh();
    try {
      if (!file.name.toLowerCase().endsWith('.xlsx') || !file.size) throw new Error('请选择非空的 .xlsx 工作簿');
      if (file.size > 5 * 1024 * 1024) throw new Error('文件超过 5 MB 上限，未解析');
      const buffer = await file.arrayBuffer();
      const archive = await window.XXKExcelPackage.open(buffer);
      const sheet = archive.sheetModel;
      const rule = excelRule(lab);
      const title = sheet.getCell('A1');
      const fill = String(title.fill?.fgColor?.argb || '').slice(-6);
      const [red, green, blue] = (fill.match(/.{2}/g) || []).map((hex) => parseInt(hex, 16));
      const lightGreen = title.fill?.pattern === 'solid' && green >= 174 && green - red >= 7 && green - blue >= 10;
      const titleOk = sheet.model.merges?.includes('A1:E1') && title.text?.trim() === lab.title &&
        title.alignment?.horizontal === 'center' && /黑体|simhei/i.test(title.font?.name || '') &&
        Number(title.font?.size) === 16 && title.font?.bold === true && lightGreen;
      const checks = [];
      const add = (label, passed, good, fix) => checks.push({ label, passed: Boolean(passed), detail: passed ? good : fix });
      add('标题合并与格式', titleOk, '本题标题已合并居中，黑体 16 号加粗并填充浅绿色。', '保留本题标题，合并并居中 A1:E1，使用黑体 16 号加粗、浅绿色实心填充。');
      let centered = true;
      for (let row = 2; row <= 14; row++) {
        for (let col = 1; col <= 5; col++) centered &&= sheet.getCell(row, col).alignment?.horizontal === 'center';
      }
      const widthOk = [1, 2, 3, 4, 5].every((col) => (sheet.getColumn(col).width || 0) >= (col === 1 ? 7 : 12));
      const percentOk = !rule.percent || Array.from({ length: 12 }, (_, i) => sheet.getCell(`E${i + 3}`).numFmt || '').every((format) => /0\.0%/.test(format));
      add('数据区居中与列宽', centered && widthOk && percentOk, '数据区格式符合要求。', `检查 A2:E14 水平居中、列宽${rule.percent ? '及 E3:E14 百分比 1 位小数' : ''}。`);
      const values = Array.from({ length: 12 }, (_, i) => excelFormulaValue(sheet, i + 3, rule));
      const invalid = values.findIndex((value) => value === null);
      add('公式与计算结果', invalid === -1, 'E3:E14 的公式和独立复算一致。', `从 E${invalid + 3} 开始检查是否引用本行 C、D 单元格，运算顺序应与 ${lab.solution.formulas[0].formula} 一致。`);
      const expectedRows = await excelExpectedRows(lab);
      const rowsMatch = excelRowSignatures(sheet).every((row, index) => row === expectedRows[index]);
      const sorted = invalid === -1 && values.every((value, i) => i === 0 || values[i - 1] >= value);
      add('按结果列降序排序', sorted && rowsMatch, '原始数据行完整，结果按 E 列降序排列。', rowsMatch ? '按 E 列结果从高到低排列整个数据区。' : 'A3:D14 的原始记录发生变化。排序时请扩展选区，将整行一起移动。');
      if (rule.chart) {
        const hint = await checkExcelChart(archive, rule.chart);
        add('图表与数据标签', !hint, '图表类型、标题、数据范围及数据标签均符合要求。', hint);
      } else {
        add('筛选条件与结果', checkExcelFilter(archive, values, rule.threshold), '筛选条件和可见记录均符合要求。', `在 A2:E14 对 E 列设置“不低于 ${rule.threshold}”，并保存筛选结果。`);
      }
      if (state !== originalState) return;
      const ls = ensureLabState(lab.id);
      ls.excelAutoResult = { filename: file.name, checkedAt: Date.now(), passedCount: checks.filter((check) => check.passed).length, checks };
      syncManualLabStatus(ls);
      persist();
    } catch (error) {
      if (state === originalState) excelErrors.set(lab.id, error?.message || '工作簿无法解析，请检查文件是否完整');
    } finally {
      if (excelChecksInFlight.get(lab.id) === request) excelChecksInFlight.delete(lab.id);
      refresh();
      document.querySelector('[data-lab-excel-file]')?.focus({ preventScroll: true });
    }
  }
  function renderLabManualPanel(lab, ls) {
    const note = lab.kind === 'excel'
      ? '在 WPS 表格 / Excel 里完成下面 5 项后，逐项打勾。'
      : '在 Access 里完成下面 5 项后，逐项打勾。';
    return `${lab.kind === 'excel' ? renderLabExcelChecker(lab, ls) : ''}${renderLabFiles(lab)}${renderLabChecklist(lab, ls, note)}${renderLabSolution(lab)}`;
  }
  function renderLabDetail(labId) {
    const lab = labMap.get(labId);
    if (!lab) {
      return `<div class="page"><div class="centered-note">
        <span class="kicker">LAB NOT FOUND</span>
        <h1 style="margin-top:8px;font-family:var(--serif)">没有找到这道操作题</h1>
        <p>回操作题中心，所有题都在那里。</p>
        <a class="btn btn-primary" href="#/labs">回操作题中心 ${icon('arrowRight', 16)}</a>
      </div></div>`;
    }
    const ls = state.labs[labId] || null;
    const colors = labKindColors(lab);
    const passed = !!(ls && ls.passed);
    const earned = labEarnedPoints(lab, ls);
    const count = labCheckCount(lab, ls);
    const anyProgress = labInProgress(lab, ls);
    const index = labs.findIndex((x) => x.id === lab.id);
    const prev = index > 0 ? labs[index - 1] : null;
    const next = index < labs.length - 1 ? labs[index + 1] : null;
    const checkpoints = lab.checkpoints.map((c, i) => `<li>
      <span class="cp-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="cp-text">${fmt(c)}</span>
      <span class="cp-pts">2 分</span>
    </li>`).join('');
    const pager = `<div class="lab-pager">
      ${prev ? `<a class="lab-pager-link" href="#/labs/${prev.id}"><span>${icon('arrowLeft', 14)} 上一题</span><b>${prev.no} · ${esc(prev.title)}</b></a>` : '<span></span>'}
      ${next ? `<a class="lab-pager-link is-next" href="#/labs/${next.id}"><span>下一题 ${icon('arrowRight', 14)}</span><b>${next.no} · ${esc(next.title)}</b></a>` : `<a class="lab-pager-link is-next" href="#/labs"><span>全部做完</span><b>回到操作题中心 ${icon('arrowRight', 14)}</b></a>`}
    </div>`;
    return `<div class="page lab-detail-page">
      <a class="text-link lab-back" href="#/labs">${icon('arrowLeft', 16)} 返回操作题</a>
      <div class="page-head lab-head">
        <div>
          <div class="lab-head-tags">
            <span class="badge" style="background:${colors.soft};color:${colors.color}">${icon(labKindIcon(lab), 13)} ${esc(lab.kindLabel)}</span>
            <span class="badge badge-soft">第 ${lab.no} 题 / 共 ${labs.length} 题</span>
            <span class="badge badge-soft">${esc(lab.level)}</span>
            <span class="badge badge-soft">${icon('clock', 12)} 建议 ${lab.minutes} 分钟</span>
          </div>
          <h1>${esc(lab.title)}</h1>
          <p>${fmt(lab.summary)}</p>
        </div>
        <div class="page-head-side">
          <div class="lab-progress-box${passed ? ' is-done' : ''}">
            <span class="lab-progress-kicker">${passed ? '已完成' : anyProgress ? '进行中' : '本道练习'}</span>
            <b>${earned}<small> / 10</small></b>
            <span class="lab-progress-note">${count} / 5 个评分点</span>
          </div>
        </div>
      </div>
      <div class="lab-layout">
        <div class="lab-left">
          <section class="card lab-brief">
            <div class="lab-section-label"><span class="kicker">BRIEF</span><h2>任务情境</h2></div>
            <p class="lab-scenario">${fmt(lab.scenario)}</p>
            <h3 class="lab-subhead">${lab.kind === 'python' ? (PYTHON_LAB_ENABLED ? '判分点' : '评分点') : '操作要求'} · 每项 2 分</h3>
            <ol class="lab-checkpoints">${checkpoints}</ol>
            ${renderLabGuide(lab)}
          </section>
        </div>
        <div class="lab-right">
          ${lab.kind === 'python' ? renderLabFiles(lab) + renderLabPythonPanel(lab, ls) + (PYTHON_LAB_ENABLED ? '' : renderLabChecklist(lab, ls, '公网静态版不运行代码。请下载 .py 在本机 Python 运行，对照左侧 5 个评分点逐项打勾。')) : renderLabManualPanel(lab, ls)}
        </div>
      </div>
      ${pager}
    </div>`;
  }
  function renderLabs() {
    const done = labs.filter((lab) => state.labs[lab.id]?.passed).length;
    const pct = labs.length ? Math.round((done / labs.length) * 100) : 0;
    const cards = labs.map((lab) => {
      const ls = state.labs[lab.id] || null;
      const c = labKindColors(lab);
      const passed = !!(ls && ls.passed);
      const progress = labInProgress(lab, ls);
      return `<a class="lab-card card${passed ? ' is-done' : ''}" href="#/labs/${lab.id}" style="--lc:${c.color};--ls:${c.soft}">
        <div class="lab-card-top"><span class="lab-kind-badge" style="background:${c.soft};color:${c.color}">${icon(labKindIcon(lab), 14)} ${esc(lab.kindLabel)}</span><span class="lab-card-no">${lab.no} / 0${labs.length}</span></div>
        <div class="lab-card-heading"><h2>${esc(lab.title)}</h2><p>${esc(lab.tagline)}</p></div>
        <p class="lab-card-desc">${esc(lab.summary)}</p>
        <div class="lab-card-meta"><span>${icon('clock', 13)} 建议 ${lab.minutes} 分钟</span><span>${icon('check', 13)} 5 个评分点 · ${lab.points} 分</span></div>
        <div class="lab-card-foot"><span class="lab-card-status${passed ? ' is-done' : progress ? ' is-wip' : ''}">${passed ? `${icon('check', 13)} 已完成` : progress ? '进行中' : '未开始'}</span><span class="lab-card-go">开始做题 ${icon('arrowRight', 15)}</span></div>
      </a>`;
    }).join('');
    return `<div class="page labs-page">
      <div class="page-head">
        <div>
          <span class="kicker">HANDS-ON LAB · 上机操作题</span>
          <h1>${labs.length} 道题，<br>真刀真枪上机做。</h1>
          <p>Python 20 道、Excel 20 道、Access 20 道，每题 10 分、5 个评分点。${PYTHON_LAB_ENABLED ? 'Python 为程序填空，可在网页里补全并自动判分；' : 'Python 为程序填空，可在网页编辑并下载到本机运行；'}Excel 用素材完成合并居中、格式、简单公式、排序筛选或图表；Access 用素材完成导入、主键、字段属性等基础操作。</p>
        </div>
        <div class="page-head-side"><a class="btn btn-outline btn-sm" href="assets/labs/上机操作题任务单.docx" download>${icon('download', 16)} 下载全部任务单</a></div>
      </div>
      <div class="card lab-overview">
        <div class="lab-overview-count"><b>${done}</b><span>/ ${labs.length} 道已完成</span></div>
        <div class="lab-overview-mid">
          <div class="lab-overview-rate">完成进度 <b>${pct}%</b></div>
          <div class="lab-overview-bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
          <p>下载素材、动手做、按评分点核对，完成一题就打一个勾。所有记录只保存在这台设备的浏览器里。</p>
        </div>
        <div class="lab-overview-tip">${icon('info', 15)} <span>每题 10 分<br>共 ${labs.length} 道</span></div>
      </div>
      <div class="lab-grid">${cards}</div>
      <div class="card lab-exam-note">
        <div>
          <span class="kicker">REAL EXAM</span>
          <h3>真考只随机抽表格 / Access 其中一道。</h3>
          <p>真实合格考的操作题是 Python 2 道（20 分）+ 表格或 Access 随机 1 道（10 分）。这里把两道都列出来，两个方向都练，考场上不用赌抽签。模拟卷里的网页仿真操作题则用来练采分点。</p>
        </div>
        <a class="btn btn-sm btn-outline" href="#/mock">去做一套模考 ${icon('arrowRight', 15)}</a>
      </div>
    </div>`;
  }

  /* ── 路由 ────────────────────────────────────────────────────────────── */
  function currentRoute() {
    return (location.hash.replace(/^#\/?/, '').split('?')[0] || 'home').replace(/\/+$/, '') || 'home';
  }
  function go(path, options = {}) {
    const target = '#/' + String(path).replace(/^#?\/?/, '');
    if (location.hash === target) {
      renderRoute({ scrollTop: options.scrollTop !== false });
    } else if (options.replace) {
      location.replace(target);
    } else {
      location.hash = target;
    }
  }
  function renderRoute(options = {}) {
    stopMockTimer();
    const route = currentRoute();
    if (document.body.classList.contains('modal-open')) closeModal(false);

    if (route === 'practice/run' && !state.activePractice) { location.replace('#/practice'); return; }
    if (route === 'mock/run') {
      const active = state.activeMock;
      if (!active || !mockMap.has(active.paperId)) {
        state.activeMock = null;
        persist();
        location.replace('#/mock');
        return;
      }
      if (Date.now() >= active.endAt) {
        submitMock(true);
        return;
      }
    }

    let html = '';
    let title = '信考通 · 江苏信息技术合格考';
    if (route === 'home') {
      html = renderHome();
    } else if (route === 'practice') {
      html = renderPracticeLanding();
      title = '刷题 · 信考通';
    } else if (route === 'practice/run') {
      html = renderPracticeRun();
      title = '练习中 · 信考通';
    } else if (route === 'labs') {
      html = renderLabs();
      title = '上机操作题 · 信考通';
    } else if (route.startsWith('labs/')) {
      const labId = route.slice('labs/'.length);
      const lab = labMap.get(labId);
      html = renderLabDetail(labId);
      title = lab ? `${lab.title} · 上机操作题 · 信考通` : '操作题 · 信考通';
    } else if (route === 'mock') {
      html = renderMockList();
      title = '模拟考试 · 信考通';
    } else if (route === 'mock/run') {
      html = renderMockRun();
      title = '模考进行中 · 信考通';
    } else if (route.startsWith('result/')) {
      html = renderResult(route.slice('result/'.length));
      title = '模考成绩单 · 信考通';
    } else if (route === 'wrong') {
      html = renderWrong();
      title = '错题本 · 信考通';
    } else if (route === 'notes') {
      html = renderNotes();
      title = '速记手册 · 信考通';
    } else if (route === 'report') {
      html = renderReport();
      title = '学习报告 · 信考通';
    } else if (route === 'about') {
      html = renderAbout();
      title = '关于与来源 · 信考通';
    } else {
      html = `<div class="page"><div class="centered-note">
        <span class="kicker">404 · LOST</span>
        <h1 style="font-family:var(--serif);font-size:2.5rem;margin:10px 0 8px">这个页面走丢了</h1>
        <p>地址可能输错了，或者它已经搬家。回首页重新开始就好。</p>
        <a class="btn btn-primary" href="#/home">回到首页 ${icon('arrowRight', 16)}</a>
      </div></div>`;
      title = '页面走丢了 · 信考通';
    }

    document.title = title;
    renderChrome(route);
    const main = $('#main-content');
    main.innerHTML = html;
    if (window.XXKOrbit) window.XXKOrbit.mountForRoute(route);
    if (route === 'notes' && ui.notesQuery) filterNotes();
    if (route === 'mock/run') startMockTimer();
    if (options.scrollTop) window.scrollTo(0, 0);
  }
  function rerenderKeepScroll() {
    const y = window.scrollY;
    renderRoute();
    window.scrollTo(0, y);
  }

  /* ── 答题操作 ────────────────────────────────────────────────────────── */
  function submitCurrentPractice() {
    const p = state.activePractice;
    if (!p || p.finished) return;
    const q = qMap.get(p.ids[p.index]);
    if (!q) return;
    const resp = ensurePracticeResponse(q.id, p);
    if (resp.checked) return;
    const value = readAnswerFromDom(p, q);
    if (isBlankAnswer(q, value)) {
      showToast(q.type === 'fill' ? '先填上你的答案，再检查' : '先选一个答案，再检查', 'warn');
      return;
    }
    const correct = checkAnswer(q, value);
    resp.value = value;
    resp.checked = true;
    resp.correct = correct;
    recordAttempt(q.id, correct, value);
    persist();
    renderRoute();
  }
  function advancePractice() {
    const p = state.activePractice;
    if (!p || p.finished) return;
    const q = qMap.get(p.ids[p.index]);
    if (!q) return;
    const resp = ensurePracticeResponse(q.id, p);
    if (!resp.checked) { submitCurrentPractice(); return; }
    if (p.index < p.ids.length - 1) {
      p.index += 1;
      persist();
      renderRoute();
      window.scrollTo(0, 0);
    } else {
      p.finished = true;
      p.finishedAt = Date.now();
      persist();
      renderRoute();
      window.scrollTo(0, 0);
    }
  }
  function moveOrder(context, pos, dir) {
    const target = pos + dir;
    if (context === 'practice') {
      const p = state.activePractice;
      if (!p || p.finished) return;
      const q = qMap.get(p.ids[p.index]);
      if (!q || q.type !== 'order') return;
      const resp = ensurePracticeResponse(q.id, p);
      if (resp.checked) return;
      const order = getOrderValue(q, resp.value);
      if (target < 0 || target >= order.length) return;
      [order[pos], order[target]] = [order[target], order[pos]];
      resp.value = order;
      persist();
      rerenderKeepScroll();
    } else if (context === 'mock') {
      const active = state.activeMock;
      const paper = active ? mockMap.get(active.paperId) : null;
      if (!active || !paper) return;
      const item = paperItems(paper)[active.current];
      if (!item || item.q.type !== 'order') return;
      const order = getOrderValue(item.q, active.answers[item.qid]);
      if (target < 0 || target >= order.length) return;
      [order[pos], order[target]] = [order[target], order[pos]];
      active.answers[item.qid] = order;
      persist();
      rerenderKeepScroll();
    }
  }
  function resetProgress() {
    state = defaultState();
    ui.practiceModule = 'all';
    ui.practiceType = 'all';
    ui.practiceCount = 10;
    ui.wrongFilter = 'all';
    ui.resultFilter = 'wrong';
    ui.resultHistoryId = null;
    ui.notesQuery = '';
    ui.submittingMock = false;
    ui.labRunBusy = false;
    persist();
    stopMockTimer();
    go('home', { replace: true });
    showToast('本机学习记录已清除');
  }
  function exportProgress() {
    const payload = {
      format: 'xinkao-tong-progress',
      version: 1,
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `信考通学习记录-${dayKey()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('学习记录备份已下载');
  }
  async function importProgress(input) {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showToast('备份文件超过 8 MB，未导入', 'warn');
      return;
    }
    try {
      const payload = JSON.parse(await file.text());
      const imported = payload?.state;
      if (payload?.format !== 'xinkao-tong-progress' || payload.version !== 1 || !imported ||
          imported.version !== 1 || !imported.attempts || typeof imported.attempts !== 'object' || Array.isArray(imported.attempts) ||
          !imported.wrong || typeof imported.wrong !== 'object' || Array.isArray(imported.wrong) ||
          !imported.daily || typeof imported.daily !== 'object' || Array.isArray(imported.daily) ||
          !Array.isArray(imported.mockHistory) || !imported.labs || typeof imported.labs !== 'object' || Array.isArray(imported.labs) ||
          !(imported.activePractice === null || typeof imported.activePractice === 'object') ||
          !(imported.activeMock === null || typeof imported.activeMock === 'object')) {
        throw new Error('备份格式不正确或版本不支持');
      }
      if (JSON.stringify(imported).length > 8 * 1024 * 1024) throw new Error('学习记录超过 8 MB');
      if (imported.activeMock && !mockMap.has(imported.activeMock.paperId)) imported.activeMock = null;
      if (imported.activePractice && (!Array.isArray(imported.activePractice.ids) || !imported.activePractice.ids.length)) imported.activePractice = null;
      state = imported;
      persist();
      stopMockTimer();
      renderRoute({ scrollTop: true });
      showToast('学习记录已导入到本机浏览器');
    } catch (error) {
      showToast(`导入失败：${error.message || '文件无法读取'}`, 'warn');
    }
  }
  async function copyCode(button) {
    const pre = button.closest('.note-code')?.querySelector('pre');
    const text = pre ? pre.innerText : '';
    if (!text) return;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (err) { ok = false; }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch (err) { ok = false; }
    }
    if (ok) {
      const old = button.textContent;
      button.textContent = '已复制';
      showToast('代码已复制');
      setTimeout(() => { if (button.isConnected) button.textContent = old; }, 1600);
    } else {
      showToast('复制失败，请手动选中代码复制', 'warn');
    }
  }
  let pyodideWorker = null;
  let pyodideSeq = 0;
  const pyodidePending = new Map();

  function rejectAllPyodideJobs(message) {
    for (const job of pyodidePending.values()) {
      clearTimeout(job.timer);
      job.reject(new Error(message));
    }
    pyodidePending.clear();
  }
  function failPyodideJob(job, message) {
    clearTimeout(job.timer);
    pyodidePending.delete(job.id);
    if (pyodideWorker) {
      try { pyodideWorker.terminate(); } catch { /* 忽略 */ }
      pyodideWorker = null;
    }
    job.reject(new Error(message));
    rejectAllPyodideJobs(message);
  }
  function getPyodideWorker() {
    if (pyodideWorker) return pyodideWorker;
    if (typeof Worker === 'undefined') throw new Error('当前浏览器不支持 Web Worker，无法加载浏览器内 Python 环境。');
    const worker = new Worker(new URL('js/pyodide-worker.js', document.baseURI).href, { type: 'module' });
    worker.onmessage = (event) => {
      const data = event.data || {};
      const job = pyodidePending.get(data.id);
      if (!job) return;
      if (data.type === 'started') {
        clearTimeout(job.timer);
        job.timer = setTimeout(() => failPyodideJob(job, 'Python 代码运行超过 5 秒，可能进入了死循环。已停止运行，请修改代码后重试。'), 5000);
        return;
      }
      if (data.type === 'result') {
        clearTimeout(job.timer);
        pyodidePending.delete(data.id);
        if (!data.ok) {
          if (pyodideWorker === worker) {
            try { worker.terminate(); } catch { /* 忽略 */ }
            pyodideWorker = null;
          }
          job.reject(new Error(data.error || '浏览器内 Python 运行失败'));
        } else {
          job.resolve({
            stdout: String(data.stdout || ''),
            stderr: String(data.stderr || ''),
            exitCode: Number(data.exitCode) || 0
          });
        }
      }
    };
    worker.onerror = (event) => {
      const message = event && event.message
        ? `浏览器内 Python 环境加载失败：${event.message}`
        : '浏览器内 Python 环境加载失败。请检查网络或使用现代浏览器后重试。';
      if (pyodideWorker === worker) {
        try { worker.terminate(); } catch { /* 忽略 */ }
        pyodideWorker = null;
      }
      rejectAllPyodideJobs(message);
    };
    worker.onmessageerror = () => {
      if (pyodideWorker === worker) {
        try { worker.terminate(); } catch { /* 忽略 */ }
        pyodideWorker = null;
      }
      rejectAllPyodideJobs('浏览器内 Python 返回了无法读取的结果。');
    };
    pyodideWorker = worker;
    return worker;
  }
  function runPyodideCode(code) {
    return new Promise((resolve, reject) => {
      let worker;
      try { worker = getPyodideWorker(); } catch (err) { reject(err); return; }
      const id = ++pyodideSeq;
      const job = { id, resolve, reject, timer: null };
      job.timer = setTimeout(() => failPyodideJob(job, '加载浏览器内 Python 环境超时（约 13 MB，网络较慢时可能需要几分钟）。请检查网络后重试，或下载 .py 素材到本机运行。'), 600000);
      pyodidePending.set(id, job);
      try { worker.postMessage({ type: 'run', id, code: String(code || '') }); }
      catch (err) { clearTimeout(job.timer); pyodidePending.delete(id); reject(err); }
    });
  }
  function normalizeLabStdout(text) {
    return String(text || '').replace(/\r\n?/g, '\n').normalize('NFKC');
  }
  function gradePythonByLines(lab, run) {
    const checks = [];
    const expected = (Array.isArray(lab.grader?.expected) ? lab.grader.expected : []).map((x) => normalizeLabStdout(x).trim());
    const labels = Array.isArray(lab.grader?.labels) ? lab.grader.labels : expected;
    const startedOk = Number(run.exitCode) === 0;
    const lines = normalizeLabStdout(run.stdout).split('\n').map((line) => line.trim());
    expected.forEach((want, i) => {
      const got = lines[i] === undefined ? '' : lines[i];
      const ok = startedOk && got === want;
      checks.push({ id: `line-${i + 1}`, label: labels[i] || `输出第 ${i + 1} 行`, passed: ok,
        detail: !startedOk ? '程序没有正常结束，请查看下方报错信息。' : ok ? `第 ${i + 1} 行输出正确：${want}` : `第 ${i + 1} 行应为：${want}` });
    });
    while (checks.length < 5) checks.push({ id: `extra-${checks.length + 1}`, label: `输出检查 ${checks.length + 1}`, passed: false, detail: '缺少检查规则。' });
    const passedCount = checks.filter((c) => c.passed).length;
    return {
      ok: true, taskId: lab.id, engine: 'pyodide', checks: checks.slice(0, 5), passedCount: Math.min(passedCount, 5), total: 5,
      allPassed: passedCount >= 5, score: Math.min(passedCount, 5) * 2,
      stdout: String(run.stdout || '').slice(0, 10000), stderr: String(run.stderr || '').slice(0, 5000),
      exitCode: Number(run.exitCode) || 0, timedOut: false, spawnError: null
    };
  }
  function gradePythonInBrowser(taskId, code, run) {
    const lab = labMap.get(taskId);
    if (lab && lab.grader && lab.grader.mode === 'lines') return gradePythonByLines(lab, run);
    const checks = [];
    const startedOk = Number(run.exitCode) === 0;
    const lines = normalizeLabStdout(run.stdout).split('\n').map((line) => line.trim()).filter(Boolean);
    const compact = lines.map((line) => line.replace(/\s+/g, ''));
    const errorDetail = '程序没有正常结束，请查看下方报错信息。';
    const add = (id, label, passed, detail) => checks.push({ id, label, passed, detail });

    if (taskId === 'py-score') {
      const defs = [
        { id: 'total', label: '总分：647', re: /^总分:647(?!\d)/, expect: '总分：647' },
        { id: 'avg', label: '平均分：80.9（保留 1 位小数）', re: /^平均分:80\.9(?!\d)/, expect: '平均分：80.9' },
        { id: 'excellent', label: '优秀人数：3', re: /^优秀人数:3(?!\d)/, expect: '优秀人数：3' },
        { id: 'max', label: '最高分：95', re: /^最高分:95(?!\d)/, expect: '最高分：95' },
        { id: 'min', label: '最低分：58', re: /^最低分:58(?!\d)/, expect: '最低分：58' }
      ];
      for (const def of defs) {
        if (!startedOk) add(def.id, def.label, false, errorDetail);
        else {
          const ok = compact.some((line) => def.re.test(line));
          add(def.id, def.label, ok, ok ? `已检测到格式正确的输出：${def.expect}` : `还没有找到单独一行的“${def.expect}”。`);
        }
      }
    } else {
      const beforeCount = lines.length && /^素数个数\s*:\s*\d+$/.test(lines[lines.length - 1]) ? lines.slice(0, -1) : lines.slice();
      const countMatch = lines.length ? lines[lines.length - 1].match(/^素数个数\s*:\s*(\d+)$/) : null;
      const numericLines = beforeCount.filter((line) => /^\d+$/.test(line)).map((line) => Number(line));
      const primes = [101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199];
      const setOk = numericLines.length === 21 && new Set(numericLines).size === 21 && primes.every((p) => numericLines.includes(p));
      const orderedOk = beforeCount.length === 21 && beforeCount.every((line, i) => line === String(primes[i]));
      const countOk = !!countMatch && Number(countMatch[1]) === 21;
      const usesLogic = /\b(?:for|while)\b/.test(code) && /\bif\b/.test(code);
      const runsOk = startedOk && lines.length > 0;
      add('runs', '程序能正常运行并产生输出', runsOk, runsOk ? '程序正常结束，并产生了输出。' : startedOk ? '程序能运行，但没有输出任何内容。' : errorDetail);
      add('all_primes', '找出 100～200 内全部 21 个素数，一个不少、一个不多', startedOk && setOk,
        !startedOk ? errorDetail : setOk ? '找到的 21 个素数完整且没有重复、没有多余。' : `素数不完整或不正确：当前识别到 ${numericLines.length} 个数字行。`);
      add('ordered', '从小到大、每行输出一个素数', startedOk && orderedOk,
        !startedOk ? errorDetail : orderedOk ? '21 个素数从小到大、每行一个，顺序正确。' : '素数需要从小到大、每行只输出一个，且不要夹杂其他行。');
      add('count', '最后一行输出：素数个数：21', startedOk && countOk,
        !startedOk ? errorDetail : countOk ? '最后一行是“素数个数：21”。' : '最后一行应为“素数个数：21”。');
      add('logic', '代码中使用了循环和条件判断', usesLogic,
        usesLogic ? '检测到循环和 if 条件判断。' : '代码里没有同时出现循环（for / while）和 if 条件判断。');
    }
    const passedCount = checks.filter((c) => c.passed).length;
    return {
      ok: true,
      taskId,
      engine: 'pyodide',
      checks,
      passedCount,
      total: 5,
      allPassed: passedCount === 5,
      score: passedCount * 2,
      stdout: String(run.stdout || '').slice(0, 10000),
      stderr: String(run.stderr || '').slice(0, 5000),
      exitCode: Number(run.exitCode) || 0,
      timedOut: false,
      spawnError: null
    };
  }

  async function runPythonLab(labId, button) {
    const lab = labMap.get(labId);
    if (!lab || lab.kind !== 'python') return;
    if (!PYTHON_LAB_ENABLED) { showToast('当前部署未开启在线判分，请下载素材到本机运行', 'warn'); return; }
    if (ui.labRunBusy === labId) return;
    const textarea = document.querySelector(`[data-lab-code="${labId}"]`);
    const code = textarea ? textarea.value : labCodeValue(lab, state.labs[labId] || null);
    const ls = ensureLabState(labId);
    ls.code = code;
    ls.lastError = null;
    persist();

    const engine = lab.pyodideOnly ? 'pyodide' : PYTHON_LAB_ENGINE;
    if (location.protocol === 'file:') {
      ls.lastError = engine === 'pyodide'
        ? '浏览器不允许 file:// 页面加载 WebAssembly Python 工作线程。请通过 https 或本地静态服务器打开，或下载 .py 素材在本机运行。'
        : '在线判分需要通过本地服务打开：双击 start.command，或在项目目录运行 node server.mjs 后再试。';
      persist();
      renderRoute();
      showToast('在线判分需要通过本地服务打开', 'warn');
      return;
    }

    ui.labRunBusy = labId;
    if (button) {
      button.disabled = true;
      button.textContent = '运行中…';
    }
    try {
      let data = null;
      if (engine === 'pyodide') {
        const result = await runPyodideCode(code);
        data = gradePythonInBrowser(labId, code, result);
      } else {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        const res = await fetch('/api/run-python', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId: labId, code }),
          signal: controller.signal
        });
        clearTimeout(timer);
        try { data = await res.json(); } catch { data = null; }
        if (!res.ok || !data) {
          ls.lastError = (data && data.message) || '在线判分暂时不可用，请确认本地服务已启动。';
        }
      }
      if (data) {
        ls.lastResult = data;
        ls.lastResultFor = code;
        ls.lastError = null;
        ls.passed = !!data.allPassed;
        if (ls.passed) ls.completedAt = ls.completedAt || Date.now();
        else ls.completedAt = null;
      }
    } catch (err) {
      if (engine === 'pyodide') {
        ls.lastError = (err && err.message) || '浏览器内 Python 运行失败，请重试或下载素材到本机运行。';
      } else {
        ls.lastError = err && err.name === 'AbortError'
          ? '运行超时，请检查是否有死循环后重试。'
          : '无法连接本地判分服务。请确认已用 node server.mjs 启动网站。';
      }
    } finally {
      ui.labRunBusy = false;
      persist();
      const route = currentRoute();
      if (route === 'labs' || route === `labs/${labId}`) renderRoute();
      if (ls.lastError) showToast(ls.lastError, 'warn');
      else if (ls.lastResult && ls.lastResult.allPassed) showToast('5 项评分点全部通过，已拿到 10 / 10 分');
      else if (ls.lastResult) showToast(`已判分：${ls.lastResult.passedCount} / 5 项通过`);
    }
  }

  /* ── 动作表 ──────────────────────────────────────────────────────────── */
  const ACTIONS = {
    'export-progress': exportProgress,
    'import-progress': () => $('#progress-import-file')?.click(),
    'start-daily': () => startDaily(),
    'resume-practice': () => { if (state.activePractice) go('practice/run'); else go('practice'); },
    'practice-exit': () => { go('practice'); showToast('进度已暂存，可以稍后继续'); },
    'practice-submit': submitCurrentPractice,
    'practice-next': advancePractice,
    'practice-prev': () => {
      const p = state.activePractice;
      if (!p || p.index <= 0) return;
      p.index -= 1;
      persist();
      renderRoute();
      window.scrollTo(0, 0);
    },
    'practice-again': () => go('practice'),
    'retry-session-wrong': () => {
      const p = state.activePractice;
      if (!p) return;
      const ids = p.ids.filter((id) => !p.responses?.[id]?.correct);
      if (!ids.length) { showToast('这一组没有错题'); return; }
      startSession({ ids, label: '本组错题回炉', mode: 'ids' });
    },
    'practice-start': () => {
      const pool = practicePool(ui.practiceModule, ui.practiceType);
      if (!pool.length) { showToast('这个组合暂时没有题，换一个试试', 'warn'); return; }
      const ids = shuffle(pool).slice(0, ui.practiceCount).map((q) => q.id);
      const moduleName = ui.practiceModule === 'all' ? '全部模块' : moduleMap.get(ui.practiceModule)?.short || '';
      startSession({ ids, label: `${moduleName} · ${getTypeChoice(ui.practiceType).label}`, mode: 'custom' });
    },
    'pick-module': (el) => {
      const v = el.dataset.value;
      if (v === 'all' || moduleMap.has(v)) { ui.practiceModule = v; rerenderKeepScroll(); }
    },
    'pick-ptype': (el) => {
      if (PRACTICE_TYPES.some((t) => t.id === el.dataset.value)) { ui.practiceType = el.dataset.value; rerenderKeepScroll(); }
    },
    'pick-pcount': (el) => {
      const n = Number(el.dataset.value);
      if ([5, 10, 20].includes(n)) { ui.practiceCount = n; rerenderKeepScroll(); }
    },
    'goto-module-practice': (el) => {
      const id = el.dataset.module;
      if (id && moduleMap.has(id)) {
        ui.practiceModule = id;
        ui.practiceType = 'all';
        ui.practiceCount = 10;
        go('practice');
      }
    },
    'start-wrong-practice': (el) => startWrongSession(el.dataset.module || 'all'),
    'wrong-start': (el) => startWrongSession(el.dataset.module || 'all'),
    'wrong-filter': (el) => {
      const v = el.dataset.value;
      if (v === 'all' || moduleMap.has(v)) { ui.wrongFilter = v; rerenderKeepScroll(); }
    },
    'wrong-remove': (el) => {
      const id = el.dataset.qid;
      if (state.wrong[id]) {
        delete state.wrong[id];
        persist();
        showToast('已移出错题本');
        renderRoute();
      }
    },
    'wrong-retry-single': (el) => {
      const id = el.dataset.qid;
      if (qMap.has(id)) startSession({ ids: [id], label: '单题重练', mode: 'ids' });
    },
    'order-move': (el) => moveOrder(el.dataset.context, Number(el.dataset.pos), Number(el.dataset.dir)),
    'mock-start': (el) => startMock(el.dataset.paper),
    'mock-resume': () => mockResume(),
    'mock-discard': () => {
      openModal({
        eyebrow: 'ABANDON EXAM',
        title: '放弃这场模考？',
        body: '已作答的内容和剩余时间都不会保留，交卷后也不会生成成绩单。',
        confirmLabel: '放弃本次模考',
        confirmClass: 'btn-danger',
        onConfirm: () => {
          state.activeMock = null;
          persist();
          renderRoute();
          showToast('已放弃本次模考');
        }
      });
    },
    'mock-leave': () => { go('mock'); showToast('模考已暂存，计时不会暂停'); },
    'mock-nav': (el) => {
      const a = state.activeMock;
      if (!a) return;
      const index = Number(el.dataset.index);
      const paper = mockMap.get(a.paperId);
      const len = paper ? paperItems(paper).length : 0;
      if (!Number.isInteger(index) || index < 0 || index >= len) return;
      a.current = index;
      persist();
      go('mock/run');
      window.scrollTo(0, 0);
    },
    'mock-next': () => {
      const a = state.activeMock;
      if (!a) return;
      const paper = mockMap.get(a.paperId);
      if (!paper) return;
      const len = paperItems(paper).length;
      if (a.current < len - 1) a.current += 1;
      persist();
      go('mock/run');
      window.scrollTo(0, 0);
    },
    'mock-prev': () => {
      const a = state.activeMock;
      if (!a || a.current <= 0) return;
      a.current -= 1;
      persist();
      go('mock/run');
      window.scrollTo(0, 0);
    },
    'mock-mark': () => {
      const a = state.activeMock;
      if (!a) return;
      const paper = mockMap.get(a.paperId);
      const item = paper ? paperItems(paper)[a.current] : null;
      if (!item) return;
      if (!Array.isArray(a.marked)) a.marked = [];
      const idx = a.marked.indexOf(item.q.id);
      if (idx >= 0) a.marked.splice(idx, 1);
      else a.marked.push(item.q.id);
      persist();
      updateMockMarkButton();
      updateMockPalette();
    },
    'mock-submit-request': requestMockSubmit,
    'result-filter': (el) => {
      ui.resultFilter = el.dataset.value === 'all' ? 'all' : 'wrong';
      rerenderKeepScroll();
    },
    'mock-retry': (el) => startMock(el.dataset.paper),
    'notes-clear': () => {
      const input = $('#notes-search');
      if (input) input.value = '';
      ui.notesQuery = '';
      filterNotes();
      if (input) input.focus();
    },
    'scroll-note': (el) => {
      const card = document.getElementById(el.dataset.note);
      if (!card) return;
      card.open = true;
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    },
    'copy-code': (el) => copyCode(el),
    'lab-run': (el) => runPythonLab(el.dataset.lab, el),
    'lab-reset-code': (el) => {
      const lab = labMap.get(el.dataset.lab);
      if (!lab || lab.kind !== 'python') return;
      openModal({
        eyebrow: 'RESET CODE',
        title: '重置这道题的代码？',
        body: '当前代码、判分结果和“已完成”状态都会清空，恢复成初始素材。',
        confirmLabel: '重置代码',
        confirmClass: 'btn-danger',
        onConfirm: () => {
          const ls = ensureLabState(lab.id);
          ls.code = null;
          ls.lastResult = null;
          ls.lastResultFor = null;
          ls.lastError = null;
          ls.selfChecks = [false, false, false, false, false];
          ls.passed = false;
          ls.completedAt = null;
          persist();
          renderRoute();
          showToast('已恢复初始代码');
        }
      });
    },
    'lab-reset-checks': (el) => {
      const lab = labMap.get(el.dataset.lab);
      if (!lab || (lab.kind === 'python' && PYTHON_LAB_ENABLED)) return;
      const ls = ensureLabState(lab.id);
      ls.selfChecks = [false, false, false, false, false];
      syncManualLabStatus(ls);
      persist();
      rerenderKeepScroll();
      showToast('已清空自检');
    },
    'reset-progress': () => {
      openModal({
        eyebrow: 'RESET PROGRESS',
        title: '清除本机学习记录？',
        body: '练习记录、错题本、模考成绩单和未完成的练习都会从这台设备上删除，清除后无法恢复。',
        confirmLabel: '清除记录',
        confirmClass: 'btn-danger',
        onConfirm: resetProgress
      });
    },
    'modal-backdrop': (el, e) => { if (e.target === el) closeModal(); },
    'modal-close': () => closeModal(),
    'modal-confirm': () => {
      const cb = modalCallback;
      closeModal(false);
      if (cb) cb();
    },
    'mock-submit-confirm': requestMockSubmit
  };

  /* ── 全局事件 ────────────────────────────────────────────────────────── */
  function handleClick(e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const fn = ACTIONS[action];
    if (!fn) return;
    if (el.tagName === 'A') e.preventDefault();
    fn(el, e);
  }
  function handleChange(e) {
    const t = e.target;
    if (t.matches('[data-lab-excel-file]')) {
      runExcelAutoCheck(t);
    } else if (t.matches('[data-lab-self-check]')) {
      const lab = labMap.get(t.dataset.lab);
      if (!lab || (lab.kind === 'python' && PYTHON_LAB_ENABLED)) return;
      const index = Number(t.dataset.index);
      if (!Number.isInteger(index) || index < 0 || index >= 5) return;
      const ls = ensureLabState(lab.id);
      const wasPassed = !!ls.passed;
      ls.selfChecks[index] = t.checked;
      const all = ls.selfChecks.every(Boolean);
      syncManualLabStatus(ls);
      persist();
      if (all && !wasPassed) showToast('5 个评分点全部打勾，本题标记为已完成');
      rerenderKeepScroll();
    } else if (t.id === 'progress-import-file') {
      importProgress(t);
    } else if (t.matches('[data-practice-choice]')) {
      const p = state.activePractice;
      if (!p || p.finished) return;
      const qid = t.dataset.qid;
      const q = qMap.get(qid);
      if (!q) return;
      const resp = ensurePracticeResponse(qid, p);
      if (resp.checked) return;
      if (q.type === 'multi') {
        resp.value = $$('.q-card [data-practice-choice]').filter((x) => x.checked).map((x) => Number(x.value)).sort((a, b) => a - b);
      } else {
        resp.value = Number(t.value);
      }
      persist();
    } else if (t.matches('[data-mock-choice]')) {
      const a = state.activeMock;
      if (!a) return;
      const qid = t.dataset.qid;
      const q = qMap.get(qid);
      if (!q) return;
      if (q.type === 'multi') {
        a.answers[qid] = $$('.q-card [data-mock-choice]').filter((x) => x.checked).map((x) => Number(x.value)).sort((a2, b2) => a2 - b2);
      } else {
        a.answers[qid] = Number(t.value);
      }
      persist();
      updateMockPalette();
    }
  }
  function handleInput(e) {
    const t = e.target;
    if (t.id === 'notes-search') {
      ui.notesQuery = t.value;
      filterNotes();
      return;
    }
    if (t.matches('[data-lab-code]')) {
      const lab = labMap.get(t.dataset.lab);
      if (!lab) return;
      const ls = ensureLabState(lab.id);
      ls.code = t.value;
      ls.lastError = null;
      persist();
      const gutter = t.closest('.code-shell')?.querySelector('.code-gutter pre');
      if (gutter) gutter.textContent = labLineNumbers(t.value);
      return;
    }
    if (t.matches('[data-practice-fill]')) {
      const p = state.activePractice;
      if (!p || p.finished) return;
      const qid = t.dataset.qid;
      const resp = ensurePracticeResponse(qid, p);
      if (resp.checked) return;
      resp.value = t.value;
      persist();
      return;
    }
    if (t.matches('[data-mock-fill]')) {
      const a = state.activeMock;
      if (!a) return;
      a.answers[t.dataset.qid] = t.value;
      persist();
      updateMockPalette();
    }
  }
  function handleKeydown(e) {
    if (e.key === 'Escape' && document.body.classList.contains('modal-open')) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === 'Tab' && document.body.classList.contains('modal-open')) {
      const focusables = $$('#modal-root button, #modal-root [href], #modal-root input').filter((el) => !el.disabled);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      return;
    }
    if (e.key === 'Tab' && !e.shiftKey && e.target.matches && e.target.matches('.code-area')) {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      e.target.setRangeText('    ', start, end, 'end');
      e.target.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-practice-fill]')) {
      const p = state.activePractice;
      if (currentRoute() !== 'practice/run' || !p || p.finished) return;
      const q = qMap.get(p.ids[p.index]);
      if (!q) return;
      const resp = ensurePracticeResponse(q.id, p);
      e.preventDefault();
      if (!resp.checked) submitCurrentPractice();
    }
  }
  function handleScroll(e) {
    const t = e.target;
    if (t && t.matches && t.matches('.code-area')) {
      const gutter = t.closest('.code-shell')?.querySelector('.code-gutter');
      if (gutter) gutter.scrollTop = t.scrollTop;
    }
  }
  function bindEvents() {
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('input', handleInput);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('scroll', handleScroll, true);
    window.addEventListener('hashchange', () => renderRoute({ scrollTop: true }));
  }

  /* ── 启动 ────────────────────────────────────────────────────────────── */
  function init() {
    bindEvents();
    if (!location.hash || location.hash === '#' || location.hash === '#/') {
      history.replaceState(null, '', '#/home');
    }
    renderRoute({ scrollTop: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
