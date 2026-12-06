/* Zero-dependency 3D orthographic Canvas world globe for SearchingPie corridors. */
const DEG = Math.PI / 180;

const LAND_RAW = [
  [-9,37,-6,36,0,39,3,43,8,44,12,42,16,38,18,41,14,45,20,40,23,37,26,40,29,41,27,37,36,36,35,31,32.5,30,35,28,40,20,43.5,12.5,50,15,59.5,22,56,26,51,26,48,30,57,25.5,66,25,69,22,73,19,77.5,8,80.5,13,86,20,90,22,94,16,98,14,100,7,103.8,1.3,104.2,3,102,7,100.5,13.5,105,10,109,12,108,16,106,21,114,22.2,120,25,122,31,120,35,122.5,37,118,39,124,40,126.5,35,129,35.2,129,39,131,43,136,45,141,53,138,56,146,59,156,59,157,51,162,56,165,60,174,62,178,66,160,70,140,73,125,73,104,77,85,73,68,70,60,69,42,67,30,70,25,71,16,69,10,64,5,61,8,58,11,59,13,56,18,59,21,64,25,65,22,60,28,60,21,55,14,54,10,55,9,57,8.5,54,4,52,1,51,-4.5,48.5,-1.5,43.5,-9,43],
  [-5.5,50.1,-1.5,50.7,1.7,51.3,1.7,52.8,0,53.5,-1.5,55.5,-2,57.7,-3.2,58.6,-5.5,58.3,-5.6,55.8,-3.5,54,-5,51.7],
  [-10,51.8,-6.2,52.2,-5.5,54.8,-8.5,55.2,-10,53.8],
  [130,31.5,131.5,33,134.5,33.5,136.5,34.5,139.8,35.3,140.8,36,141.5,38.5,141.5,41,140,41,139.5,38,137,37,135,35.6,131.5,34.4,129.8,33],
  [140,41.6,143.5,42,145.5,43.3,144.5,44.2,141.7,45.4,141,43.3],
  [95.5,5.5,98,3,103.5,0.5,105.8,-5.8,104,-5.8,100.5,-1.5,97,2],
  [105.5,-6.2,108.5,-6.6,114.4,-7.8,114.3,-8.6,109,-7.8,105.5,-6.9],
  [109,-1,112,-3.2,116.5,-3.6,118.5,1,118.5,5.5,116.5,7,113.5,3.5,110,1.6],
  [119,-5.2,122.5,-4.5,121.5,-1.5,125,1.5,121,1.2,119.5,-1.5],
  [131,-1.5,138,-5,143,-8.5,150.5,-10.5,148,-7,141,-2.6,134,-1],
  [120,14,122.5,13,124,13.5,122.5,18.4,120.5,18.4],
  [122,7,126.2,6.2,126.3,9.5,123.5,8.5],
  [120.2,22,121.6,22.8,121.9,25.2,120.8,24.8],
  [114,-22,115,-34,124,-34,131,-31.8,138.5,-35.5,145,-38.5,150,-37.5,153.5,-28,149,-21,145.5,-15,142.5,-11,141,-16,136.5,-15,136,-12,130,-12.5,124,-15,122,-18],
  [167,-46,171,-44.5,174,-41,178,-37.7,175,-35.5,173,-39.5,170,-43],
  [-17,14.7,-13,9,-7.5,4.5,1,6,9,4,9,-1,12,-6,13,-16,18.5,-34.4,26,-34,32.5,-26,35,-24,40.5,-15,40,-5,45,2,51.3,11.8,43,11.5,38,18,33,28,32.5,31.2,25,31.5,15,32.5,10.5,37,3,36.8,-5.5,35.8,-10,30,-16,21],
  [44,-25,47,-25,49.5,-15.5,49.2,-12,46,-16,43.5,-22],
  [-165,61,-152,58,-138,59,-129,52,-124,48,-124,40,-118,33.5,-110,23,-114,31,-106,21,-97,16,-88,13,-83,10,-78,9,-83,15,-88,16,-87,21,-91,20,-97,22,-97,27,-90,29,-82,28,-80.5,25,-80,30,-75.5,35.5,-74,40.7,-70,42,-66,44.5,-60,46,-53,47.5,-56,52,-65,60,-78,62,-80,53,-92,57,-95,64,-110,68,-135,69,-156,71,-166,68],
  [-44,60,-36,65,-22,71,-18,80,-35,83,-55,81,-70,76,-54,68,-51,63],
  [-84.5,22,-74.5,20,-75.5,21.2,-83,23],
  [-24,64,-14,64.5,-15,66.2,-23.5,66],
  [-78,9,-80,2,-81,-5,-77,-12,-71,-18,-71,-30,-74,-42,-74,-52,-68,-55,-65,-52,-65,-42,-58,-38,-53,-34,-48,-26,-41,-22,-38,-14,-35,-6,-42,-3,-50,0,-53,5,-62,10,-72,11.5],
];

