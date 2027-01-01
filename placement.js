// Progressive 5-Tier Placement Test Engine & Adaptive Lesson Feeder
// - Keeps the exact same test active until completed (auto-saves partial answers)
// - Unlocks the next harder tier automatically upon completion
// - Stores permanent history of all past tests + wrong answers
// - Feeds detected weak skills directly into upcoming lessons as checkable remediation tasks

function ensurePlacementState() {
  if (!state.placement || typeof state.placement !== "object") {
    state.placement = {
      currentTier: 1,
      inProgress: {},
      history: [],
      weakSkills: {},
      remediationDone: {}
    };
  }
  if (!Number.isInteger(state.placement.currentTier) || state.placement.currentTier < 1 || state.placement.currentTier > 6) {
    state.placement.currentTier = 1;
  }
  if (!state.placement.inProgress || typeof state.placement.inProgress !== "object") state.placement.inProgress = {};
  if (!Array.isArray(state.placement.history)) state.placement.history = [];
  if (!state.placement.weakSkills || typeof state.placement.weakSkills !== "object") state.placement.weakSkills = {};
  if (!state.placement.remediationDone || typeof state.placement.remediationDone !== "object") state.placement.remediationDone = {};
  return state.placement;
}

function estimateTierBand(tier, pct) {
  // Base Band scales cleanly with tier difficulty (Tier 1: 2.0–3.5 ... Tier 5: 4.0–6.0)
  const ranges = {
    1: [2.0, 3.5],
    2: [2.5, 4.5],
    3: [3.0, 5.0],
    4: [3.5, 5.5],
    5: [4.0, 6.0]
  };
  const [minB, maxB] = ranges[tier] || [2.5, 4.5];
  const raw = minB + (maxB - minB) * (pct / 100);
  const rounded = Math.round(raw * 2) / 2;
  return mapBandToInfo(rounded);
}

function getTopWeakSkills(limit = 3) {
  const pl = ensurePlacementState();
  return Object.entries(pl.weakSkills)
    .filter(([tag, score]) => score > 0 && SKILL_REMEDIATIONS[tag])
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag, score]) => ({ tag, score, ...SKILL_REMEDIATIONS[tag] }));
}

function jumpToDrillTarget(target) {
  if (target === "vocab") {
    switchTab("vocab");
    return;
  }
  switchTab("practice");
  const btn = document.querySelector(`#drill-tabs .chip[data-drill="${target}"]`);
  if (btn) btn.click();
}

// ---------- Adaptive Lesson Injection (called by app.js renderTodayCard) ----------
function getAdaptiveTasksForLesson(lessonNum) {
  const pl = ensurePlacementState();
  if (!pl.history.length) return [];
  const topWeak = getTopWeakSkills(2);
  return topWeak.map((w) => {
    const key = `d${lessonNum}-${w.tag}`;
    return {
      key,
      tag: `Telafi • ${w.section}`,
      skillLabel: w.label,
      text: w.taskText,
      mins: w.mins,
      drillTarget: w.drillTarget,
      done: !!pl.remediationDone[key]
    };
  });
}

function toggleAdaptiveTask(key, isDone) {
  const pl = ensurePlacementState();
  pl.remediationDone[key] = isDone;
  saveState();
}

