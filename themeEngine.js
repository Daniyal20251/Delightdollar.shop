/**
 * DELIGHT THEME ENGINE v2.2
 * - Flash nahi hogi: cached theme INSTANTLY apply hoti hai <body> visible hone se pehle
 * - Bottom nav (.bar) properly themed hoti hai
 * - Har page pe kaam karta hai
 * - Theme sirf seller 03133196595 ki (THEME_SELLER_PHONE) — baqi sellers ignore
 * - FIXED: Black theme mein flashSaleBox, skeleton, search history, suggestions properly themed
 */

// ── INSTANT FLASH FIX: body ko hide karo jab tak theme load na ho ──
(function() {
  const s = document.createElement('style');
  s.id = '__theme_hide__';
  s.textContent =
    'html { background: #f1f2f4 !important; }' +
    'body { opacity: 0 !important; transition: opacity 0.18s ease !important; }' +
    'html::before { content: ""; position: fixed; top: 50%; left: 50%; width: 26px; height: 26px; margin: -13px 0 0 -13px;' +
    ' border: 3px solid rgba(120,124,132,0.25); border-top-color: rgba(120,124,132,0.85); border-radius: 50%;' +
    ' animation: __thSpin 0.8s linear infinite; z-index: 2147483647; }' +
    '@keyframes __thSpin { to { transform: rotate(360deg); } }';
  document.head.appendChild(s);
})();

