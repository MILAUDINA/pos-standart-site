/*! ПОС-Стандарт — адаптивный ускоритель: определяет устройство и сеть до отрисовки тяжёлого контента */
(function () {
  var root = document.documentElement;
  var w = window.innerWidth || 1024;
  var touch = navigator.maxTouchPoints > 0;
  var ua = navigator.userAgent || "";
  var mobileUa = /Android|iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(ua);
  var tabletUa = /iPad|Tablet|PlayBook/i.test(ua) || (touch && w >= 600 && w < 1100);
  var isMobile = mobileUa || (touch && w < 820);
  var isTablet = !isMobile && (tabletUa || (touch && w < 1180));

  var mem = navigator.deviceMemory || 8;
  var cores = navigator.hardwareConcurrency || 8;
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = !!(conn && conn.saveData);
  var slowNet =
    conn &&
    (conn.effectiveType === "slow-2g" ||
      conn.effectiveType === "2g" ||
      (conn.effectiveType === "3g" && conn.downlink < 1.5));

  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  var tier = "high";
  if (saveData || slowNet || mem <= 2 || reducedMotion) tier = "low";
  else if (isMobile || mem <= 4 || cores <= 4) tier = "medium";
  else if (isTablet) tier = "medium";

  root.dataset.device = isMobile ? "mobile" : isTablet ? "tablet" : "desktop";
  root.dataset.perf = tier;
  if (reducedMotion) root.classList.add("reduced-motion-user");
  if (tier === "low") root.classList.add("perf-lite");
  if (tier === "medium") root.classList.add("perf-balanced");
  if (tier === "high") root.classList.add("perf-full");

  var dpr = window.devicePixelRatio || 1;
  var cap = tier === "low" ? 1 : tier === "medium" ? Math.min(dpr, 1.35) : Math.min(dpr, 2);
  root.style.setProperty("--visual-dpr-cap", String(cap));

  if (
    /\.github\.io$/i.test(location.hostname) ||
    location.search.indexOf("cdn=pos") !== -1
  ) {
    window.__POS_ASSET_ORIGIN__ = "https://pos-standart.ru";
  }

  window.__POS_STANDART_RUNTIME__ = {
    device: root.dataset.device,
    perf: tier,
    dprCap: cap,
    saveData: saveData,
    slowNet: slowNet,
  };

  /* Отложить виджет квиза на слабых каналах */
  if (saveData || slowNet || tier === "low") {
    document.addEventListener("DOMContentLoaded", function () {
      var quiz = document.getElementById("matomba-quiz-sdk");
      if (!quiz || quiz.dataset.deferred === "1") return;
      var src = quiz.getAttribute("src");
      if (!src) return;
      quiz.removeAttribute("src");
      quiz.dataset.deferred = "1";
      window.setTimeout(function () {
        quiz.setAttribute("src", src);
      }, tier === "low" ? 4500 : 2000);
    });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
})();