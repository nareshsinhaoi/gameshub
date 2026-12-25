/* ============ App Shell — रूटिंग, सेटिंग्स, आँकड़े ============ */
(function () {
  "use strict";

  var App = {};
  var soundOn = true;
  var $ = function (id) { return document.getElementById(id); };

  var screens = {
    home: $("screen-home"),
    clue: $("screen-clue"),
    brick: $("screen-brick")
  };

  var STATS_KEY = "anarkali_stats_v1";

  function getStats() {
    try {
      return JSON.parse(localStorage.getItem(STATS_KEY)) || { highScore: 0, levelsCleared: 0, bestTime: null };
    } catch (e) {
      return { highScore: 0, levelsCleared: 0, bestTime: null };
    }
  }
  function saveStats(s) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch (e) {}
    renderStats();
  }
  function renderStats() {
    var s = getStats();
    if ($("stat-highscore")) $("stat-highscore").textContent = s.highScore || 0;
    if ($("stat-levels")) $("stat-levels").textContent = s.levelsCleared || 0;
    if ($("stat-best")) $("stat-best").textContent = s.bestTime ? s.bestTime + "s" : "—";
  }

  function show(name) {
    Object.keys(screens).forEach(function (k) {
      if (screens[k]) screens[k].classList.toggle("is-active", k === name);
    });
    // Update topbar visibility: hide on brick game (it has its own HUD)
    if ($("topbar")) $("topbar").style.display = name === "brick" ? "none" : "";
  }

  // ---- Sound toggle sync ----
  function applySound() {
    document.documentElement.classList.toggle("sound-off", !soundOn);
    ["btn-sound-top", "btn-sound"].forEach(function (id) {
      var b = $(id);
      if (b) {
        b.classList.toggle("is-off", !soundOn);
        b.setAttribute("aria-pressed", String(soundOn));
      }
    });
    if ($("toggle-sound")) $("toggle-sound").setAttribute("aria-pressed", String(soundOn));
    if (window.ClueGame) window.ClueGame.setSound(soundOn);
  }

  // ---- Win / Lose overlays ----
  App.showWin = function (score, msg) {
    var overlay = $("screen-win");
    $("win-sub").textContent = (msg || "बधाई हो!") + " स्कोर: " + score;
    overlay.classList.add("is-active");
    // confetti
    if (window.App.startConfetti) App.startConfetti();
    // stats
    var s = getStats();
    if (score > s.highScore) s.highScore = score;
    s.levelsCleared = (s.levelsCleared || 0) + 1;
    saveStats(s);
    // video
    var v = $("win-video");
    if (v) {
      if (!v.getAttribute("src")) v.src = "https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/dance-win.mp4?v=2";
      try { v.currentTime = 0; } catch (e) {}
      v.play().catch(function () {});
    }
  };

  App.showLose = function (score) {
    var overlay = $("screen-lose");
    overlay.classList.add("is-active");
    var v = $("lose-video");
    if (v) {
      if (!v.getAttribute("src")) v.src = "https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/sad-loss.mp4";
      try { v.currentTime = 0; } catch (e) {}
      v.play().catch(function () {});
    }
  };

  // ---- Confetti (gold) ----
  var confRAF = null;
  App.startConfetti = function () {
    var c = $("confetti");
    if (!c) return;
    var ctx = c.getContext("2d");
    var rect = c.parentElement.getBoundingClientRect();
    c.width = rect.width; c.height = rect.height;
    var particles = [], total = 300;
    var gold = ["#FFE082","#FFD54F","#FFC107","#FFB300","#F9A825"];
    for (var i = 0; i < total; i++) {
      particles.push({
        x: Math.random() * c.width, y: Math.random() * -c.height,
        w: 2 + Math.random() * 4, h: 5 + Math.random() * 8,
        speed: 0.8 + Math.random() * 1.8, vx: -0.6 + Math.random() * 1.2,
        angle: Math.random() * Math.PI * 2, rotate: -0.15 + Math.random() * 0.3,
        flip: Math.random() * Math.PI * 2, flipSpeed: 0.1 + Math.random() * 0.15,
        swing: Math.random() * 100, swingSpeed: 0.02 + Math.random() * 0.03,
        color: gold[Math.floor(Math.random() * gold.length)]
      });
    }
    var start = performance.now();
    var FADE = 3600, MS = 4800;
    function draw(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, Math.cos(p.flip));
      var g = ctx.createLinearGradient(-p.w / 2, 0, p.w / 2, 0);
      g.addColorStop(0, "#FFF8CC"); g.addColorStop(0.25, p.color);
      g.addColorStop(0.5, "#7D5A00"); g.addColorStop(0.75, p.color);
      g.addColorStop(1, "#FFF3A0");
      ctx.fillStyle = g;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    function frame() {
      var t = performance.now() - start;
      ctx.clearRect(0, 0, c.width, c.height);
      particles.forEach(function (p) {
        p.y += p.speed; p.swing += p.swingSpeed;
        p.x += Math.sin(p.swing) * 2;
        p.angle += p.rotate; p.flip += p.flipSpeed;
        if (p.y > c.height + 20) {
          if (t < FADE) { p.y = -20; p.x = Math.random() * c.width; }
        }
        draw(p);
      });
      if (t < MS) confRAF = requestAnimationFrame(frame);
      else { cancelAnimationFrame(confRAF); ctx.clearRect(0, 0, c.width, c.height); }
    }
    cancelAnimationFrame(confRAF);
    frame();
  };

  // ---- Rules modal (brick game) ----
  function bind() {
    // Home mode buttons
    if ($("mode-clue")) $("mode-clue").onclick = function () {
      show("clue");
      if (window.ClueGame) window.ClueGame.start();
    };
    if ($("mode-brick")) $("mode-brick").onclick = function () {
      show("brick");
      if (window.BrickGame && window.BrickGame.start) window.BrickGame.start();
    };

    // Topbar
    if ($("btn-home")) $("btn-home").onclick = function () { show("home"); };
    if ($("btn-sound-top")) $("btn-sound-top").onclick = function () {
      soundOn = !soundOn; applySound();
    };
    if ($("btn-settings-top")) $("btn-settings-top").onclick = function () {
      $("settings-modal").hidden = false;
    };

    // Brick game back
    if ($("btn-back")) $("btn-back").onclick = function () { show("home"); };

    // Result overlays
    [].forEach.call(document.querySelectorAll("[data-replay]"), function (b) {
      b.onclick = function () {
        $("screen-win").classList.remove("is-active");
        $("screen-lose").classList.remove("is-active");
        if (window.ClueGame) { show("clue"); window.ClueGame.start(); }
      };
    });
    if ($("win-home")) $("win-home").onclick = function () {
      $("screen-win").classList.remove("is-active"); show("home");
    };
    if ($("lose-home")) $("lose-home").onclick = function () {
      $("screen-lose").classList.remove("is-active"); show("home");
    };

    // Modals
    if ($("rules-close")) $("rules-close").onclick = function () { $("rules-modal").hidden = true; };
    if ($("rules-play")) $("rules-play").onclick = function () {
      $("rules-modal").hidden = true;
      if (window.BrickGame && window.BrickGame.start) window.BrickGame.start();
    };
    if ($("settings-close")) $("settings-close").onclick = function () { $("settings-modal").hidden = true; };

    // Settings
    if ($("toggle-sound")) $("toggle-sound").onclick = function () {
      soundOn = !soundOn; applySound();
    };
    var seg = $("font-size-seg");
    if (seg) {
      [].forEach.call(seg.querySelectorAll("button"), function (b) {
        b.onclick = function () {
          [].forEach.call(seg.querySelectorAll("button"), function (x) { x.classList.remove("is-active"); });
          b.classList.add("is-active");
          document.documentElement.setAttribute("data-fs", b.dataset.size);
        };
      });
    }
    if ($("reset-stats")) $("reset-stats").onclick = function () {
      localStorage.removeItem(STATS_KEY);
      renderStats();
      $("settings-modal").hidden = true;
    };
  }

  // expose for clue.js
  window.App = App;

  function init() {
    bind();
    renderStats();
    applySound();
    show("home");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();