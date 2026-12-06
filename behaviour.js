/*
  SearchingPie interactive controls (vanilla ES module, zero background network calls on load)
  - Concourse multi-zone clock (TYO / LHR) & subtle hero spotlight
  - 3D orthographic Canvas corridor globe (Live Today vs 2026-2027 Vision)
  - Solari split-flap ribbon transitions across manifest tabs and classification sweep
  - 3-tab Cross-Border Operations Console (ArrowLeft / ArrowRight / Home / End + click)
  - WCO 6-digit classification Solari decode + beam sweep & user-initiated /api/demo/classify-hs widget
  - PieAgent Voice Mesh EN / JA / ID switcher + Web Audio spectrum visualizer
  - PieSync drift parity probe + Sticky Architecture scope filter & scroll spy
  - Startup B2B USD ($) / GBP (£) switcher with split-flap price flip
  - Contact-only 14-day manual-review trial brief drawer (zero automated login)
*/
import { initCorridorGlobe } from "./globe.js?v=20261206d";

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
  const stageStatus = document.getElementById("stage-status");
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
      : "Sample Japanese purchase lines staged. Run the sweep to match each SKU to its 6-digit WCO HS code.";
    if (stageStatus) {
      stageStatus.textContent = active ? "3/3 CLEARED · CIPL READY" : "AWAITING SWEEP";
    }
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

const HS_LANE_CORRIDORS = {
  "TYO-LHR": { origin_country: "JP", destination_country: "GB" },
  "CGK-US": { origin_country: "ID", destination_country: "US" },
  "TYO-CGK": { origin_country: "JP", destination_country: "ID" },
};

