/* ---------- дуэли ---------- */
const DUEL_PAIRS = [[1,"su","hm"],[2,"si","bj"],[3,"hm","bj"],[4,"si","sj"],[5,"ht","hy"],[6,"su","wy"],[7,"bs","sd"],[8,"bj","sj"]];
async function voteDuel(duel, side) {
  await act("hero_duel_vote", {p_duel: duel.id, p_choice: side}, () => { local.duelVotes[duel.id] = side; });
}
function renderDuels() {
  const box = $("duelList");
  if (!box) return;
  const duels = state.duels || [];
  if (!duels.length) {
    box.replaceChildren(el("p", "empty big", "Дуэли пока не загрузились. Проверь связь с базой."));
    $("duelHistory").replaceChildren(el("li", "empty", "История пока пустая."));
    return;
  }
  box.replaceChildren(...duels.map(d => {
    const ca = byId[d.a], cb = byId[d.b];
    if (!ca || !cb) return el("div");
    const cardEl = el("article", "duel panel");
    const top = el("div", "duel-top");
    const side = (c, key, votes) => {
      const s = el("div", "duel-side");
      const b = button("", "Голосовать", () => voteDuel(d, key));
      b.setAttribute("aria-pressed", String(d.mine === key));
      b.setAttribute("aria-label", `Голосовать за ${c[1]}`);
      s.append(avatar(c), el("b", "", c[1]), b);
      return s;
    };
    top.append(side(ca, "a"), el("div", "vs", "VS"), side(cb, "b"));
    const total = d.va + d.vb;
    const pa = total ? Math.round(d.va / total * 100) : 0;
    const pb = total ? 100 - pa : 0;
    const bar = el("div", "duel-bars");
    const ia = el("i"), ib = el("i");
    ia.style.width = pa + "%"; ib.style.width = pb + "%";
    bar.append(ia, ib);
    const info = el("div", "duel-info");
    info.append(el("span", "", total ? `${pa}% · ${d.va} голос.` : "0 голосов"), el("span", "", total ? `${pb}% · ${d.vb} голос.` : "0 голосов"));
    cardEl.append(top, bar, info);
    const win = total ? (d.va > d.vb ? ca[1] : d.vb > d.va ? cb[1] : "Ничья") : null;
    const info2 = el("div", "duel-info");
    info2.style.marginTop = "4px";
    info2.append(el("span", "", total ? `Лидирует: ${win}` : "Пока никто не голосовал — будь первым!"),
      el("span", "", total ? `всего: ${total}` : ""));
    cardEl.append(info2);
    if (d.mine) cardEl.append(el("p", "duel-mine", `Твой голос: ${byId[d.mine === "a" ? d.a : d.b][1]}`));
    return cardEl;
  }));
  const history = duels.filter(d => d.va + d.vb > 0).slice().reverse();
  $("duelHistory").replaceChildren(...(history.length ? history.map(d => {
    const total = d.va + d.vb;
    const pa = Math.round(d.va / total * 100);
    const win = d.va > d.vb ? byId[d.a][1] : d.vb > d.va ? byId[d.b][1] : "Ничья";
    const li = el("li");
    li.append(el("span", "", `${byId[d.a][1]} ${pa}% — ${100 - pa}% ${byId[d.b][1]} · голосов: ${total}`),
      el("span", "", `Победитель: ${win}`));
    return li;
  }) : [el("li", "empty", "История пока пустая. Проголосуй в первой дуэли!")]));
}

