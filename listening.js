// 2026 TOEFL iBT Real Audio Listening Engine
// Multi-speaker TTS queue (prevents browser long-utterance cutoff),
// live playback progress, scratchpad note-taking, click-to-shadow transcript,
// and persistent Band score estimation.

let lSubTab = "responses"; // responses | conversations | announcements | talks
let lIdx = { responses: 0, conversations: 0, announcements: 0, talks: 0 };

// Audio Playback Queue State
let audioQueue = [];
let audioQueuePos = 0;
let isPlayingQueue = false;
let playbackToken = 0;

function stopListeningAudio() {
  playbackToken++;
  isPlayingQueue = false;
  audioQueue = [];
  audioQueuePos = 0;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  updatePlayerUI(false, 0, 0, "");
}

function pickVoiceForRole(accent, role) {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  if (!voices.length) return null;
  const langPrefix = accent.toLowerCase();
  const exactMatches = voices.filter(v => v.lang.toLowerCase().startsWith(langPrefix));
  const pool = exactMatches.length ? exactMatches : voices.filter(v => v.lang.toLowerCase().startsWith("en"));
  if (!pool.length) return null;
  if (role === "B" && pool.length > 1) return pool[1];
  return pool[0];
}

function updatePlayerUI(playing, currentIdx, total, speakerLabel) {
  const playBtn = document.getElementById("lt-play-btn");
  const stopBtn = document.getElementById("lt-stop-btn");
  const bar = document.getElementById("lt-progress-fill");
  const status = document.getElementById("lt-audio-status");
  if (!playBtn) return;

  playBtn.textContent = playing ? "Oynatılıyor..." : "Sesi Başlat";
  playBtn.disabled = playing;
  stopBtn.disabled = !playing;

  if (total > 0) {
    const pct = playing ? Math.round(((currentIdx + 1) / total) * 100) : 0;
    bar.style.width = `${pct}%`;
    status.textContent = playing
      ? `Satır ${currentIdx + 1} / ${total}${speakerLabel ? " • " + speakerLabel : ""}`
      : "Hazır — Dinlemek için 'Sesi Başlat'a bas";
  } else {
    bar.style.width = "0%";
    status.textContent = "Hazır — Dinlemek için 'Sesi Başlat'a bas";
  }

  // Highlight active transcript line if visible
  document.querySelectorAll(".tr-line-btn").forEach((btn, idx) => {
    btn.classList.toggle("speaking", playing && idx === currentIdx);
  });
}

function playLinesQueue(lines, accent, rate) {
  if (!("speechSynthesis" in window)) {
    showToast("Tarayıcın sesli okuma desteklemiyor.");
    return;
  }
  stopListeningAudio();
  const myToken = playbackToken;
  audioQueue = lines;
  audioQueuePos = 0;
  isPlayingQueue = true;

  function speakNext() {
    if (myToken !== playbackToken) return;
    if (audioQueuePos >= audioQueue.length) {
      isPlayingQueue = false;
      updatePlayerUI(false, 0, audioQueue.length, "");
      const status = document.getElementById("lt-audio-status");
      if (status) status.textContent = "Kayıt tamamlandı — Şimdi soruları yanıtla (veya tekrar dinle).";
      const bar = document.getElementById("lt-progress-fill");
      if (bar) bar.style.width = "100%";
      return;
    }

    const line = audioQueue[audioQueuePos];
    updatePlayerUI(true, audioQueuePos, audioQueue.length, line.speaker);

    const u = new SpeechSynthesisUtterance(line.text);
    u.lang = accent;
    u.rate = Number(rate) || 0.95;
    u.pitch = line.voiceRole === "B" ? 0.92 : 1.06;
    const chosenVoice = pickVoiceForRole(accent, line.voiceRole);
    if (chosenVoice) u.voice = chosenVoice;

    u.onend = () => {
      if (myToken !== playbackToken) return;
      audioQueuePos++;
      setTimeout(speakNext, 260);
    };
    u.onerror = () => {
      if (myToken !== playbackToken) return;
      isPlayingQueue = false;
      updatePlayerUI(false, 0, audioQueue.length, "");
    };
    window.speechSynthesis.speak(u);
  }

  speakNext();
}

