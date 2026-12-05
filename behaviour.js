/*
  SearchingPie interactive controls (vanilla ES module, zero network calls)
  - 3-tab Cross-Border Operations Manifest (keyboard ArrowLeft / ArrowRight + click)
  - WCO 6-digit classification sweep toggle
  - PieAgent Voice Mesh EN / JA / ID transcript switcher
  - Commercial Tariff USD ($) / GBP (£) switcher
  - Operator Portal Sign-In drawer with accessible focus restoration & honest demo session mode
*/

const initTabs = () => {
  const tabList = document.querySelector('[role="tablist"]');
  if (!tabList) return;
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs
    .map((tab) => document.getElementById(tab.getAttribute("aria-controls")))
    .filter(Boolean);

  const activate = (nextTab) => {
    tabs.forEach((tab, index) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
      if (panels[index]) {
        panels[index].hidden = !selected;
      }
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      let targetIndex = null;
      if (event.key === "ArrowRight") {
        targetIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        targetIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else if (event.key === "End") {
        targetIndex = tabs.length - 1;
      }
      if (targetIndex !== null) {
        event.preventDefault();
        tabs[targetIndex].focus();
        activate(tabs[targetIndex]);
      }
    });
  });
};

const initClassificationSweep = () => {
  const sweepBtn = document.getElementById("sweep-btn");
  const table = document.getElementById("customs-manifest-table");
  const readout = document.getElementById("sweep-readout");
  if (!sweepBtn || !table || !readout) return;

  let active = false;
  sweepBtn.addEventListener("click", () => {
    active = !active;
    table.classList.toggle("is-swept", active);
    sweepBtn.setAttribute("aria-pressed", active ? "true" : "false");
    sweepBtn.textContent = active
      ? "Reset Classification Sweep"
      : "Run WCO Classification Sweep";
    readout.textContent = active
      ? "Sweep complete (synthetic): 3 of 3 SKUs matched to 6-digit WCO HS codes (3304.99, 8517.62, 6204.43) and staged for CIPL export."
      : "Ready: Click Run WCO Classification Sweep to preview 6-digit WCO HS matching across sample Japanese manifest lines.";
  });
};

const VOICE_SAMPLES = {
  en: {
    label: "EN",
    audio: "audio/triage-en.mp3",
    query:
      "Merchant Support Inquiry (English): Order #SYN-8841 cleared customs in London two days ago, has DHL issued the final delivery scan?",
    reply:
      "@piebot WebChat Reply (Live Production): Tracking CC410299104ID was matched to DHL Express waybill 7710948210 via dhl_waybill.py and confirmed out for morning delivery in London SW1.",
    rollout:
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia Voice Callback (Grant-Funded Rollout Preview): Automated adult B2B merchant voice callback reads confirmed DHL waybill window and provides direct carrier exception transfer."
  },
  ja: {
    label: "JA",
    audio: "audio/triage-ja.mp3",
    query:
      "Merchant Support Inquiry (Japanese): 注文番号 #SYN-8841 の通関書類（CIPL）とDHL追跡番号を確認したいです。",
    reply:
      "@piebot WebChat Reply (Live Production): 注文 #SYN-8841 の6桁HSコード付きCIPLは作成済みです。DHL送り状番号 7710948210 は現在ロンドン市内で配達中として照合されています。",
    rollout:
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia Voice Callback (Grant-Funded Rollout Preview): Low-latency multilingual audio confirmation summarizes supplier SKU translation and customs clearance status for freight coordinators."
  },
  id: {
    label: "ID",
    audio: "audio/triage-id.mp3",
    query:
      "Merchant Support Inquiry (Bahasa Indonesia): Paket #SYN-8841 status posisinya di mana dan apakah dokumen HS code sudah lolos?",
    reply:
      "@piebot WebChat Reply (Live Production): Dokumen CIPL dengan klasifikasi WCO 6-digit sudah valid. Resi POS CC410299104ID terhubung ke resi DHL 7710948210 dan sedang dalam pengantaran akhir.",
    rollout:
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia Voice Callback (Grant-Funded Rollout Preview): Proactive Indonesian merchant update confirms customs release without requiring manual staff lookup."
  }
};

