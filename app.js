// TOEFL 60-Day Sprint (2026 Format) — App Logic

const STORAGE_KEY = "toefl60_state_v2";

const DEFAULT_STATE = {
  theme: "light",
  completedTasks: {},    // { "d1-0": true }
  knownVocab: {},        // { "v1": true }
  mockLogs: [],          // [{ date, r, l, w, s, band, legacy, note }]
  writingDrafts: {},     // { "email-0": "..." }
  listeningAnswers: {},  // { "lr_q1_q0": true }
  placement: {
    currentTier: 1,
    inProgress: {},
    history: [],
    weakSkills: {},
    remediationDone: {}
  },
  selectedDay: null
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    // Migrate user progress from v1 while upgrading default theme to Warm Study Paper
    const legacy = localStorage.getItem("toefl60_state_v1");
    if (legacy) {
      const parsed = JSON.parse(legacy);
      return {
        ...structuredClone(DEFAULT_STATE),
        completedTasks: parsed.completedTasks || {},
        knownVocab: parsed.knownVocab || {},
        mockLogs: parsed.mockLogs || [],
        writingDrafts: parsed.writingDrafts || {},
        theme: "light"
      };
    }
    return structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(skipCloud = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Storage full or blocked", e);
  }
  if (!skipCloud && window.__cloudSync && typeof window.__cloudSync.push === "function") {
    window.__cloudSync.push();
  }
}

function applyRemoteState(remote) {
  if (!remote || typeof remote !== "object") return;
  state = {
    ...structuredClone(DEFAULT_STATE),
    theme: remote.theme === "dark" ? "dark" : "light",
    completedTasks: remote.completedTasks || {},
    knownVocab: remote.knownVocab || {},
    listeningAnswers: remote.listeningAnswers || {},
    mockLogs: Array.isArray(remote.mockLogs) ? remote.mockLogs : [],
    writingDrafts: remote.writingDrafts || {},
    placement: (remote.placement && typeof remote.placement === "object")
      ? {
          currentTier: remote.placement.currentTier || 1,
          inProgress: remote.placement.inProgress || {},
          history: Array.isArray(remote.placement.history) ? remote.placement.history : [],
          weakSkills: remote.placement.weakSkills || {},
          remediationDone: remote.placement.remediationDone || {}
        }
      : structuredClone(DEFAULT_STATE.placement),
    selectedDay: (Number.isInteger(remote.selectedDay) && remote.selectedDay >= 1 && remote.selectedDay <= 60)
      ? remote.selectedDay
      : null
  };
  saveState(true);
  applyTheme();
  activeDay = state.selectedDay || getResumeLessonNum();
  renderTodayCard();
  renderPlanGrid(currentPhaseFilter);
  renderVocab(currentVocabCat);
  renderMockLogs();
  if (typeof renderListeningView === "function") renderListeningView();
  if (typeof renderWritingLab === "function") renderWritingLab();
  if (typeof renderPlacementPanel === "function") renderPlacementPanel();
  updateStatsUI();
}

window.__toeflApp = {
  getState: () => state,
  applyRemoteState,
  switchTab,
  showToast
};

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

// ---------- Self-Paced Resume & Exam Countdown ----------
function isLessonComplete(lessonNum) {
  const obj = PLAN_60_DAYS[lessonNum - 1];
  if (!obj) return false;
  return obj.tasks.every((_, i) => !!state.completedTasks[`d${obj.day}-${i}`]);
}

function getResumeLessonNum() {
  for (let i = 1; i <= PLAN_60_DAYS.length; i++) {
    if (!isLessonComplete(i)) return i;
  }
  return PLAN_60_DAYS.length;
}

function getDaysUntilExam() {
  const exam = new Date(2027, 1, 28); // Feb 28, 2027
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.ceil((exam - todayMidnight) / 86400000));
}

// ---------- Theme ----------
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const dBtn = document.getElementById("theme-toggle-desktop");
  const mBtn = document.getElementById("theme-toggle-mobile");
  if (state.theme === "dark") {
    dBtn.textContent = "Gündüz Modu (Kağıt)";
    mBtn.textContent = "Gündüz";
  } else {
    dBtn.textContent = "Gece Modu";
    mBtn.textContent = "Gece";
  }
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
}