/* ---------- стена ---------- */
let sort = "new", onlyMine = false;
const openReplies = new Set();
const replyDrafts = new Map();
$("sort").onclick = e => {
  const b = e.target.closest("[data-sort]"); if (!b) return;
  sort = b.dataset.sort;
  $("sort").querySelectorAll("[data-sort]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  renderNotes();
};
$("mineChip").onclick = () => {
  onlyMine = !onlyMine;
  $("mineChip").setAttribute("aria-pressed", String(onlyMine));
  renderNotes();
};
$("what").oninput = () => {
  const len = $("what").value.length;
  $("count").textContent = len + " / 300";
  $("count").classList.toggle("near", len >= 270);
};
$("form").onsubmit = async e => {
  e.preventDefault();
  const text = $("what").value.trim(); if (!text) return;
  $("send").disabled = true;
  const ok = await act("hero_post", {p_body: text}, () => local.notes.unshift({id: Date.now(), text, at: new Date().toISOString(), likes: 0, liked: false}));
  if (ok) { $("what").value = ""; $("count").textContent = "0 / 300"; $("count").classList.remove("near"); toast("Записка на стене"); }
  $("send").disabled = false;
};
async function sendReply(note) {
  const input = document.querySelector(`[data-reply-input="${note.id}"]`);
  const text = (input?.value || replyDrafts.get(note.id) || "").trim();
  if (!text) return;
  const ok = await act("hero_note_reply", {p_note: note.id, p_body: text}, () => {
    local.replies.unshift({id: Date.now(), note: note.id, text, at: new Date().toISOString()});
  });
  if (ok) { replyDrafts.delete(note.id); openReplies.add(note.id); toast("Ответ добавлен"); }
}
function renderNotes() {
  const wrap = $("notes");
  let list = [...state.notes];
  if (onlyMine) list = list.filter(n => n.mine);
  list.sort((a, b) => sort === "top" ? (b.likes - a.likes) || (b.id - a.id) : b.id - a.id);
  if (!list.length) {
    const text = onlyMine ? "У тебя пока нет записок. Напиши первую — она появится здесь." : "Стена пока пустая. Приклей первую записку.";
    wrap.replaceChildren(el("p", "empty big", text));
    return;
  }
  wrap.replaceChildren(...list.map(n => {
    const d = el("article", "sticky"), f = el("footer"), acts = el("div", "acts");
    f.append(el("span", "", `${n.name} · ${new Date(n.at).toLocaleDateString("ru-RU", {day: "numeric", month: "short"})}`));
    acts.append(button("", `${n.liked ? "♥" : "♡"} ${n.likes}`, () => act("hero_like", {p_note: n.id}, () => {
      const m = local.notes.find(x => x.id === n.id); if (!m) return;
      m.liked = !m.liked; m.likes = m.liked ? 1 : 0;
    })));
    const replies = (state.replies || []).filter(r => r.note === n.id);
    const repBtn = button("", replies.length ? `💬 ${replies.length}` : "💬 Ответить", () => {
      if (openReplies.has(n.id)) openReplies.delete(n.id); else openReplies.add(n.id);
      renderNotes();
      if (openReplies.has(n.id)) document.querySelector(`[data-reply-input="${n.id}"]`)?.focus();
    });
    acts.append(repBtn);
    if (n.mine || state.me?.admin) {
      const x = button("", "Снять", () => {
        if (x.textContent === "Снять") { x.textContent = "Точно?"; return; }
        act("hero_delete", {p_note: n.id}, () => {
          local.notes = local.notes.filter(m => m.id !== n.id);
          local.replies = local.replies.filter(r => r.note !== n.id);
        });
      });
      acts.append(x);
    }
    f.append(acts); d.append(el("p", "", n.text), f);
    const block = el("div", "replies");
    replies.forEach(r => {
      const row = el("div", "reply");
      row.append(el("b", "", r.name + ": "), document.createTextNode(r.text));
      if (r.mine || state.me?.admin) row.append(button("", "×", () => act("hero_reply_delete", {p_reply: r.id}, () => {
        local.replies = local.replies.filter(x => x.id !== r.id);
      })));
      block.append(row);
    });
    if (openReplies.has(n.id)) {
      const formEl = el("div", "reply-form");
      const inp = el("input");
      inp.maxLength = 200; inp.placeholder = "Твой ответ (до 200 знаков)"; inp.value = replyDrafts.get(n.id) || "";
      inp.dataset.replyInput = n.id; inp.setAttribute("aria-label", "Ответ на записку");
      inp.oninput = () => replyDrafts.set(n.id, inp.value);
      inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); sendReply(n); } };
      formEl.append(inp, button("", "Ответить", () => sendReply(n)));
      block.append(formEl);
    }
    if (block.children.length) d.append(block);
    return d;
  }));
}