const HUBS = {
  tyo: { code: "TYO", title: "TYO · Tokyo, Japan", lat: 35.68, lon: 139.65, ox: 10, oy: -8, tier: "live", pill: "LIVE TODAY", meta: "35.68 N, 139.65 E · APAC ORIGIN", summary: "Supplier purchase order parsing, JA-to-EN SKU translation, 6-digit WCO HS matching, and verified CIPL workbook exports.", stack: "PieCustoms Manifest Engine · Japan Purchase Parser", lanes: "TYO -> LHR, CGK, JFK, YYZ, SYD", vision: "Bedrock & Vertex AI multimodal invoice OCR + Firecrawl customs bulletin checks" },
  cgk: { code: "CGK", title: "CGK · Jakarta, Indonesia", lat: -6.2, lon: 106.85, ox: -38, oy: 8, tier: "live", pill: "LIVE TODAY", meta: "6.20 S, 106.85 E · CONSOLIDATION & TRIAGE", summary: "Shopee and Shopify read-only parity checks during BigSeller pushes, Kurasi unit-margin tracking, and @piebot WhatsApp/Telegram routing.", stack: "PieSync Parity Guard · WhatsApp & Telegram Bridges · Marketplace SLA Watcher", lanes: "CGK <-> TYO, LHR, SYD", vision: "E2B / Daytona isolated ERP sandboxes + ClickHouse margin OLAP" },
  lhr: { code: "LHR", title: "LHR · London, United Kingdom", lat: 51.47, lon: -0.45, ox: -38, oy: -10, tier: "live", pill: "LIVE TODAY", meta: "51.47 N, 0.45 W · HQ & CLEARINGHOUSE", summary: "SEARCHINGPIE LTD registered headquarters (CRN 16206508), DHL Express UK customs reconciliation, and B2B manual review onboarding.", stack: "DHL Waybill Matcher · Richpanel MCP · ElevenLabs Creator", lanes: "LHR <-> TYO, CGK, JFK, YYZ", vision: "UK 020 Sonetel carrier callbacks over ElevenLabs, Deepgram, and Cartesia" },
  jfk: { code: "JFK", title: "JFK · New York, United States", lat: 40.64, lon: -73.78, ox: 10, oy: 8, tier: "live", pill: "LIVE TODAY", meta: "40.64 N, 73.78 W · NORTH AMERICA ENTRY", summary: "USD commercial invoice staging, US import 6-digit WCO HS checks, and parcel tracking correlation across trans-Atlantic and Pacific freight.", stack: "PieCustoms USD Valuation · Carrier Waybill Lookup", lanes: "JFK <-> TYO, LHR", vision: "Regional multi-cloud invoice reasoning + carrier exception callbacks" },
  yyz: { code: "YYZ", title: "YYZ · Toronto, Canada", lat: 43.68, lon: -79.62, ox: -38, oy: -10, tier: "live", pill: "LIVE TODAY", meta: "43.68 N, 79.62 W · CANADA CORRIDOR", summary: "Bilingual customs invoice line classification and multi-carrier delivery reconciliation for Canadian cross-border orders.", stack: "PieCustoms CIPL · Multi-Carrier Waybill Checks", lanes: "YYZ <-> TYO, LHR", vision: "Automated tax and duty classification feeds + PostHog analytics" },
  syd: { code: "SYD", title: "SYD · Sydney, Australia", lat: -33.95, lon: 151.18, ox: 10, oy: -8, tier: "live", pill: "LIVE TODAY", meta: "33.95 S, 151.18 E · OCEANIA DESTINATION", summary: "AU GST import manifest checks, stock drift monitoring across Asia-Pacific stores, and delivery exception routing.", stack: "PieCustoms Manifest Engine · Isolated Auto-Heal Runner", lanes: "SYD <-> TYO, CGK", vision: "Low-latency regional voice alerts + ClickHouse corridor PnL" },
  fra: { code: "FRA", title: "FRA · Frankfurt, Germany", lat: 50.03, lon: 8.57, ox: 10, oy: 8, tier: "vision", pill: "2026–2027 VISION", meta: "50.03 N, 8.57 E · EU FREIGHT EXPANSION", summary: "Target European mainland clearinghouse hub connecting EU customs brokers with multi-language chat and carrier voice callbacks.", stack: "Planned: PieAgent Voice · EU Data Residency Options", lanes: "FRA <-> LHR, DXB, ICN", vision: "EU import CIPL schema validators + Azure Foundry classification nodes" },
  sin: { code: "SIN", title: "SIN · Singapore", lat: 1.36, lon: 103.99, ox: 10, oy: -10, tier: "vision", pill: "2026–2027 VISION", meta: "1.36 N, 103.99 E · SEA CONSOLIDATION", summary: "Regional Southeast Asia staging hub connecting Cloudflare Workers edge webhooks with E2B and Daytona sandboxed ERP reconciliation.", stack: "Planned: Cloudflare Workers · ClickHouse + Hex OLAP", lanes: "SIN <-> CGK, TYO, SYD, DXB", vision: "Real-time landed margin warehouse across ASEAN marketplaces" },
  icn: { code: "ICN", title: "ICN · Seoul, South Korea", lat: 37.46, lon: 126.44, ox: -38, oy: -10, tier: "vision", pill: "2026–2027 VISION", meta: "37.46 N, 126.44 E · NORTH ASIA LANE", summary: "Extension of catalog translation pipelines to Korean supplier purchase orders and cosmetics/electronics HS6 matching.", stack: "Planned: Multilingual Supplier OCR · Bedrock / ModelArk", lanes: "ICN <-> TYO, FRA, LAX", vision: "Multi-language supplier purchase parsing across KR and JP lanes" },
  dxb: { code: "DXB", title: "DXB · Dubai, UAE", lat: 25.25, lon: 55.36, ox: 10, oy: 8, tier: "vision", pill: "2026–2027 VISION", meta: "25.25 N, 55.36 E · EMEA TRANSIT BRIDGE", summary: "Planned air-freight relay monitoring between East Asia manufacturing lanes and European destination brokers.", stack: "Planned: LiveKit / Deepgram Carrier Exception Voice", lanes: "DXB <-> LHR, FRA, SIN", vision: "24/7 time-zone voice exception handoff across EMEA and APAC" },
  lax: { code: "LAX", title: "LAX · Los Angeles, United States", lat: 33.94, lon: -118.41, ox: -38, oy: 8, tier: "vision", pill: "2026–2027 VISION", meta: "33.94 N, 118.41 W · TRANS-PACIFIC GATE", summary: "West Coast freight consolidation entry paired with automated carrier scanning and sandboxed warehouse sync.", stack: "Planned: E2B Browser Sandboxes · US West Routing", lanes: "LAX <-> TYO, ICN, JFK", vision: "Unified US coastal manifest clearing and exception telemetry" },
};

