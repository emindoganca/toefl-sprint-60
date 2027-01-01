// Real-Time Automatic Cloud Sync (Firebase Auth + Cloud Firestore)
// Modular Web SDK v11 via official Firebase CDN — zero build step required.

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAuFnbq3j_Jkq_-5TsvoEoivULNiXUfeTY",
  authDomain: "toefl-sprint-60-emin.firebaseapp.com",
  projectId: "toefl-sprint-60-emin",
  storageBucket: "toefl-sprint-60-emin.firebasestorage.app",
  messagingSenderId: "347221813466",
  appId: "1:347221813466:web:07cc3af61cdced1b449de3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

let currentUser = null;
let unsubscribeDoc = null;
let saveDebounceTimer = null;
let isApplyingRemote = false;
let lastLocalUpdatedAt = 0;

function sanitizePlacement(pl) {
  const src = (pl && typeof pl === "object") ? pl : {};
  const tier = Number.isInteger(src.currentTier) && src.currentTier >= 1 && src.currentTier <= 6
    ? src.currentTier
    : 1;
  return {
    currentTier: tier,
    inProgress: (src.inProgress && typeof src.inProgress === "object") ? src.inProgress : {},
    history: Array.isArray(src.history) ? src.history.slice(0, 30) : [],
    weakSkills: (src.weakSkills && typeof src.weakSkills === "object") ? src.weakSkills : {},
    remediationDone: (src.remediationDone && typeof src.remediationDone === "object") ? src.remediationDone : {}
  };
}

function sanitizeForFirestore(st) {
  const dayInt = Number.isInteger(st.selectedDay) && st.selectedDay >= 1 && st.selectedDay <= 60
    ? st.selectedDay
    : null;

  return {
    theme: st.theme === "dark" ? "dark" : "light",
    completedTasks: (st.completedTasks && typeof st.completedTasks === "object") ? st.completedTasks : {},
    knownVocab: (st.knownVocab && typeof st.knownVocab === "object") ? st.knownVocab : {},
    listeningAnswers: (st.listeningAnswers && typeof st.listeningAnswers === "object") ? st.listeningAnswers : {},
    mockLogs: Array.isArray(st.mockLogs) ? st.mockLogs.slice(0, 200) : [],
    writingDrafts: (st.writingDrafts && typeof st.writingDrafts === "object") ? st.writingDrafts : {},
    placement: sanitizePlacement(st.placement),
    selectedDay: dayInt,
    updatedAt: Date.now()
  };
}

function mergeMapsPreferTrue(remoteMap = {}, localMap = {}) {
  const merged = { ...remoteMap };
  for (const [k, v] of Object.entries(localMap)) {
    if (v === true || !(k in merged)) merged[k] = v;
  }
  return merged;
}

function setCloudBadge(statusText, stateClass = "") {
  const desktopEl = document.getElementById("cloud-status-desktop");
  const mobileEl = document.getElementById("cloud-status-mobile");
  if (desktopEl) {
    desktopEl.textContent = statusText;
    desktopEl.className = `cloud-pill ${stateClass}`.trim();
  }
  if (mobileEl) {
    mobileEl.textContent = stateClass === "connected" ? "Bulut ✓" : "Giriş";
    mobileEl.className = `btn btn-sm ${stateClass === "connected" ? "btn-secondary" : "btn-primary"}`;
  }
}

function setAuthFeedback(msg, type = "ok") {
  const el = document.getElementById("cloud-auth-feedback");
  if (!el) return;
  if (!msg) {
    el.className = "feedback-banner";
    el.textContent = "";
    return;
  }
  el.className = `feedback-banner show ${type}`;
  el.textContent = msg;
}

function renderAuthUI(user, syncNote = "") {
  const signedOutBox = document.getElementById("cloud-signed-out");
  const signedInBox = document.getElementById("cloud-signed-in");
  const emailEl = document.getElementById("cloud-user-email");
  const syncMetaEl = document.getElementById("cloud-sync-meta");

  if (!signedOutBox || !signedInBox) return;

  if (user) {
    signedOutBox.classList.add("hidden");
    signedInBox.classList.remove("hidden");
    emailEl.textContent = user.email || user.displayName || "Bağlı Hesap";
    if (syncMetaEl) {
      syncMetaEl.textContent = syncNote || "Otomatik bulut kaydı aktif — tüm cihazlarında anlık senkronize olur.";
    }
    setCloudBadge("Bulut: Aktif ✓", "connected");
  } else {
    signedOutBox.classList.remove("hidden");
    signedInBox.classList.add("hidden");
    setCloudBadge("Bulut Girişi", "");
  }
}