/* ---------- профиль, уровень, достижения ---------- */
const LEVEL_TITLES = ["Новичок", "Первокурсник", "Свой в классе", "Старожил", "Ветеран школы", "Легенда Пёксана"];
function renderMe() {
  const me = state.me || {};
  const seen = me.seen || [];
  const mineNotes = state.notes.filter(n => n.mine);
  const notesCount = me.notes_count ?? mineNotes.length;
  const likes = me.likes_received ?? 0;
  const repliesCount = me.replies_count ?? 0;
  const trivia = me.trivia;
  const dailyDays = me.daily_days ?? 0;
  const streak = me.streak ?? 0;
  const quoteBest = me.quote_best ?? 0;
  const quotePlays = me.quote_plays ?? 0;
  const duelsVoted = me.duels_voted ?? 0;
  const ratedCount = Object.keys(me.ratings || {}).length;
  const s1done = EPISODES.filter(e => e.s === 1 && seen.includes(e.s + "-" + e.n)).length === 8;
  const s2done = EPISODES.filter(e => e.s === 2 && seen.includes(e.s + "-" + e.n)).length === 8;
  const duelWin = (state.duels || []).some(d => d.mine && (d.va + d.vb) > 0 && ((d.mine === "a" && d.va >= d.vb) || (d.mine === "b" && d.vb >= d.va)));

  $("authBtn").textContent = token ? "Выйти" : "Войти";
  $("meSub").textContent = me.login ? `Ты вошёл как ${me.login}.`
    : offline ? "Пробный режим: статистика и достижения сохраняются в этом браузере."
    : "Войди, чтобы собирать достижения, копить опыт и серию дней.";

  const badgeList = [
    ["🎬", "Марафонец", "Посмотреть все 16 серий", seen.length >= EP_TOTAL],
    ["📺", "Первый класс", "Посмотреть Class 1", s1done],
    ["📺", "Второй класс", "Посмотреть Class 2", s2done],
    ["⭐", "Критик", `Оценить всех героев (${CAST.length})`, ratedCount >= CAST.length],
    ["🪞", "Познай себя", "Пройти тест «Кто ты»", !!me.quiz],
    ["🧠", "Знаток", "8 из 10 в викторине", trivia >= 8],
    ["🏆", "Оракул", "10 из 10 в викторине", trivia >= 10],
    ["✎", "Голос фанатов", "Оставить записку", notesCount >= 1],
    ["🖐", "Пять записок", "Оставить 5 записок", notesCount >= 5],
    ["💬", "Собеседник", "Ответить на записку", repliesCount >= 1],
    ["♥", "Любимец стены", "3 сердечка на своей записке", mineNotes.some(n => n.likes >= 3)],
    ["💛", "Легенда стены", "Собрать 100 лайков", likes >= 100],
    ["❝", "Цитатник", "Сыграть в «Кто сказал?»", quotePlays >= 1],
    ["⚔", "Дуэлянт", "Проголосовать в дуэли", duelsVoted >= 1],
    ["🥊", "Победитель дуэли", "Твой герой победил в дуэли", duelWin],
    ["🌙", "Ежедневный", "Пройти ежедневную викторину", dailyDays >= 1],
    ["🔥", "Огонёк", "Серия 3 дня подряд", streak >= 3],
    ["📅", "Неделя подряд", "Серия 7 дней подряд", streak >= 7],
    ["🎭", "Любимый герой", "Выбрать любимого персонажа", !!me.favorite]
  ];
  const got = badgeList.filter(b => b[3]).length;
  $("badges").replaceChildren(...badgeList.map(([icon, name, how, has]) => {
    const b = el("div", "badge panel" + (has ? " got" : ""));
    b.append(el("span", "icon", icon), el("b", "", name), el("small", "", has ? "Получено" : how));
    return b;
  }));

  /* опыт и уровень */
  const xp = seen.length * 10 + (me.quiz ? 40 : 0) + (trivia != null ? trivia * 15 : 0) + notesCount * 20
    + repliesCount * 10 + likes * 5 + dailyDays * 25 + streak * 5 + quoteBest * 5 + duelsVoted * 5 + got * 15;
  const level = 1 + Math.floor(xp / 100);
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  const prof = $("profCard");
  const lvlRow = el("div", "lvl-row");
  const lvlName = el("div", "lvl-name");
  lvlName.append(document.createTextNode(`Уровень ${level} · ${title}`), el("small", "", `Опыт: ${xp} XP. До следующего уровня: ${100 - (xp % 100)} XP.`));
  lvlRow.append(lvlName, el("div", "lvl-xp", `${xp} XP`));
  const track = el("div", "track"), fill = el("i");
  fill.style.width = (xp % 100) + "%"; track.append(fill);
  const grid = el("div", "stat-grid");
  const stat = (val, label, hot) => { const s = el("div", "stat" + (hot ? " hot" : "")); s.append(el("b", "", val), el("span", "", label)); return s; };
  grid.append(
    stat(`${seen.length} / ${EP_TOTAL}`, "серии просмотрено"),
    stat(me.quiz ? byId[me.quiz]?.[1] || "—" : "—", "тест «Кто ты»"),
    stat(trivia != null ? `${trivia} / 10` : "—", "викторина: лучший счёт"),
    stat(streak ? `🔥 ${streak}` : "0", "серия дней подряд", streak >= 3),
    stat(dailyDays, "дней с ежедневной викториной"),
    stat(notesCount, "записок на стене"),
    stat(likes, "получено лайков"),
    stat(repliesCount, "ответов другим"),
    stat(quotePlays ? `${quoteBest} / ${QUOTES.length}` : "—", "цитатник: лучший счёт"),
    stat(duelsVoted, "голосов в дуэлях"),
    stat(`${got} / ${badgeList.length}`, "достижений"),
    stat(`${ratedCount} / ${CAST.length}`, "героев оценено")
  );
  /* любимый персонаж */
  const favRow = el("div", "favrow");
  const cur = me.favorite ? byId[me.favorite] : null;
  if (cur) {
    const fc = el("div", "favcur");
    fc.append(avatar(cur, "sm"), el("b", "", cur[1]));
    favRow.append(fc);
  }
  const sel = el("select");
  sel.setAttribute("aria-label", "Любимый персонаж");
  sel.append(new Option(cur ? "Сменить любимого героя" : "Выбери любимого героя", ""));
  CAST.forEach(c => sel.append(new Option(c[1], c[0], false, c[0] === me.favorite)));
  sel.onchange = async () => {
    const val = sel.value || null;
    const ok = await act("hero_favorite", {p_hero: val}, () => local.favorite = val);
    if (ok) toast(val ? `Любимый герой: ${byId[val][1]}` : "Любимый герой сброшен");
  };
  favRow.append(el("label", "", "Любимый персонаж:"), sel);
  prof.replaceChildren(lvlRow, track, grid, favRow);
}

