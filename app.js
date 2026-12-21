(() => {
  "use strict";

  /* ---------- tiện ích ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const dkey = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => dkey(new Date());
  const parseKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const t = parseKey(k); t.setDate(t.getDate() + n); return dkey(t); };
  const DAY_NAMES = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  const DAY_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

  /* ---------- lịch tuần ---------- */
  const KINDS = {
    leet: { label: "LeetCode", hint: "1 bài, học theo chủ đề" },
    eng: { label: "Tiếng Anh", hint: "1 bài đọc + ôn thẻ" },
    engLong: { label: "Tiếng Anh (buổi dài)", hint: "Ôn tập, luyện nói" },
    game: { label: "Dự án game", hint: "Chọn 1 việc cụ thể" },
    swim: { label: "Bơi 6–9h", hint: "" },
    rest: { label: "Nghỉ", hint: "" }
  };
  // 0 = Chủ nhật ... 6 = Thứ 7
  const WEEK = {
    1: { am: "leet", pm: "game" },
    2: { am: "swim", pm: "eng" },
    3: { am: "leet", pm: "game" },
    4: { am: "swim", pm: "eng" },
    5: { am: "leet", pm: "game" },
    6: { am: "swim", pm: "rest" },
    0: { am: "engLong", pm: "game" }
  };
  const SLOT_POINTS = 10;
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // số ngày chờ theo từng hộp thẻ
  const LEVEL_SIZE = 200;

  const DEFAULT_REWARDS = [
    { id: "r1", name: "Một ly cà phê ngon", cost: 60 },
    { id: "r2", name: "Xem một tập phim", cost: 100 },
    { id: "r3", name: "Đi ăn một bữa thật ngon", cost: 400 },
    { id: "r4", name: "Mua một game mới", cost: 800 }
  ];

  /* ---------- từ điển ---------- */
  const LESSONS = window.LESSONS || [];
  const ACADEMIC = window.ACADEMIC || [];
  const DICT = {};
  ACADEMIC.forEach(v => { DICT[v.w] = v; });
  LESSONS.forEach(l => l.vocab.forEach(v => { DICT[v.w] = v; }));
  const lessonById = id => LESSONS.find(l => l.id === id);

  /* ---------- trạng thái lưu lâu dài ---------- */
  const KEY = "devenglish.state.v1";
  const fresh = () => ({
    v: 1, updatedAt: 0, points: 0, spent: 0,
    ticks: {},      // { "2026-12-21": { am: true, pm: true } }
    active: {},     // ngày có học: { "2026-12-21": true }
    lessons: {},    // { id: { best, total, date } }
    cards: {},      // { word: { box, due } }
    rewards: DEFAULT_REWARDS.map(r => ({ ...r })),
    redeemed: []    // [{ name, cost, date }]
  });
  const normalize = s => Object.assign(fresh(), s || {});

  let state = fresh();
  try { const raw = localStorage.getItem(KEY); if (raw) state = normalize(JSON.parse(raw)); } catch (e) { /* không có bộ nhớ trình duyệt */ }

  /* ---------- trạng thái màn hình (mất cũng không sao) ---------- */
  let ui = { view: "home", lessonId: null, answers: {}, results: {}, review: null, addReward: false };

  /* ---------- lưu ---------- */
  let remote = null, canWrite = false, writing = false, dirty = false, saveTimer = null;

  function setSync(mode) {
    const el = $("#sync-status");
    if (!el) return;
    el.textContent = mode === "cloud" ? "Tiến độ được lưu vào tài khoản của bạn"
      : mode === "saving" ? "Đang lưu…"
      : "Tiến độ đang lưu trên máy này";
  }
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua */ } }
  function save() {
    state.updatedAt = Date.now();
    saveLocal();
    if (canWrite) { dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(pushRemote, 1200); }
  }
  async function pushRemote() {
    if (!remote || !canWrite) return;
    if (writing) { dirty = true; return; }
    writing = true; dirty = false; setSync("saving");
    try { await remote.set(JSON.parse(JSON.stringify(state))); setSync("cloud"); }
    catch (e) { setSync("local"); }
    writing = false;
    if (dirty) pushRemote();
  }
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

  async function initSync() {
    if (!window.claude || !window.claude.use) return;
    try {
      const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      remote = db.doc("data/users/" + id + "/progress");
      const snap = await withTimeout(remote.get(), 10000);
      const fromCache = !!(snap.metadata && snap.metadata.fromCache);
      if (snap.exists) {
        const data = snap.data() || {};
        const remoteAt = data.updatedAt || 0, localAt = state.updatedAt || 0;
        canWrite = true;
        if (remoteAt > localAt) { state = normalize(JSON.parse(JSON.stringify(data))); saveLocal(); render(); }
        else if (localAt > remoteAt) pushRemote();
        setSync("cloud");
      } else if (!fromCache) {
        canWrite = true;
        if (state.updatedAt) pushRemote();
        setSync("cloud");
      }
    } catch (e) { setSync("local"); }
  }

  /* ---------- điểm, streak ---------- */
  const available = () => state.points - state.spent;
  function addPoints(n) { state.points = Math.max(0, state.points + n); }
  function markActive() { state.active[today()] = true; }
  function streak() {
    let k = today(), n = 0;
    if (!state.active[k]) k = addDays(k, -1);
    while (state.active[k]) { n++; k = addDays(k, -1); }
    return n;
  }
  function weekStart(k) { const d = parseKey(k); const off = (d.getDay() + 6) % 7; return addDays(k, -off); }

  /* ---------- thẻ từ vựng ---------- */
  const hasCard = w => !!state.cards[w];
  function addCard(w) { if (DICT[w] && !state.cards[w]) { state.cards[w] = { box: 0, due: today() }; return true; } return false; }
  const dueWords = () => Object.keys(state.cards).filter(w => DICT[w] && state.cards[w].due <= today());

  /* ---------- hiển thị ---------- */
  function renderHud() {
    $("#hud-streak").textContent = streak();
    $("#hud-points").textContent = available();
    document.querySelectorAll(".tabs a").forEach(a => {
      const on = a.dataset.tab === ui.view || (ui.view === "lesson" && a.dataset.tab === "reading");
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function slotChip(dateKey, part, kind, opts) {
    const info = KINDS[kind];
    const done = !!(state.ticks[dateKey] && state.ticks[dateKey][part]);
    const future = dateKey > today();
    const fixed = kind === "rest";
    const cls = "slot k-" + kind + (done ? " done" : "") + (future ? " future" : "");
    const label = (part === "am" ? "Sáng" : "Tối") + ": " + info.label;
    if (fixed || future) return `<div class="${cls}"><span class="slot-when">${part === "am" ? "Sáng" : "Tối"}</span><span class="slot-what">${esc(info.label)}</span>${opts && opts.hint && info.hint ? `<span class="slot-hint">${esc(info.hint)}</span>` : ""}</div>`;
    return `<button type="button" class="${cls}" data-act="tick" data-date="${dateKey}" data-part="${part}" aria-pressed="${done}" aria-label="${esc(label)}${done ? ", đã xong" : ""}">
      <span class="slot-when">${part === "am" ? "Sáng" : "Tối"}</span>
      <span class="slot-what">${esc(info.label)}</span>
      ${opts && opts.hint && info.hint ? `<span class="slot-hint">${esc(info.hint)}</span>` : ""}
      <span class="slot-check" aria-hidden="true">${done ? "✓ Xong" : "Đánh dấu xong"}</span>
    </button>`;
  }

  function renderHome() {
    const t = today(), d = parseKey(t), plan = WEEK[d.getDay()];
    const ws = weekStart(t);
    const lvl = Math.floor(state.points / LEVEL_SIZE) + 1;
    const into = state.points % LEVEL_SIZE;
    const next = LESSONS.find(l => !state.lessons[l.id]);
    const due = dueWords().length;
    const doneCount = LESSONS.filter(l => state.lessons[l.id]).length;

    let weekHtml = "";
    for (let i = 0; i < 7; i++) {
      const k = addDays(ws, i), dd = parseKey(k), p = WEEK[dd.getDay()];
      weekHtml += `<div class="wk-day${k === t ? " is-today" : ""}">
        <div class="wk-name">${DAY_SHORT[dd.getDay()]}<span>${dd.getDate()}/${dd.getMonth() + 1}</span></div>
        ${slotChip(k, "am", p.am)}${slotChip(k, "pm", p.pm)}
      </div>`;
    }

    return `
    <section class="hero">
      <div class="hero-main">
        <p class="eyebrow">${DAY_NAMES[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}</p>
        <h1>Hôm nay làm gì?</h1>
        <div class="today-slots">${slotChip(t, "am", plan.am, { hint: true })}${slotChip(t, "pm", plan.pm, { hint: true })}</div>
      </div>
      <div class="hero-side">
        <div class="stat"><span class="stat-num">${streak()}</span><span class="stat-label">ngày liên tiếp</span></div>
        <div class="stat"><span class="stat-num">${doneCount}/${LESSONS.length}</span><span class="stat-label">bài đọc đã xong</span></div>
        <div class="level">
          <div class="level-row"><span>Cấp ${lvl}</span><span>${into}/${LEVEL_SIZE}</span></div>
          <div class="bar" role="img" aria-label="Tiến độ lên cấp: ${into} trên ${LEVEL_SIZE} điểm"><i style="width:${(into / LEVEL_SIZE) * 100}%"></i></div>
        </div>
      </div>
    </section>

    <section class="next">
      <h2>Học tiếng Anh</h2>
      <div class="next-grid">
        ${next ? `<a class="card card-go" href="#lesson" data-act="open-lesson" data-id="${next.id}">
          <span class="card-kicker">Bài đọc tiếp theo</span>
          <span class="card-title">${esc(next.title)}</span>
          <span class="card-meta">${esc(next.topic)} · ${levelName(next.level)} · khoảng 15 phút</span>
        </a>` : `<div class="card"><span class="card-kicker">Bài đọc</span><span class="card-title">Bạn đã làm hết bài hiện có</span><span class="card-meta">Bài mới được thêm mỗi tuần.</span></div>`}
        <a class="card card-go" href="#vocab">
          <span class="card-kicker">Thẻ từ vựng</span>
          <span class="card-title">${due ? due + " thẻ cần ôn hôm nay" : "Không có thẻ nào đến hạn"}</span>
          <span class="card-meta">${Object.keys(state.cards).length} từ trong bộ thẻ</span>
        </a>
      </div>
    </section>

    <section>
      <h2>Tuần này</h2>
      <p class="muted">Chạm vào một buổi để đánh dấu đã xong. Mỗi buổi được ${SLOT_POINTS} điểm.</p>
      <div class="week">${weekHtml}</div>
    </section>`;
  }

  const levelName = n => (n === 1 ? "Dễ" : n === 2 ? "Vừa" : "Khó");

  function renderReading() {
    const weeks = [...new Set(LESSONS.map(l => l.week))].sort((a, b) => a - b);
    return `<h1>Bài đọc</h1>
    <p class="muted lead">Mỗi bài có 7 câu hỏi theo dạng IELTS. Chạm vào từ được gạch chân trong bài để xem nghĩa và lưu vào bộ thẻ.</p>
    ${weeks.map(w => `<h2 class="wk-head">Tuần ${w}</h2><div class="lessons">${LESSONS.filter(l => l.week === w).map(l => {
      const r = state.lessons[l.id], n = LESSONS.indexOf(l) + 1;
      return `<a class="lesson${r ? " done" : ""}" href="#lesson" data-act="open-lesson" data-id="${l.id}">
        <span class="lesson-n">${pad(n)}</span>
        <span class="lesson-body">
          <span class="lesson-title">${esc(l.title)}</span>
          <span class="lesson-meta">${esc(l.topic)} · ${levelName(l.level)}</span>
        </span>
        <span class="pill ${r ? "pill-good" : ""}">${r ? "Điểm cao nhất " + r.best + "/" + r.total : "Chưa làm"}</span>
      </a>`;
    }).join("")}</div>`).join("")}`;
  }

  function markTerms(text, vocab) {
    let html = esc(text);
    vocab.forEach(v => {
      const stem = v.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/e$/, "e?");
      const re = new RegExp("\\b(" + stem + "(?:s|es|d|ed|ing|ly)?)\\b(?![^<]*>)", "gi");
      html = html.replace(re, (m, g) => `<button type="button" class="term" data-act="term" data-w="${esc(v.w)}">${g}</button>`);
    });
    return html;
  }

  function renderLesson() {
    const l = lessonById(ui.lessonId);
    if (!l) return renderReading();
    const ans = ui.answers[l.id] || {}, res = ui.results[l.id];
    const letters = "ABCDEFGH";
    const qHtml = l.qs.map((q, i) => {
      const a = ans[i], mark = res ? res.marks[i] : null;
      let body = "";
      if (q.t === "tfng") {
        body = `<div class="opts opts-row" role="group" aria-label="Câu ${i + 1}">${[["T", "True"], ["F", "False"], ["NG", "Not Given"]].map(([v, lab]) =>
          `<button type="button" class="opt${a === v ? " sel" : ""}${res && q.a === v ? " right" : ""}" data-act="answer" data-q="${i}" data-v="${v}" aria-pressed="${a === v}" ${res ? "disabled" : ""}>${lab}</button>`).join("")}</div>`;
      } else if (q.t === "mcq") {
        body = `<div class="opts" role="group" aria-label="Câu ${i + 1}">${q.opts.map((o, j) =>
          `<button type="button" class="opt${a === j ? " sel" : ""}${res && q.a === j ? " right" : ""}" data-act="answer" data-q="${i}" data-v="${j}" aria-pressed="${a === j}" ${res ? "disabled" : ""}><b>${letters[j]}</b> ${esc(o)}</button>`).join("")}</div>`;
      } else {
        body = `<label class="gap"><span class="sr">Điền một từ cho câu ${i + 1}</span><input type="text" id="gap-${l.id}-${i}" data-q="${i}" value="${esc(a || "")}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Một từ trong bài" ${res ? "disabled" : ""}></label>
        ${res && !mark ? `<p class="answer-line">Đáp án: <b>${esc(q.a[0])}</b></p>` : ""}`;
      }
      const kind = q.t === "tfng" ? "True / False / Not Given" : q.t === "mcq" ? "Chọn một đáp án" : "Điền từ";
      return `<li class="q${res ? (mark ? " ok" : " no") : ""}">
        <p class="q-kind">${kind}</p>
        <p class="q-text">${esc(q.q)}</p>
        ${body}
        ${res ? `<p class="why"><span class="pill ${mark ? "pill-good" : "pill-bad"}">${mark ? "Đúng" : "Sai"}</span> ${esc(q.why)}</p>` : ""}
      </li>`;
    }).join("");

    const score = res ? res.marks.filter(Boolean).length : 0;
    return `<a class="back" href="#reading">← Tất cả bài đọc</a>
    <div class="lesson-view">
      <article class="passage">
        <p class="eyebrow">${esc(l.topic)} · ${levelName(l.level)}</p>
        <h1>${esc(l.title)}</h1>
        ${l.paras.map((p, i) => `<p><span class="para-tag">${letters[i]}</span>${markTerms(p, l.vocab)}</p>`).join("")}
      </article>
      <section class="quiz" aria-label="Câu hỏi">
        <h2>Câu hỏi</h2>
        ${res ? `<div class="result"><span class="result-num">${score}/${l.qs.length}</span><span>${res.gained ? "+" + res.gained + " điểm. " : ""}${res.added ? res.added + " từ mới đã vào bộ thẻ." : "Từ vựng của bài đã có trong bộ thẻ."}</span></div>` : ""}
        <ol class="qs">${qHtml}</ol>
        ${res ? `<div class="actions"><button type="button" class="btn" data-act="retry">Làm lại</button><a class="btn btn-quiet" href="#vocab">Ôn từ vựng</a></div>`
          : `<div class="actions"><button type="button" class="btn" data-act="submit">Nộp bài</button><span class="muted" id="submit-note"></span></div>`}
      </section>
    </div>`;
  }

  function renderVocab() {
    if (ui.review) return renderReview();
    const words = Object.keys(state.cards).filter(w => DICT[w]);
    const due = dueWords().length;
    const strong = words.filter(w => state.cards[w].box >= 4).length;
    const leftAcademic = ACADEMIC.filter(v => !state.cards[v.w]).length;
    words.sort((a, b) => state.cards[a].box - state.cards[b].box || a.localeCompare(b));
    return `<h1>Từ vựng</h1>
    <div class="stats-row">
      <div class="stat"><span class="stat-num">${words.length}</span><span class="stat-label">từ trong bộ thẻ</span></div>
      <div class="stat"><span class="stat-num">${due}</span><span class="stat-label">cần ôn hôm nay</span></div>
      <div class="stat"><span class="stat-num">${strong}</span><span class="stat-label">đã nhớ lâu</span></div>
    </div>
    <div class="actions">
      <button type="button" class="btn" data-act="review" ${due ? "" : "disabled"}>${due ? "Ôn " + Math.min(due, 20) + " thẻ" : "Hôm nay không còn thẻ nào"}</button>
      <button type="button" class="btn btn-quiet" data-act="add-academic" ${leftAcademic ? "" : "disabled"}>Thêm 10 từ học thuật (còn ${leftAcademic})</button>
    </div>
    <p class="muted">Từ của một bài đọc tự vào bộ thẻ khi bạn nộp bài. Thẻ nhớ rồi sẽ quay lại sau 1, 3, 7, 14 rồi 30 ngày.</p>
    ${words.length ? `<h2>Bộ thẻ của bạn</h2><ul class="wordlist">${words.map(w => {
      const c = state.cards[w], v = DICT[w];
      return `<li><button type="button" class="word" data-act="term" data-w="${esc(w)}"><span class="word-w">${esc(w)}</span><span class="word-vi">${esc(v.vi)}</span><span class="boxes" aria-label="Mức nhớ ${c.box} trên 5">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= c.box ? "on" : ""}"></i>`).join("")}</span></button></li>`;
    }).join("")}</ul>` : `<div class="empty">Bộ thẻ đang trống. Làm một bài đọc hoặc thêm 10 từ học thuật để bắt đầu.</div>`}`;
  }

  function renderReview() {
    const r = ui.review;
    if (r.i >= r.queue.length) {
      return `<div class="review done-screen"><p class="eyebrow">Xong buổi ôn</p><h1>${r.count} thẻ đã ôn</h1><p class="muted">+${r.count} điểm.</p><div class="actions"><button type="button" class="btn" data-act="review-close">Về danh sách từ</button></div></div>`;
    }
    const w = r.queue[r.i], v = DICT[w];
    return `<div class="review">
      <p class="eyebrow">Thẻ ${r.i + 1}/${r.queue.length}</p>
      <div class="flash${r.flipped ? " flipped" : ""}">
        <p class="flash-w">${esc(v.w)} <span class="pos">${esc(v.pos)}</span></p>
        ${r.flipped ? `<p class="flash-vi">${esc(v.vi)}</p><p class="flash-ex">${esc(v.ex)}</p>` : `<p class="flash-hint">Nhớ nghĩa của từ này rồi lật thẻ.</p>`}
      </div>
      ${r.flipped ? `<div class="actions grade">
        <button type="button" class="btn btn-bad" data-act="grade" data-g="0">Chưa nhớ</button>
        <button type="button" class="btn" data-act="grade" data-g="1">Nhớ rồi</button>
        <button type="button" class="btn btn-quiet" data-act="grade" data-g="2">Quá dễ</button>
      </div>` : `<div class="actions"><button type="button" class="btn" data-act="flip">Lật thẻ</button><button type="button" class="btn btn-quiet" data-act="review-close">Dừng ôn</button></div>`}
    </div>`;
  }

  function renderRewards() {
    const av = available();
    return `<h1>Phần thưởng</h1>
    <div class="stats-row">
      <div class="stat stat-xp"><span class="stat-num">${av}</span><span class="stat-label">điểm đang có</span></div>
      <div class="stat"><span class="stat-num">${state.points}</span><span class="stat-label">tổng điểm đã kiếm</span></div>
    </div>
    <p class="muted">Đánh dấu một buổi trong lịch: ${SLOT_POINTS} điểm. Nộp một bài đọc: 10 điểm và 2 điểm cho mỗi câu đúng. Ôn một thẻ: 1 điểm.</p>
    <ul class="rewards">${state.rewards.map(r => `<li class="reward">
      <span class="reward-name">${esc(r.name)}</span>
      <span class="reward-cost">${r.cost} điểm</span>
      <button type="button" class="btn" data-act="redeem" data-id="${esc(r.id)}" ${av >= r.cost ? "" : "disabled"}>${av >= r.cost ? "Đổi" : "Thiếu " + (r.cost - av)}</button>
      <button type="button" class="btn btn-quiet btn-small" data-act="del-reward" data-id="${esc(r.id)}" aria-label="Xóa phần thưởng ${esc(r.name)}">Xóa</button>
    </li>`).join("")}</ul>
    <form class="add-reward" id="reward-form">
      <h2>Thêm phần thưởng của riêng bạn</h2>
      <div class="form-row">
        <label>Tên<input type="text" id="reward-name" maxlength="60" placeholder="Ví dụ: Mua tai nghe mới" required></label>
        <label>Số điểm<input type="number" id="reward-cost" min="10" max="100000" step="10" placeholder="300" required></label>
        <button type="submit" class="btn">Thêm</button>
      </div>
    </form>
    ${state.redeemed.length ? `<h2>Đã đổi</h2><ul class="log">${state.redeemed.slice().reverse().slice(0, 20).map(x => `<li><span>${esc(x.name)}</span><span class="muted">${esc(x.date)} · ${x.cost} điểm</span></li>`).join("")}</ul>` : ""}`;
  }

  function render() {
    const view = $("#view");
    const html = ui.view === "reading" ? renderReading()
      : ui.view === "lesson" ? renderLesson()
      : ui.view === "vocab" ? renderVocab()
      : ui.view === "rewards" ? renderRewards()
      : renderHome();
    view.className = "view view-" + ui.view;
    view.innerHTML = html;
    renderHud();
  }

  /* ---------- bảng nghĩa của từ ---------- */
  function openSheet(w) {
    const v = DICT[w];
    if (!v) return;
    const sheet = $("#sheet");
    sheet.innerHTML = `<div class="sheet-in">
      <p class="sheet-word" id="sheet-word">${esc(v.w)} <span class="pos">${esc(v.pos)}</span></p>
      <p class="sheet-vi">${esc(v.vi)}</p>
      <p class="sheet-ex">${esc(v.ex)}</p>
      <div class="actions">
        ${hasCard(w) ? `<span class="pill pill-good">Đã có trong bộ thẻ</span>` : `<button type="button" class="btn" data-act="save-word" data-w="${esc(w)}">Lưu vào bộ thẻ</button>`}
        <button type="button" class="btn btn-quiet" data-act="close-sheet">Đóng</button>
      </div>
    </div>`;
    sheet.hidden = false;
  }
  function closeSheet() { $("#sheet").hidden = true; }

  /* ---------- hành động ---------- */
  function go(view) { ui.view = view; closeSheet(); render(); window.scrollTo(0, 0); }

  function submitLesson() {
    const l = lessonById(ui.lessonId);
    const ans = ui.answers[l.id] || {};
    const missing = l.qs.filter((q, i) => ans[i] === undefined || ans[i] === "").length;
    if (missing) { const n = $("#submit-note"); if (n) n.textContent = "Còn " + missing + " câu chưa trả lời."; return; }
    const marks = l.qs.map((q, i) => q.t === "gap" ? q.a.includes(String(ans[i]).trim().toLowerCase()) : ans[i] === q.a);
    const score = marks.filter(Boolean).length;
    const prev = state.lessons[l.id];
    const before = prev ? 10 + 2 * prev.best : 0;
    const best = Math.max(score, prev ? prev.best : 0);
    const gained = Math.max(0, 10 + 2 * best - before);
    state.lessons[l.id] = { best, total: l.qs.length, date: today() };
    addPoints(gained);
    let added = 0;
    l.vocab.forEach(v => { if (addCard(v.w)) added++; });
    markActive();
    ui.results[l.id] = { marks, gained, added };
    save(); render();
    const q = $(".quiz"); if (q) q.scrollIntoView({ block: "start" });
  }

  function startReview() {
    const queue = dueWords().sort((a, b) => state.cards[a].box - state.cards[b].box).slice(0, 20);
    if (!queue.length) return;
    ui.review = { queue, i: 0, flipped: false, count: 0, again: {} };
    render();
  }

  function grade(g) {
    const r = ui.review, w = r.queue[r.i], c = state.cards[w];
    if (g === 0) {
      c.box = 0; c.due = today();
      if (!r.again[w]) { r.again[w] = true; r.queue.push(w); }
    } else {
      c.box = Math.min(5, c.box + g);
      c.due = addDays(today(), INTERVALS[c.box]);
      r.count++; addPoints(1);
    }
    r.i++; r.flipped = false;
    markActive(); save(); render();
  }

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    if (act === "open-lesson") { ui.lessonId = el.dataset.id; if (location.hash === "#lesson") route(); return; } // còn lại do hashchange xử lý
    if (act === "tick") {
      const { date, part } = el.dataset;
      const day = state.ticks[date] || (state.ticks[date] = {});
      if (day[part]) { delete day[part]; addPoints(-SLOT_POINTS); if (!Object.keys(day).length) delete state.ticks[date]; }
      else { day[part] = true; addPoints(SLOT_POINTS); state.active[date] = true; }
      save(); render(); return;
    }
    if (act === "answer") {
      const l = lessonById(ui.lessonId); if (!l) return;
      const i = Number(el.dataset.q), q = l.qs[i];
      const a = ui.answers[l.id] || (ui.answers[l.id] = {});
      a[i] = q.t === "mcq" ? Number(el.dataset.v) : el.dataset.v;
      el.parentElement.querySelectorAll(".opt").forEach(b => { const on = b === el; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
      return;
    }
    if (act === "submit") return submitLesson();
    if (act === "retry") { delete ui.answers[ui.lessonId]; delete ui.results[ui.lessonId]; render(); return; }
    if (act === "term") return openSheet(el.dataset.w);
    if (act === "save-word") { if (addCard(el.dataset.w)) { save(); } openSheet(el.dataset.w); if (ui.view === "vocab") render(); return; }
    if (act === "close-sheet") return closeSheet();
    if (act === "review") return startReview();
    if (act === "flip") { ui.review.flipped = true; render(); return; }
    if (act === "grade") return grade(Number(el.dataset.g));
    if (act === "review-close") { ui.review = null; render(); return; }
    if (act === "add-academic") { ACADEMIC.filter(v => !state.cards[v.w]).slice(0, 10).forEach(v => addCard(v.w)); save(); render(); return; }
    if (act === "redeem") {
      const r = state.rewards.find(x => x.id === el.dataset.id);
      if (r && available() >= r.cost) { state.spent += r.cost; state.redeemed.push({ name: r.name, cost: r.cost, date: today() }); save(); render(); }
      return;
    }
    if (act === "del-reward") { state.rewards = state.rewards.filter(x => x.id !== el.dataset.id); save(); render(); return; }
  });

  document.addEventListener("input", e => {
    const t = e.target;
    if (t.matches(".gap input")) {
      const a = ui.answers[ui.lessonId] || (ui.answers[ui.lessonId] = {});
      a[Number(t.dataset.q)] = t.value;
    }
  });

  document.addEventListener("submit", e => {
    if (e.target.id !== "reward-form") return;
    e.preventDefault();
    const name = $("#reward-name").value.trim(), cost = Math.round(Number($("#reward-cost").value));
    if (!name || !(cost > 0)) return;
    state.rewards.push({ id: "r" + Date.now(), name, cost });
    save(); render();
  });

  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

  const VIEWS = ["home", "reading", "lesson", "vocab", "rewards"];
  function route() {
    const h = location.hash.replace("#", "");
    const v = VIEWS.includes(h) ? h : "home";
    if (v === "lesson" && !lessonById(ui.lessonId)) { location.hash = "reading"; return go("reading"); }
    if (v !== "vocab") ui.review = null;
    go(v);
  }
  window.addEventListener("hashchange", route);

  /* ---------- khởi động ---------- */
  function start(saved) {
    if (saved && saved.view) ui = Object.assign(ui, saved);
    route();
    initSync();
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => JSON.parse(JSON.stringify(ui)));
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
