/* ---------- персонажи и рейтинг ---------- */
let season = 0;
const cards = new Map();
function avatar(c, cls) {
  const a = el("div", "avatar" + (cls ? " " + cls : ""), c[3]);
  a.style.setProperty("--c", c[4]); a.setAttribute("aria-hidden", "true");
  return a;
}
function openHero(id) {
  const c = byId[id];
  if (!c) return;
  const [, name, actor, , , seasons, text, tag] = c;
  const d = DETAILS[id] || {};
  const info = $("info");
  const parts = [];
  parts.push(button("close-x", "×", () => info.close()));
  const head = el("div", "detail-head");
  const titles = el("div");
  titles.append(el("div", "actor", `Играет ${actor}`), el("div", "actor", `Сезон: ${seasons.map(s => "Class " + s).join(" и ")}`), el("div", "tag", tag));
  head.append(avatar(c, "big"), titles);
  parts.push(head, el("h3", "", name), el("p", "", text));

  if (d.quote) {
    const sec = el("div", "detail-sec");
    sec.append(el("h4", "", "Цитата"), el("p", "quote-big", d.quote), el("p", "actor", d.quoteEp || ""));
    parts.push(sec);
  }
  if (d.facts?.length) {
    const sec = el("div", "detail-sec");
    const ul = el("ul", "facts");
    d.facts.forEach(f => ul.append(el("li", "", f)));
    sec.append(el("h4", "", "Факты"), ul);
    parts.push(sec);
  }
  if (d.moment) {
    const sec = el("div", "detail-sec");
    sec.append(el("h4", "", "Ключевой момент"), el("p", "", d.moment));
    parts.push(sec);
  }
  const isFav = state.me?.favorite === id;
  const favBtn = button("btn", isFav ? "★ Твой любимый герой" : "☆ Сделать любимым героем", async () => {
    const next = state.me?.favorite === id ? null : id;
    const ok = await act("hero_favorite", {p_hero: next}, () => local.favorite = next);
    if (ok) { openHero(id); toast(next ? `Любимый герой: ${name}` : "Любимый герой сброшен"); }
  });
  parts.push(favBtn, button("btn ghost", "Закрыть", () => info.close()));
  info.replaceChildren(...parts);
  if (!info.open) info.showModal();
}
CAST.forEach(c => {
  const [id, name, actor, ini, color, seasons, , tag] = c;
  const card = el("article", "card sheet");
  const a = el("div", "avatar", ini); a.style.setProperty("--c", color); a.setAttribute("aria-hidden", "true");
  const score = el("div", "score");
  const stars = el("div", "stars"); stars.setAttribute("role", "group"); stars.setAttribute("aria-label", "Моя оценка: " + name);
  for (let s = 1; s <= 5; s++) {
    const b = button("", "★", () => act("hero_rate", {p_hero: id, p_stars: s}, () => local.ratings[id] = s));
    b.setAttribute("aria-label", s + " из 5"); stars.append(b);
  }
  const fav = el("div", "favmark");
  card.append(a, el("h3", "", name), el("div", "actor", "Играет " + actor), el("div", "tag", tag), score, stars, fav, button("linkbtn", "Подробнее →", () => openHero(id)));
  cards.set(id, {c: card, score, stars, seasons, fav, search: (name + " " + actor).toLowerCase().replaceAll("ё", "е")});
  $("cards").append(card);
});
const nothing = el("p", "empty", "Никого не нашли."); $("cards").append(nothing);
function filterCast() {
  const q = $("search").value.trim().toLowerCase().replaceAll("ё", "е");
  let shown = 0;
  cards.forEach(k => { k.c.hidden = !((!season || k.seasons.includes(season)) && k.search.includes(q)); if (!k.c.hidden) shown++; });
  nothing.hidden = shown > 0;
}
$("tools").onclick = e => {
  const b = e.target.closest("[data-s]"); if (!b) return;
  season = Number(b.dataset.s);
  $("tools").querySelectorAll("[data-s]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  filterCast();
};
$("search").oninput = filterCast;
filterCast();
function renderRatings() {
  const R = state.ratings;
  const sorted = [...CAST].sort((a, b) => (R[b[0]]?.avg || 0) - (R[a[0]]?.avg || 0) || (R[b[0]]?.count || 0) - (R[a[0]]?.count || 0));
  cards.forEach((k, id) => {
    const r = R[id], mine = state.me?.ratings?.[id] || 0;
    k.score.textContent = r ? `${Number(r.avg).toFixed(1)} ★ · оценок: ${r.count}` : "Пока без оценок";
    [...k.stars.children].forEach((b, i) => { b.classList.toggle("on", i < mine); b.setAttribute("aria-pressed", String(i + 1 === mine)); });
    k.fav.textContent = state.me?.favorite === id ? "★ любимый герой" : "";
  });
  sorted.forEach((c, i) => { const node = cards.get(c[0]).c; if ($("cards").children[i] !== node) $("cards").insertBefore(node, $("cards").children[i]); });
  const top = sorted.filter(c => R[c[0]]).slice(0, 3);
  $("podium").replaceChildren(...(top.length ? top.map((c, i) => {
    const p = el("div", "place panel");
    p.append(el("div", "medal", ["🥇", "🥈", "🥉"][i]), avatar(c), el("b", "", c[1]), el("span", "", Number(R[c[0]].avg).toFixed(1) + " ★"));
    return p;
  }) : [el("p", "empty", "Оценок ещё нет. Поставь первую!")]));
}
function bars(box, rows, max) {
  box.replaceChildren(...rows.map(([name, value, label]) => {
    const r = el("div", "r"), t = el("div", "track"), i = el("i");
    i.style.width = (value / max * 100) + "%"; t.append(i);
    r.append(el("span", "", name), t, el("span", "", label));
    return r;
  }));
}

/* ---------- большой тест ---------- */
/* ответ: [текст, главный герой (+2), второй герой (+1)] */
const Q = [
  ["Одноклассника задирают. Твои действия?",[["Запоминаю всё и строю план","si","bj"],["Встаю между ними","su","ht"],["Замираю, но потом всё же вмешиваюсь","jt","bs"],["Смотрю, чем это кончится","sj","bj"]]],
  ["Идеальная пятница:",[["Тишина и задачи","si","jt"],["Смена на подработке и крепкий сон","su","si"],["Баскетбол с командой","hm","ht"],["Там, где шумно и непредсказуемо","sj","ht"]]],
  ["В новой компании ты…",[["Очень хочу понравиться","bs","jt"],["Беру всё в свои руки","hm","bj"],["Молча наблюдаю","si","bj"],["Шучу и лезу в спор","ht","sj"]]],
  ["Друг попал в беду:",[["Бегу сразу, думать буду потом","ht","su"],["Собираю всех своих","hm","ht"],["Боюсь, но всё равно иду","jt","bs"],["Приду и решу вопрос один","su","si"]]],
  ["Твоя сильная сторона:",[["Расчёт","bj","si"],["Удар","sj","su"],["Умение объединять","hm","bj"],["Преданность","ht","hm"]]],
  ["Что тебя больше всего задевает?",[["Когда меня не принимают","bs","jt"],["Когда трогают моих","su","hm"],["Когда нарушают порядок","bj","si"],["Когда становится скучно","sj","ht"]]],
  ["Завтра контрольная:",[["Всё повторено дважды","si","bj"],["Высплюсь, а там посмотрим","su","sj"],["Учу до ночи и нервничаю","jt","bs"],["Контрольная? Какая контрольная?","ht","sj"]]],
  ["Если тебя предали, ты…",[["Долго не могу отпустить","bs","si"],["Делаю выводы и держу дистанцию","bj","si"],["Выскажу всё в лицо","ht","su"],["Дам второй шанс","hm","jt"]]],
  ["Твоя роль в команде:",[["Капитан","hm","bj"],["Стратег","bj","si"],["Новичок, который растёт","jt","bs"],["Тот, кто прикрывает","su","ht"]]],
  ["Как ты относишься к дракам?",[["Крайняя мера, но готовлюсь всерьёз","si","su"],["Это весело","sj","ht"],["Стараюсь избегать","jt","bs"],["Только за своих","hm","su"]]],
  ["Чего ты хочешь на самом деле?",[["Чтобы меня оставили в покое","si","su"],["Чтобы меня приняли","bs","jt"],["Чтобы всё было под контролем","bj","bs"],["Яркой жизни","sj","hm"]]],
  ["Твой девиз:",[["Подготовка решает","si","bj"],["Прорвёмся","su","hm"],["Своих не бросаем","hm","ht"],["Я смогу","jt","bs"]]]
];
let answers = [];
function progress(done, total) {
  const t = el("div", "track"), i = el("i"); i.style.width = (done / total * 100) + "%"; t.append(i); return t;
}
function answerList(items, onPick) {
  const list = el("div", "answers");
  items.forEach((text, i) => list.append(button("", text, () => onPick(i))));
  return list;
}
function result() {
  const sum = Object.fromEntries(CAST_IDS.map(id => [id, 0]));
  answers.forEach((a, q) => { const [, main, second] = Q[q][1][a]; sum[main] += 2; sum[second] += 1; });
  return Object.entries(sum).sort((a, b) => b[1] - a[1]);
}
function renderQuiz() {
  const box = $("quizBox"), step = answers.length;
  if (step < Q.length) {
    const parts = [progress(step, Q.length), el("div", "step", `Вопрос ${step + 1} из ${Q.length}`), el("h3", "", Q[step][0]),
      answerList(Q[step][1].map(a => a[0]), i => {
        answers.push(i); renderQuiz(); box.querySelector("button")?.focus({preventScroll: true});
        if (answers.length === Q.length) {
          const best = result()[0][0];
          if (offline || token) act("hero_save", {p_quiz: best}, () => local.quiz = best);
        }
      })];
    if (step) parts.push(button("linkbtn", "← Назад", () => { answers.pop(); renderQuiz(); }));
    box.replaceChildren(...parts);
    return;
  }
  const res = result(), best = byId[res[0][0]];
  const head = el("div", "result-head");
  head.append(avatar(best, "big"), el("h3", "quiz-big", best[1]));
  const mix = el("div", "rank mix");
  bars(mix, res.slice(0, 4).map(([id, v]) => [byId[id][1], v, Math.round(v / (Q.length * 3) * 100) + "%"]), res[0][1]);
  const share = `В тесте «Слабый герой» я — ${best[1]}!`;
  const copy = button("btn", "Скопировать результат", async () => {
    try { await navigator.clipboard.writeText(share); toast("Результат скопирован"); } catch (e) { toast(share); }
  });
  const btns = el("div", "btns"); btns.append(copy, button("btn ghost", "Заново", () => { answers = []; renderQuiz(); }));
  const parts = [el("div", "step", "Твой результат"), head, el("p", "", best[6]), mix, btns];
  if (!offline && !token) parts.push(button("linkbtn", "Войти и сохранить результат →", async () => needLogin()));
  box.replaceChildren(...parts);
}

/* ---------- знаток и ежедневная викторина ---------- */
const T = [
  ["Кто играет Ён Ши Ына?",["Чхве Хён Ук","Пак Чи Хун","Рё Ун","Хон Гён"]],
  ["Сколько серий в первом сезоне?",["8","10","12","16"]],
  ["Где вышел второй сезон?",["Wavve","Disney+","Netflix","tvN"]],
  ["Как зовут школу из второго сезона?",["Пёксан","Ынджан","Ганхак","Юсон"]],
  ["Какое прозвище у Пак Ху Мина?",["Чемпион","Тень","Профессор","Баку"]],
  ["Кто приёмный сын депутата?",["О Бом Сок","Ан Су Хо","Го Хён Тхак","Со Джун Тэ"]],
  ["Кто возглавляет Союз?",["Кым Сон Дже","Го Хён Тхак","На Бэк Джин","Со Джун Тэ"]],
  ["Каким спортом увлечён Баку?",["Футбол","Баскетбол","Бокс","Бейсбол"]],
  ["В каком году вышел первый сезон?",["2020","2021","2023","2022"]],
  ["Кто играет Ан Су Хо?",["Чхве Хён Ук","Ли Джун Ён","Пэ На Ра","Ли Мин Джэ"]]
];
const TRIVIA_KEY = [1, 0, 2, 1, 3, 0, 2, 1, 3, 0];
let picks = [], score = null;
function renderTrivia() {
  const box = $("triviaBox");
  if (!offline && !token) return box.replaceChildren(el("h3", "", "Проверь, насколько ты фанат"), button("btn", "Войти и начать", async () => needLogin()));
  const saved = state.me?.trivia;
  if (score !== null || saved != null) {
    const parts = [el("div", "step", "Готово"), el("h3", "", `${score ?? saved} из 10`),
      el("p", "", saved != null ? (offline ? `Твой результат: ${saved} из 10.` : `В зачёте твоя первая попытка: ${saved} из 10.`) : "")];
    parts.push(button("btn", "Сыграть ещё раз", () => { score = null; picks = []; renderPlay(); }));
    return box.replaceChildren(...parts);
  }
  renderPlay();
}
function renderPlay() {
  const box = $("triviaBox"), step = picks.length;
  if (step === T.length) {
    box.replaceChildren(el("h3", "", "Проверяем ответы…"));
    if (offline) {
      const sc = picks.reduce((a, p, i) => a + (p === TRIVIA_KEY[i] ? 1 : 0), 0);
      if (local.trivia == null) local.trivia = sc;
      store("hero-local", local); score = sc; picks = [];
      refresh(); renderTrivia(); return;
    }
    rpc("hero_quiz_check", {p_token: token, p_answers: picks}).then(async r => {
      if (r.error) { toast(r.error); picks = []; return refresh().then(renderTrivia); }
      score = r.score; picks = []; await refresh(); renderTrivia();
    }).catch(() => box.replaceChildren(el("h3", "", "Нет связи"), button("btn", "Отправить ещё раз", renderPlay)));
    return;
  }
  box.replaceChildren(progress(step, T.length), el("div", "step", `Вопрос ${step + 1} из ${T.length}`), el("h3", "", T[step][0]),
    answerList(T[step][1], i => { picks.push(i); renderPlay(); }));
}
/* ежедневная викторина: 3 вопроса из 10, вопросы задаёт день */
let dailyQ = {day: dayStr(), qs: dailyQs(dayStr())};
let dailyPicks = [], dailyScore = null, dailyBusy = false;
if (ONLINE) rpc("hero_daily_quiz").then(r => {
  if (r && r.qs) { dailyQ = {day: r.day, qs: r.qs}; renderDaily(); }
}).catch(() => {});
function dailyDone() {
  const me = state.me;
  if (!me) return false;
  if (offline) return local.daily[dailyQ.day] != null;
  return me.daily_today != null;
}
function renderDaily() {
  const box = $("dailyBox");
  if (!box) return;
  const me = state.me || {};
  const streak = me.streak || 0;
  const head = el("div", "step", `Сегодня, ${new Date().toLocaleDateString("ru-RU", {day: "numeric", month: "long"})}`);
  head.style.cssText = "font:700 22px var(--hand);color:var(--pen);margin:0 0 4px";
  if (!offline && !token) {
    box.replaceChildren(head, el("h3", "", "Три вопроса в день"), el("p", "", "Войди, чтобы проходить ежедневную викторину и копить серию дней подряд."),
      button("btn", "Войти", async () => needLogin()));
    return;
  }
  if (dailyDone()) {
    const sc = offline ? local.daily[dailyQ.day] : me.daily_today;
    const parts = [head, el("h3", "", `Сегодня: ${dailyScore ?? sc} из 3`),
      el("p", "", `🔥 Серия дней подряд: ${streak}. Всего дней с викториной: ${me.daily_days || 0}. Завтра будет новый набор вопросов.`)];
    box.replaceChildren(...parts);
    return;
  }
  if (dailyBusy) { box.replaceChildren(head, el("h3", "", "Проверяем ответы…")); return; }
  if (dailyPicks.length < 3) {
    const qi = dailyQ.qs[dailyPicks.length];
    const q = T[qi];
    box.replaceChildren(head, progress(dailyPicks.length, 3), el("div", "step", `Вопрос ${dailyPicks.length + 1} из 3`), el("h3", "", q[0]),
      answerList(q[1], i => { dailyPicks.push(i); renderDaily(); }));
    return;
  }
  /* все три ответа собраны — отправляем */
  dailyBusy = true;
  box.replaceChildren(head, el("h3", "", "Проверяем ответы…"));
  if (offline) {
    const sc = dailyPicks.reduce((a, p, i) => a + (p === TRIVIA_KEY[dailyQ.qs[i]] ? 1 : 0), 0);
    local.daily[dailyQ.day] = sc; store("hero-local", local);
    dailyScore = sc; dailyPicks = []; dailyBusy = false;
    refresh().then(renderDaily);
    return;
  }
  rpc("hero_daily_check", {p_token: token, p_answers: dailyPicks}).then(async r => {
    dailyBusy = false; dailyPicks = [];
    if (r.error) { toast(r.error); await refresh(); renderDaily(); return; }
    dailyScore = r.score; await refresh(); renderDaily(); toast(`Ежедневная викторина: ${r.score} из 3`);
  }).catch(() => { dailyBusy = false; dailyPicks = []; toast("Нет связи. Попробуй ещё раз."); renderDaily(); });
}

/* ---------- цитатник ---------- */
let qGame = null;
function qotdIndex() { return mod10(daysFrom(dayStr())) % QUOTES.length; }
function renderQotd() {
  const q = QUOTES[qotdIndex()], who = byId[q.who];
  $("qotdHero").replaceChildren(document.createTextNode(q.q + " "), el("small", "", `${who[1]} · ${q.ep}`));
  const card = $("qotdCard");
  card.replaceChildren(el("span", "qotd-label", "Цитата дня"), el("p", "qtext", q.q), el("p", "qwho", who[1]), el("p", "qep", q.ep));
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function startQuoteGame() {
  qGame = {idx: 0, score: 0, done: false, saved: false, rounds: QUOTES.map((item, i) => {
    const others = shuffle(CAST_IDS.filter(id => id !== item.who)).slice(0, 3);
    return {...item, options: shuffle([item.who, ...others]), picked: null, right: false};
  })};
  renderQuotes();
}
function saveQuoteScore() {
  if (!qGame || qGame.saved) return;
  qGame.saved = true;
  const sc = qGame.score;
  if (offline) {
    local.quotePlays = (local.quotePlays || 0) + 1;
    local.quoteBest = Math.max(local.quoteBest || 0, sc);
    store("hero-local", local); refresh();
  } else if (token) {
    act("hero_quote_save", {p_score: sc}, () => {});
  }
  if (qGame.score >= QUOTES.length) toast("Идеально! Все цитаты угаданы!");
}
function renderQuotes() {
  const box = $("quoteBox");
  if (!box) return;
  if (!qGame) {
    const me = state.me || {};
    const best = me.quote_best || 0, plays = me.quote_plays || 0;
    const parts = [el("div", "step", "Кто сказал?"), el("h3", "", "Угадай героя по цитате"),
      el("p", "", `${QUOTES.length} цитат, 4 варианта ответа. За каждую верную — одно очко.`)];
    if (plays > 0) parts.push(el("p", "", `Твой лучший счёт: ${best} из ${QUOTES.length}. Партий: ${plays}.`));
    parts.push(button("btn", "Начать", startQuoteGame));
    box.replaceChildren(...parts);
    return;
  }
  if (qGame.done) {
    const parts = [el("div", "step", "Результат"), el("h3", "quiz-big", `${qGame.score} / ${QUOTES.length}`),
      el("p", "", qGame.score === QUOTES.length ? "Ты знаток цитат! Все до одной." : qGame.score >= 5 ? "Хороший результат! Пересмотри любимые серии." : "Есть куда расти. Пересмотри серии и попробуй снова.")];
    const btns = el("div", "btns");
    btns.append(button("btn", "Играть ещё", startQuoteGame));
    parts.push(btns);
    if (!offline && !token) parts.push(button("linkbtn", "Войти и сохранить счёт →", async () => needLogin()));
    box.replaceChildren(...parts);
    return;
  }
  const round = qGame.rounds[qGame.idx];
  const parts = [progress(qGame.idx, qGame.rounds.length), el("div", "step", `Цитата ${qGame.idx + 1} из ${qGame.rounds.length} · очки: ${qGame.score}`),
    el("h3", "", round.q)];
  const list = el("div", "answers");
  round.options.forEach(id => {
    const b = button("", byId[id][1], () => {
      if (round.picked) return;
      round.picked = id; round.right = id === round.who;
      if (round.right) qGame.score++;
      if (qGame.idx === qGame.rounds.length - 1) { qGame.done = true; saveQuoteScore(); }
      renderQuotes();
    });
    if (round.picked) {
      b.disabled = true;
      if (id === round.who) b.classList.add("ok");
      else if (id === round.picked) b.classList.add("bad");
    }
    list.append(b);
  });
  parts.push(list);
  if (round.picked) {
    parts.push(el("p", "", round.right ? `Верно! Это ${byId[round.who][1]}.` : `Не угадал. Это сказал ${byId[round.who][1]} · ${round.ep}.`));
    if (!qGame.done) parts.push(button("btn", "Дальше →", () => { qGame.idx++; renderQuotes(); }));
    else parts.push(button("btn", "К результату →", renderQuotes));
  }
  box.replaceChildren(...parts);
}
renderQotd();