/* ---------- общий рендер ---------- */
function render() {
  renderSeen(); renderRatings(); renderMe(); renderDuels(); renderNotes(); renderDaily(); renderQuotes();
  if (picks.length === 0) renderTrivia();
  const entries = CAST.map(c => [c[0], state.results[c[0]] || 0]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((a, [, v]) => a + v, 0);
  if (!entries.length) $("results").replaceChildren(el("p", "empty", "Пока никто не прошёл тест. Будь первым!"));
  else bars($("results"), entries.map(([id, v]) => [byId[id][1], v, Math.round(v / total * 100) + "%"]), total);
  $("board").replaceChildren(...(state.board.length ? state.board.map(r => {
    const li = el("li"); li.append(el("span", "", r.name), el("b", "", r.score + " / 10")); return li;
  }) : [el("li", "empty", "Пока никого. Стань первым!")]));
  $("quoteBoard").replaceChildren(...((state.quote_board || []).length ? state.quote_board.map(r => {
    const li = el("li"); li.append(el("span", "", r.name), el("b", "", `${r.best} / ${QUOTES.length} · партий: ${r.plays}`)); return li;
  }) : [el("li", "empty", "Пока никто не играл. Стань первым!")]));
}

/* ---------- дождь и активная вкладка ---------- */
(() => {
  const cv = $("rain"), g = cv.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let drops = [];
  const size = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
    drops = Array.from({length: Math.round(cv.width / 12)}, () => ({x: Math.random() * cv.width, y: Math.random() * cv.height, v: 4 + Math.random() * 5})); };
  const tick = () => {
    if (scrollY < cv.height) {
      g.clearRect(0, 0, cv.width, cv.height); g.strokeStyle = "rgba(170,190,255,.22)"; g.beginPath();
      for (const d of drops) { g.moveTo(d.x, d.y); g.lineTo(d.x - 2, d.y + 14); d.y += d.v; d.x -= d.v / 7; if (d.y > cv.height) { d.y = -14; d.x = Math.random() * (cv.width + 40); } }
      g.stroke();
    }
    requestAnimationFrame(tick);
  };
  addEventListener("resize", size); size(); tick();
})();
const links = [...$("nav").querySelectorAll("a")];
const spy = () => {
  let cur = null;
  links.forEach(a => { const sec = $(a.hash.slice(1)); if (sec && sec.getBoundingClientRect().top < innerHeight * .45) cur = a; });
  links.forEach(a => a.classList.toggle("on", a === cur));
};
addEventListener("scroll", spy, {passive: true}); spy();
[$("info"), $("auth")].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