function playSingleLine(line, accent, rate) {
  stopListeningAudio();
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(line.text);
  u.lang = accent;
  u.rate = Number(rate) || 0.95;
  u.pitch = line.voiceRole === "B" ? 0.92 : 1.06;
  const v = pickVoiceForRole(accent, line.voiceRole);
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}

// ---------- Listening Progress & Estimated Band ----------
function getListeningStats() {
  const saved = state.listeningAnswers || {};
  let totalAll = LISTENING_BANK.responses.length;
  ["conversations", "announcements", "talks"].forEach(k => {
    LISTENING_BANK[k].forEach(set => { totalAll += set.questions.length; });
  });

  const keys = Object.keys(saved);
  const answered = keys.length;
  const correct = keys.filter(k => saved[k] === true).length;
  const pct = answered ? Math.round((correct / answered) * 100) : 0;

  let estBand = "—";
  if (answered >= 4) {
    if (pct >= 92) estBand = "6.0";
    else if (pct >= 83) estBand = "5.5";
    else if (pct >= 74) estBand = "5.0";
    else if (pct >= 64) estBand = "4.5";
    else if (pct >= 54) estBand = "4.0";
    else if (pct >= 44) estBand = "3.5";
    else if (pct >= 32) estBand = "3.0";
    else estBand = "2.5";
  }

  return { totalAll, answered, correct, pct, estBand };
}

function renderListeningScoreBar() {
  const s = getListeningStats();
  const el = document.getElementById("lt-score-summary");
  if (!el) return;
  el.innerHTML = `
    <span class="pill mono">Çözülen: ${s.answered} / ${s.totalAll}</span>
    <span class="pill pill-accent mono">Doğru: ${s.correct} (%${s.pct})</span>
    <span class="pill pill-warm mono">Tahmini Listening Band: ${s.estBand}</span>
  `;
}