const CORRIDORS = [
  ["tyo", "lhr", "live", "#F2B705", 0.16, 0.0],
  ["lhr", "jfk", "live", "#F2B705", 0.15, 0.2],
  ["tyo", "jfk", "live", "#F2B705", 0.13, 0.4],
  ["tyo", "cgk", "live", "#34D399", 0.19, 0.1],
  ["cgk", "lhr", "live", "#34D399", 0.14, 0.5],
  ["tyo", "syd", "live", "#34D399", 0.18, 0.7],
  ["cgk", "syd", "live", "#34D399", 0.21, 0.3],
  ["lhr", "yyz", "live", "#34D399", 0.17, 0.8],
  ["tyo", "yyz", "live", "#F2B705", 0.14, 0.6],
  ["lhr", "fra", "vision", "#F06449", 0.22, 0.1],
  ["lhr", "dxb", "vision", "#F06449", 0.17, 0.4],
  ["fra", "dxb", "vision", "#F06449", 0.18, 0.7],
  ["sin", "cgk", "vision", "#38BDF8", 0.24, 0.2],
  ["sin", "tyo", "vision", "#38BDF8", 0.18, 0.5],
  ["sin", "syd", "vision", "#38BDF8", 0.19, 0.8],
  ["dxb", "sin", "vision", "#38BDF8", 0.16, 0.3],
  ["lax", "jfk", "vision", "#38BDF8", 0.20, 0.6],
  ["tyo", "icn", "vision", "#F2B705", 0.24, 0.15],
  ["icn", "lax", "vision", "#F2B705", 0.15, 0.45],
  ["tyo", "lax", "vision", "#F2B705", 0.15, 0.75],
  ["fra", "icn", "vision", "#F2B705", 0.14, 0.9],
];