async function pushToCloudImmediate() {
  if (!currentUser || isApplyingRemote || !window.__toeflApp) return;
  const payload = sanitizeForFirestore(window.__toeflApp.getState());
  lastLocalUpdatedAt = payload.updatedAt;

  const syncMetaEl = document.getElementById("cloud-sync-meta");
  if (syncMetaEl) syncMetaEl.textContent = "Buluta kaydediliyor...";

  try {
    await setDoc(doc(db, "userProgress", currentUser.uid), payload, { merge: true });
    const timeStr = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    if (syncMetaEl) syncMetaEl.textContent = `Buluta kaydedildi (${timeStr}) — tüm cihazlarında güncel.`;
    setCloudBadge("Bulut: Güncel ✓", "connected");
  } catch (err) {
    console.error("Firestore save error:", err);
    if (syncMetaEl) syncMetaEl.textContent = "Çevrimdışı — bağlantı gelince kaydedilecek.";
  }
}

function scheduleCloudPush() {
  if (!currentUser || isApplyingRemote) return;
  clearTimeout(saveDebounceTimer);
  saveDebounceTimer = setTimeout(pushToCloudImmediate, 450);
}

async function startUserSync(user) {
  if (unsubscribeDoc) {
    unsubscribeDoc();
    unsubscribeDoc = null;
  }

  const ref = doc(db, "userProgress", user.uid);

  // 1. Initial load & smart union-merge so local progress before login is never lost
  try {
    const snap = await getDoc(ref);
    const localState = window.__toeflApp ? window.__toeflApp.getState() : null;

    if (snap.exists() && localState) {
      const remote = snap.data();
      const hasLocalWork =
        Object.keys(localState.completedTasks || {}).length > 0 ||
        Object.keys(localState.knownVocab || {}).length > 0 ||
        Object.keys(localState.listeningAnswers || {}).length > 0 ||
        (localState.mockLogs || []).length > 0 ||
        (localState.placement?.history || []).length > 0 ||
        Object.keys(localState.placement?.inProgress || {}).length > 0;

      const remotePl = sanitizePlacement(remote.placement);
      const localPl = sanitizePlacement(localState.placement);
      const mergedPlacement = localPl.history.length > remotePl.history.length
        ? localPl
        : {
            currentTier: Math.max(remotePl.currentTier, localPl.currentTier),
            inProgress: Object.keys(remotePl.inProgress).length ? remotePl.inProgress : localPl.inProgress,
            history: remotePl.history.length >= localPl.history.length ? remotePl.history : localPl.history,
            weakSkills: Object.keys(remotePl.weakSkills).length ? remotePl.weakSkills : localPl.weakSkills,
            remediationDone: mergeMapsPreferTrue(remotePl.remediationDone, localPl.remediationDone)
          };

      const merged = hasLocalWork
        ? {
            theme: localState.theme || remote.theme || "light",
            completedTasks: mergeMapsPreferTrue(remote.completedTasks, localState.completedTasks),
            knownVocab: mergeMapsPreferTrue(remote.knownVocab, localState.knownVocab),
            listeningAnswers: { ...(remote.listeningAnswers || {}), ...(localState.listeningAnswers || {}) },
            mockLogs: (remote.mockLogs && remote.mockLogs.length >= (localState.mockLogs || []).length)
              ? remote.mockLogs
              : localState.mockLogs,
            writingDrafts: { ...(remote.writingDrafts || {}), ...(localState.writingDrafts || {}) },
            placement: mergedPlacement,
            selectedDay: remote.selectedDay || localState.selectedDay || null
          }
        : remote;

      isApplyingRemote = true;
      window.__toeflApp.applyRemoteState(merged);
      isApplyingRemote = false;

      if (hasLocalWork) {
        await pushToCloudImmediate();
      }
    } else if (localState) {
      // First time on cloud: upload current local progress immediately
      await pushToCloudImmediate();
    }
  } catch (err) {
    console.error("Initial Firestore sync error:", err);
  }

  // 2. Real-time listener for live multi-device updates
  unsubscribeDoc = onSnapshot(ref, (snap) => {
    if (!snap.exists() || !window.__toeflApp) return;
    const remote = snap.data();
    // Skip echo of our own just-written update
    if (remote.updatedAt && remote.updatedAt === lastLocalUpdatedAt) return;

    isApplyingRemote = true;
    window.__toeflApp.applyRemoteState(remote);
    isApplyingRemote = false;

    const timeStr = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    renderAuthUI(user, `Son senkronizasyon: ${timeStr} — tüm cihazların güncel.`);
  }, (err) => {
    console.error("Firestore listener error:", err);
  });
}

function friendlyAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/unauthorized-domain") {
    return "Google girişi bu alan adında yetkili değil. E-posta & Şifre ile giriş yapabilir veya toefl-sprint-60-emin.web.app adresini kullanabilirsin.";
  }
  if (code === "auth/popup-closed-by-user") return "Giriş penceresi kapatıldı.";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
    return "E-posta veya şifre hatalı. İlk kez giriyorsan 'Kayıt Ol' butonunu kullan.";
  }
  if (code === "auth/email-already-in-use") return "Bu e-posta zaten kayıtlı — 'Giriş Yap' butonuna bas.";
  if (code === "auth/weak-password") return "Şifre en az 6 karakter olmalı.";
  if (code === "auth/invalid-email") return "Geçerli bir e-posta adresi gir.";
  return `Giriş hatası: ${err?.message || "Bilinmeyen hata"}`;
}

function initCloudSync() {
  // Handle redirect result if mobile used redirect flow
  getRedirectResult(auth).catch(() => {});

  // Expose push hook to app.js
  window.__cloudSync = {
    push: scheduleCloudPush
  };

  // Auth state observer (persists automatically in browser IndexedDB/localStorage across restarts!)
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (user) {
      renderAuthUI(user, "Bulut verileri senkronize ediliyor...");
      setAuthFeedback("");
      await startUserSync(user);
    } else {
      if (unsubscribeDoc) {
        unsubscribeDoc();
        unsubscribeDoc = null;
      }
      renderAuthUI(null);
    }
  });

  // Quick-jump buttons from Sidebar & Mobile Header
  ["cloud-status-desktop", "cloud-status-mobile"].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => {
        if (window.__toeflApp) window.__toeflApp.switchTab("tracker");
      });
    }
  });

  // Google Sign-In
  const googleBtn = document.getElementById("auth-google-btn");
  if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
      setAuthFeedback("");
      try {
        await signInWithPopup(auth, googleProvider);
        if (window.__toeflApp) window.__toeflApp.showToast("Google ile giriş yapıldı — bulut kaydı aktif!");
      } catch (err) {
        if (err?.code === "auth/popup-blocked") {
          try {
            await signInWithRedirect(auth, googleProvider);
            return;
          } catch (rErr) {
            setAuthFeedback(friendlyAuthError(rErr), "err");
          }
        } else {
          setAuthFeedback(friendlyAuthError(err), "err");
        }
      }
    });
  }

  // Email + Password Sign-In
  const emailLoginBtn = document.getElementById("auth-email-login-btn");
  if (emailLoginBtn) {
    emailLoginBtn.addEventListener("click", async () => {
      const email = document.getElementById("auth-email-input").value.trim();
      const pass = document.getElementById("auth-pass-input").value;
      if (!email || !pass) {
        setAuthFeedback("Lütfen e-posta ve şifreni gir.", "err");
        return;
      }
      setAuthFeedback("");
      try {
        await signInWithEmailAndPassword(auth, email, pass);
        if (window.__toeflApp) window.__toeflApp.showToast("Giriş yapıldı — ilerlemen otomatik yükleniyor!");
      } catch (err) {
        setAuthFeedback(friendlyAuthError(err), "err");
      }
    });
  }

  // Email + Password Sign-Up
  const emailRegisterBtn = document.getElementById("auth-email-register-btn");
  if (emailRegisterBtn) {
    emailRegisterBtn.addEventListener("click", async () => {
      const email = document.getElementById("auth-email-input").value.trim();
      const pass = document.getElementById("auth-pass-input").value;
      if (!email || pass.length < 6) {
        setAuthFeedback("Geçerli bir e-posta ve en az 6 karakterli şifre gir.", "err");
        return;
      }
      setAuthFeedback("");
      try {
        await createUserWithEmailAndPassword(auth, email, pass);
        if (window.__toeflApp) window.__toeflApp.showToast("Hesap oluşturuldu — bulut kaydı başladı!");
      } catch (err) {
        setAuthFeedback(friendlyAuthError(err), "err");
      }
    });
  }

  // Sign Out
  const logoutBtn = document.getElementById("auth-logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await signOut(auth);
      if (window.__toeflApp) window.__toeflApp.showToast("Çıkış yapıldı.");
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCloudSync);
} else {
  initCloudSync();
}
