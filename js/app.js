(function () {
  "use strict";
  var KEY = "wittgenstein-lens-en-v1";
  var store = {
    get: function (k, d) {
      try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); return k in o ? o[k] : d; }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); o[k] = v; localStorage.setItem(KEY, JSON.stringify(o)); }
      catch (e) {}
    }
  };

  // 1. Primary-source chapters (no third-party commentary)
  var CHAPTERS = [
    {
      title: "Meaning is use",
      ref: "PI §43",
      body: "<p>The meaning of a word is not an invisible object behind it, but its use in a language-game. For a mathematical expression, asking 'what is 5?' is less informative than asking 'in which practices do we use 5, and how do we judge that we have used it correctly?'.</p><p>This proposition shifts philosophical inquiry from 'where do mathematical objects exist?' to 'how are mathematical propositions used and tested?'.</p>",
      quote: "For a large class of cases … the meaning of a word is its use in the language.",
      note: "§43 offers a methodological recommendation, not a dogmatic claim that meaning has only one source; the same expression can have different uses and criteria in different language-games."
    },
    {
      title: "Training and the grounding of rules",
      ref: "PI §185, §217",
      body: "<p>The '+2 pupil' of §185 writes 0, 2, 4, 6 up to 1000, then continues by +4; the first 500 steps coincide entirely with 'add 2 each time'. Finite observation therefore cannot uniquely determine a rule.</p><p>§217 asks: what is the difference between merely thinking that I am following a rule and genuinely following it? The answer lies not in an inner state but in training, custom, and public adjudicability.</p>",
      quote: "§201: No course of action could be determined by a rule, because every course of action can be made out to accord with the rule.",
      note: "§201 states the paradox, not the conclusion. The answer follows immediately at §202: obedience to a rule is a practice."
    },
    {
      title: "Practice, form of life, and agreement in judgement",
      ref: "PI §202, §241–242",
      body: "<p>A rule is not justified by writing a further meta-rule (which would lead to an infinite regress); it operates through shared practice. Agreement in judgement (Übereinstimmung im Urteil) is not accidental agreement of opinions but the background against which a language-game is possible.</p><p>Consequently '2+2=5 is just another rule' does not hold: within the existing arithmetic game it is false; to change the result one must rebuild the entire practice, not arbitrarily declare it true inside the same game.</p>",
      quote: "§202: Obedience to a rule is a practice. §241: Agreement in judgement, not agreement in opinions, is what is required.",
      note: "This distinguishes Wittgenstein from 'rule relativism': normativity is preserved, but its grounding shifts from transcendent objects to public practice."
    },
    {
      title: "Private language critique and surveyability",
      ref: "PI §293, §360",
      body: "<p>The 'beetle' analogy of §293 targets private sensation and private language: if 'what is in the box' cannot enter public criteria, it cannot carry the meaning of a word. Applied to mathematics, the point is that mathematical certainty does not depend on an uncheckable mental object.</p><p>§360 observes that accepting a proof typically consists in 'seeing' the wide-ranging analogies and connections between its parts — the surveyability (übersichtlich) of a proof.</p>",
      quote: "§360: What I have in mind is that a proof is a configuration whose parts stand in relations of mutual support.",
      note: "'Surveyable' does not mean 'grasped at a glance'; it is an ability acquired through training, to see structural connections as a whole."
    },
    {
      title: "The early position and the later turn",
      ref: "TLP 4.461 / PI",
      body: "<p>§4.461 of the <em>Tractatus Logico-Philosophicus</em> calls tautologies and contradictions 'saying nothing': 'Either it rains tomorrow or it does not' is always true yet conveys no empirical information. This is a judgment within the early picture theory.</p><p>The later <em>Philosophical Investigations</em> abandons the attempt to explain all language by a single 'picture/logical form' and instead describes the validity conditions of multiple language-games. Mixing the two periods produces misreadings such as 'logic is more fundamental than mathematics' or 'mathematics is merely tautology'.</p>",
      quote: "TLP 4.461: Tautologies and contradictions say nothing.",
      note: "When citing TLP 4.461, mark it explicitly as an early position; it is not Wittgenstein's final conclusion across his whole career."
    },
    {
      title: "Bibliographic facts and dates of composition",
      ref: "RFM (1937–1944; 1956)",
      body: "<p><em>Remarks on the Foundations of Mathematics</em> was written between 1937 and 1944, contemporaneous with the later work that became the <em>Investigations</em>; edited by von Wright, Rhees, and Anscombe, published by Blackwell in 1956 and revised in 1978. It is a compilation of manuscripts and remarks, not a systematic treatise.</p><p>Stating composition and publication dates accurately is a precondition for not turning historical narrative into retrospective-prophecy storytelling.</p>",
      quote: "RFM: remarks, not a treatise — written 1937–1944, published 1956.",
      note: "This page states only verifiable bibliographic facts and makes no claim that Wittgenstein 'anticipated' any modern technology."
    }
  ];

  var chapterList = document.getElementById("chapterList");
  var chapterPanel = document.getElementById("chapterPanel");
  var current = 0;
  var read = store.get("read", []);

  CHAPTERS.forEach(function (c, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chapter-btn";
    b.setAttribute("role", "tab");
    b.innerHTML = '<span class="cp-part">' + (i + 1) + '</span><span>' + c.title + '</span><span class="cp-time">' + c.ref + '</span>';
    b.addEventListener("click", function () { selectChapter(i); });
    chapterList.appendChild(b);
  });

  function selectChapter(i) {
    current = i;
    var c = CHAPTERS[i];
    chapterPanel.innerHTML =
      '<div class="cp-top"><span class="chip">Primary source ' + (i + 1) + '/' + CHAPTERS.length + '</span><span class="chip">' + c.ref + '</span></div>' +
      '<h3>' + c.title + '</h3>' + c.body +
      '<div class="quote"><span class="tag">Primary quotation</span>' + c.quote + '</div>' +
      '<div class="note"><b>Boundary note</b> · ' + c.note + '</div>';
    Array.prototype.forEach.call(chapterList.children, function (el, k) {
      el.classList.toggle("active", k === i);
      el.classList.toggle("done", read.indexOf(k) !== -1);
      el.setAttribute("aria-selected", k === i ? "true" : "false");
    });
    if (read.indexOf(i) === -1) { read.push(i); store.set("read", read); }
    Array.prototype.forEach.call(chapterList.children, function (el, k) {
      el.classList.toggle("done", read.indexOf(k) !== -1);
    });
    updateProgress();
  }

  function updateProgress() {
    var el = document.getElementById("progressPill");
    if (el) el.textContent = "Read " + read.length + " / " + CHAPTERS.length;
  }
  var pill = document.createElement("div");
  pill.className = "progress-pill";
  pill.id = "progressPill";
  chapterList.parentNode.insertBefore(pill, chapterList);
  selectChapter(0);

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" && current > 0) selectChapter(current - 1);
    if (e.key === "ArrowRight" && current < CHAPTERS.length - 1) selectChapter(current + 1);
  });

  // 2. Concept labs
  var labTabs = document.getElementById("labTabs");
  var labPanels = ["rule", "token", "pi"].map(function (k) { return document.getElementById("lab-" + k); });
  function showLab(k) {
    labPanels.forEach(function (p) { p.classList.toggle("active", p.id === "lab-" + k); p.hidden = p.id !== "lab-" + k; });
    Array.prototype.forEach.call(labTabs.children, function (b) {
      var on = b.dataset.lab === k;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(labTabs.children, function (b) {
    b.addEventListener("click", function () { showLab(b.dataset.lab); });
  });
  showLab("rule");

  var RULES = [
    { id: "A", label: "Rule A: add 2 each step", next: 12, ok: true, msg: "Consistent with 'add 2 each step'. This is the simplest continuation so far, but not the only one compatible with the terms given." },
    { id: "B", label: "Rule B: +2 until 1000, then +4", next: 12, ok: true, msg: "Its first 500 terms coincide exactly with Rule A; they diverge only at the 501st term. The first six terms cannot exclude it." },
    { id: "C", label: "Rule C: quus (x,y<57 → x+y; otherwise → 5)", next: 12, ok: true, msg: "Agrees with addition for x,y<57; it illustrates the general structure that finite samples do not uniquely determine a rule." },
    { id: "D", label: "Rule D: write 100 after the sixth term", next: 100, ok: false, msg: "This rule is also compatible with the given terms, only more complex; it reminds us that 'correct continuation' relies on shared criteria of simplicity and consistency within a practice." }
  ];
  var ruleChoices = document.getElementById("ruleChoices");
  var ruleFeedback = document.getElementById("ruleFeedback");
  RULES.forEach(function (r) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "rule-btn";
    b.textContent = r.label;
    b.addEventListener("click", function () {
      ruleFeedback.innerHTML = "<b>You chose " + r.id + "</b>: " + r.msg + " After 2, 4, 6, 8, 10, the next term under its rule is <strong>" + r.next + "</strong>.";
      ruleFeedback.className = "feedback show " + (r.ok ? "good" : "bad");
      Array.prototype.forEach.call(ruleChoices.children, function (el, k) {
        el.setAttribute("aria-pressed", RULES[k].id === r.id ? "true" : "false");
      });
    });
    ruleChoices.appendChild(b);
  });

  var tokDemo = document.getElementById("tokDemo");
  var tokFeedback = document.getElementById("tokFeedback");
  var tokDirect = document.getElementById("tokDirect");
  var tokSteps = document.getElementById("tokSteps");
  function setTokMode(mode) {
    tokDirect.setAttribute("aria-pressed", mode === "direct" ? "true" : "false");
    tokSteps.setAttribute("aria-pressed", mode === "steps" ? "true" : "false");
  }
  tokDirect.addEventListener("click", function () {
    setTokMode("direct");
    tokDemo.innerHTML = '<div class="tok-prompt">1398 × 4932 = ?</div><div class="prob-row top"><span>Emit one digit directly</span><div class="prob-bar"><i style="width:64%"></i></div><span class="prob-val">64%</span></div>'
      + '<div class="prob-row"><span>Other candidates</span><div class="prob-bar"><i style="width:36%"></i></div><span class="prob-val">36%</span></div>';
    tokFeedback.innerHTML = "Pedagogical illustration: the probability bars use fictional demonstration values and do not represent the actual output distribution of any specific model. Without intermediate steps, an answer can look plausible while being impossible to check. Try your own mental calculation, then switch to externalized steps.";
    tokFeedback.className = "feedback show";
  });
  tokSteps.addEventListener("click", function () {
    setTokMode("steps");
    tokDemo.innerHTML =
      '<div class="seq-box">1398 × 4000 = 5,592,000<br>1398 × 900 = 1,258,200<br>1398 × 30 = 41,940<br>1398 × 2 = 2,796<br><strong>Total = 6,894,936</strong></div>';
    tokFeedback.innerHTML = "Every step can be independently recomputed; the conclusion is supported by external notation rather than by the fluency of generation.";
    tokFeedback.className = "feedback show good";
  });
  tokDemo.innerHTML = '<div class="tok-prompt">1398 × 4932 = ?</div><p class="caption">Choose "Answer directly" or "Externalize steps" to begin.</p>';

  document.getElementById("piBtn").addEventListener("click", function () {
    var s = window.PI_DIGITS || "";
    var idx = s.indexOf("7777");
    if (idx < 0) return;
    document.getElementById("piBox").innerHTML = "π = 3." + s.slice(0, idx) + '<mark id="piMark">' + s.slice(idx, idx + 4) + "</mark>" + s.slice(idx + 4);
    document.getElementById("piMeta").textContent = "Result: first occurrence at decimal positions " + (idx + 1) + "–" + (idx + 4) + " (based on the first " + s.length + " digits generated independently with the Chudnovsky algorithm).";
  });

  // 3. Reflection: practices & quiz
  var PRACTICES = [
    "Pick a mathematical or statistical conclusion you recently accepted and write down its public criterion (how it could be independently recomputed).",
    "Recall one case where an explanation sounded convincing but was never verified; add recomputable steps or a tool call.",
    "Add one counterexample and boundary condition to a prompt you use often, and specify how to escalate when it fails."
  ];
  var practiceList = document.getElementById("practiceList");
  var checked = store.get("practice", []);
  PRACTICES.forEach(function (t, i) {
    var row = document.createElement("label");
    row.className = "answer-row";
    row.innerHTML = '<input type="checkbox" data-i="' + i + '"' + (checked.indexOf(i) !== -1 ? " checked" : "") + '><span>' + t + "</span>";
    row.querySelector("input").addEventListener("change", function (e) {
      checked = Array.prototype.slice.call(practiceList.querySelectorAll("input:checked")).map(function (x) { return +x.dataset.i; });
      store.set("practice", checked);
      document.getElementById("practiceFeedback").textContent = "Completed " + checked.length + " / " + PRACTICES.length + " exercises (saved locally).";
      document.getElementById("practiceFeedback").className = "feedback show";
    });
    practiceList.appendChild(row);
  });
  document.getElementById("practiceFeedback").textContent = "Completed " + checked.length + " / " + PRACTICES.length + " exercises (saved locally).";
  document.getElementById("practiceFeedback").className = "feedback show";

  var quizBox = document.getElementById("quizBox");
  var quizResult = document.getElementById("quizResult");
  var quiz = window.QUIZ || [];
  var quizMeta = window.QUIZ_META || {};
  var DIMS = Object.keys(quizMeta).length ? Object.keys(quizMeta) : ["A", "B", "C", "D"];
  var Likert = ["1 Strongly disagree", "2 Disagree", "3 Neutral", "4 Agree", "5 Strongly agree"];
  var savedQuiz = store.get("quiz", null);
  var savedAnswers = (savedQuiz && savedQuiz.answers) || null;

  quiz.forEach(function (q, i) {
    var card = document.createElement("div");
    card.className = "quiz-q";
    var d = q.d || "A";
    var opts = Likert.map(function (o, k) {
      var checkedAttr = savedAnswers && String(savedAnswers[i]) === String(k + 1) ? " checked" : "";
      return '<label><input type="radio" name="q' + i + '" value="' + (k + 1) + '"' + checkedAttr + '><span>' + o + "</span></label>";
    }).join("");
    card.innerHTML = '<div class="q-card"><span class="qt"><span class="dim-tag">' + esc(d) + "</span>" + (i + 1) + '. ' + esc(q.t)
      + '</span><div class="likert" role="radiogroup" aria-label="Item ' + (i + 1) + '">' + opts + "</div></div>";
    quizBox.appendChild(card);
  });

  function dimName(d) { return quizMeta[d] ? quizMeta[d].name : d; }

  function renderQuizResult() {
    var dims = {};
    DIMS.forEach(function (d) { dims[d] = 0; });
    var answered = 0;
    quiz.forEach(function (q, i) {
      var sel = quizBox.querySelector('input[name="q' + i + '"]:checked');
      if (!sel) return;
      answered++;
      var d = q.d || "A";
      dims[d] = (dims[d] || 0) + Number(sel.value);
    });
    if (answered < quiz.length) {
      quizResult.className = "quiz-result show";
      quizResult.innerHTML = '<div class="feedback show bad">' + (quiz.length - answered)
        + ' item(s) still unanswered. Please answer all ' + quiz.length + ' items before submitting.</div>';
      return false;
    }
    var max = Math.max.apply(null, DIMS.map(function (d) { return dims[d]; }));
    var tops = DIMS.filter(function (d) { return dims[d] === max; });
    var cells = DIMS.map(function (d) {
      return '<div class="score-cell' + (dims[d] === max ? " top" : "") + '">'
        + esc(dimName(d)) + '<b>' + dims[d] + ' / 15</b></div>';
    }).join("");
    var headline = tops.length > 1
      ? "Tied dominant tendencies: <strong>" + tops.map(dimName).map(esc).join(", ") + "</strong> (all at " + max + " points; reported as a tie, no single winner forced)"
      : "Dominant tendency: <strong>" + esc(dimName(tops[0])) + "</strong> (" + max + " points)";
    var interp = tops.map(function (d) {
      return quizMeta[d] && quizMeta[d].desc
        ? '<div class="interp"><b>' + esc(dimName(d)) + "</b>: " + esc(quizMeta[d].desc) + "</div>"
        : "";
    }).join("");
    quizResult.className = "quiz-result show";
    quizResult.innerHTML = "<b>Result</b> · " + headline
      + '<div class="score-grid">' + cells + "</div>" + interp
      + '<p class="caption">Scoring: three items per dimension, 5-point single choice summed to a maximum of 15; the highest-scoring dimension is dominant, ties are reported together. This self-assessment is a heuristic tool, not a psychological instrument; all computation runs locally and no choices are uploaded.</p>';
    store.set("quiz", {
      answers: quiz.map(function (_, i) {
        var s = quizBox.querySelector('input[name="q' + i + '"]:checked');
        return s ? Number(s.value) : null;
      }),
      dims: dims
    });
    return true;
  }

  document.getElementById("quizSubmit").addEventListener("click", renderQuizResult);
  document.getElementById("quizReset").addEventListener("click", function () {
    Array.prototype.forEach.call(quizBox.querySelectorAll("input:checked"), function (el) { el.checked = false; });
    quizResult.className = "quiz-result";
    quizResult.innerHTML = "";
    store.set("quiz", null);
  });
  if (savedQuiz && savedQuiz.dims) renderQuizResult();

  // 4. AI manual
  var manualTabs = document.getElementById("manualTabs");
  var manualPanel = document.getElementById("manualPanel");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>]/g, function (c) { return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"; }); }
  function renderPrinciples(arr) {
    return '<div class="principles">' + arr.map(function (x) {
      return '<div class="principle"><h3>' + esc(x.name) + '</h3><p class="caption">' + esc(x.concept || "") + " · " + esc(x.one || "") + "</p>" +
        '<p><b>Scenario</b> · ' + esc(x.scene || "") + "</p><p><b>Action</b> · " + esc(x.action || "") + "</p>" +
        '<p class="caption"><b>Criterion</b> · ' + esc(x.criteria || "") + "</p>" +
        '<p class="caption"><b>Failure mode</b> · ' + esc(x.fail || "") + "</p>" +
        '<p class="caption"><b>Counterexample</b> · ' + esc(x.counter || "") + "</p></div>";
    }).join("") + "</div>";
  }
  function renderAnti(arr) {
    return '<div class="anti">' + arr.map(function (x) {
      return '<div class="anti-card"><h3>' + esc(x.name) + '</h3><p><b>Why it is dangerous</b> · ' + esc(x.why || "") + '</p><p><b>Better practice</b> · ' + esc(x.better || "") + "</p></div>";
    }).join("") + "</div>";
  }
  function renderCases(arr) {
    return '<div class="verify-grid">' + arr.map(function (x) {
      return '<div class="case"><h3>' + esc(x.title) + '</h3><p>' + esc(x.body) + '</p><div class="verdict">' + esc(x.verdict || "") + "</div></div>";
    }).join("") + "</div>";
  }
  function renderTimeline(items) {
    return '<div class="timeline">' + items.map(function (t) {
      return '<div class="layer"><span class="chip">' + esc(t.when || "") + '</span> <span class="flag">' + esc(t.flag || "") + '</span> <span>' + (t.what || "") + "</span></div>";
    }).join("") + "</div>";
  }
  function renderManual(k) {
    if (k === "use") manualPanel.innerHTML = renderPrinciples(window.USE_PRINCIPLES || []);
    else if (k === "dev") manualPanel.innerHTML = renderPrinciples(window.DEV_PRINCIPLES || []);
    else if (k === "anti") manualPanel.innerHTML = renderAnti(window.ANTI || []);
    else if (k === "cases") manualPanel.innerHTML = renderCases(window.CASES || []);
    else if (k === "timeline") manualPanel.innerHTML = renderTimeline(window.TIMELINE || []);
    manualPanel.classList.add("active");
    Array.prototype.forEach.call(manualTabs.children, function (b) {
      var on = b.dataset.mtab === k;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(manualTabs.children, function (b) {
    b.addEventListener("click", function () { renderManual(b.dataset.mtab); });
  });
  renderManual("use");
  document.getElementById("timelineList").innerHTML = renderTimeline(window.TIMELINE || []);

  // 5. Assets
  document.getElementById("skillPreview").textContent = window.SKILL_MD || "";
  function copyText(text, statusEl, msg) {
    function done() {
      statusEl.textContent = msg;
      statusEl.className = "copy-status show";
      setTimeout(function () { statusEl.textContent = ""; statusEl.className = "copy-status"; }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  }
  document.getElementById("copySkill").addEventListener("click", function () {
    copyText(window.SKILL_MD || "", document.getElementById("copyStatus"), "Copied full SKILL.md");
  });
  document.getElementById("copyRole").addEventListener("click", function () {
    copyText(document.getElementById("rolePrompt").textContent, document.getElementById("copyStatus"), "Copied role prompt");
  });

  // 6. Theme & back to top
  var themeBtn = document.getElementById("themeBtn");
  var theme = store.get("theme", "light");
  function applyTheme(t) { document.documentElement.dataset.theme = t; store.set("theme", t); }
  applyTheme(theme);
  themeBtn.addEventListener("click", function () { applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); });
  var toTop = document.getElementById("toTop");
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  function updateToTop() { toTop.classList.toggle("show", window.scrollY > 500); }
  window.addEventListener("scroll", updateToTop, { passive: true });
  updateToTop();
})();
