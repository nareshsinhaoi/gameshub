/* ============ क्लू पज़ल इंजन — अनारकली किसको मिली? ============ */
(function () {
  "use strict";

  var LEVELS = [
    {
      level: 1, title: "दरबार का पहला रहस्य",
      quote: "“जिसकी तलवार सबसे तेज़ है, वही मेरा साथी नहीं — मेरा साथी वह है जिसका दिल सबसे बड़ा है।”",
      clues: [
        "अनारकली का हमसफ़र एक शाही ख़ानदान से ताल्लुक़ रखता है।",
        "उसका नाम 'स' अक्षर से शुरू नहीं होता।",
        "वह तलवार चलाने में माहिर नहीं, पर बुद्धिमान है।",
        "उसका नाम चार अक्षरों का है।"
      ],
      choices: ["सलीम", "शहज़ादा अकबर", "दानिश", "बाज़ बहादुर"],
      answer: "दानिश",
      hint: "उसका नाम 'द' से शुरू होता है और वह दरबार का सबसे बुद्धिमान सलाहकार है।"
    },
    {
      level: 2, title: "महल की गलियाँ",
      quote: "“मुझे वह चाहिए जो मेरे लिए मुश्किलें झेल सके।”",
      clues: [
        "हमसफ़र एक योद्धा है, राजकुमार नहीं।",
        "उसका नाम 'ब' अक्षर से शुरू होता है।",
        "वह अनारकली के लिए जान देने को तैयार है।",
        "उसका नाम दो शब्दों का है।"
      ],
      choices: ["बाज़ बहादुर", "सलीम", "दानिश", "मुबारक"],
      answer: "बाज़ बहादुर",
      hint: "उसका नाम एक पक्षी (बाज़) के नाम पर है और वह बहादुर है।"
    },
    {
      level: 3, title: "सलीम की बात",
      quote: "“शहज़ादा होना काफ़ी नहीं, साथ निभाना भी ज़रूरी है।”",
      clues: [
        "हमसफ़र एक शहज़ादा है।",
        "उसका नाम 'स' से शुरू होता है।",
        "वह बादशाह अकबर का बेटा है।",
        "उसका नाम छह अक्षरों का है।"
      ],
      choices: ["सलीम", "दानिश", "बाज़ बहादुर", "मुबारक"],
      answer: "सलीम",
      hint: "वह जहाँगीर के नाम से भी जाना जाता है — अकबर का पुत्र।"
    },
    {
      level: 4, title: "नौकर या नवाब?",
      quote: "“हर चमकती चीज़ सोना नहीं होती।”",
      clues: [
        "हमसफ़र दरबार का नौकर नहीं है।",
        "उसका नाम 'म' से शुरू होता है।",
        "वह अनारकली का भाई नहीं है।",
        "वह एक सिपाही है, पर सेनापति नहीं।"
      ],
      choices: ["मुबारक", "सलीम", "बाज़ बहादुर", "दानिश"],
      answer: "मुबारक",
      hint: "उसका नाम 'मु' से शुरू होता है और वह अनारकली की रक्षा करता है।"
    },
    {
      level: 5, title: "अकबर का फ़ैसला",
      quote: "“सच्चा साथी वह जो अंत तक साथ दे।”",
      clues: [
        "हमसफ़र बादशाह नहीं है।",
        "उसका नाम 'स' या 'ब' से शुरू नहीं होता।",
        "वह अनारकली के लिए जेल भी जा सकता है।",
        "उसका नाम 'द' से शुरू होता है।"
      ],
      choices: ["दानिश", "सलीम", "बाज़ बहादुर", "मुबारक"],
      answer: "दानिश",
      hint: "बुद्धिमान सलाहकार, जिसका नाम 'द' से शुरू होता है।"
    },
    {
      level: 6, title: "आख़िरी पर्दा",
      quote: "“अब तुम ही बताओ — मेरा साथी कौन है?”",
      clues: [
        "हमसफ़र शाही ख़ानदान का नहीं है।",
        "उसका नाम 'ब' से शुरू होता है।",
        "वह तलवारबाज़ी में निपुण है।",
        "उसका नाम दो शब्दों का है और पहला शब्द 'बाज़' है।"
      ],
      choices: ["बाज़ बहादुर", "दानिश", "सलीम", "मुबारक"],
      answer: "बाज़ बहादुर",
      hint: "पहला शब्द 'बाज़' है — बहादुर योद्धा।"
    }
  ];

  var state = {
    levelIndex: 0, selected: null, mistakes: 0, maxMistakes: 3,
    score: 0, hintsLeft: 3, timer: 0, timerId: null,
    eliminated: [], locked: false, started: false, soundOn: true,
    totalScore: 0
  };

  var $ = function (id) { return document.getElementById(id); };
  var els = {};

  // ---- sound ----
  var actx = null;
  function beep(freq, dur, type, vol) {
    if (!state.soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || "sine"; o.frequency.value = freq; g.gain.value = vol || 0.12;
      o.connect(g); g.connect(actx.destination);
      var now = actx.currentTime; o.start(now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.stop(now + dur);
    } catch (e) {}
  }
  function sfxSelect() { beep(620, 0.07, "square", 0.06); }
  function sfxRight()  { beep(660, 0.12, "sine", 0.13); setTimeout(function(){ beep(880, 0.16, "sine", 0.13); }, 110); }
  function sfxWrong()  { beep(160, 0.35, "sawtooth", 0.14); setTimeout(function(){ beep(120, 0.3, "sawtooth", 0.12); }, 90); }
  function sfxHint()   { beep(440, 0.1, "triangle", 0.1); setTimeout(function(){ beep(550, 0.12, "triangle", 0.1); }, 100); }
  function sfxWin()    { [523, 659, 784, 1046].forEach(function(f, i){ setTimeout(function(){ beep(f, 0.18, "sine", 0.14); }, i * 130); }); }

  function fmt(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function current() { return LEVELS[state.levelIndex]; }

  // ---- lifecycle ----
  function start() {
    state.levelIndex = 0; state.score = 0; state.totalScore = 0;
    state.started = true;
    loadLevel();
  }

  function loadLevel() {
    var lv = current();
    state.selected = null; state.mistakes = 0; state.hintsLeft = 3;
    state.eliminated = []; state.locked = false;
    state.timer = 0;
    clearInterval(state.timerId);
    state.timerId = setInterval(function () {
      state.timer++;
      els.timer.textContent = fmt(state.timer);
    }, 1000);

    els.level.textContent = lv.level;
    els.timer.textContent = fmt(0);
    els.score.textContent = state.score;
    els.mistakes.textContent = state.mistakes + " / " + state.maxMistakes;
    els.progress.style.width = ((state.levelIndex) / LEVELS.length * 100) + "%";
    els.progressTxt.textContent = "स्तर " + (state.levelIndex + 1) + " / " + LEVELS.length;
    els.quote.textContent = lv.quote;
    els.title.textContent = lv.title;
    els.hintCount.textContent = "(" + state.hintsLeft + ")";
    els.feedback.textContent = ""; els.feedback.className = "clue-feedback";

    els.clueList.innerHTML = "";
    lv.clues.forEach(function (c) {
      var li = document.createElement("li");
      li.textContent = c;
      els.clueList.appendChild(li);
    });

    els.choices.innerHTML = "";
    lv.choices.forEach(function (name) {
      var b = document.createElement("button");
      b.className = "choice";
      b.textContent = name;
      b.dataset.name = name;
      b.onclick = function () { pick(b, name); };
      els.choices.appendChild(b);
    });

    els.submit.disabled = true;
    els.submit.textContent = "उत्तर जाँचें";
  }

  function pick(btn, name) {
    if (state.locked || state.eliminated.indexOf(name) > -1) return;
    state.selected = name;
    [].forEach.call(els.choices.children, function (c) { c.classList.remove("is-selected"); });
    btn.classList.add("is-selected");
    els.submit.disabled = false;
    sfxSelect();
  }

  function submit() {
    if (state.locked || !state.selected) return;
    var lv = current();
    if (state.selected === lv.answer) {
      state.locked = true;
      sfxRight();
      var chosenBtn = [].filter.call(els.choices.children, function (c) { return c.dataset.name === state.selected; })[0];
      if (chosenBtn) chosenBtn.classList.add("is-right");
      els.feedback.className = "clue-feedback ok";
      els.feedback.textContent = "✅ सही उत्तर! अनारकली को उसका हमसफ़र मिल गया — " + lv.answer + "।";

      clearInterval(state.timerId);
      var timeBonus = Math.max(0, 60 - state.timer);
      var base = 100;
      var penalty = state.mistakes * 25;
      var hintPenalty = (3 - state.hintsLeft) * 15;
      var levelScore = Math.max(10, base + timeBonus - penalty - hintPenalty);
      state.score += levelScore;
      state.totalScore = state.score;
      els.score.textContent = state.score;

      setTimeout(nextLevel, 1600);
    } else {
      state.mistakes++;
      state.locked = true;
      sfxWrong();
      els.mistakes.textContent = state.mistakes + " / " + state.maxMistakes;
      els.mistakes.classList.remove("hit"); void els.mistakes.offsetWidth; els.mistakes.classList.add("hit");
      var chosenBtn = [].filter.call(els.choices.children, function (c) { return c.dataset.name === state.selected; })[0];
      if (chosenBtn) chosenBtn.classList.add("is-wrong");
      els.feedback.className = "clue-feedback err";
      els.feedback.textContent = "❌ ग़लत! फिर से सोचिए — सुराग़ ध्यान से पढ़ें।";

      setTimeout(function () {
        if (chosenBtn) chosenBtn.classList.remove("is-wrong", "is-selected");
        state.selected = null;
        els.submit.disabled = true;
        els.locked = false;
        state.locked = false;
        if (state.mistakes >= state.maxMistakes) {
          endLose();
        }
      }, 900);
    }
  }

  function nextLevel() {
    state.levelIndex++;
    if (state.levelIndex >= LEVELS.length) {
      endWin();
    } else {
      loadLevel();
    }
  }

  function hint() {
    if (state.locked || state.hintsLeft <= 0) return;
    state.hintsLeft--;
    els.hintCount.textContent = "(" + state.hintsLeft + ")";
    sfxHint();
    var lv = current();
    els.feedback.className = "clue-feedback hint";
    els.feedback.textContent = "💡 हिंट: " + lv.hint;

    // eliminate one wrong option automatically on hint
    var wrongs = lv.choices.filter(function (c) {
      return c !== lv.answer && state.eliminated.indexOf(c) === -1;
    });
    if (wrongs.length > 1) {
      var kill = wrongs[0];
      state.eliminated.push(kill);
      [].forEach.call(els.choices.children, function (btn) {
        if (btn.dataset.name === kill) {
          btn.disabled = true;
          var span = document.createElement("span");
          span.className = "eliminated"; span.textContent = "✕";
          btn.appendChild(span);
        }
      });
    }
  }

  function restartLevel() {
    if (state.locked) return;
    loadLevel();
  }

  // ---- end states ----
  function endWin() {
    clearInterval(state.timerId);
    sfxWin();
    if (window.App && App.showWin) {
      App.showWin(state.totalScore, "आपने सभी " + LEVELS.length + " स्तर पूरे किए!");
    } else {
      els.feedback.className = "clue-feedback ok";
      els.feedback.textContent = "🎉 विजय! अंतिम स्कोर: " + state.score;
    }
  }
  function endLose() {
    clearInterval(state.timerId);
    sfxWrong();
    if (window.App && App.showLose) {
      App.showLose(state.score);
    } else {
      els.feedback.className = "clue-feedback err";
      els.feedback.textContent = "😔 ग़लतियाँ ख़त्म! स्कोर: " + state.score;
    }
  }

  // ---- init ----
  function init() {
    if (!$("screen-clue")) return;
    els = {
      level: $("clue-level"), timer: $("clue-timer"), score: $("clue-score"),
      mistakes: $("clue-mistakes"), progress: $("clue-progress"),
      progressTxt: $("clue-progress-txt"), quote: $("clue-quote"),
      title: $("clue-title"), clueList: $("clue-list"),
      choices: $("clue-choices"), feedback: $("clue-feedback"),
      submit: $("clue-submit"), hint: $("clue-hint"),
      hintCount: $("clue-hint-count"), restart: $("clue-restart")
    };
    els.submit.onclick = submit;
    els.hint.onclick = hint;
    els.restart.onclick = restartLevel;
  }

  window.ClueGame = {
    init: init,
    start: start,
    setSound: function (on) { state.soundOn = on; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();