// ---------- Main Renderer ----------
function renderListeningView() {
  stopListeningAudio();
  renderListeningScoreBar();

  document.querySelectorAll("#lt-subtabs .chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lsub === lSubTab);
  });

  const list = LISTENING_BANK[lSubTab];
  const idx = lIdx[lSubTab];
  const item = list[idx];

  document.getElementById("lt-counter").textContent = `${idx + 1} / ${list.length}`;
  const accentSel = document.getElementById("lt-accent");
  if (item.accent) accentSel.value = item.accent;

  const metaEl = document.getElementById("lt-item-meta");
  const lines = lSubTab === "responses"
    ? [{ speaker: item.speaker, voiceRole: "A", text: item.script }]
    : item.lines;

  const taskLabels = {
    responses: "Task 1 • Listen & Choose a Response (En İyi Yanıtı Seç)",
    conversations: "Task 2 • Listen to a Conversation (Kampüs Diyaloğu)",
    announcements: "Task 3 • Listen to an Announcement (Kampüs Duyurusu)",
    talks: "Task 4 • Listen to an Academic Talk (Akademik Konuşma)"
  };

  metaEl.innerHTML = `
    <div class="eyebrow">${taskLabels[lSubTab]}</div>
    <h3>${lSubTab === "responses" ? `Soru ${idx + 1} — Sesi dinle ve en doğal yanıtı seç` : item.title}</h3>
    <div class="lt-meta-pills">
      <span class="pill">${item.level}</span>
      <span class="pill mono">${lines.length} cümle</span>
    </div>
  `;

  // Scratchpad visibility (helpful for conversations, announcements, talks)
  const padWrap = document.getElementById("lt-scratchpad-wrap");
  padWrap.classList.toggle("hidden", lSubTab === "responses");

  // Transcript (hidden by default for authentic ear test!)
  const trBox = document.getElementById("lt-transcript-box");
  trBox.classList.add("hidden");
  trBox.innerHTML = `
    <div class="tr-head">
      <strong>Transkript (Gölgeleme için herhangi bir cümleye tıkla, tek tek dinle)</strong>
    </div>
    <div class="tr-lines">
      ${lines.map((ln, i) => `
        <button class="tr-line-btn" data-line-idx="${i}">
          <span class="tr-speaker">${ln.speaker}:</span>
          <span>${ln.text}</span>
        </button>
      `).join("")}
    </div>
  `;

  trBox.querySelectorAll(".tr-line-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const li = Number(btn.dataset.lineIdx);
      const rate = document.getElementById("lt-rate").value;
      const accent = document.getElementById("lt-accent").value;
      playSingleLine(lines[li], accent, rate);
    });
  });

  // Render Questions
  const qWrap = document.getElementById("lt-questions-wrap");
  qWrap.innerHTML = "";

  const questions = lSubTab === "responses"
    ? [{ q: "Duyduğun cümleye en uygun yanıt hangisidir?", options: item.options, answer: item.answer, explanation: item.explanation }]
    : item.questions;

  questions.forEach((qObj, qIndex) => {
    const qKey = `${item.id}_q${qIndex}`;
    const card = document.createElement("div");
    card.className = "lt-q-card";
    const letters = ["A", "B", "C", "D"];

    card.innerHTML = `
      <div class="lt-q-title"><span class="mono lt-q-num">${qIndex + 1}.</span> ${qObj.q}</div>
      <div class="lt-options">
        ${qObj.options.map((opt, optIdx) => `
          <button class="lt-opt-btn" data-opt="${optIdx}">
            <span class="lt-opt-letter mono">${letters[optIdx]}</span>
            <span>${opt}</span>
          </button>
        `).join("")}
      </div>
      <div class="lt-q-explain hidden"></div>
    `;

    const explainEl = card.querySelector(".lt-q-explain");
    const optBtns = card.querySelectorAll(".lt-opt-btn");

    optBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.opt);
        const isCorrect = chosen === qObj.answer;

        optBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === qObj.answer) b.classList.add("correct");
          else if (i === chosen && !isCorrect) b.classList.add("wrong");
        });

        explainEl.classList.remove("hidden");
        explainEl.className = `lt-q-explain ${isCorrect ? "ok" : "err"}`;
        explainEl.innerHTML = `<strong>${isCorrect ? "Doğru." : "Yanlış."}</strong> ${qObj.explanation}`;

        if (!state.listeningAnswers) state.listeningAnswers = {};
        state.listeningAnswers[qKey] = isCorrect;
        saveState();
        renderListeningScoreBar();
      });
    });

    qWrap.appendChild(card);
  });

  // Bind Play button dynamically to current lines
  const playBtn = document.getElementById("lt-play-btn");
  playBtn.onclick = () => {
    const rate = document.getElementById("lt-rate").value;
    const accent = document.getElementById("lt-accent").value;
    playLinesQueue(lines, accent, rate);
  };
}

function initListeningModule() {
  if (!document.getElementById("drill-listening")) return;

  // Pre-warm speech synthesis voices
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

  document.querySelectorAll("#lt-subtabs .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      lSubTab = btn.dataset.lsub;
      renderListeningView();
    });
  });

  document.getElementById("lt-prev").addEventListener("click", () => {
    const len = LISTENING_BANK[lSubTab].length;
    lIdx[lSubTab] = (lIdx[lSubTab] - 1 + len) % len;
    renderListeningView();
  });

  document.getElementById("lt-next").addEventListener("click", () => {
    const len = LISTENING_BANK[lSubTab].length;
    lIdx[lSubTab] = (lIdx[lSubTab] + 1) % len;
    renderListeningView();
  });

  document.getElementById("lt-stop-btn").addEventListener("click", stopListeningAudio);

  document.getElementById("lt-toggle-transcript").addEventListener("click", () => {
    document.getElementById("lt-transcript-box").classList.toggle("hidden");
  });

  document.getElementById("lt-reset-score").addEventListener("click", () => {
    state.listeningAnswers = {};
    saveState();
    renderListeningView();
    showToast("Listening puan geçmişi sıfırlandı.");
  });

  // Quick note symbols for TOEFL shorthand note-taking
  document.querySelectorAll("[data-sym]").forEach(btn => {
    btn.addEventListener("click", () => {
      const pad = document.getElementById("lt-scratchpad");
      pad.value += (pad.value && !pad.value.endsWith(" ") ? " " : "") + btn.dataset.sym + " ";
      pad.focus();
    });
  });

  document.getElementById("lt-clear-notes").addEventListener("click", () => {
    document.getElementById("lt-scratchpad").value = "";
  });

  renderListeningView();
}