/* ---------- появление секций, кнопка наверх, «поделиться» ---------- */
(() => {
  const els = [...document.querySelectorAll("main > section.reveal")];
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(x => x.classList.add("in")); return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {rootMargin: "0px 0px -40px 0px", threshold: .06});
  els.forEach(x => io.observe(x));
  /* страховка: если наблюдатель не сработал, показываем всё через 2 секунды */
  setTimeout(() => els.forEach(x => x.classList.add("in")), 2000);
})();
const toTop = $("toTop");
const toggleTop = () => toTop.classList.toggle("show", scrollY > 600);
addEventListener("scroll", toggleTop, {passive: true}); toggleTop();
toTop.onclick = () => scrollTo({top: 0, behavior: "smooth"});
$("shareBtn").onclick = async () => {
  const data = {title: "Слабый герой — фан-клуб", text: "Заходи в фан-клуб сериала «Слабый герой»!", url: location.href};
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(location.href); toast("Ссылка скопирована"); }
  } catch (e) {
    if (e && e.name === "AbortError") return;
    try { await navigator.clipboard.writeText(location.href); toast("Ссылка скопирована"); }
    catch (_) { toast(location.href); }
  }
};

/* ---------- PWA ---------- */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}

/* запуск сайта: вызывает загрузчик app.js после подключения всех частей */
function boot() {
  render(); renderQuiz(); renderTrivia();
  refresh().then(() => { renderTrivia(); renderDaily(); renderQuotes(); });
  if (ONLINE) setInterval(() => { if (!document.hidden) refresh(); }, 30000);
}