const llToVec = (lat, lon) => {
  const phi = lat * DEG;
  const lam = lon * DEG;
  const c = Math.cos(phi);
  return [c * Math.sin(lam), Math.sin(phi), c * Math.cos(lam)];
};

const ensureCCW = (pts) => {
  let area = 0;
  for (let i = 0; i < pts.length; i += 1) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  return area < 0 ? pts.reverse() : pts;
};

const LAND_VECS = LAND_RAW.map((flat) => {
  const pts = [];
  for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
  return ensureCCW(pts).map(([lon, lat]) => llToVec(lat, lon));
});

const buildArc = (uA, uB, steps = 32) => {
  const dot = Math.max(-1, Math.min(1, uA[0] * uB[0] + uA[1] * uB[1] + uA[2] * uB[2]));
  const omega = Math.acos(dot);
  const sinO = Math.sin(omega);
  const h = Math.max(0.06, Math.min(0.24, 0.06 + 0.15 * (omega / Math.PI)));
  const pts = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const wA = sinO > 1e-4 ? Math.sin((1 - t) * omega) / sinO : 1 - t;
    const wB = sinO > 1e-4 ? Math.sin(t * omega) / sinO : t;
    const lift = 1 + h * Math.sin(Math.PI * t);
    pts.push([(uA[0] * wA + uB[0] * wB) * lift, (uA[1] * wA + uB[1] * wB) * lift, (uA[2] * wA + uB[2] * wB) * lift]);
  }
  return pts;
};

const rotPt = (v, cy, sy, cp, sp) => {
  const x1 = v[0] * cy - v[2] * sy;
  const z1 = v[0] * sy + v[2] * cy;
  return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp];
};

const angleDelta = (from, to) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

const clipHorizon = (verts) => {
  const runs = [];
  let cur = null;
  let crosses = false;
  const n = verts.length;
  const normLimb = (ax, ay, az, bx, by, bz) => {
    const t = az / (az - bz);
    const ix = ax + (bx - ax) * t;
    const iy = ay + (by - ay) * t;
    const r = Math.hypot(ix, iy) || 1;
    return [ix / r, iy / r, 0];
  };
  for (let i = 0; i < n; i += 1) {
    const a = verts[i];
    const b = verts[(i + 1) % n];
    const inA = a[2] >= 0;
    const inB = b[2] >= 0;
    if (inA && inB) {
      if (!cur) cur = [a];
      cur.push(b);
    } else if (inA && !inB) {
      crosses = true;
      if (!cur) cur = [a];
      cur.push(normLimb(a[0], a[1], a[2], b[0], b[1], b[2]));
      runs.push(cur);
      cur = null;
    } else if (!inA && inB) {
      crosses = true;
      cur = [normLimb(a[0], a[1], a[2], b[0], b[1], b[2]), b];
    }
  }
  if (cur && cur.length) {
    if (runs.length && runs[0][0] === cur[cur.length - 1]) {
      runs[0] = cur.concat(runs[0].slice(1));
    } else {
      runs.push(cur);
    }
  }
  return { runs, crosses };
};