// ---------- Navigation ----------
function switchTab(tabId) {
  if (typeof stopListeningAudio === "function") stopListeningAudio();
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-item, .bottom-nav-item").forEach(b => b.classList.remove("active"));
  const target = document.getElementById(`tab-${tabId}`);
  if (target) target.classList.add("active");
  document.querySelectorAll(`[data-tab="${tabId}"]`).forEach(b => b.classList.add("active"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Stats & Progress ----------
function computeProgress() {
  let totalTasks = 0;
  let doneTasks = 0;
  let doneDays = 0;
  let streak = 0;
  let currentRun = 0;

  PLAN_60_DAYS.forEach(d => {
    let dayDone = true;
    d.tasks.forEach((_, i) => {
      totalTasks++;
      if (state.completedTasks[`d${d.day}-${i}`]) {
        doneTasks++;
      } else {
        dayDone = false;
      }
    });
    if (dayDone) {
      doneDays++;
      currentRun++;
      if (currentRun > streak) streak = currentRun;
    } else {
      currentRun = 0;
    }
  });

  const vocabKnown = Object.values(state.knownVocab).filter(Boolean).length;
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
  return { totalTasks, doneTasks, doneDays, streak, vocabKnown, pct };
}

function updateStatsUI() {
  const daysLeft = getDaysUntilExam();
  const { doneTasks, doneDays, vocabKnown, pct } = computeProgress();

  document.getElementById("sidebar-countdown").textContent = `${daysLeft} gün`;
  document.getElementById("mobile-countdown").textContent = `28 Şub 2027'ye ${daysLeft} gün`;
  document.getElementById("sidebar-progress-bar").style.width = `${pct}%`;
  document.getElementById("sidebar-completed-text").textContent = `${doneDays} / 60 ders tamamlandı`;
  document.getElementById("sidebar-percent-text").textContent = `%${pct}`;

  document.getElementById("stat-days-left").textContent = daysLeft;
  document.getElementById("stat-tasks-done").textContent = doneTasks;
  document.getElementById("stat-streak").textContent = `${doneDays}/60`;
  document.getElementById("stat-vocab-known").textContent = `${vocabKnown}/${VOCAB_CARDS.length}`;
}

// ---------- Dashboard: Self-Paced Current Lesson ----------
let activeDay = state.selectedDay || getResumeLessonNum();

function renderTodayCard() {
  const dayObj = PLAN_60_DAYS[activeDay - 1];
  const phaseObj = PHASES.find(p => p.id === dayObj.phase);
  const lessonDone = isLessonComplete(dayObj.day);
  const resumeNum = getResumeLessonNum();

  document.getElementById("today-card-title").textContent = `Ders ${dayObj.day}: ${dayObj.focus}`;
  document.getElementById("today-card-sub").textContent = dayObj.date;

  document.getElementById("today-phase-row").innerHTML = `
    <span class="pill pill-accent">${phaseObj.name}</span>
    <span class="pill">${lessonDone ? "Tamamlandı" : `Kaldığın yer: Ders ${resumeNum}`}</span>
  `;

  const listEl = document.getElementById("today-checklist");
  listEl.innerHTML = "";

  // Inject adaptive remediation tasks fed by the user's Placement Test mistakes!
  if (typeof getAdaptiveTasksForLesson === "function") {
    const adaptiveTasks = getAdaptiveTasksForLesson(dayObj.day);
    if (adaptiveTasks.length > 0) {
      const remHeader = document.createElement("div");
      remHeader.className = "adaptive-feed-label";
      remHeader.textContent = "Seviye Testi Hatalarına Göre Bu Derse Eklenen Telafi Görevleri";
      listEl.appendChild(remHeader);

      adaptiveTasks.forEach((rt) => {
        const row = document.createElement("div");
        row.className = `task-item adaptive-task ${rt.done ? "done" : ""}`;
        row.innerHTML = `
          <input type="checkbox" class="task-check" ${rt.done ? "checked" : ""} />
          <div style="flex:1">
            <div class="task-text"><span class="task-tag warm-tag">${rt.tag}</span>${rt.text}</div>
            <div class="task-time">Tahmini süre: ${rt.mins} • Hedef: ${rt.skillLabel}</div>
          </div>
          <button class="btn btn-secondary btn-sm rem-jump-btn">Çalış →</button>
        `;
        row.querySelector("input").addEventListener("change", (e) => {
          toggleAdaptiveTask(rt.key, e.target.checked);
          renderTodayCard();
        });
        row.querySelector(".rem-jump-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          jumpToDrillTarget(rt.drillTarget);
        });
        listEl.appendChild(row);
      });
    }
  }

  dayObj.tasks.forEach((task, idx) => {
    const key = `d${dayObj.day}-${idx}`;
    const isDone = !!state.completedTasks[key];

    const label = document.createElement("label");
    label.className = `task-item ${isDone ? "done" : ""}`;
    label.innerHTML = `
      <input type="checkbox" class="task-check" ${isDone ? "checked" : ""} />
      <div>
        <div class="task-text"><span class="task-tag">${task.tag}</span>${task.text}</div>
        <div class="task-time">Tahmini süre: ${task.mins}</div>
      </div>
    `;
    label.querySelector("input").addEventListener("change", (e) => {
      state.completedTasks[key] = e.target.checked;
      saveState();
      renderTodayCard();
      renderPlanGrid(currentPhaseFilter);
      updateStatsUI();
    });
    listEl.appendChild(label);
  });

  if (lessonDone && dayObj.day < 60) {
    const nextBanner = document.createElement("div");
    nextBanner.className = "lesson-done-banner";
    nextBanner.innerHTML = `
      <span><strong>Ders ${dayObj.day} bitti.</strong> Vaktin varsa hemen sonraki derse geçebilirsin.</span>
      <button class="btn btn-primary btn-sm" id="advance-next-lesson-btn">Ders ${dayObj.day + 1}'e Geç →</button>
    `;
    nextBanner.querySelector("button").addEventListener("click", () => {
      activeDay = dayObj.day + 1;
      state.selectedDay = activeDay;
      saveState();
      renderTodayCard();
      showToast(`Ders ${activeDay} açıldı. Kolay gelsin!`);
    });
    listEl.appendChild(nextBanner);
  }

  document.getElementById("today-tip").innerHTML = `<strong>Ders Notu:</strong> ${dayObj.tip}`;
}

// ---------- Pomodoro Timer ----------
let pomoTotal = 50 * 60;
let pomoLeft = pomoTotal;
let pomoInterval = null;

function renderPomo() {
  const m = String(Math.floor(pomoLeft / 60)).padStart(2, "0");
  const s = String(pomoLeft % 60).padStart(2, "0");
  document.getElementById("pomo-display").textContent = `${m}:${s}`;
}

function initPomodoro() {
  document.querySelectorAll("[data-pomo]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearInterval(pomoInterval);
      pomoInterval = null;
      document.getElementById("pomo-start").textContent = "Başlat";
      document.querySelectorAll("[data-pomo]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      pomoTotal = Number(btn.dataset.pomo) * 60;
      pomoLeft = pomoTotal;
      renderPomo();
    });
  });

  document.getElementById("pomo-start").addEventListener("click", () => {
    if (pomoInterval) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      document.getElementById("pomo-start").textContent = "Devam Et";
      return;
    }
    document.getElementById("pomo-start").textContent = "Duraklat";
    pomoInterval = setInterval(() => {
      pomoLeft--;
      renderPomo();
      if (pomoLeft <= 0) {
        clearInterval(pomoInterval);
        pomoInterval = null;
        document.getElementById("pomo-start").textContent = "Başlat";
        showToast("🎉 Süre doldu! Harika odaklandın, kısa bir mola ver.");
      }
    }, 1000);
  });

  document.getElementById("pomo-reset").addEventListener("click", () => {
    clearInterval(pomoInterval);
    pomoInterval = null;
    pomoLeft = pomoTotal;
    document.getElementById("pomo-start").textContent = "Başlat";
    renderPomo();
  });
}

