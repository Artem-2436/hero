<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
<meta name="claude:viewport-fit-sides" content="cover">
<title>Слабый герой: фан-клуб</title>
<meta name="claude:search" content="Фан-сайт корейского сериала «Слабый герой» (Weak Hero Class 1 и 2). Персонажи с поиском, трекер просмотренных серий, тест «Кто ты из сериала», рейтинг любимых героев и стена записок. Тёмный стиль со скруглёнными тетрадными карточками.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;600;700&family=Caveat:wght@600;700&display=swap">
<style>
/* Layout: ночной класс. Скруглённые панели и тетрадные листы; на телефоне нижняя панель вкладок. */
:root{
  --night:#0c1020; --night2:#161c38; --line:#2c355e; --chalk:#eef0f8; --dim:#a3acca;
  --paper:#f8f5ec; --ink:#171b2b; --grid:rgba(52,88,160,.13); --faded:#575d73;
  --red:#ff5263; --pen:#bd1630; --mark:#ffe14a; --r:24px;
  --display:"Oswald","Arial Narrow",sans-serif; --body:"Inter",system-ui,sans-serif; --hand:"Caveat",cursive;
  color-scheme:dark;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{scroll-behavior:smooth}
body{margin:0;background:var(--night);color:var(--chalk);font:16px/1.6 var(--body);overflow-x:clip}
.wrap{max-width:1040px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1,h2,h3{font-family:var(--display);text-transform:uppercase;margin:0;line-height:1.08;text-wrap:balance}
button,input,textarea{font:inherit}
button{cursor:pointer}
button:disabled{opacity:.5;cursor:default}
:focus-visible{outline:3px solid var(--mark);outline-offset:3px}

.hero{margin-top:calc(-1 * env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px);
  background:radial-gradient(80% 70% at 85% 0%,#3d2f72 0,transparent 65%),radial-gradient(70% 70% at 0% 100%,#5a1a37 0,transparent 70%)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:40px;align-items:center;padding-block:64px}
.kicker{display:inline-block;padding:4px 16px;border-radius:99px;background:rgba(255,225,74,.14);color:var(--mark);font:700 22px var(--hand)}
h1{font-size:clamp(56px,9.5vw,108px);line-height:.98;margin:18px 0}
h1 span{display:block;color:var(--red)}
.lead{max-width:46ch;color:var(--dim);margin:0 0 26px;font-size:17px}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 24px;border-radius:99px;border:2px solid var(--red);background:var(--red);color:#21060b;font-weight:700;text-decoration:none;transition:transform .15s,box-shadow .15s}
.btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 10px 24px rgba(255,82,99,.35)}
.btn.ghost{background:rgba(255,255,255,.06);border-color:var(--line);color:var(--chalk)}

.sheet{background-color:var(--paper);color:var(--ink);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:24px 24px;border-radius:var(--r);box-shadow:0 18px 40px rgba(0,0,0,.4)}
.note-hero{padding:28px 30px;transform:rotate(2deg);font:600 26px/1.55 var(--hand)}
.note-hero b{display:block;color:var(--pen);font-size:32px}
.hl{background:linear-gradient(transparent 55%,var(--mark) 55% 85%,transparent 85%)}

.topnav{position:sticky;top:env(safe-area-inset-top,0px);z-index:8;padding-block:10px}
.topnav .wrap{display:flex;justify-content:center}
.pillbar{display:flex;gap:4px;padding:6px;border-radius:99px;background:rgba(22,28,56,.92);border:1px solid var(--line);backdrop-filter:blur(12px)}
.pillbar a{display:flex;align-items:center;gap:8px;padding:8px 18px;border-radius:99px;color:var(--chalk);text-decoration:none;font-weight:600;font-size:14px}
.pillbar a i{display:none;font-style:normal}
.pillbar a.on{background:var(--mark);color:var(--ink)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--night);z-index:10}

section{padding-top:64px;scroll-margin-top:56px}
h2{font-size:clamp(32px,6vw,50px);margin-bottom:8px}
.sub{color:var(--dim);margin:0 0 24px;max-width:60ch}
.panel{background:var(--night2);border:1px solid var(--line);border-radius:var(--r);padding:22px;min-width:0}

.seasons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.season h3{font-size:28px}
.meta{color:var(--mark);font-weight:600;font-size:14px;margin:4px 0 10px}
.season p{color:var(--dim);margin:0 0 16px}
.eps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.eps button{min-height:44px;border-radius:14px;border:1px solid var(--line);background:none;color:var(--chalk);font-weight:600}
.eps button[aria-pressed="true"]{background:var(--red);border-color:var(--red);color:#21060b}
.progress{margin-top:18px}
.track{height:10px;border-radius:99px;background:rgba(127,137,180,.28);overflow:hidden}
.track i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--red),var(--mark));transition:width .35s}
.progress p{margin:8px 0 0;color:var(--dim);font-size:14px}