// ---------- Dashboard Placement Status Strip ----------
function renderDashboardPlacementBanner() {
  const box = document.getElementById("dashboard-placement-box");
  if (!box) return;
  const pl = ensurePlacementState();
  const topWeak = getTopWeakSkills(3);
  const allDone = pl.currentTier > PLACEMENT_TIERS.length;
  const activeTierObj = allDone ? null : PLACEMENT_TIERS[pl.currentTier - 1];
  const answeredCount = Object.keys(pl.inProgress || {}).length;

  if (!pl.history.length) {
    box.innerHTML = `
      <div class="pl-dash-card">
        <div>
          <div class="eyebrow">Kişiselleştirilmiş Ders Motoru</div>
          <h3>${activeTierObj.code}: ${activeTierObj.levelLabel}</h3>
          <p class="muted sm">
            12 soruluk (sesli dinleme dahil) başlangıç testini bitirene kadar bu test seni bekler. Tamamladığında hataların ve eksiklerin sonraki derslerine otomatik telafi görevi olarak eklenir, ardından daha ileri 2. seviye test açılır.
          </p>
        </div>
        <div class="pl-dash-actions">
          ${answeredCount > 0 ? `<span class="pill pill-warm mono">Yarım kalan: ${answeredCount}/12</span>` : ""}
          <button class="btn btn-primary btn-sm" id="dash-open-placement-btn">${answeredCount > 0 ? "Teste Devam Et →" : "Seviye Testini Başlat →"}</button>
        </div>
      </div>
    `;
  } else {
    const latest = pl.history[0];
    box.innerHTML = `
      <div class="pl-dash-card">
        <div>
          <div class="eyebrow">Seviye Testi & Aktif Eksiklerin</div>
          <h3>Son Sonuç: Band ${latest.band} (${latest.cefr} • ~${latest.legacy}) — ${latest.code}</h3>
          <div class="pl-weak-pills">
            ${topWeak.length
              ? topWeak.map(w => `<span class="pill pill-warm">Eksik: ${w.label}</span>`).join("")
              : `<span class="pill pill-success">Tüm temel alanlarda dengelisin — bir üst seviyeyi dene!</span>`
            }
          </div>
        </div>
        <div class="pl-dash-actions">
          <button class="btn btn-primary btn-sm" id="dash-open-placement-btn">
            ${allDone ? "Test Geçmişini Gör →" : `Sıradaki: ${activeTierObj.code} →`}
          </button>
        </div>
      </div>
    `;
  }

  const btn = document.getElementById("dash-open-placement-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      switchTab("practice");
      const pBtn = document.querySelector('#drill-tabs .chip[data-drill="placement"]');
      if (pBtn) pBtn.click();
    });
  }
}

// ---------- Main Placement Panel Renderer ----------
let latestCompletedReport = null;

