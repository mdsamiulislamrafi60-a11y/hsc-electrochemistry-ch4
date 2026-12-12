// labs-and-diagrams.js — Upgraded: All 12 Board-Exam 2D SVGs + 8 Fully Animated High-DPI 3D & Interactive Bio-Labs | MADE BY ERC-YAN
// Every single lab now features smooth real-time 60fps/adaptive canvas & SVG animations + instant 3D <-> 2D toggling!

(function () {
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // =========================================================================
  // ১. ১২টি বোর্ড-স্ট্যান্ডার্ড ২ডি SVG ডায়াগ্রাম লাইব্রেরি (window.ERC_DIAGRAMS)
  // =========================================================================
  function wrapSvg(title, badge, body, vb = "0 0 640 245") {
    return `<figure class="board-svg-card"><figcaption class="board-svg-head"><span>${esc(title)}</span><em>${esc(badge)}</em></figcaption><div class="board-svg-stage"><svg viewBox="${vb}" width="100%" role="img" aria-label="${esc(title)}">${body}</svg></div></figure>`;
  }

  const DIAGRAMS = {
    "cell-chem-overview": () => wrapSvg("চিত্র: জীবকোষের রাসায়নিক উপাদান (জৈব ও অজৈব)", "সকল বোর্ড • ভিত্তি", `
      <rect x="215" y="10" width="210" height="32" rx="8" fill="#0f1724" stroke="#10b981" stroke-width="2"/>
      <text x="320" y="31" text-anchor="middle" fill="#10b981" font-size="13.5" font-weight="700">জীবকোষের রাসায়নিক উপাদান</text>
      <path d="M320 42 V64 M160 64 H480 M160 64 V82 M480 64 V82" stroke="#94a3b8" stroke-width="1.8" fill="none"/>
      <rect x="30" y="82" width="260" height="135" rx="10" fill="#091320" stroke="#22d3ee"/>
      <text x="160" y="104" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="700">অজৈব উপাদান (পানি ও খনিজ আয়ন)</text>
      <text x="46" y="128" fill="#f1f5f9" font-size="11.5">• প্রোটোপ্লাজমে ৬০–৯০% পানি (বীজে ১০–১৫%)</text>
      <text x="46" y="150" fill="#f1f5f9" font-size="11.5">• আয়ন: Na⁺, K⁺, Ca²⁺, Mg²⁺, Fe²⁺, Cl⁻, PO₄³⁻</text>
      <text x="46" y="172" fill="#f59e0b" font-size="11.5">• কাজ: অভিস্রবণ, pH ও এনজাইম নিয়ন্ত্রণ</text>
      <text x="46" y="196" fill="#94a3b8" font-size="11">• জীবের অত্যাবশ্যকীয় মৌল: ৯২টি প্রাকৃতিক মৌল</text>

      <rect x="350" y="82" width="260" height="135" rx="10" fill="#091d17" stroke="#10b981"/>
      <text x="480" y="104" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">জৈব উপাদান (Biomolecules)</text>
      <text x="366" y="128" fill="#f1f5f9" font-size="11.5">• কার্বোহাইড্রেট (উদ্ভিদের শুষ্ক ওজনে ৫০–৮০%)</text>
      <text x="366" y="150" fill="#f1f5f9" font-size="11.5">• প্রোটিন (প্রাণীর শুষ্ক ওজনে ৫০% • ৪.১ kcal/g)</text>
      <text x="366" y="172" fill="#f1f5f9" font-size="11.5">• লিপিড (দীর্ঘমেয়াদি শক্তি • ৯.০–৯.৩ kcal/g)</text>
      <text x="366" y="196" fill="#a78bfa" font-size="11.5">• নিউক্লিক অ্যাসিড: DNA ও RNA (মাস্টার মলিকিউল)</text>
    `),

    "carb-tree": () => wrapSvg("চিত্র: কার্বোহাইড্রেটের শ্রেণিবিন্যাস (রেখাচিত্র)", "ঢা.বো. '১৯ • সকল বোর্ড", `
      <rect x="235" y="10" width="170" height="32" rx="8" fill="#0f1724" stroke="#10b981" stroke-width="2"/>
      <text x="320" y="31" text-anchor="middle" fill="#10b981" font-size="13.5" font-weight="700">কার্বোহাইড্রেট (CH₂O)n</text>
      <path d="M320 42 V62 M105 62 H535 M105 62 V80 M320 62 V80 M535 62 V80" stroke="#94a3b8" stroke-width="1.6" fill="none"/>
      <rect x="20" y="80" width="170" height="28" rx="6" fill="#0f1724" stroke="#22d3ee"/><text x="105" y="98" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">স্বাদ: শ্যুগার ও নন-শ্যুগার</text>
      <rect x="225" y="80" width="190" height="28" rx="6" fill="#0f1724" stroke="#f59e0b"/><text x="320" y="98" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">বিজারণ: বিজারক ও অবিজারক</text>
      <rect x="445" y="80" width="180" height="28" rx="6" fill="#0f1724" stroke="#10b981"/><text x="535" y="98" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">গঠন: মনো, ডাই, অলিগো, পলি</text>
      <rect x="18" y="124" width="604" height="104" rx="10" fill="#09111c" stroke="rgba(148,163,184,0.22)"/>
      <text x="320" y="148" text-anchor="middle" fill="#f1f5f9" font-size="11.5">• মনোস্যাকারাইড (৩–১০C): ট্রায়োজ, টেট্রোজ, পেন্টোজ (রাইবোজ, ডি-অক্সিরাইবোজ), হেক্সোজ (গ্লুকোজ, ফ্রুক্টোজ), হেপ্টোজ</text>
      <text x="320" y="172" text-anchor="middle" fill="#22d3ee" font-size="11.5">• ডাইস্যাকারাইড (২ একক): সুক্রোজ (α-1,2 অবিজারক), ম্যালটোজ (α-1,4), সেলোবায়োজ (β-1,4)</text>
      <text x="320" y="196" text-anchor="middle" fill="#f59e0b" font-size="11.5">• অলিগোস্যাকারাইড (৩–১০ একক): র‍্যাফিনোজ (C₁₈H₃₂O₁₆)  |  পলিস্যাকারাইড (&gt;১০ একক): স্টার্চ, সেলুলোজ, গ্লাইকোজেন, কাইটিন</text>
    `),

    "ribose-deoxy": () => wrapSvg("চিত্র: D-রাইবোজ (C₅H₁₀O₅) বনাম β-D-২-ডি-অক্সিরাইবোজ (C₅H₁₀O₄)", "সম্মিলিত বো. '১৮", `
      <text x="160" y="24" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">D-রাইবোজ (RNA • C-2 এ -OH আছে)</text>
      <polygon points="160,48 232,96 204,168 116,168 88,96" fill="none" stroke="#10b981" stroke-width="2.2"/>
      <circle cx="160" cy="48" r="12" fill="#070c14" stroke="#f43f5e" stroke-width="1.8"/><text x="160" y="52" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="700">O</text>
      <circle cx="204" cy="168" r="15" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="206" y="196" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">C2: -OH (গাঢ় HCl → ফারফিউরাল)</text>
      <text x="80" y="88" fill="#22d3ee" font-size="11">C5: CH₂OH</text>
      <text x="160" y="224" text-anchor="middle" fill="#94a3b8" font-size="11">গলনাঙ্ক ৯৫°C • RNA, ATP, NAD⁺, FAD একক</text>
      <line x1="320" y1="16" x2="320" y2="230" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>
      <text x="480" y="24" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="700">২-ডি-অক্সিরাইবোজ (DNA • C-2 এ -H)</text>
      <polygon points="480,48 552,96 524,168 436,168 408,96" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
      <circle cx="480" cy="48" r="12" fill="#070c14" stroke="#f43f5e" stroke-width="1.8"/><text x="480" y="52" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="700">O</text>
      <circle cx="524" cy="168" r="15" fill="none" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="526" y="196" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="700">C2: -H (১টি O কম → লেভুলিনিক)</text>
      <text x="400" y="88" fill="#22d3ee" font-size="11">C5: CH₂OH</text>
      <text x="480" y="224" text-anchor="middle" fill="#94a3b8" font-size="11">DNA-এর গাঠনিক শর্করা • বিজারক শর্করা</text>
    `),

    "glucose-fructose": () => wrapSvg("চিত্র: α-D-গ্লুকোজ, β-D-গ্লুকোজ (পাইরানোজ) ও β-D-ফ্রুক্টোজ (ফিউরানোজ)", "দিনাজপুর '১৯ • সিলেট '১৯", `
      <g transform="translate(18,22)">
        <text x="95" y="14" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">α-D-গ্লুকোজ (C1-OH নিচে)</text>
        <polygon points="122,48 168,98 142,150 56,150 30,98 68,48" fill="none" stroke="#10b981" stroke-width="2.2"/>
        <circle cx="122" cy="48" r="10" fill="#070c14" stroke="#f43f5e"/><text x="122" y="52" text-anchor="middle" fill="#f43f5e" font-size="10.5">O</text>
        <line x1="168" y1="98" x2="168" y2="126" stroke="#f59e0b" stroke-width="2.2"/>
        <text x="168" y="144" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">①OH (α)</text>
        <text x="68" y="34" text-anchor="middle" fill="#22d3ee" font-size="10.5">⑥CH₂OH</text>
        <text x="95" y="180" text-anchor="middle" fill="#94a3b8" font-size="10.5">স্টার্চ ও গ্লাইকোজেনের একক</text>
      </g>
      <g transform="translate(225,22)">
        <text x="95" y="14" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="700">β-D-গ্লুকোজ (C1-OH উপরে)</text>
        <polygon points="122,48 168,98 142,150 56,150 30,98 68,48" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
        <circle cx="122" cy="48" r="10" fill="#070c14" stroke="#f43f5e"/><text x="122" y="52" text-anchor="middle" fill="#f43f5e" font-size="10.5">O</text>
        <line x1="168" y1="98" x2="168" y2="70" stroke="#f43f5e" stroke-width="2.2"/>
        <text x="170" y="62" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="700">①OH (β)</text>
        <text x="68" y="34" text-anchor="middle" fill="#22d3ee" font-size="10.5">⑥CH₂OH</text>
        <text x="95" y="180" text-anchor="middle" fill="#94a3b8" font-size="10.5">সেলুলোজ ও সেলোবায়োজের একক</text>
      </g>
      <g transform="translate(432,22)">
        <text x="95" y="14" text-anchor="middle" fill="#a78bfa" font-size="12.5" font-weight="700">β-D-ফ্রুক্টোজ (ফিউরানোজ)</text>
        <polygon points="95,46 162,92 136,152 54,152 28,92" fill="none" stroke="#a78bfa" stroke-width="2.2"/>
        <circle cx="95" cy="46" r="10" fill="#070c14" stroke="#f43f5e"/><text x="95" y="50" text-anchor="middle" fill="#f43f5e" font-size="10.5">O</text>
        <text x="166" y="74" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">②OH (β)</text>
        <text x="168" y="118" text-anchor="middle" fill="#22d3ee" font-size="10.5">①CH₂OH</text>
        <text x="95" y="180" text-anchor="middle" fill="#94a3b8" font-size="10.5">কিটোহেক্সোজ (C-2 এ &gt;C=O)</text>
      </g>
      <text x="320" y="226" text-anchor="middle" fill="#f59e0b" font-size="11">D-গ্লুকোজ: C-5 এর -OH ডানে (+52°)  |  L-গ্লুকোজ: C-5 এর -OH বামে (-52°)</text>
    `),

    "sucrose-bond": () => wrapSvg("চিত্র: সুক্রোজ (α-1,2 গ্লাইকোসাইডিক বন্ধনী ও H₂O অপসারণ)", "যশোর '১৭ • বরিশাল '১৭ • চ.বো. '১৯", `
      <text x="135" y="24" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">α-D-গ্লুকোজ (C-1)</text>
      <polygon points="168,52 216,102 188,154 98,154 70,102 112,52" fill="none" stroke="#10b981" stroke-width="2.2"/>
      <circle cx="168" cy="52" r="10" fill="#070c14" stroke="#f43f5e"/><text x="168" y="56" text-anchor="middle" fill="#f43f5e" font-size="10.5">O</text>
      <path d="M216 102 L296 144 L374 102" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
      <circle cx="296" cy="144" r="14" fill="#070c14" stroke="#f59e0b" stroke-width="2.2"/><text x="296" y="149" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="700">O</text>
      <text x="296" y="180" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">α-1,2 গ্লাইকোসাইডিক বন্ধন (-H₂O)</text>
      <text x="296" y="210" text-anchor="middle" fill="#22d3ee" font-size="11">মুক্ত -CHO বা &gt;C=O না থাকায় সুক্রোজ অবিজারক শর্করা (গলনাঙ্ক ১৮৮°C)</text>
      <text x="485" y="24" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="700">β-D-ফ্রুক্টোজ (C-2, ঘুরানো)</text>
      <polygon points="485,52 554,102 526,158 442,158 414,102" fill="none" stroke="#a78bfa" stroke-width="2.2"/>
      <circle cx="485" cy="52" r="10" fill="#070c14" stroke="#f43f5e"/><text x="485" y="56" text-anchor="middle" fill="#f43f5e" font-size="10.5">O</text>
    `),

    "cellobiose-maltose": () => wrapSvg("চিত্র: সেলোবায়োজ (β-1,4) বনাম ম্যালটোজ (α-1,4)", "রাজশাহী '১৯", `
      <g transform="translate(20,24)">
        <text x="135" y="14" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="700">সেলোবায়োজ (২টি β-D-গ্লুকোজ • β-1,4)</text>
        <polygon points="88,46 118,86 102,130 46,130 30,86 58,46" fill="none" stroke="#22d3ee" stroke-width="2"/>
        <path d="M118 86 L142 66 L156 106 L180 86" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
        <circle cx="149" cy="86" r="11" fill="#070c14" stroke="#f59e0b" stroke-width="2"/><text x="149" y="90" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">O</text>
        <polygon points="238,46 268,86 252,130 196,130 180,86 208,46" fill="none" stroke="#22d3ee" stroke-width="2"/>
        <text x="149" y="164" text-anchor="middle" fill="#f1f5f9" font-size="11">সেলুলোজের ভাঙনে উৎপন্ন • বিজারক শর্করা</text>
      </g>
      <line x1="320" y1="22" x2="320" y2="215" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>
      <g transform="translate(340,24)">
        <text x="135" y="14" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">ম্যালটোজ (২টি α-D-গ্লুকোজ • α-1,4)</text>
        <polygon points="88,46 118,86 102,130 46,130 30,86 58,46" fill="none" stroke="#10b981" stroke-width="2"/>
        <path d="M118 86 L138 118 L160 118 L180 86" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
        <circle cx="149" cy="118" r="11" fill="#070c14" stroke="#f59e0b" stroke-width="2"/><text x="149" y="122" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">O</text>
        <polygon points="238,46 268,86 252,130 196,130 180,86 208,46" fill="none" stroke="#10b981" stroke-width="2"/>
        <text x="149" y="164" text-anchor="middle" fill="#f1f5f9" font-size="11">স্টার্চের ভাঙনে উৎপন্ন • আংশিক বিজারক</text>
      </g>
    `),

    "poly-structures": () => wrapSvg("চিত্র: স্টার্চ (α-1,4/α-1,6), সেলুলোজ (β-1,4) ও গ্লাইকোজেন", "সিলেট '১৭ • বরিশাল '১৯ • দিনাজপুর '১৯", `
      <text x="22" y="28" fill="#10b981" font-size="12.5" font-weight="700">১. স্টার্চ (২২% অশাখ অ্যামাইলোজ α-1,4 + ৭৮% শাখান্বিত অ্যামাইলোপেকটিন α-1,4 ও α-1,6)</text>
      <rect x="24" y="38" width="110" height="30" rx="6" fill="#0b1f1a" stroke="#10b981"/><text x="79" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11">α-D-গ্লুকোজ</text>
      <line x1="134" y1="53" x2="176" y2="53" stroke="#f59e0b" stroke-width="2.2"/><text x="155" y="47" text-anchor="middle" fill="#f59e0b" font-size="10">α-1,4</text>
      <rect x="176" y="38" width="110" height="30" rx="6" fill="#0b1f1a" stroke="#10b981"/><text x="231" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11">α-D-গ্লুকোজ</text>
      <text x="310" y="58" fill="#22d3ee" font-size="11">→ আয়োডিনে গাঢ় নীল</text>

      <text x="22" y="102" fill="#22d3ee" font-size="12.5" font-weight="700">২. সেলুলোজ (৩০০–৩,০০০ β-D-গ্লুকোজ • অশাখ β-1,4 • মাইসেলি → মাইক্রোফাইব্রিল → ম্যাক্রোফাইব্রিল)</text>
      <rect x="24" y="112" width="110" height="30" rx="6" fill="#0a1c28" stroke="#22d3ee"/><text x="79" y="132" text-anchor="middle" fill="#f1f5f9" font-size="11">β-D-গ্লুকোজ</text>
      <line x1="134" y1="127" x2="176" y2="127" stroke="#f59e0b" stroke-width="2.2"/><text x="155" y="121" text-anchor="middle" fill="#f59e0b" font-size="10">β-1,4</text>
      <rect x="176" y="112" width="110" height="30" rx="6" fill="#0a1c28" stroke="#22d3ee"/><text x="231" y="132" text-anchor="middle" fill="#f1f5f9" font-size="11">β-D-গ্লুকোজ</text>
      <text x="310" y="132" fill="#94a3b8" font-size="11">→ আয়োডিনে বর্ণহীন</text>

      <text x="22" y="176" fill="#f43f5e" font-size="12.5" font-weight="700">৩. গ্লাইকোজেন (প্রাণিজ স্টার্চ • প্রতি ১০–২০ গ্লুকোজ পর α-1,6 শাখা • আয়োডিনে লালচে-বেগুনি)</text>
      <rect x="24" y="186" width="110" height="28" rx="6" fill="#25101d" stroke="#f43f5e"/><text x="79" y="204" text-anchor="middle" fill="#f1f5f9" font-size="10.5">α-D-গ্লুকোজ</text>
      <line x1="134" y1="200" x2="176" y2="200" stroke="#f59e0b" stroke-width="2.2"/>
      <rect x="176" y="186" width="110" height="28" rx="6" fill="#25101d" stroke="#f43f5e"/><text x="231" y="204" text-anchor="middle" fill="#f1f5f9" font-size="10.5">α-1,6 শাখা বিন্দু</text>
      <text x="310" y="204" fill="#f43f5e" font-size="11">→ যকৃত ও পেশিতে সঞ্চিত</text>
    `),

    "peptide-reaction": () => wrapSvg("চিত্র: অ্যামিনো অ্যাসিড থেকে পেপটাইড বন্ধন (-CO-NH-) ও H₂O অপসারণ", "রাজশাহী '১৮ • দিনাজপুর '১৭", `
      <text x="320" y="34" text-anchor="middle" fill="#22d3ee" font-size="13.5" font-weight="700">H₂N—CH(R)—C(=O)OH  +  H—NH—CH(R')—COOH</text>
      <text x="320" y="68" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">↓ ঘনীভবন বিক্রিয়া (-H₂O পানি অপসারিত) ↓</text>
      <rect x="60" y="84" width="520" height="46" rx="10" fill="#0c1826" stroke="#10b981" stroke-width="2"/>
      <text x="320" y="112" text-anchor="middle" fill="#f1f5f9" font-size="13.5" font-weight="700">H₂N—CH(R)—<tspan fill="#f59e0b">[CO—NH]</tspan>—CH(R')—COOH  +  H₂O</text>
      <text x="320" y="156" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">↑ পেপটাইড / অ্যামাইড সমযোজী বন্ধন (C–N)</text>
      <text x="320" y="186" text-anchor="middle" fill="#94a3b8" font-size="11.5">R = -H (গ্লাইসিন) • R = -CH₃ (অ্যালানিন) • R = -CH₂OH (সিরিন) • R = -CH₂SH (সিস্টিন)</text>
      <text x="320" y="212" text-anchor="middle" fill="#10b981" font-size="11.5">কমপক্ষে ৫১টি অ্যামিনো অ্যাসিড 3D ফোল্ডিং হলে কার্যকরী প্রোটিন গঠিত হয়</text>
    `),

    "protein-tree": () => wrapSvg("চিত্র: প্রোটিনের শ্রেণিবিন্যাস (জৈবিক কাজ, আকৃতি ও দ্রবণীয়তা)", "সকল বোর্ড '১৮ • চ.বো. '১৬", `
      <rect x="255" y="10" width="130" height="30" rx="8" fill="#0f1724" stroke="#10b981" stroke-width="2"/>
      <text x="320" y="30" text-anchor="middle" fill="#10b981" font-size="13.5" font-weight="700">প্রোটিন</text>
      <path d="M320 40 V58 M110 58 H530 M110 58 V74 M320 58 V74 M530 58 V74" stroke="#94a3b8" stroke-width="1.6" fill="none"/>
      <rect x="25" y="74" width="170" height="145" rx="8" fill="#091320" stroke="#22d3ee"/>
      <text x="110" y="94" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">কাজ ও আকৃতি</text>
      <text x="35" y="116" fill="#f59e0b" font-size="11">গাঠনিক: কোলাজেন, কেরাটিন</text>
      <text x="35" y="136" fill="#f1f5f9" font-size="11">কার্যকরী: এনজাইম, হরমোন</text>
      <text x="35" y="158" fill="#a78bfa" font-size="11">তন্তুময়: কোলাজেন, ইলাস্টিন</text>
      <text x="35" y="178" fill="#f1f5f9" font-size="11">গোলাকার: হিমোগ্লোবিন</text>
      <text x="35" y="202" fill="#10b981" font-size="10.5">৪ স্তর: ১° ২° ৩° ৪° গঠন</text>

      <rect x="215" y="74" width="210" height="145" rx="8" fill="#091d17" stroke="#10b981"/>
      <text x="320" y="94" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">৭ প্রকার সরল প্রোটিন</text>
      <text x="225" y="115" fill="#f1f5f9" font-size="10.5">১. অ্যালবুমিন (পানি/লবণ, তাপে জমাট)</text>
      <text x="225" y="132" fill="#f1f5f9" font-size="10.5">২. গ্লোবিউলিন (লঘু লবণে দ্রবণীয়)</text>
      <text x="225" y="149" fill="#f1f5f9" font-size="10.5">৩. গ্লুটেলিন (অ্যাসিড/ক্ষারে দ্রবণীয়)</text>
      <text x="225" y="166" fill="#f1f5f9" font-size="10.5">৪. প্রোলামিন (৭০–৮০% অ্যালকোহল)</text>
      <text x="225" y="183" fill="#f1f5f9" font-size="10.5">৫. হিস্টোন • ৬. প্রোটামিন (ক্ষুদ্রতম)</text>
      <text x="225" y="200" fill="#f1f5f9" font-size="10.5">৭. স্ক্লেরোপ্রোটিন (পানিতে অদ্রবণীয়)</text>

      <rect x="445" y="74" width="175" height="145" rx="8" fill="#120f24" stroke="#a78bfa"/>
      <text x="532" y="94" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700">যুগ্ম ও জাতক প্রোটিন</text>
      <text x="455" y="116" fill="#f59e0b" font-size="11">যুগ্ম (প্রোটিন + অপ্রোটিন):</text>
      <text x="460" y="134" fill="#f1f5f9" font-size="10.5">হিমোগ্লোবিন, লিপোপ্রোটিন,</text>
      <text x="460" y="150" fill="#f1f5f9" font-size="10.5">নিউক্লিওপ্রোটিন, ফসফোপ্রোটিন</text>
      <text x="455" y="176" fill="#f43f5e" font-size="11">জাতক (আংশিক ভাঙন):</text>
      <text x="460" y="194" fill="#f1f5f9" font-size="10.5">প্রোটিয়োজ, পেপটোন, পেপটাইড</text>
    `),

    "lipid-cholesterol": () => wrapSvg("চিত্র: লিপিড শ্রেণিবিন্যাস ও ২৭-কার্বন কোলেস্টেরলের ৪-রিং গঠন", "চট্টগ্রাম বোর্ড '১৯ • চিত্র-B", `
      <text x="165" y="24" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="700">লিপিডের ৩ শ্রেণি ও উদাহরণ</text>
      <rect x="18" y="36" width="295" height="54" rx="8" fill="#0c1624" stroke="#10b981"/>
      <text x="28" y="56" fill="#10b981" font-size="11" font-weight="700">সরল লিপিড:</text>
      <text x="28" y="75" fill="#f1f5f9" font-size="10.5">চর্বি, তেল (ট্রাইগ্লিসারাইড), মোম (কিউটিন, সুবেরিন)</text>
      <rect x="18" y="98" width="295" height="54" rx="8" fill="#0c1624" stroke="#22d3ee"/>
      <text x="28" y="118" fill="#22d3ee" font-size="11" font-weight="700">যৌগিক লিপিড:</text>
      <text x="28" y="137" fill="#f1f5f9" font-size="10.5">ফসফোলিপিড, গ্লাইকোলিপিড, সালফোলিপিড, লিপোপ্রোটিন</text>
      <rect x="18" y="160" width="295" height="64" rx="8" fill="#0c1624" stroke="#f59e0b"/>
      <text x="28" y="180" fill="#f59e0b" font-size="11" font-weight="700">উদ্ভূত লিপিড:</text>
      <text x="28" y="198" fill="#f1f5f9" font-size="10.5">স্টেরয়েড/কোলেস্টেরল (২৭C), টারপিন, রাবার, ক্যারোটিনয়েড</text>
      <text x="28" y="215" fill="#10b981" font-size="10">রক্তে কোলেস্টেরল: ০.১৫–১.২০% | HDL &gt; 40 | LDL &lt; 100</text>

      <text x="482" y="24" text-anchor="middle" fill="#f59e0b" font-size="12.5" font-weight="700">কোলেস্টেরল (২৭-C ৪-রিং • চিত্র-B)</text>
      <polygon points="388,136 420,118 452,136 452,172 420,190 388,172" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="452,136 484,118 516,136 516,172 484,190 452,172" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="484,82 516,64 548,82 548,118 516,136 484,118" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="548,82 580,74 596,102 576,124 548,118" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <text x="366" y="184" fill="#22d3ee" font-size="11.5" font-weight="700">HO</text>
      <text x="484" y="214" text-anchor="middle" fill="#f43f5e" font-size="11">LDL বেশি হলে করোনারি থ্রম্বোসিস হয়</text>
    `),

    "enzyme-mechanism-graph": () => wrapSvg("চিত্র: এনজাইমের ক্রিয়াকৌশল ও সক্রিয়করণ শক্তি (Ea) হ্রাস লেখচিত্র", "সকল বোর্ড '১৮ • চ.বো. '১৯", `
      <text x="165" y="24" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">এনজাইম (E) + সাবস্ট্রেট (S) → E-S → E + প্রোডাক্ট</text>
      <path d="M24 56 H86 V74 L70 86 L86 98 V116 H24 Z" fill="#0d2820" stroke="#10b981" stroke-width="2"/>
      <text x="46" y="90" fill="#f1f5f9" font-size="11">E</text>
      <polygon points="94,74 78,86 94,98 112,98 112,74" fill="#f59e0b"/><text x="98" y="90" fill="#04130d" font-size="10" font-weight="700">S</text>
      <text x="124" y="91" fill="#22d3ee" font-size="14">→</text>
      <path d="M140 56 H202 V74 L186 86 L202 98 V116 H140 Z" fill="#0d2820" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="202,74 186,86 202,98 220,98 220,74" fill="#f59e0b"/>
      <text x="232" y="91" fill="#22d3ee" font-size="14">→</text>
      <path d="M246 56 H286 V74 L272 86 L286 98 V116 H246 Z" fill="#0d2820" stroke="#10b981" stroke-width="2"/>
      <circle cx="304" cy="86" r="11" fill="#f43f5e"/><text x="304" y="90" text-anchor="middle" fill="#fff" font-size="9.5">P</text>
      <text x="165" y="148" text-anchor="middle" fill="#f59e0b" font-size="11">Induced Fit (কোশল্যান্ড, ১৯৫৮): নমনীয় অ্যাকটিভ সাইট</text>
      <text x="165" y="170" text-anchor="middle" fill="#f1f5f9" font-size="10.5">পরম তাপমাত্রা: ৩৫°C–৪০°C | &gt;৫০°C–৬০°C তাপে নষ্ট</text>
      <text x="165" y="190" text-anchor="middle" fill="#22d3ee" font-size="10.5">pH: পেপসিন ২.০ • ইনভারটেজ ৪.৫ • ইউরিয়েজ ৭.০ • ট্রিপসিন ৮.০</text>

      <line x1="335" y1="16" x2="335" y2="225" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>
      <text x="488" y="24" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">সক্রিয়করণ শক্তি (Ea) হ্রাস</text>
      <path d="M365 184 V42 M365 184 H612" stroke="#94a3b8" stroke-width="1.8" fill="none"/>
      <path d="M378 134 Q478 24 596 168" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5 4"/>
      <text x="498" y="58" fill="#f43f5e" font-size="10.5">এনজাইম ছাড়া (বেশি Ea)</text>
      <path d="M378 134 Q478 82 596 168" fill="none" stroke="#10b981" stroke-width="2.6"/>
      <text x="496" y="118" fill="#10b981" font-size="10.5" font-weight="700">এনজাইমসহ (কম Ea)</text>
    `),

    "enzyme-uses-chart": () => wrapSvg("চিত্র: শিল্প, খাদ্য ও চিকিৎসাক্ষেত্রে এনজাইমের ব্যবহার", "ঢা.বো. '১৮ • চ.বো. '১৭ • য.বো. '১৬", `
      <rect x="20" y="18" width="185" height="196" rx="10" fill="#091d17" stroke="#10b981"/>
      <text x="112" y="42" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">খাদ্য ও পানীয় শিল্প</text>
      <text x="32" y="72" fill="#f1f5f9" font-size="11.5">• পেকটিনেজ → ফলের রস স্বচ্ছ</text>
      <text x="32" y="102" fill="#f1f5f9" font-size="11.5">• রেনিন → দুধ থেকে পনির</text>
      <text x="32" y="132" fill="#f1f5f9" font-size="11.5">• জাইমেজ → অ্যালকোহল তৈরি</text>
      <text x="32" y="162" fill="#f1f5f9" font-size="11.5">• অ্যামাইলেজ → স্টার্চ ভাঙন</text>

      <rect x="227" y="18" width="185" height="196" rx="10" fill="#091320" stroke="#22d3ee"/>
      <text x="320" y="42" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="700">চিকিৎসা ও সার্জারি</text>
      <text x="239" y="72" fill="#f1f5f9" font-size="11.5">• ট্রিপসিন → চোখের ছানি</text>
      <text x="239" y="102" fill="#f1f5f9" font-size="11.5">• ইউরোকাইনেজ → জমাট রক্ত</text>
      <text x="239" y="132" fill="#f1f5f9" font-size="11.5">• থ্রম্বিন → রক্তক্ষরণ বন্ধ</text>
      <text x="239" y="162" fill="#f1f5f9" font-size="11.5">• ব্রোমোলিন → কৃমিনাশক</text>

      <rect x="434" y="18" width="185" height="196" rx="10" fill="#1a1226" stroke="#a78bfa"/>
      <text x="526" y="42" text-anchor="middle" fill="#a78bfa" font-size="12.5" font-weight="700">ল্যাব ও বস্ত্র-চর্মশিল্প</text>
      <text x="446" y="72" fill="#f1f5f9" font-size="11.5">• ইউরিয়েজ → ইউরিয়া নির্ণয়</text>
      <text x="446" y="102" fill="#f1f5f9" font-size="11.5">• গ্লুকোজ অক্সিডেজ → সুগার</text>
      <text x="446" y="132" fill="#f1f5f9" font-size="11.5">• লাইপেজ → কাপড়ের দাগ</text>
      <text x="446" y="162" fill="#f1f5f9" font-size="11.5">• প্রোটিওলাইটিক → চামড়া</text>
    `)
  };

  window.ERC_DIAGRAMS = {
    get(id) { return DIAGRAMS[id] ? DIAGRAMS[id]() : ""; },
    has(id) { return Boolean(DIAGRAMS[id]); }
  };

  // =========================================================================
  // ২. সম্পূর্ণ অ্যানিমেটেড High-DPI 3D ও ৮টি ইন্টারেক্টিভ ল্যাব ইঞ্জিন (window.ERC_LABS)
  // =========================================================================
  let labRaf = null;
  let labAbort = null;
  let activeRenderFn = null;

  function stopLoopOnly() {
    if (labRaf) { cancelAnimationFrame(labRaf); labRaf = null; }
    activeRenderFn = null;
  }

  function cleanupAll() {
    stopLoopOnly();
    if (labAbort) { labAbort.abort(); labAbort = null; }
  }

  function project3D(p, rx, ry, cx, cy, scale = 1, fov = 360) {
    const cY = Math.cos(ry), sY = Math.sin(ry);
    const x1 = p.x * cY - p.z * sY, z1 = p.x * sY + p.z * cY;
    const cX = Math.cos(rx), sX = Math.sin(rx);
    const y2 = p.y * cX - z1 * sX, z2 = p.y * sX + z1 * cX;
    const f = fov / (fov + z2);
    return { x: cx + x1 * scale * f, y: cy + y2 * scale * f, z: z2, s: f };
  }

  function drawSphere(ctx, x, y, r, color, label) {
    const sr = Math.max(2, r);
    const g = ctx.createRadialGradient(x - sr * 0.35, y - sr * 0.35, sr * 0.1, x, y, sr);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.28, color); g.addColorStop(1, "#050912");
    ctx.beginPath(); ctx.arc(x, y, sr, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    if (label && sr > 7.5) {
      ctx.fillStyle = "#041019";
      ctx.font = `700 ${Math.round(sr * 0.88)}px JetBrains Mono, sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label, x, y + 0.5);
    }
  }

  function setupHiDPI(canvas, getProfile) {
    const maxDPR = getProfile ? getProfile().maxDPR : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDPR);
    const rect = canvas.parentElement?.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect?.width || 440));
    const h = Math.round(rect?.height || 260);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function bindDrag(canvas, state, signal) {
    let down = false, lx = 0, ly = 0;
    canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture?.(e.pointerId); down = true; lx = e.clientX; ly = e.clientY; }, { signal });
    window.addEventListener("pointermove", (e) => { if (!down) return; state.rotY += (e.clientX - lx) * 0.012; state.rotX += (e.clientY - ly) * 0.012; lx = e.clientX; ly = e.clientY; }, { signal });
    window.addEventListener("pointerup", () => { down = false; }, { signal });
    window.addEventListener("pointercancel", () => { down = false; }, { signal });
  }

  function startLoop(fn, getProfile, isVisible) {
    stopLoopOnly();
    activeRenderFn = fn;
    let last = 0;
    function tick(now) {
      if (!activeRenderFn) return;
      const fps = getProfile ? getProfile().fps : 45;
      const vis = isVisible ? isVisible() : !document.hidden;
      if (vis && now - last >= 1000 / Math.max(15, fps)) {
        last = now;
        activeRenderFn(now);
      }
      labRaf = requestAnimationFrame(tick);
    }
    labRaf = requestAnimationFrame(tick);
  }

  function lerpColor(c1, c2, t) {
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
    return `rgb(${r},${g},${b})`;
  }

  function syncSliderTrack(inputEl) {
    if (!inputEl) return;
    const min = Number(inputEl.min || 0);
    const max = Number(inputEl.max || 100);
    const val = Number(inputEl.value || min);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    inputEl.style.setProperty("--slider-pct", `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`);
  }

  function mount(mountEl, labId, getProfile, isVisible) {
    cleanupAll();
    if (!mountEl || !labId) return;
    labAbort = new AbortController();
    const { signal } = labAbort;

    // =======================================================================
    // ল্যাব ১: বেনেডিক্ট রিডক্স অ্যানিমেটেড ল্যাব (ফুটন্ত বুদবুদ + শিখা + রঙ পরিবর্তন!)
    // =======================================================================
    if (labId === "lab-benedict") {
      const samples = {
        glucose:  { name: "গ্লুকোজ (মুক্ত -CHO)", targetRGB: [224, 72, 25], rxn: true,  badge: "Cu²⁺ → ইট-লাল Cu₂O অধঃক্ষেপ!", info: "মুক্ত অ্যালডিহাইড (-CHO) মূলক বেনেডিক্টের নীল Cu²⁺-কে বিজারিত করে ইট-লাল Cu₂O অধঃক্ষেপ তৈরি করে। তাই এটি বিজারক শর্করা।" },
        fructose: { name: "ফ্রুক্টোজ (মুক্ত >C=O)", targetRGB: [234, 88, 28], rxn: true,  badge: "Cu²⁺ → লালচে Cu₂O অধঃক্ষেপ!", info: "মুক্ত কিটোন (&gt;C=O) মূলক থাকায় ক্ষারীয় মাধ্যমে Cu²⁺ বিজারিত হয়ে লাল Cu₂O অধঃক্ষেপ দেয়—তাই বিজারক শর্করা।" },
        sucrose:  { name: "সুক্রোজ (α-1,2 বদ্ধ)",   targetRGB: [29, 78, 216], rxn: false, badge: "কোনো অধঃক্ষেপ নেই (নীল দ্রবণ)", info: "C-1 ও C-2 গ্লাইকোসাইডিক বন্ধনে আবদ্ধ থাকায় মুক্ত মূলক নেই। Cu²⁺ বিজারিত হয় না, দ্রবণ নীল থাকে (অবিজারক শর্করা)।" },
        starch:   { name: "স্টার্চ (পলিস্যাকারাইড)", targetRGB: [30, 64, 175], rxn: false, badge: "বিজারণ ঘটে না (নীল দ্রবণ)", info: "অসংখ্য গ্লুকোজ একক বন্ধনে যুক্ত থাকায় বিজারণ ক্ষমতা নেই—উত্তপ্ত করলেও দ্রবণ নীল থাকে।" }
      };
      let curKey = "glucose", animT = 0;

      mountEl.innerHTML = `
        <div class="lab-header">
          <span class="lab-title">অ্যানিমেটেড ল্যাব: বেনেডিক্ট রিডক্স পরীক্ষা (Cu²⁺ → Cu₂O)</span>
          <button type="button" id="benReheatBtn">🔥 পুনরায় তাপ দিন</button>
        </div>
        <div class="lab-controls">${Object.entries(samples).map(([k, v], i) => `<button type="button" class="ben-b ${i === 0 ? "active" : ""}" data-k="${k}">${v.name}</button>`).join("")}</div>
        <div class="lab-stage-3d">
          <div class="canvas-3d-box"><canvas id="benCv"></canvas></div>
          <div id="benOut" class="lab-readout"></div>
        </div>`;

      const cv = mountEl.querySelector("#benCv");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);
      const bubbles = Array.from({ length: 18 }, () => ({ x: (Math.random() - 0.5) * 32, y: Math.random() * 68, r: 1.8 + Math.random() * 2.5, sp: 0.7 + Math.random() * 0.9 }));
      const precip = Array.from({ length: 24 }, () => ({ x: (Math.random() - 0.5) * 34, y: Math.random() * 62, r: 2 + Math.random() * 2.2, vy: 0.35 + Math.random() * 0.45 }));

      const triggerSample = (k) => {
        curKey = k; animT = 0;
        const s = samples[k];
        mountEl.querySelector("#benOut").innerHTML = `<strong>${s.name}</strong><br/>${s.info}`;
      };

      mountEl.querySelectorAll(".ben-b").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".ben-b").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); triggerSample(b.dataset.k);
      }, { signal }));
      mountEl.querySelector("#benReheatBtn").addEventListener("click", () => { animT = 0; }, { signal });
      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      triggerSample("glucose");

      startLoop((now) => {
        animT = Math.min(1, animT + 0.014);
        ctx.clearRect(0, 0, w, h);
        const s = samples[curKey];
        const cx = w * 0.34, topY = 26, tubeW = 48, tubeH = 128;

        // বুনসেন বার্নার ও দুলতে থাকা অ্যানিমেটেড শিখা
        const flicker = Math.sin(now * 0.018) * 3.5;
        ctx.fillStyle = "#334155";
        ctx.fillRect(cx - 10, topY + tubeH + 46, 20, 26);
        const flameGrad = ctx.createRadialGradient(cx, topY + tubeH + 34, 2, cx, topY + tubeH + 28, 22);
        flameGrad.addColorStop(0, "#fef08a"); flameGrad.addColorStop(0.55, "#f59e0b"); flameGrad.addColorStop(1, "rgba(239,68,68,0)");
        ctx.fillStyle = flameGrad;
        ctx.beginPath();
        ctx.moveTo(cx, topY + tubeH + 8 + flicker);
        ctx.quadraticCurveTo(cx + 15, topY + tubeH + 28, cx, topY + tubeH + 46);
        ctx.quadraticCurveTo(cx - 15, topY + tubeH + 28, cx, topY + tubeH + 8 + flicker);
        ctx.fill();

        // টেস্টটিউবের ভেতরের তরল (নীল থেকে ধীরে ধীরে ইট-লাল হবে!)
        const blueRGB = [29, 78, 216];
        const curCol = lerpColor(blueRGB, s.targetRGB, animT);
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(cx - tubeW / 2, topY, tubeW, tubeH, [4, 4, 24, 24]);
        ctx.clip();

        const liqTop = topY + 46;
        ctx.fillStyle = curCol;
        ctx.fillRect(cx - tubeW / 2, liqTop, tubeW, tubeH - 46);

        // ফুটন্ত বুদবুদ অ্যানিমেশন
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        bubbles.forEach((b) => {
          b.y -= b.sp;
          if (b.y < 0) b.y = 74;
          ctx.beginPath(); ctx.arc(cx + b.x, liqTop + b.y, b.r, 0, Math.PI * 2); ctx.fill();
        });

        // বিজারক শর্করা হলে লাল Cu₂O অধঃক্ষেপ কণা নিচে জমবে
        if (s.rxn && animT > 0.25) {
          ctx.fillStyle = "#9a2409";
          precip.forEach((p) => {
            p.y = Math.min(76, p.y + p.vy);
            if (p.y >= 76 && Math.random() < 0.04) p.y = 10;
            ctx.beginPath(); ctx.arc(cx + p.x, liqTop + p.y, p.r, 0, Math.PI * 2); ctx.fill();
          });
          ctx.fillStyle = "#7c1d07";
          ctx.fillRect(cx - tubeW / 2, topY + tubeH - 14 * animT, tubeW, 14 * animT);
        }
        ctx.restore();

        // কাঁচের টেস্টটিউব আউটলাইন
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.roundRect(cx - tubeW / 2, topY, tubeW, tubeH, [4, 4, 24, 24]); ctx.stroke();

        // স্ট্যাটাস লেবেল
        ctx.fillStyle = s.rxn && animT > 0.5 ? "#f59e0b" : "#22d3ee";
        ctx.font = "700 13px Hind Siliguri, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(animT < 0.35 ? "তাপ প্রয়োগ চলছে..." : s.badge, cx + 38, topY + 72);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "12px Hind Siliguri, sans-serif";
        ctx.fillText(s.rxn ? "ফলাফল: বিজারক শর্করা (+)" : "ফলাফল: অবিজারক শর্করা (–)", cx + 38, topY + 94);
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ২: 3D সুগার মলিকিউল ল্যাব + 2D পরীক্ষার চিত্র টগল
    // =======================================================================
    if (labId === "lab-sugar-3d") {
      let m = "alpha";
      const st = { rotX: 0.34, rotY: 0.45 };
      const models = {
        alpha: { atoms: [{x:34,y:-46,z:-18,r:15,c:"#f43f5e",l:"O"},{x:68,y:4,z:16,r:14,c:"#22d3ee",l:"C1"},{x:32,y:48,z:-16,r:14,c:"#22d3ee",l:"C2"},{x:-34,y:46,z:18,r:14,c:"#22d3ee",l:"C3"},{x:-68,y:-4,z:-16,r:14,c:"#22d3ee",l:"C4"},{x:-32,y:-48,z:16,r:14,c:"#22d3ee",l:"C5"},{x:-58,y:-90,z:26,r:13,c:"#10b981",l:"C6"},{x:108,y:42,z:24,r:14,c:"#f59e0b",l:"OH"}], bonds: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,6],[1,7]], svg: "glucose-fructose", txt: "<strong>α-D-গ্লুকোজ (পাইরানোজ):</strong> ১নং কার্বনে -OH নিচে (α-অবস্থান) → স্টার্চ ও গ্লাইকোজেন গঠন করে। C-5 এর -OH ডানে থাকায় D-গ্লুকোজ (+52° ডানে ঘোরায়)।" },
        beta:  { atoms: [{x:34,y:-46,z:-18,r:15,c:"#f43f5e",l:"O"},{x:68,y:4,z:16,r:14,c:"#22d3ee",l:"C1"},{x:32,y:48,z:-16,r:14,c:"#22d3ee",l:"C2"},{x:-34,y:46,z:18,r:14,c:"#22d3ee",l:"C3"},{x:-68,y:-4,z:-16,r:14,c:"#22d3ee",l:"C4"},{x:-32,y:-48,z:16,r:14,c:"#22d3ee",l:"C5"},{x:-58,y:-90,z:26,r:13,c:"#10b981",l:"C6"},{x:108,y:-28,z:24,r:14,c:"#f43f5e",l:"OH"}], bonds: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,6],[1,7]], svg: "glucose-fructose", txt: "<strong>β-D-গ্লুকোজ (পাইরানোজ):</strong> ১নং কার্বনে -OH উপরে (β-অবস্থান) → উদ্ভিদ কোষপ্রাচীরের সেলুলোজ (β-1,4) ও সেলোবায়োজ গঠন করে।" },
        fruc:  { atoms: [{x:0,y:-52,z:-10,r:15,c:"#f43f5e",l:"O"},{x:56,y:-14,z:12,r:14,c:"#22d3ee",l:"C2"},{x:34,y:44,z:-12,r:14,c:"#22d3ee",l:"C3"},{x:-34,y:44,z:14,r:14,c:"#22d3ee",l:"C4"},{x:-56,y:-14,z:-12,r:14,c:"#22d3ee",l:"C5"},{x:94,y:-48,z:24,r:12,c:"#10b981",l:"C1"},{x:-94,y:-48,z:-22,r:12,c:"#10b981",l:"C6"}], bonds: [[0,1],[1,2],[2,3],[3,4],[4,0],[1,5],[4,6]], svg: "glucose-fructose", txt: "<strong>β-D-ফ্রুক্টোজ (ফিউরানোজ):</strong> ৬-কার্বন কিটোহেক্সোজ (C-2 এ কিটোন &gt;C=O)। ফল ও মধুতে প্রচুর থাকায় ফ্রুট শ্যুগার বলে (মিষ্টতা ১৭৩)।" },
        rib:   { atoms: [{x:0,y:-52,z:-10,r:15,c:"#f43f5e",l:"O"},{x:56,y:-12,z:12,r:14,c:"#22d3ee",l:"C1"},{x:34,y:44,z:-14,r:14,c:"#a78bfa",l:"C2"},{x:-34,y:44,z:14,r:14,c:"#22d3ee",l:"C3"},{x:-56,y:-12,z:-12,r:14,c:"#22d3ee",l:"C4"},{x:-92,y:-48,z:-20,r:13,c:"#10b981",l:"C5"},{x:54,y:84,z:-24,r:14,c:"#f59e0b",l:"OH"}], bonds: [[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[2,6]], svg: "ribose-deoxy", txt: "<strong>D-রাইবোজ (C₅H₁₀O₅):</strong> RNA, ATP, NAD⁺ ও FAD-এর একক; C-2 এ -OH আছে (গলনাঙ্ক ৯৫°C; গাঢ় HCl → ফারফিউরাল অ্যাসিড)।" },
        deoxy: { atoms: [{x:0,y:-52,z:-10,r:15,c:"#f43f5e",l:"O"},{x:56,y:-12,z:12,r:14,c:"#22d3ee",l:"C1"},{x:34,y:44,z:-14,r:14,c:"#a78bfa",l:"C2"},{x:-34,y:44,z:14,r:14,c:"#22d3ee",l:"C3"},{x:-56,y:-12,z:-12,r:14,c:"#22d3ee",l:"C4"},{x:-92,y:-48,z:-20,r:13,c:"#10b981",l:"C5"},{x:54,y:84,z:-24,r:10,c:"#f43f5e",l:"H"}], bonds: [[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[2,6]], svg: "ribose-deoxy", txt: "<strong>২-ডি-অক্সিরাইবোজ (C₅H₁₀O₄):</strong> DNA-এর গাঠনিক শর্করা; C-2 এ অক্সিজেন নেই (শুধু -H)। গাঢ় HCl-এ লেভুলিনিক অ্যাসিড তৈরি করে।" }
      };

      mountEl.innerHTML = `
        <div class="lab-header">
          <span class="lab-title">3D মলিকিউল (ড্র্যাগ করে ঘোরান) ও 2D পরীক্ষার চিত্র</span>
          <div class="lab-view-switch"><button type="button" class="v-btn active" data-v="3d">3D ইন্টারেক্টিভ</button><button type="button" class="v-btn" data-v="2d">2D পরীক্ষার চিত্র</button></div>
        </div>
        <div class="lab-controls">
          <button type="button" class="m-btn active" data-m="alpha">α-D-গ্লুকোজ</button>
          <button type="button" class="m-btn" data-m="beta">β-D-গ্লুকোজ</button>
          <button type="button" class="m-btn" data-m="fruc">β-D-ফ্রুক্টোজ</button>
          <button type="button" class="m-btn" data-m="rib">D-রাইবোজ (RNA)</button>
          <button type="button" class="m-btn" data-m="deoxy">ডি-অক্সিরাইবোজ (DNA)</button>
        </div>
        <div id="sugar3DWrap" class="lab-stage-3d">
          <div class="canvas-3d-box"><canvas id="s3c"></canvas></div>
          <div id="s3r" class="lab-readout"></div>
        </div>
        <div id="sugar2DWrap" class="hidden"></div>`;

      const cv = mountEl.querySelector("#s3c");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);
      bindDrag(cv, st, signal);

      const syncModelUI = () => {
        mountEl.querySelector("#s3r").innerHTML = models[m].txt;
        mountEl.querySelector("#sugar2DWrap").innerHTML = window.ERC_DIAGRAMS.get(models[m].svg);
      };
      syncModelUI();

      mountEl.querySelectorAll(".m-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".m-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); m = b.dataset.m; syncModelUI();
      }, { signal }));

      let is2DView = false;
      mountEl.querySelectorAll(".v-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".v-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        is2DView = b.dataset.v === "2d";
        mountEl.querySelector("#sugar3DWrap").classList.toggle("hidden", is2DView);
        mountEl.querySelector("#sugar2DWrap").classList.toggle("hidden", !is2DView);
        if (!is2DView) ({ ctx, w, h } = setupHiDPI(cv, getProfile));
      }, { signal }));

      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      startLoop(() => {
        if (is2DView) return;
        st.rotY += 0.008; ctx.clearRect(0, 0, w, h);
        const mod = models[m], sc = Math.min(w / 390, 1.15);
        const pr = mod.atoms.map((a) => ({ ...a, p: project3D(a, st.rotX, st.rotY, w / 2, h / 2 + 6, sc, 360) }));
        ctx.strokeStyle = "rgba(148,163,184,0.55)"; ctx.lineWidth = 2.5;
        mod.bonds.forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(pr[i].p.x, pr[i].p.y); ctx.lineTo(pr[j].p.x, pr[j].p.y); ctx.stroke(); });
        pr.sort((a, b) => b.p.z - a.p.z).forEach((a) => drawSphere(ctx, a.p.x, a.p.y, a.r * a.p.s * sc, a.c, a.l));
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ৩: অ্যানিমেটেড গ্লাইকোসাইডিক বন্ধন বিল্ডার (দুটি রিং কাছে এসে -H₂O নির্গমন!)
    // =======================================================================
    if (labId === "lab-glycosidic") {
      const bonds = {
        sucrose:    { title: "সুক্রোজ (α-1,2)", u1: "α-D-গ্লুকোজ (C1)", u2: "β-D-ফ্রুক্টোজ (C2)", link: "α-1,2 বন্ধন", svg: "sucrose-bond", desc: "এক অণু α-D-গ্লুকোজ ও এক অণু β-D-ফ্রুক্টোজ থেকে ১ অণু H₂O অপসারণে α-1,2 বন্ধন গঠিত হয়। মুক্ত মূলক না থাকায় অবিজারক শর্করা (গলনাঙ্ক ১৮৮°C)।" },
        maltose:    { title: "ম্যালটোজ (α-1,4)", u1: "α-D-গ্লুকোজ (C1)", u2: "α-D-গ্লুকোজ (C4)",  link: "α-1,4 বন্ধন", svg: "cellobiose-maltose", desc: "স্টার্চের আংশিক ভাঙনে তৈরি হয়। দ্বিতীয় গ্লুকোজের C-1 মুক্ত থাকায় আংশিক বিজারক শর্করা।" },
        cellobiose: { title: "সেলোবায়োজ (β-1,4)", u1: "β-D-গ্লুকোজ (C1)", u2: "β-D-গ্লুকোজ (C4)", link: "β-1,4 বন্ধন", svg: "cellobiose-maltose", desc: "সেলুলোজের আংশিক আর্দ্রবিশ্লেষণে উৎপন্ন হয়; মুক্ত C-1 থাকায় এটি বিজারক শর্করা।" }
      };
      let cur = "sucrose", phase = 0;

      mountEl.innerHTML = `
        <div class="lab-header">
          <span class="lab-title">অ্যানিমেটেড গ্লাইকোসাইডিক বন্ধন (-O-) সিন্থেসিস</span>
          <div class="lab-view-switch"><button type="button" class="v-btn active" data-v="sim">অ্যানিমেশন</button><button type="button" class="v-btn" data-v="2d">2D পরীক্ষার চিত্র</button></div>
        </div>
        <div class="lab-controls">
          ${Object.entries(bonds).map(([k, v], i) => `<button type="button" class="g-btn ${i === 0 ? "active" : ""}" data-k="${k}">${v.title}</button>`).join("")}
          <button type="button" id="glyReplayBtn">↻ বিক্রিয়া পুনরায় দেখুন</button>
        </div>
        <div id="glySim" class="lab-stage-3d">
          <div class="canvas-3d-box"><canvas id="glyCv"></canvas></div>
          <div id="glyOut" class="lab-readout"></div>
        </div>
        <div id="gly2D" class="hidden"></div>`;

      const cv = mountEl.querySelector("#glyCv");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);

      const syncUI = () => {
        const b = bonds[cur]; phase = 0;
        mountEl.querySelector("#glyOut").innerHTML = `<strong>${b.title}</strong><br/>${b.desc}`;
        mountEl.querySelector("#gly2D").innerHTML = window.ERC_DIAGRAMS.get(b.svg);
      };
      mountEl.querySelectorAll(".g-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".g-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); cur = b.dataset.k; syncUI();
      }, { signal }));
      mountEl.querySelector("#glyReplayBtn").addEventListener("click", () => { phase = 0; }, { signal });
      mountEl.querySelectorAll(".v-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".v-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const is2 = b.dataset.v === "2d";
        mountEl.querySelector("#glySim").classList.toggle("hidden", is2);
        mountEl.querySelector("#gly2D").classList.toggle("hidden", !is2);
        if (!is2) ({ ctx, w, h } = setupHiDPI(cv, getProfile));
      }, { signal }));
      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      syncUI();

      startLoop(() => {
        phase = Math.min(1, phase + 0.015);
        ctx.clearRect(0, 0, w, h);
        const b = bonds[cur], cy = h * 0.46;
        const gap = 92 - phase * 44; // দুটি মনোস্যাকারাইড কাছে আসে
        const x1 = w / 2 - gap - 48, x2 = w / 2 + gap - 48;

        // বাম রিং
        ctx.fillStyle = "rgba(16,185,129,0.16)"; ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(x1, cy - 34, 96, 68, 16); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f1f5f9"; ctx.font = "700 11px Hind Siliguri, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(b.u1, x1 + 48, cy + 4);

        // ডান রিং
        ctx.fillStyle = "rgba(34,211,238,0.16)"; ctx.strokeStyle = "#22d3ee";
        ctx.beginPath(); ctx.roundRect(x2, cy - 34, 96, 68, 16); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f1f5f9";
        ctx.fillText(b.u2, x2 + 48, cy + 4);

        if (phase < 0.55) {
          // -OH ও -H গ্রুপ কাছাকাছি আসছে
          ctx.fillStyle = "#f43f5e"; ctx.font = "700 12px JetBrains Mono, sans-serif";
          ctx.fillText("-OH", x1 + 114, cy + 4);
          ctx.fillText("HO-", x2 - 18, cy + 4);
        } else {
          // গ্লাইকোসাইডিক অক্সিজেন সেতু গঠিত!
          ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x1 + 96, cy); ctx.lineTo(w / 2, cy + 14); ctx.lineTo(x2, cy); ctx.stroke();
          drawSphere(ctx, w / 2, cy + 14, 14, "#f59e0b", "O");

          // H₂O অণু নিচে অপসারিত হয়ে ভেসে যাচ্ছে
          const dropY = cy + 36 + (phase - 0.55) * 95;
          ctx.globalAlpha = Math.max(0.2, 1 - (phase - 0.55) * 1.4);
          ctx.fillStyle = "#38bdf8"; ctx.font = "700 13px JetBrains Mono, sans-serif";
          ctx.fillText("💧 + H₂O অপসারিত", w / 2, dropY);
          ctx.globalAlpha = 1;
        }

        ctx.fillStyle = "#f59e0b"; ctx.font = "700 12.5px Hind Siliguri, sans-serif";
        ctx.fillText(phase >= 0.55 ? `${b.link} গঠিত হয়েছে` : "ঘনীভবন বিক্রিয়া চলছে...", w / 2, 26);
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ৪: অ্যানিমেটেড আয়োডিন ড্রপার টেস্ট (ফোঁটা পড়া + তরঙ্গ + বর্ণ পরিবর্তন!)
    // =======================================================================
    if (labId === "lab-iodine") {
      const tests = {
        starch:    { name: "স্টার্চ + আয়োডিন", rgb: [30, 58, 138], badge: "গাঢ় নীল বর্ণ", text: "২২% অ্যামাইলোজ (কালো-নীল) ও ৭৮% অ্যামাইলোপেকটিন (লাল-বেগুনি) মিলে গাঢ় নীল বর্ণ দেয়।" },
        glycogen:  { name: "গ্লাইকোজেন + আয়োডিন", rgb: [157, 23, 77], badge: "লালচে-বেগুনি বর্ণ", text: "প্রাণিদেহের যকৃত ও পেশিতে সঞ্চিত (প্রতি ১০–২০ গ্লুকোজে α-1,6 শাখা)।" },
        cellulose: { name: "সেলুলোজ + আয়োডিন", rgb: [100, 116, 139], badge: "কোনো বর্ণ পরিবর্তন নেই", text: "β-1,4 সরল শিকল পলিমার হওয়ায় আয়োডিন আবদ্ধ করতে পারে না—বর্ণহীন থাকে।" }
      };
      let cur = "starch", dropProg = 0;

      mountEl.innerHTML = `
        <div class="lab-header">
          <span class="lab-title">অ্যানিমেটেড ল্যাব: আয়োডিন (I₂-KI) ড্রপার পরীক্ষা</span>
          <button type="button" id="ioDropBtn">💧 আবার ফোঁটা ফেলুন</button>
        </div>
        <div class="lab-controls">${Object.entries(tests).map(([k, v], i) => `<button type="button" class="io-b ${i === 0 ? "active" : ""}" data-k="${k}">${v.name}</button>`).join("")}</div>
        <div class="lab-stage-3d">
          <div class="canvas-3d-box"><canvas id="ioCv"></canvas></div>
          <div id="ioOut" class="lab-readout"></div>
        </div>`;

      const cv = mountEl.querySelector("#ioCv");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);

      const sel = (k) => {
        cur = k; dropProg = 0;
        mountEl.querySelector("#ioOut").innerHTML = `<strong>${tests[k].name}</strong><br/>${tests[k].text}`;
      };
      mountEl.querySelectorAll(".io-b").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".io-b").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); sel(b.dataset.k);
      }, { signal }));
      mountEl.querySelector("#ioDropBtn").addEventListener("click", () => { dropProg = 0; }, { signal });
      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      sel("starch");

      startLoop(() => {
        dropProg = Math.min(1, dropProg + 0.022);
        ctx.clearRect(0, 0, w, h);
        const t = tests[cur], cx = w / 2, dishY = h * 0.68;

        // ড্রপার পাইপেট
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(cx - 10, 14, 20, 26);
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 7, 40); ctx.lineTo(cx - 3, 66); ctx.lineTo(cx + 3, 66); ctx.lineTo(cx + 7, 40); ctx.stroke();

        // পড়ন্ত আয়োডিন ফোঁটা
        if (dropProg < 0.45) {
          const dy = 68 + (dropProg / 0.45) * (dishY - 68);
          ctx.fillStyle = "#d97706";
          ctx.beginPath(); ctx.arc(cx, dy, 5.5, 0, Math.PI * 2); ctx.fill();
        }

        // পেট্রিডিশ ও রঙ পরিবর্তন
        const spread = Math.max(0, (dropProg - 0.45) / 0.55);
        const dishCol = lerpColor([226, 232, 240], t.rgb, spread);
        ctx.fillStyle = dishCol;
        ctx.beginPath(); ctx.ellipse(cx, dishY, 84, 34, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.4; ctx.stroke();

        // তরঙ্গ (Ripple) অ্যানিমেশন
        if (spread > 0 && spread < 0.95) {
          ctx.strokeStyle = `rgba(255,255,255,${1 - spread})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(cx, dishY, 80 * spread, 30 * spread, 0, 0, Math.PI * 2); ctx.stroke();
        }

        ctx.fillStyle = spread > 0.45 ? "#ffffff" : "#0f1724";
        ctx.font = "700 13px Hind Siliguri, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(spread > 0.45 ? t.badge : "আয়োডিন ফোঁটা পড়ছে...", cx, dishY + 5);
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ৫: জুইটার আয়ন ও R-গ্রুপ মর্ফার (প্রোটন H⁺ জাম্প অ্যানিমেশন!)
    // =======================================================================
    if (labId === "lab-zwitterion") {
      const rMap = {
        gly: { name: "গ্লাইসিন", r: "-H", info: "সবচেয়ে সরল অ্যালিফ্যাটিক অ্যামিনো অ্যাসিড (R = -H)।" },
        ala: { name: "অ্যালানিন", r: "-CH₃", info: "নন-পোলার অ্যালিফ্যাটিক অ্যামিনো অ্যাসিড (R = -CH₃)।" },
        ser: { name: "সিরিন", r: "-CH₂OH", info: "হাইড্রক্সিল যুক্ত পোলার অ্যামিনো অ্যাসিড।" },
        cys: { name: "সিস্টিন", r: "-CH₂SH", info: "সালফার (-SH) যুক্ত, প্রোটিনে ডাইসালফাইড বন্ধন গড়ে।" }
      };
      let cur = "gly", zw = false, jumpAnim = 0;

      mountEl.innerHTML = `
        <div class="lab-header"><span class="lab-title">অ্যানিমেটেড ল্যাব: R-গ্রুপ মর্ফার ও জুইটার আয়ন (H⁺ জাম্প)</span></div>
        <div class="lab-controls">
          ${Object.entries(rMap).map(([k, v], i) => `<button type="button" class="r-b ${i === 0 ? "active" : ""}" data-k="${k}">${v.name} (${v.r})</button>`).join("")}
          <button type="button" id="zwBtn">⚡ জুইটার আয়ন টগল (H⁺ জাম্প)</button>
        </div>
        <div class="lab-stage-3d">
          <div class="canvas-3d-box"><canvas id="zwCv"></canvas></div>
          <div id="zwOut" class="lab-readout"></div>
        </div>`;

      const cv = mountEl.querySelector("#zwCv");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);

      const updText = () => {
        const g = rMap[cur];
        mountEl.querySelector("#zwOut").innerHTML = `<strong>${g.name} (R = ${g.r})</strong><br/>${g.info}<br/><br/><strong>অবস্থা:</strong> ${zw ? "⚡ জুইটার আয়ন সক্রিয় (-COOH থেকে H⁺ গিয়ে -NH₃⁺ ও -COO⁻ উভধর্মী আয়ন গঠন করেছে)।" : "সাধারণ নিরপেক্ষ গঠন।"}`;
      };
      mountEl.querySelectorAll(".r-b").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".r-b").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); cur = b.dataset.k; updText();
      }, { signal }));
      mountEl.querySelector("#zwBtn").addEventListener("click", (e) => {
        zw = !zw; e.currentTarget.classList.toggle("active", zw); updText();
      }, { signal });
      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      updText();

      startLoop(() => {
        jumpAnim += ((zw ? 1 : 0) - jumpAnim) * 0.1;
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h * 0.52;

        // বন্ধন রেখা
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx - 86, cy); ctx.lineTo(cx + 86, cy); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx, cy + 58); ctx.stroke();

        // কেন্দ্রীয় আলফা কার্বন
        drawSphere(ctx, cx, cy, 22, "#10b981", "Cα");

        // উপরের H ও নিচের R-গ্রুপ
        ctx.fillStyle = "#f1f5f9"; ctx.font = "700 14px JetBrains Mono, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("H", cx, cy - 68);
        ctx.fillStyle = "#f59e0b";
        ctx.fillText(rMap[cur].r, cx, cy + 78);

        // বাম (-NH₂ / ⁺H₃N) ও ডান (-COOH / COO⁻)
        ctx.fillStyle = "#22d3ee"; ctx.font = "700 16px JetBrains Mono, sans-serif";
        ctx.fillText(jumpAnim > 0.5 ? "⁺H₃N" : "H₂N", cx - 116, cy + 5);
        ctx.fillStyle = "#f59e0b";
        ctx.fillText(jumpAnim > 0.5 ? "COO⁻" : "COOH", cx + 118, cy + 5);

        // লাফিয়ে যাওয়া প্রোটন (H⁺) আর্চ অ্যানিমেশন!
        if (jumpAnim > 0.03 && jumpAnim < 0.97) {
          const px = (cx + 118) - jumpAnim * 234;
          const py = cy - 18 - Math.sin(jumpAnim * Math.PI) * 58;
          drawSphere(ctx, px, py, 11, "#f43f5e", "H⁺");
        }
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ৬: 3D প্রোটিন α-হেলিক্স ও হিমোগ্লোবিন + 2D পেপটাইড টগল
    // =======================================================================
    if (labId === "lab-protein-3d") {
      let mode = "helix";
      const st = { rotX: 0.24, rotY: 0 };
      const info = {
        helix: "<strong>সেকেন্ডারি (α-হেলিক্স):</strong> হাইড্রোজেন বন্ধনের প্রভাবে পলিপেপটাইড শিকল সর্পিলাকারে পেঁচিয়ে থাকে।",
        quat:  "<strong>কোয়াটার্নারি (হিমোগ্লোবিন):</strong> ৪টি পলিপেপটাইড শিকল (২α, ২β) এবং কেন্দ্রে লৌহযুক্ত Heme (প্রোসথেটিক গ্রুপ) যুক্ত থাকে।"
      };
      mountEl.innerHTML = `
        <div class="lab-header"><span class="lab-title">3D প্রোটিন α-হেলিক্স ও হিমোগ্লোবিন + 2D পেপটাইড</span><div class="lab-view-switch"><button type="button" class="v-btn active" data-v="3d">3D প্রোটিন</button><button type="button" class="v-btn" data-v="2d">2D পেপটাইড</button></div></div>
        <div id="p3Wrap">
          <div class="lab-controls"><button type="button" class="p-btn active" data-m="helix">3D α-হেলিক্স</button><button type="button" class="p-btn" data-m="quat">হিমোগ্লোবিন (৪ শিকল)</button></div>
          <div class="lab-stage-3d"><div class="canvas-3d-box"><canvas id="p3c"></canvas></div><div id="p3r" class="lab-readout"></div></div>
        </div>
        <div id="p2Wrap" class="hidden">${window.ERC_DIAGRAMS.get("peptide-reaction")}</div>`;

      const cv = mountEl.querySelector("#p3c");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);
      bindDrag(cv, st, signal);
      mountEl.querySelector("#p3r").innerHTML = info[mode];

      mountEl.querySelectorAll(".p-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".p-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); mode = b.dataset.m;
        mountEl.querySelector("#p3r").innerHTML = info[mode];
      }, { signal }));

      mountEl.querySelectorAll(".v-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".v-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const is2 = b.dataset.v === "2d";
        mountEl.querySelector("#p3Wrap").classList.toggle("hidden", is2);
        mountEl.querySelector("#p2Wrap").classList.toggle("hidden", !is2);
        if (!is2) ({ ctx, w, h } = setupHiDPI(cv, getProfile));
      }, { signal }));

      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      startLoop(() => {
        st.rotY += 0.011; ctx.clearRect(0, 0, w, h); const sc = Math.min(w / 420, 1.1);
        if (mode === "helix") {
          const pts = Array.from({ length: 26 }, (_, i) => ({ x: Math.cos(i * 0.54) * 54, y: (i - 12.5) * 7.6, z: Math.sin(i * 0.54) * 54, c: i % 2 ? "#22d3ee" : "#10b981", l: i % 4 === 0 ? "AA" : "" }));
          const pr = pts.map((pt) => ({ ...pt, p: project3D(pt, st.rotX, st.rotY, w / 2, h / 2, sc, 360) }));
          ctx.strokeStyle = "rgba(34,211,238,0.45)"; ctx.lineWidth = 2.4; ctx.beginPath();
          pr.forEach((pt, i) => i ? ctx.lineTo(pt.p.x, pt.p.y) : ctx.moveTo(pt.p.x, pt.p.y)); ctx.stroke();
          pr.sort((a, b) => b.p.z - a.p.z).forEach((pt) => drawSphere(ctx, pt.p.x, pt.p.y, 9.5 * pt.p.s * sc, pt.c, pt.l));
        } else {
          const u = [{x:-44,y:-32,z:24,r:32,c:"#10b981",l:"α1"},{x:44,y:-32,z:-24,r:32,c:"#22d3ee",l:"α2"},{x:-44,y:32,z:-24,r:32,c:"#a78bfa",l:"β1"},{x:44,y:32,z:24,r:32,c:"#f59e0b",l:"β2"},{x:0,y:0,z:0,r:14,c:"#f43f5e",l:"Fe"}];
          u.map((x) => ({ ...x, p: project3D(x, st.rotX, st.rotY, w / 2, h / 2, sc, 340) })).sort((a, b) => b.p.z - a.p.z).forEach((x) => drawSphere(ctx, x.p.x, x.p.y, x.r * x.p.s * sc, x.c, x.l));
        }
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ৭: 3D ধমনি-কোলেস্টেরল সিমুলেটর + 2D স্টেরল রিং টগল
    // =======================================================================
    if (labId === "lab-artery-3d") {
      mountEl.innerHTML = `
        <div class="lab-header"><span class="lab-title">3D ধমনি-কোলেস্টেরল সিমুলেটর ও 2D স্টেরল রিং</span><div class="lab-view-switch"><button type="button" class="v-btn active" data-v="3d">3D প্রবাহ</button><button type="button" class="v-btn" data-v="2d">2D চিত্র</button></div></div>
        <div id="a3Wrap">
          <div class="lab-controls"><label style="color:#f59e0b;font-weight:700;">রক্তে LDL মাত্রা: <span id="ldlN">90</span> mg/dl <input id="ldlR" class="erc-range-slider" type="range" min="60" max="220" step="1" value="90" style="vertical-align:middle;margin-left:8px;"/></label></div>
          <div class="lab-stage-3d"><div class="canvas-3d-box"><canvas id="a3c"></canvas></div><div id="a3r" class="lab-readout"></div></div>
        </div>
        <div id="a2Wrap" class="hidden">${window.ERC_DIAGRAMS.get("lipid-cholesterol")}</div>`;

      const cv = mountEl.querySelector("#a3c");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);
      const sl = mountEl.querySelector("#ldlR");
      const cells = Array.from({ length: 20 }, () => ({ x: Math.random() * w, y: (Math.random() - 0.5) * 80, z: Math.random() * 0.6 + 0.6 }));

      let isArtery2D = false;
      const updateLabLiveReadouts = () => {
        const v = Number(sl.value);
        syncSliderTrack(sl);
        mountEl.querySelector("#ldlN").textContent = v;
        mountEl.querySelector("#a3r").innerHTML = v < 100
          ? "<strong>স্বাভাবিক (&lt;100 mg/dl):</strong> ধমনির লুমেন উন্মুক্ত ও রক্তপ্রবাহ স্বাভাবিক। HDL (&gt;40 mg/dl) হৃদরোগের ঝুঁকি কমায়।"
          : v < 160 ? "<strong>বর্ডারলাইন (100–159 mg/dl):</strong> ধমনির প্রাচীরে কোলেস্টেরল জমতে শুরু করেছে।"
          : "<strong>উচ্চ ঝুঁকি (&ge;160 mg/dl):</strong> ধমনির লুমেন সরু হয়ে করোনারি থ্রম্বোসিসের ঝুঁকি সৃষ্টি করেছে!";
      };
      sl.addEventListener("input", updateLabLiveReadouts, { signal }); updateLabLiveReadouts();

      mountEl.querySelectorAll(".v-btn").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".v-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        isArtery2D = b.dataset.v === "2d";
        mountEl.querySelector("#a3Wrap").classList.toggle("hidden", isArtery2D);
        mountEl.querySelector("#a2Wrap").classList.toggle("hidden", !isArtery2D);
        if (!isArtery2D) ({ ctx, w, h } = setupHiDPI(cv, getProfile));
      }, { signal }));

      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      startLoop(() => {
        if (isArtery2D) return;
        const v = Number(sl.value), pl = Math.max(0, ((v - 85) / 135) * (h * 0.22));
        ctx.clearRect(0, 0, w, h); const ty = h * 0.14, by = h * 0.86;
        const g = ctx.createLinearGradient(0, ty, 0, by); g.addColorStop(0, "#4c0519"); g.addColorStop(0.5, "#19030b"); g.addColorStop(1, "#4c0519");
        ctx.fillStyle = g; ctx.fillRect(0, ty, w, by - ty);
        ctx.fillStyle = "rgba(245,158,11,0.85)";
        ctx.beginPath(); ctx.moveTo(w * 0.15, ty); ctx.quadraticCurveTo(w * 0.5, ty + pl * 1.4, w * 0.85, ty); ctx.fill();
        ctx.beginPath(); ctx.moveTo(w * 0.15, by); ctx.quadraticCurveTo(w * 0.5, by - pl * 1.4, w * 0.85, by); ctx.fill();
        const sp = Math.max(0.7, 3.0 - pl / 20), maxO = Math.max(10, (by - ty) * 0.35 - pl);
        cells.forEach((c) => { c.x += sp * c.z; if (c.x > w + 12) c.x = -12; drawSphere(ctx, c.x, h / 2 + Math.max(-maxO, Math.min(maxO, c.y)), 8 * c.z, "#f43f5e", ""); });
      }, getProfile, isVisible);
      return;
    }

    // =======================================================================
    // ল্যাব ৮: অ্যানিমেটেড এনজাইম স্টুডিও (সাবস্ট্রেট ডকিং + প্রোডাক্ট বিভাজন + তাপমাত্রা কাঁপুনি!)
    // =======================================================================
    if (labId === "lab-enzyme") {
      const modes = {
        lock:    { name: "তালা-চাবি (ফিশার, ১৮৯৪)", desc: "অ্যাকটিভ সাইট অনমনীয়—সাবস্ট্রেট সরাসরি খাঁজে বসে E-S কমপ্লেক্স ও প্রোডাক্ট তৈরি করে (বর্তমানে পরিত্যাজ্য)।" },
        induced: { name: "Induced Fit (কোশল্যান্ড, ১৯৫৮)", desc: "সাবস্ট্রেট কাছে এলে অ্যাকটিভ সাইট নমনীয়ভাবে আকার বদলে জড়িয়ে ধরে—সর্বজনস্বীকৃত!" },
        inhibit: { name: "অ্যালোস্টেরিক ইনহিবিশন", desc: "ইনহিবিটর অ্যালোস্টেরিক সাইটে যুক্ত হয়ে অ্যাকটিভ সাইট বিকৃত করে, ফলে সাবস্ট্রেট বাউন্স করে ফিরে যায়।" }
      };
      let curMode = "induced", cycle = 0;

      mountEl.innerHTML = `
        <div class="lab-header"><span class="lab-title">অ্যানিমেটেড এনজাইম স্টুডিও (E + S → E-S → E + P)</span></div>
        <div class="lab-controls">${Object.entries(modes).map(([k, v]) => `<button type="button" class="e-b ${k === "induced" ? "active" : ""}" data-k="${k}">${v.name}</button>`).join("")}</div>
        <div class="lab-stage-3d">
          <div>
            <div class="canvas-3d-box" style="height:215px;"><canvas id="enzCv"></canvas></div>
            <div style="margin-top:8px;font-size:0.86rem;color:#22d3ee;">তাপমাত্রা: <strong id="tVal">37°C</strong> <input id="tRng" class="erc-range-slider" type="range" min="0" max="75" step="0.5" value="37" style="width:155px;vertical-align:middle;margin:0 8px;"/> <span id="tSt" style="color:#10b981;">সর্বোচ্চ সক্রিয়</span></div>
          </div>
          <div id="eOut" class="lab-readout"></div>
        </div>`;

      const cv = mountEl.querySelector("#enzCv");
      let { ctx, w, h } = setupHiDPI(cv, getProfile);
      const tr = mountEl.querySelector("#tRng");

      const updMode = (k) => {
        curMode = k; cycle = 0;
        mountEl.querySelector("#eOut").innerHTML = `<strong>${modes[k].name}</strong><br/>${modes[k].desc}<br/><br/><strong>অপটিমাম pH:</strong> পেপসিন ২.০ • ইনভারটেজ ৪.৫ • ইউরিয়েজ ৭.০ • ট্রিপসিন ৮.০`;
      };
      mountEl.querySelectorAll(".e-b").forEach((b) => b.addEventListener("click", () => {
        mountEl.querySelectorAll(".e-b").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); updMode(b.dataset.k);
      }, { signal }));

      const updateLabLiveReadouts = () => {
        const t = Number(tr.value);
        syncSliderTrack(tr);
        mountEl.querySelector("#tVal").textContent = `${Number.isInteger(t) ? t : t.toFixed(1)}°C`;
        const stEl = mountEl.querySelector("#tSt");
        if (t <= 10) { stEl.textContent = "নিষ্ক্রিয়প্রায়"; stEl.style.color = "#22d3ee"; }
        else if (t >= 35 && t <= 40) { stEl.textContent = "পরম তাপমাত্রা (সর্বোচ্চ)"; stEl.style.color = "#10b981"; }
        else if (t >= 50) { stEl.textContent = "তাপে বিনষ্ট (Denatured ≥50°C)"; stEl.style.color = "#f43f5e"; }
        else { stEl.textContent = "ক্রিয়াশীল"; stEl.style.color = "#f59e0b"; }
      };
      tr.addEventListener("input", updateLabLiveReadouts, { signal });
      updateLabLiveReadouts();
      window.addEventListener("resize", () => { ({ ctx, w, h } = setupHiDPI(cv, getProfile)); }, { signal });

      updMode("induced");

      startLoop((now) => {
        const temp = Number(tr.value);
        const isDenatured = temp >= 50;
        const speed = temp <= 10 ? 0.002 : (isDenatured ? 0 : (temp >= 34 && temp <= 42 ? 0.014 : 0.008));
        cycle = (cycle + speed) % 1;

        ctx.clearRect(0, 0, w, h);
        const ex = w * 0.22, ey = h * 0.52;
        const shake = isDenatured ? Math.sin(now * 0.06) * 4 : 0;

        // এনজাইম বডি আঁকা
        ctx.fillStyle = isDenatured ? "rgba(244,63,94,0.22)" : "rgba(16,185,129,0.2)";
        ctx.strokeStyle = isDenatured ? "#f43f5e" : (curMode === "induced" ? "#22d3ee" : "#10b981");
        ctx.lineWidth = 2.6;

        const docked = !isDenatured && curMode !== "inhibit" && cycle > 0.35 && cycle < 0.72;
        const jaw = curMode === "induced" ? (docked ? 2 : 12) : (curMode === "inhibit" ? -8 : 0);

        ctx.beginPath();
        ctx.moveTo(ex - 48, ey - 44 + shake);
        ctx.lineTo(ex + 44, ey - 44 - jaw);
        ctx.lineTo(ex + 22, ey);
        ctx.lineTo(ex + 44, ey + 44 + jaw);
        ctx.lineTo(ex - 48, ey + 44 - shake);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.fillStyle = "#f1f5f9"; ctx.font = "700 12px Hind Siliguri, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(isDenatured ? "বিনষ্ট এনজাইম" : "এনজাইম (E)", ex - 10, ey + 4);

        // অ্যালোস্টেরিক ইনহিবিটর ব্লক
        if (curMode === "inhibit" && !isDenatured) {
          ctx.fillStyle = "#f43f5e";
          ctx.beginPath(); ctx.roundRect(ex - 26, ey + 42, 34, 18, 5); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.font = "700 9.5px Hind Siliguri, sans-serif";
          ctx.fillText("ইনহিবিটর", ex - 9, ey + 54);
        }

        // সাবস্ট্রেট ও প্রোডাক্ট অ্যানিমেশন
        if (isDenatured) {
          drawSphere(ctx, w * 0.72, ey, 20, "#f59e0b", "S");
          ctx.fillStyle = "#f43f5e"; ctx.fillText("বিক্রিয়া বন্ধ (≥50°C)", w * 0.72, ey + 42);
        } else if (curMode === "inhibit") {
          const bounceX = ex + 64 + Math.abs(Math.sin(now * 0.005)) * 75;
          drawSphere(ctx, bounceX, ey, 20, "#f59e0b", "S");
          ctx.fillStyle = "#f43f5e"; ctx.fillText("বাধাপ্রাপ্ত!", bounceX, ey + 38);
        } else if (cycle <= 0.35) {
          const sx = w * 0.78 - (cycle / 0.35) * (w * 0.78 - (ex + 36));
          drawSphere(ctx, sx, ey, 20, "#f59e0b", "S");
        } else if (cycle < 0.72) {
          drawSphere(ctx, ex + 34, ey, 20, "#34d399", "E-S");
          ctx.fillStyle = "#22d3ee"; ctx.fillText("E-S কমপ্লেক্স (Ea হ্রাস)", w * 0.68, ey + 4);
        } else {
          const pProg = (cycle - 0.72) / 0.28;
          const px = ex + 48 + pProg * (w * 0.36);
          drawSphere(ctx, px, ey - 18 * pProg, 13, "#f43f5e", "P₁");
          drawSphere(ctx, px, ey + 18 * pProg, 13, "#a78bfa", "P₂");
        }
      }, getProfile, isVisible);
    }
  }

  window.ERC_LABS = { mount, cleanupAll, stopLoopOnly };
})();