.tools{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px}
.chip{min-height:42px;padding:6px 18px;border-radius:99px;border:1px solid var(--line);background:var(--night2);color:var(--chalk);font-weight:600;font-size:14px}
.chip[aria-pressed="true"]{background:var(--mark);border-color:var(--mark);color:var(--ink)}
input,textarea{background:var(--night2);color:var(--chalk);border:1px solid var(--line);border-radius:18px;padding:12px 18px;width:100%;min-width:0;font-size:16px}
.tools input{flex:1 1 200px;width:auto;border-radius:99px;padding-block:8px}

.cast{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}
.card{padding:20px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;transition:transform .2s}
.card:hover{transform:translateY(-6px)}
.avatar{width:68px;height:68px;border-radius:22px;display:grid;place-items:center;font:700 25px var(--display);color:#fff;background:var(--c);margin-bottom:8px}
.card h3{font-size:24px}
.actor{font-size:13px;color:var(--faded)}
.tag{font:700 22px/1.2 var(--hand);color:var(--pen)}
.card .row{display:flex;gap:8px;margin-top:auto;padding-top:10px;width:100%}
.card button{min-height:42px;border-radius:99px;border:2px solid var(--ink);background:transparent;color:var(--ink);font-weight:600;font-size:14px;padding:4px 14px}
.card .like{flex:1}
.card .like[aria-pressed="true"]{background:var(--pen);border-color:var(--pen);color:#fff}

dialog{border:0;padding:28px;width:min(440px,calc(100% - 32px));max-height:85vh;color:var(--ink)}
dialog::backdrop{background:rgba(5,7,16,.75);backdrop-filter:blur(4px)}
dialog .btn{margin-top:14px}

.quiz{padding:clamp(20px,5vw,44px)}
.quiz .step{font:700 24px var(--hand);color:var(--pen);margin-top:18px}
.quiz h3{font-size:clamp(22px,4.5vw,32px);margin:6px 0 20px}
.answers{display:grid;gap:10px;max-width:580px}
.answers button{text-align:left;min-height:52px;padding:12px 20px;border:2px solid var(--ink);border-radius:18px;background:#fff;color:var(--ink);font-weight:600;font-size:15px}
.answers button:hover{background:var(--mark)}
.quiz .btns{margin-top:18px}
.quiz .btn.ghost{color:var(--ink);border-color:var(--ink)}
.linkbtn{background:none;border:0;padding:12px 0 0;color:var(--pen);font-weight:600}

.rank{display:grid;gap:12px}
.rank div.r{display:grid;grid-template-columns:120px minmax(0,1fr) 28px;gap:12px;align-items:center;font-weight:600;font-size:14px}
.rank span:last-child{text-align:right;font-variant-numeric:tabular-nums}

form{display:grid;gap:12px;margin-bottom:22px}
textarea{min-height:92px;resize:vertical}
.formrow{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.count{color:var(--dim);font-size:13px}
.wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
.sticky{background:var(--mark);color:var(--ink);padding:20px;border-radius:var(--r);overflow-wrap:anywhere;min-width:0}
.sticky:nth-child(3n+2){background:#ffb8c0}
.sticky:nth-child(3n){background:#bde5ff}
.sticky p{margin:0 0 12px;font:600 23px/1.25 var(--hand);white-space:pre-wrap}
.sticky footer{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px}
.sticky footer button{border:1px solid var(--ink);border-radius:99px;background:none;color:var(--ink);padding:5px 12px;font-size:12px}
.empty{color:var(--dim);grid-column:1/-1}
.status{color:var(--dim);font-size:14px;margin:12px 0 0;min-height:1.4em}
.end{margin-top:72px;padding-block:24px 40px;border-top:1px solid var(--line);color:var(--dim);font-size:13px}

@media(max-width:720px){
  .hero .wrap{grid-template-columns:minmax(0,1fr);padding-block:32px 40px;gap:28px}
  .note-hero{transform:none;font-size:23px;padding:22px}
  .btns .btn{flex:1 1 140px}
  .seasons,.cast,.wall{grid-template-columns:minmax(0,1fr)}
  section{padding-top:44px;scroll-margin-top:8px}
  .topnav{position:fixed;top:auto;bottom:0;left:0;right:0;padding:0 0 calc(8px + env(safe-area-inset-bottom,0px))}
  .pillbar{width:100%;justify-content:space-between;border-radius:var(--r)}
  .pillbar a{flex:1;flex-direction:column;gap:0;padding:6px 0;font-size:11px;min-width:0}
  .pillbar a i{display:block;font-size:19px;line-height:1.3}
  .end{padding-bottom:110px}
  .rank div.r{grid-template-columns:96px minmax(0,1fr) 24px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
</style>

<header class="hero">
  <div class="wrap">
    <div>
      <span class="kicker">фан-клуб сериала</span>
      <h1>Слабый <span>герой</span></h1>
      <p class="lead">Отличник, которого считали лёгкой целью. Друзья, ради которых стоит встать с места. Здесь собираются те, кто досмотрел до конца и всё ещё не отошёл.</p>
      <div class="btns">
        <a class="btn" href="#quiz">Пройти тест</a>
        <a class="btn ghost" href="#cast">Персонажи</a>
      </div>
    </div>
    <div class="note-hero sheet">
      <b>Конспект фаната</b>
      Сила — это <span class="hl">не только кулаки</span>.<br>
      Сначала думай, потом бей.<br>
      Своих <span class="hl">не бросают</span>.<br>
      Молчать тоже выбор.
    </div>
  </div>
</header>

<nav class="topnav" aria-label="Разделы"><div class="wrap"><div class="pillbar" id="nav">
  <a href="#seasons"><i aria-hidden="true">▶</i>Серии</a>
  <a href="#cast"><i aria-hidden="true">☻</i>Герои</a>
  <a href="#quiz"><i aria-hidden="true">?</i>Тест</a>
  <a href="#rating"><i aria-hidden="true">★</i>Рейтинг</a>
  <a href="#wall"><i aria-hidden="true">✎</i>Стена</a>
</div></div></nav>

<main class="wrap">
  <section id="seasons">
    <h2>Сезоны и серии</h2>
    <p class="sub">Отмечай просмотренные серии. Отметки сохраняются в этом браузере.</p>
    <div class="seasons">
      <article class="season panel"><h3>Class 1</h3><p class="meta">8 серий · 2022 · Wavve</p>
        <p>Ён Ши Ын живёт учёбой и ни с кем не сближается. Столкновение с задирами неожиданно приносит ему двух друзей.</p>
        <div class="eps" data-season="1"></div></article>
      <article class="season panel"><h3>Class 2</h3><p class="meta">8 серий · 2025 · Netflix</p>
        <p>Новая школа Ынджан, новые правила и Союз школьных банд. Ши Ын снова не один.</p>
        <div class="eps" data-season="2"></div></article>
    </div>
    <div class="progress"><div class="track"><i id="seenBar" style="width:0"></i></div><p id="seenText"></p></div>
  </section>

  <section id="cast">
    <h2>Персонажи</h2>
    <p class="sub">Нажми «Выбрать», чтобы отдать голос любимому герою. Выбор можно поменять.</p>
    <div class="tools" id="tools">
      <button type="button" class="chip" data-s="0" aria-pressed="true">Все</button>
      <button type="button" class="chip" data-s="1" aria-pressed="false">1 сезон</button>
      <button type="button" class="chip" data-s="2" aria-pressed="false">2 сезон</button>
      <input id="search" type="search" placeholder="Найти героя или актёра" aria-label="Поиск">
    </div>
    <div class="cast" id="cards"></div>
  </section>

  <section id="quiz">
    <h2>Кто ты из сериала</h2>
    <p class="sub">Пять вопросов. Отвечай честно.</p>
    <div class="quiz sheet" id="quizBox" aria-live="polite"></div>
  </section>

  <section id="rating">
    <h2>Рейтинг героев</h2>
    <p class="sub" id="rankSub">Загружаем голоса…</p>
    <div class="panel rank" id="rank"></div>
  </section>

  <section id="wall">
    <h2>Стена записок</h2>
    <p class="sub" id="wallSub">Загружаем записки…</p>
    <form id="form">
      <input id="who" maxlength="30" placeholder="Имя" aria-label="Имя" required>
      <textarea id="what" maxlength="300" placeholder="Любимый момент, теория, крик души…" aria-label="Записка" required></textarea>
      <div class="formrow"><span class="count" id="count">0 / 300</span><button class="btn" id="send" type="submit">Приклеить</button></div>
    </form>
    <p class="status" id="status" role="status"></p>
    <div class="wall" id="notes"></div>
  </section>
</main>

<div class="wrap"><div class="end">Неофициальный фан-сайт, не связанный с правообладателями.</div></div>

<dialog class="sheet" id="dlg"></dialog>

<script>
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

/* id, name, actor, initials, color, seasons, text, tag */
const CAST = [
  ["si","Ён Ши Ын","Пак Чи Хун","ШЫ","#3b4f9e",[1,2],"Отличник-одиночка. Слаб физически, зато берёт расчётом, знаниями и подручными вещами.","мозг вместо мышц"],
  ["su","Ан Су Хо","Чхве Хён Ук","СХ","#c4182c",[1],"Лучший боец класса. По ночам подрабатывает, на уроках отсыпается.","свой в доску"],
  ["bs","О Бом Сок","Хон Гён","БС","#5d6b3a",[1],"Приёмный сын депутата. Сам пережил травлю и мучительно ищет, где его примут.","самый сложный"],
  ["hm","Пак Ху Мин","Рё Ун","ХМ","#b0500f",[2],"Баку. Баскетболист и лидер, который не бросает своих.","капитан"],
  ["jt","Со Джун Тэ","Чхве Мин Ён","ДТ","#1f7a74",[2],"Тихий одноклассник, которому приходится искать в себе смелость.","растёт на глазах"],
  ["ht","Го Хён Тхак","Ли Мин Джэ","ХТ","#7a3f8f",[2],"Друг Баку. Вспыльчивый и верный.","всегда рядом"],
  ["bj","На Пэк Чин","Пэ На Ра","ПЧ","#3c4052",[2],"Глава Союза. Спокойный, расчётливый и опасный.","противник"],
  ["sj","Кым Сон Дже","Ли Джун Ён","СД","#8a1f4d",[2],"Боец Союза, который дерётся ради удовольствия.","хаос"]
];
const byId = Object.fromEntries(CAST.map(c => [c[0], c]));

let db = null, uid = "me", isOwner = false, canWrite = false, ready = false;
let votes = {}, notes = [];
const say = t => { $("status").textContent = t; };

/* episodes */
let seen = load("wh-seen", []);
function renderSeen(){
  document.querySelectorAll(".eps button").forEach(b => b.setAttribute("aria-pressed", String(seen.includes(b.dataset.k))));
  $("seenBar").style.width = (seen.length / 16 * 100) + "%";
  $("seenText").textContent = seen.length === 16 ? "Все 16 серий просмотрены. Ты настоящий фанат!" : `Просмотрено ${seen.length} из 16 серий`;
}
document.querySelectorAll(".eps").forEach(box => {
  for (let i = 1; i <= 8; i++) {
    const b = el("button","",String(i)); b.type = "button"; b.dataset.k = box.dataset.season + "-" + i;
    b.setAttribute("aria-label", `Сезон ${box.dataset.season}, серия ${i}`);
    b.onclick = () => { seen = seen.includes(b.dataset.k) ? seen.filter(k => k !== b.dataset.k) : [...seen, b.dataset.k]; store("wh-seen", seen); renderSeen(); };
    box.append(b);
  }
});
renderSeen();

/* cast */
let season = 0;
const cards = new Map();
function openHero(id){
  const [,name,actor,,,seasons,text,tag] = byId[id];
  const close = el("button","btn","Закрыть"); close.type = "button"; close.onclick = () => $("dlg").close();
  $("dlg").replaceChildren(el("h3","",name), el("div","actor",`Играет ${actor} · сезон ${seasons.join(" и ")}`), el("p","",text), el("div","tag",tag), close);
  $("dlg").showModal();
}
$("dlg").addEventListener("click", e => { if (e.target === $("dlg")) $("dlg").close(); });
CAST.forEach(([id,name,actor,ini,color,seasons,,tag]) => {
  const c = el("article","card sheet");
  const a = el("div","avatar",ini); a.style.setProperty("--c",color); a.setAttribute("aria-hidden","true");
  const row = el("div","row");
  const like = el("button","like"); like.type = "button"; like.onclick = () => vote(id);
  const more = el("button","","Подробнее"); more.type = "button"; more.onclick = () => openHero(id);
  row.append(like, more);
  c.append(a, el("h3","",name), el("div","actor","Играет "+actor), el("div","tag",tag), row);
  cards.set(id, {c, like, seasons, search: (name+" "+actor).toLowerCase().replaceAll("ё","е")});
  $("cards").append(c);
});
const nothing = el("p","empty","Никого не нашли. Попробуй другое имя."); $("cards").append(nothing);
function filterCast(){
  const q = $("search").value.trim().toLowerCase().replaceAll("ё","е");
  let shown = 0;
  cards.forEach(k => { k.c.hidden = !((!season || k.seasons.includes(season)) && k.search.includes(q)); if (!k.c.hidden) shown++; });
  nothing.hidden = shown > 0;
}
$("tools").addEventListener("click", e => {
  const b = e.target.closest("[data-s]"); if (!b) return;
  season = Number(b.dataset.s);
  $("tools").querySelectorAll("[data-s]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  filterCast();
});
$("search").addEventListener("input", filterCast);
filterCast();

/* votes */
function renderVotes(){
  cards.forEach((k,id) => {
    const on = votes[uid] === id;
    k.like.textContent = on ? "♥ Мой герой" : "♡ Выбрать";
    k.like.setAttribute("aria-pressed", String(on));
    k.like.disabled = !ready || !canWrite;
  });
  const n = {}; Object.values(votes).forEach(v => { if (byId[v]) n[v] = (n[v] || 0) + 1; });
  const max = Math.max(1, ...Object.values(n));
  $("rank").replaceChildren(...[...CAST].sort((a,b) => (n[b[0]]||0) - (n[a[0]]||0)).map(c => {
    const r = el("div","r"), t = el("div","track"), i = el("i");
    i.style.width = ((n[c[0]]||0) / max * 100) + "%"; t.append(i);
    r.append(el("span","",c[1]), t, el("span","",String(n[c[0]]||0)));
    return r;
  }));
}
async function vote(id){
  const prev = votes[uid]; votes[uid] = id; renderVotes();
  if (!db) { store("wh-vote", id); return; }
  try { await db.doc("votes/" + uid).set({hero:id}); }
  catch (e) { if (prev) votes[uid] = prev; else delete votes[uid]; renderVotes(); $("rankSub").textContent = "Голос не сохранился. Попробуй позже."; }
}

/* wall */
function renderNotes(){
  if (!notes.length) { $("notes").replaceChildren(el("p","empty","Стена пока пустая. Приклей первую записку.")); return; }
  $("notes").replaceChildren(...[...notes].sort((a,b) => b.at - a.at).map(n => {
    const d = el("article","sticky"), f = el("footer");
    const when = Number.isFinite(n.at) ? new Date(n.at).toLocaleDateString("ru-RU",{day:"numeric",month:"short"}) : "";
    f.append(el("span","",`${n.name} · ${when}`));
    if (canWrite && (!db || n.uid === uid || isOwner)) {
      const x = el("button","","Снять"); x.type = "button";
      x.onclick = async () => {
        if (x.textContent === "Снять") { x.textContent = "Точно снять?"; return; }
        if (!db) { notes = notes.filter(m => m !== n); store("wh-notes", notes); renderNotes(); return; }
        try { await db.doc("notes/" + n.id).delete(); } catch (e) { say("Не получилось снять записку."); }
      };
      f.append(x);
    }
    d.append(el("p","",n.text), f);
    return d;
  }));
}
$("what").addEventListener("input", () => { $("count").textContent = $("what").value.length + " / 300"; });
$("who").value = load("wh-name", "");
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("who").value.trim(), text = $("what").value.trim();
  if (!ready || !canWrite) return;
  if (!name || !text) { say("Напиши имя и записку."); return; }
  store("wh-name", name);
  const note = {name, text, uid, at: Date.now()};
  $("send").disabled = true;
  try {
    if (db) await db.collection("notes").add(note);
    else { notes.push(note); store("wh-notes", notes); renderNotes(); }
    $("what").value = ""; $("count").textContent = "0 / 300"; say("Записка приклеена.");
  } catch (err) { say("Не получилось приклеить. Текст остался в поле, попробуй ещё раз."); }
  $("send").disabled = false;
});

function localMode(){
  db = null; uid = "me"; canWrite = true; ready = true;
  const v = load("wh-vote", null); votes = v ? {me:v} : {};
  notes = load("wh-notes", load("wh-comments-v1", []));
  $("wallSub").textContent = "Сейчас записки видны только тебе, в этом браузере.";
  $("rankSub").textContent = "Твой голос на этом устройстве.";
  $("send").disabled = false; renderVotes(); renderNotes();
}
$("send").disabled = true;
renderVotes();
(async () => {
  try {
    const [shared, user] = await Promise.all([window.claude?.use("db"), window.claude?.use("user")]);
    const id = user ? await user.id() : null;
    if (!shared || !id) { localMode(); return; }
    db = shared; uid = id;
    isOwner = await user.isOwner();
    if ((await user.can("data.write")) === false) { localMode(); return; }
    canWrite = true;
  } catch (e) { localMode(); return; }
  ready = true;
  $("send").disabled = !canWrite;
  $("wallSub").textContent = canWrite ? "Общая стена: записки видят все, у кого есть доступ к сайту." : "Общая стена. С твоим уровнем доступа записки можно только читать.";
  $("rankSub").textContent = "Общий рейтинг по голосам фанатов.";
  renderVotes();
  db.collection("votes").onSnapshot(s => {
    votes = {}; s.docs.forEach(d => { votes[d.id] = d.data().hero; }); renderVotes();
  }, () => { $("rankSub").textContent = "Рейтинг сейчас недоступен."; });
  db.collection("notes").orderBy("at","desc").limit(100).onSnapshot(s => {
    notes = s.docs.map(d => ({...d.data(), id: d.id})); renderNotes();
  }, () => say("Записки сейчас не загружаются."));
})();

/* quiz */
const HEROES = {
  si:"Ты сначала думаешь, потом действуешь. Молчишь, но всё замечаешь, и недооценивать тебя опасно.",
  su:"Ты прямой, лёгкий на подъём и встаёшь за друга раньше, чем он попросит.",
  hm:"Вокруг тебя собираются люди. Ты ведёшь за собой и отвечаешь за команду.",
  jt:"Тебе бывает страшно, но ты всё равно делаешь шаг. Это и есть смелость."
};
const Q = [
  ["На перемене задирают одноклассника. Что делаешь?",[["Запоминаю всё и придумываю план","si"],["Сразу встаю между ними","su"],["Зову своих, вместе разберёмся","hm"],["Боюсь, но иду за взрослым","jt"]]],
  ["Идеальный вечер пятницы:",[["Тишина, наушники, задачи","si"],["Подработка, потом поесть и спать","su"],["Баскетбол с друзьями","hm"],["Сериал дома под пледом","jt"]]],
  ["Что друзья ценят в тебе?",[["Голову","si"],["Надёжность","su"],["Энергию","hm"],["Доброту","jt"]]],
  ["Контрольная завтра. Ты:",[["Уже всё повторил дважды","si"],["Высплюсь, а там посмотрим","su"],["Готовлюсь вместе с друзьями","hm"],["Нервничаю и учу до ночи","jt"]]],
  ["Твой девиз:",[["Подготовка решает","si"],["Не парься, прорвёмся","su"],["Своих не бросаем","hm"],["Я смогу","jt"]]]
];
let answers = [];
function renderQuiz(){
  const box = $("quizBox"), step = answers.length;
  const track = el("div","track"), fill = el("i"); fill.style.width = (step / Q.length * 100) + "%"; track.append(fill);
  if (step < Q.length) {
    const list = el("div","answers");
    Q[step][1].forEach(([text,key]) => {
      const b = el("button","",text); b.type = "button";
      b.onclick = () => { answers.push(key); renderQuiz(); box.querySelector("button")?.focus({preventScroll:true}); };
      list.append(b);
    });
    const parts = [track, el("div","step",`Вопрос ${step+1} из ${Q.length}`), el("h3","",Q[step][0]), list];
    if (step) { const back = el("button","linkbtn","← Назад"); back.type = "button"; back.onclick = () => { answers.pop(); renderQuiz(); }; parts.push(back); }
    box.replaceChildren(...parts);
  } else {
    const score = {}; answers.forEach(k => score[k] = (score[k]||0) + 1);
    const best = Object.keys(score).sort((a,b) => score[b]-score[a])[0];
    const share = `В тесте «Слабый герой» я — ${byId[best][1]}!`;
    const copy = el("button","btn","Скопировать результат"); copy.type = "button";
    const out = el("p","",share); out.hidden = true;
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(share); copy.textContent = "Скопировано"; }
      catch (e) { out.hidden = false; getSelection().selectAllChildren(out); }
    };
    const again = el("button","btn ghost","Пройти ещё раз"); again.type = "button"; again.onclick = () => { answers = []; renderQuiz(); };
    const btns = el("div","btns"); btns.append(copy, again);
    box.replaceChildren(track, el("div","step","Твой результат"), el("h3","",byId[best][1]), el("p","",HEROES[best]), btns, out);
  }
}
renderQuiz();

/* active tab */
const links = [...$("nav").querySelectorAll("a")];
const spy = () => {
  let cur = null;
  links.forEach(a => { if ($(a.hash.slice(1)).getBoundingClientRect().top < innerHeight * .45) cur = a; });
  links.forEach(a => a.classList.toggle("on", a === cur));
};
addEventListener("scroll", spy, {passive:true}); spy();
</script>

</body></html>
