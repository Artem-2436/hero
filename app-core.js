/* ---------- данные ---------- */
let token = load("hero-token", null);
let offline = !ONLINE;
let state = {ratings:{}, results:{}, board:[], notes:[], replies:[], duels:[], quote_board:[], me:null};
const local = load("hero-local", {});
if (!local.ratings) local.ratings = {};
if (!Array.isArray(local.seen)) local.seen = [];
if (local.quiz === undefined) local.quiz = null;
if (!Array.isArray(local.notes)) local.notes = [];
if (!Array.isArray(local.replies)) local.replies = [];
if (!local.duelVotes) local.duelVotes = {};
if (!local.daily) local.daily = {};
if (!local.quoteBest) local.quoteBest = 0;
if (!local.quotePlays) local.quotePlays = 0;
if (local.favorite === undefined) local.favorite = null;
if (local.trivia === undefined) local.trivia = null;

function localStreak() {
  const d = new Date();
  let n = 0;
  if (!local.daily[dayStr(d)]) d.setDate(d.getDate() - 1);
  while (local.daily[dayStr(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function localState() {
  const ratings = {}; for (const [h, s] of Object.entries(local.ratings)) ratings[h] = {avg: Number(s), count: 1};
  const notes = local.notes.map(n => ({...n, name: "ты", mine: true}));
  const replies = local.replies.map(r => ({...r, name: "ты", mine: true}));
  const today = dayStr();
  return {
    ratings, results: local.quiz ? {[local.quiz]: 1} : {}, board: [], notes, replies,
    duels: DUEL_PAIRS.map(([id, a, b]) => {
      const mine = local.duelVotes[id] || null;
      return {id, a, b, va: mine === "a" ? 1 : 0, vb: mine === "b" ? 1 : 0, mine};
    }),
    quote_board: local.quotePlays ? [{name: "ты", best: local.quoteBest, plays: local.quotePlays}] : [],
    me: {
      login: null, admin: false, seen: local.seen, quiz: local.quiz, ratings: local.ratings, trivia: local.trivia,
      favorite: local.favorite,
      notes_count: local.notes.length, replies_count: local.replies.length,
      likes_received: local.notes.reduce((a, n) => a + (n.likes || 0), 0),
      daily_today: local.daily[today] ?? null, daily_days: Object.keys(local.daily).length, streak: localStreak(),
      quote_best: local.quoteBest, quote_plays: local.quotePlays, duels_voted: Object.keys(local.duelVotes).length
    }
  };
}
function normalizeState(s) {
  return {
    ratings: s.ratings || {}, results: s.results || {}, board: s.board || [], notes: s.notes || [],
    replies: s.replies || [], duels: s.duels || [], quote_board: s.quote_board || [], me: s.me || null
  };
}

async function rpc(fn, args = {}) {
  const res = await fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/rpc/" + fn, {
    method: "POST",
    headers: {apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json"},
    body: JSON.stringify(args)
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
let seq = 0;
async function refresh() {
  const n = ++seq;
  if (!ONLINE) {
    offline = true; state = localState();
    $("mode").textContent = "Пробный режим: всё сохраняется в этом браузере.";
    render(); return;
  }
  try {
    const s = await rpc("hero_state", {p_token: token});
    if (n !== seq) return;
    offline = false;
    state = normalizeState(s);
    if (token && !s.me) { token = null; store("hero-token", null); }
    $("mode").textContent = "";
    render();
  } catch (e) {
    if (n !== seq) return;
    offline = true;
    state = localState();
    $("mode").textContent = "Нет связи с базой. Включён офлайн-режим.";
    render();
  }
}
let toastTimer;
function toast(text) {
  $("toast").textContent = text; $("toast").classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2800);
}
function needLogin() {
  if (offline || token) return false;
  $("authErr").textContent = ""; $("auth").showModal(); return true;
}
/* действие на сервере (или локально, пока база недоступна) */
async function act(fn, args, localFn) {
  if (offline || !ONLINE) { localFn(); store("hero-local", local); await refresh(); return true; }
  if (needLogin()) return false;
  try {
    const r = await rpc(fn, {p_token: token, ...args});
    if (r.error) { toast(r.error); await refresh(); return false; }
    await refresh(); return true;
  } catch (e) { toast("Не получилось. Попробуй ещё раз."); return false; }
}

/* ---------- вход ---------- */
$("authBtn").onclick = async () => {
  if (!token) {
    if (offline) { toast(ONLINE ? "Нет связи с базой. Играй в офлайн-режиме." : "Аккаунты заработают после подключения Supabase"); return; }
    return needLogin();
  }
  try { await rpc("hero_logout", {p_token: token}); } catch (e) {}
  token = null; store("hero-token", null); answers = []; picks = []; score = null; dailyPicks = []; dailyScore = null; dailyBusy = false;
  await refresh(); renderQuiz(); renderTrivia(); renderDaily(); renderQuotes(); toast("Ты вышел");
};
$("authClose").onclick = () => $("auth").close();
$("authForm").onsubmit = async e => {
  e.preventDefault();
  const fn = e.submitter?.dataset.fn || "hero_login";
  const buttons = $("authForm").querySelectorAll(".btn");
  buttons.forEach(b => b.disabled = true); $("authErr").textContent = "";
  try {
    const r = await rpc(fn, {p_login: $("login").value, p_password: $("pass").value});
    if (r.error) $("authErr").textContent = r.error;
    else {
      token = r.token; store("hero-token", token); $("pass").value = ""; $("auth").close();
      offline = false;
      await refresh(); score = null; renderTrivia(); renderDaily();
      if (answers.length === Q.length) await act("hero_save", {p_quiz: result()[0][0]}, () => {});
      renderQuiz(); renderQuotes(); toast("Добро пожаловать в клуб!");
    }
  } catch (err) { $("authErr").textContent = "Нет связи с базой."; }
  buttons.forEach(b => b.disabled = false);
};

/* ---------- каталог серий ---------- */
const epRefs = new Map();
function buildCatalog() {
  const box = $("epCatalog");
  box.replaceChildren();
  [1, 2].forEach(s => {
    const info = SEASON_INFO[s];
    const block = el("article", "season-block");
    const head = el("div", "season-head panel");
    const prog = el("div", "season-prog"), track = el("div", "track sm"), fill = el("i");
    track.append(fill);
    const cnt = el("span", "pcount");
    prog.append(track, cnt);
    head.append(el("h3", "", info.title), el("p", "meta", info.meta), el("p", "", info.text), prog);
    const list = el("div", "ep-list");
    EPISODES.filter(e => e.s === s).forEach(ep => {
      const key = ep.s + "-" + ep.n;
      const row = el("div", "ep-row");
      const btn = button("ep-check", "○", async () => toggleSeen(key));
      btn.setAttribute("aria-label", `Class ${ep.s}, эпизод ${ep.n}: отметить просмотренным`);
      btn.setAttribute("aria-pressed", "false");
      const body = el("div", "ep-body");
      const title = el("div", "ep-title");
      title.append(el("b", "", `Эпизод ${ep.n}`), el("span", "ep-date", ep.date));
      body.append(title, el("p", "ep-desc", ep.desc));
      row.append(btn, body);
      list.append(row);
      epRefs.set(key, {row, btn});
    });
    block.append(head, list);
    block.dataset.seasonBlock = String(s);
    block._fill = fill; block._cnt = cnt;
    box.append(block);
  });
}
async function toggleSeen(key) {
  if (needLogin()) return;
  const seen = state.me?.seen || [];
  const next = seen.includes(key) ? seen.filter(k => k !== key) : [...seen, key];
  if (state.me) { state.me.seen = next; renderSeen(); }
  await act("hero_save", {p_seen: next}, () => local.seen = next);
}
function renderSeen() {
  const seen = state.me?.seen || [];
  epRefs.forEach(({row, btn}, key) => {
    const on = seen.includes(key);
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "✓" : "○";
    row.classList.toggle("seen", on);
  });
  document.querySelectorAll("[data-season-block]").forEach(block => {
    const s = Number(block.dataset.seasonBlock);
    const list = EPISODES.filter(e => e.s === s);
    const done = list.filter(e => seen.includes(e.s + "-" + e.n)).length;
    block._fill.style.width = (done / list.length * 100) + "%";
    block._cnt.textContent = `${done} из ${list.length}`;
    const cnt = block.querySelector(".season-prog .pcount");
    if (cnt) cnt.textContent = `Просмотрено ${done} из ${list.length}`;
  });
  $("seenBar").style.width = (seen.length / EP_TOTAL * 100) + "%";
  $("seenText").textContent = `Всего просмотрено ${seen.length} из ${EP_TOTAL} серий`;
  const next = EPISODES.find(e => !seen.includes(e.s + "-" + e.n));
  $("nextEpInfo").textContent = next ? `Дальше: Class ${next.s}, эпизод ${next.n}` : "Все серии просмотрены! 🎉";
}
$("nextEp").onclick = () => {
  const seen = state.me?.seen || [];
  const next = EPISODES.find(e => !seen.includes(e.s + "-" + e.n));
  if (!next) return toast("Ты посмотрел все 16 серий!");
  const key = next.s + "-" + next.n, ref = epRefs.get(key);
  if (!ref) return;
  ref.row.scrollIntoView({behavior: "smooth", block: "center"});
  ref.row.classList.add("flash");
  setTimeout(() => ref.row.classList.remove("flash"), 1800);
  ref.btn.focus({preventScroll: true});
  $("nextEpInfo").textContent = `Class ${next.s}, эпизод ${next.n} · ${next.date}`;
};
buildCatalog();

