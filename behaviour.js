/*
  SearchingPie interactive controls (vanilla ES module, zero network calls)
  - Concourse multi-zone clock (TYO / LHR / UTC) & subtle hero spotlight
  - Solari split-flap ribbon transitions across manifest tabs and classification sweep
  - 3-tab Cross-Border Operations Console (ArrowLeft / ArrowRight / Home / End + click)
  - WCO 6-digit classification Solari decode + beam sweep
  - PieAgent Voice Mesh EN / JA / ID switcher + Web Audio spectrum visualizer
  - PieSync drift parity probe + Sticky Architecture scope filter & scroll spy
  - Commercial Tariff USD ($) / GBP (£) switcher with split-flap price flip
  - Operator Portal Sign-In drawer with focus restoration & demo sandbox session
*/

const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const triggerFlap = (el, nextText) => {
  if (!el) return;
  if (typeof nextText === "string") {
    el.textContent = nextText;
  }
  if (REDUCED_MOTION) return;
  el.classList.remove("is-flipping");
  void el.offsetWidth;
  el.classList.add("is-flipping");
};

const initClocks = () => {
  const tyoEl = document.getElementById("clock-tyo");
  const lhrEl = document.getElementById("clock-lhr");
  if (!tyoEl || !lhrEl) return;

  const formatTime = (timeZone) => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {
      return "--:--";
    }
  };

  const update = () => {
    tyoEl.textContent = formatTime("Asia/Tokyo");
    lhrEl.textContent = formatTime("Europe/London");
  };

  update();
  window.setInterval(update, 30000);
};

const initHeroSpotlight = () => {
  if (REDUCED_MOTION) return;
  const hero = document.querySelector(".concourse-hero");
  const spotlight = document.querySelector(".hero-spotlight");
  if (!hero || !spotlight) return;

  let rafId = null;
  let lastX = 68;
  let lastY = 38;

  const paint = () => {
    spotlight.style.setProperty("--mx", `${lastX.toFixed(1)}%`);
    spotlight.style.setProperty("--my", `${lastY.toFixed(1)}%`);
    rafId = null;
  };

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    lastX = ((event.clientX - rect.left) / rect.width) * 100;
    lastY = ((event.clientY - rect.top) / rect.height) * 100;
    if (rafId === null) {
      rafId = window.requestAnimationFrame(paint);
    }
  });
};

const TAB_FLAPS = {
  "tab-customs": {
    corridor: "TYO -> LHR",
    protocol: "6-DIGIT WCO HS",
    status: "LIVE PRODUCTION",
  },
  "tab-voice": {
    corridor: "EN / JA / ID",
    protocol: "CHAT + VOICE TTS",
    status: "OMNICHANNEL TRIAGE",
  },
  "tab-sync": {
    corridor: "SHOP <-> SHOPEE",
    protocol: "WORKTREE GUARD",
    status: "DRIFT PARITY OK",
  },
};