// ---------- 60-Day Full Plan ----------
let currentPhaseFilter = "all";

function renderPhaseOverview() {
  const wrap = document.getElementById("phase-overview");
  wrap.innerHTML = PHASES.map(p => `
    <div class="phase-card">
      <span class="pill pill-accent">${p.days}</span>
      <h3>${p.name}</h3>
      <p class="muted sm">${p.goal}</p>
    </div>
  `).join("");
}

function renderPlanGrid(phaseFilter = "all") {
  currentPhaseFilter = phaseFilter;
  const grid = document.getElementById("days-grid");
  grid.innerHTML = "";

  const filtered = phaseFilter === "all"
    ? PLAN_60_DAYS
    : PLAN_60_DAYS.filter(d => String(d.phase) === String(phaseFilter));

  filtered.forEach(dayObj => {
    const doneCount = dayObj.tasks.filter((_, i) => state.completedTasks[`d${dayObj.day}-${i}`]).length;
    const allDone = doneCount === dayObj.tasks.length;

    const card = document.createElement("div");
    card.className = `day-card ${allDone ? "all-done" : ""}`;
    card.innerHTML = `
      <div class="day-card-head">
        <div>
          <span class="pill ${allDone ? "pill-success" : "pill-accent"}">Ders ${dayObj.day} • ${doneCount}/${dayObj.tasks.length}</span>
          <div class="muted sm" style="margin-top:4px">${allDone ? "Tamamlandı" : dayObj.date}</div>
        </div>
        <button class="btn btn-ghost btn-sm open-day-btn">Çalış</button>
      </div>
      <h3>${dayObj.focus}</h3>
      <div class="day-card-tasks"></div>
    `;

    card.querySelector(".open-day-btn").addEventListener("click", () => {
      activeDay = dayObj.day;
      state.selectedDay = activeDay;
      saveState();
      renderTodayCard();
      switchTab("dashboard");
    });

    const tasksWrap = card.querySelector(".day-card-tasks");
    dayObj.tasks.forEach((t, idx) => {
      const key = `d${dayObj.day}-${idx}`;
      const checked = !!state.completedTasks[key];
      const row = document.createElement("label");
      row.className = `mini-task-row ${checked ? "done" : ""}`;
      row.innerHTML = `
        <input type="checkbox" ${checked ? "checked" : ""} />
        <span><strong>${t.tag}:</strong> ${t.text}</span>
      `;
      row.querySelector("input").addEventListener("change", (e) => {
        state.completedTasks[key] = e.target.checked;
        saveState();
        renderPlanGrid(currentPhaseFilter);
        renderTodayCard();
        updateStatsUI();
      });
      tasksWrap.appendChild(row);
    });

    grid.appendChild(card);
  });
}

// ---------- Hacks & Templates ----------
function renderHacks(filter = "all") {
  const container = document.getElementById("hacks-container");
  container.innerHTML = "";
  const items = filter === "all" ? HACKS_DATA : HACKS_DATA.filter(h => h.category === filter);

  items.forEach(h => {
    const card = document.createElement("div");
    card.className = "hack-card";
    let html = `
      <span class="pill pill-accent">${h.badge}</span>
      <h2 style="margin-top:6px">${h.title}</h2>
      <ul class="hack-list">
        ${h.points.map(p => `<li>${p}</li>`).join("")}
      </ul>
    `;

    if (h.templates) {
      h.templates.forEach((tpl, i) => {
        html += `
          <div class="template-box">
            <div class="template-head">
              <strong>${tpl.title}</strong>
              <button class="btn btn-secondary btn-sm copy-tpl-btn" data-code-idx="${i}">Kopyala</button>
            </div>
            <pre class="template-pre"></pre>
          </div>
        `;
      });
    }

    card.innerHTML = html;
    if (h.templates) {
      const pres = card.querySelectorAll(".template-pre");
      const btns = card.querySelectorAll(".copy-tpl-btn");
      h.templates.forEach((tpl, i) => {
        pres[i].textContent = tpl.code;
        btns[i].addEventListener("click", () => {
          navigator.clipboard?.writeText(tpl.code);
          showToast("Şablon panoya kopyalandı.");
        });
      });
    }
    container.appendChild(card);
  });
}

