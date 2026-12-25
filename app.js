/* Загрузчик сайта: подключает части по порядку и запускает boot() из app-extra.js.
   Части: app-data.js (данные), app-core.js (состояние, вход, каталог серий),
   app-games.js (герои, тест, викторина, цитатник), app-extra.js (дуэли, стена, профиль, запуск). */
(function () {
  var parts = ["app-data.js", "app-core.js", "app-games.js", "app-extra.js"];
  function next(i) {
    if (i >= parts.length) { if (typeof boot === "function") boot(); return; }
    var s = document.createElement("script");
    s.src = parts[i];
    s.onload = function () { next(i + 1); };
    s.onerror = function () { next(i + 1); };
    document.body.appendChild(s);
  }
  next(0);
})();