const initTabs = () => {
  const tabList = document.querySelector('[role="tablist"]');
  if (!tabList) return;
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs
    .map((tab) => document.getElementById(tab.getAttribute("aria-controls")))
    .filter(Boolean);

  const corridorEl = document.getElementById("flap-corridor");
  const protocolEl = document.getElementById("flap-protocol");
  const statusEl = document.getElementById("flap-status");

  const activate = (nextTab) => {
    tabs.forEach((tab, index) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
      if (panels[index]) {
        panels[index].hidden = !selected;
      }
    });

    const board = TAB_FLAPS[nextTab.id];
    if (board) {
      triggerFlap(corridorEl, board.corridor);
      triggerFlap(protocolEl, board.protocol);
      triggerFlap(statusEl, board.status);
    }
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
  const statusEl = document.getElementById("flap-status");
  if (!sweepBtn || !table || !readout) return;

  const hsCells = Array.from(table.querySelectorAll(".hs-flap[data-hs-target]"));
  let active = false;
  let scrambleTimer = null;

  const restoreTargets = () => {
    hsCells.forEach((cell) => {
      const target = cell.getAttribute("data-hs-target");
      if (target) cell.textContent = target;
    });
  };

  const runSolariDecode = () => {
    if (scrambleTimer !== null) {
      window.clearInterval(scrambleTimer);
      scrambleTimer = null;
    }
    if (REDUCED_MOTION) {
      restoreTargets();
      return;
    }

    const start = performance.now();
    const duration = 380;
    const digits = "0123456789";

    scrambleTimer = window.setInterval(() => {
      const progress = Math.min(1, (performance.now() - start) / duration);
      hsCells.forEach((cell, rowIndex) => {
        const target = cell.getAttribute("data-hs-target") || "";
        const lockCount = Math.floor(
          Math.max(0, progress * (target.length + rowIndex * 1.2) - rowIndex * 0.4)
        );
        let out = "";
        for (let i = 0; i < target.length; i += 1) {
          if (target[i] === "." || i < lockCount || progress >= 1) {
            out += target[i];
          } else {
            out += digits[(i * 3 + Math.floor(progress * 17) + rowIndex) % digits.length];
          }
        }
        cell.textContent = out;
      });

      if (progress >= 1) {
        window.clearInterval(scrambleTimer);
        scrambleTimer = null;
        restoreTargets();
      }
    }, 32);
  };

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
    triggerFlap(statusEl, active ? "3/3 WCO CLEARED" : "LIVE PRODUCTION");

    if (active) {
      runSolariDecode();
    } else {
      if (scrambleTimer !== null) {
        window.clearInterval(scrambleTimer);
        scrambleTimer = null;
      }
      restoreTargets();
    }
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
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia Voice Callback (Grant-Funded Rollout Preview): Automated adult B2B merchant voice callback reads confirmed DHL waybill window and provides direct carrier exception transfer.",
  },
  ja: {
    label: "JA",
    audio: "audio/triage-ja.mp3",
    query:
      "Merchant Support Inquiry (Japanese): 注文番号 #SYN-8841 の通関書類（CIPL）とDHL追跡番号を確認したいです。",
    reply:
      "@piebot WebChat Reply (Live Production): 注文 #SYN-8841 の6桁HSコード付きCIPLは作成済みです。DHL送り状番号 7710948210 は現在ロンドン市内で配達中として照合されています。",
    rollout:
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia Voice Callback (Grant-Funded Rollout Preview): Low-latency multilingual audio confirmation summarizes supplier SKU translation and customs clearance status for freight coordinators.",
  },
  id: {
    label: "ID",
    audio: "audio/triage-id.mp3",
    query:
      "Merchant Support Inquiry (Bahasa Indonesia): Paket #SYN-8841 status posisinya di mana dan apakah dokumen HS code sudah lolos?",
    reply:
      "@piebot WebChat Reply (Live Production): Dokumen CIPL dengan klasifikasi WCO 6-digit sudah valid. Resi POS CC410299104ID terhubung ke resi DHL 7710948210 dan sedang dalam pengantaran akhir.",
    rollout:
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia Voice Callback (Grant-Funded Rollout Preview): Proactive Indonesian merchant update confirms customs release without requiring manual staff lookup.",
  },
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
  const canvas = document.getElementById("voice-visualizer");
  if (!buttons.length || !queryEl || !replyEl || !rolloutEl) return;

  let activeLang = "en";
  let audioCtx = null;
  let analyser = null;
  let dataArray = null;
  let visRaf = null;

  const drawBars = (levels, active) => {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const barCount = levels.length;
    const gap = 3;
    const barWidth = Math.max(3, (width - gap * (barCount - 1)) / barCount);

    for (let i = 0; i < barCount; i += 1) {
      const mag = Math.max(0.14, Math.min(1, levels[i]));
      const h = Math.round(mag * (height - 8));
      const x = i * (barWidth + gap);
      const y = Math.round((height - h) / 2);
      if (active) {
        const grad = ctx.createLinearGradient(0, y, 0, y + h);
        grad.addColorStop(0, "#F2B705");
        grad.addColorStop(1, "#0D6B52");
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = "#253347";
      }
      ctx.fillRect(x, y, barWidth, h);
    }
  };

  const idleLevels = Array.from({ length: 28 }, (_, i) =>
    0.2 + 0.12 * Math.sin(i * 0.55)
  );
  drawBars(idleLevels, false);

  const stopVisualizer = () => {
    if (visRaf !== null) {
      window.cancelAnimationFrame(visRaf);
      visRaf = null;
    }
    drawBars(idleLevels, false);
  };

  const renderFrame = () => {
    if (!analyser || !dataArray || !audioEl || audioEl.paused) {
      stopVisualizer();
      return;
    }
    analyser.getByteFrequencyData(dataArray);
    const levels = Array.from({ length: 28 }, (_, idx) => {
      const bin = dataArray[idx % dataArray.length] || 0;
      return bin / 255;
    });
    drawBars(levels, true);
    visRaf = window.requestAnimationFrame(renderFrame);
  };

  const ensureAudioGraph = () => {
    if (audioCtx || !audioEl || REDUCED_MOTION) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      audioCtx = new AudioCtx();
      const source = audioCtx.createMediaElementSource(audioEl);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      dataArray = new Uint8Array(analyser.frequencyBinCount);
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch {
      audioCtx = null;
      analyser = null;
      dataArray = null;
    }
  };

  const setIdleState = (langCode) => {
    const entry = VOICE_SAMPLES[langCode] || VOICE_SAMPLES.en;
    if (playBtn) playBtn.setAttribute("aria-pressed", "false");
    if (playLabel) {
      playLabel.textContent = `Play Sample Voice Triage (${entry.label})`;
    }
    if (statusEl) {
      statusEl.textContent = `Synthetic ElevenLabs demo audio (${entry.label}) · Ready`;
    }
    stopVisualizer();
  };

  if (playBtn && audioEl) {
    playBtn.addEventListener("click", () => {
      const entry = VOICE_SAMPLES[activeLang] || VOICE_SAMPLES.en;
      if (audioEl.paused) {
        if (!audioEl.getAttribute("src") || audioEl.getAttribute("src") !== entry.audio) {
          audioEl.setAttribute("src", entry.audio);
        }
        ensureAudioGraph();
        if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        const playPromise = audioEl.play();
        playBtn.setAttribute("aria-pressed", "true");
        if (playLabel) playLabel.textContent = `Pause Voice Triage (${entry.label})`;
        if (statusEl) {
          statusEl.textContent = `Playing synthetic ElevenLabs demo audio (${entry.label})`;
        }
        if (analyser && !REDUCED_MOTION) {
          renderFrame();
        } else {
          drawBars(Array.from({ length: 28 }, (_, i) => 0.45 + 0.35 * ((i % 3) / 2)), true);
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

const initSyncProbe = () => {
  const probeBtn = document.getElementById("probe-btn");
  const cell1 = document.getElementById("sync-probe-cell-1");
  const cell2 = document.getElementById("sync-probe-cell-2");
  const readout = document.getElementById("sync-readout");
  if (!probeBtn || !cell1 || !cell2 || !readout) return;

  let active = false;
  probeBtn.addEventListener("click", () => {
    active = !active;
    probeBtn.setAttribute("aria-pressed", active ? "true" : "false");
    probeBtn.textContent = active ? "Reset Parity Probe" : "Run Parity Probe";
    triggerFlap(
      cell1,
      active
        ? "PARITY VERIFIED: 0 DRIFT (synthetic check)"
        : "truth_checks.py read-only (BigSeller pushes)"
    );
    triggerFlap(
      cell2,
      active
        ? "WORKTREE GATE GREEN: READY TO PROMOTE"
        : "tokopie_autoheal.py git worktree isolation"
    );
    readout.textContent = active
      ? "Synthetic probe complete: Shopify <-> Shopee SKU ledger parity matched and git worktree verifier gate passed."
      : "ClickHouse and Hex telemetry sinks remain deferred until shadow-ledger ingestion passes full verification.";
  });
};

const initArchitectureExplorer = () => {
  const filterBtns = Array.from(document.querySelectorAll("[data-scope-filter]"));
  const scopeCols = Array.from(document.querySelectorAll("[data-scope]"));
  if (filterBtns.length && scopeCols.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-scope-filter");
        filterBtns.forEach((b) =>
          b.setAttribute("aria-pressed", b === btn ? "true" : "false")
        );
        scopeCols.forEach((col) => {
          const scope = col.getAttribute("data-scope");
          col.classList.toggle("is-dimmed", mode !== "all" && scope !== mode);
        });
      });
    });
  }

  const chapters = Array.from(document.querySelectorAll("[data-arch-chapter]"));
  const navNodes = Array.from(document.querySelectorAll("[data-arch-nav]"));
  if (!chapters.length || !navNodes.length || typeof IntersectionObserver !== "function") {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const activeId = visible.target.id;
      navNodes.forEach((node) => {
        node.classList.toggle(
          "is-current",
          node.getAttribute("data-arch-nav") === activeId
        );
      });
    },
    { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.4] }
  );

  chapters.forEach((ch) => observer.observe(ch));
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
        triggerFlap(growthPrice, "£62/mo");
        triggerFlap(scalePrice, "£196/mo");
        noteEl.textContent =
          "Indicative GBP equivalent displayed (£62/mo Growth, £196/mo Scale). Canonical billing schedule is USD ($79/mo and $249/mo).";
      } else {
        triggerFlap(growthPrice, "$79/mo");
        triggerFlap(scalePrice, "$249/mo");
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

const CORRIDOR_DETAILS = {
  tyo: "TYO · Tokyo Haneda -> Supplier purchase parsing (japan_orders.py), JA-to-EN SKU translation, and 6-digit WCO HS manifest staging.",
  cgk: "CGK · Jakarta Soekarno-Hatta -> @piebot WhatsApp and Telegram routing, Shopee stock-drift checks (truth_checks.py), and Kurasi shipping PnL.",
  lhr: "LHR · London Heathrow -> SEARCHINGPIE LTD (UK CRN 16206508) destination hub, DHL Express UK SW1 clearance, and Sonetel rollout lane.",
  jfk: "JFK · New York -> USD commercial invoice valuation, US customs HS code validation, and carrier parcel tracking correlation.",
  syd: "SYD · Sydney Kingsford Smith -> AU GST import declaration formatting, multi-warehouse inventory parity checks, and parcel exception alerts.",
};

const initCorridorTags = () => {
  const buttons = Array.from(document.querySelectorAll("[data-corridor-tag]"));
  const readout = document.getElementById("corridor-readout");
  if (!buttons.length || !readout) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-corridor-tag");
      const detail = CORRIDOR_DETAILS[code];
      if (!detail) return;
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false")
      );
      triggerFlap(readout, detail);
    });
  });
};