// ---------- DRILL 1: Complete the Words ----------
let cwIdx = 0;

function renderCompleteWords() {
  const item = COMPLETE_WORDS_DRILLS[cwIdx];
  document.getElementById("cw-counter").textContent = `${cwIdx + 1} / ${COMPLETE_WORDS_DRILLS.length}`;
  document.getElementById("cw-topic").textContent = item.topic;
  const passageEl = document.getElementById("cw-passage");
  passageEl.innerHTML = "";

  const introSpan = document.createElement("span");
  introSpan.textContent = item.intro + " ";
  passageEl.appendChild(introSpan);

  let gapNum = 0;
  item.tokens.forEach(tok => {
    if (typeof tok === "string") {
      passageEl.appendChild(document.createTextNode(tok));
    } else {
      const wrap = document.createElement("span");
      wrap.className = "cw-gap-wrap";
      const pre = document.createElement("strong");
      pre.textContent = tok.pre;
      const inp = document.createElement("input");
      inp.type = "text";
      inp.className = "cw-input";
      inp.autocomplete = "off";
      inp.autocapitalize = "none";
      inp.spellcheck = false;
      inp.dataset.ans = tok.ans;
      inp.dataset.idx = gapNum++;
      inp.placeholder = "_".repeat(Math.min(5, tok.ans.length));
      inp.style.width = `${Math.max(46, tok.ans.length * 11 + 16)}px`;
      wrap.appendChild(pre);
      wrap.appendChild(inp);
      passageEl.appendChild(wrap);
    }
  });

  const fb = document.getElementById("cw-feedback");
  fb.className = "feedback-banner";
  fb.textContent = "";
}

function initCompleteWords() {
  renderCompleteWords();
  document.getElementById("cw-prev").addEventListener("click", () => {
    cwIdx = (cwIdx - 1 + COMPLETE_WORDS_DRILLS.length) % COMPLETE_WORDS_DRILLS.length;
    renderCompleteWords();
  });
  document.getElementById("cw-next").addEventListener("click", () => {
    cwIdx = (cwIdx + 1) % COMPLETE_WORDS_DRILLS.length;
    renderCompleteWords();
  });
  document.getElementById("cw-check").addEventListener("click", () => {
    const inputs = document.querySelectorAll("#cw-passage .cw-input");
    let correct = 0;
    inputs.forEach(inp => {
      const val = inp.value.trim().toLowerCase();
      const ans = inp.dataset.ans.toLowerCase();
      inp.classList.remove("correct", "wrong");
      if (val === ans) {
        inp.classList.add("correct");
        correct++;
      } else {
        inp.classList.add("wrong");
      }
    });
    const fb = document.getElementById("cw-feedback");
    fb.className = `feedback-banner show ${correct === inputs.length ? "ok" : "err"}`;
    fb.textContent = correct === inputs.length
      ? `Tam isabet: ${correct} / ${inputs.length} doğru.`
      : `Sonuç: ${correct} / ${inputs.length} doğru. Kırmızı boşlukları tekrar dene veya "1 Harf İpucu"nu kullan.`;
  });
  document.getElementById("cw-hint").addEventListener("click", () => {
    const inputs = Array.from(document.querySelectorAll("#cw-passage .cw-input"));
    const target = inputs.find(i => i.value.trim().toLowerCase() !== i.dataset.ans.toLowerCase());
    if (!target) {
      showToast("Tüm boşluklar zaten doğru!");
      return;
    }
    const ans = target.dataset.ans;
    const cur = target.value.trim();
    target.value = ans.slice(0, Math.min(ans.length, cur.length + 1));
    target.focus();
  });
  document.getElementById("cw-reveal").addEventListener("click", () => {
    document.querySelectorAll("#cw-passage .cw-input").forEach(inp => {
      inp.value = inp.dataset.ans;
      inp.classList.remove("wrong");
      inp.classList.add("correct");
    });
  });
  document.getElementById("cw-reset").addEventListener("click", renderCompleteWords);
}

// ---------- DRILL 2: Build a Sentence ----------
let bsIdx = 0;
let bsSelected = [];
let bsShuffled = [];
let bsTimerInterval = null;
let bsSecs = 41;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderBuildSentence(reshuffle = true) {
  const item = BUILD_SENTENCE_DRILLS[bsIdx];
  document.getElementById("bs-counter").textContent = `${bsIdx + 1} / ${BUILD_SENTENCE_DRILLS.length}`;
  document.getElementById("bs-prompt").innerHTML = `
    <div>${item.speakerA}</div>
    <div style="margin-top:6px; font-weight:700; color: var(--accent-hover)">${item.prefix} _________ .</div>
  `;

  if (reshuffle) {
    bsSelected = [];
    bsShuffled = shuffle([...item.correct, item.distractor]).map((word, idx) => ({ id: idx, word }));
    clearInterval(bsTimerInterval);
    bsSecs = 41;
    document.getElementById("bs-timer").textContent = "41 sn";
  }

  const ansZone = document.getElementById("bs-answer-zone");
  ansZone.innerHTML = "";
  if (bsSelected.length === 0) {
    ansZone.innerHTML = `<span class="placeholder-text">Aşağıdaki kelimelere sırayla tıkla (1 kelime dışarıda kalmalı)...</span>`;
  } else {
    bsSelected.forEach((tileObj, pos) => {
      const btn = document.createElement("button");
      btn.className = "word-tile placed";
      btn.textContent = tileObj.word;
      btn.title = "Çıkarmak için tıkla";
      btn.addEventListener("click", () => {
        bsSelected.splice(pos, 1);
        renderBuildSentence(false);
      });
      ansZone.appendChild(btn);
    });
  }

  const bank = document.getElementById("bs-word-bank");
  bank.innerHTML = "";
  const usedIds = new Set(bsSelected.map(s => s.id));
  bsShuffled.forEach(tileObj => {
    const btn = document.createElement("button");
    btn.className = `word-tile ${usedIds.has(tileObj.id) ? "used" : ""}`;
    btn.textContent = tileObj.word;
    btn.addEventListener("click", () => {
      bsSelected.push(tileObj);
      renderBuildSentence(false);
    });
    bank.appendChild(btn);
  });

  if (reshuffle) {
    const fb = document.getElementById("bs-feedback");
    fb.className = "feedback-banner";
    fb.textContent = "";
  }
}

