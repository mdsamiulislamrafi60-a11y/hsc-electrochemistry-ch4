// ============================================================
// HSC রসায়ন ২য় পত্র — অধ্যায় ৪: তড়িৎ রসায়ন
// File: labs-and-diagrams.js
// Interactive Animated Labs + 2D Exam Drawing Toggle
// ============================================================

(function () {
  let activeAnimId = null;
  let currentLab = "electrolytic";
  let viewMode = "animated"; // 'animated' | 'exam2d'

  // Standard reduction potentials (from uploaded slides)
  const METALS = {
    Mg: { name: "Mg", ion: "Mg²⁺", n: 2, Ered: -2.36, color: "#cbd5e1" },
    Al: { name: "Al", ion: "Al³⁺", n: 3, Ered: -1.66, color: "#94a3b8" },
    Zn: { name: "Zn", ion: "Zn²⁺", n: 2, Ered: -0.76, color: "#64748b" },
    Fe: { name: "Fe", ion: "Fe²⁺", n: 2, Ered: -0.44, color: "#92400e" },
    Ni: { name: "Ni", ion: "Ni²⁺", n: 2, Ered: -0.25, color: "#a8a29e" },
    Cu: { name: "Cu", ion: "Cu²⁺", n: 2, Ered: +0.34, color: "#d97706" },
    Ag: { name: "Ag", ion: "Ag⁺",  n: 1, Ered: +0.80, color: "#e2e8f0" }
  };

  const ELECTROLYTES = {
    molten_nacl: {
      label: "NaCl (গলিত / Molten)",
      anodeProd: "Cl₂ গ্যাস (2Cl⁻ → Cl₂ + 2e⁻)",
      cathodeProd: "Na ধাতু (2Na⁺ + 2e⁻ → 2Na)",
      solutionNote: "পানি নেই; শুধু Na⁺ ও Cl⁻ আয়ন।",
      cation: "Na⁺", anion: "Cl⁻",
      liquidColor: "rgba(250, 204, 21, 0.16)",
      anodeGas: "#a3e635", cathodeDeposit: "#e2e8f0", cathodeGas: null
    },
    brine: {
      label: "NaCl (aq) গাঢ় [ব্রাইন]",
      anodeProd: "Cl₂ গ্যাস (ঘনমাত্রার প্রভাবে Cl⁻ ডমিনেট করে)",
      cathodeProd: "H₂ গ্যাস (2H⁺ + 2e⁻ → H₂)",
      solutionNote: "দ্রবণে NaOH অবশিষ্ট থাকে (সি.বো. ২২)।",
      cation: "H⁺", anion: "Cl⁻",
      liquidColor: "rgba(34, 211, 238, 0.16)",
      anodeGas: "#a3e635", cathodeDeposit: null, cathodeGas: "#38bdf8"
    },
    dil_nacl: {
      label: "NaCl (aq) লঘু (Dilute)",
      anodeProd: "O₂ গ্যাস (4OH⁻ → 2H₂O + O₂ + 4e⁻)",
      cathodeProd: "H₂ গ্যাস (4H⁺ + 4e⁻ → 2H₂)",
      solutionNote: "লঘু দ্রবণে OH⁻ ডমিনেট করে।",
      cation: "H⁺", anion: "OH⁻",
      liquidColor: "rgba(56, 189, 248, 0.14)",
      anodeGas: "#f472b6", cathodeDeposit: null, cathodeGas: "#38bdf8"
    },
    cuso4_pt: {
      label: "CuSO₄ (aq) [Pt নিষ্ক্রিয় তড়িৎদ্বার]",
      anodeProd: "O₂ গ্যাস (4OH⁻ → 2H₂O + O₂ + 4e⁻)",
      cathodeProd: "Cu ধাতু (Cu²⁺ + 2e⁻ → Cu)",
      solutionNote: "ক্যাথোডের ভর বাড়ে, দ্রবণের নীল রঙ ও ঘনমাত্রা কমে।",
      cation: "Cu²⁺", anion: "OH⁻",
      liquidColor: "rgba(14, 165, 233, 0.25)",
      anodeGas: "#f472b6", cathodeDeposit: "#d97706", cathodeGas: null
    }
  };

  const PLATING_METALS = {
    Cu: { label: "কপার (Cu²⁺, M=63.5, e=2)", M: 63.5, e: 2, color: "#d97706" },
    Ag: { label: "সিলভার (Ag⁺, M=108, e=1)", M: 108, e: 1, color: "#e2e8f0" },
    Al: { label: "অ্যালুমিনিয়াম (Al³⁺, M=27, e=3)", M: 27, e: 3, color: "#94a3b8" },
    Au: { label: "গোল্ড (Au³⁺, M=197, e=3)", M: 197, e: 3, color: "#facc15" },
    Ni: { label: "নিকেল (Ni²⁺, M=58.7, e=2)", M: 58.7, e: 2, color: "#a8a29e" }
  };

  // Lab State
  const state = {
    electrolyte: "brine",
    galvAnode: "Zn",
    galvCathode: "Cu",
    concAnode: 0.1,
    concCathode: 1.0,
    faradayMetal: "Cu",
    faradayI: 5.0,
    faradayMin: 30,
    batteryType: "lead", // 'lead' | 'liion'
    batteryMode: "discharge" // 'discharge' | 'recharge'
  };

  function stopAnim() {
    if (activeAnimId) {
      cancelAnimationFrame(activeAnimId);
      activeAnimId = null;
    }
  }

  function buildLabControlsHTML() {
    if (currentLab === "electrolytic") {
      const opts = Object.keys(ELECTROLYTES).map(k =>
        `<option value="${k}" ${state.electrolyte === k ? "selected" : ""}>${ELECTROLYTES[k].label}</option>`
      ).join("");
      const info = ELECTROLYTES[state.electrolyte];
      return `
        <div class="lab-controls-grid">
          <div class="ctrl-group">
            <label>তড়িৎ বিশ্লেষ্য নির্বাচন করুন:</label>
            <select id="labElectrolyteSel" class="lab-select">${opts}</select>
          </div>
          <div class="lab-readout-cards">
            <div class="readout-pill cyan"><span>অ্যানোড (+) জারণ:</span><strong>${info.anodeProd}</strong></div>
            <div class="readout-pill gold"><span>ক্যাথোড (−) বিজারণ:</span><strong>${info.cathodeProd}</strong></div>
            <div class="readout-pill pink"><span>বোর্ড নোট:</span><strong>${info.solutionNote}</strong></div>
          </div>
        </div>`;
    }

    if (currentLab === "galvanic") {
      const mOptsA = Object.keys(METALS).map(k =>
        `<option value="${k}" ${state.galvAnode === k ? "selected" : ""}>${k} (E°red = ${METALS[k].Ered > 0 ? "+" : ""}${METALS[k].Ered} V)</option>`
      ).join("");
      const mOptsC = Object.keys(METALS).map(k =>
        `<option value="${k}" ${state.galvCathode === k ? "selected" : ""}>${k} (E°red = ${METALS[k].Ered > 0 ? "+" : ""}${METALS[k].Ered} V)</option>`
      ).join("");

      const mA = METALS[state.galvAnode];
      const mC = METALS[state.galvCathode];
      const E0 = +(mC.Ered - mA.Ered).toFixed(3);
      const n = (mA.n === mC.n) ? mA.n : mA.n * mC.n;
      const pA = n / mA.n;
      const pC = n / mC.n;
      const Q = Math.pow(state.concAnode, pA) / Math.pow(state.concCathode, pC);
      const Ecell = +(E0 - (0.0592 / n) * Math.log10(Q)).toFixed(3);
      const dG = +((-n * 96500 * Ecell) / 1000).toFixed(2);
      const status = Ecell > 0 ? "স্বতঃস্ফূর্ত (পাত্র ক্ষয় হবে / রাখা যাবে না)" : (Ecell < 0 ? "অস্বতঃস্ফূর্ত (পাত্রে রাখা যাবে)" : "মৃত কোষ (Dead Cell)");

      return `
        <div class="lab-controls-grid">
          <div class="ctrl-row">
            <div class="ctrl-group">
              <label>অ্যানোড (পাত্র / বাম):</label>
              <select id="labGalvA" class="lab-select">${mOptsA}</select>
            </div>
            <div class="ctrl-group">
              <label>ক্যাথোড (দ্রবণ / ডান):</label>
              <select id="labGalvC" class="lab-select">${mOptsC}</select>
            </div>
          </div>
          <div class="ctrl-row">
            <div class="ctrl-group">
              <label>[${mA.ion}] ঘনমাত্রা: <strong id="valConcA">${state.concAnode.toFixed(2)} M</strong></label>
              <input type="range" id="labConcA" class="smooth-slider" min="0.01" max="2.00" step="0.01" value="${state.concAnode}">
            </div>
            <div class="ctrl-group">
              <label>[${mC.ion}] ঘনমাত্রা: <strong id="valConcC">${state.concCathode.toFixed(2)} M</strong></label>
              <input type="range" id="labConcC" class="smooth-slider" min="0.01" max="2.00" step="0.01" value="${state.concCathode}">
            </div>
          </div>
          <div class="lab-readout-cards">
            <div class="readout-pill gold"><span>E°cell (25°C):</span><strong id="galvReadoutE0">${E0 >= 0 ? "+" : ""}${E0} V</strong></div>
            <div class="readout-pill cyan"><span>নার্নস্ট Ecell:</span><strong id="galvReadoutEcell">${Ecell >= 0 ? "+" : ""}${Ecell} V</strong></div>
            <div class="readout-pill pink"><span>ΔG° = −nFE:</span><strong id="galvReadoutDG">${dG} kJ/mol</strong></div>
            <div class="readout-pill"><span>অবস্থা:</span><strong id="galvReadoutStatus">${status}</strong></div>
          </div>
        </div>`;
    }

    if (currentLab === "faraday") {
      const mOpts = Object.keys(PLATING_METALS).map(k =>
        `<option value="${k}" ${state.faradayMetal === k ? "selected" : ""}>${PLATING_METALS[k].label}</option>`
      ).join("");
      const pm = PLATING_METALS[state.faradayMetal];
      const Q = state.faradayI * state.faradayMin * 60;
      const W = (pm.M * Q) / (pm.e * 96500);
      const moles = Q / (pm.e * 96500);
      const faradays = Q / 96500;
      return `
        <div class="lab-controls-grid">
          <div class="ctrl-row">
            <div class="ctrl-group">
              <label>ধাতব আয়ন:</label>
              <select id="labFaradayMetal" class="lab-select">${mOpts}</select>
            </div>
            <div class="ctrl-group">
              <label>তড়িৎ প্রবাহ (I): <strong id="valFaradayI">${state.faradayI.toFixed(1)} A</strong></label>
              <input type="range" id="labFaradayI" class="smooth-slider" min="0.5" max="30" step="0.1" value="${state.faradayI}">
            </div>
            <div class="ctrl-group">
              <label>সময় (t): <strong id="valFaradayT">${state.faradayMin} মিনিট</strong></label>
              <input type="range" id="labFaradayT" class="smooth-slider" min="1" max="120" step="1" value="${state.faradayMin}">
            </div>
          </div>
          <div class="lab-readout-cards">
            <div class="readout-pill gold"><span>সঞ্চিত ভর (W = MIt/eF):</span><strong id="farReadoutW">${W.toFixed(3)} g</strong></div>
            <div class="readout-pill cyan"><span>মোট চার্জ (Q = It):</span><strong id="farReadoutQ">${Q.toFixed(0)} C (${faradays.toFixed(3)} F)</strong></div>
            <div class="readout-pill pink"><span>মোল সংখ্যা (n):</span><strong id="farReadoutN">${moles.toFixed(4)} mol</strong></div>
          </div>
        </div>`;
    }

    // Battery Lab
    const isLead = state.batteryType === "lead";
    const isDis = state.batteryMode === "discharge";
    const volt = isLead ? (isDis ? "2.0 V / সেল (৬টি = 12 V)" : "রিচার্জিং (>12.6 V ইনপুট)") : "3.7 V";
    const rxn = isLead
      ? (isDis ? "Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O (ঘনত্ব কমে)" : "2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄ (ঘনত্ব বেড়ে 1.29 g/cm³)")
      : (isDis ? "LiₓC₆ + Li₁₋ₓCoO₂ → 6C + LiCoO₂ (Li⁺ অ্যানোড → ক্যাথোড)" : "6C + LiCoO₂ → LiₓC₆ + Li₁₋ₓCoO₂ (Li⁺ ক্যাথোড → অ্যানোড)");
    return `
      <div class="lab-controls-grid">
        <div class="ctrl-row">
          <div class="ctrl-group">
            <label>ব্যাটারি নির্বাচন:</label>
            <div class="btn-seg">
              <button type="button" class="seg-btn ${isLead ? "active" : ""}" data-bat="lead">লেড স্টোরেজ (12V)</button>
              <button type="button" class="seg-btn ${!isLead ? "active" : ""}" data-bat="liion">লিথিয়াম-আয়ন (3.7V)</button>
            </div>
          </div>
          <div class="ctrl-group">
            <label>অপারেশন মোড:</label>
            <div class="btn-seg">
              <button type="button" class="seg-btn ${isDis ? "active" : ""}" data-bmode="discharge">⚡ ডিসচার্জিং (গ্যালভানিক)</button>
              <button type="button" class="seg-btn ${!isDis ? "active" : ""}" data-bmode="recharge">🔋 রিচার্জিং (তড়িৎ বিশ্লেষ্য)</button>
            </div>
          </div>
        </div>
        <div class="lab-readout-cards">
          <div class="readout-pill gold"><span>বিভব:</span><strong>${volt}</strong></div>
          <div class="readout-pill cyan"><span>সামগ্রিক বিক্রিয়া:</span><strong>${rxn}</strong></div>
        </div>
      </div>`;
  }

  function render2DExamSVG() {
    if (currentLab === "electrolytic") {
      const info = ELECTROLYTES[state.electrolyte];
      return `
        <div class="exam-drawing-box">
          <div class="exam-badge">✏️ বোর্ড পরীক্ষার ২ডি চিত্র — তড়িৎ বিশ্লেষ্য কোষ (খাতায় যেভাবে আঁকবে)</div>
          <svg viewBox="0 0 680 340" class="exam-svg" role="img" aria-label="2D Exam Diagram of Electrolytic Cell">
            <rect width="680" height="340" fill="#ffffff" rx="10"/>
            <!-- Battery -->
            <line x1="200" y1="45" x2="315" y2="45" stroke="#111" stroke-width="2.5"/>
            <line x1="365" y1="45" x2="480" y2="45" stroke="#111" stroke-width="2.5"/>
            <line x1="315" y1="22" x2="315" y2="68" stroke="#111" stroke-width="3.5"/>
            <line x1="333" y1="32" x2="333" y2="58" stroke="#111" stroke-width="2"/>
            <line x1="348" y1="22" x2="348" y2="68" stroke="#111" stroke-width="3.5"/>
            <line x1="365" y1="32" x2="365" y2="58" stroke="#111" stroke-width="2"/>
            <text x="340" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="#111">ব্যাটারি (DC উৎস)</text>
            <text x="295" y="38" font-size="16" font-weight="700" fill="#dc2626">(+)</text>
            <text x="372" y="38" font-size="16" font-weight="700" fill="#2563eb">(−)</text>
            <!-- Wires -->
            <line x1="200" y1="45" x2="200" y2="110" stroke="#111" stroke-width="2.5"/>
            <line x1="480" y1="45" x2="480" y2="110" stroke="#111" stroke-width="2.5"/>
            <!-- Beaker -->
            <path d="M120 120 L120 295 Q120 305 130 305 L550 305 Q560 305 560 295 L560 120" fill="none" stroke="#111" stroke-width="3"/>
            <line x1="120" y1="165" x2="560" y2="165" stroke="#0284c7" stroke-width="2" stroke-dasharray="6,4"/>
            <rect x="122" y="166" width="436" height="137" fill="#e0f2fe" opacity="0.55"/>
            <!-- Electrodes -->
            <rect x="182" y="110" width="36" height="150" fill="#f8fafc" stroke="#111" stroke-width="2.5"/>
            <rect x="462" y="110" width="36" height="150" fill="#f8fafc" stroke="#111" stroke-width="2.5"/>
            <text x="200" y="190" text-anchor="middle" font-size="15" font-weight="700" fill="#dc2626">+</text>
            <text x="480" y="190" text-anchor="middle" font-size="15" font-weight="700" fill="#2563eb">−</text>
            <!-- Labels -->
            <text x="85" y="145" text-anchor="end" font-size="13" font-weight="700" fill="#111">অ্যানোড (+)</text>
            <text x="85" y="162" text-anchor="end" font-size="12" fill="#444">(জারণ ঘটে)</text>
            <line x1="90" y1="145" x2="180" y2="145" stroke="#111" stroke-width="1.5"/>
            <text x="595" y="145" text-anchor="start" font-size="13" font-weight="700" fill="#111">ক্যাথোড (−)</text>
            <text x="595" y="162" text-anchor="start" font-size="12" fill="#444">(বিজারণ ঘটে)</text>
            <line x1="500" y1="145" x2="590" y2="145" stroke="#111" stroke-width="1.5"/>
            <!-- Ions -->
            <circle cx="290" cy="230" r="18" fill="#fff" stroke="#dc2626" stroke-width="2"/>
            <text x="290" y="235" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">${info.anion}</text>
            <line x1="270" y1="230" x2="228" y2="230" stroke="#dc2626" stroke-width="2" marker-end="url(#arr)"/>
            <circle cx="390" cy="230" r="18" fill="#fff" stroke="#2563eb" stroke-width="2"/>
            <text x="390" y="235" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">${info.cation}</text>
            <line x1="410" y1="230" x2="452" y2="230" stroke="#2563eb" stroke-width="2"/>
            <text x="340" y="290" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">তড়িৎ বিশ্লেষ্য: ${info.label}</text>
            <text x="340" y="330" text-anchor="middle" font-size="13" font-weight="700" fill="#111">চিত্র: তড়িৎ বিশ্লেষ্য কোষ (Electrolytic Cell)</text>
          </svg>
        </div>`;
    }

    if (currentLab === "galvanic") {
      const mA = METALS[state.galvAnode];
      const mC = METALS[state.galvCathode];
      return `
        <div class="exam-drawing-box">
          <div class="exam-badge">✏️ বোর্ড পরীক্ষার ২ডি চিত্র — গ্যালভানিক / ড্যানিয়েল কোষ ও লবণ সেতু</div>
          <svg viewBox="0 0 680 340" class="exam-svg" role="img" aria-label="2D Exam Diagram of Galvanic Cell">
            <rect width="680" height="340" fill="#ffffff" rx="10"/>
            <!-- Voltmeter & Wire -->
            <path d="M165 110 L165 45 L312 45 M368 45 L515 45 L515 110" fill="none" stroke="#111" stroke-width="2.5"/>
            <circle cx="340" cy="45" r="24" fill="#fff" stroke="#111" stroke-width="2.5"/>
            <text x="340" y="51" text-anchor="middle" font-size="18" font-weight="700" fill="#111">V</text>
            <text x="240" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">e⁻ প্রবাহ ──▶</text>
            <text x="440" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">◀── বিদ্যুৎ প্রবাহ</text>
            <!-- Left Beaker -->
            <path d="M85 140 L85 285 L265 285 L265 140" fill="none" stroke="#111" stroke-width="2.5"/>
            <rect x="87" y="180" width="176" height="103" fill="#e0f2fe" opacity="0.6"/>
            <rect x="150" y="110" width="30" height="145" fill="#e2e8f0" stroke="#111" stroke-width="2"/>
            <text x="165" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#111">${mA.name} অ্যানোড (−)</text>
            <text x="175" y="275" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${mA.ion} (${state.concAnode} M)</text>
            <!-- Right Beaker -->
            <path d="M415 140 L415 285 L595 285 L595 140" fill="none" stroke="#111" stroke-width="2.5"/>
            <rect x="417" y="180" width="176" height="103" fill="#fef3c7" opacity="0.65"/>
            <rect x="500" y="110" width="30" height="145" fill="#fde68a" stroke="#111" stroke-width="2"/>
            <text x="515" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#111">${mC.name} ক্যাথোড (+)</text>
            <text x="505" y="275" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${mC.ion} (${state.concCathode} M)</text>
            <!-- Salt Bridge -->
            <path d="M235 225 L235 125 Q235 100 265 100 L415 100 Q445 100 445 125 L445 225" fill="none" stroke="#111" stroke-width="20" stroke-linecap="round"/>
            <path d="M235 225 L235 125 Q235 100 265 100 L415 100 Q445 100 445 125 L445 225" fill="none" stroke="#f1f5f9" stroke-width="15" stroke-linecap="round"/>
            <text x="340" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#111">লবণ সেতু (KCl / KNO₃)</text>
            <text x="340" y="312" text-anchor="middle" font-size="13" font-weight="700" fill="#111">কোষ সংকেত: ${mA.name}(s) | ${mA.ion}(${state.concAnode}M) || ${mC.ion}(${state.concCathode}M) | ${mC.name}(s)</text>
            <text x="340" y="332" text-anchor="middle" font-size="12" fill="#444">চিত্র: গ্যালভানিক কোষ (বামে জারণ অর্ধকোষ, ডানে বিজারণ অর্ধকোষ)</text>
          </svg>
        </div>`;
    }

    if (currentLab === "faraday") {
      const pm = PLATING_METALS[state.faradayMetal];
      return `
        <div class="exam-drawing-box">
          <div class="exam-badge">✏️ বোর্ড পরীক্ষার ২ডি চিত্র — ইলেকট্রোপ্লেটিং ও ফ্যারাডের তড়িৎ বিশ্লেষণ</div>
          <svg viewBox="0 0 680 340" class="exam-svg" role="img" aria-label="2D Exam Diagram of Electroplating">
            <rect width="680" height="340" fill="#ffffff" rx="10"/>
            <path d="M190 110 L190 45 L310 45 M370 45 L490 45 L490 110" fill="none" stroke="#111" stroke-width="2.5"/>
            <circle cx="265" cy="45" r="18" fill="#fff" stroke="#111" stroke-width="2"/>
            <text x="265" y="50" text-anchor="middle" font-size="14" font-weight="700" fill="#111">A</text>
            <line x1="330" y1="25" x2="330" y2="65" stroke="#111" stroke-width="3.5"/>
            <line x1="348" y1="34" x2="348" y2="56" stroke="#111" stroke-width="2"/>
            <text x="315" y="32" font-size="14" font-weight="700" fill="#dc2626">+</text>
            <text x="355" y="32" font-size="14" font-weight="700" fill="#2563eb">−</text>
            <path d="M120 120 L120 295 L560 295 L560 120" fill="none" stroke="#111" stroke-width="3"/>
            <rect x="122" y="160" width="436" height="133" fill="#e0f2fe" opacity="0.5"/>
            <rect x="172" y="110" width="36" height="145" fill="#fde68a" stroke="#111" stroke-width="2"/>
            <text x="190" y="275" text-anchor="middle" font-size="12" font-weight="700" fill="#111">অ্যানোড (+): ${state.faradayMetal} দণ্ড (ক্ষয় হয়)</text>
            <rect x="472" y="110" width="36" height="145" fill="#cbd5e1" stroke="#d97706" stroke-width="5"/>
            <text x="490" y="275" text-anchor="middle" font-size="12" font-weight="700" fill="#111">ক্যাথোড (−): প্রলেপযুক্ত বস্তু (+W)</text>
            <text x="340" y="215" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">W = ZIt = (M × I × t) / (e × F)</text>
            <text x="340" y="238" text-anchor="middle" font-size="12" fill="#334155">প্রলেপের পুরুত্ব: Aρl = MIt / eF</text>
            <text x="340" y="325" text-anchor="middle" font-size="13" font-weight="700" fill="#111">চিত্র: ${pm.label} ইলেকট্রোপ্লেটিং কোষ</text>
          </svg>
        </div>`;
    }

    // Battery 2D Exam Drawing
    if (state.batteryType === "lead") {
      return `
        <div class="exam-drawing-box">
          <div class="exam-badge">✏️ বোর্ড পরীক্ষার ২ডি চিত্র — লেড স্টোরেজ ব্যাটারি (Lead-Acid Battery)</div>
          <svg viewBox="0 0 680 340" class="exam-svg" role="img" aria-label="2D Exam Diagram of Lead Storage Battery">
            <rect width="680" height="340" fill="#ffffff" rx="10"/>
            <rect x="110" y="80" width="460" height="215" fill="#f8fafc" stroke="#111" stroke-width="3" rx="6"/>
            <rect x="113" y="140" width="454" height="152" fill="#dcfce7" opacity="0.7"/>
            <!-- Alternating Pb & PbO2 plates -->
            <rect x="155" y="100" width="28" height="160" fill="#94a3b8" stroke="#111" stroke-width="2"/>
            <rect x="235" y="100" width="28" height="160" fill="#7c2d12" stroke="#111" stroke-width="2"/>
            <rect x="315" y="100" width="28" height="160" fill="#94a3b8" stroke="#111" stroke-width="2"/>
            <rect x="395" y="100" width="28" height="160" fill="#7c2d12" stroke="#111" stroke-width="2"/>
            <rect x="475" y="100" width="28" height="160" fill="#94a3b8" stroke="#111" stroke-width="2"/>
            <!-- Top connectors -->
            <line x1="169" y1="60" x2="489" y2="60" stroke="#2563eb" stroke-width="3"/>
            <line x1="169" y1="60" x2="169" y2="100" stroke="#2563eb" stroke-width="2"/>
            <line x1="329" y1="60" x2="329" y2="100" stroke="#2563eb" stroke-width="2"/>
            <line x1="489" y1="60" x2="489" y2="100" stroke="#2563eb" stroke-width="2"/>
            <line x1="249" y1="42" x2="409" y2="42" stroke="#dc2626" stroke-width="3"/>
            <line x1="249" y1="42" x2="249" y2="100" stroke="#dc2626" stroke-width="2"/>
            <line x1="409" y1="42" x2="409" y2="100" stroke="#dc2626" stroke-width="2"/>
            <text x="155" y="52" text-anchor="end" font-size="13" font-weight="700" fill="#2563eb">অ্যানোড (−): Pb</text>
            <text x="420" y="38" text-anchor="start" font-size="13" font-weight="700" fill="#dc2626">ক্যাথোড (+): PbO₂</text>
            <text x="340" y="282" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">ইলেকট্রোলাইট: 38% H₂SO₄ (4.5 M, ঘনত্ব 1.29 g/cm³)</text>
            <text x="340" y="322" text-anchor="middle" font-size="13" font-weight="700" fill="#111">চিত্র: লেড স্টোরেজ ব্যাটারি (প্রতি সেল 2V, ৬টি সেল = 12V)</text>
          </svg>
        </div>`;
    } else {
      return `
        <div class="exam-drawing-box">
          <div class="exam-badge">✏️ বোর্ড পরীক্ষার ২ডি চিত্র — লিথিয়াম-আয়ন ব্যাটারি (Li-ion Battery)</div>
          <svg viewBox="0 0 680 340" class="exam-svg" role="img" aria-label="2D Exam Diagram of Li-ion Battery">
            <rect width="680" height="340" fill="#ffffff" rx="10"/>
            <path d="M185 100 L185 45 L315 45 M365 45 L495 45 L495 100" fill="none" stroke="#111" stroke-width="2.5"/>
            <circle cx="340" cy="45" r="20" fill="#fff" stroke="#111" stroke-width="2"/>
            <text x="340" y="50" text-anchor="middle" font-size="14" font-weight="700" fill="#111">3.7V</text>
            <rect x="115" y="100" width="450" height="190" fill="#f8fafc" stroke="#111" stroke-width="2.5" rx="6"/>
            <rect x="150" y="115" width="70" height="160" fill="#cbd5e1" stroke="#111" stroke-width="2"/>
            <text x="185" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#111">LiₓC₆</text>
            <text x="185" y="210" text-anchor="middle" font-size="11" fill="#334155">গ্রাফাইট অ্যানোড</text>
            <line x1="340" y1="100" x2="340" y2="290" stroke="#64748b" stroke-width="3" stroke-dasharray="7,5"/>
            <text x="340" y="280" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">সেপারেটর</text>
            <rect x="460" y="115" width="70" height="160" fill="#fde68a" stroke="#111" stroke-width="2"/>
            <text x="495" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#111">LiCoO₂</text>
            <text x="495" y="210" text-anchor="middle" font-size="11" fill="#334155">ক্যাথোড</text>
            <text x="340" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">Li⁺ আয়ন প্রবাহ ──▶</text>
            <text x="340" y="245" text-anchor="middle" font-size="12" fill="#0f172a">ইলেকট্রোলাইট: LiPF₆ / (CH₃)₂CO₃</text>
            <text x="340" y="322" text-anchor="middle" font-size="13" font-weight="700" fill="#111">চিত্র: লিথিয়াম-আয়ন ব্যাটারির ডিসচার্জিং প্রক্রিয়া</text>
          </svg>
        </div>`;
    }
  }

  function startCanvasAnimation() {
    stopAnim();
    const canvas = document.getElementById("labCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0;

    function drawFrame() {
      t += 0.025;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Dark glowing backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#0b101d");
      bg.addColorStop(1, "#060911");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      if (currentLab === "electrolytic") {
        drawElectrolytic(ctx, w, h, t);
      } else if (currentLab === "galvanic") {
        drawGalvanic(ctx, w, h, t);
      } else if (currentLab === "faraday") {
        drawFaraday(ctx, w, h, t);
      } else {
        drawBattery(ctx, w, h, t);
      }
      activeAnimId = requestAnimationFrame(drawFrame);
    }
    drawFrame();
  }

  function drawElectrolytic(ctx, w, h, t) {
    const info = ELECTROLYTES[state.electrolyte];
    // Wires & DC Battery
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(200, 120); ctx.lineTo(200, 42); ctx.lineTo(310, 42);
    ctx.moveTo(370, 42); ctx.lineTo(480, 42); ctx.lineTo(480, 120);
    ctx.stroke();

    // Battery Box
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.fillRect(310, 22, 60, 38);
    ctx.strokeRect(310, 22, 60, 38);
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("DC উৎস", 340, 46);
    ctx.fillStyle = "#f43f5e"; ctx.fillText("+", 298, 38);
    ctx.fillStyle = "#38bdf8"; ctx.fillText("−", 382, 38);

    // Animated electrons on wire (from Anode -> Battery -> Cathode)
    for (let i = 0; i < 6; i++) {
      const p = ((t * 0.4 + i / 6) % 1);
      const ex = 200 + p * 280;
      ctx.fillStyle = "#22d3ee";
      ctx.beginPath();
      ctx.arc(ex, 42, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Beaker
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(115, 115); ctx.lineTo(115, 295); ctx.lineTo(565, 295); ctx.lineTo(565, 115);
    ctx.stroke();

    // Liquid
    ctx.fillStyle = info.liquidColor;
    ctx.fillRect(118, 165, 444, 128);

    // Anode (+) & Cathode (−)
    ctx.fillStyle = "#475569";
    ctx.fillRect(184, 110, 32, 150);
    ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2; ctx.strokeRect(184, 110, 32, 150);

    ctx.fillStyle = "#475569";
    ctx.fillRect(464, 110, 32, 150);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.strokeRect(464, 110, 32, 150);

    // Cathode deposit glow if metal
    if (info.cathodeDeposit) {
      const thick = 3 + Math.sin(t) * 1.5;
      ctx.fillStyle = info.cathodeDeposit;
      ctx.fillRect(464 - thick, 166, thick, 94);
      ctx.fillRect(496, 166, thick, 94);
    }

    // Bubbles on Anode
    for (let i = 0; i < 6; i++) {
      const by = 250 - ((t * 35 + i * 16) % 90);
      const bx = 222 + Math.sin(t * 2 + i) * 6;
      ctx.fillStyle = info.anodeGas;
      ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();
    }

    // Bubbles on Cathode if gas
    if (info.cathodeGas) {
      for (let i = 0; i < 6; i++) {
        const by = 250 - ((t * 40 + i * 15) % 90);
        const bx = 456 + Math.cos(t * 2 + i) * 6;
        ctx.fillStyle = info.cathodeGas;
        ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Migrating Ions
    for (let i = 0; i < 4; i++) {
      const prog = ((t * 0.35 + i * 0.25) % 1);
      // Anion moving left toward Anode
      const ax = 360 - prog * 130;
      const ay = 190 + i * 24;
      ctx.fillStyle = "#ec4899";
      ctx.beginPath(); ctx.arc(ax, ay, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 10px sans-serif";
      ctx.fillText(info.anion, ax, ay + 4);

      // Cation moving right toward Cathode
      const cx = 320 + prog * 130;
      const cy = 200 + i * 22;
      ctx.fillStyle = "#0ea5e9";
      ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillText(info.cation, cx, cy + 4);
    }

    ctx.fillStyle = "#f8fafc"; ctx.font = "bold 13px sans-serif";
    ctx.fillText("অ্যানোড (+) জারণ", 200, 100);
    ctx.fillText("ক্যাথোড (−) বিজারণ", 480, 100);
    ctx.fillStyle = "#facc15";
    ctx.fillText(info.label, 340, 320);
  }

  function drawGalvanic(ctx, w, h, t) {
    const mA = METALS[state.galvAnode];
    const mC = METALS[state.galvCathode];
    const E0 = +(mC.Ered - mA.Ered).toFixed(2);

    // Top Wire + Voltmeter
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(160, 120); ctx.lineTo(160, 42); ctx.lineTo(520, 42); ctx.lineTo(520, 120);
    ctx.stroke();

    // Voltmeter
    ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(340, 42, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
    ctx.fillText(`${E0 >= 0 ? "+" : ""}${E0}V`, 340, 46);

    // Flowing electrons (left to right if E0 >= 0)
    const dir = E0 >= 0 ? 1 : -1;
    for (let i = 0; i < 6; i++) {
      let p = ((t * 0.45 + i / 6) % 1);
      if (dir < 0) p = 1 - p;
      const ex = 160 + p * 360;
      if (Math.abs(ex - 340) > 30) {
        ctx.fillStyle = "#22d3ee";
        ctx.beginPath(); ctx.arc(ex, 42, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Two Beakers
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
    ctx.strokeRect(80, 135, 190, 155);
    ctx.strokeRect(410, 135, 190, 155);
    ctx.fillStyle = "rgba(34,211,238,0.16)"; ctx.fillRect(82, 175, 186, 113);
    ctx.fillStyle = "rgba(250,204,21,0.16)"; ctx.fillRect(412, 175, 186, 113);

    // Electrodes
    ctx.fillStyle = mA.color; ctx.fillRect(145, 115, 30, 140);
    ctx.fillStyle = mC.color; ctx.fillRect(505, 115, 30, 140);

    // Salt Bridge
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 18; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(235, 220); ctx.lineTo(235, 110); ctx.lineTo(445, 110); ctx.lineTo(445, 220);
    ctx.stroke();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 13;
    ctx.stroke();

    // Animated Salt Bridge Ions
    const shift = (t * 25) % 90;
    ctx.fillStyle = "#ec4899"; ctx.font = "bold 10px sans-serif";
    ctx.fillText("Cl⁻", 335 - shift, 114);
    ctx.fillStyle = "#22d3ee";
    ctx.fillText("K⁺", 345 + shift, 114);

    // Labels
    ctx.fillStyle = "#f8fafc"; ctx.font = "bold 13px sans-serif";
    ctx.fillText(`${mA.name} অ্যানোড (−)`, 160, 102);
    ctx.fillText(`${mC.name} ক্যাথোড (+)`, 520, 102);
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px sans-serif";
    ctx.fillText(`${mA.ion} (${state.concAnode}M)`, 175, 275);
    ctx.fillText(`${mC.ion} (${state.concCathode}M)`, 505, 275);
    ctx.fillStyle = "#facc15"; ctx.font = "bold 12px monospace";
    ctx.fillText(`${mA.name}(s) | ${mA.ion}(${state.concAnode}M) || ${mC.ion}(${state.concCathode}M) | ${mC.name}(s)`, 340, 320);
  }

  function drawFaraday(ctx, w, h, t) {
    const pm = PLATING_METALS[state.faradayMetal];
    const Q = state.faradayI * state.faradayMin * 60;
    const W = (pm.M * Q) / (pm.e * 96500);
    const layer = Math.min(18, 2 + W * 0.28);

    // Circuit
    ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(190, 120); ctx.lineTo(190, 42); ctx.lineTo(490, 42); ctx.lineTo(490, 120);
    ctx.stroke();

    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
    ctx.fillRect(295, 22, 90, 38); ctx.strokeRect(295, 22, 90, 38);
    ctx.fillStyle = "#facc15"; ctx.font = "bold 13px monospace"; ctx.textAlign = "center";
    ctx.fillText(`${state.faradayI} A`, 340, 46);

    // Tank
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
    ctx.strokeRect(115, 120, 450, 175);
    ctx.fillStyle = "rgba(6, 182, 212, 0.16)";
    ctx.fillRect(118, 160, 444, 132);

    // Anode shrinking slightly
    ctx.fillStyle = pm.color;
    ctx.fillRect(175, 115, 30, 145);

    // Cathode spoon/object getting plated
    ctx.fillStyle = "#64748b";
    ctx.fillRect(475, 115, 30, 145);
    ctx.fillStyle = pm.color;
    ctx.fillRect(475 - layer, 160, layer, 100);
    ctx.fillRect(505, 160, layer, 100);

    // Moving metal ions
    for (let i = 0; i < 6; i++) {
      const p = ((t * (0.2 + state.faradayI * 0.02) + i / 6) % 1);
      const ix = 215 + p * 245;
      const iy = 180 + (i % 3) * 32;
      ctx.fillStyle = pm.color;
      ctx.beginPath(); ctx.arc(ix, iy, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#000"; ctx.font = "bold 9px sans-serif";
      ctx.fillText(state.faradayMetal, ix, iy + 3);
    }

    ctx.fillStyle = "#f8fafc"; ctx.font = "bold 13px sans-serif";
    ctx.fillText(`অ্যানোড (+) ${state.faradayMetal}`, 190, 104);
    ctx.fillText(`ক্যাথোড (−) প্রলেপ: +${W.toFixed(2)} g`, 480, 104);
    ctx.fillStyle = "#facc15";
    ctx.fillText(`W = ZIt = (M × I × t) / (e × F) = ${W.toFixed(3)} g`, 340, 320);
  }

  function drawBattery(ctx, w, h, t) {
    const isLead = state.batteryType === "lead";
    const isDis = state.batteryMode === "discharge";

    // Outer casing
    ctx.fillStyle = "#0f172a"; ctx.strokeStyle = isDis ? "#facc15" : "#22d3ee"; ctx.lineWidth = 3;
    ctx.fillRect(120, 95, 440, 195); ctx.strokeRect(120, 95, 440, 195);

    // Top Circuit
    ctx.strokeStyle = isDis ? "#facc15" : "#ec4899"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(200, 95); ctx.lineTo(200, 38); ctx.lineTo(480, 38); ctx.lineTo(480, 95);
    ctx.stroke();

    // Load or Charger badge
    ctx.fillStyle = "#1e293b"; ctx.fillRect(280, 18, 120, 36);
    ctx.strokeStyle = isDis ? "#facc15" : "#ec4899"; ctx.strokeRect(280, 18, 120, 36);
    ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(isDis ? "💡 লোড (Discharge)" : "⚡ চার্জার (Recharge)", 340, 41);

    // Moving electrons
    for (let i = 0; i < 6; i++) {
      let p = ((t * 0.4 + i / 6) % 1);
      if (!isDis) p = 1 - p;
      const ex = 200 + p * 280;
      if (Math.abs(ex - 340) > 65) {
        ctx.fillStyle = "#22d3ee";
        ctx.beginPath(); ctx.arc(ex, 38, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (isLead) {
      // H2SO4 level & density
      ctx.fillStyle = isDis ? "rgba(34, 197, 94, 0.16)" : "rgba(34, 197, 94, 0.30)";
      ctx.fillRect(123, 140, 434, 147);
      // Plates
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(180, 110, 40, 150);
      ctx.fillStyle = "#9a3412"; ctx.fillRect(460, 110, 40, 150);
      ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("Pb", 200, 190);
      ctx.fillText("PbO₂", 480, 190);

      // Moving SO4^2- / H+ ions
      for (let i = 0; i < 5; i++) {
        let p = ((t * 0.3 + i / 5) % 1);
        if (!isDis) p = 1 - p;
        const ix = 240 + p * 200;
        const iy = 160 + (i % 3) * 35;
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(ix, iy, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#000"; ctx.font = "bold 9px sans-serif";
        ctx.fillText(i % 2 === 0 ? "H⁺" : "SO₄²⁻", ix, iy + 3);
      }
      ctx.fillStyle = "#22d3ee"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(isDis ? "H₂SO₄ ঘনত্ব হ্রাস পাচ্ছে (1.29 → 1.15 g/cm³)" : "H₂SO₄ তৈরি হচ্ছে (ঘনত্ব বৃদ্ধি → 1.29 g/cm³)", 340, 318);
    } else {
      // Li-ion Battery
      ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
      ctx.fillRect(123, 100, 434, 187);
      ctx.fillStyle = "#475569"; ctx.fillRect(160, 115, 70, 155);
      ctx.fillStyle = "#b45309"; ctx.fillRect(450, 115, 70, 155);
      ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(340, 100); ctx.lineTo(340, 290); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("LiₓC₆", 195, 195);
      ctx.fillText("LiCoO₂", 485, 195);

      for (let i = 0; i < 6; i++) {
        let p = ((t * 0.35 + i / 6) % 1);
        if (!isDis) p = 1 - p;
        const ix = 245 + p * 190;
        const iy = 140 + (i % 3) * 45;
        ctx.fillStyle = "#22d3ee";
        ctx.beginPath(); ctx.arc(ix, iy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#000"; ctx.font = "bold 9px sans-serif";
        ctx.fillText("Li⁺", ix, iy + 3);
      }
      ctx.fillStyle = "#facc15"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(isDis ? "ডিসচার্জিং: Li⁺ অ্যানোড (LiₓC₆) → ক্যাথোড (LiCoO₂)" : "রিচার্জিং: Li⁺ ক্যাথোড → অ্যানোড (LiₓC₆)", 340, 318);
    }
  }

  function syncSliderTrackFill(inputEl) {
    if (!inputEl) return;
    const min = parseFloat(inputEl.min) || 0;
    const max = parseFloat(inputEl.max) || 100;
    const val = parseFloat(inputEl.value) || 0;
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    inputEl.style.setProperty("--slider-pct", `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`);
  }

  function updateLabLiveReadouts() {
    if (currentLab === "galvanic") {
      const mA = METALS[state.galvAnode];
      const mC = METALS[state.galvCathode];
      const E0 = +(mC.Ered - mA.Ered).toFixed(3);
      const n = (mA.n === mC.n) ? mA.n : (mA.n * mC.n);
      const pA = n / mA.n;
      const pC = n / mC.n;
      const Q = Math.pow(state.concAnode, pA) / Math.pow(state.concCathode, pC);
      const Ecell = +(E0 - (0.0592 / n) * Math.log10(Q)).toFixed(3);
      const dG = +((-n * 96500 * Ecell) / 1000).toFixed(2);
      const status = Ecell > 0 ? "স্বতঃস্ফূর্ত (পাত্র ক্ষয় হবে / রাখা যাবে না)" : (Ecell < 0 ? "অস্বতঃস্ফূর্ত (পাত্রে রাখা যাবে)" : "মৃত কোষ (Dead Cell)");

      const elA = document.getElementById("valConcA");
      const elC = document.getElementById("valConcC");
      const elE0 = document.getElementById("galvReadoutE0");
      const elEc = document.getElementById("galvReadoutEcell");
      const elDG = document.getElementById("galvReadoutDG");
      const elSt = document.getElementById("galvReadoutStatus");
      if (elA) elA.textContent = `${state.concAnode.toFixed(2)} M`;
      if (elC) elC.textContent = `${state.concCathode.toFixed(2)} M`;
      if (elE0) elE0.textContent = `${E0 >= 0 ? "+" : ""}${E0} V`;
      if (elEc) elEc.textContent = `${Ecell >= 0 ? "+" : ""}${Ecell} V`;
      if (elDG) elDG.textContent = `${dG} kJ/mol`;
      if (elSt) elSt.textContent = status;
      syncSliderTrackFill(document.getElementById("labConcA"));
      syncSliderTrackFill(document.getElementById("labConcC"));
    } else if (currentLab === "faraday") {
      const pm = PLATING_METALS[state.faradayMetal];
      const Q = state.faradayI * state.faradayMin * 60;
      const W = (pm.M * Q) / (pm.e * 96500);
      const moles = Q / (pm.e * 96500);
      const faradays = Q / 96500;

      const elI = document.getElementById("valFaradayI");
      const elT = document.getElementById("valFaradayT");
      const elW = document.getElementById("farReadoutW");
      const elQ = document.getElementById("farReadoutQ");
      const elN = document.getElementById("farReadoutN");
      if (elI) elI.textContent = `${state.faradayI.toFixed(1)} A`;
      if (elT) elT.textContent = `${state.faradayMin} মিনিট`;
      if (elW) elW.textContent = `${W.toFixed(3)} g`;
      if (elQ) elQ.textContent = `${Q.toFixed(0)} C (${faradays.toFixed(3)} F)`;
      if (elN) elN.textContent = `${moles.toFixed(4)} mol`;
      syncSliderTrackFill(document.getElementById("labFaradayI"));
      syncSliderTrackFill(document.getElementById("labFaradayT"));
    }

    if (viewMode === "2d") {
      const svgHost = document.getElementById("lab2dSvgHost");
      if (svgHost) svgHost.innerHTML = render2DExamSVG();
    }
  }

  function renderLab() {
    const container = document.getElementById("labStageContainer");
    if (!container) return;

    const controlsHTML = buildLabControlsHTML();
    const stageHTML = viewMode === "animated"
      ? `<div class="canvas-wrap"><canvas id="labCanvas" width="680" height="340"></canvas></div>`
      : `<div id="lab2dSvgHost">${render2DExamSVG()}</div>`;

    container.innerHTML = `${controlsHTML}${stageHTML}`;
    bindLabEvents();
    container.querySelectorAll('input[type="range"]').forEach(syncSliderTrackFill);
    if (viewMode === "animated") {
      startCanvasAnimation();
    } else {
      stopAnim();
    }
  }

  function bindLabEvents() {
    const elSel = document.getElementById("labElectrolyteSel");
    if (elSel) elSel.addEventListener("change", (e) => { state.electrolyte = e.target.value; renderLab(); });

    const gA = document.getElementById("labGalvA");
    const gC = document.getElementById("labGalvC");
    const cA = document.getElementById("labConcA");
    const cC = document.getElementById("labConcC");
    if (gA) gA.addEventListener("change", (e) => { state.galvAnode = e.target.value; renderLab(); });
    if (gC) gC.addEventListener("change", (e) => { state.galvCathode = e.target.value; renderLab(); });
    if (cA) cA.addEventListener("input", (e) => { state.concAnode = parseFloat(e.target.value); updateLabLiveReadouts(); });
    if (cC) cC.addEventListener("input", (e) => { state.concCathode = parseFloat(e.target.value); updateLabLiveReadouts(); });

    const fM = document.getElementById("labFaradayMetal");
    const fI = document.getElementById("labFaradayI");
    const fT = document.getElementById("labFaradayT");
    if (fM) fM.addEventListener("change", (e) => { state.faradayMetal = e.target.value; renderLab(); });
    if (fI) fI.addEventListener("input", (e) => { state.faradayI = parseFloat(e.target.value); updateLabLiveReadouts(); });
    if (fT) fT.addEventListener("input", (e) => { state.faradayMin = parseInt(e.target.value, 10); updateLabLiveReadouts(); });

    document.querySelectorAll("[data-bat]").forEach(btn => {
      btn.addEventListener("click", () => { state.batteryType = btn.dataset.bat; renderLab(); });
    });
    document.querySelectorAll("[data-bmode]").forEach(btn => {
      btn.addEventListener("click", () => { state.batteryMode = btn.dataset.bmode; renderLab(); });
    });
  }

  window.ElectroLabs = {
    init: function () {
      document.querySelectorAll("[data-lab-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          document.querySelectorAll("[data-lab-id]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          currentLab = btn.dataset.labId;
          renderLab();
        });
      });

      document.querySelectorAll("[data-view-mode]").forEach(btn => {
        btn.addEventListener("click", () => {
          document.querySelectorAll("[data-view-mode]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          viewMode = btn.dataset.viewMode;
          renderLab();
        });
      });

      renderLab();
    },
    stop: stopAnim
  };
})();