const initHsClassifier = () => {
  const form = document.getElementById("hs-classifier-form");
  const skuInput = document.getElementById("hs-sku-input");
  const laneSelect = document.getElementById("hs-lane-select");
  const submitBtn = document.getElementById("hs-classify-btn");
  const resultCard = document.getElementById("hs-result-card");
  const outCode = document.getElementById("hs-out-code");
  const outDesc = document.getElementById("hs-out-desc");
  const outConf = document.getElementById("hs-out-conf");
  const outEngine = document.getElementById("hs-out-engine");
  const outLatency = document.getElementById("hs-out-latency");
  const outNote = document.getElementById("hs-out-note");
  const sampleBtns = Array.from(document.querySelectorAll(".hs-sample-btn[data-hs-sku]"));

  if (
    !form ||
    !skuInput ||
    !laneSelect ||
    !submitBtn ||
    !resultCard ||
    !outCode ||
    !outDesc ||
    !outConf ||
    !outEngine ||
    !outLatency ||
    !outNote
  ) {
    return;
  }

  sampleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sampleSku = btn.getAttribute("data-hs-sku") || "";
      const sampleLane = btn.getAttribute("data-hs-lane") || "TYO-LHR";
      skuInput.value = sampleSku;
      if (HS_LANE_CORRIDORS[sampleLane]) {
        laneSelect.value = sampleLane;
      }
      sampleBtns.forEach((other) => {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
      resultCard.setAttribute("data-state", "standby");
      outNote.textContent = "Sample SKU staged. Choose Classify SKU to submit to /api/demo/classify-hs.";
    });
  });

  skuInput.addEventListener("input", () => {
    sampleBtns.forEach((btn) => {
      const matches = (btn.getAttribute("data-hs-sku") || "") === skuInput.value.trim();
      btn.setAttribute("aria-pressed", matches ? "true" : "false");
    });
  });

  const renderStaticPreviewNotice = (ms) => {
    resultCard.setAttribute("data-state", "preview");
    triggerFlap(outCode, "PREVIEW");
    outDesc.textContent =
      "Local static preview mode. Live classifier endpoint responds at searchingpie.com/api/demo/classify-hs.";
    outConf.textContent = "--";
    outEngine.textContent = "static-preview";
    outLatency.textContent = `${ms} ms`;
    outNote.textContent =
      "Local static server does not host the Cloudflare Worker route; production requests classify via /api/demo/classify-hs.";
  };

  const renderErrorState = (message, ms) => {
    resultCard.setAttribute("data-state", "error");
    outCode.textContent = "ERROR";
    outDesc.textContent = message;
    outConf.textContent = "--";
    outEngine.textContent = "validation";
    outLatency.textContent = `${ms} ms`;
    outNote.textContent = "Adjust the SKU title (3 to 240 characters) and submit again.";
  };

  const renderSuccessState = (data, clientMs) => {
    const hsCode = typeof data.hs_code === "string" ? data.hs_code : "--.--";
    const desc = typeof data.english_description === "string" ? data.english_description : "--";
    const confNum = Number(data.confidence);
    const confText = Number.isFinite(confNum) ? `${Math.round(confNum * 100)}%` : "--";
    const engineText = typeof data.engine === "string" ? data.engine : "wco-2022-rules";
    const serverMs = Number(data.latency_ms);
    const latencyText = `${Number.isFinite(serverMs) ? Math.round(serverMs) : clientMs} ms`;
    const chapterText =
      data.chapter && data.chapter_title ? `Ch. ${data.chapter} (${data.chapter_title}) · ` : "";

    resultCard.setAttribute("data-state", "classified");
    triggerFlap(outCode, hsCode);
    outDesc.textContent = desc;
    outConf.textContent = confText;
    outEngine.textContent = engineText;
    outLatency.textContent = latencyText;
    outNote.textContent = `${chapterText}${data.duty_note || "6-digit WCO HS 2022 match complete."}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const skuTitle = skuInput.value.trim().replace(/\s+/g, " ");
    if (skuTitle.length < 3) {
      renderErrorState("Enter at least 3 characters in the Supplier SKU Title field.", 0);
      skuInput.focus();
      return;
    }

    const corridor = HS_LANE_CORRIDORS[laneSelect.value] || HS_LANE_CORRIDORS["TYO-LHR"];
    const startedAt = performance.now();
    const elapsedMs = () => Math.max(1, Math.round(performance.now() - startedAt));

    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.textContent = "Classifying...";

    try {
      let response;
      try {
        response = await fetch("/api/demo/classify-hs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sku_title: skuTitle,
            origin_country: corridor.origin_country,
            destination_country: corridor.destination_country,
          }),
        });
      } catch {
        renderStaticPreviewNotice(elapsedMs());
        return;
      }

      let payload = null;
      try {
        const rawText = await response.text();
        if (rawText) {
          payload = JSON.parse(rawText);
        }
      } catch {
        payload = null;
      }

      if (
        response.status === 404 ||
        response.status === 405 ||
        response.status === 501 ||
        !payload ||
        typeof payload !== "object"
      ) {
        renderStaticPreviewNotice(elapsedMs());
        return;
      }

      if (!response.ok || !payload.ok) {
        const errMsg =
          typeof payload.error === "string" && payload.error
            ? payload.error
            : `Endpoint returned HTTP ${response.status}.`;
        renderErrorState(errMsg, elapsedMs());
        return;
      }

      renderSuccessState(payload, elapsedMs());
    } finally {
      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      submitBtn.textContent = "Classify SKU";
    }
  });
};

const VOICE_SAMPLES = {
  en: {
    label: "EN",
    audio: "audio/triage-en.mp3",
    query:
      "Order #SYN-8841 cleared London customs two days ago. Has DHL scanned it out for final delivery?",
    reply:
      "Matched tracking CC410299104ID to DHL Express waybill 7710948210 via DHL Waybill Matcher. Confirmed out for morning delivery in London SW1.",
    rollout:
      "Planned UK Sonetel voice callback (ElevenLabs, Deepgram, Cartesia) reads the confirmed DHL delivery window aloud and transfers carrier exceptions directly to ops.",
  },
  ja: {
    label: "JA",
    audio: "audio/triage-ja.mp3",
    query:
      "注文番号 #SYN-8841 の通関書類（CIPL）とDHL追跡番号を確認したいです。",
    reply:
      "注文 #SYN-8841 の6桁HSコード付きCIPLは作成済みです。DHL送り状番号 7710948210 は現在ロンドン市内で配達中として照合されています。",
    rollout:
      "UK Sonetel + ElevenLabs / Deepgram / Cartesia の音声コールバックで、仕入先SKU翻訳と通関完了ステータスを担当者へ直接案内します。",
  },
  id: {
    label: "ID",
    audio: "audio/triage-id.mp3",
    query:
      "Paket #SYN-8841 status posisinya di mana dan apakah dokumen HS code sudah lolos?",
    reply:
      "Dokumen CIPL dengan klasifikasi WCO 6-digit sudah valid. Resi POS CC410299104ID terhubung ke resi DHL 7710948210 dan sedang dalam pengantaran akhir.",
    rollout:
      "Panggilan suara otomatis (UK Sonetel + ElevenLabs / Deepgram / Cartesia) mengonfirmasi rilis bea cukai tanpa pemeriksaan manual.",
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
        ctx.fillStyle = "#435770";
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
        : "PieSync Parity Guard read-only (BigSeller pushes)"
    );
    triggerFlap(
      cell2,
      active
        ? "WORKTREE GATE GREEN: READY TO PROMOTE"
        : "Isolated Auto-Heal Runner git worktree isolation"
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
  const starterPrice = document.getElementById("price-starter");
  const scalePrice = document.getElementById("price-scale");
  const noteEl = document.getElementById("tariff-currency-note");
  if (!buttons.length || !starterPrice || !scalePrice || !noteEl) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cur = btn.getAttribute("data-currency");
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false")
      );
      if (cur === "GBP") {
        triggerFlap(starterPrice, "£23/mo");
        triggerFlap(scalePrice, "£78/mo");
        noteEl.textContent =
          "Indicative GBP equivalents shown (£23/mo Starter, £78/mo Scale). Plans bill in USD ($29/mo and $99/mo) after your 14-day manual-review free trial.";
      } else {
        triggerFlap(starterPrice, "$29/mo");
        triggerFlap(scalePrice, "$99/mo");
        noteEl.textContent =
          "Plans bill in USD ($29/mo Starter, $99/mo Scale) after your 14-day manual-review free trial. Switch to GBP for indicative UK budgeting.";
      }
    });
  });
};

const CONTACT_SCHEME = [71, 75, 67, 70, 94, 69, 16];
const CONTACT_DEST = [
  75, 78, 71, 67, 68, 106, 89, 79, 75, 88, 73, 66, 67, 68, 77, 90, 67, 79, 4, 73, 69, 71,
];
const decodeContact = (arr) => arr.map((n) => String.fromCharCode(n ^ 42)).join("");

const TIER_MAP = {
  Starter: { tier: "Starter ($29/mo)", skus: "Under 1,000 SKUs" },
  Scale: { tier: "Scale ($99/mo)", skus: "2,500–15,000 SKUs" },
  Enterprise: { tier: "Enterprise (Custom)", skus: "15,000+ SKUs" },
  General: { tier: "General Inquiry", skus: "Under 1,000 SKUs" },
};

const initContactDrawer = () => {
  const drawer = document.getElementById("contact-drawer");
  const backdrop = document.getElementById("contact-backdrop");
  const form = document.getElementById("contact-form");
  const openTriggers = Array.from(document.querySelectorAll("[data-open-contact]"));
  const closeBtn = document.getElementById("contact-close-btn");
  const tierBtns = Array.from(document.querySelectorAll("[data-brief-tier]"));
  const laneBtns = Array.from(document.querySelectorAll("[data-brief-lane]"));
  const skuBtns = Array.from(document.querySelectorAll("[data-brief-skus]"));
  const hpInput = document.getElementById("brief-website");
  const nameInput = document.getElementById("brief-name");
  const emailInput = document.getElementById("brief-email");
  const companyInput = document.getElementById("brief-company");
  const notesInput = document.getElementById("brief-notes");
  const previewEl = document.getElementById("brief-preview");
  const copyBtn = document.getElementById("contact-copy-btn");
  const feedback = document.getElementById("contact-feedback");
  if (!drawer || !backdrop || !form || !previewEl) {
    return;
  }

  let lastTrigger = null;
  let selectedTier = "Starter ($29/mo)";
  let selectedSkus = "Under 1,000 SKUs";
  const selectedLanes = new Set(["JP", "UK"]);

  const setFeedback = (message, ok) => {
    if (!feedback) return;
    feedback.hidden = false;
    feedback.className = `contact-feedback ${ok ? "contact-feedback--ok" : "contact-feedback--error"}`;
    feedback.textContent = message;
  };

  const buildBrief = () => {
    const lanes = laneBtns
      .map((b) => b.getAttribute("data-brief-lane"))
      .filter((code) => selectedLanes.has(code));
    const laneText = lanes.length ? lanes.join(", ") : "To be confirmed";
    const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Not provided";
    const senderEmail = emailInput && emailInput.value.trim() ? emailInput.value.trim() : "Not provided";
    const company = companyInput && companyInput.value.trim() ? companyInput.value.trim() : "Not provided";
    const notes = notesInput && notesInput.value.trim()
      ? notesInput.value.trim()
      : "Customs CIPL classification, merchant triage, or stock parity";

    const subject = `SearchingPie Inquiry - ${selectedTier}`;
    const body = [
      "Hello Jenny Lu and Marcel Yu,",
      "",
      "I would like to submit an inquiry regarding SearchingPie:",
      "",
      `Sender Name: ${senderName}`,
      `Sender Email: ${senderEmail}`,
      `Target Plan: ${selectedTier}`,
      `Active Trade Lanes: ${laneText}`,
      `Approximate Catalog Volume: ${selectedSkus}`,
      `Company: ${company}`,
      `Workflow Focus: ${notes}`,
      "",
      "Please let us know what sample manifest or corridor details you need for manual review.",
    ].join("\n");

    return { subject, body, summary: body.split("\n").slice(4, 11).join("\n") };
  };

  const syncBrief = () => {
    tierBtns.forEach((b) =>
      b.setAttribute("aria-pressed", b.getAttribute("data-brief-tier") === selectedTier ? "true" : "false")
    );
    laneBtns.forEach((b) =>
      b.setAttribute("aria-pressed", selectedLanes.has(b.getAttribute("data-brief-lane")) ? "true" : "false")
    );
    skuBtns.forEach((b) =>
      b.setAttribute("aria-pressed", b.getAttribute("data-brief-skus") === selectedSkus ? "true" : "false")
    );
    const { summary } = buildBrief();
    previewEl.textContent = summary;
  };

  const openDrawer = (trigger) => {
    lastTrigger = trigger || document.activeElement;
    const presetKey = trigger && trigger.getAttribute("data-contact-tier");
    const preset = presetKey && TIER_MAP[presetKey];
    if (preset) {
      selectedTier = preset.tier;
      selectedSkus = preset.skus;
    }
    if (feedback) feedback.hidden = true;
    syncBrief();
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (typeof window !== "undefined" && window.location.hash === "#contact" && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  openTriggers.forEach((btn) => btn.addEventListener("click", () => openDrawer(btn)));
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) closeDrawer();
  });

  tierBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      selectedTier = btn.getAttribute("data-brief-tier") || selectedTier;
      syncBrief();
    })
  );
  laneBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-brief-lane");
      if (!code) return;
      if (selectedLanes.has(code)) selectedLanes.delete(code);
      else selectedLanes.add(code);
      syncBrief();
    })
  );
  skuBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      selectedSkus = btn.getAttribute("data-brief-skus") || selectedSkus;
      syncBrief();
    })
  );
  [nameInput, emailInput, companyInput, notesInput].forEach((inputEl) => {
    if (inputEl) inputEl.addEventListener("input", syncBrief);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (hpInput && hpInput.value.trim()) {
      return;
    }
    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!nameVal) {
      setFeedback("Please enter your name and a valid work email before submitting.", false);
      if (nameInput) nameInput.focus();
      return;
    }
    if (!validEmail) {
      setFeedback("Please enter your name and a valid work email before submitting.", false);
      if (emailInput) emailInput.focus();
      return;
    }
    const { subject, body } = buildBrief();
    const targetUrl =
      `${decodeContact(CONTACT_SCHEME)}${decodeContact(CONTACT_DEST)}` +
      `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const link = document.createElement("a");
    link.href = targetUrl;
    link.click();
    setFeedback(
      "Inquiry ready in your default mail app. Founders review all B2B requests within 1 business day. If no mail app opened, click Copy Formatted Inquiry above.",
      true
    );
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const { subject, body } = buildBrief();
      const clipText = `Subject: ${subject}\n\n${body}`;
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(clipText);
          copied = true;
        } catch {
          copied = false;
        }
      }
      if (!copied) {
        const tmp = document.createElement("textarea");
        tmp.value = clipText;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.left = "-9999px";
        document.body.appendChild(tmp);
        tmp.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(tmp);
      }
      setFeedback(
        copied
          ? "Formatted inquiry copied to clipboard. Use Submit Inquiry via Mail App to open a pre-addressed message, or paste the summary directly."
          : "Clipboard permission blocked by browser. Click Submit Inquiry via Mail App or copy the summary preview above.",
        copied
      );
    });
  }

  const checkContactHash = () => {
    if (typeof window !== "undefined" && window.location.hash === "#contact") {
      openDrawer(null);
    }
  };
  checkContactHash();
  if (typeof window !== "undefined") {
    window.addEventListener("hashchange", checkContactHash);
  }

  syncBrief();
};