const ACTIVE_ROUTES = [
  { href: "index.html", label: "index.html · Concourse Overview" },
  { href: "index.html#console", label: "index.html#console · Operations Console" },
  { href: "index.html#provenance", label: "index.html#provenance · Provenance Ledger" },
  { href: "index.html#architecture", label: "index.html#architecture · System Architecture" },
  { href: "index.html#tariff", label: "index.html#tariff · Commercial Tariff" },
  { href: "privacy.html", label: "privacy.html · Privacy Policy" },
  { href: "terms.html", label: "terms.html · Terms of Service" },
];

const initNotFoundReroute = () => {
  const pathEl = document.getElementById("missing-path-readout");
  if (pathEl && typeof window !== "undefined") {
    const rawPath = window.location.pathname || "/unknown-waybill";
    pathEl.textContent = rawPath.slice(0, 96);
  }

  const scanBtn = document.getElementById("reroute-scan-btn");
  const targetEl = document.getElementById("reroute-target");
  const linkEl = document.getElementById("reroute-link");
  const statusEl = document.getElementById("reroute-status");
  if (!scanBtn || !targetEl || !linkEl) return;

  let index = 0;
  scanBtn.addEventListener("click", () => {
    index = (index + 1) % ACTIVE_ROUTES.length;
    const nextRoute = ACTIVE_ROUTES[index];
    linkEl.setAttribute("href", nextRoute.href);
    triggerFlap(targetEl, nextRoute.label);
    if (statusEl) {
      triggerFlap(statusEl, "ROUTE MATCHED");
    }
  });
};

initClocks();
initHeroSpotlight();
initTabs();
initClassificationSweep();
initVoiceLanguageSwitcher();
initSyncProbe();
initCorridorTags();
initArchitectureExplorer();
initCurrencyToggle();
initPortalDrawer();
initNotFoundReroute();