function initBuildSentence() {
  renderBuildSentence(true);
  document.getElementById("bs-prev").addEventListener("click", () => {
    bsIdx = (bsIdx - 1 + BUILD_SENTENCE_DRILLS.length) % BUILD_SENTENCE_DRILLS.length;
    renderBuildSentence(true);
  });
  document.getElementById("bs-next").addEventListener("click", () => {
    bsIdx = (bsIdx + 1) % BUILD_SENTENCE_DRILLS.length;
    renderBuildSentence(true);
  });
  document.getElementById("bs-clear").addEventListener("click", () => {
    bsSelected = [];
    renderBuildSentence(false);
  });
  document.getElementById("bs-check").addEventListener("click", () => {
    const item = BUILD_SENTENCE_DRILLS[bsIdx];
    const userSent = bsSelected.map(x => x.word).join(" ");
    const targetSent = item.correct.join(" ");
    const fb = document.getElementById("bs-feedback");
    if (userSent === targetSent) {
      fb.className = "feedback-banner show ok";
      fb.innerHTML = `<strong>Doğru.</strong> ${item.prefix}<strong>${targetSent}.</strong><br/>Açıklama: ${item.explanation}`;
    } else {
      fb.className = "feedback-banner show err";
      fb.innerHTML = `Henüz tam değil. Fazla kelimeyi (çeldiriciyi) dışarıda bıraktığından ve özne-fiil sırasından emin ol.`;
    }
  });
  document.getElementById("bs-reveal").addEventListener("click", () => {
    const item = BUILD_SENTENCE_DRILLS[bsIdx];
    const fb = document.getElementById("bs-feedback");
    fb.className = "feedback-banner show ok";
    fb.innerHTML = `<strong>Doğru Cümle:</strong> ${item.prefix}<strong>${item.correct.join(" ")}.</strong><br/>Çeldirici: <code>${item.distractor}</code> — ${item.explanation}`;
  });
  document.getElementById("bs-start-timer").addEventListener("click", () => {
    clearInterval(bsTimerInterval);
    bsSecs = 41;
    document.getElementById("bs-timer").textContent = `${bsSecs} sn`;
    bsTimerInterval = setInterval(() => {
      bsSecs--;
      document.getElementById("bs-timer").textContent = `${bsSecs} sn`;
      if (bsSecs <= 0) {
        clearInterval(bsTimerInterval);
        showToast("41 saniye doldu. Gerçek sınavda sonraki soruya geç.");
      }
    }, 1000);
  });
}