const initVoiceLanguageSwitcher = () => {
  const buttons = Array.from(document.querySelectorAll("[data-voice-lang]"));
  const queryEl = document.getElementById("voice-query-text");
  const replyEl = document.getElementById("voice-reply-text");
  const rolloutEl = document.getElementById("voice-rollout-text");
  const playBtn = document.getElementById("voice-play-btn");
  const playLabel = document.getElementById("voice-play-label");
  const statusEl = document.getElementById("voice-audio-status");
  const audioEl = document.getElementById("voice-demo-audio");
  if (!buttons.length || !queryEl || !replyEl || !rolloutEl) return;

  let activeLang = "en";

  const setIdleState = (langCode) => {
    const entry = VOICE_SAMPLES[langCode] || VOICE_SAMPLES.en;
    if (playBtn) playBtn.setAttribute("aria-pressed", "false");
    if (playLabel) {
      playLabel.textContent = `Play Sample Voice Triage (${entry.label})`;
    }
    if (statusEl) {
      statusEl.textContent = `Synthetic ElevenLabs demo audio (${entry.label}) · Ready`;
    }
  };

  if (playBtn && audioEl) {
    playBtn.addEventListener("click", () => {
      const entry = VOICE_SAMPLES[activeLang] || VOICE_SAMPLES.en;
      if (audioEl.paused) {
        if (!audioEl.getAttribute("src") || audioEl.getAttribute("src") !== entry.audio) {
          audioEl.setAttribute("src", entry.audio);
        }
        const playPromise = audioEl.play();
        playBtn.setAttribute("aria-pressed", "true");
        if (playLabel) playLabel.textContent = `Pause Voice Triage (${entry.label})`;
        if (statusEl) {
          statusEl.textContent = `Playing synthetic ElevenLabs demo audio (${entry.label})`;
        }
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            setIdleState(activeLang);
          });
        }
      } else {
        audioEl.pause();
        setIdleState(activeLang);
      }
    });

    audioEl.addEventListener("ended", () => {
      setIdleState(activeLang);
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-voice-lang");
      const entry = VOICE_SAMPLES[lang];
      if (!entry) return;
      activeLang = lang;
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false")
      );
      queryEl.textContent = entry.query;
      replyEl.textContent = entry.reply;
      rolloutEl.textContent = entry.rollout;
      if (audioEl) {
        audioEl.pause();
        audioEl.currentTime = 0;
        audioEl.setAttribute("src", entry.audio);
      }
      setIdleState(activeLang);
    });
  });
};

const initCurrencyToggle = () => {
  const buttons = Array.from(document.querySelectorAll("[data-currency]"));
  const growthPrice = document.getElementById("price-growth");
  const scalePrice = document.getElementById("price-scale");
  const noteEl = document.getElementById("tariff-currency-note");
  if (!buttons.length || !growthPrice || !scalePrice || !noteEl) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cur = btn.getAttribute("data-currency");
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false")
      );
      if (cur === "GBP") {
        growthPrice.textContent = "£62/mo";
        scalePrice.textContent = "£196/mo";
        noteEl.textContent =
          "Indicative GBP equivalent displayed (£62/mo Growth, £196/mo Scale). Canonical billing schedule is USD ($79/mo and $249/mo).";
      } else {
        growthPrice.textContent = "$79/mo";
        scalePrice.textContent = "$249/mo";
        noteEl.textContent =
          "Canonical USD billing rates displayed ($79/mo Growth, $249/mo Scale). Switch to GBP for UK board budgeting reference.";
      }
    });
  });
};

const initPortalDrawer = () => {
  const drawer = document.getElementById("portal-drawer");
  const backdrop = document.getElementById("portal-backdrop");
  const openTriggers = Array.from(document.querySelectorAll("[data-open-portal]"));
  const closeBtn = document.getElementById("portal-close-btn");
  const form = document.getElementById("portal-auth-form");
  const emailInput = document.getElementById("portal-email");
  const tokenInput = document.getElementById("portal-token");
  const demoBtn = document.getElementById("portal-demo-btn");
  const feedback = document.getElementById("portal-feedback");
  if (!drawer || !backdrop || !form || !emailInput || !tokenInput || !feedback) {
    return;
  }

  let lastTrigger = null;

  const setFeedback = (kind, message) => {
    feedback.hidden = false;
    feedback.className = `portal-feedback portal-feedback--${kind}`;
    feedback.textContent = message;
  };

  const openDrawer = (trigger) => {
    lastTrigger = trigger || document.activeElement;
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    emailInput.focus();
  };

  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  openTriggers.forEach((btn) =>
    btn.addEventListener("click", () => openDrawer(btn))
  );
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });

  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      emailInput.value = "ops-demo@searchingpie.com";
      tokenInput.value = "DEMO-SANDBOX-TOKEN-01";
      setFeedback(
        "ok",
        "Synthetic sandbox preview loaded (ops-demo@searchingpie.com): 6-digit WCO HS classifier and Shopify-Shopee drift checks ready in client preview. For a provisioned B2B API credential, email admin@searchingpie.com."
      );
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const token = tokenInput.value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedback(
        "error",
        "Enter a valid corporate email address (for example, ops@searchingpie.com)."
      );
      emailInput.focus();
      return;
    }

    if (!token || token.length < 12) {
      setFeedback(
        "error",
        "Enter a provisioned workspace token (minimum 12 characters) or select Load Demo Workspace Session."
      );
      tokenInput.focus();
      return;
    }

    if (token === "DEMO-SANDBOX-TOKEN-01") {
      setFeedback(
        "ok",
        `Sandbox session confirmed for ${email}. Synthetic workspace preview active (read-only demonstration mode).`
      );
      return;
    }

    setFeedback(
      "error",
      "Static verification mode: no live tenant token store is attached to this public edge origin. Email admin@searchingpie.com with your workspace ID to request provisioned API access."
    );
  });
};

initTabs();
initClassificationSweep();
initVoiceLanguageSwitcher();
initCurrencyToggle();
initPortalDrawer();
