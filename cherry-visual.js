(function () {
  var runtime = window.__POS_STANDART_RUNTIME__ || {};
  var perf = runtime.perf || "high";
  var isMobile = runtime.device === "mobile";

  function enhanceScene() {
    var region = document.querySelector(".scene-region");
    var view = document.getElementById("scene-view");
    if (!region || !view) return;

    if (!region.querySelector(".cherry-scene-glow")) {
      var glow = document.createElement("div");
      glow.className = "cherry-scene-glow";
      glow.setAttribute("aria-hidden", "true");
      region.insertBefore(glow, region.firstChild);
    }

    if (perf === "low" || isMobile) return;

    var tiltX = 0;
    var tiltY = 0;
    var targetX = 0;
    var targetY = 0;

    region.addEventListener("pointermove", function (e) {
      var r = region.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      targetY = nx * 3.2;
      targetX = -ny * 2.4;
    });

    region.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
    });

    function tick() {
      tiltX += (targetX - tiltX) * 0.08;
      tiltY += (targetY - tiltY) * 0.08;
      region.style.setProperty("--scene-tilt-x", tiltX.toFixed(3) + "deg");
      region.style.setProperty("--scene-tilt-y", tiltY.toFixed(3) + "deg");
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* Пауза WebGL вне экрана — экономия батареи */
    if ("IntersectionObserver" in window && perf !== "high") {
      var io = new IntersectionObserver(
        function (entries) {
          var visible = entries[0] && entries[0].isIntersecting;
          document.documentElement.classList.toggle("scene-offscreen", !visible);
        },
        { root: null, threshold: 0.06 }
      );
      io.observe(region);
    }
  }

  function sharpenCanvas() {
    var cap = runtime.dprCap || 1.5;
    document.querySelectorAll(".scene-view canvas").forEach(function (canvas) {
      canvas.style.imageRendering = "auto";
      if (cap <= 1) canvas.style.filter = "none";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      enhanceScene();
      sharpenCanvas();
      setTimeout(sharpenCanvas, 1200);
    });
  } else {
    enhanceScene();
    sharpenCanvas();
  }
})();