// ---------- TTS & Mic Recorder Helper ----------
function speakEnglish(text, lang = "en-US", rate = 0.95) {
  if (!("speechSynthesis" in window)) {
    showToast("Tarayıcın sesli okuma desteklemiyor.");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = Number(rate) || 0.95;
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find(v => v.lang.toLowerCase().startsWith(lang.toLowerCase()))
    || voices.find(v => v.lang.toLowerCase().startsWith("en"));
  if (match) u.voice = match;
  window.speechSynthesis.speak(u);
}

let activeRecorder = null;
let recordedChunks = [];

async function toggleMicRecording(btnEl, wrapEl) {
  if (activeRecorder && activeRecorder.state === "recording") {
    activeRecorder.stop();
    btnEl.textContent = "Sesimi Kaydet & Dinle";
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    showToast("Bu tarayıcıda mikrofon kaydı desteklenmiyor (HTTPS gerekir).");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    activeRecorder = new MediaRecorder(stream);
    activeRecorder.ondataavailable = e => { if (e.data.size > 0) recordedChunks.push(e.data); };
    activeRecorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(recordedChunks, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      wrapEl.innerHTML = `<audio controls src="${url}"></audio>`;
      showToast("Kayıt hazır. Dinleyip akıcılığını kontrol et.");
    };
    activeRecorder.start();
    btnEl.textContent = "Kaydı Durdur";
    showToast("Kayıt başladı, şimdi konuşabilirsin.");
  } catch {
    showToast("Mikrofon izni verilmedi veya HTTPS bağlantısı gerekiyor.");
  }
}

// ---------- DRILL 3: Listen & Repeat ----------
let lrIdx = 0;
let lrTextVisible = false;

function renderListenRepeat() {
  const item = LISTEN_REPEAT_DRILLS[lrIdx];
  lrTextVisible = false;
  document.getElementById("lr-counter").textContent = `${lrIdx + 1} / ${LISTEN_REPEAT_DRILLS.length}`;
  document.getElementById("lr-level-badge").textContent = item.level;
  document.getElementById("lr-context").textContent = `Sahne: ${item.context}`;
  const textEl = document.getElementById("lr-text");
  textEl.className = "lr-text-box hidden-text";
  textEl.textContent = 'Önce dinleyip tekrar et! Metni kontrol etmek için "Metni Göster"e bas.';
  document.getElementById("lr-chunks").textContent = "";
  document.getElementById("lr-audio-wrap").innerHTML = "";
}

function initListenRepeat() {
  renderListenRepeat();
  document.getElementById("lr-prev").addEventListener("click", () => {
    lrIdx = (lrIdx - 1 + LISTEN_REPEAT_DRILLS.length) % LISTEN_REPEAT_DRILLS.length;
    renderListenRepeat();
  });
  document.getElementById("lr-next").addEventListener("click", () => {
    lrIdx = (lrIdx + 1) % LISTEN_REPEAT_DRILLS.length;
    renderListenRepeat();
  });
  document.getElementById("lr-play").addEventListener("click", () => {
    const item = LISTEN_REPEAT_DRILLS[lrIdx];
    const rate = document.getElementById("lr-rate").value;
    const accent = document.getElementById("lr-accent").value;
    speakEnglish(item.text, accent, rate);
  });
  document.getElementById("lr-toggle-text").addEventListener("click", () => {
    const item = LISTEN_REPEAT_DRILLS[lrIdx];
    lrTextVisible = !lrTextVisible;
    const textEl = document.getElementById("lr-text");
    if (lrTextVisible) {
      textEl.className = "lr-text-box";
      textEl.textContent = item.text;
      document.getElementById("lr-chunks").textContent = `Öbek Bölümü: ${item.chunks}`;
    } else {
      textEl.className = "lr-text-box hidden-text";
      textEl.textContent = 'Önce dinleyip tekrar et! Metni kontrol etmek için "Metni Göster"e bas.';
      document.getElementById("lr-chunks").textContent = "";
    }
  });
  document.getElementById("lr-record").addEventListener("click", (e) => {
    toggleMicRecording(e.currentTarget, document.getElementById("lr-audio-wrap"));
  });
}

// ---------- DRILL 4: Speaking Interview ----------
let ivIdx = 0;
let ivTimer = null;
let ivSecs = 45;

function renderInterview() {
  clearInterval(ivTimer);
  ivSecs = 45;
  const item = INTERVIEW_DRILLS[ivIdx];
  document.getElementById("iv-counter").textContent = `${ivIdx + 1} / ${INTERVIEW_DRILLS.length}`;
  document.getElementById("iv-category").textContent = item.category;
  document.getElementById("iv-question").textContent = item.q;
  document.getElementById("iv-tr").textContent = item.tr;
  document.getElementById("iv-timer").textContent = "00:45";
  const sample = document.getElementById("iv-sample");
  sample.classList.add("hidden");
  sample.innerHTML = `<strong>Örnek C1 Cevabı (~45 sn)</strong><p style="margin-top:6px">${item.sample}</p>`;
  document.getElementById("iv-audio-wrap").innerHTML = "";
}

function initInterview() {
  renderInterview();
  document.getElementById("iv-prev").addEventListener("click", () => {
    ivIdx = (ivIdx - 1 + INTERVIEW_DRILLS.length) % INTERVIEW_DRILLS.length;
    renderInterview();
  });
  document.getElementById("iv-next").addEventListener("click", () => {
    ivIdx = (ivIdx + 1) % INTERVIEW_DRILLS.length;
    renderInterview();
  });
  document.getElementById("iv-play-start").addEventListener("click", () => {
    const item = INTERVIEW_DRILLS[ivIdx];
    speakEnglish(item.q, "en-US", 0.95);
    clearInterval(ivTimer);
    ivSecs = 45;
    document.getElementById("iv-timer").textContent = "00:45";
    ivTimer = setInterval(() => {
      ivSecs--;
      document.getElementById("iv-timer").textContent = `00:${String(ivSecs).padStart(2, "0")}`;
      if (ivSecs <= 0) {
        clearInterval(ivTimer);
        showToast("⏱ 45 saniye doldu! Örnek C1 cevabıyla kendi cevabını kıyasla.");
      }
    }, 1000);
  });
  document.getElementById("iv-reset").addEventListener("click", () => {
    clearInterval(ivTimer);
    ivSecs = 45;
    document.getElementById("iv-timer").textContent = "00:45";
  });
  document.getElementById("iv-toggle-sample").addEventListener("click", () => {
    document.getElementById("iv-sample").classList.toggle("hidden");
  });
  document.getElementById("iv-record").addEventListener("click", (e) => {
    toggleMicRecording(e.currentTarget, document.getElementById("iv-audio-wrap"));
  });
}

// ---------- DRILL 5: Writing Lab ----------
let wlType = "email";
let wlPromptIdx = 0;
let wlTimer = null;
let wlSecs = 7 * 60;

function updateWordCount() {
  const txt = document.getElementById("wl-editor").value.trim();
  const words = txt ? txt.split(/\s+/).length : 0;
  document.getElementById("wl-word-count").textContent = `${words} kelime`;

  const targetMin = wlType === "email" ? 90 : 120;
  const hasConnector = /\b(however|therefore|consequently|furthermore|although|while|additionally|nevertheless)\b/i.test(txt);
  const checklist = document.getElementById("wl-checklist");
  checklist.innerHTML = `
    <span class="pill ${words >= targetMin ? "pill-success" : ""}">${words >= targetMin ? "Tamam:" : "Hedef:"} ${targetMin}+ kelime</span>
    <span class="pill ${hasConnector ? "pill-success" : ""}">${hasConnector ? "C1 bağlaç kullanıldı" : "C1 bağlaç ekle"}</span>
    <span class="pill">Son 60 sn: a/the ve -s kontrolü</span>
  `;
}

function renderWritingLab() {
  clearInterval(wlTimer);
  wlTimer = null;
  const list = WRITING_PROMPTS[wlType];
  const item = list[wlPromptIdx % list.length];
  wlSecs = wlType === "email" ? 7 * 60 : 10 * 60;

  document.getElementById("wl-timer").textContent = wlType === "email" ? "07:00" : "10:00";
  document.getElementById("wl-prompt").innerHTML = `
    <strong>${item.title}</strong>
    <div style="white-space:pre-line; margin-top:6px">${item.prompt}</div>
  `;

  const key = `${wlType}-${wlPromptIdx % list.length}`;
  document.getElementById("wl-editor").value = state.writingDrafts[key] || "";
  updateWordCount();
}

function initWritingLab() {
  renderWritingLab();
  document.getElementById("wl-type").addEventListener("change", (e) => {
    wlType = e.target.value;
    wlPromptIdx = 0;
    renderWritingLab();
  });
  document.getElementById("wl-next-prompt").addEventListener("click", () => {
    wlPromptIdx++;
    renderWritingLab();
  });
  document.getElementById("wl-editor").addEventListener("input", (e) => {
    const list = WRITING_PROMPTS[wlType];
    const key = `${wlType}-${wlPromptIdx % list.length}`;
    state.writingDrafts[key] = e.target.value;
    saveState();
    updateWordCount();
  });
  document.getElementById("wl-start-timer").addEventListener("click", () => {
    clearInterval(wlTimer);
    wlSecs = wlType === "email" ? 7 * 60 : 10 * 60;
    wlTimer = setInterval(() => {
      wlSecs--;
      const m = String(Math.floor(wlSecs / 60)).padStart(2, "0");
      const s = String(wlSecs % 60).padStart(2, "0");
      document.getElementById("wl-timer").textContent = `${m}:${s}`;
      if (wlSecs <= 0) {
        clearInterval(wlTimer);
        showToast("Yazma süresi doldu. Hatalarını gözden geçir.");
      }
    }, 1000);
  });
  document.getElementById("wl-insert-template").addEventListener("click", () => {
    const tpl = wlType === "email"
      ? HACKS_DATA.find(h => h.category === "writing").templates[0].code
      : HACKS_DATA.find(h => h.category === "writing").templates[1].code;
    const editor = document.getElementById("wl-editor");
    editor.value = tpl;
    editor.dispatchEvent(new Event("input"));
    showToast("Şablon yerleştirildi. Köşeli parantezleri kendi fikrinle doldur.");
  });
  document.getElementById("wl-clear").addEventListener("click", () => {
    const editor = document.getElementById("wl-editor");
    editor.value = "";
    editor.dispatchEvent(new Event("input"));
  });
}

// ---------- Vocab Flashcards ----------
let currentVocabCat = "all";

function renderVocab(cat = "all") {
  currentVocabCat = cat;
  const grid = document.getElementById("vocab-grid");
  grid.innerHTML = "";

  const cards = VOCAB_CARDS.filter(c => {
    if (cat === "all") return true;
    if (cat === "unknown") return !state.knownVocab[c.id];
    return c.cat === cat;
  });

  if (cards.length === 0) {
    grid.innerHTML = `<div class="card">🎉 Bu kategoride bilmediğin kart kalmadı! Harikasın.</div>`;
    return;
  }

  cards.forEach(c => {
    const isKnown = !!state.knownVocab[c.id];
    const el = document.createElement("div");
    el.className = `vocab-card ${isKnown ? "known" : ""}`;
    el.innerHTML = `
      <div class="vocab-en">${c.en}</div>
      <div class="vocab-tr">${c.tr}</div>
      <div class="vocab-ex">“${c.ex}”</div>
      <div class="vocab-actions">
        <button class="btn btn-secondary btn-sm speak-btn">Dinle</button>
        <button class="btn ${isKnown ? "btn-primary" : "btn-ghost"} btn-sm know-btn">
          ${isKnown ? "Öğrenildi" : "İşaretle"}
        </button>
      </div>
    `;
    el.querySelector(".speak-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      speakEnglish(`${c.en}. ${c.ex}`, "en-US", 0.92);
    });
    el.querySelector(".know-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      state.knownVocab[c.id] = !state.knownVocab[c.id];
      saveState();
      renderVocab(currentVocabCat);
      updateStatsUI();
    });
    grid.appendChild(el);
  });
}