function renderPlacementPanel() {
  const pl = ensurePlacementState();
  renderDashboardPlacementBanner();

  const headerMeta = document.getElementById("pl-tier-stepper");
  const activeStage = document.getElementById("pl-active-stage");
  const weakBox = document.getElementById("pl-weak-summary");
  const historyBox = document.getElementById("pl-history-list");
  if (!headerMeta || !activeStage) return;

  // 1. 5-Tier Progression Stepper
  headerMeta.innerHTML = PLACEMENT_TIERS.map(t => {
    const isDone = pl.history.some(h => h.tier === t.tier);
    const isCurrent = pl.currentTier === t.tier;
    const isLocked = t.tier > pl.currentTier;
    const cls = isDone ? "done" : isCurrent ? "current" : "locked";
    return `
      <div class="pl-step ${cls}">
        <span class="mono pl-step-num">${isDone ? "✓" : t.tier}</span>
        <div>
          <div class="pl-step-title">${t.code}</div>
          <div class="pl-step-sub">${isDone ? "Tamamlandı" : isCurrent ? "Aktif Test" : "Kilitli"}</div>
        </div>
      </div>
    `;
  }).join("");

  // 2. Weak Skills Feed Summary
  const topWeak = getTopWeakSkills(5);
  if (topWeak.length) {
    weakBox.classList.remove("hidden");
    weakBox.innerHTML = `
      <div class="eyebrow">Derslerine Otomatik Beslenen Eksikler</div>
      <div class="pl-weak-grid">
        ${topWeak.map(w => `
          <div class="pl-weak-item">
            <div>
              <strong>${w.label}</strong>
              <div class="muted sm">${w.taskText}</div>
            </div>
            <button class="btn btn-secondary btn-sm pl-jump-drill" data-target="${w.drillTarget}">Çalış →</button>
          </div>
        `).join("")}
      </div>
    `;
    weakBox.querySelectorAll(".pl-jump-drill").forEach(b => {
      b.addEventListener("click", () => jumpToDrillTarget(b.dataset.target));
    });
  } else {
    weakBox.classList.add("hidden");
    weakBox.innerHTML = "";
  }

  // 3. Active Test Stage (stays fixed until completed!)
  activeStage.innerHTML = "";

  // Show just-finished result report first if user just submitted a tier
  if (latestCompletedReport) {
    const rep = latestCompletedReport;
    const nextTierExists = pl.currentTier <= PLACEMENT_TIERS.length;
    const nextTierObj = nextTierExists ? PLACEMENT_TIERS[pl.currentTier - 1] : null;
    const reportEl = document.createElement("div");
    reportEl.className = "pl-report-card";
    reportEl.innerHTML = `
      <div class="eyebrow">Test Tamamlandı • Kaydedildi</div>
      <h3>${rep.code} Sonucu: ${rep.correct} / ${rep.total} (%${rep.pct})</h3>
      <div class="score-result-box" style="margin:12px 0">
        <div><div class="muted sm">Tahmini Band</div><div class="big-score mono">${rep.band}</div></div>
        <div><div class="muted sm">Seviye</div><div class="big-score mono">${rep.cefr}</div></div>
        <div><div class="muted sm">0–120 Karşılığı</div><div class="big-score mono">~${rep.legacy}</div></div>
      </div>
      <div class="pl-sec-breakdown">
        ${Object.entries(rep.sections).map(([sec, val]) => `<span class="pill mono">${sec}: ${val.correct}/${val.total}</span>`).join("")}
      </div>
      <p class="muted sm" style="margin-top:10px">
        ${rep.mistakes.length
          ? `${rep.mistakes.length} hatan tespit edildi ve bu eksiklere özel telafi görevleri sonraki derslerine otomatik eklendi. Aşağıdaki test geçmişinden tüm hatalarını inceleyebilirsin.`
          : "Kusursuz! Hiç hata yapmadın — bir üst zorluk seviyesine geçmeye hazırsın."}
      </p>
      <div class="drill-actions">
        ${nextTierExists
          ? `<button class="btn btn-primary" id="pl-unlock-next-btn">Yeni Aktif Teste Geç: ${nextTierObj.code} (${nextTierObj.levelLabel}) →</button>`
          : `<button class="btn btn-primary" id="pl-unlock-next-btn">Tüm 5 Seviye Tamamlandı — Geçmişi Gör</button>`
        }
      </div>
    `;
    reportEl.querySelector("#pl-unlock-next-btn").addEventListener("click", () => {
      latestCompletedReport = null;
      renderPlacementPanel();
    });
    activeStage.appendChild(reportEl);
  } else if (pl.currentTier > PLACEMENT_TIERS.length) {
    // All 5 tiers completed!
    activeStage.innerHTML = `
      <div class="pl-report-card">
        <div class="eyebrow">Tebrikler</div>
        <h3>5 Aşamalı Seviye Testi Serisinin Tamamını Bitirdin</h3>
        <p class="muted sm" style="margin-top:6px">
          Tüm test geçmişin ve hata analizlerin aşağıda saklı. İstersen en zor seviye olan <strong>Seviye Testi 5 (C1+ Final)</strong> testini kendini tekrar ölçmek için yeniden açabilirsin.
        </p>
        <div class="drill-actions">
          <button class="btn btn-secondary" id="pl-retake-final-btn">Seviye Testi 5'i Tekrar Çöz</button>
        </div>
      </div>
    `;
    activeStage.querySelector("#pl-retake-final-btn").addEventListener("click", () => {
      pl.currentTier = 5;
      pl.inProgress = {};
      saveState();
      renderPlacementPanel();
    });
  } else {
    // Render the active locked-in tier until completed
    const tierObj = PLACEMENT_TIERS[pl.currentTier - 1];
    const answeredCount = Object.keys(pl.inProgress).length;
    const totalQ = tierObj.questions.length;
    const letters = ["A", "B", "C", "D"];

    const head = document.createElement("div");
    head.className = "pl-active-head";
    head.innerHTML = `
      <div>
        <span class="pill pill-accent">${tierObj.code} • ${tierObj.targetBand}</span>
        <h3 style="margin-top:8px">${tierObj.levelLabel}</h3>
        <p class="muted sm" style="margin-top:4px">${tierObj.description}</p>
      </div>
      <div class="pill mono">${answeredCount} / ${totalQ} işaretlendi</div>
    `;
    activeStage.appendChild(head);

    const qList = document.createElement("div");
    qList.className = "pl-q-list";

    tierObj.questions.forEach((q, qIdx) => {
      const savedAns = pl.inProgress[String(qIdx)];
      const card = document.createElement("div");
      card.className = "lt-q-card";

      const audioHtml = q.audio
        ? `<div class="pl-audio-row">
             <button class="btn btn-secondary btn-sm pl-play-audio" data-qidx="${qIdx}">Sesi Dinle (${q.accent})</button>
             <span class="muted sm">Önce dinle, sonra cevabı seç</span>
           </div>`
        : "";

      card.innerHTML = `
        <div class="pl-q-meta">
          <span class="task-tag">${q.section}</span>
          <span class="muted sm">${SKILL_REMEDIATIONS[q.skillTag]?.label || ""}</span>
        </div>
        ${audioHtml}
        <div class="lt-q-title"><span class="mono lt-q-num">${qIdx + 1}.</span> ${q.prompt}</div>
        <div class="lt-options">
          ${q.options.map((opt, optIdx) => `
            <button class="lt-opt-btn ${savedAns === optIdx ? "selected" : ""}" data-opt="${optIdx}">
              <span class="lt-opt-letter mono">${letters[optIdx]}</span>
              <span>${opt}</span>
            </button>
          `).join("")}
        </div>
      `;

      const audioBtn = card.querySelector(".pl-play-audio");
      if (audioBtn) {
        audioBtn.addEventListener("click", () => {
          speakEnglish(q.audio, q.accent || "en-US", 0.94);
        });
      }

      card.querySelectorAll(".lt-opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.opt);
          pl.inProgress[String(qIdx)] = chosen;
          saveState();
          card.querySelectorAll(".lt-opt-btn").forEach((b, i) => b.classList.toggle("selected", i === chosen));
          const countPill = head.querySelector(".pill.mono");
          if (countPill) countPill.textContent = `${Object.keys(pl.inProgress).length} / ${totalQ} işaretlendi`;
          renderDashboardPlacementBanner();
        });
      });

      qList.appendChild(card);
    });

    activeStage.appendChild(qList);

    const footer = document.createElement("div");
    footer.className = "pl-submit-bar";
    footer.innerHTML = `
      <span class="muted sm">İlerlemen otomatik kaydedilir; testi bitirene kadar bu test aktif kalır.</span>
      <button class="btn btn-primary" id="pl-submit-test-btn">Testi Bitir & Değerlendir</button>
    `;
    footer.querySelector("#pl-submit-test-btn").addEventListener("click", () => {
      const answeredKeys = Object.keys(pl.inProgress);
      if (answeredKeys.length < totalQ) {
        showToast(`Lütfen tüm soruları işaretle (${answeredKeys.length}/${totalQ} tamamlandı).`);
        return;
      }
      gradeAndAdvancePlacementTest(tierObj);
    });
    activeStage.appendChild(footer);
  }

  // 4. Historical Test Records
  if (!pl.history.length) {
    historyBox.innerHTML = `<p class="muted sm">Henüz tamamlanmış seviye testin yok. İlk testini bitirdiğinde puanın, gelişim grafiğin ve hata arşivin burada saklanacak.</p>`;
  } else {
    historyBox.innerHTML = pl.history.map((h, idx) => `
      <details class="pl-history-card" ${idx === 0 ? "open" : ""}>
        <summary class="pl-history-summary">
          <div>
            <strong>${h.code} — ${h.levelLabel}</strong>
            <div class="muted sm">${h.date} • ${h.correct}/${h.total} (%${h.pct})</div>
          </div>
          <div class="pl-history-badges">
            <span class="pill pill-accent mono">Band ${h.band} (${h.cefr})</span>
            <span class="pill mono">~${h.legacy}</span>
          </div>
        </summary>
        <div class="pl-history-body">
          <div class="pl-sec-breakdown">
            ${Object.entries(h.sections || {}).map(([sec, v]) => `<span class="pill mono">${sec}: ${v.correct}/${v.total}</span>`).join("")}
          </div>
          ${h.mistakes && h.mistakes.length
            ? `<div class="pl-mistakes-list">
                 <div class="eyebrow" style="margin-top:10px">Bu Testteki Hataların (${h.mistakes.length})</div>
                 ${h.mistakes.map(m => `
                   <div class="pl-mistake-row">
                     <div class="pl-mistake-q"><strong>[${m.section}]</strong> ${m.prompt}</div>
                     <div class="pl-mistake-ans">
                       <span class="err-txt">Senin cevabın: ${m.userAnswer}</span>
                       <span class="ok-txt">Doğru cevap: ${m.correctAnswer}</span>
                     </div>
                     <div class="muted sm">Açıklama: ${m.explanation}</div>
                   </div>
                 `).join("")}
               </div>`
            : `<p class="muted sm" style="margin-top:8px">Bu testte hiç hata yapmadın!</p>`
          }
        </div>
      </details>
    `).join("");
  }
}