const CORRIDOR_DETAILS = {
  tyo: "TYO · Tokyo Haneda -> Japan Purchase Parser ingestion, JA-to-EN SKU translation, and 6-digit WCO HS manifest staging.",
  cgk: "CGK · Jakarta Soekarno-Hatta -> @piebot WhatsApp and Telegram routing, PieSync Parity Guard drift checks, and Landed Freight Margin Ledger.",
  lhr: "LHR · London Heathrow -> SEARCHINGPIE LTD (UK CRN 16206508) destination hub, DHL Express UK SW1 clearance, and Sonetel rollout lane.",
  jfk: "JFK · New York -> USD commercial invoice valuation, US customs HS code validation, and carrier parcel tracking correlation.",
  syd: "SYD · Sydney Kingsford Smith -> AU GST import declaration formatting, multi-warehouse inventory parity checks, and parcel exception alerts.",
};

const CORRIDOR_PLATES = {
  tyo: {
    src: "art/yubin-postbox.webp",
    tag: "HERITAGE DISPATCH PLATE · TYO -> LHR",
    alt: "Illustrated Japanese red postal pillar box with Pie emblem and airmail parcels",
  },
  cgk: {
    src: "art/jakarta-courier.webp",
    tag: "ORIGIN DISPATCH PLATE · CGK -> GLOBAL",
    alt: "Illustrated SearchingPie Jakarta courier carrying cross-border kraft parcel",
  },
  lhr: {
    src: "art/london-dispatch.webp",
    tag: "UK CLEARINGHOUSE PLATE · LHR -> EU/UK",
    alt: "Illustrated London royal guard wearing a gold P emblem beside a classic red UK telephone box",
  },
  jfk: {
    src: "art/liberty-dispatch.webp",
    tag: "NORTH AMERICA PLATE · JFK -> US/CA",
    alt: "Illustrated Liberty Pie holding an amber torch and kraft customs ledger",
  },
  syd: {
    src: "art/maritime-dispatch.webp",
    tag: "APAC MARITIME PLATE · SYD -> AU/NZ",
    alt: "Illustrated maritime courier in navy-and-vermilion uniform with cross-border lifebuoy",
  },
};