// ---------- Score Calculator & Sync ----------
function mapBandToInfo(avg) {
  const band = Math.round(avg * 2) / 2;
  const table = {
    6.0: { cefr: "C2", legacy: "114–120" },
    5.5: { cefr: "C1+", legacy: "106–113" },
    5.0: { cefr: "C1", legacy: "95–105" },
    4.5: { cefr: "B2+", legacy: "86–94" },
    4.0: { cefr: "B2", legacy: "72–85" },
    3.5: { cefr: "B1+", legacy: "58–71" },
    3.0: { cefr: "B1", legacy: "44–57" },
    2.5: { cefr: "A2+", legacy: "35–43" },
    2.0: { cefr: "A2", legacy: "24–34" },
    1.5: { cefr: "A1", legacy: "12–23" },
    1.0: { cefr: "A1", legacy: "0–11" }
  };
  const info = table[band] || { cefr: "B1", legacy: "44–57" };
  return { band: band.toFixed(1), ...info };
}

function updateLiveScore() {
  const r = Math.min(6, Math.max(1, Number(document.getElementById("sc-r").value) || 1));
  const l = Math.min(6, Math.max(1, Number(document.getElementById("sc-l").value) || 1));
  const w = Math.min(6, Math.max(1, Number(document.getElementById("sc-w").value) || 1));
  const s = Math.min(6, Math.max(1, Number(document.getElementById("sc-s").value) || 1));
  const res = mapBandToInfo((r + l + w + s) / 4);
  document.getElementById("calc-band").textContent = res.band;
  document.getElementById("calc-cefr").textContent = res.cefr;
  document.getElementById("calc-legacy").textContent = `~${res.legacy}`;
  return { r, l, w, s, ...res };
}