function gradeAndAdvancePlacementTest(tierObj) {
  const pl = ensurePlacementState();
  let correct = 0;
  const sections = {};
  const mistakes = [];

  tierObj.questions.forEach((q, idx) => {
    const chosen = pl.inProgress[String(idx)];
    if (!sections[q.section]) sections[q.section] = { correct: 0, total: 0 };
    sections[q.section].total++;

    if (chosen === q.answer) {
      correct++;
      sections[q.section].correct++;
      // Reward mastery: reduce weakness weight if user improved!
      if (pl.weakSkills[q.skillTag]) {
        pl.weakSkills[q.skillTag] = Math.max(0, pl.weakSkills[q.skillTag] - 1);
        if (pl.weakSkills[q.skillTag] === 0) delete pl.weakSkills[q.skillTag];
      }
    } else {
      // Feed weakness into upcoming lessons!
      pl.weakSkills[q.skillTag] = (pl.weakSkills[q.skillTag] || 0) + 2;
      mistakes.push({
        section: q.section,
        skillTag: q.skillTag,
        prompt: q.prompt,
        userAnswer: q.options[chosen] || "Boş",
        correctAnswer: q.options[q.answer],
        explanation: q.explanation
      });
    }
  });

  const total = tierObj.questions.length;
  const pct = Math.round((correct / total) * 100);
  const bandInfo = estimateTierBand(tierObj.tier, pct);

  const record = {
    tier: tierObj.tier,
    code: tierObj.code,
    levelLabel: tierObj.levelLabel,
    date: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
    correct,
    total,
    pct,
    band: bandInfo.band,
    cefr: bandInfo.cefr,
    legacy: bandInfo.legacy,
    sections,
    mistakes
  };

  pl.history.unshift(record);
  if (pl.history.length > 30) pl.history = pl.history.slice(0, 30);

  // Unlock next harder tier!
  pl.currentTier = Math.min(PLACEMENT_TIERS.length + 1, tierObj.tier + 1);
  pl.inProgress = {};

  latestCompletedReport = record;
  saveState();

  // Immediately refresh Dashboard lessons so newly detected weaknesses appear right inside lessons!
  if (typeof renderTodayCard === "function") renderTodayCard();
  if (typeof renderPlanGrid === "function") renderPlanGrid(currentPhaseFilter);
  renderPlacementPanel();
  showToast(`${tierObj.code} kaydedildi! Band ${record.band} — eksikler derslerine eklendi.`);
}

function initPlacementModule() {
  ensurePlacementState();
  renderPlacementPanel();
}