const DelightTheme = (() => {

  const API = "https://delight-lilac.vercel.app";

  // ── THEME SELLER LOCK ──
  // Delightpk ek general (Daraz jaisi) multi-seller site hai. Theme SIRF is seller
  // ki chalti hai; kisi aur seller ke phone se theme kabhi fetch/apply nahi hoti.
  const THEME_SELLER_PHONE = "03133196595";
  let SELLER_PHONE = THEME_SELLER_PHONE;

  // ============================================================
  // ALL THEMES (default = Delight Orange; "delight" is an alias)
  // ============================================================
  const THEMES = {
    default:   { name:"Delight Orange",    headerGrad:"linear-gradient(135deg,#c2410c,#c2410c)",   accent:"#c2410c", accentDark:"#c2410c", accentLight:"#f4f4f5", accentGlow:"rgba(194,65,12,0.14)",    accentShadow:"rgba(194,65,12,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#c2410c,#c2410c)",   barShadow:"rgba(217,72,15,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#2b1608", searchBorder:"#fde0c8", skeletonBase:"#fbeee2", skeletonShine:"#f6dfcb", suggestionBg:"#ffffff", suggestionText:"#2b1608", suggestionHover:"#fff4e6", flashBg:"#ffffff", flashBorder:"#fde0c8", rvBg:"linear-gradient(135deg, #7c2d0a 0%, #a63b0c 50%, #c2410c 100%)", rvCardBg:"rgba(255,255,255,0.10)", rvText:"rgba(255,255,255,0.92)", rvPrice:"#ffd8a8", placeholderColor:"#6b7280", inputText:"#2b1608" },
    midnight: { name:"Midnight",     headerGrad:"linear-gradient(135deg,#17181b,#17181b)",   accent:"#8ab4f8", accentDark:"#8ab4f8", accentLight:"#26282d", accentGlow:"rgba(138,180,248,0.14)",   accentShadow:"rgba(138,180,248,0.22)",   bg:"#101113",  cardBg:"#1a1b1e",  text:"#f2f2f3", textMid:"#b8babf", textLight:"#9a9da3", border:"#2e3035", barGrad:"linear-gradient(135deg,#17181b,#17181b)",   barShadow:"rgba(99,102,241,0.5)",   barText:"#ffffff", searchBg:"#1a1a2e", searchText:"#e8e8f5", searchBorder:"#2a2a44", skeletonBase:"#1e1e32", skeletonShine:"#2a2a44", suggestionBg:"#1a1a2e", suggestionText:"#e8e8f5", suggestionHover:"#1e1b4b", flashBg:"#1a1a2e", flashBorder:"#2a2a44", rvBg:"linear-gradient(135deg, #0a0a1a 0%, #12122e 50%, #0f0f25 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#818cf8", placeholderColor:"#9a9da3", inputText:"#e8e8f5" },
    rose:     { name:"Rose",         headerGrad:"linear-gradient(135deg,#9f1239,#9f1239)",   accent:"#9f1239", accentDark:"#9f1239", accentLight:"#f4f4f5", accentGlow:"rgba(159,18,57,0.14)",  accentShadow:"rgba(159,18,57,0.22)",  bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b",    textLight:"#6b7280",    border:"#e4e4e7", barGrad:"linear-gradient(135deg,#9f1239,#9f1239)",   barShadow:"rgba(229,115,115,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a1a2e", searchBorder:"#fce4ec", skeletonBase:"#f5e8ec", skeletonShine:"#ebd5dc", suggestionBg:"#ffffff", suggestionText:"#1a1a2e", suggestionHover:"#fce4ec", flashBg:"#ffffff", flashBorder:"#fce4ec", rvBg:"linear-gradient(135deg, #2e1a1a 0%, #3d1f2e 50%, #2a1520 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#f48fb1", placeholderColor:"#6b7280", inputText:"#1a1a2e" },
    forest:   { name:"Forest",      headerGrad:"linear-gradient(135deg,#166534,#166534)",   accent:"#166534", accentDark:"#166534", accentLight:"#f4f4f5", accentGlow:"rgba(22,101,52,0.14)",    accentShadow:"rgba(22,101,52,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#166534,#166534)",   barShadow:"rgba(46,125,50,0.4)",   barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a2e1a", searchBorder:"#c8e6c9", skeletonBase:"#e8f0e8", skeletonShine:"#d8e8d8", suggestionBg:"#ffffff", suggestionText:"#1a2e1a", suggestionHover:"#e8f5e9", flashBg:"#ffffff", flashBorder:"#c8e6c9", rvBg:"linear-gradient(135deg, #0a1a0a 0%, #122212 50%, #0f1a0f 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#81c784", placeholderColor:"#6b7280", inputText:"#1a2e1a" },
    ocean:    { name:"Ocean",        headerGrad:"linear-gradient(135deg,#075985,#075985)",   accent:"#075985", accentDark:"#075985", accentLight:"#f4f4f5", accentGlow:"rgba(7,89,133,0.14)",    accentShadow:"rgba(7,89,133,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#075985,#075985)",   barShadow:"rgba(2,136,209,0.4)",   barText:"#ffffff", searchBg:"#ffffff", searchText:"#0a1929", searchBorder:"#b3e5fc", skeletonBase:"#e0ecf5", skeletonShine:"#d0e0f0", suggestionBg:"#ffffff", suggestionText:"#0a1929", suggestionHover:"#e1f5fe", flashBg:"#ffffff", flashBorder:"#b3e5fc", rvBg:"linear-gradient(135deg, #0a1525 0%, #0f1f35 50%, #0a1528 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#4fc3f7", placeholderColor:"#6b7280", inputText:"#0a1929" },
    purple:   { name:"Plum",      headerGrad:"linear-gradient(135deg,#6b21a8,#6b21a8)",   accent:"#6b21a8", accentDark:"#6b21a8", accentLight:"#f4f4f5", accentGlow:"rgba(107,33,168,0.14)",   accentShadow:"rgba(107,33,168,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#6b21a8,#6b21a8)",   barShadow:"rgba(123,31,162,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a1a2e", searchBorder:"#e1bee7", skeletonBase:"#f0e8f5", skeletonShine:"#e0d5ec", suggestionBg:"#ffffff", suggestionText:"#1a1a2e", suggestionHover:"#f3e5f5", flashBg:"#ffffff", flashBorder:"#e1bee7", rvBg:"linear-gradient(135deg, #1a0a2e 0%, #251040 50%, #1a0a30 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#ce93d8", placeholderColor:"#6b7280", inputText:"#1a1a2e" },
    golden:   { name:"Classic Gold",     headerGrad:"linear-gradient(135deg,#854d0e,#854d0e)",   accent:"#854d0e", accentDark:"#854d0e", accentLight:"#f4f4f5", accentGlow:"rgba(133,77,14,0.14)",   accentShadow:"rgba(133,77,14,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#854d0e,#854d0e)",   barShadow:"rgba(184,134,11,0.45)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#2e1f00", searchBorder:"#ffe082", skeletonBase:"#f5f0e0", skeletonShine:"#e8e0cc", suggestionBg:"#ffffff", suggestionText:"#2e1f00", suggestionHover:"#fff9e0", flashBg:"#ffffff", flashBorder:"#ffe082", rvBg:"linear-gradient(135deg, #2e2000 0%, #3d2a00 50%, #2a1c00 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#ffd54f", placeholderColor:"#6b7280", inputText:"#2e1f00" },
    teal:     { name:"Teal",       headerGrad:"linear-gradient(135deg,#0f766e,#0f766e)",   accent:"#0f766e", accentDark:"#0f766e", accentLight:"#f4f4f5", accentGlow:"rgba(15,118,110,0.14)",    accentShadow:"rgba(15,118,110,0.22)",     bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#0f766e,#0f766e)",   barShadow:"rgba(0,105,92,0.4)",   barText:"#ffffff", searchBg:"#ffffff", searchText:"#002b27", searchBorder:"#b2dfdb", skeletonBase:"#e0f0ee", skeletonShine:"#d0e8e4", suggestionBg:"#ffffff", suggestionText:"#002b27", suggestionHover:"#e0f2f1", flashBg:"#ffffff", flashBorder:"#b2dfdb", rvBg:"linear-gradient(135deg, #001a15 0%, #002520 50%, #001a18 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#4db6ac", placeholderColor:"#6b7280", inputText:"#002b27" },
    sunset:   { name:"Terracotta",      headerGrad:"linear-gradient(135deg,#9a3412,#9a3412)",   accent:"#9a3412", accentDark:"#9a3412", accentLight:"#f4f4f5", accentGlow:"rgba(154,52,18,0.14)",   accentShadow:"rgba(154,52,18,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#9a3412,#9a3412)",   barShadow:"rgba(247,151,30,0.45)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#2e1a00", searchBorder:"#ffe0b2", skeletonBase:"#f5f0e0", skeletonShine:"#e8e0cc", suggestionBg:"#ffffff", suggestionText:"#2e1a00", suggestionHover:"#fffde7", flashBg:"#ffffff", flashBorder:"#ffe0b2", rvBg:"linear-gradient(135deg, #2e1a00 0%, #3d2500 50%, #2a1800 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#ffd54f", placeholderColor:"#6b7280", inputText:"#2e1a00" },
    cherry:   { name:"Berry",    headerGrad:"linear-gradient(135deg,#9d174d,#9d174d)",   accent:"#9d174d", accentDark:"#9d174d", accentLight:"#f4f4f5", accentGlow:"rgba(157,23,77,0.14)",   accentShadow:"rgba(157,23,77,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#9d174d,#9d174d)",   barShadow:"rgba(233,30,140,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a0012", searchBorder:"#fce4ec", skeletonBase:"#f5e8ee", skeletonShine:"#ebd5e0", suggestionBg:"#ffffff", suggestionText:"#1a0012", suggestionHover:"#fce4ec", flashBg:"#ffffff", flashBorder:"#fce4ec", rvBg:"linear-gradient(135deg, #1a0010 0%, #2a0018 50%, #1a0012 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#f48fb1", placeholderColor:"#6b7280", inputText:"#1a0012" },
    slate:    { name:"Slate Dark",        headerGrad:"linear-gradient(135deg,#17181b,#17181b)",   accent:"#a5b4c8", accentDark:"#a5b4c8", accentLight:"#26282d", accentGlow:"rgba(165,180,200,0.14)",   accentShadow:"rgba(165,180,200,0.22)",  bg:"#101113",  cardBg:"#1a1b1e",  text:"#f2f2f3", textMid:"#b8babf", textLight:"#9a9da3", border:"#2e3035", barGrad:"linear-gradient(135deg,#17181b,#17181b)",   barShadow:"rgba(108,142,191,0.3)", barText:"#ffffff", searchBg:"#2d2d44", searchText:"#e0e0f0", searchBorder:"#3f3f60", skeletonBase:"#252540", skeletonShine:"#353560", suggestionBg:"#2d2d44", suggestionText:"#e0e0f0", suggestionHover:"#1c2540", flashBg:"#2d2d44", flashBorder:"#3f3f60", rvBg:"linear-gradient(135deg, #0a0a1a 0%, #12122e 50%, #0f0f25 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#90a4ae", placeholderColor:"#9a9da3", inputText:"#e0e0f0" },
    coral:    { name:"Brick",        headerGrad:"linear-gradient(135deg,#b91c1c,#b91c1c)",   accent:"#b91c1c", accentDark:"#b91c1c", accentLight:"#f4f4f5", accentGlow:"rgba(185,28,28,0.14)",   accentShadow:"rgba(185,28,28,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#b91c1c,#b91c1c)",   barShadow:"rgba(255,107,53,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#2e1000", searchBorder:"#ffd5c0", skeletonBase:"#f5ebe5", skeletonShine:"#e8ddd5", suggestionBg:"#ffffff", suggestionText:"#2e1000", suggestionHover:"#fff0eb", flashBg:"#ffffff", flashBorder:"#ffd5c0", rvBg:"linear-gradient(135deg, #2e1000 0%, #3d1800 50%, #2a0f00 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#ffab91", placeholderColor:"#6b7280", inputText:"#2e1000" },
    delight:  { name:"Orange Soft",    headerGrad:"linear-gradient(135deg,#b45309,#b45309)",   accent:"#b45309", accentDark:"#b45309", accentLight:"#f4f4f5", accentGlow:"rgba(180,83,9,0.14)",    accentShadow:"rgba(180,83,9,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#b45309,#b45309)",   barShadow:"rgba(217,72,15,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#2b1608", searchBorder:"#fde0c8", skeletonBase:"#fbeee2", skeletonShine:"#f6dfcb", suggestionBg:"#ffffff", suggestionText:"#2b1608", suggestionHover:"#fff4e6", flashBg:"#ffffff", flashBorder:"#fde0c8", rvBg:"linear-gradient(135deg, #7c2d0a 0%, #a63b0c 50%, #c2410c 100%)", rvCardBg:"rgba(255,255,255,0.10)", rvText:"rgba(255,255,255,0.92)", rvPrice:"#ffd8a8", placeholderColor:"#6b7280", inputText:"#2b1608" },
    indigo:   { name:"Indigo",      headerGrad:"linear-gradient(135deg,#3730a3,#3730a3)",   accent:"#3730a3", accentDark:"#3730a3", accentLight:"#f4f4f5", accentGlow:"rgba(55,48,163,0.14)",    accentShadow:"rgba(55,48,163,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#3730a3,#3730a3)",   barShadow:"rgba(26,35,126,0.4)",  barText:"#ffffff", searchBg:"#ffffff", searchText:"#0d0f3a", searchBorder:"#c5cae9", skeletonBase:"#e8eaf5", skeletonShine:"#d8dce8", suggestionBg:"#ffffff", suggestionText:"#0d0f3a", suggestionHover:"#e8eaf6", flashBg:"#ffffff", flashBorder:"#c5cae9", rvBg:"linear-gradient(135deg, #0a0a2e 0%, #0f0f40 50%, #0a0a30 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#9fa8da", placeholderColor:"#6b7280", inputText:"#0d0f3a" },
    mint:     { name:"Sage",        headerGrad:"linear-gradient(135deg,#3f6212,#3f6212)",   accent:"#3f6212", accentDark:"#3f6212", accentLight:"#f4f4f5", accentGlow:"rgba(63,98,18,0.14)",    accentShadow:"rgba(63,98,18,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#3f6212,#3f6212)",   barShadow:"rgba(0,176,155,0.4)",  barText:"#ffffff", searchBg:"#ffffff", searchText:"#00251a", searchBorder:"#b2ece6", skeletonBase:"#e0f5f0", skeletonShine:"#d0ece4", suggestionBg:"#ffffff", suggestionText:"#00251a", suggestionHover:"#e0fff8", flashBg:"#ffffff", flashBorder:"#b2ece6", rvBg:"linear-gradient(135deg, #001a10 0%, #002520 50%, #001a18 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#80cbc4", placeholderColor:"#6b7280", inputText:"#00251a" },
    crimson:  { name:"Crimson",     headerGrad:"linear-gradient(135deg,#991b1b,#991b1b)",   accent:"#991b1b", accentDark:"#991b1b", accentLight:"#f4f4f5", accentGlow:"rgba(153,27,27,0.14)",    accentShadow:"rgba(153,27,27,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#991b1b,#991b1b)",   barShadow:"rgba(183,28,28,0.4)",  barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a0000", searchBorder:"#ffcdd2", skeletonBase:"#f5e8e8", skeletonShine:"#ebd5d5", suggestionBg:"#ffffff", suggestionText:"#1a0000", suggestionHover:"#ffebee", flashBg:"#ffffff", flashBorder:"#ffcdd2", rvBg:"linear-gradient(135deg, #1a0000 0%, #2a0000 50%, #1a0000 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#ef9a9a", placeholderColor:"#6b7280", inputText:"#1a0000" },
    cyber:    { name:"Graphite Mint",        headerGrad:"linear-gradient(135deg,#17181b,#17181b)",      accent:"#5eead4", accentDark:"#5eead4", accentLight:"#26282d", accentGlow:"rgba(94,234,212,0.14)",    accentShadow:"rgba(94,234,212,0.22)",    bg:"#101113",  cardBg:"#1a1b1e",  text:"#f2f2f3", textMid:"#b8babf", textLight:"#9a9da3", border:"#2e3035", barGrad:"linear-gradient(135deg,#17181b,#17181b)",      barShadow:"rgba(0,255,170,0.35)", barText:"#ffffff", searchBg:"#111111", searchText:"#e0ffe0", searchBorder:"#002211", skeletonBase:"#0a0a0a", skeletonShine:"#1a1a1a", suggestionBg:"#111111", suggestionText:"#e0ffe0", suggestionHover:"#001a0f", flashBg:"#111111", flashBorder:"#002211", rvBg:"linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #050505 100%)", rvCardBg:"rgba(0,255,170,0.06)", rvText:"#e0ffe0", rvPrice:"#00ffaa", placeholderColor:"#9a9da3", inputText:"#e0ffe0" },
    lavender: { name:"Violet",    headerGrad:"linear-gradient(135deg,#5b21b6,#5b21b6)",   accent:"#5b21b6", accentDark:"#5b21b6", accentLight:"#f4f4f5", accentGlow:"rgba(91,33,182,0.14)",   accentShadow:"rgba(91,33,182,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#5b21b6,#5b21b6)",   barShadow:"rgba(124,58,237,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#1e1b4b", searchBorder:"#ddd6fe", skeletonBase:"#f0ecff", skeletonShine:"#e0d8f5", suggestionBg:"#ffffff", suggestionText:"#1e1b4b", suggestionHover:"#f5f3ff", flashBg:"#ffffff", flashBorder:"#ddd6fe", rvBg:"linear-gradient(135deg, #1a0a3e 0%, #251050 50%, #1a0a40 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#b39ddb", placeholderColor:"#6b7280", inputText:"#1e1b4b" },
    earth:    { name:"Walnut",      headerGrad:"linear-gradient(135deg,#6f4e37,#6f4e37)",   accent:"#6f4e37", accentDark:"#6f4e37", accentLight:"#f4f4f5", accentGlow:"rgba(111,78,55,0.14)",    accentShadow:"rgba(111,78,55,0.22)",     bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#6f4e37,#6f4e37)",   barShadow:"rgba(93,64,55,0.4)",   barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a0e00", searchBorder:"#d7ccc8", skeletonBase:"#f5f0ec", skeletonShine:"#e8e0d8", suggestionBg:"#ffffff", suggestionText:"#1a0e00", suggestionHover:"#fbe9e7", flashBg:"#ffffff", flashBorder:"#d7ccc8", rvBg:"linear-gradient(135deg, #1a0e00 0%, #2a1800 50%, #1a0f00 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#bcaaa4", placeholderColor:"#6b7280", inputText:"#1a0e00" },
    sky:      { name:"Navy",         headerGrad:"linear-gradient(135deg,#1e3a5f,#1e3a5f)",   accent:"#1e3a5f", accentDark:"#1e3a5f", accentLight:"#f4f4f5", accentGlow:"rgba(30,58,95,0.14)",   accentShadow:"rgba(30,58,95,0.22)",   bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#1e3a5f,#1e3a5f)",   barShadow:"rgba(79,172,254,0.4)", barText:"#ffffff", searchBg:"#ffffff", searchText:"#0a2540", searchBorder:"#b3d8f5", skeletonBase:"#e8f4ff", skeletonShine:"#d8ecff", suggestionBg:"#ffffff", suggestionText:"#0a2540", suggestionHover:"#e3f4ff", flashBg:"#ffffff", flashBorder:"#b3d8f5", rvBg:"linear-gradient(135deg, #0a1525 0%, #0f1f35 50%, #0a1528 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#81d4fa", placeholderColor:"#6b7280", inputText:"#0a2540" },
    aurora:   { name:"Dark Emerald",   headerGrad:"linear-gradient(135deg,#17181b,#17181b)",   accent:"#6ee7b7", accentDark:"#6ee7b7", accentLight:"#26282d", accentGlow:"rgba(110,231,183,0.14)",   accentShadow:"rgba(110,231,183,0.22)",   bg:"#101113",  cardBg:"#1a1b1e",  text:"#f2f2f3", textMid:"#b8babf", textLight:"#9a9da3", border:"#2e3035", barGrad:"linear-gradient(135deg,#17181b,#17181b)",   barShadow:"rgba(249,83,198,0.4)", barText:"#ffffff", searchBg:"#1a0035", searchText:"#f0e0ff", searchBorder:"#3a0060", skeletonBase:"#120020", skeletonShine:"#1a0035", suggestionBg:"#1a0035", suggestionText:"#f0e0ff", suggestionHover:"#1a0030", flashBg:"#1a0035", flashBorder:"#3a0060", rvBg:"linear-gradient(135deg, #050010 0%, #0a0020 50%, #050015 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"#f0e0ff", rvPrice:"#ce93d8", placeholderColor:"#9a9da3", inputText:"#f0e0ff" },
    olive:    { name:"Olive",     headerGrad:"linear-gradient(135deg,#4d5d23,#4d5d23)",   accent:"#4d5d23", accentDark:"#4d5d23", accentLight:"#f4f4f5", accentGlow:"rgba(77,93,35,0.14)",   accentShadow:"rgba(77,93,35,0.22)",    bg:"#f6f6f7",  cardBg:"#ffffff", text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#4d5d23,#4d5d23)",   barShadow:"rgba(85,107,47,0.4)",  barText:"#ffffff", searchBg:"#ffffff", searchText:"#1a1a00", searchBorder:"#d8d8b0", skeletonBase:"#f0f0e0", skeletonShine:"#e0e0d0", suggestionBg:"#ffffff", suggestionText:"#1a1a00", suggestionHover:"#f5f5e0", flashBg:"#ffffff", flashBorder:"#d8d8b0", rvBg:"linear-gradient(135deg, #1a1a00 0%, #2a2a00 50%, #1a1a00 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"rgba(255,255,255,0.88)", rvPrice:"#c5e1a5", placeholderColor:"#6b7280", inputText:"#1a1a00" },
    black:    { name:"Mono Black",        headerGrad:"linear-gradient(135deg,#111111,#111111)",          accent:"#111111", accentDark:"#111111", accentLight:"#f4f4f5", accentGlow:"rgba(17,17,17,0.14)",  accentShadow:"rgba(17,17,17,0.22)",  bg:"#f6f6f7",  cardBg:"#ffffff",  text:"#18181b", textMid:"#52525b", textLight:"#6b7280", border:"#e4e4e7", barGrad:"linear-gradient(135deg,#111111,#111111)",          barShadow:"rgba(255,255,255,0.08)", barText:"#ffffff", searchBg:"#111111", searchText:"#e0e0e0", searchBorder:"#222222", skeletonBase:"#0a0a0a", skeletonShine:"#1a1a1a", suggestionBg:"#111111", suggestionText:"#e0e0e0", suggestionHover:"#1a1a1a", flashBg:"#111111", flashBorder:"#222222", rvBg:"linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #050505 100%)", rvCardBg:"rgba(255,255,255,0.06)", rvText:"#e0e0e0", rvPrice:"#ffffff", placeholderColor:"#6b7280", inputText:"#e0e0e0" },
  };

  // ============================================================
  // INJECT CSS — body, header, .bar, cards, buttons, etc.
  // ============================================================
  function hexToRgb(hex) {
    // Remove # if present
    hex = hex.replace('#', '');
    // Handle 3-digit hex
    if (hex.length === 3) {
      hex = hex.split('').map(c => c + c).join('');
    }
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  }


  // ── CONTRAST FIX: har theme mein text saaf parha jaye (WCAG 4.5:1) ──
  function lum(h) { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, "$&$&");
    const c = [0, 2, 4].map(i => { const v = parseInt(h.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(h, to, p) { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, "$&$&");
    return "#" + [0, 2, 4].map(i => Math.round(parseInt(h.substr(i, 2), 16) * (1 - p) + to * p).toString(16).padStart(2, "0")).join(""); }
  function until(color, to, ok) { let c = color; for (let p = 0.05; !ok(c) && p <= 1; p += 0.05) c = mix(color, to, p); return c; }
  function readable(src) {
    const t = Object.assign({}, src), dark = lum(t.cardBg) < 0.2, to = dark ? 255 : 0;
    const on = c => ratio(c, t.cardBg) >= 4.5 && ratio(c, t.bg) >= 4.5;
    ["text", "textMid", "textLight", "placeholderColor"].forEach(k => { t[k] = until(t[k], to, on); });
    if (!dark) { const w = c => ratio(c, "#ffffff") >= 4.5; t.accent = until(t.accent, 0, c => w(c) && on(c)); t.accentDark = until(t.accentDark, 0, w); }
    else { t.accent = until(t.accent, 255, on); if (ratio(t.accent, "#ffffff") < 3) { const d = until(t.accent, 0, c => ratio(c, "#ffffff") >= 3); if (on(d)) t.accent = d; } }
    ["headerGrad", "barGrad"].forEach(k => { t[k] = t[k].replace(/#[0-9a-f]{6}|#[0-9a-f]{3}\b/gi, c => until(c, 0, x => ratio(x, "#ffffff") >= 4.5)); });
    if (!dark) t.barText = "#ffffff";
    return t;
  }

  function injectCSS(theme) {
    const t = readable(theme);
    let style = document.getElementById("__delight_theme__");
    if (!style) {
      style = document.createElement("style");
      style.id = "__delight_theme__";
      document.head.appendChild(style);
    }

    // Calculate RGB values for glass-morphism
    const cardBgRgb = hexToRgb(t.cardBg);
    const bgRgb = hexToRgb(t.bg);

    style.textContent = `
      :root {
        --card-bg-rgb: ${cardBgRgb};
        --bg-rgb: ${bgRgb};
        --primary: ${t.accent} !important;
        --primary-dark: ${t.accentDark} !important;
        --primary-light: ${t.accentLight} !important;
        --primary-glow: ${t.accentGlow} !important;
        --bg: ${t.bg} !important;
        --card-bg: ${t.cardBg} !important;
        --text-dark: ${t.text} !important;
        --text-mid: ${t.textMid} !important;
        --text-light: ${t.textLight} !important;
        --border: ${t.border} !important;
        --accent: ${t.accent} !important;
        --accent-orange: ${t.accent} !important;
        --accent-orange-light: ${t.accentLight} !important;
        --accent-orange-dark: ${t.accentDark} !important;
        --border-color: ${t.border} !important;
      }

      /* ── BODY ── */
      body { background: ${t.bg} !important; color: ${t.text} !important; }

      /* ── HEADER ── */
      header, .store-header {
        background: ${t.headerGrad} !important;
        box-shadow: 0 3px 20px ${t.accentShadow} !important;
      }

      header h1#sellerName { color: #fff !important; text-shadow: 0 1px 6px rgba(0,0,0,0.25) !important; }

      /* ── BOTTOM NAV (.bar) — Main Store Nav ── */
      nav.bar, .store-nav.bar, body > nav.bar {
        background: ${t.barGrad} !important;
        box-shadow: 0 8px 28px ${t.barShadow}, 0 2px 8px rgba(0,0,0,0.15) !important;
      }
      nav.bar a, .store-nav.bar a, body > nav.bar a {
        color: ${t.barText} !important;
      }
      nav.bar a.active, nav.bar a:hover,
      .store-nav.bar a.active, .store-nav.bar a:hover {
        color: white !important;
        background: rgba(255,255,255,0.22) !important;
      }
      nav.bar a.active img, nav.bar a:hover img,
      .store-nav.bar a.active img, .store-nav.bar a:hover img {
        opacity: 1 !important;
        filter: brightness(0) invert(1) !important;
      }
      nav.bar a.active::after, .store-nav.bar a.active::after {
        background: white !important;
      }
      nav.bar a img, .store-nav.bar a img {
        filter: brightness(0) invert(1) !important;
        opacity: 0.85 !important;
      }

      /* ── FAB BUTTONS (Home bar, Cart bag, Share btn) ── */
      div.bar.fab-btn, .cart-bag.fab-btn, .share-btn.fab-btn {
        background: ${t.cardBg} !important;
        border: 1.5px solid ${t.accent} !important;
        box-shadow: 0 2px 12px rgba(0,0,0,0.10), 0 0 0 1px ${t.accentGlow} !important;
      }
      div.bar.fab-btn .fab-icon,
      .cart-bag.fab-btn .fab-icon,
      .share-btn.fab-btn .fab-icon {
        fill: ${t.text} !important;
      }
      div.bar.fab-btn:hover .fab-icon,
      .cart-bag.fab-btn:hover .fab-icon,
      .share-btn.fab-btn:hover .fab-icon {
        fill: ${t.accent} !important;
      }
      div.bar.fab-btn:hover, .cart-bag.fab-btn:hover, .share-btn.fab-btn:hover {
        border-color: ${t.accent} !important;
        box-shadow: 0 4px 18px ${t.accentGlow}, 0 0 0 3px ${t.accentGlow} !important;
      }
      .cart-count {
        background: ${t.accent} !important;
        border-color: ${t.cardBg} !important;
      }

      /* ── CARDS ── */
      .item-card, .product-card, .card, .store-card,
      .rv-card, .flash-card, .order-card, .cart-item {
        background: ${t.cardBg} !important;
        border-color: ${t.border} !important;
      }

      /* ── PRICES ── */
      .new-price, .price, .item-price, .product-price, .flash-price {
        color: ${t.accent} !important;
      }

      /* ── BUTTONS ── */
      .btn-primary, .add-to-cart, .buy-btn, .order-btn,
      .checkout-btn, .place-order-btn, .submit-btn,
      .btn-order, .action-btn {
        background: ${t.headerGrad} !important;
        box-shadow: 0 3px 12px ${t.accentShadow} !important;
        color: #fff !important;
        border: none !important;
      }

      /* ── SEARCH BAR ── */
      .search-bar, .search-wrapper, .search-box {
        border-color: ${t.border} !important;
      }
      .search-bar:focus-within, .search-wrapper:focus-within {
        border-color: ${t.accent} !important;
        box-shadow: 0 0 0 3px ${t.accentGlow} !important;
      }

      /* ── CATEGORY PILLS / SIDEBAR ── */
      .cat-pill.active, .sidebar-item.active, .filter-active, .category-active {
        background: ${t.accent} !important;
        color: #fff !important;
      }
      .cat-pill.active img, .sidebar-item.active img {
        filter: brightness(0) invert(1) !important;
      }
      .sidebar-item.active { border-left-color: ${t.accent} !important; }

      /* ── INPUT FOCUS ── */
      input:focus, textarea:focus, select:focus {
        border-color: ${t.accent} !important;
        box-shadow: 0 0 0 3px ${t.accentGlow} !important;
        outline: none !important;
      }

      /* ── CART BADGE ── */
      .cart-badge, .badge-count, .nav-badge {
        background: ${t.accent} !important;
        color: #fff !important;
      }

      /* ── LINKS / ACCENT TEXT ── */
      .accent-color, .text-accent, .see-all-btn, .view-all-link {
        color: ${t.accent} !important;
      }

      /* ── FLASH SALE HEADER ── */
      .flash-sale-header, .section-header-grad {
        background: ${t.headerGrad} !important;
      }

      /* ── PROFILE PAGE ── */
      .profile-header, .profile-top {
        background: ${t.headerGrad} !important;
      }

      /* ── ORDER STATUS BADGE ── */
      .status-pending, .status-badge {
        background: ${t.accentLight} !important;
        color: ${t.accentDark} !important;
      }

      /* ── DIVIDERS / BORDERS ── */
      hr, .divider { border-color: ${t.border} !important; }

      /* ── SKELETON SHIMMER override ── */
      .skeleton { background: ${t.border} !important; }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Flash Sale Section (.section-block)
         ═══════════════════════════════════════════════════════════ */
      .section-block, .flash-sale-section {
        background: ${t.flashBg} !important;
        border: 1.5px solid ${t.flashBorder} !important;
      }
      .section-block .section-title,
      .flash-sale-section .flash-sale-heading,
      .section-block .see-all-btn {
        color: ${t.text} !important;
      }
      .section-block .see-all-btn {
        background: ${t.accentLight} !important;
        color: ${t.accent} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Skeleton Loading Cards — Full Theme-Aware
         ═══════════════════════════════════════════════════════════ */
      .skeleton-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        padding: 12px 12px 0;
      }
      .skeleton-card {
        background: ${t.cardBg} !important;
        border: 1.5px solid ${t.border} !important;
        border-radius: var(--radius-sm, 10px) !important;
        overflow: hidden !important;
        height: 230px !important;
        display: flex !important;
        flex-direction: column !important;
      }
      .skeleton-card .skeleton-img {
        width: 100% !important;
        height: 145px !important;
        background: linear-gradient(90deg, ${t.skeletonBase} 25%, ${t.skeletonShine} 50%, ${t.skeletonBase} 75%) !important;
        background-size: 300% 100% !important;
        animation: shimmer 1.4s ease-in-out infinite !important;
      }
      .skeleton-card .skeleton-title {
        width: 80% !important;
        height: 13px !important;
        border-radius: 6px !important;
        margin: 10px 10px 0 !important;
        background: linear-gradient(90deg, ${t.skeletonBase} 25%, ${t.skeletonShine} 50%, ${t.skeletonBase} 75%) !important;
        background-size: 300% 100% !important;
        animation: shimmer 1.4s ease-in-out infinite !important;
      }
      .skeleton-card .skeleton-price {
        width: 45% !important;
        height: 16px !important;
        border-radius: 6px !important;
        margin: 8px 10px 0 !important;
        background: linear-gradient(90deg, ${t.skeletonBase} 25%, ${t.skeletonShine} 50%, ${t.skeletonBase} 75%) !important;
        background-size: 300% 100% !important;
        animation: shimmer 1.4s ease-in-out infinite !important;
      }
      .skeleton-ad {
        width: 100% !important;
        border-radius: 20px !important;
        background: linear-gradient(90deg, ${t.skeletonBase} 25%, ${t.skeletonShine} 50%, ${t.skeletonBase} 75%) !important;
        background-size: 300% 100% !important;
        animation: shimmer 1.4s ease-in-out infinite !important;
      }
      @keyframes shimmer {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
      .skeleton-container.hidden { display: none !important; }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Search Panel (Recent Searches + Popular)
         ═══════════════════════════════════════════════════════════ */
      .search-panel {
        background: ${t.searchBg} !important;
        box-shadow: 0 8px 24px rgba(0,0,0,0.2) !important;
      }
      .search-panel .recent-title,
      .search-panel .popular-label {
        color: ${t.textMid} !important;
      }
      .search-panel .clear-btn {
        color: ${t.accent} !important;
        border-color: ${t.accent}40 !important;
        background: ${t.accentLight} !important;
      }
      .search-panel .clear-btn:hover {
        background: ${t.accent} !important;
        color: #fff !important;
      }
      #recentSearches li {
        color: ${t.searchText} !important;
        border-bottom-color: ${t.border} !important;
      }
      #recentSearches li::before {
        color: ${t.textLight} !important;
      }
      #recentSearches li:hover {
        background: ${t.suggestionHover} !important;
      }
      .popular-chips span {
        background: ${t.bg} !important;
        color: ${t.searchText} !important;
        border-color: ${t.border} !important;
      }
      .popular-chips span:hover {
        background: ${t.accent} !important;
        color: #fff !important;
        border-color: ${t.accent} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Search Suggestions Dropdown
         ═══════════════════════════════════════════════════════════ */
      .suggestions-dropdown {
        background: ${t.suggestionBg} !important;
        box-shadow: 0 8px 24px rgba(0,0,0,0.2) !important;
      }
      .suggestion-item {
        color: ${t.suggestionText} !important;
      }
      .suggestion-item:hover {
        background: ${t.suggestionHover} !important;
      }
      .suggestion-item .sug-icon {
        color: ${t.accent} !important;
      }
      .suggestion-item em {
        color: ${t.accent} !important;
      }
      .suggestion-item .sug-category {
        color: ${t.textLight} !important;
        background: ${t.bg} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Search Input Box & Placeholder
         ═══════════════════════════════════════════════════════════ */
      .search-input-box {
        background: ${t.searchBg} !important;
        border: 1px solid ${t.searchBorder} !important;
      }
      .search-input-box:focus-within {
        background: ${t.cardBg} !important;
        border-color: ${t.accent} !important;
        box-shadow: 0 0 0 3px ${t.accentGlow} !important;
      }
      .search {
        color: ${t.inputText} !important;
      }
      .search::placeholder {
        color: ${t.placeholderColor} !important;
      }
      .search-placeholder-anim {
        color: ${t.placeholderColor} !important;
      }
      .search-placeholder-anim::after {
        color: ${t.accent} !important;
      }
      .search-clear-btn {
        color: ${t.textLight} !important;
      }
      .search-back-btn {
        color: ${t.accent} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Recently Viewed Section
         ═══════════════════════════════════════════════════════════ */
      .rv-section-block {
        background: ${t.rvBg} !important;
        border-color: ${t.border} !important;
      }
      .rv-section-block::before {
        color: ${t.textLight}20 !important;
      }
      .rv-title-text {
        background: linear-gradient(90deg, ${t.accent}, ${t.textMid}, ${t.accent}) !important;
        -webkit-background-clip: text !important;
        -webkit-text-fill-color: transparent !important;
        background-clip: text !important;
      }
      .rv-count-badge {
        background: ${t.headerGrad} !important;
        color: #fff !important;
      }
      .rv-clear-btn {
        background: ${t.textLight}15 !important;
        border-color: ${t.textLight}30 !important;
        color: ${t.textLight} !important;
      }
      .rv-clear-btn:hover {
        background: ${t.accent}30 !important;
        border-color: ${t.accent}60 !important;
        color: ${t.accent} !important;
      }
      .rv-card-new {
        background: ${t.rvCardBg} !important;
        border-color: ${t.textLight}20 !important;
      }
      .rv-card-new:hover {
        border-color: ${t.accent}60 !important;
        box-shadow: 0 12px 32px ${t.accentShadow} !important;
      }
      .rv-card-title {
        color: ${t.rvText} !important;
      }
      .rv-price {
        background: linear-gradient(90deg, ${t.accent}, ${t.textMid}) !important;
        -webkit-background-clip: text !important;
        -webkit-text-fill-color: transparent !important;
        background-clip: text !important;
      }
      .rv-old-price {
        color: ${t.textLight}60 !important;
        -webkit-text-fill-color: ${t.textLight}60 !important;
      }
      .rv-viewed-dot {
        background: ${t.accent} !important;
        box-shadow: 0 0 6px 2px ${t.accentGlow} !important;
      }
      @keyframes dotGlow {
        0%,100% { box-shadow: 0 0 6px 2px ${t.accentGlow}; }
        50%     { box-shadow: 0 0 12px 4px ${t.accent}; }
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: All Products Header
         ═══════════════════════════════════════════════════════════ */
      .products-section-header .section-title {
        color: ${t.text} !important;
      }
      .products-section-header .all-word {
        color: ${t.accent} !important;
      }
      .products-section-header .section-title::after {
        background: linear-gradient(90deg, ${t.accent}, ${t.textMid}, ${t.accent}) !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Not Found / Empty States
         ═══════════════════════════════════════════════════════════ */
      .not-found h3 {
        color: ${t.accent} !important;
      }
      .not-found p {
        color: ${t.textMid} !important;
      }
      .not-found .try-tag {
        background: ${t.accentLight} !important;
        color: ${t.accent} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Flash Sale Cards
         ═══════════════════════════════════════════════════════════ */
      .flash-sale-card {
        background: ${t.cardBg} !important;
        border-color: ${t.border} !important;
      }
      .flash-sale-card .card-title {
        color: ${t.text} !important;
      }
      .flash-sale-card .final-price {
        color: ${t.accent} !important;
      }
      .flash-sale-card .old-price {
        color: ${t.textLight} !important;
      }
      .flash-sale-card .stock-badge {
        background: ${t.headerGrad} !important;
        color: #fff !important;
      }
      .flash-sale-card .discount-badge {
        background: ${t.headerGrad} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Product Card Details
         ═══════════════════════════════════════════════════════════ */
      .item-card h3 {
        color: ${t.text} !important;
      }
      .item-card .old-price-inline {
        color: ${t.textLight} !important;
      }
      .item-card:hover {
        border-color: ${t.accent}60 !important;
        box-shadow: 0 8px 28px ${t.accentShadow} !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Live Badge in Flash Sale
         ═══════════════════════════════════════════════════════════ */
      .live-badge {
        background: ${t.headerGrad} !important;
        color: #fff !important;
        -webkit-text-fill-color: #fff !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: Fire Icon Glow
         ═══════════════════════════════════════════════════════════ */
      .fire-glow {
        background: radial-gradient(ellipse, ${t.accentShadow} 0%, transparent 70%) !important;
      }

      /* ═══════════════════════════════════════════════════════════
         FIXED: WhatsApp Button (keep green, just ensure visibility)
         ═══════════════════════════════════════════════════════════ */
      .wa-float-btn {
        background: linear-gradient(135deg, #25d366 0%, #128c5e 100%) !important;
      }
      .wa-tooltip {
        background: rgba(18,140,94,0.95) !important;
        color: white !important;
      }
      .wa-tooltip::after {
        border-left-color: rgba(18,140,94,0.95) !important;
      }

      /* ═══════════════════════════════════════════════════════════
         DELIGHT CHAT PAGE — Full dark-safe theming
         ═══════════════════════════════════════════════════════════ */

      /* Chat header uses same gradient as main header */
      .chat-header {
        background: ${t.headerGrad} !important;
        box-shadow: 0 2px 8px ${t.accentShadow} !important;
      }
      .chat-seller-name  { color: #fff !important; }
      .chat-seller-status { color: rgba(255,255,255,0.8) !important; }

      /* Chat background */
      .chat-messages {
        background-color: ${t.bg} !important;
      }
      .chat-welcome h3 { color: ${t.text} !important; }
      .chat-welcome p  { color: ${t.textMid} !important; }

      /* Product bar */
      .chat-product-bar {
        background: ${t.cardBg} !important;
        border-bottom: 1px solid ${t.border} !important;
      }
      .chat-product-title { color: ${t.text} !important; }
      .chat-product-price { color: ${t.accent} !important; }
      .chat-product-img   { border-color: ${t.border} !important; }
      .chat-view-product-btn {
        background: ${t.headerGrad} !important;
        color: #fff !important;
      }

      /* Buyer bubble */
      .chat-message.buyer {
        background: ${t.accentLight} !important;
        color: ${t.text} !important;
      }
      .chat-message.buyer::after {
        border-color: transparent transparent transparent ${t.accentLight} !important;
      }
      .chat-message.buyer .chat-message-time { color: ${t.accentDark} !important; opacity: 0.85; }

      /* Seller bubble */
      .chat-message.seller {
        background: ${t.cardBg} !important;
        color: ${t.text} !important;
      }
      .chat-message.seller::after {
        border-color: transparent ${t.cardBg} transparent transparent !important;
      }
      .chat-message.seller .chat-message-time { color: ${t.textLight} !important; }

      /* System message */
      .chat-message.system {
        background: rgba(128,128,128,0.12) !important;
        color: ${t.textMid} !important;
        border-color: ${t.border} !important;
      }

      /* Read tick */
      .chat-read-status { color: ${t.accent} !important; }

      /* Typing indicator */
      .chat-typing { background: ${t.bg} !important; color: ${t.textMid} !important; }
      .typing-dots span { background: ${t.accent} !important; }

      /* Input area */
      .chat-input-area {
        background: ${t.bg} !important;
        border-top: 1px solid ${t.border} !important;
      }
      .chat-input-wrapper {
        background: ${t.cardBg} !important;
        border: 1px solid ${t.border} !important;
      }
      .chat-input-wrapper input {
        background: transparent !important;
        color: ${t.text} !important;
      }
      .chat-input-wrapper input::placeholder { color: ${t.placeholderColor} !important; }
      .chat-attach-btn { color: ${t.accent} !important; }
      .chat-send-btn {
        background: ${t.headerGrad} !important;
        color: #fff !important;
      }
      .chat-send-btn:disabled {
        background: ${t.border} !important;
        opacity: 0.5;
      }

      /* Attach menu */
      .chat-attach-menu {
        background: ${t.cardBg} !important;
        border: 1px solid ${t.border} !important;
        box-shadow: 0 4px 24px rgba(0,0,0,0.25) !important;
      }
      .attach-option span:last-child { color: ${t.textMid} !important; }
      .attach-option:active { background: ${t.accentLight} !important; }

      /* Product card in chat bubble */
      .chat-product-card {
        background: ${t.cardBg} !important;
        border-color: ${t.border} !important;
      }
      .chat-product-card-info { background: ${t.cardBg} !important; }
      .chat-product-card-title { color: ${t.text} !important; }
      .chat-product-card-price { color: ${t.accent} !important; }

      /* Login modal */
      .chat-login-sheet {
        background: ${t.cardBg} !important;
        border-top: 1px solid ${t.border} !important;
      }
      .chat-login-sheet h3 { color: ${t.text} !important; }
      .chat-login-sheet p  { color: ${t.textMid} !important; }
      .chat-login-btn {
        background: ${t.headerGrad} !important;
        color: #fff !important;
      }
      .chat-login-cancel { color: ${t.textMid} !important; }

      /* Message images border */
      .chat-message-images img { border-color: ${t.border} !important; }

      /* Marketplace tabs (All Items | Shops) */
      .tab-bar { background: ${t.cardBg} !important; border-bottom-color: ${t.border} !important; }
      .tab-bar .tab { color: ${t.textLight} !important; }
      .tab-bar .tab.active { color: ${t.accent} !important; }
      .tab-bar .underline { background: ${t.accent} !important; }

      /* Scrollbar accent */
      .chat-messages::-webkit-scrollbar-thumb { background: ${t.accent} !important; }

      /* CSS vars for chat page (used in :after pseudo-elements) */
      :root {
        --chat-header-bg: ${t.headerGrad};
        --accent-orange-light: ${t.accentLight};
        --accent-orange-dark: ${t.accentDark};
      }
    `;

    // Browser address-bar colour bhi theme ke saath
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.appendChild(meta); }
    meta.setAttribute("content", t.accentDark);

    // Body ko visible karo
    revealBody();

    // Current theme yaad rakho + pages ko batao (inline-styled elements ke liye)
    currentTheme = t;
    try {
      document.dispatchEvent(new CustomEvent("delight-theme", { detail: { theme: t, id: idOf(t) } }));
    } catch (e) {}
  }

  let currentTheme = null;
  function idOf(t) {
    for (const k in THEMES) { if (THEMES[k] === t) return k; }
    return "default";
  }

  // ── Show body after theme applied ──
  function revealBody() {
    const hide = document.getElementById("__theme_hide__");
    if (hide) hide.remove();
    if (document.body) document.body.style.opacity = "1";
  }

  // ============================================================
  // APPLY — Instant cached + fresh from API
  // ============================================================
  let applyCalled = false;
  let applySeq = 0;

  async function apply(_ignoredPhone) {
    // Jo bhi phone pass ho (store / page ka), theme hamesha sirf THEME_SELLER_PHONE ki lagti hai.
    const sellerPhone = THEME_SELLER_PHONE;
    applyCalled = true;
    SELLER_PHONE = sellerPhone;
    const myCall = ++applySeq;

    // STEP 1: Cached theme turant lagao (zero flash)
    const cacheKey = "dlpkTheme_" + sellerPhone;
    let cached = null;
    try { cached = localStorage.getItem(cacheKey); } catch (e) {}
    const hasCache = !!(cached && THEMES[cached]);
    if (hasCache && currentTheme !== THEMES[cached]) injectCSS(THEMES[cached]);
    // Naye device par (cache nahi) default theme NAHI lagate — warna 1 sec ke liye
    // galat color dikh kar badalta hai. Body chhupi rehti hai (light grey + spinner)
    // jab tak seller ki asal theme API se na aa jaye.

    // STEP 2: API se fresh fetch
    let timer = null;
    try {
      const ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      if (ctrl) timer = setTimeout(() => ctrl.abort(), hasCache ? 8000 : 2500);
      const res = await fetch(`${API}/seller-theme/${encodeURIComponent(sellerPhone)}`, {
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined
      });
      if (!res.ok) throw new Error("theme http " + res.status);
      const data = await res.json();
      if (myCall !== applySeq) return;               // naya apply() chal chuka hai, purana result ignore
      const themeId = (data && data.success && data.theme && THEMES[data.theme]) ? data.theme : "default";

      // Sirf update karo agar change hua ho (ya pehli dafa)
      if (!hasCache || themeId !== cached || currentTheme !== THEMES[themeId]) injectCSS(THEMES[themeId]);
      try {
        localStorage.setItem(cacheKey, themeId);
        localStorage.setItem("dlpkTheme_last", themeId);
      } catch (e) {}
    } catch (e) {
      // Offline / slow: cache chal raha hai, warna last-known ya default
      if (!hasCache && myCall === applySeq) injectCSS(THEMES[readLast()] || THEMES["default"]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function readLast() {
    try { return localStorage.getItem("dlpkTheme_last"); } catch (e) { return null; }
  }

  function getTheme(id) { return THEMES[id] || THEMES["default"]; }

  // ── ZERO-FLASH: script <head> mein load hote hi last-known theme lagao ──
  // Agar is device par pehle kabhi theme nahi mili (naya device) to kuch inject nahi
  // karte; apply() API se asal theme la kar hi page dikhata hai.
  try {
    const last = readLast();
    if (last && THEMES[last]) injectCSS(THEMES[last]);
  } catch (e) {}

  // Safety: jin pages par apply() call nahi hota wahan body chhupi na reh jaye
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => { if (!applyCalled) injectCSS(THEMES[readLast()] || THEMES["default"]); }, 60);
  });
  // Aakhri safety: kisi bhi halat me 3.5 sec baad page zaroor dikhe
  setTimeout(revealBody, 3500);

  // ── Theme hamesha fresh rahe ──
  // Back/forward (bfcache) se page wapis aaye, ya tab dobara khule → theme dobara check
  let lastRefresh = Date.now();
  function refresh() {
    if (!SELLER_PHONE) return;
    lastRefresh = Date.now();
    apply(SELLER_PHONE);
  }
  window.addEventListener("pageshow", (e) => { if (e.persisted) refresh(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - lastRefresh > 60000) refresh();
  });
  // Dusre tab me theme badli to yahan bhi foran
  window.addEventListener("storage", (e) => {
    if (e.key === "dlpkTheme_last" && e.newValue && THEMES[e.newValue] && currentTheme !== THEMES[e.newValue]) {
      injectCSS(THEMES[e.newValue]);
    }
  });

  return { apply, getTheme, SELLER_PHONE: THEME_SELLER_PHONE, getCurrent: () => currentTheme || getTheme(readLast()), THEMES };

})();