function renderMockLogs() {
  const wrap = document.getElementById("mock-log-list");
  if (!state.mockLogs.length) {
    wrap.innerHTML = `<p class="muted sm" style="margin-top:8px">Henüz kayıtlı deneme yok. İlk seviye testini buraya kaydet!</p>`;
    return;
  }
  wrap.innerHTML = state.mockLogs.map((m, idx) => `
    <div class="mock-log-item">
      <div>
        <strong>Band ${m.band} (~${m.legacy})</strong> • ${m.note || "Deneme"}
        <div class="muted sm">${m.date} • R:${m.r} L:${m.l} W:${m.w} S:${m.s}</div>
      </div>
      <button class="icon-btn del-mock" data-idx="${idx}" title="Sil">×</button>
    </div>
  `).join("");

  wrap.querySelectorAll(".del-mock").forEach(btn => {
    btn.addEventListener("click", () => {
      state.mockLogs.splice(Number(btn.dataset.idx), 1);
      saveState();
      renderMockLogs();
    });
  });
}

function initTrackerAndSync() {
  ["sc-r", "sc-l", "sc-w", "sc-s"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateLiveScore);
  });
  updateLiveScore();
  renderMockLogs();

  document.getElementById("sc-save-btn").addEventListener("click", () => {
    const data = updateLiveScore();
    const note = document.getElementById("sc-note").value.trim() || `Deneme #${state.mockLogs.length + 1}`;
    const today = new Date().toLocaleDateString("tr-TR");
    state.mockLogs.unshift({ date: today, note, ...data });
    saveState();
    document.getElementById("sc-note").value = "";
    renderMockLogs();
    showToast("Deneme puanı kaydedildi.");
  });
}

// ---------- Bootstrap ----------
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.getElementById("theme-toggle-desktop").addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle-mobile").addEventListener("click", toggleTheme);

  // Main tabs
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Day navigation on dashboard
  document.getElementById("prev-day-btn").addEventListener("click", () => {
    activeDay = Math.max(1, activeDay - 1);
    state.selectedDay = activeDay;
    saveState();
    renderTodayCard();
  });
  document.getElementById("next-day-btn").addEventListener("click", () => {
    activeDay = Math.min(60, activeDay + 1);
    state.selectedDay = activeDay;
    saveState();
    renderTodayCard();
  });
  document.getElementById("jump-today-btn").addEventListener("click", () => {
    activeDay = getResumeLessonNum();
    state.selectedDay = activeDay;
    saveState();
    renderTodayCard();
    showToast(`Kaldığın yer açıldı: Ders ${activeDay}`);
  });

  // Phase filters
  document.querySelectorAll("#phase-filters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#phase-filters .chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlanGrid(btn.dataset.phase);
    });
  });

  // Hack filters
  document.querySelectorAll("#hack-filters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#hack-filters .chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderHacks(btn.dataset.hack);
    });
  });

  // Practice drill tabs
  document.querySelectorAll("#drill-tabs .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof stopListeningAudio === "function") stopListeningAudio();
      document.querySelectorAll("#drill-tabs .chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".drill-panel").forEach(p => p.classList.remove("active"));
      document.getElementById(`drill-${btn.dataset.drill}`).classList.add("active");
    });
  });

  const quickListeningBtn = document.getElementById("quick-open-listening");
  if (quickListeningBtn) {
    quickListeningBtn.addEventListener("click", () => {
      switchTab("practice");
      const ltBtn = document.querySelector('#drill-tabs .chip[data-drill="listening"]');
      if (ltBtn) ltBtn.click();
    });
  }

  // Vocab filters
  document.querySelectorAll("#vocab-filters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#vocab-filters .chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderVocab(btn.dataset.vcat);
    });
  });

  renderTodayCard();
  initPomodoro();
  renderPhaseOverview();
  renderPlanGrid("all");
  renderHacks("all");
  initCompleteWords();
  initBuildSentence();
  initListenRepeat();
  initInterview();
  initWritingLab();
  if (typeof initListeningModule === "function") initListeningModule();
  if (typeof initPlacementModule === "function") initPlacementModule();
  renderVocab("all");
  initTrackerAndSync();
  updateStatsUI();
});
