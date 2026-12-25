/* ============ किसको मिली अनारकली? — Anarkali Brick Game ============ */
(function () {
  "use strict";

  // ---- puzzle data (from Figma) ----
  var CATEGORIES = [
    { id: "mausam",  msg: "ये सभी मौसमें हैं", words: ["कोहरा", "बादल", "बारिश", "धूप"] },
    { id: "ghar", msg: "ये सभी घर की चीज़ें हैं", words: ["बेलन", "ताला", "चादर", "पर्दा"] },
    { id: "cricket", msg: "ये सभी इंडियन क्रिकेटर्स हैं", words: ["हार्दिक", "गिल", "पंत", "सूर्य"] },
    { id: "bolly", msg: "ये सभी बॉलीवुड हैं", words: ["ज़ंजीर", "दंगल", "शोले", "नायक"] },
    { id: "tyohar", msg: "ये सभी भारतीय त्योहार हैं", words: ["होली", "दिवाली", "रक्षाबंधन", "दशहरा"] },
    { id: "phal", msg: "ये सभी फल हैं", words: ["आम", "केला", "सेब", "अमरूद"] },
    { id: "railway", msg: "ये सभी रेलवे से संबंधित हैं", words: ["इंजन", "प्लेटफ़ॉर्म", "टिकट", "डिब्बा"] },
    { id: "mobile", msg: "ये सभी मोबाइल से संबंधित हैं", words: ["स्क्रीन", "कैमरा", "चार्जर", "बैटरी"] },
    { id: "nadi", msg: "ये सभी नदियाँ हैं", words: ["गंगा", "यमुना", "गोदावरी", "कावेरी"] },
    { id: "cricket-terms", msg: "ये सभी क्रिकेट से संबंधित हैं", words: ["फाइन लेग", "विकेट", "सचिन", "वाइड"] },
    { id: "rasoi", msg: "ये सभी रसोई की चीज़ें हैं", words: ["कड़ाही", "तवा", "कुकर", "सिलेंडर"] },
    { id: "school", msg: "ये सभी स्कूल से संबंधित हैं", words: ["शिक्षक", "छात्र", "घंटी", "ब्लैकबोर्ड"] },
    { id: "janwar", msg: "ये सभी जानवर हैं", words: ["शेर", "हाथी", "घोड़ा", "ऊँट"] },
    { id: "mithai", msg: "ये सभी मिठाइयाँ हैं", words: ["जलेबी", "पेड़ा", "बर्फ़ी", "लड्डू"] },
    { id: "bank", msg: "ये सभी बैंक से संबंधित हैं", words: ["खाता", "चेक", "पासबुक", "एटीएम"] },
    { id: "hospital", msg: "ये सभी अस्पताल से संबंधित हैं", words: ["डॉक्टर", "नर्स", "स्ट्रेचर", "इंजेक्शन"] },
    { id: "grah", msg: "ये सभी ग्रह हैं", words: ["बुध", "शुक्र", "मंगल", "शनि"] },
    { id: "sabzi", msg: "ये सभी सब्जियाँ हैं", words: ["आलू", "टमाटर", "बैंगन", "भिंडी"] },
    { id: "sangeet", msg: "ये सभी संगीत वाद्य हैं", words: ["तबला", "हारमोनियम", "बाँसुरी", "सितार"] },
    { id: "yatra", msg: "ये सभी यात्रा से संबंधित हैं", words: ["सूटकेस", "टिकट", "होटल", "पासपोर्ट"] },
    { id: "freedom", msg: "ये सभी स्वतंत्रता सेनानी हैं", words: ["गांधी", "भगत", "बोस", "आज़ाद"] },
    { id: "pakshi", msg: "ये सभी पक्षी हैं", words: ["मोर", "तोता", "कबूतर", "कौआ"] },
    { id: "tv", msg: "ये सभी टीवी से संबंधित हैं", words: ["रिमोट", "चैनल", "एंटीना", "स्पीकर"] },
    { id: "bazaar", msg: "ये सभी बाज़ार से संबंधित हैं", words: ["दुकान", "ग्राहक", "बिल", "थैला"] },
    { id: "browser", msg: "ये सभी वेब ब्राउज़र हैं", words: ["क्रोम", "एज", "फायरफॉक्स", "ओपेरा"] },
    { id: "drink", msg: "ये सभी पेय पदार्थ हैं", words: ["चाय", "कॉफी", "लस्सी", "शरबत"] },
    { id: "police", msg: "ये सभी पुलिस से संबंधित हैं", words: ["वर्दी", "थाना", "सायरन", "हथकड़ी"] },
    { id: "garden", msg: "ये सभी बगीचे से संबंधित हैं", words: ["पौधा", "फूल", "माली", "गमला"] },
    { id: "state", msg: "ये सभी भारतीय राज्य हैं", words: ["गुजरात", "पंजाब", "बिहार", "असम"] },
    { id: "samudra", msg: "ये सभी समुद्र से संबंधित हैं", words: ["लहर", "बीच", "नाव", "ज्वार"] },
    { id: "computer", msg: "ये सभी कंप्यूटर के भाग हैं", words: ["कीबोर्ड", "माउस", "मॉनिटर", "सीपीयू"] },
    { id: "kapde", msg: "ये सभी कपड़े हैं", words: ["शर्ट", "पैंट", "साड़ी", "स्वेटर"] },
    { id: "mythology", msg: "ये सभी पौराणिक पात्र हैं", words: ["राम", "कृष्ण", "अर्जुन", "हनुमान"] },
    { id: "masale", msg: "ये सभी मसाले हैं", words: ["हल्दी", "जीरा", "धनिया", "इलायची"] },
    { id: "camera", msg: "ये सभी कैमरे से संबंधित हैं", words: ["लेंस", "फ्लैश", "ट्राइपॉड", "शटर"] },
    { id: "book", msg: "ये सभी पुस्तक से संबंधित हैं", words: ["लेखक", "अध्याय", "पृष्ठ", "शीर्षक"] },
    { id: "space", msg: "ये सभी अंतरिक्ष से संबंधित हैं", words: ["चंद्रमा", "सूर्य", "तारा", "धूमकेतु"] },
    { id: "vehicle", msg: "ये सभी वाहन हैं", words: ["कार", "बस", "ट्रक", "बाइक"] },
    { id: "social", msg: "ये सभी सोशल मीडिया प्लेटफॉर्म हैं", words: ["इंस्टाग्राम", "फेसबुक", "एक्स", "यूट्यूब"] },
    { id: "bathroom", msg: "ये सभी बाथरूम की चीज़ें हैं", words: ["बाल्टी", "मग", "साबुन", "तौलिया"] },
    { id: "monument", msg: "ये सभी भारतीय स्मारक हैं", words: ["ताजमहल", "कुतुबमीनार", "चारमीनार", "गेटवे"] },
    { id: "time", msg: "ये सभी समय के भाग हैं", words: ["सुबह", "दोपहर", "शाम", "रात"] },
    { id: "farming", msg: "ये सभी खेती से संबंधित हैं", words: ["हल", "ट्रैक्टर", "बीज", "फसल"] },
    { id: "silai", msg: "ये सभी सिलाई की चीज़ें हैं", words: ["सुई", "धागा", "कैंची", "मशीन"] }
  ];
  var MAX_LIVES = 5;
  var PROMPT_TITLE = "आपसी समानता वाले चार-चार";
  var PROMPT_SUB = "शब्दों का ग्रुप बनाएं";

  // ---- state ----
  var lives, solved, selection, deck, locked, activeCategories, soundOn = true;

  // ---- element refs ----
  var $ = function (id) { return document.getElementById(id); };
  var screens = {
    start: $("screen-start"),
    game: $("screen-game"),
    win: $("screen-win"),
    lose: $("screen-lose")
  };
  var grid = $("grid"), solvedRows = $("solved-rows");
  var livesCount = $("lives-count");
  var heroEl = $("hero"), heroImg = $("hero-img"), heroSpark = $("hero-spark");
  var heroCap = $("hero-caption"), heroTitle = $("hero-title"), heroSub = $("hero-sub");
  var btnSubmit = $("btn-submit"), btnClear = $("btn-clear");

  // ---- screen routing ----
  function show(name) {
    Object.keys(screens).forEach(function (k) {
      if (screens[k]) screens[k].classList.toggle("is-active", k === name);
    });
  }

  // ---- utils ----
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---- sound (Web Audio, no files) ----
  var actx = null;
  function beep(freq, dur, type, vol) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || "sine";
      o.frequency.value = freq;
      g.gain.value = vol || 0.15;
      o.connect(g); g.connect(actx.destination);
      var now = actx.currentTime;
      o.start(now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.stop(now + dur);
    } catch (e) {}
  }
  function sfxTick()  { beep(520, 0.06, "square", 0.06); }
  function sfxWrong() { beep(160, 0.35, "sawtooth", 0.14); setTimeout(function(){ beep(120,0.3,"sawtooth",0.12); }, 90); }
  function sfxRight() { beep(660, 0.12, "sine", 0.13); setTimeout(function(){ beep(880,0.16,"sine",0.13); }, 110); }

  // ---- asset preloading ----
  var preloadKeep = [];
  var latePreloaded = false;
  function preloadVideo(url) {
    var v = document.createElement("video");
    v.preload = "auto"; v.muted = true; v.src = url; v.load();
    preloadKeep.push(v);
  }
  function preloadEarly() {
    preloadVideo("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/chain.mp4?v=4");
    breakSound = new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/breaking-the-wall-sounds.mp3?v=4");
    breakSound.preload = "auto";
    wallSound = new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/bricks-wall.wav?v=4");
    wallSound.preload = "auto";
    loseSound = new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/game-lose.wav?v=4");
    loseSound.preload = "auto";
    winSound = new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/game-win.wav?v=4");
    winSound.preload = "auto";
    clickSound = new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/click.wav?v=4");
    clickSound.preload = "auto";
  }
  function preloadLate() {
    if (latePreloaded) return;
    latePreloaded = true;
    preloadVideo("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/dance-win.mp4?v=4");
    preloadVideo("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/sad-loss.mp4?v=4");
  }

  // ---- start game (PLAY / replay) ----
  function startGame() {
    preloadLate();
    newGame(); show("game"); startIntro();
  }

  // ---- game-screen intro ----
  var HERO_FADE = 500;
  var BRICK_GAP = 70, COURSE_TIME = 350, BRICK_FALL = 320;
  var CORRECT_HOLD = 1000;
  var introTimers = [];

  function startIntro() {
    var WALL_TIME = (WALL_ROWS - 1) * COURSE_TIME + 4 * BRICK_GAP + BRICK_FALL;
    introTimers.forEach(clearTimeout);
    introTimers = [];
    locked = true;
    if (wallSound) wallSound.pause();

    var screen = screens.game;
    screen.classList.remove("intro-bricks", "intro-chrome");
    screen.classList.add("is-intro");
    if (heroImg) { heroImg.currentTime = 0; heroImg.play().catch(function(){}); }
    void screen.offsetWidth;

    introTimers.push(setTimeout(function () {
      screen.classList.add("intro-bricks");
      if (soundOn && wallSound) {
        wallSound.currentTime = 0;
        wallSound.play().catch(function () {});
      }
    }, HERO_FADE));

    introTimers.push(setTimeout(function () {
      screen.classList.add("intro-chrome");
    }, HERO_FADE + WALL_TIME));

    introTimers.push(setTimeout(function () {
      screen.classList.remove("is-intro", "intro-bricks", "intro-chrome");
      locked = false;
    }, HERO_FADE + WALL_TIME + 400));
  }

  // ---- game setup ----
  function newGame() {
    lives = MAX_LIVES;
    solved = [];
    selection = [];
    locked = false;
    if (solvedRows) solvedRows.innerHTML = "";

    activeCategories = shuffle(CATEGORIES.slice())
      .filter(function (c, i, arr) {
        return arr.findIndex(function (x) { return x.id === c.id; }) === i;
      })
      .slice(0, 5);

    var words = [];
    activeCategories.forEach(function (c) {
      c.words.forEach(function (w) { words.push({ word: w, cat: c.id }); });
    });
    deck = shuffle(words);
    setHeroState();
    setCaption("normal");
    updateLives();
    renderGrid();
    showActionButtons();
  }

  var WALL_ROWS = 7;

  function makeTile(item, idx) {
    var b = document.createElement("button");
    b.className = "tile";
    b.dataset.idx = idx;
    var s = document.createElement("span");
    s.textContent = item.word;
    b.appendChild(s);
    b.addEventListener("click", function () { onTile(item, b); });
    return b;
  }
  function makeBrick(cls) {
    var d = document.createElement("div");
    d.className = cls;
    return d;
  }

  function renderGrid() {
    grid.innerHTML = "";
    grid.classList.remove("demolish");
    var next = 0;
    var rows = WALL_ROWS - solved.length;
    var lastGroup = deck.length === 4;
    for (var r = 0; r < rows; r++) {
      var offset = r % 2 === 1;
      var row = document.createElement("div");
      row.className = "wall-row" + (offset ? " wall-row--offset" : "");
      row.style.setProperty("--row", rows - 1 - r);

      if (offset) {
        row.appendChild(makeBrick("brick-half"));
        for (var c = 0; c < 3; c++) {
          if (c === 1 || next >= deck.length) {
            row.appendChild(makeBrick("brick-empty"));
          } else {
            row.appendChild(makeTile(deck[next], next));
            next++;
          }
        }
        row.appendChild(makeBrick("brick-half right"));
      } else {
        for (var k = 0; k < 4; k++) {
          var capped = lastGroup && r === 0 && k >= 2;
          if (capped || next >= deck.length) {
            row.appendChild(makeBrick("brick-empty"));
          } else {
            row.appendChild(makeTile(deck[next], next));
            next++;
          }
        }
      }
      [].forEach.call(row.children, function (b, i) {
        b.style.setProperty("--brick", i);
      });
      grid.appendChild(row);
    }
  }

  function onTile(item, el) {
    if (locked) return;
    var pos = selection.indexOf(item);
    if (pos > -1) {
      selection.splice(pos, 1);
      el.classList.remove("selected");
    } else {
      if (selection.length >= 4) {
        el.classList.remove("limit"); void el.offsetWidth; el.classList.add("limit");
        showValidation("आप सिर्फ 4 शब्द चुन सकते हैं");
        return;
      }
      selection.push(item);
      el.classList.add("selected");
      sfxTick();
    }
    updateActionButtons();
  }

  function updateActionButtons() {
    btnClear.classList.toggle("incomplete", selection.length === 0);
    btnSubmit.classList.toggle("incomplete", selection.length !== 4);
  }

  function clearSelection() {
    selection = [];
    [].forEach.call(grid.querySelectorAll(".selected"), function (el) {
      el.classList.remove("selected");
    });
    updateActionButtons();
  }

  var MSG_MS = 2600;
  var validationTimer = null;
  function showValidation(msg) {
    clearTimeout(validationTimer);
    setCaption("err", msg, "");
    validationTimer = setTimeout(function () { setCaption("normal"); }, MSG_MS);
  }

  function submit() {
    if (locked || selection.length !== 4) return;
    var cat = selection[0].cat;
    var same = selection.every(function (s) { return s.cat === cat; });
    if (same) { onCorrect(cat); } else { onWrong(); }
  }

  function onCorrect(catId) {
    locked = true;
    sfxRight();
    var cat = activeCategories.filter(function (c) { return c.id === catId; })[0];
    var els = [].filter.call(grid.querySelectorAll(".tile"), function (el) {
      return selection.indexOf(deck[+el.dataset.idx]) > -1;
    });
    els.forEach(function (el) { el.classList.remove("selected"); el.classList.add("correct"); });
    solved.push(catId);
    setHeroState();
    loosenChains();
    setCaption("win", cat.msg, cat.words.join(", "));

    setTimeout(function () {
      var before = {};
      [].forEach.call(document.querySelectorAll("#board .tile"), function (t) {
        before[t.textContent] = t.getBoundingClientRect();
      });
      var row = document.createElement("div");
      row.className = "solved-row";
      cat.words.forEach(function (w) {
        var t = document.createElement("div");
        t.className = "tile correct";
        var s = document.createElement("span"); s.textContent = w; t.appendChild(s);
        row.appendChild(t);
      });
      solvedRows.appendChild(row);
      row.classList.add("show");

      deck = deck.filter(function (d) { return d.cat !== catId; });
      selection = [];
      renderGrid();
      flipFrom(before);
      updateActionButtons();

      if (solved.length === activeCategories.length) {
        btnClear.hidden = true; btnSubmit.hidden = true;
        setTimeout(function () {
          breakSolvedRow(row, null);
          breakWall(winGame);
        }, CORRECT_HOLD);
      } else {
        btnClear.hidden = true; btnSubmit.hidden = true;
        setTimeout(function () {
          breakSolvedRow(row, function () {
            setCaption("normal");
            showActionButtons();
            locked = false;
          });
        }, CORRECT_HOLD);
      }
    }, 1100);
  }

  function breakWall(done) {
    grid.classList.add("demolish");
    var rand = function (n) { return 1 + Math.floor(Math.random() * n); };
    [].forEach.call(grid.querySelectorAll(".wall-row"), function (row, r) {
      row.classList.add("breaking");
      [].forEach.call(row.children, function (b, c) {
        if (b.classList.contains("fx")) return;
        var i = 4 + r * 1.5 + c * 0.25;
        b.style.setProperty("--i", i);
        b.appendChild(Object.assign(document.createElement("i"), { className: "crack" }));
        var cx = b.offsetLeft + b.offsetWidth / 2, cy = b.offsetTop + b.offsetHeight / 2;
        function fx(cls, w, h) {
          var e = document.createElement("i");
          e.className = "fx " + cls;
          e.style.cssText = "left:" + cx + "px;top:" + cy + "px;width:" + w + "px;height:" + h + "px";
          e.style.setProperty("--i", i);
          row.appendChild(e);
          return e;
        }
        function scatter(e) {
          e.style.setProperty("--dx", Math.round(-55 + Math.random() * 110) + "px");
          e.style.setProperty("--dy", Math.round(45 + Math.random() * 30) + "px");
          e.style.setProperty("--rot", Math.round(-180 + Math.random() * 360) + "deg");
        }
        if (!b.classList.contains("brick-half")) {
          [[48, 14], [32, 10], [20, 6]].forEach(function (s) {
            var w = Math.round(s[0] + Math.random() * s[1]);
            scatter(fx("pc pc-" + rand(8) + " debris", w, Math.round(w * 0.96)));
          });
          scatter(fx("pb pb-" + rand(4) + " debris", 26, 14));
        }
        fx("du du-m dust", 64, 56);
      });
    });
    setTimeout(function () {
      grid.innerHTML = "";
      grid.classList.remove("demolish");
      if (done) done();
    }, 2400);
  }

  function flipFrom(before) {
    [].forEach.call(document.querySelectorAll("#board .tile"), function (t) {
      var b = before[t.textContent];
      if (!b) return;
      var n = t.getBoundingClientRect();
      var dx = b.left - n.left, dy = b.top - n.top;
      if (!dx && !dy) return;
      t.style.transition = "none";
      t.style.transform = "translate(" + dx + "px," + dy + "px)";
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        t.style.transition = "transform .5s var(--ease-out-quart)";
        t.style.transform = "";
        setTimeout(function () { t.style.transition = ""; }, 550);
      }); });
    });
  }

  var breakSound = null, wallSound = null, loseSound = null, winSound = null, clickSound = null;
  function breakSolvedRow(row, done) {
    if (soundOn) {
      breakSound = breakSound || new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/breaking-the-wall-sounds.mp3");
      breakSound.currentTime = 0;
      breakSound.play().catch(function () {});
    }
    var rand = function (n) { return 1 + Math.floor(Math.random() * n); };
    row.classList.add("breaking");
    [].forEach.call(row.children, function (t, i) {
      t.style.setProperty("--i", i);
      t.appendChild(Object.assign(document.createElement("i"), { className: "crack" }));

      var cx = t.offsetLeft + t.offsetWidth / 2, cy = t.offsetTop + t.offsetHeight / 2;
      function fx(cls, w, h) {
        var e = document.createElement("i");
        e.className = "fx " + cls;
        e.style.cssText = "left:" + cx + "px;top:" + cy + "px;width:" + w + "px;height:" + h + "px";
        e.style.setProperty("--i", i);
        row.appendChild(e);
        return e;
      }
      function scatter(e) {
        e.style.setProperty("--dx", Math.round(-55 + Math.random() * 110) + "px");
        e.style.setProperty("--dy", Math.round(45 + Math.random() * 30) + "px");
        e.style.setProperty("--rot", Math.round(-180 + Math.random() * 360) + "deg");
      }
      fx("sk sk-" + (i % 2 + 1) + " spark-burst", 92, 52);
      [[52,16],[46,12],[34,10],[30,8],[22,6],[18,6]].forEach(function (s) {
        var w = Math.round(s[0] + Math.random() * s[1]);
        scatter(fx("pc pc-" + rand(8) + " debris", w, Math.round(w * 0.96)));
      });
      for (var q = 0; q < 2; q++) {
        scatter(fx("pb pb-" + rand(4) + " debris", 26, 14));
      }
      fx("du du-m dust", 64, 56);
    });
    var rd = document.createElement("i");
    rd.className = "fx du du-l row-dust";
    rd.style.left = "50%"; rd.style.top = "50%";
    row.appendChild(rd);

    setTimeout(function () { row.remove(); if (done) done(); }, 1900);
  }

  function onWrong() {
    locked = true;
    sfxWrong();
    lives = Math.max(0, lives - 1);
    updateLives();
    var lv = document.querySelector(".lives");
    if (lv) { lv.classList.remove("hit"); void lv.offsetWidth; lv.classList.add("hit"); }
    var els = [].filter.call(grid.querySelectorAll(".tile"), function (el) {
      return selection.indexOf(deck[+el.dataset.idx]) > -1;
    });
    els.forEach(function (el) { el.classList.remove("selected"); el.classList.add("wrong"); });
    setCaption("err", "गलत जवाब !", "हार मत मानिए, अगली बाज़ी आपकी होगी।");
    setTimeout(function () {
      els.forEach(function (el) { el.classList.remove("wrong"); });
      selection = [];
      updateActionButtons();
      if (lives <= 0) { loseGame(); return; }
      setCaption("normal");
      locked = false;
    }, MSG_MS);
  }

  // ---- hero / caption ----
  function setHeroState() {
    var pct = solved.length / activeCategories.length;
    if (heroImg) heroImg.style.filter = "brightness(" + (1 + pct * 0.25) + ")";
  }
  function loosenChains() {
    if (!heroEl) return;
    heroEl.classList.remove("loosen");
    void heroEl.offsetWidth;
    heroEl.classList.add("loosen");
    burstSparks();
  }
  function burstSparks() {
    if (!heroSpark) return;
    for (var i = 0; i < 14; i++) {
      var sp = document.createElement("span");
      sp.className = "sp";
      var ang = Math.random() * Math.PI * 2;
      var dist = 40 + Math.random() * 80;
      sp.style.left = "50%"; sp.style.top = "55%";
      sp.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      sp.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      heroSpark.appendChild(sp);
      (function (node) { setTimeout(function () { node.remove(); }, 750); })(sp);
    }
  }
  function setCaption(mode, title, sub) {
    if (!heroCap || !heroTitle || !heroSub) return;
    heroCap.classList.remove("win", "err");
    if (mode === "normal") {
      heroTitle.textContent = PROMPT_TITLE;
      heroSub.textContent = PROMPT_SUB;
    } else if (mode === "win") {
      heroCap.classList.add(mode);
      heroTitle.innerHTML = "";
      var prefix = document.createElement("span");
      prefix.className = "win-prefix";
      prefix.textContent = "शाबाश!";
      heroTitle.appendChild(prefix);
      heroTitle.appendChild(document.createTextNode(" " + title));
      heroSub.textContent = sub || "";
    } else {
      heroCap.classList.add(mode);
      heroTitle.textContent = title;
      heroSub.textContent = sub || "";
    }
  }

  function updateLives() { if (livesCount) livesCount.textContent = lives; }

  function showActionButtons() {
    btnClear.hidden = false;
    btnSubmit.hidden = false;
    updateActionButtons();
  }

  // ---- end states ----
  var RESULT_SRC = {
    "win-video": "https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/dance-win.mp4?v=2",
    "lose-video": "https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/assets/sad-loss.mp4"
  };
  function playResultVideo(id) {
    requestAnimationFrame(function () {
      var v = document.getElementById(id);
      if (!v) return;
      if (!v.getAttribute("src")) v.src = RESULT_SRC[id];
      try { v.currentTime = 0; } catch (e) {}
      v.play().catch(function () {});
      v.onended = function () { v.pause(); };
    });
  }

  // ADDED: expand confetti canvas to full viewport height on win
  function celebrateHeight() {
    var c = document.getElementById("confetti");
    if (!c) return;
    var dpr = window.devicePixelRatio || 1;
    var w = window.innerWidth;
    var h = window.innerHeight;
    c.style.width = w + "px";
    c.style.height = h + "px";
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    var ctx = c.getContext("2d");
    if (ctx && ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.dataset.expanded = "1";
  }

  function resetCelebrateHeight() {
    var c = document.getElementById("confetti");
    if (!c || c.dataset.expanded !== "1") return;
    c.style.width = "";
    c.style.height = "";
    c.width = 0;
    c.height = 0;
    c.dataset.expanded = "";
  }

  function winGame() {
    if (soundOn) {
      winSound = winSound || new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/game-win.wav");
      winSound.currentTime = 0;
      winSound.play().catch(function () {});
    }
    celebrateHeight();   // ADDED: bigger canvas before confetti
    show("win");
    playResultVideo("win-video");
    startConfetti();
  }
  function loseGame() {
    if (soundOn) {
      loseSound = loseSound || new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/game-lose.wav");
      loseSound.currentTime = 0;
      loseSound.play().catch(function () {});
    }
    show("lose");
    playResultVideo("lose-video");
  }

  // ---- Gold Confetti ----
  var CONFETTI_FADE = 3600, CONFETTI_MS = 4800;
  var confCanvas = $("confetti"), confRAF = null;
  function startConfetti() {
    if (!confCanvas) return;
    var c = confCanvas;
    var ctx = c.getContext("2d");
    var rect = c.parentElement.getBoundingClientRect();
    // If expanded, keep the enlarged dimensions; otherwise size to parent
    if (c.dataset.expanded !== "1") {
      c.width = rect.width;
      c.height = rect.height;
    }
    var W = c.width, H = c.height;
    var particles = [];
    var total = 350;
    var gold = ["#FFE082","#FFD54F","#FFC107","#FFB300","#F9A825"];
    for (var i = 0; i < total; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * -H,
        w: 2 + Math.random() * 4,
        h: 5 + Math.random() * 8,
        speed: 0.8 + Math.random() * 1.8,
        vx: -0.6 + Math.random() * 1.2,
        angle: Math.random() * Math.PI * 2,
        rotate: -0.15 + Math.random() * 0.3,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.1 + Math.random() * 0.15,
        swing: Math.random() * 100,
        swingSpeed: 0.02 + Math.random() * 0.03,
        color: gold[Math.floor(Math.random() * gold.length)]
      });
    }
    var start = performance.now();
    function drawPiece(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, Math.cos(p.flip));
      var g = ctx.createLinearGradient(-p.w / 2,0,p.w / 2, 0);
      g.addColorStop(0, "#FFF8CC");
      g.addColorStop(0.25, p.color);
      g.addColorStop(0.5, "#7D5A00");
      g.addColorStop(0.75, p.color);
      g.addColorStop(1, "#FFF3A0");
      ctx.fillStyle = g;
      ctx.fillRect(-p.w / 2,-p.h / 2,p.w,p.h);
      ctx.restore();
    }
    function frame() {
      var t = performance.now() - start;
      ctx.clearRect(0, 0, c.width, c.height);
      particles.forEach(function (p) {
        p.y += p.speed;
        p.swing += p.swingSpeed;
        p.x += Math.sin(p.swing) * 2;
        p.angle += p.rotate;
        p.flip += p.flipSpeed;
        if (p.y > H + 20) {
          if (t < CONFETTI_FADE) { p.y = -20; p.x = Math.random() * W; }
        }
        drawPiece(p);
      });
      if (t < CONFETTI_MS) {
        confRAF = requestAnimationFrame(frame);
      } else {
        cancelAnimationFrame(confRAF);
        ctx.clearRect(0, 0, c.width, c.height);
      }
    }
    cancelAnimationFrame(confRAF);
    frame();
  }

  // ---- wiring ----
  function bind() {
    document.addEventListener("click", function (e) {
      if (!soundOn) return;
      if (!e.target.closest(".btn, .icon-btn, .modal-close")) return;
      clickSound = clickSound || new Audio("https://akm-img-a-in.tosshub.com/sites/epaper/games/anarkali/sound/click.wav");
      clickSound.currentTime = 0;
      clickSound.play().catch(function () {});
    });

    if ($("btn-play")) $("btn-play").onclick = function () { startGame(); };
    if ($("btn-rules")) $("btn-rules").onclick = function () { $("rules-modal").hidden = false; };
    if ($("rules-close")) $("rules-close").onclick = function () { $("rules-modal").hidden = true; };
    if ($("rules-play")) $("rules-play").onclick = function () { $("rules-modal").hidden = true; startGame(); };

    if ($("btn-back")) $("btn-back").onclick = function () { show("start"); resetCelebrateHeight(); };
    if ($("btn-refresh")) $("btn-refresh").onclick = function () {
      if (locked) return;
      clearSelection();
      deck = shuffle(deck);
      renderGrid();
      grid.classList.remove("shuffling");
      void grid.offsetWidth;
      grid.classList.add("shuffling");
      setTimeout(function () { grid.classList.remove("shuffling"); }, 700);
    };
    if ($("btn-sound")) $("btn-sound").onclick = function () {
      soundOn = !soundOn;
      $("btn-sound").classList.toggle("is-off", !soundOn);
    };
    if (btnClear) btnClear.onclick = clearSelection;
    if (btnSubmit) btnSubmit.onclick = submit;

    [].forEach.call(document.querySelectorAll("[data-replay]"), function (b) {
      b.onclick = function () { resetCelebrateHeight(); startGame(); };
    });

    ["win-home", "lose-home"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.onclick = function () {
        var w = document.getElementById("screen-win");
        var l = document.getElementById("screen-lose");
        if (w) w.classList.remove("is-active");
        if (l) l.classList.remove("is-active");
        resetCelebrateHeight();
        show("start");
      };
    });
  }

  bind();
  show("start");
  (window.requestIdleCallback || function (f) { return setTimeout(f, 300); })(preloadEarly);
})();