export const initCorridorGlobe = () => {
  const section = document.getElementById("corridors");
  const canvas = document.getElementById("corridor-globe-canvas");
  if (!section || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const REDUCED = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const modeBtns = Array.from(document.querySelectorAll("[data-set-globe-mode]"));
  const hubBtns = Array.from(document.querySelectorAll("[data-globe-hub]"));
  const spinBtn = document.getElementById("globe-spin-btn");
  const resetBtn = document.getElementById("globe-reset-btn");
  const modeBadge = document.getElementById("globe-mode-badge");
  const mHubs = document.getElementById("globe-metric-hubs");
  const mLanes = document.getElementById("globe-metric-lanes");
  const mScope = document.getElementById("globe-metric-scope");
  const coordsEl = document.getElementById("globe-coords");
  const telTitle = document.getElementById("globe-telemetry-title");
  const telMeta = document.getElementById("globe-telemetry-meta");
  const telPill = document.getElementById("globe-telemetry-pill");
  const telSummary = document.getElementById("globe-telemetry-summary");
  const telStack = document.getElementById("globe-telemetry-stack");
  const telLanes = document.getElementById("globe-telemetry-lanes");
  const telVision = document.getElementById("globe-telemetry-upgrade");
  const modeSummaryEl = document.getElementById("globe-mode-summary");

  Object.values(HUBS).forEach((h) => { h.vec = llToVec(h.lat, h.lon); });
  const ARCS = CORRIDORS.map(([a, b, tier, color, speed, phase]) => ({
    a, b, tier, color, speed, phase, pts: buildArc(HUBS[a].vec, HUBS[b].vec),
  }));

  const GRAT = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const r = [];
    for (let lon = -180; lon <= 180; lon += 12) r.push(llToVec(lat, lon));
    GRAT.push({ eq: lat === 0, pts: r });
  }
  for (let lon = -150; lon <= 180; lon += 30) {
    const r = [];
    for (let lat = -84; lat <= 84; lat += 10) r.push(llToVec(lat, lon));
    GRAT.push({ eq: false, pts: r });
  }

  let mode = "live";
  let selectedHub = "tyo";
  let yaw = 112 * DEG;
  let pitch = 18 * DEG;
  let flyTarget = null;
  let visionAlpha = 0;
  let userPaused = REDUCED;
  let dragPauseUntil = 0;
  let dragging = false;
  let dragMoved = 0;
  let lastX = 0;
  let lastY = 0;
  let inView = true;
  let rafId = null;
  let w = 640;
  let h = 440;
  let cx = 320;
  let cyScr = 220;
  let R = 182;

  const updateHUD = () => {
    const hub = HUBS[selectedHub] || HUBS.tyo;
    section.setAttribute("data-globe-mode", mode);
    modeBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-set-globe-mode") === mode ? "true" : "false"));
    hubBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-globe-hub") === selectedHub ? "true" : "false"));
    if (modeBadge) {
      modeBadge.textContent = mode === "vision" ? "2026–2027 VISION · 11 HUBS" : "LIVE TODAY · 6 HUBS";
      modeBadge.className = mode === "vision" ? "pill-rollout mono" : "status-tag-live mono";
    }
    if (mHubs) mHubs.textContent = mode === "vision" ? "11 TARGETS" : "6 ACTIVE";
    if (mLanes) mLanes.textContent = mode === "vision" ? "20 LANES" : "8 LANES";
    if (mScope) mScope.textContent = mode === "vision" ? "GLOBAL VISION" : "LIVE OPS";
    if (modeSummaryEl) {
      modeSummaryEl.textContent = mode === "vision"
        ? "Grant-funded expansion adds FRA, SIN, ICN, DXB, and LAX hubs with UK Sonetel voice callbacks, E2B/Daytona ERP sandboxes, and ClickHouse/Hex OLAP."
        : "Six active corridors run PieCustoms HS6 staging, @piebot chat triage, and Shopify-to-Shopee read-only parity checks today.";
    }
    if (telTitle) telTitle.textContent = hub.title;
    if (telMeta) telMeta.textContent = hub.meta;
    if (telPill) {
      telPill.textContent = hub.pill;
      telPill.className = hub.tier === "vision" ? "pill-rollout mono" : "status-tag-live mono";
    }
    if (telSummary) telSummary.textContent = hub.summary;
    if (telStack) telStack.textContent = hub.stack;
    if (telLanes) telLanes.textContent = hub.lanes;
    if (telVision) telVision.textContent = hub.vision;
    if (spinBtn) {
      spinBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
      spinBtn.textContent = userPaused ? "Resume Spin" : "Pause Spin";
    }
  };

  const flyTo = (lat, lon) => {
    const tYaw = lon * DEG;
    const tPitch = Math.max(-1.05, Math.min(1.05, lat * DEG));
    if (REDUCED) {
      yaw = tYaw;
      pitch = tPitch;
      return;
    }
    flyTarget = { yaw: tYaw, pitch: tPitch };
  };

  const drawFrame = (nowMs) => {
    const tSec = nowMs * 0.001;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);

    ctx.clearRect(0, 0, w, h);

    // 1. Atmosphere glow
    const atm = ctx.createRadialGradient(cx, cyScr, R * 0.88, cx, cyScr, R * 1.18);
    atm.addColorStop(0, mode === "vision" ? "rgba(242,183,5,0.12)" : "rgba(15,53,88,0.42)");
    atm.addColorStop(1, "rgba(11,16,23,0)");
    ctx.fillStyle = atm;
    ctx.beginPath();
    ctx.arc(cx, cyScr, R * 1.18, 0, Math.PI * 2);
    ctx.fill();

    // 2. Back-limb elevated arcs
    const drawArcSegs = (backPass) => {
      for (const arc of ARCS) {
        const aAlpha = arc.tier === "vision" ? visionAlpha : 1;
        if (aAlpha <= 0.02) continue;
        const focus = arc.a === selectedHub || arc.b === selectedHub;
        ctx.lineWidth = focus ? 2.1 : 1.25;
        for (let i = 0; i < arc.pts.length - 1; i += 1) {
          const p0 = rotPt(arc.pts[i], cy, sy, cp, sp);
          const p1 = rotPt(arc.pts[i + 1], cy, sy, cp, sp);
          const midZ = (p0[2] + p1[2]) * 0.5;
          const r2 = p0[0] * p0[0] + p0[1] * p0[1];
          const isBack = midZ < -0.02 && r2 < 0.99;
          if (backPass && (midZ >= 0 || r2 < 0.96)) continue;
          if (!backPass && isBack) continue;
          const fade = midZ < 0 ? Math.max(0, (midZ + 0.14) / 0.16) : 1;
          ctx.globalAlpha = aAlpha * (focus ? 0.94 : 0.62) * (backPass ? 0.35 : fade);
          ctx.strokeStyle = arc.color;
          ctx.beginPath();
          ctx.moveTo(cx + R * p0[0], cyScr - R * p0[1]);
          ctx.lineTo(cx + R * p1[0], cyScr - R * p1[1]);
          ctx.stroke();
        }
        if (!backPass) {
          const pPos = REDUCED ? 0.58 : (tSec * arc.speed + arc.phase) % 1;
          for (let k = 4; k >= 0; k -= 1) {
            const u = Math.max(0, pPos - k * 0.022);
            const idx = Math.min(arc.pts.length - 2, Math.floor(u * (arc.pts.length - 1)));
            const f = u * (arc.pts.length - 1) - idx;
            const A = arc.pts[idx], B = arc.pts[idx + 1];
            const rp = rotPt([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f], cy, sy, cp, sp);
            if (rp[2] < -0.04 && (rp[0] * rp[0] + rp[1] * rp[1]) < 0.99) continue;
            const px = cx + R * rp[0], py = cyScr - R * rp[1];
            ctx.globalAlpha = aAlpha * (1 - k * 0.2);
            ctx.fillStyle = k === 0 ? "#F8FAFC" : arc.color;
            ctx.beginPath();
            ctx.arc(px, py, k === 0 ? 2.7 : 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };
    drawArcSegs(true);

    // 3. Ocean sphere + clipped graticule + horizon-clipped continents
    const sph = ctx.createRadialGradient(cx - 0.32 * R, cyScr - 0.32 * R, R * 0.08, cx, cyScr, R);
    sph.addColorStop(0, "#182940");
    sph.addColorStop(0.65, "#0F1A2A");
    sph.addColorStop(1, "#080C12");
    ctx.fillStyle = sph;
    ctx.beginPath();
    ctx.arc(cx, cyScr, R, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cyScr, R - 0.5, 0, Math.PI * 2);
    ctx.clip();

    for (const line of GRAT) {
      ctx.beginPath();
      let pen = false;
      for (const v of line.pts) {
        const p = rotPt(v, cy, sy, cp, sp);
        if (p[2] >= 0) {
          const sx = cx + R * p[0], sy2 = cyScr - R * p[1];
          if (!pen) { ctx.moveTo(sx, sy2); pen = true; } else { ctx.lineTo(sx, sy2); }
        } else { pen = false; }
      }
      ctx.strokeStyle = line.eq ? "rgba(242,183,5,0.22)" : "rgba(107,126,150,0.16)";
      ctx.lineWidth = line.eq ? 1 : 0.75;
      ctx.stroke();
    }

    ctx.fillStyle = "#1C2D44";
    ctx.strokeStyle = "#516C8C";
    ctx.lineWidth = 1;
    for (const poly of LAND_VECS) {
      const rVerts = poly.map((v) => rotPt(v, cy, sy, cp, sp));
      if (!rVerts.some((v) => v[2] >= 0)) continue;
      const { runs, crosses } = clipHorizon(rVerts);
      if (!runs.length) continue;
      ctx.beginPath();
      if (!crosses) {
        const pts = runs[0];
        ctx.moveTo(cx + R * pts[0][0], cyScr - R * pts[0][1]);
        for (let i = 1; i < pts.length; i += 1) ctx.lineTo(cx + R * pts[i][0], cyScr - R * pts[i][1]);
        ctx.closePath();
      } else {
        for (let k = 0; k < runs.length; k += 1) {
          const rCur = runs[k];
          const rNext = runs[(k + 1) % runs.length];
          if (k === 0) ctx.moveTo(cx + R * rCur[0][0], cyScr - R * rCur[0][1]);
          for (let i = 1; i < rCur.length; i += 1) ctx.lineTo(cx + R * rCur[i][0], cyScr - R * rCur[i][1]);
          const last = rCur[rCur.length - 1], first = rNext[0];
          ctx.arc(cx, cyScr, R, Math.atan2(-last[1], last[0]), Math.atan2(-first[1], first[0]), true);
        }
        ctx.closePath();
      }
      ctx.fill();

      for (const seg of runs) {
        ctx.beginPath();
        ctx.moveTo(cx + R * seg[0][0], cyScr - R * seg[0][1]);
        for (let i = 1; i < seg.length; i += 1) ctx.lineTo(cx + R * seg[i][0], cyScr - R * seg[i][1]);
        ctx.stroke();
      }
    }

    const rim = ctx.createRadialGradient(cx, cyScr, R * 0.72, cx, cyScr, R);
    rim.addColorStop(0, "rgba(0,0,0,0)");
    rim.addColorStop(1, "rgba(4,8,15,0.45)");
    ctx.fillStyle = rim;
    ctx.fillRect(cx - R, cyScr - R, R * 2, R * 2);
    ctx.restore();

    ctx.strokeStyle = "rgba(107,126,150,0.42)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cyScr, R, 0, Math.PI * 2);
    ctx.stroke();

    // 4. Front elevated arcs
    drawArcSegs(false);

    // 5. Front hubs & labels sorted back-to-front
    const vis = [];
    for (const [id, hub] of Object.entries(HUBS)) {
      const hAlpha = hub.tier === "vision" ? visionAlpha : 1;
      if (hAlpha <= 0.05) continue;
      const rp = rotPt(hub.vec, cy, sy, cp, sp);
      if (rp[2] > -0.02) vis.push({ id, hub, hAlpha, rp, sx: cx + R * rp[0], sy: cyScr - R * rp[1] });
    }
    vis.sort((a, b) => a.rp[2] - b.rp[2]);
    ctx.font = "700 11px ui-monospace, SFMono-Regular, Menlo, monospace";
    for (const item of vis) {
      const sel = item.id === selectedHub;
      const depth = Math.min(1, Math.max(0.28, (item.rp[2] + 0.05) * 2.4));
      ctx.globalAlpha = item.hAlpha * depth;
      if (sel) {
        const pulse = REDUCED ? 0.45 : (tSec * 0.85) % 1;
        ctx.strokeStyle = "#F2B705";
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = item.hAlpha * (1 - pulse) * 0.85;
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, 6 + pulse * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = item.hAlpha * depth;
      }
      ctx.fillStyle = sel ? "#F2B705" : item.hub.tier === "vision" ? "#38BDF8" : "#34D399";
      ctx.strokeStyle = "#0B1017";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(item.sx, item.sy, sel ? 5.2 : 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const lx = item.sx + item.hub.ox;
      const ly = item.sy + item.hub.oy;
      ctx.fillStyle = "rgba(11,16,23,0.78)";
      ctx.fillRect(lx - 3, ly - 10, 28, 13);
      ctx.fillStyle = sel ? "#F2B705" : "#F8FAFC";
      ctx.fillText(item.hub.code, lx, ly);
    }
    ctx.globalAlpha = 1;

    if (coordsEl) {
      const latD = Math.round(pitch / DEG);
      let lonD = Math.round((yaw / DEG) % 360);
      if (lonD > 180) lonD -= 360;
      if (lonD < -180) lonD += 360;
      const latStr = `${Math.abs(latD)}°${latD >= 0 ? "N" : "S"}`;
      const lonStr = `${Math.abs(lonD)}°${lonD >= 0 ? "E" : "W"}`;
      coordsEl.textContent = `${latStr} ${lonStr} · ${REDUCED ? "STATIC VIEW" : "DRAG TO ROTATE"}`;
    }
  };

  let lastFrame = 0;
  const tick = (now) => {
    const dt = Math.min(0.05, lastFrame ? (now - lastFrame) * 0.001 : 0.016);
    lastFrame = now;
    const goalAlpha = mode === "vision" ? 1 : 0;
    visionAlpha += (goalAlpha - visionAlpha) * Math.min(1, dt * 8);

    if (flyTarget) {
      const dy = angleDelta(yaw, flyTarget.yaw);
      const dp = flyTarget.pitch - pitch;
      yaw += dy * Math.min(1, dt * 7);
      pitch += dp * Math.min(1, dt * 7);
      if (Math.abs(dy) < 0.004 && Math.abs(dp) < 0.004) flyTarget = null;
    } else if (!userPaused && !dragging && now > dragPauseUntil) {
      yaw += dt * 0.14;
    }

    drawFrame(now);
    if (!REDUCED && inView && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const ensureLoop = () => {
    if (REDUCED) {
      visionAlpha = mode === "vision" ? 1 : 0;
      drawFrame(performance.now());
      return;
    }
    if (inView && !document.hidden && rafId === null) {
      lastFrame = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    const box = canvas.parentElement.getBoundingClientRect();
    w = Math.max(260, Math.floor(box.width));
    h = Math.max(260, Math.floor(box.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = w * 0.5;
    cyScr = h * 0.5;
    R = Math.floor(Math.min(w, h) * 0.415);
    drawFrame(performance.now());
  };

  if (typeof ResizeObserver === "function") {
    new ResizeObserver(resize).observe(canvas.parentElement);
  }
  resize();

  if (typeof IntersectionObserver === "function") {
    new IntersectionObserver((entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (!inView && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (inView) {
        ensureLoop();
      }
    }, { threshold: 0.05 }).observe(section);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) ensureLoop(); });

  const setMode = (nextMode) => {
    mode = nextMode === "vision" ? "vision" : "live";
    if (mode === "live" && HUBS[selectedHub] && HUBS[selectedHub].tier === "vision") {
      selectedHub = "tyo";
    }
    if (mode === "vision") flyTo(24, 72);
    else flyTo(18, 112);
    updateHUD();
    ensureLoop();
  };

  const selectHub = (id) => {
    const hub = HUBS[id];
    if (!hub) return;
    if (hub.tier === "vision" && mode !== "vision") mode = "vision";
    selectedHub = id;
    flyTo(hub.lat, hub.lon);
    updateHUD();
    ensureLoop();
  };

  modeBtns.forEach((b) => b.addEventListener("click", () => setMode(b.getAttribute("data-set-globe-mode"))));
  hubBtns.forEach((b) => b.addEventListener("click", () => selectHub(b.getAttribute("data-globe-hub"))));

  if (spinBtn) {
    spinBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      updateHUD();
      ensureLoop();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      userPaused = REDUCED;
      selectedHub = "tyo";
      flyTo(mode === "vision" ? 24 : 18, mode === "vision" ? 72 : 112);
      updateHUD();
      ensureLoop();
    });
  }

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragMoved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    flyTarget = null;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    dragMoved += Math.abs(dx) + Math.abs(dy);
    yaw -= dx * (2.2 / R);
    pitch = Math.max(-1.08, Math.min(1.08, pitch + dy * (2.2 / R)));
    if (REDUCED) drawFrame(performance.now());
  });
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    dragPauseUntil = performance.now() + 3200;
    if (dragMoved < 6) {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      let best = null, bestDist = 22;
      for (const [id, hub] of Object.entries(HUBS)) {
        if (hub.tier === "vision" && mode !== "vision") continue;
        const rp = rotPt(hub.vec, cy, sy, cp, sp);
        if (rp[2] < -0.02) continue;
        const dist = Math.hypot(cx + R * rp[0] - px, cyScr - R * rp[1] - py);
        if (dist < bestDist) { bestDist = dist; best = id; }
      }
      if (best) selectHub(best);
    }
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  updateHUD();
  ensureLoop();
};