const initCorridorTags = () => {
  const buttons = Array.from(document.querySelectorAll("[data-corridor-tag]"));
  const readout = document.getElementById("corridor-readout");
  const plateImg = document.getElementById("provenance-plate-img");
  const plateTag = document.getElementById("provenance-plate-tag");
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

      const plate = CORRIDOR_PLATES[code];
      if (plate && plateImg && plateImg.getAttribute("src") !== plate.src) {
        if (plateTag) plateTag.textContent = plate.tag;
        if (REDUCED_MOTION) {
          plateImg.setAttribute("src", plate.src);
          plateImg.setAttribute("alt", plate.alt);
        } else {
          plateImg.classList.add("is-plate-swapping");
          window.setTimeout(() => {
            plateImg.onload = () => plateImg.classList.remove("is-plate-swapping");
            plateImg.setAttribute("src", plate.src);
            plateImg.setAttribute("alt", plate.alt);
          }, 140);
        }
      }
    });
  });
};

const ACTIVE_ROUTES = [
  { href: "/", label: "/ · Concourse Overview" },
  { href: "/#console", label: "/#console · Operations Console" },
  { href: "/#corridors", label: "/#corridors · 3D Corridor Map" },
  { href: "/#provenance", label: "/#provenance · Provenance Ledger" },
  { href: "/#architecture", label: "/#architecture · System Architecture" },
  { href: "/#tariff", label: "/#tariff · Startup Pricing" },
  { href: "/#trial", label: "/#trial · 14-Day Free Trial" },
  { href: "/privacy.html", label: "/privacy.html · Privacy Policy" },
  { href: "/terms.html", label: "/terms.html · Terms of Service" },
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
initHsClassifier();
initVoiceLanguageSwitcher();
initSyncProbe();
initCorridorGlobe();
initCorridorTags();
initArchitectureExplorer();
initCurrencyToggle();
initContactDrawer();
initNotFoundReroute();
