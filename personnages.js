/* Œconomia — les personnages dessinés (accueil « À vous de trancher », duels, suggestions de lecture).
   Un dessin par débatteur de debates.js, au même format : 160 × 160, fond de couleur, buste, visage, regard, en aplats.
   Dessins originaux, inspirés de l’allure de chacun. OEC.dessin(id) rend le SVG, ou une chaîne vide s’il n’y a pas de dessin. */
(function () {
  "use strict";
  const yeux = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="3.6" fill="#111014"/><circle cx="${x2}" cy="${y}" r="3.6" fill="#111014"/>`;
  const trait = (d, w) => `<path d="${d}" fill="none" stroke="#111014" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fond = (c) => `<rect width="160" height="160" fill="${c}"/>`;
  const buste = (c) => `<path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="${c}"/>`;
  const chemise = () => `<path d="M62 114h36l-18 38z" fill="#fff"/>`;
  const cou = (c, y) => `<path d="M66 ${y || 98}h28v20q-14 12-28 0z" fill="${c}"/>`;
  const oreilles = (c) => `<circle cx="46" cy="77" r="8" fill="${c}"/><circle cx="114" cy="77" r="8" fill="${c}"/>`;
  const visage = (c) => `<path d="M47 62c0-24 14-34 33-34s33 10 33 34v18c0 20-15 34-33 34S47 100 47 80z" fill="${c}"/>`;
  const DESSINS = {
    keynes: `<rect width="160" height="160" fill="#CDB9DA"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#2B3350"/><path d="M62 114h36l-18 38z" fill="#fff"/><path d="M75 122h10l4 30-9 8-9-8z" fill="#A3322A"/>
      <path d="M66 98h28v20q-14 12-28 0z" fill="#DFA27C"/><circle cx="46" cy="76" r="8" fill="#EDB793"/><circle cx="114" cy="76" r="8" fill="#EDB793"/>
      <path d="M47 62c0-24 14-34 33-34s33 10 33 34v18c0 20-15 34-33 34S47 100 47 80z" fill="#F2C2A0"/>
      <path d="M45 68c-5-32 12-48 38-48 24 0 37 16 32 48-4-6-5-14-7-21-18 2-38-1-47-9-6 8-12 18-16 30z" fill="#33251E"/>
      ${trait("M59 64q7-4 13 0M88 64q7-4 13 0", 3.2)}${yeux(66, 94, 73)}${trait("M80 75v11h-5", 2.6)}
      <path d="M59 98c5-9 15-10 21-6 6-4 16-3 21 6-8 3-15 2-21-1-6 3-13 4-21 1z" fill="#33251E"/>`,
    hayek: `<rect width="160" height="160" fill="#A9D3D8"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#6B5846"/><path d="M62 114h36l-18 38z" fill="#fff"/><path d="M75 122h10l4 30-9 8-9-8z" fill="#1E5A43"/>
      <path d="M66 98h28v20q-14 12-28 0z" fill="#D99E7B"/><circle cx="45" cy="78" r="8" fill="#E8B08C"/><circle cx="115" cy="78" r="8" fill="#E8B08C"/>
      <path d="M46 62c0-26 14-38 34-38s34 12 34 38v20c0 20-16 35-34 35S46 102 46 82z" fill="#EFBD9A"/>
      <path d="M44 76c-6-24 0-42 16-50-6 12-8 26-11 34zM116 76c6-24 0-42-16-50 6 12 8 26 11 34z" fill="#E9E6E0"/><path d="M56 30c10-14 38-14 48 0-14-5-34-5-48 0z" fill="#E9E6E0"/>
      <g fill="#fff" fill-opacity=".55" stroke="#111014" stroke-width="3"><rect x="54" y="66" width="21" height="17" rx="7"/><rect x="85" y="66" width="21" height="17" rx="7"/><path d="M75 73h10"/></g>
      ${yeux(65, 95, 75)}${trait("M57 59l14-2M103 59l-14-2", 3)}${trait("M80 80v10h5", 2.6)}
      <path d="M67 98q13-7 26 0-13 3-26 0z" fill="#CFCBC3"/>${trait("M72 104q8 3 16 0", 2.6)}`,
    smith: `<rect width="160" height="160" fill="#FFD84D"/>
      <path d="M44 92c-10 18-8 34-2 44h76c6-10 8-26-2-44z" fill="#DEDAD2"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#1E5A43"/><path d="M64 112h32l4 22-20 22-20-22z" fill="#fff"/>${trait("M72 126q8 5 16 0M73 137q7 4 14 0", 2)}
      <path d="M66 96h28v20q-14 11-28 0z" fill="#DFA27C"/>
      <path d="M48 64c0-22 14-32 32-32s32 10 32 32v16c0 20-14 33-32 33S48 100 48 80z" fill="#F2C2A0"/>
      <path d="M42 72c-8-36 12-54 38-54s46 18 38 54c-5-8-7-16-10-24-16-7-40-7-56 0-3 8-5 16-10 24z" fill="#fff"/>
      <g fill="#fff" stroke="#CFCAC0" stroke-width="2.5"><rect x="32" y="66" width="19" height="13" rx="6.5"/><rect x="30" y="80" width="21" height="13" rx="6.5"/><rect x="109" y="66" width="19" height="13" rx="6.5"/><rect x="109" y="80" width="21" height="13" rx="6.5"/></g>
      ${trait("M59 63q7-4 12-1M89 62q6-3 12 1", 3)}${yeux(66, 94, 72)}<path d="M80 70c1 8 9 14 6 18-3 3-9 3-12 0" fill="#E5AB87"/>${trait("M81 72c1 7 8 12 5 16-3 2-8 2-11 0", 2.4)}${trait("M69 99q11 7 22 0", 3)}`,
    marx: `<rect width="160" height="160" fill="#E8907F"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#1D1B22"/>
      <path d="M80 12c-34 0-54 22-52 52 1 16 8 26 14 34h76c6-8 13-18 14-34 2-30-18-52-52-52z" fill="#D9D5CD"/>
      <path d="M50 62c0-20 13-28 30-28s30 8 30 28v20c0 18-14 30-30 30S50 100 50 82z" fill="#E6AE8B"/>
      <path d="M47 66c0-22 12-36 33-36s33 14 33 36c-4-12-12-20-20-22-8-3-18-3-26 0-8 2-16 10-20 22z" fill="#D9D5CD"/>
      <path d="M38 78c0 44 14 70 42 70s42-26 42-70c-6 10-14 14-22 13-8-6-32-6-40 0-8 1-16-3-22-13z" fill="#F4F1EB"/>
      <path d="M56 97c6-11 17-12 24-6 7-6 18-5 24 6-9 4-17 3-24-1-7 4-15 5-24 1z" fill="#4A433E"/>${trait("M74 105q6 3 12 0", 2.6)}
      ${trait("M57 62q8-5 15-1M88 61q7-4 15 1", 4)}${yeux(66, 94, 72)}${trait("M80 74v11h-5", 2.6)}`,
    ostrom: `<rect width="160" height="160" fill="#A8D8BD"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#B0436F"/><path d="M58 117q22 26 44 0l-6-5H64z" fill="#F0B896"/>
      <path d="M80 14c-32 0-46 22-44 50 1 18 4 30 10 38h68c6-8 9-20 10-38 2-28-12-50-44-50z" fill="#C9C4BB"/>
      <path d="M66 98h28v20q-14 11-28 0z" fill="#E2A783"/>
      <path d="M49 64c0-22 13-30 31-30s31 8 31 30v16c0 19-14 32-31 32S49 99 49 80z" fill="#F5C8A8"/>
      <path d="M45 70c-2-28 12-46 36-46 22 0 36 16 34 46-6-8-8-14-10-20-10 0-22-4-30-12-6 14-18 20-30 32z" fill="#DAD6CE"/>
      <g fill="#fff" fill-opacity=".55" stroke="#111014" stroke-width="3"><circle cx="65" cy="74" r="11"/><circle cx="95" cy="74" r="11"/><path d="M76 72q4-3 8 0"/></g>
      ${yeux(65, 95, 74)}${trait("M80 80v7h-4", 2.6)}${trait("M65 95q15 14 30 0z", 3)}<path d="M67 96q13 11 26 0z" fill="#fff"/>`,
    hardin: `<rect width="160" height="160" fill="#E6C48E"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#46617E"/><path d="M60 114l20 18 20-18 8 8-20 24-8-10-8 10-20-24z" fill="#fff"/>
      <path d="M66 98h28v22l-14 12-14-12z" fill="#D99E7B"/><circle cx="45" cy="78" r="8" fill="#E8B08C"/><circle cx="115" cy="78" r="8" fill="#E8B08C"/>
      <path d="M46 58c0-24 14-36 34-36s34 12 34 36v24c0 20-16 34-34 34S46 102 46 82z" fill="#EFBD9A"/>
      <path d="M43 74c-4-14-2-28 8-34 0 12-2 24-4 34zM117 74c4-14 2-28-8-34 0 12 2 24 4 34z" fill="#8D7B6B"/>${trait("M68 36q12-4 24 0", 2)}
      ${trait("M56 62q8-5 15-2M89 60q7-3 15 2", 4)}${yeux(66, 94, 73)}${trait("M80 74v13h6", 2.6)}${trait("M69 99q11 4 22 0", 3)}`,
    ricardo: `${fond("#B9CDE8")}${buste("#262833")}<path d="M50 124l14-20h32l14 20-30 26z" fill="#33364A"/><path d="M62 106q18 12 36 0l3 16-12 8 4 16-13 10-13-10 4-16-12-8z" fill="#fff"/>${trait("M70 124q10 6 20 0", 2)}
      ${cou("#D99E7B", 96)}${oreilles("#E8B08C")}${visage("#F2C2A0")}
      <path d="M43 76c-7-32 6-52 37-52 32 0 45 20 37 52-4-6-6-14-7-22-6-4-10-9-12-14-8 6-24 8-38 5-5 3-8 6-10 9-1 8-3 16-7 22z" fill="#4B3A31"/><path d="M44 74l8-2v18q-6-4-8-16zM116 74l-8-2v18q6-4 8-16z" fill="#4B3A31"/>
      ${trait("M58 63q7-4 14-1M88 62q7-3 14 1", 3)}${yeux(66, 94, 73)}${trait("M80 74v12h-5", 2.6)}${trait("M70 99q9 5 19 0", 3)}`,
    malthus: `${fond("#F3BFA6")}${buste("#4A2C3C")}<path d="M46 126l18-20h32l18 20-34 28z" fill="#6A4256"/><path d="M61 106q19 12 38 0l2 16-11 7 5 18-15 11-15-11 5-18-11-7z" fill="#fff"/>${trait("M70 124q10 6 20 0", 2)}
      ${cou("#D99E7B", 96)}${visage("#F5C8A8")}
      <g fill="#C08A55"><circle cx="50" cy="46" r="13"/><circle cx="63" cy="34" r="13"/><circle cx="80" cy="29" r="14"/><circle cx="97" cy="34" r="13"/><circle cx="110" cy="46" r="13"/><circle cx="44" cy="62" r="10"/><circle cx="116" cy="62" r="10"/><circle cx="44" cy="77" r="8.5"/><circle cx="116" cy="77" r="8.5"/><circle cx="47" cy="90" r="7"/><circle cx="113" cy="90" r="7"/><path d="M50 40h60v8q-30-8-60 0z"/></g>
      ${trait("M57 64q7-5 15-2M88 62q8-3 15 2", 3)}${yeux(66, 94, 73)}${trait("M80 74c2 8 6 12 3 15-2 2-6 2-8 0", 2.6)}${trait("M69 100q11 3 22-1", 3)}`,
    friedman: `${fond("#F4A98F")}${buste("#2A2F3F")}${chemise()}<path d="M73 121h14l5 31-12 9-12-9z" fill="#5B2333"/>
      ${cou("#D99E7B")}${oreilles("#E8B08C")}<path d="M46 60c0-26 14-39 34-39s34 13 34 39v22c0 20-16 34-34 34S46 102 46 82z" fill="#F0BE9B"/>
      <path d="M43 78c-6-14-4-30 7-38 0 14-1 26-3 38zM117 78c6-14 4-30-7-38 0 14 1 26 3 38z" fill="#E9E6E0"/>${trait("M66 37q14-5 28 0", 2)}
      <g fill="#fff" fill-opacity=".5" stroke="#3B2A22" stroke-width="4.5" stroke-linejoin="round"><path d="M51 65h26l-2 15q-2 7-11 7t-11-8zM83 65h26l-2 14q-2 8-11 8t-11-7z"/><path d="M76 67h8"/></g>
      ${yeux(65, 95, 74)}${trait("M56 58q9-4 17-1M87 57q8-3 17 1", 3)}${trait("M80 80v9h5", 2.6)}${trait("M64 98q16 13 32 0z", 3)}<path d="M66 99q14 10 28 0z" fill="#fff"/>`,
    samuelson: `${fond("#BFDFB2")}${buste("#26313B")}<path d="M62 114h36l-18 46z" fill="#fff"/><path d="M80 128l-19-9v19zM80 128l19-9v19z" fill="#111014"/><rect x="75" y="123" width="10" height="10" rx="3" fill="#111014"/>
      ${cou("#D99E7B")}${oreilles("#E8B08C")}${visage("#F2C2A0")}
      <g fill="#CFCBC3"><circle cx="54" cy="42" r="11"/><circle cx="66" cy="33" r="11"/><circle cx="80" cy="30" r="12"/><circle cx="94" cy="33" r="11"/><circle cx="106" cy="42" r="11"/><circle cx="48" cy="55" r="8"/><circle cx="112" cy="55" r="8"/><path d="M50 36h60v10q-30-6-60 0z"/></g>
      <g fill="#fff" fill-opacity=".5" stroke="#6B6F76" stroke-width="2.8"><rect x="53" y="65" width="23" height="17" rx="7"/><rect x="84" y="65" width="23" height="17" rx="7"/><path d="M76 71h8"/></g>
      ${yeux(65, 95, 74)}${trait("M56 59l15-1M89 58l15 1", 3)}${trait("M80 79v9h-5", 2.6)}${trait("M66 97q14 11 28 0", 3)}${trait("M61 92l-3 6M99 92l3 6", 2)}`,
    summers: `${fond("#AFC6E9")}<path d="M8 160c2-32 28-44 72-44s70 12 72 44z" fill="#23283A"/>${chemise()}<path d="M74 121h12l5 31-11 9-11-9z" fill="#2F6DA8"/>
      ${cou("#DFA27C")}${oreilles("#EDB793")}<path d="M44 60c0-24 15-35 36-35s36 11 36 35v22c0 22-16 35-36 35S44 104 44 82z" fill="#F2C2A0"/>
      <path d="M42 70c-6-32 10-51 40-51 28 0 42 18 36 51-4-6-6-13-7-20-14-1-34-4-48-14-5 7-11 11-13 16-1 7-4 13-8 18z" fill="#2B211D"/>
      ${trait("M55 63q8-5 16-1M89 62q8-4 16 1", 4)}${yeux(65, 95, 73)}${trait("M80 74v13h6", 2.6)}${trait("M67 98q12 6 26-1", 3)}`,
    krugman: `${fond("#F6CF86")}${buste("#6A4B3A")}<path d="M60 113l20 22 20-22 7 9-21 24-6-9-6 9-21-24z" fill="#DCE7F2"/>
      ${cou("#D99E7B")}${oreilles("#E8B08C")}${visage("#F2C2A0")}
      <path d="M46 78c0 28 12 42 34 42s34-14 34-42c-5 8-9 11-14 11-9-5-31-5-40 0-5 0-9-3-14-11z" fill="#B9B4AB"/>
      <path d="M43 72c-6-34 8-52 37-52s43 18 37 52c-4-6-6-12-8-19-9-6-18-8-29-8s-20 2-29 8c-2 7-4 13-8 19z" fill="#9C968D"/>${trait("M60 30l3 7M78 25v8M96 29l-3 7", 2).replace(/#111014/, "#7F7970")}
      ${trait("M57 63q8-4 15-1M88 62q7-3 15 1", 3.4)}${yeux(66, 94, 73)}${trait("M80 74v11h-5", 2.6)}<path d="M62 95c5-6 13-7 18-3 5-4 13-3 18 3-6 3-12 2-18 0-6 2-12 3-18 0z" fill="#8A847B"/>${trait("M71 102q9 5 18 0", 2.8)}`,
    acemoglu: `${fond("#BCE0DA")}${buste("#2B2D38")}${chemise()}<path d="M74 121h12l5 31-11 9-11-9z" fill="#8E9BC4"/><g fill="#2B2D38"><circle cx="77" cy="133" r="1.7"/><circle cx="83" cy="139" r="1.7"/><circle cx="77" cy="146" r="1.7"/><circle cx="84" cy="151" r="1.7"/></g>
      ${cou("#C98F6A")}${oreilles("#D9A07B")}${visage("#E6B08B")}
      <g fill="#211A18"><circle cx="50" cy="46" r="12"/><circle cx="60" cy="33" r="13"/><circle cx="76" cy="27" r="14"/><circle cx="93" cy="29" r="13"/><circle cx="106" cy="39" r="13"/><circle cx="112" cy="53" r="9"/><circle cx="46" cy="60" r="7"/><circle cx="114" cy="66" r="6"/><path d="M48 38h62v12q-30-8-62 0z"/></g>
      <g fill="#fff" fill-opacity=".4" stroke="#4C5058" stroke-width="2.2"><rect x="54" y="67" width="22" height="14" rx="5"/><rect x="84" y="67" width="22" height="14" rx="5"/><path d="M76 72h8"/></g>
      ${yeux(65, 95, 74)}${trait("M56 60q8-4 15-1M89 59q7-3 15 1", 4)}${trait("M80 78v9h5", 2.6)}
      <path d="M64 95q16-9 32 0l-2 15q-14 13-28 0z" fill="#3A2E2A"/><path d="M71 99q9-3 18 0-9 6-18 0z" fill="#D98F7C"/>`,
    schumpeter: `${fond("#E6B9CB")}${buste("#22222B")}<path d="M61 108q19 10 38 0l3 14-22 20-22-20z" fill="#fff"/><path d="M74 124h12l5 28-11 9-11-9z" fill="#4C5A78"/>${trait("M72 137l15-5M71 146l18-6M72 154l17-5", 2.4).replace(/#111014/, "#fff")}
      ${cou("#DDA581", 94)}${oreilles("#EBB896")}<path d="M47 56c0-25 14-37 33-37s33 12 33 37v22c0 22-15 37-33 37S47 100 47 78z" fill="#F6CDAF"/>
      <path d="M44 74c-6-16-3-32 9-40-3 12-4 26-6 40zM116 74c6-16 3-32-9-40 3 12 4 26 6 40z" fill="#2A2220"/>
      ${trait("M55 62q8-7 18 0M87 62q10-7 18 0", 4.4)}${yeux(65, 95, 73)}${trait("M58 80q7 3 13 0M89 80q6 3 13 0", 1.8)}${trait("M80 72v15h-6", 2.6)}${trait("M70 100q10 3 20-2", 3)}`,
    mazzucato: `${fond("#FFC79E")}<path d="M80 16c-34 0-48 20-47 46 0 14-7 20-9 28 6 2 10 0 13-3-2 10-1 18 5 24h76c6-6 7-14 5-24 3 3 7 5 13 3-2-8-9-14-9-28 1-26-13-46-47-46z" fill="#7A4326"/>
      ${buste("#1F2A44")}<path d="M56 119q24 26 48 0l-8-7H64z" fill="#F0B896"/>${cou("#E2A783")}
      <path d="M49 62c0-22 13-30 31-30s31 8 31 30v18c0 19-14 33-31 33S49 99 49 80z" fill="#F7CBAC"/>
      <path d="M44 74c-4-30 8-50 38-50 24 0 38 16 34 50-7-8-9-18-12-26-14 4-32 0-42-9-3 13-9 24-18 35z" fill="#94552F"/>
      <g fill="#C0392F"><circle cx="58" cy="123" r="4.4"/><circle cx="65" cy="130" r="4.6"/><circle cx="74" cy="134" r="4.8"/><circle cx="84" cy="134" r="4.8"/><circle cx="94" cy="131" r="4.6"/><circle cx="102" cy="123" r="4.4"/></g>
      ${trait("M58 63q8-5 14-1M88 62q6-4 14 1", 2.8)}${yeux(66, 94, 73)}${trait("M80 75v11h4", 2.6)}${trait("M66 95q14 13 28 0z", 3)}<path d="M68 96q12 10 24 0z" fill="#fff"/>`,
    polanyi: `${fond("#C8C2E8")}${buste("#3A3340")}<path d="M61 110q19 9 38 0l2 12-21 20-21-20z" fill="#fff"/><path d="M74 123h12l4 29-10 9-10-9z" fill="#7B2D3B"/>
      ${cou("#D99E7B", 96)}${oreilles("#E8B08C")}<path d="M47 58c0-25 14-36 33-36s33 11 33 36v22c0 21-15 35-33 35S47 101 47 80z" fill="#F2C2A0"/>
      <path d="M43 76c-7-22-2-42 18-51 12-6 28-6 38 0 20 9 25 29 18 51-4-10-6-20-9-28-6-7-10-13-12-20-10-3-22-3-32 0-2 7-6 13-12 20-3 8-5 18-9 28z" fill="#3B2C25"/>
      <g fill="#fff" fill-opacity=".5" stroke="#8A6414" stroke-width="2.8"><circle cx="66" cy="74" r="10"/><circle cx="94" cy="74" r="10"/><path d="M76 72q4-3 8 0"/></g>
      ${yeux(66, 94, 74)}${trait("M57 59q8-4 15 0M88 59q7-4 15 0", 3)}${trait("M80 80v9h-5", 2.6)}${trait("M71 101q9 2 18 0", 3)}`,
    kelton: `${fond("#B7DDF0")}<path d="M80 14c-34 0-48 22-47 50 1 26-5 44-9 62 10 6 24 4 32-4h48c8 8 22 10 32 4-4-18-10-36-9-62 1-28-13-50-47-50z" fill="#D9A648"/>
      ${buste("#17615C")}<path d="M58 116l22 34 22-34-6-5H64z" fill="#fff"/><path d="M66 112h28l-14 20z" fill="#F0B896"/>${cou("#E2A783")}
      <path d="M50 62c0-22 13-31 30-31s30 9 30 31v18c0 19-14 33-30 33S50 99 50 80z" fill="#F8D0B2"/>
      <path d="M42 100c-6-44 2-78 40-78 34 0 42 34 36 78-6-14-8-32-12-48-10-3-18-8-24-16-6 12-18 20-30 26-1 14-4 26-10 38z" fill="#EBC062"/>
      ${trait("M59 64q7-4 13-1M88 63q6-3 13 1", 2.8)}${yeux(66, 94, 73)}${trait("M80 75v10h-4", 2.6)}${trait("M68 97q12 8 24 0", 3)}`,
    robinson: `${fond("#CBDDA2")}<circle cx="80" cy="25" r="14" fill="#E3E0D9"/>${buste("#F4F1EA")}<g fill="#3E6B4F"><path d="M26 146q8-14 16-2-8 10-16 2zM44 134q10-8 14 4-10 6-14-4zM118 146q8-12 16-2-8 10-16 2zM102 136q8-12 14-2-6 10-14 2zM56 152q8-10 14 0-6 8-14 0zM92 153q8-10 14 0-6 8-14 0z"/></g>
      <path d="M56 116l24 28 24-28-8-6H64z" fill="#EDB793"/><path d="M50 120l14-12 16 34-8 6zM110 120l-14-12-16 34 8 6z" fill="#fff"/>${cou("#DFA27C")}${oreilles("#EDB793")}
      ${visage("#F5C8A8")}<path d="M44 72c-6-32 8-48 36-48s42 16 36 48c-3-12-9-20-18-25-12-6-24-6-36 0-9 5-15 13-18 25z" fill="#F6F4EF"/>${trait("M62 34q-8 6-11 16M80 29v10M98 34q8 6 11 16", 1.8).replace(/#111014/, "#CFCAC0")}
      ${trait("M57 62q8-4 15 1M88 63q7-5 15-1", 3)}${yeux(66, 94, 73)}${trait("M57 81q8 4 14 0M89 81q6 4 14 0", 1.8)}${trait("M80 74v12h5", 2.6)}${trait("M70 99q10 3 20 0", 3)}`,
    lange: `${fond("#EFA79C")}${buste("#5A5F56")}${chemise()}<path d="M74 121h12l5 31-11 9-11-9z" fill="#C0392F"/>
      ${cou("#D99E7B")}${oreilles("#E8B08C")}<path d="M45 60c0-25 15-36 35-36s35 11 35 36v22c0 21-16 34-35 34S45 103 45 82z" fill="#F2C2A0"/>
      <path d="M43 72c-7-32 8-52 37-52s44 20 37 52c-4-8-6-16-8-22-8-9-18-12-29-12s-21 3-29 12c-2 6-4 14-8 22z" fill="#2E2622"/>${trait("M58 34q8-7 20-8M70 36q8-6 20-7", 1.8).replace(/#111014/, "#6B5B52")}
      <g fill="#fff" fill-opacity=".5" stroke="#111014" stroke-width="3.4"><circle cx="65" cy="74" r="11.5"/><circle cx="95" cy="74" r="11.5"/><path d="M76 72q4-3 8 0"/></g>
      ${yeux(65, 95, 74)}${trait("M56 58q8-3 15 0M89 58q7-3 15 0", 3)}${trait("M80 80v9h5", 2.6)}${trait("M68 100q12 6 24 0", 3)}`
  };
  OEC.dessin = (id, classe) => DESSINS[id] ? `<svg${classe ? ` class="${classe}"` : ""} viewBox="0 8 160 152" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${DESSINS[id]}</svg>` : "";
  /* Couleur de fond du dessin, pour prolonger la scène autour du personnage */
  OEC.fondDessin = (id) => ((DESSINS[id] || "").match(/fill="(#[0-9A-F]{6})"/i) || [])[1] || "transparent";
  /* Les deux adversaires d’une controverse, côte à côte */
  OEC.sceneDuel = (a, b) => DESSINS[a] && DESSINS[b] ? `<span class="scene-duel" aria-hidden="true">${[a, b].map((x) => `<span style="background:${OEC.fondDessin(x)}">${OEC.dessin(x)}</span>`).join("")}</span>` : "";
  /* Tête en médaillon : même dessin, resserré sur le visage */
  OEC.tete = (id) => DESSINS[id] ? `<svg class="perso-tete" viewBox="20 8 120 120" aria-hidden="true" focusable="false">${DESSINS[id]}</svg>` : "";
})();
