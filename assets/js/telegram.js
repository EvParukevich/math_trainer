(function () {
  "use strict";

  var tg = window.Telegram && window.Telegram.WebApp;
  /* вне Telegram (обычный браузер) ничего не делаем */
  if (!tg || !tg.platform || tg.platform === "unknown") return;

  document.documentElement.classList.add("is-tg");
  try {
    tg.ready();
    tg.expand();
    tg.setHeaderColor("#131314");
    tg.setBackgroundColor("#131314");
    if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();
  } catch (e) {
    /* старая версия клиента */
  }

  /* вибрация при ответе: верно / неверно */
  document.addEventListener("click", function (e) {
    var el = e.target.closest(".option, .match-item");
    if (!el || !tg.HapticFeedback) return;
    if (el.classList.contains("is-wrong")) {
      tg.HapticFeedback.notificationOccurred("error");
    } else if (
      el.classList.contains("is-correct") ||
      el.classList.contains("is-matched")
    ) {
      tg.HapticFeedback.notificationOccurred("success");
    }
  });

  /* внешние ссылки открываем средствами Telegram */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='http']");
    if (!a) return;
    e.preventDefault();
    if (/^https:\/\/t\.me\//.test(a.href)) tg.openTelegramLink(a.href);
    else tg.openLink(a.href);
  });
})();
