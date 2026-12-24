/** @jsxRuntime classic */
/** @jsx jsxIco */
/** @jsxFrag React.Fragment */
import React, { useState, useEffect, useRef, useMemo } from "react";
/* ─── Icônes au trait (remplacent les emojis de l'interface) ─────
   Tous les textes affichés passent par h() : un emoji connu y est
   remplacé par une icône fine, de la couleur du texte. */
const ICO = {
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  cube:'<path d="M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5z"/><path d="M12 12l8.5-4.75M12 12v9.5M12 12L3.5 7.25"/>',
  tap:'<path d="M9 9l11 4.5-4.6 1.9L13.5 20z"/><path d="M5 5l2 2M3.5 10H6M10 3.5V6"/>',
  hourglass:'<path d="M6 2.5h12M6 21.5h12M7 2.5v4l5 5.5-5 5.5v4M17 2.5v4L12 12l5 5.5v4"/>',
  sparkles:'<path d="M11 3l1.9 4.9 4.9 1.9-4.9 1.9L11 16.6l-1.9-4.9-4.9-1.9 4.9-1.9z"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  flag:'<path d="M5 21.5V3M5 3.5h12.5l-2.5 4 2.5 4H5"/>',
  swords:'<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 6.5L13 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"/>',
  eyeoff:'<path d="M3 3l18 18M10.6 6.1A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3 3.6M6.6 6.6C3.9 8.3 2.5 12 2.5 12s3.5 6 9.5 6c1.8 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bolt:'<path d="M13 2.5L4.5 14H11l-1 7.5L19.5 10H13z"/>',
  star:'<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>',
  chart:'<path d="M5 20V11M11 20V5M17 20v-6M3 20.5h18"/>',
  hash:'<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
  shuffle:'<path d="M16 3.5h4.5V8M4 20L20.5 3.5M20.5 16v4.5H16M15 15l5.5 5.5M4 4l5 5"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3.5 10h17"/>',
  bulb:'<path d="M9 18.5h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-3.8 11.8V16.5h7.6v-2.2A6.5 6.5 0 0 0 12 2.5z"/>',
  dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.3" cy="8.3" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="15.7" cy="15.7" r="1.2" fill="currentColor"/>',
  alarm:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M5 3L2 6M22 6l-3-3"/>',
  medal:'<path d="M7.5 2.5l3 6M16.5 2.5l-3 6"/><circle cx="12" cy="15" r="6"/><path d="M12 12.5v5"/>',
  gamepad:'<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 2L9 15h6l1.6 2a3 3 0 0 0 5.4-2l-.7-6.4A4 4 0 0 0 17.3 5z"/>',
  cap:'<path d="M22 9.5L12 4.5 2 9.5l10 5 10-5zM6 11.5v5c3 2.2 9 2.2 12 0v-5M22 9.5v6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.6-4.6"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="11" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  stopwatch:'<circle cx="12" cy="14" r="7.5"/><path d="M12 10.5V14l2 1.5M9.5 2.5h5M12 2.5v4M18.5 7.5l1.5-1.5"/>',
  phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18h2"/>',
  play:'<path d="M7.5 4.5v15l12-7.5z"/>',
  trend:'<path d="M3 17l6-6 4 4 8-8M14.5 7H21v6.5"/>',
  cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.5L22 7H6"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19"/>',
  type:'<path d="M4.5 7V4.5h15V7M9 19.5h6M12 4.5v15"/>',
  flame:'<path d="M12 21.5c3.9 0 7-2.9 7-6.8 0-3.7-2.6-5.6-3.8-8.7-1 1.9-2.1 2.7-3.7 2.9.2-2.3-.6-4.6-2.5-6.4.1 4.2-4 6.2-4 11.6 0 4 3.1 7.4 7 7.4z"/>',
  moon:'<path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.6 6.6 0 0 0 10 10z"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20.5v-.5a6.5 6.5 0 0 1 13 0v.5M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20.5V20a6.5 6.5 0 0 0-4-6"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 2-2.8 2.6-2.8 4M12 17.5h.01"/>',
  rotate:'<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1L20.5 8.5M20.5 3.5v5h-5"/>',
  repeat:'<path d="M17 2.5l3.5 3.5L17 9.5M3.5 11v-1A4 4 0 0 1 7.5 6h13M7 21.5L3.5 18 7 14.5M20.5 13v1a4 4 0 0 1-4 4h-13"/>',
  home:'<path d="M3 10.5L12 3l9 7.5M5.5 9v12h13V9M10 21v-6h4v6"/>',
  check:'<circle cx="12" cy="12" r="9.5"/><path d="M8 12.3l2.8 2.8L16.2 9"/>',
  alert:'<path d="M12 3.5L2.5 20.5h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
  book:'<path d="M2.5 4.5h6.5a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2.5zM21.5 4.5H15a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7.5z"/>',
  trash:'<path d="M3.5 6h17M8.5 6V3.5h7V6M6 6l1 15h10l1-15"/>',
  hand:'<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 11V8.5a1.5 1.5 0 0 1 3 0V14a7.5 7.5 0 0 1-7.5 7.5c-2.3 0-3.9-1-5.1-2.8L3.6 14a1.5 1.5 0 0 1 2.5-1.7L7 13.5"/>',
  film:'<circle cx="12" cy="12" r="9.5"/><path d="M10 8.3v7.4l6-3.7z"/>',
  clipboard:'<rect x="5" y="4.5" width="14" height="17" rx="2.5"/><path d="M9 2.5h6v4H9z"/>',
  share:'<path d="M12 3v12.5M7.5 7.5L12 3l4.5 4.5M4.5 13.5v7h15v-7"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  square:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><rect x="8.5" y="8.5" width="7" height="7" rx="1"/>',
  crown:'<path d="M3.5 18.5h17M3.5 7l4.5 5L12 5l4 7 4.5-5-2 11.5h-13z"/>',
  megaphone:'<path d="M3.5 10.5v3.5l11 5V5.5zM14.5 8.5a3.5 3.5 0 0 1 0 7M6.5 14.8V19a2 2 0 0 0 4 0v-2.8"/>',
  gift:'<rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5 12.5v8.5h14v-8.5M12 8v13M12 8S10.3 3 7.6 4.3C5.6 5.3 8 8 12 8zM12 8s1.7-5 4.4-3.7C18.4 5.3 16 8 12 8z"/>',
  compass:'<circle cx="12" cy="12" r="9.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  feather:'<path d="M20 4C12 4 6 10 6 18v2.5M6 20.5l8-8M10.5 15.5H16c2-2 4-6 4-11.5"/>',
  speed1:'<path d="M3.5 18a8.5 8.5 0 1 1 17 0"/><path d="M12 18L7.5 13.5"/>',
  speed2:'<path d="M3.5 18a8.5 8.5 0 1 1 17 0"/><path d="M12 18l-2-6.3"/>',
  speed3:'<path d="M3.5 18a8.5 8.5 0 1 1 17 0"/><path d="M12 18l3-6"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5h.01"/>',
};
const EMO = { "👨‍👩‍👧":"users","🏆":"trophy","🧩":"cube","👆":"tap","⏳":"hourglass","⌛":"hourglass","🎉":"sparkles","✨":"sparkles","🎯":"target","🏁":"flag",
  "⚔️":"swords","⚔":"swords","🙈":"eyeoff","⚡":"bolt","⭐":"star","😈":"flame","📊":"chart","🔢":"hash","🔀":"shuffle","🗓️":"calendar","🗓":"calendar","💡":"bulb","🎲":"dice",
  "⏰":"alarm","🎖️":"medal","🎖":"medal","🥇":"medal","🥈":"medal","🥉":"medal","🎮":"gamepad","🎓":"cap","🔍":"search","🔎":"search","🔒":"lock","⏱️":"stopwatch","⏱":"stopwatch",
  "📲":"phone","📱":"phone","🚀":"play","📈":"trend","💪":"trend","🛒":"cart","🌍":"globe","🌐":"globe","🔤":"type","🔥":"flame","🧠":"bulb","🌙":"moon","🔗":"link","🕐":"clock",
  "🤝":"users","❓":"help","🎨":"cube","🌀":"rotate","🧊":"cube","👾":"cube","🐌":"speed1","🚶":"speed2","🏃":"speed3","🔁":"repeat","🔃":"repeat","🏠":"home","✅":"check",
  "⚠️":"alert","⚠":"alert","📖":"book","🗑️":"trash","🗑":"trash","✋":"hand","🎬":"film","📋":"clipboard","📤":"share","📣":"megaphone","👉":"arrow","➕":"plus","🔲":"square","👑":"crown",
  "🎁":"gift","🧭":"compass","🎂":"calendar","🕊️":"feather","🕊":"feather","🏗️":"cube","🏗":"cube" };
const EMO_RE = new RegExp("("+Object.keys(EMO).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\uFE0F?","gu");
function Ic({ n, size="1.05em", style }){
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" style={{display:"inline-block",verticalAlign:"-0.17em",flexShrink:0,...style}} dangerouslySetInnerHTML={{__html:ICO[n]||""}}/>;
}
function icoText(str){
  EMO_RE.lastIndex = 0;
  if(!EMO_RE.test(str)) return str;
  EMO_RE.lastIndex = 0;
  const out=[]; let last=0, m, k=0;
  while((m=EMO_RE.exec(str))){
    if(m.index>last) out.push(str.slice(last,m.index));
    out.push(React.createElement(Ic,{key:"ic"+(k++),n:EMO[m[1]]}));
    last = m.index+m[0].length;
  }
  if(last<str.length) out.push(str.slice(last));
  return out;
}
const NO_ICO = { option:1, textarea:1, title:1, style:1, script:1, text:1, tspan:1 };
function icoChild(c){
  if(typeof c==="string") return icoText(c);
  if(Array.isArray(c)) return c.map(x=>{ if(typeof x!=="string") return x; const r=icoText(x); return Array.isArray(r)?React.createElement(React.Fragment,null,...r):r; });
  return c;
}
/* fabrique JSX : comme React.createElement, avec les emojis remplacés */
function jsxIco(type, props, ...children){
  if(typeof type==="string" && !NO_ICO[type] && children.length){
    const nc=[];
    for(const c of children){ const r=icoChild(c); if(Array.isArray(r) && typeof c==="string") nc.push(...r); else nc.push(r); }
    return React.createElement(type, props, ...nc);
  }
  return React.createElement(type, props, ...children);
}


/* ─── Imports des assets (images) ─────────────────────────────── */
import RURU_LOGO from "./assets/ruru_logo.webp";
import LOGO from "./assets/logo.webp";
import CLASSIC_LOGO from "./assets/classic_logo.webp";
import MONSTRO_BTN from "./assets/monstro_btn.webp";
import SUDO_BTN from "./assets/sudo_btn.webp";
import CLASSIC_BTN from "./assets/classic_btn.webp";
import SAVANTS_BTN from "./assets/savants_btn.webp";
import CHRONO_BTN from "./assets/chrono_btn.webp";
import CIVI_BTN from "./assets/civi_btn.webp";
import TUTO_BTN from "./assets/tuto_btn.webp";
import MONSTRO_PHOTO from "./assets/monstro_photo.webp";
import SUDO_PHOTO from "./assets/sudo_photo.webp";
import SAVANTS_PHOTO from "./assets/savants_photo.webp";
import CIVI_PHOTO from "./assets/civi_photo.webp";
import EINSTEIN_TILES_0 from "./assets/einstein_tiles_0.jpg";
import EINSTEIN_TILES_1 from "./assets/einstein_tiles_1.jpg";
import EINSTEIN_TILES_2 from "./assets/einstein_tiles_2.jpg";
import EINSTEIN_TILES_3 from "./assets/einstein_tiles_3.jpg";
import EINSTEIN_TILES_4 from "./assets/einstein_tiles_4.jpg";
import EINSTEIN_TILES_5 from "./assets/einstein_tiles_5.jpg";
import EINSTEIN_TILES_6 from "./assets/einstein_tiles_6.jpg";
import EINSTEIN_TILES_7 from "./assets/einstein_tiles_7.jpg";
import EINSTEIN_TILES_8 from "./assets/einstein_tiles_8.jpg";
import CURIE_TILES_0 from "./assets/curie_tiles_0.jpg";
import CURIE_TILES_1 from "./assets/curie_tiles_1.jpg";
import CURIE_TILES_2 from "./assets/curie_tiles_2.jpg";
import CURIE_TILES_3 from "./assets/curie_tiles_3.jpg";
import CURIE_TILES_4 from "./assets/curie_tiles_4.jpg";
import CURIE_TILES_5 from "./assets/curie_tiles_5.jpg";
import CURIE_TILES_6 from "./assets/curie_tiles_6.jpg";
import CURIE_TILES_7 from "./assets/curie_tiles_7.jpg";
import CURIE_TILES_8 from "./assets/curie_tiles_8.jpg";
import TESLA_TILES_0 from "./assets/tesla_tiles_0.jpg";
import TESLA_TILES_1 from "./assets/tesla_tiles_1.jpg";
import TESLA_TILES_2 from "./assets/tesla_tiles_2.jpg";
import TESLA_TILES_3 from "./assets/tesla_tiles_3.jpg";
import TESLA_TILES_4 from "./assets/tesla_tiles_4.jpg";
import TESLA_TILES_5 from "./assets/tesla_tiles_5.jpg";
import TESLA_TILES_6 from "./assets/tesla_tiles_6.jpg";
import TESLA_TILES_7 from "./assets/tesla_tiles_7.jpg";
import TESLA_TILES_8 from "./assets/tesla_tiles_8.jpg";
import NEWTON_TILES_0 from "./assets/newton_tiles_0.jpg";
import NEWTON_TILES_1 from "./assets/newton_tiles_1.jpg";
import NEWTON_TILES_2 from "./assets/newton_tiles_2.jpg";
import NEWTON_TILES_3 from "./assets/newton_tiles_3.jpg";
import NEWTON_TILES_4 from "./assets/newton_tiles_4.jpg";
import NEWTON_TILES_5 from "./assets/newton_tiles_5.jpg";
import NEWTON_TILES_6 from "./assets/newton_tiles_6.jpg";
import NEWTON_TILES_7 from "./assets/newton_tiles_7.jpg";
import NEWTON_TILES_8 from "./assets/newton_tiles_8.jpg";
import DARWIN_TILES_0 from "./assets/darwin_tiles_0.jpg";
import DARWIN_TILES_1 from "./assets/darwin_tiles_1.jpg";
import DARWIN_TILES_2 from "./assets/darwin_tiles_2.jpg";
import DARWIN_TILES_3 from "./assets/darwin_tiles_3.jpg";
import DARWIN_TILES_4 from "./assets/darwin_tiles_4.jpg";
import DARWIN_TILES_5 from "./assets/darwin_tiles_5.jpg";
import DARWIN_TILES_6 from "./assets/darwin_tiles_6.jpg";
import DARWIN_TILES_7 from "./assets/darwin_tiles_7.jpg";
import DARWIN_TILES_8 from "./assets/darwin_tiles_8.jpg";
import GALILEE_TILES_0 from "./assets/galilee_tiles_0.jpg";
import GALILEE_TILES_1 from "./assets/galilee_tiles_1.jpg";
import GALILEE_TILES_2 from "./assets/galilee_tiles_2.jpg";
import GALILEE_TILES_3 from "./assets/galilee_tiles_3.jpg";
import GALILEE_TILES_4 from "./assets/galilee_tiles_4.jpg";
import GALILEE_TILES_5 from "./assets/galilee_tiles_5.jpg";
import GALILEE_TILES_6 from "./assets/galilee_tiles_6.jpg";
import GALILEE_TILES_7 from "./assets/galilee_tiles_7.jpg";
import GALILEE_TILES_8 from "./assets/galilee_tiles_8.jpg";
import RAPANUI_TILES_0 from "./assets/rapanui_tiles_0.jpg";
import RAPANUI_TILES_1 from "./assets/rapanui_tiles_1.jpg";
import RAPANUI_TILES_2 from "./assets/rapanui_tiles_2.jpg";
import RAPANUI_TILES_3 from "./assets/rapanui_tiles_3.jpg";
import RAPANUI_TILES_4 from "./assets/rapanui_tiles_4.jpg";
import RAPANUI_TILES_5 from "./assets/rapanui_tiles_5.jpg";
import RAPANUI_TILES_6 from "./assets/rapanui_tiles_6.jpg";
import RAPANUI_TILES_7 from "./assets/rapanui_tiles_7.jpg";
import RAPANUI_TILES_8 from "./assets/rapanui_tiles_8.jpg";
import MAYA_TILES_0 from "./assets/maya_tiles_0.jpg";
import MAYA_TILES_1 from "./assets/maya_tiles_1.jpg";
import MAYA_TILES_2 from "./assets/maya_tiles_2.jpg";
import MAYA_TILES_3 from "./assets/maya_tiles_3.jpg";
import MAYA_TILES_4 from "./assets/maya_tiles_4.jpg";
import MAYA_TILES_5 from "./assets/maya_tiles_5.jpg";
import MAYA_TILES_6 from "./assets/maya_tiles_6.jpg";
import MAYA_TILES_7 from "./assets/maya_tiles_7.jpg";
import MAYA_TILES_8 from "./assets/maya_tiles_8.jpg";
import ROME_TILES_0 from "./assets/rome_tiles_0.jpg";
import ROME_TILES_1 from "./assets/rome_tiles_1.jpg";
import ROME_TILES_2 from "./assets/rome_tiles_2.jpg";
import ROME_TILES_3 from "./assets/rome_tiles_3.jpg";
import ROME_TILES_4 from "./assets/rome_tiles_4.jpg";
import ROME_TILES_5 from "./assets/rome_tiles_5.jpg";
import ROME_TILES_6 from "./assets/rome_tiles_6.jpg";
import ROME_TILES_7 from "./assets/rome_tiles_7.jpg";
import ROME_TILES_8 from "./assets/rome_tiles_8.jpg";
import EGYPT_TILES_0 from "./assets/egypt_tiles_0.jpg";
import EGYPT_TILES_1 from "./assets/egypt_tiles_1.jpg";
import EGYPT_TILES_2 from "./assets/egypt_tiles_2.jpg";
import EGYPT_TILES_3 from "./assets/egypt_tiles_3.jpg";
import EGYPT_TILES_4 from "./assets/egypt_tiles_4.jpg";
import EGYPT_TILES_5 from "./assets/egypt_tiles_5.jpg";
import EGYPT_TILES_6 from "./assets/egypt_tiles_6.jpg";
import EGYPT_TILES_7 from "./assets/egypt_tiles_7.jpg";
import EGYPT_TILES_8 from "./assets/egypt_tiles_8.jpg";
import MESO_TILES_0 from "./assets/meso_tiles_0.jpg";
import MESO_TILES_1 from "./assets/meso_tiles_1.jpg";
import MESO_TILES_2 from "./assets/meso_tiles_2.jpg";
import MESO_TILES_3 from "./assets/meso_tiles_3.jpg";
import MESO_TILES_4 from "./assets/meso_tiles_4.jpg";
import MESO_TILES_5 from "./assets/meso_tiles_5.jpg";
import MESO_TILES_6 from "./assets/meso_tiles_6.jpg";
import MESO_TILES_7 from "./assets/meso_tiles_7.jpg";
import MESO_TILES_8 from "./assets/meso_tiles_8.jpg";
import CHINA_TILES_0 from "./assets/china_tiles_0.jpg";
import CHINA_TILES_1 from "./assets/china_tiles_1.jpg";
import CHINA_TILES_2 from "./assets/china_tiles_2.jpg";
import CHINA_TILES_3 from "./assets/china_tiles_3.jpg";
import CHINA_TILES_4 from "./assets/china_tiles_4.jpg";
import CHINA_TILES_5 from "./assets/china_tiles_5.jpg";
import CHINA_TILES_6 from "./assets/china_tiles_6.jpg";
import CHINA_TILES_7 from "./assets/china_tiles_7.jpg";
import CHINA_TILES_8 from "./assets/china_tiles_8.jpg";
import MONSTER_SPRITES_teal_0 from "./assets/monster_sprites_teal_0.jpg";
import MONSTER_SPRITES_teal_1 from "./assets/monster_sprites_teal_1.jpg";
import MONSTER_SPRITES_teal_2 from "./assets/monster_sprites_teal_2.jpg";
import MONSTER_SPRITES_teal_3 from "./assets/monster_sprites_teal_3.jpg";
import MONSTER_SPRITES_teal_4 from "./assets/monster_sprites_teal_4.jpg";
import MONSTER_SPRITES_teal_5 from "./assets/monster_sprites_teal_5.jpg";
import MONSTER_SPRITES_teal_6 from "./assets/monster_sprites_teal_6.jpg";
import MONSTER_SPRITES_teal_7 from "./assets/monster_sprites_teal_7.jpg";
import MONSTER_SPRITES_teal_8 from "./assets/monster_sprites_teal_8.jpg";
import MONSTER_SPRITES_red_0 from "./assets/monster_sprites_red_0.jpg";
import MONSTER_SPRITES_red_1 from "./assets/monster_sprites_red_1.jpg";
import MONSTER_SPRITES_red_2 from "./assets/monster_sprites_red_2.jpg";
import MONSTER_SPRITES_red_3 from "./assets/monster_sprites_red_3.jpg";
import MONSTER_SPRITES_red_4 from "./assets/monster_sprites_red_4.jpg";
import MONSTER_SPRITES_red_5 from "./assets/monster_sprites_red_5.jpg";
import MONSTER_SPRITES_red_6 from "./assets/monster_sprites_red_6.jpg";
import MONSTER_SPRITES_red_7 from "./assets/monster_sprites_red_7.jpg";
import MONSTER_SPRITES_red_8 from "./assets/monster_sprites_red_8.jpg";
import MONSTER_SPRITES_green_0 from "./assets/monster_sprites_green_0.jpg";
import MONSTER_SPRITES_green_1 from "./assets/monster_sprites_green_1.jpg";
import MONSTER_SPRITES_green_2 from "./assets/monster_sprites_green_2.jpg";
import MONSTER_SPRITES_green_3 from "./assets/monster_sprites_green_3.jpg";
import MONSTER_SPRITES_green_4 from "./assets/monster_sprites_green_4.jpg";
import MONSTER_SPRITES_green_5 from "./assets/monster_sprites_green_5.jpg";
import MONSTER_SPRITES_green_6 from "./assets/monster_sprites_green_6.jpg";
import MONSTER_SPRITES_green_7 from "./assets/monster_sprites_green_7.jpg";
import MONSTER_SPRITES_green_8 from "./assets/monster_sprites_green_8.jpg";
import MONSTER_SPRITES_orange_0 from "./assets/monster_sprites_orange_0.jpg";
import MONSTER_SPRITES_orange_1 from "./assets/monster_sprites_orange_1.jpg";
import MONSTER_SPRITES_orange_2 from "./assets/monster_sprites_orange_2.jpg";
import MONSTER_SPRITES_orange_3 from "./assets/monster_sprites_orange_3.jpg";
import MONSTER_SPRITES_orange_4 from "./assets/monster_sprites_orange_4.jpg";
import MONSTER_SPRITES_orange_5 from "./assets/monster_sprites_orange_5.jpg";
import MONSTER_SPRITES_orange_6 from "./assets/monster_sprites_orange_6.jpg";
import MONSTER_SPRITES_orange_7 from "./assets/monster_sprites_orange_7.jpg";
import MONSTER_SPRITES_orange_8 from "./assets/monster_sprites_orange_8.jpg";
import MONSTER_SPRITES_yellow_0 from "./assets/monster_sprites_yellow_0.jpg";
import MONSTER_SPRITES_yellow_1 from "./assets/monster_sprites_yellow_1.jpg";
import MONSTER_SPRITES_yellow_2 from "./assets/monster_sprites_yellow_2.jpg";
import MONSTER_SPRITES_yellow_3 from "./assets/monster_sprites_yellow_3.jpg";
import MONSTER_SPRITES_yellow_4 from "./assets/monster_sprites_yellow_4.jpg";
import MONSTER_SPRITES_yellow_5 from "./assets/monster_sprites_yellow_5.jpg";
import MONSTER_SPRITES_yellow_6 from "./assets/monster_sprites_yellow_6.jpg";
import MONSTER_SPRITES_yellow_7 from "./assets/monster_sprites_yellow_7.jpg";
import MONSTER_SPRITES_yellow_8 from "./assets/monster_sprites_yellow_8.jpg";
import MONSTER_SPRITES_white_0 from "./assets/monster_sprites_white_0.jpg";
import MONSTER_SPRITES_white_1 from "./assets/monster_sprites_white_1.jpg";
import MONSTER_SPRITES_white_2 from "./assets/monster_sprites_white_2.jpg";
import MONSTER_SPRITES_white_3 from "./assets/monster_sprites_white_3.jpg";
import MONSTER_SPRITES_white_4 from "./assets/monster_sprites_white_4.jpg";
import MONSTER_SPRITES_white_5 from "./assets/monster_sprites_white_5.jpg";
import MONSTER_SPRITES_white_6 from "./assets/monster_sprites_white_6.jpg";
import MONSTER_SPRITES_white_7 from "./assets/monster_sprites_white_7.jpg";
import MONSTER_SPRITES_white_8 from "./assets/monster_sprites_white_8.jpg";
import SUDOKUBE_SPRITES_white_0 from "./assets/sudokube_sprites_white_0.jpg";
import SUDOKUBE_SPRITES_white_1 from "./assets/sudokube_sprites_white_1.jpg";
import SUDOKUBE_SPRITES_white_2 from "./assets/sudokube_sprites_white_2.jpg";
import SUDOKUBE_SPRITES_white_3 from "./assets/sudokube_sprites_white_3.jpg";
import SUDOKUBE_SPRITES_white_4 from "./assets/sudokube_sprites_white_4.jpg";
import SUDOKUBE_SPRITES_white_5 from "./assets/sudokube_sprites_white_5.jpg";
import SUDOKUBE_SPRITES_white_6 from "./assets/sudokube_sprites_white_6.jpg";
import SUDOKUBE_SPRITES_white_7 from "./assets/sudokube_sprites_white_7.jpg";
import SUDOKUBE_SPRITES_white_8 from "./assets/sudokube_sprites_white_8.jpg";
import SUDOKUBE_SPRITES_orange_0 from "./assets/sudokube_sprites_orange_0.jpg";
import SUDOKUBE_SPRITES_orange_1 from "./assets/sudokube_sprites_orange_1.jpg";
import SUDOKUBE_SPRITES_orange_2 from "./assets/sudokube_sprites_orange_2.jpg";
import SUDOKUBE_SPRITES_orange_3 from "./assets/sudokube_sprites_orange_3.jpg";
import SUDOKUBE_SPRITES_orange_4 from "./assets/sudokube_sprites_orange_4.jpg";
import SUDOKUBE_SPRITES_orange_5 from "./assets/sudokube_sprites_orange_5.jpg";
import SUDOKUBE_SPRITES_orange_6 from "./assets/sudokube_sprites_orange_6.jpg";
import SUDOKUBE_SPRITES_orange_7 from "./assets/sudokube_sprites_orange_7.jpg";
import SUDOKUBE_SPRITES_orange_8 from "./assets/sudokube_sprites_orange_8.jpg";
import SUDOKUBE_SPRITES_yellow_0 from "./assets/sudokube_sprites_yellow_0.jpg";
import SUDOKUBE_SPRITES_yellow_1 from "./assets/sudokube_sprites_yellow_1.jpg";
import SUDOKUBE_SPRITES_yellow_2 from "./assets/sudokube_sprites_yellow_2.jpg";
import SUDOKUBE_SPRITES_yellow_3 from "./assets/sudokube_sprites_yellow_3.jpg";
import SUDOKUBE_SPRITES_yellow_4 from "./assets/sudokube_sprites_yellow_4.jpg";
import SUDOKUBE_SPRITES_yellow_5 from "./assets/sudokube_sprites_yellow_5.jpg";
import SUDOKUBE_SPRITES_yellow_6 from "./assets/sudokube_sprites_yellow_6.jpg";
import SUDOKUBE_SPRITES_yellow_7 from "./assets/sudokube_sprites_yellow_7.jpg";
import SUDOKUBE_SPRITES_yellow_8 from "./assets/sudokube_sprites_yellow_8.jpg";
import SUDOKUBE_SPRITES_red_0 from "./assets/sudokube_sprites_red_0.jpg";
import SUDOKUBE_SPRITES_red_1 from "./assets/sudokube_sprites_red_1.jpg";
import SUDOKUBE_SPRITES_red_2 from "./assets/sudokube_sprites_red_2.jpg";
import SUDOKUBE_SPRITES_red_3 from "./assets/sudokube_sprites_red_3.jpg";
import SUDOKUBE_SPRITES_red_4 from "./assets/sudokube_sprites_red_4.jpg";
import SUDOKUBE_SPRITES_red_5 from "./assets/sudokube_sprites_red_5.jpg";
import SUDOKUBE_SPRITES_red_6 from "./assets/sudokube_sprites_red_6.jpg";
import SUDOKUBE_SPRITES_red_7 from "./assets/sudokube_sprites_red_7.jpg";
import SUDOKUBE_SPRITES_red_8 from "./assets/sudokube_sprites_red_8.jpg";
import SUDOKUBE_SPRITES_green_0 from "./assets/sudokube_sprites_green_0.jpg";
import SUDOKUBE_SPRITES_green_1 from "./assets/sudokube_sprites_green_1.jpg";
import SUDOKUBE_SPRITES_green_2 from "./assets/sudokube_sprites_green_2.jpg";
import SUDOKUBE_SPRITES_green_3 from "./assets/sudokube_sprites_green_3.jpg";
import SUDOKUBE_SPRITES_green_4 from "./assets/sudokube_sprites_green_4.jpg";
import SUDOKUBE_SPRITES_green_5 from "./assets/sudokube_sprites_green_5.jpg";
import SUDOKUBE_SPRITES_green_6 from "./assets/sudokube_sprites_green_6.jpg";
import SUDOKUBE_SPRITES_green_7 from "./assets/sudokube_sprites_green_7.jpg";
import SUDOKUBE_SPRITES_green_8 from "./assets/sudokube_sprites_green_8.jpg";
import SUDOKUBE_SPRITES_teal_0 from "./assets/sudokube_sprites_teal_0.jpg";
import SUDOKUBE_SPRITES_teal_1 from "./assets/sudokube_sprites_teal_1.jpg";
import SUDOKUBE_SPRITES_teal_2 from "./assets/sudokube_sprites_teal_2.jpg";
import SUDOKUBE_SPRITES_teal_3 from "./assets/sudokube_sprites_teal_3.jpg";
import SUDOKUBE_SPRITES_teal_4 from "./assets/sudokube_sprites_teal_4.jpg";
import SUDOKUBE_SPRITES_teal_5 from "./assets/sudokube_sprites_teal_5.jpg";
import SUDOKUBE_SPRITES_teal_6 from "./assets/sudokube_sprites_teal_6.jpg";
import SUDOKUBE_SPRITES_teal_7 from "./assets/sudokube_sprites_teal_7.jpg";
import SUDOKUBE_SPRITES_teal_8 from "./assets/sudokube_sprites_teal_8.jpg";

/* ─── Visuels de la nouvelle page d'accueil ─────────────────── */
import HC_MONSTRO from "./assets/home_monstro.webp";
import HC_CLASSIC from "./assets/home_classic.webp";
import HC_SUDOKU from "./assets/home_sudoku.webp";
import HC_TH_TUTO from "./assets/home_th_tuto.webp";
import HC_TH_CHRONO from "./assets/home_th_chrono.webp";
import HC_TH_SPLITRACE from "./assets/home_th_splitrace.webp";
import HC_TH_DRILLS from "./assets/home_th_drills.webp";
import HC_SOLVEUR from "./assets/home_solveur.webp";
import HC_SOLVEUR_EN from "./assets/home_solveur_en.webp";
import HC_SOLVEUR_DE from "./assets/home_solveur_de.webp";
import HC_TH_TUTO_X from "./assets/home_th_tuto_intl.webp";
import HC_TH_CHRONO_X from "./assets/home_th_chrono_intl.webp";
import HC_TH_SPLITRACE_X from "./assets/home_th_splitrace_intl.webp";
import HC_TH_DRILLS_X from "./assets/home_th_drills_intl.webp";
import TUTO_BTN_X from "./assets/tuto_btn_intl.webp";
/* images sans texte français, pour l'anglais et l'allemand */
const IMG_INTL = (img, t) => {
  if(LANG_OF(t)==="fr") return img;
  const m = new Map([[HC_TH_TUTO,HC_TH_TUTO_X],[HC_TH_CHRONO,HC_TH_CHRONO_X],[HC_TH_SPLITRACE,HC_TH_SPLITRACE_X],[HC_TH_DRILLS,HC_TH_DRILLS_X],[TUTO_BTN,TUTO_BTN_X],
    [HC_SOLVEUR, LANG_OF(t)==="de"?HC_SOLVEUR_DE:HC_SOLVEUR_EN]]);
  return m.get(img) || img;
};

/* ─── Visuels des modes (univers Classique) ─────────────────── */
import MD_FACE from "./assets/mode_face.webp";
import MD_REVERSE from "./assets/mode_reverse.webp";
import MD_DUEL from "./assets/mode_duel.webp";
import MD_BLIND from "./assets/mode_blind.webp";
import MD_CHRONO from "./assets/mode_chrono.webp";
import MD_CUBE3D from "./assets/mode_cube3d.webp";
import IL_CUBE3D from "./assets/il_cube3d.webp";

/* ─── Visuels des modes (univers Monstro) ───────────────────── */
import MN_FACE from "./assets/mn_face.webp";
import MN_REVERSE from "./assets/mn_reverse.webp";
import MN_DUEL from "./assets/mn_duel.webp";
import MN_BLIND from "./assets/mn_blind.webp";
import MN_CHRONO from "./assets/mn_chrono.webp";
import MN_HELP from "./assets/mn_help.webp";

/* ─── Visuels des modes (univers Sudocube) ──────────────────── */
import SD_FACE from "./assets/sd_face.webp";
import SD_REVERSE from "./assets/sd_reverse.webp";
import SD_DUEL from "./assets/sd_duel.webp";
import SD_BLIND from "./assets/sd_blind.webp";
import SD_CHRONO from "./assets/sd_chrono.webp";

/* ─── Boutons « Ma progression » ────────────────────────────── */
import PROG_PAPER from "./assets/prog_paper.webp";
import PROG_MONSTRO from "./assets/prog_monstro.webp";

/* ─── Univers Illusion ────────────────────────────────────────── */
import ILLUSION_SPRITES_white_0 from "./assets/illus_white_0.webp";
import ILLUSION_SPRITES_white_1 from "./assets/illus_white_1.webp";
import ILLUSION_SPRITES_white_2 from "./assets/illus_white_2.webp";
import ILLUSION_SPRITES_white_3 from "./assets/illus_white_3.webp";
import ILLUSION_SPRITES_white_4 from "./assets/illus_white_4.webp";
import ILLUSION_SPRITES_white_5 from "./assets/illus_white_5.webp";
import ILLUSION_SPRITES_white_6 from "./assets/illus_white_6.webp";
import ILLUSION_SPRITES_white_7 from "./assets/illus_white_7.webp";
import ILLUSION_SPRITES_white_8 from "./assets/illus_white_8.webp";
import ILLUSION_SPRITES_orange_0 from "./assets/illus_orange_0.webp";
import ILLUSION_SPRITES_orange_1 from "./assets/illus_orange_1.webp";
import ILLUSION_SPRITES_orange_2 from "./assets/illus_orange_2.webp";
import ILLUSION_SPRITES_orange_3 from "./assets/illus_orange_3.webp";
import ILLUSION_SPRITES_orange_4 from "./assets/illus_orange_4.webp";
import ILLUSION_SPRITES_orange_5 from "./assets/illus_orange_5.webp";
import ILLUSION_SPRITES_orange_6 from "./assets/illus_orange_6.webp";
import ILLUSION_SPRITES_orange_7 from "./assets/illus_orange_7.webp";
import ILLUSION_SPRITES_orange_8 from "./assets/illus_orange_8.webp";
import ILLUSION_SPRITES_yellow_0 from "./assets/illus_yellow_0.webp";
import ILLUSION_SPRITES_yellow_1 from "./assets/illus_yellow_1.webp";
import ILLUSION_SPRITES_yellow_2 from "./assets/illus_yellow_2.webp";
import ILLUSION_SPRITES_yellow_3 from "./assets/illus_yellow_3.webp";
import ILLUSION_SPRITES_yellow_4 from "./assets/illus_yellow_4.webp";
import ILLUSION_SPRITES_yellow_5 from "./assets/illus_yellow_5.webp";
import ILLUSION_SPRITES_yellow_6 from "./assets/illus_yellow_6.webp";
import ILLUSION_SPRITES_yellow_7 from "./assets/illus_yellow_7.webp";
import ILLUSION_SPRITES_yellow_8 from "./assets/illus_yellow_8.webp";
import ILLUSION_SPRITES_red_0 from "./assets/illus_red_0.webp";
import ILLUSION_SPRITES_red_1 from "./assets/illus_red_1.webp";
import ILLUSION_SPRITES_red_2 from "./assets/illus_red_2.webp";
import ILLUSION_SPRITES_red_3 from "./assets/illus_red_3.webp";
import ILLUSION_SPRITES_red_4 from "./assets/illus_red_4.webp";
import ILLUSION_SPRITES_red_5 from "./assets/illus_red_5.webp";
import ILLUSION_SPRITES_red_6 from "./assets/illus_red_6.webp";
import ILLUSION_SPRITES_red_7 from "./assets/illus_red_7.webp";
import ILLUSION_SPRITES_red_8 from "./assets/illus_red_8.webp";
import ILLUSION_SPRITES_green_0 from "./assets/illus_green_0.webp";
import ILLUSION_SPRITES_green_1 from "./assets/illus_green_1.webp";
import ILLUSION_SPRITES_green_2 from "./assets/illus_green_2.webp";
import ILLUSION_SPRITES_green_3 from "./assets/illus_green_3.webp";
import ILLUSION_SPRITES_green_4 from "./assets/illus_green_4.webp";
import ILLUSION_SPRITES_green_5 from "./assets/illus_green_5.webp";
import ILLUSION_SPRITES_green_6 from "./assets/illus_green_6.webp";
import ILLUSION_SPRITES_green_7 from "./assets/illus_green_7.webp";
import ILLUSION_SPRITES_green_8 from "./assets/illus_green_8.webp";
import ILLUSION_SPRITES_teal_0 from "./assets/illus_teal_0.webp";
import ILLUSION_SPRITES_teal_1 from "./assets/illus_teal_1.webp";
import ILLUSION_SPRITES_teal_2 from "./assets/illus_teal_2.webp";
import ILLUSION_SPRITES_teal_3 from "./assets/illus_teal_3.webp";
import ILLUSION_SPRITES_teal_4 from "./assets/illus_teal_4.webp";
import ILLUSION_SPRITES_teal_5 from "./assets/illus_teal_5.webp";
import ILLUSION_SPRITES_teal_6 from "./assets/illus_teal_6.webp";
import ILLUSION_SPRITES_teal_7 from "./assets/illus_teal_7.webp";
import ILLUSION_SPRITES_teal_8 from "./assets/illus_teal_8.webp";
import HC_ILLUSION from "./assets/home_illusion.webp";
import HC_CHESS3D from "./assets/home_chess3d.webp";
import HC_SUDOMONO from "./assets/home_sudomono.webp";
import HA_MONSTRO from "./assets/hc_art_monstro.webp";
import HA_CLASSIC from "./assets/hc_art_classic.webp";
import HA_SUDOKU from "./assets/hc_art_sudoku.webp";
import HA_ILLUSION from "./assets/hc_art_illusion.webp";
import HA_CHESS3D from "./assets/hc_art_chess3d.webp";
import HA_SUDOMONO from "./assets/hc_art_sudomono.webp";
import HA_SAVANTS from "./assets/hc_art_savants.webp";
import HA_CIVI from "./assets/hc_art_civi.webp";
import QR_APP from "./assets/qr_app.png";
import LG_MONSTRO from "./assets/logo_monstro.webp";
import LG_CLASSIC from "./assets/logo_classic.webp";
import LG_SUDOKU from "./assets/logo_sudoku.webp";
import LG_ILLUSION from "./assets/logo_illusion.webp";
import LG_CHESSCUBE from "./assets/logo_chesscube.webp";
import LG_SUDOMONO from "./assets/logo_sudomono.webp";
import LG_SAVANTS from "./assets/logo_savants.webp";
import LG_CIVI from "./assets/logo_civi.webp";
import SUDOMONO_LOGO from "./assets/sudomono_logo.webp";
import CHESS_LOGO from "./assets/chess_logo.webp";
import HC_SUDOCOLOR from "./assets/home_sudocolor.webp";
import HA_SUDOCOLOR from "./assets/hc_art_sudocolor.webp";
import LG_SUDOCOLOR from "./assets/logo_sudocolor.webp";
import SUDOCOLOR_LOGO from "./assets/sudocolor_logo.webp";
import SC_U from "./assets/sc_u.webp";
import SC_D from "./assets/sc_d.webp";
import SC_F from "./assets/sc_f.webp";
import SC_B from "./assets/sc_b.webp";
import SC_R from "./assets/sc_r.webp";
import SC_L from "./assets/sc_l.webp";
import SM_U from "./assets/sm_u.webp";
import SM_D from "./assets/sm_d.webp";
import SM_F from "./assets/sm_f.webp";
import SM_B from "./assets/sm_b.webp";
import SM_R from "./assets/sm_r.webp";
import SM_L from "./assets/sm_l.webp";
import CH3D_U from "./assets/ch3d_u.webp";
import CH3D_D from "./assets/ch3d_d.webp";
import CH3D_F from "./assets/ch3d_f.webp";
import CH3D_B from "./assets/ch3d_b.webp";
import CH3D_R from "./assets/ch3d_r.webp";
import CH3D_L from "./assets/ch3d_l.webp";
import ILLUSION_LOGO from "./assets/illusion_logo.webp";

/* ─── Cartes Scientifique et Civilisation de l'accueil ────────── */
import HC_SAVANTS from "./assets/home_savants.webp";
import HC_CIVI from "./assets/home_civi.webp";

/* ─── Icônes des modes Illusion ───────────────────────────────── */
import IL_FACE from "./assets/il_face.webp";
import IL_REVERSE from "./assets/il_reverse.webp";
import IL_DUEL from "./assets/il_duel.webp";
import IL_BLIND from "./assets/il_blind.webp";
import IL_MOTIFS from "./assets/il_motifs.webp";
import IL_CHRONO from "./assets/il_chrono.webp";
import PROG_ILLUSION from "./assets/prog_illusion.webp";













/* ─── ASSETS (base64) ─── */
/* ─── Boutons-logos de l'accueil ──────────────────────────────── */





const MONSTER_SPRITES = {
  teal:[MONSTER_SPRITES_teal_0,MONSTER_SPRITES_teal_1,MONSTER_SPRITES_teal_2,MONSTER_SPRITES_teal_3,MONSTER_SPRITES_teal_4,MONSTER_SPRITES_teal_5,MONSTER_SPRITES_teal_6,MONSTER_SPRITES_teal_7,MONSTER_SPRITES_teal_8],
  red:[MONSTER_SPRITES_red_0,MONSTER_SPRITES_red_1,MONSTER_SPRITES_red_2,MONSTER_SPRITES_red_3,MONSTER_SPRITES_red_4,MONSTER_SPRITES_red_5,MONSTER_SPRITES_red_6,MONSTER_SPRITES_red_7,MONSTER_SPRITES_red_8],
  green:[MONSTER_SPRITES_green_0,MONSTER_SPRITES_green_1,MONSTER_SPRITES_green_2,MONSTER_SPRITES_green_3,MONSTER_SPRITES_green_4,MONSTER_SPRITES_green_5,MONSTER_SPRITES_green_6,MONSTER_SPRITES_green_7,MONSTER_SPRITES_green_8],
  orange:[MONSTER_SPRITES_orange_0,MONSTER_SPRITES_orange_1,MONSTER_SPRITES_orange_2,MONSTER_SPRITES_orange_3,MONSTER_SPRITES_orange_4,MONSTER_SPRITES_orange_5,MONSTER_SPRITES_orange_6,MONSTER_SPRITES_orange_7,MONSTER_SPRITES_orange_8],
  yellow:[MONSTER_SPRITES_yellow_0,MONSTER_SPRITES_yellow_1,MONSTER_SPRITES_yellow_2,MONSTER_SPRITES_yellow_3,MONSTER_SPRITES_yellow_4,MONSTER_SPRITES_yellow_5,MONSTER_SPRITES_yellow_6,MONSTER_SPRITES_yellow_7,MONSTER_SPRITES_yellow_8],
  white:[MONSTER_SPRITES_white_0,MONSTER_SPRITES_white_1,MONSTER_SPRITES_white_2,MONSTER_SPRITES_white_3,MONSTER_SPRITES_white_4,MONSTER_SPRITES_white_5,MONSTER_SPRITES_white_6,MONSTER_SPRITES_white_7,MONSTER_SPRITES_white_8],
};

const SUDOKUBE_SPRITES = {
  white:[SUDOKUBE_SPRITES_white_0,SUDOKUBE_SPRITES_white_1,SUDOKUBE_SPRITES_white_2,SUDOKUBE_SPRITES_white_3,SUDOKUBE_SPRITES_white_4,SUDOKUBE_SPRITES_white_5,SUDOKUBE_SPRITES_white_6,SUDOKUBE_SPRITES_white_7,SUDOKUBE_SPRITES_white_8],
  orange:[SUDOKUBE_SPRITES_orange_0,SUDOKUBE_SPRITES_orange_1,SUDOKUBE_SPRITES_orange_2,SUDOKUBE_SPRITES_orange_3,SUDOKUBE_SPRITES_orange_4,SUDOKUBE_SPRITES_orange_5,SUDOKUBE_SPRITES_orange_6,SUDOKUBE_SPRITES_orange_7,SUDOKUBE_SPRITES_orange_8],
  yellow:[SUDOKUBE_SPRITES_yellow_0,SUDOKUBE_SPRITES_yellow_1,SUDOKUBE_SPRITES_yellow_2,SUDOKUBE_SPRITES_yellow_3,SUDOKUBE_SPRITES_yellow_4,SUDOKUBE_SPRITES_yellow_5,SUDOKUBE_SPRITES_yellow_6,SUDOKUBE_SPRITES_yellow_7,SUDOKUBE_SPRITES_yellow_8],
  red:[SUDOKUBE_SPRITES_red_0,SUDOKUBE_SPRITES_red_1,SUDOKUBE_SPRITES_red_2,SUDOKUBE_SPRITES_red_3,SUDOKUBE_SPRITES_red_4,SUDOKUBE_SPRITES_red_5,SUDOKUBE_SPRITES_red_6,SUDOKUBE_SPRITES_red_7,SUDOKUBE_SPRITES_red_8],
  green:[SUDOKUBE_SPRITES_green_0,SUDOKUBE_SPRITES_green_1,SUDOKUBE_SPRITES_green_2,SUDOKUBE_SPRITES_green_3,SUDOKUBE_SPRITES_green_4,SUDOKUBE_SPRITES_green_5,SUDOKUBE_SPRITES_green_6,SUDOKUBE_SPRITES_green_7,SUDOKUBE_SPRITES_green_8],
  teal:[SUDOKUBE_SPRITES_teal_0,SUDOKUBE_SPRITES_teal_1,SUDOKUBE_SPRITES_teal_2,SUDOKUBE_SPRITES_teal_3,SUDOKUBE_SPRITES_teal_4,SUDOKUBE_SPRITES_teal_5,SUDOKUBE_SPRITES_teal_6,SUDOKUBE_SPRITES_teal_7,SUDOKUBE_SPRITES_teal_8],
};

const ILLUSION_SPRITES = {
  white:[ILLUSION_SPRITES_white_0,ILLUSION_SPRITES_white_1,ILLUSION_SPRITES_white_2,ILLUSION_SPRITES_white_3,ILLUSION_SPRITES_white_4,ILLUSION_SPRITES_white_5,ILLUSION_SPRITES_white_6,ILLUSION_SPRITES_white_7,ILLUSION_SPRITES_white_8],
  orange:[ILLUSION_SPRITES_orange_0,ILLUSION_SPRITES_orange_1,ILLUSION_SPRITES_orange_2,ILLUSION_SPRITES_orange_3,ILLUSION_SPRITES_orange_4,ILLUSION_SPRITES_orange_5,ILLUSION_SPRITES_orange_6,ILLUSION_SPRITES_orange_7,ILLUSION_SPRITES_orange_8],
  yellow:[ILLUSION_SPRITES_yellow_0,ILLUSION_SPRITES_yellow_1,ILLUSION_SPRITES_yellow_2,ILLUSION_SPRITES_yellow_3,ILLUSION_SPRITES_yellow_4,ILLUSION_SPRITES_yellow_5,ILLUSION_SPRITES_yellow_6,ILLUSION_SPRITES_yellow_7,ILLUSION_SPRITES_yellow_8],
  red:[ILLUSION_SPRITES_red_0,ILLUSION_SPRITES_red_1,ILLUSION_SPRITES_red_2,ILLUSION_SPRITES_red_3,ILLUSION_SPRITES_red_4,ILLUSION_SPRITES_red_5,ILLUSION_SPRITES_red_6,ILLUSION_SPRITES_red_7,ILLUSION_SPRITES_red_8],
  green:[ILLUSION_SPRITES_green_0,ILLUSION_SPRITES_green_1,ILLUSION_SPRITES_green_2,ILLUSION_SPRITES_green_3,ILLUSION_SPRITES_green_4,ILLUSION_SPRITES_green_5,ILLUSION_SPRITES_green_6,ILLUSION_SPRITES_green_7,ILLUSION_SPRITES_green_8],
  teal:[ILLUSION_SPRITES_teal_0,ILLUSION_SPRITES_teal_1,ILLUSION_SPRITES_teal_2,ILLUSION_SPRITES_teal_3,ILLUSION_SPRITES_teal_4,ILLUSION_SPRITES_teal_5,ILLUSION_SPRITES_teal_6,ILLUSION_SPRITES_teal_7,ILLUSION_SPRITES_teal_8],
};

const CLASSIC_HEX = {white:"#f5f5f5",orange:"#ff8c1a",yellow:"#ffd500",red:"#e62b2b",green:"#2bbf3f",teal:"#2b8cff"};
const classicTile = h => "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" rx="16" fill="'+h+'"/><rect x="4" y="4" width="112" height="112" rx="13" fill="'+h+'" stroke="rgba(0,0,0,0.18)" stroke-width="3"/></svg>');
const CLASSIC_SPRITES = Object.fromEntries(Object.entries(CLASSIC_HEX).map(([k,h])=>[k,Array(9).fill(classicTile(h))]));



/* ═════════════════════════════════════════════════════════════════
   RUR'U' CUBE — refonte v3
   Un seul écran d'accueil : choisis ton cube, choisis ton défi.
   3 skins (Classique · Monstro · Sudo) × 3 modes (Challenge · Duel · Chrono)
   + Défi du jour (même face pour tout le monde, seedée par la date)
   ═════════════════════════════════════════════════════════════════ */

const THEMES = {
  dark:{
    bg:"#000000", bg2:"#0d0d12", card:"#352b7c", cardHi:"#483c9a",
    text:"#fff7ec", textDim:"#cfc6ee", textFaint:"#9d93cc",
    gold:"#ffd23f", pink:"#ff5ea8", green:"#3ddc84", blue:"#4ea8ff",
    purple:"#9d6cff", red:"#ff5e5e", orange:"#ff9f43",
    ink:"#ffffff", dark:"#0d0b1a",
  },
  light:{
    bg:"#f7ecd9", bg2:"#efe0c4", card:"#ffffff", cardHi:"#fff9ef",
    text:"#2a2350", textDim:"#5c5480", textFaint:"#8b81a6",
    gold:"#ffd23f", pink:"#ff5ea8", green:"#3ddc84", blue:"#4ea8ff",
    purple:"#9d6cff", red:"#ff5e5e", orange:"#ff9f43",
    ink:"#1a1228", dark:"#0d0b1a",
  },
};
/* thème clair des pages 60s Split Race et Entraînement (plus de contraste) */
THEMES.sport = { ...THEMES.dark,
  bg:"#eef1f8", bg2:"#c9d1e4", card:"#ffffff", cardHi:"#dfe5f2",
  text:"#17193a", textDim:"#454b72", textFaint:"#6b7194",
  /* une seule couleur d'accent (bleu) ; vert = réussite, rouge = alerte */
  gold:"#2f5bd6", green:"#1fa463", blue:"#2f5bd6", pink:"#2f5bd6", purple:"#2f5bd6", red:"#e03b3b", orange:"#2f5bd6",
  ink:"#17193a" };
const SPORT_SCREENS = ["splitrace","drills","drill","drillProgress"];
const PAL = { ...THEMES.dark };

/* Écrans « principaux » : la barre de navigation ne s'affiche que là.
   Pendant une partie (face, reverse, blind, daily, duel, chrono) elle est
   masquée pour ne jamais cacher la face du cube. */
const NAV_SCREENS = ["univers","civi","savants","tuto","progress","home"];

/* ─── Bouton / geste « retour » du téléphone ─────────────────────
   Chaque écran ouvert (et chaque sous-page : étape du tuto, fiche, fenêtre)
   ajoute une entrée dans l'historique du navigateur. Le retour du téléphone
   revient donc à l'écran précédent au lieu de quitter l'appli. */
const NAVH = { stack:[{t:"s",s:"home"}], setScreen:null, inited:false, seq:0, dir:"fwd" };
function navTop(){ return NAVH.stack[NAVH.stack.length-1]; }
function navTopScreen(){ for(let i=NAVH.stack.length-1;i>=0;i--) if(NAVH.stack[i].t==="s") return NAVH.stack[i].s; return "home"; }
function navInit(setScreen){
  NAVH.setScreen = setScreen;
  if(NAVH.inited) return;
  NAVH.inited = true;
  try{ history.replaceState({rr:0}, ""); }catch(e){}
  window.addEventListener("popstate", e=>{
    let d = (e.state && typeof e.state.rr==="number") ? e.state.rr : 0;
    const len = NAVH.stack.length;
    if(d >= len-1){ /* déjà synchronisé (retour lancé par l'appli) */
      if(d > len-1){ try{ history.replaceState({rr:len-1}, ""); }catch(err){} }
      NAVH.setScreen && NAVH.setScreen(navTopScreen());
      return;
    }
    /* vrai retour du téléphone : on ferme ce qui est au-dessus */
    NAVH.dir = "back";
    const removed = NAVH.stack.slice(d+1).reverse();
    NAVH.stack.length = d+1;
    removed.forEach(l=>{ if(l.t==="l" && l.alive){ l.alive=false; try{ l.close(); }catch(err){} } });
    /* une sous-page qui n'existe plus : on la saute */
    if(navTop().t==="l" && !navTop().alive && NAVH.stack.length>1){ NAVH.stack.length -= 1; try{ history.back(); }catch(err){} }
    NAVH.setScreen && NAVH.setScreen(navTopScreen());
  });
}
function navGo(s){
  const cur = navTopScreen();
  if(s===cur){ return; }
  /* écran déjà ouvert plus bas dans la pile → on y revient */
  let idx = -1;
  for(let i=NAVH.stack.length-1;i>=0;i--){ if(NAVH.stack[i].t==="s" && NAVH.stack[i].s===s){ idx=i; break; } }
  if(idx>=0){
    const k = NAVH.stack.length-1-idx;
    NAVH.dir = "back";
    NAVH.stack.slice(idx+1).forEach(l=>{ if(l.t==="l") l.alive=false; });
    NAVH.stack.length = idx+1;
    NAVH.setScreen && NAVH.setScreen(s);
    try{ history.go(-k); }catch(e){}
    return;
  }
  NAVH.dir = "fwd";
  NAVH.stack.push({t:"s",s});
  try{ history.pushState({rr:NAVH.stack.length-1}, ""); }catch(e){}
  NAVH.setScreen && NAVH.setScreen(s);
}
/* revenir à l'écran précédent (comme le retour du téléphone) */
function navBack(){
  for(let i=NAVH.stack.length-2;i>=0;i--){ if(NAVH.stack[i].t==="s"){ navGo(NAVH.stack[i].s); return; } }
  navGo("home");
}
/* Sous-page (étape, fiche, fenêtre) : le retour du téléphone la ferme */
function useBackLayer(open, close){
  const closeRef = useRef(close); closeRef.current = close;
  useEffect(()=>{
    if(!open) return;
    const layer = {t:"l", id:++NAVH.seq, alive:true, close:()=>closeRef.current&&closeRef.current()};
    NAVH.stack.push(layer);
    try{ history.pushState({rr:NAVH.stack.length-1}, ""); }catch(e){}
    return ()=>{
      if(!layer.alive) return;            /* déjà fermée par le retour */
      layer.alive = false;
      if(navTop()===layer){               /* fermée par un bouton de l'appli */
        NAVH.stack.length -= 1;
        try{ history.back(); }catch(e){}
      }
    };
  },[open]);
}
function shade(hex, amt){
  const n=parseInt(hex.slice(1),16);
  let r=(n>>16)+amt, g=((n>>8)&255)+amt, b=(n&255)+amt;
  r=Math.max(0,Math.min(255,r)); g=Math.max(0,Math.min(255,g)); b=Math.max(0,Math.min(255,b));
  return "#"+((r<<16)|(g<<8)|b).toString(16).padStart(6,"0");
}

/* ─── Traductions ─────────────────────────────────────────────── */
const LANG_OF = t => ({"fr-FR":"fr","en-GB":"en","de-DE":"de","it-IT":"it","es-ES":"es"})[t&&t.dateLoc] || "fr";
const TR = {
  fr: {
    slogan:"L'ordre naît du chaos",
    chooseCube:"Ton cube", chooseMode:"Ton défi",
    classic:"Classique", monstro:"Monstro", sudo:"Sudo",
    illusion:"Illusion", illusionSub:"Des motifs qui trompent l'œil",
    hcIllusionSub:"Perception\net observation",
    hcChess3dSub:"Résolution complète\nchrono, duel & 3D",
    sudocolor:"RUR'U' Sudocouleur", sudocolorSub:"9 couleurs différentes sur chaque face", hcSudocolorSub:"Résolution complète\nchrono, duel & 3D",
    sudocolorRuleTitle:"🎨 Le cube RUR'U' Sudocouleur", sudocolorRule:"Chaque pièce du cube est d'une seule couleur, avec son symbole. Comme dans un sudoku, chaque face résolue montre 9 couleurs différentes, chacune à sa place. Le cube est résolu quand les 6 faces sont exactement comme sur le cube neuf, centres compris et bien droits.",
    chesscube:"RUR'U' Chess", chesscubeSub:"Une pièce d'échecs géante sur chaque face",
    chesscubeRuleTitle:"♞ Le cube RUR'U' Chess", chesscubeRule:"Chaque face porte une grande pièce d'échecs (cavalier, roi, dame, fou, tour, pion). Le cube est résolu quand les 6 images sont complètes et à l'endroit, centres compris. Ici, on le résout en entier : chrono, compte à rebours, duel ou cube 3D.",
    sudomono:"Sudocube Mono", sudomonoSub:"Le même motif sur les 6 faces", hcSudomonoSub:"Résolution complète\nchrono & duel",
    sudomonoRuleTitle:"🔢 Le Sudocube Mono", sudomonoRule:"Les 6 faces portent le même motif. Le cube est résolu quand chaque face affiche les chiffres 1 à 9 dans l'ordre, tous à l'endroit. Ici, on le résout en entier : chrono, compte à rebours, duel ou cube 3D.",
    revChronoTile:"REVERSE CHRONO", revChronoSub:"Résous tout le cube avant la fin du temps", revChronoPick:"Temps limite",
    revChronoReady:"Mélange ton cube, choisis ton temps limite, puis appuie sur GO", revChronoLeft:"temps restant",
    revChronoFail:"Temps écoulé !", revChronoWin:"Résolu à temps !", revChronoWins:"Réussites",
    duelSolveSub:"Résolution complète · 1 contre 1", ctxDuelSolve:"Résolvez vos cubes ! Tape ton bouton dès que le tien est résolu",
    duelSolveRules:["Chaque joueur mélange le cube de l'autre","Au GO, résolvez votre cube en entier","Tape J'AI FINI dès que ton cube est résolu","Cube pas vraiment résolu ? Tape le temps du joueur → +30s 😈","Le plus rapide au total sur 3 manches gagne !"],
    sudo3dTitle:"SUDOCUBE 3D",
    cube3dTitle:"CLASSIQUE 3D", cube3dTile:"CUBE 3D", cube3dSub:"Résous-le au doigt, sur l'écran",
    duelSolveTile:"DUEL RÉSOLUTION", knowSolveTitle:"Résous le cube", knowChronoSub:"Résolution complète au chrono",
    randomScrambleTitle:"Mélange", randomScramble:"Mélange ton cube au hasard, comme tu veux : pas de formule de mélange à suivre.",
    ch3Move:"coup", ch3Moves:"coups", ch3Solved:"Résolu", ch3Mixed:"Mélangé", ch3Win:"Bravo, cube résolu !",
    ch3Loading:"Chargement du cube 3D…", ch3Error:"Impossible de charger le cube 3D. Vérifie ta connexion internet, puis reviens sur cette page.",
    ch3Hint:"Glisse sur le cube pour tourner une couronne · glisse à côté pour tourner autour",
    ch3Scramble:"Mélanger", ch3Undo:"Annuler", ch3Reset:"Réinitialiser", ch3Flip:"Retourner", ch3Recenter:"Recentrer", ch3Left:"Tourner le cube vers la gauche", ch3Right:"Tourner le cube vers la droite", ch3Up:"Basculer le cube vers le haut", ch3Down:"Basculer le cube vers le bas",
    hcAlgosSub:"F2L, OLL, PLL\nsimplifié ou avancé",
    alTitle:"ALGOS", alSub:"Tous les algorithmes du CFOP, avec un schéma pour chaque cas.",
    alSimple:"Simplifié", alSimpleSub:"24 algos · 2-look", alAdv:"Avancé", alAdvSub:"119 algos · complet",
    alCases:"cas", alLearned:"appris", alIsLearned:"Appris !", alMarkLearned:"Marquer comme appris", alAlt:"VARIANTE",
    alNotation:"Lire la notation",
    alNotationRows:[["R","Tourner la face de droite d'un quart de tour, vers le haut"],["R'","L'apostrophe = même face, dans l'autre sens"],["R2","Le 2 = un demi-tour"],["U · D · L · F · B","Haut · bas · gauche · avant · arrière"],["r · f","Minuscule = la face ET la tranche du milieu ensemble"],["M","Tranche du milieu, dans le sens de L"],["x · y","Tourner tout le cube (x comme R, y comme U)"]],
    alHold:"Tiens le cube jaune en haut, face verte devant, exactement comme sur le schéma. Tourne la face du haut (U) si besoin pour retrouver le cas.",
    alHoldF2l:"Jaune en haut, vert devant : la paire va dans l'emplacement avant-droit. Les cases grises n'ont pas d'importance.",
    alIntro_f2l:"F2L : on place ensemble un coin du bas et son arête pour finir les deux premières couronnes.",
    alIntro_oll:"OLL : on oriente la dernière couronne pour que toute la face du haut soit jaune.",
    alIntro_pll:"PLL : on permute les pièces du haut pour finir le cube. Les flèches montrent où va chaque pièce.",
    alF2lS1:"Insertions directes", alF2lS1n:"La paire est déjà prête : un seul geste pour l'insérer.",
    alF2lS2:"Paires à préparer", alF2lS2n:"Les cas les plus fréquents : on forme la paire en haut, puis on l'insère.",
    alOllS1:"Étape 1 · la croix jaune", alOllS1n:"Regarde seulement les arêtes : point, petit L ou ligne. Les coins gris n'ont pas d'importance.",
    alOllS2:"Étape 2 · la face jaune", alOllS2n:"La croix est faite : compte les coins jaunes et choisis parmi ces 7 cas.",
    alPllS1:"Étape 1 · les coins", alPllS1n:"Cherche les « phares » (2 coins de même couleur sur un côté) : mets-les à gauche et fais la T-perm. Pas de phares : Y-perm.",
    alPllS2:"Étape 2 · les arêtes", alPllS2n:"Les coins sont placés : il ne reste que 4 cas d'arêtes.",
    alE_point:"Point", alE_L:"Petit L", alE_ligne:"Ligne", alPhares:"Phares", alNoeud:"Nœud papillon", alPhares2:"Phares à gauche", alDiag:"Diagonale",
    alGroups:{ basic:"Insertions directes", topTop:"Coin et arête en haut", cornerDown:"Coin en bas", edgeDown:"Arête en bas", inSlot:"Les deux dans l'emplacement",
      ocll:"Croix déjà faite", corners:"Coins déjà orientés", dot:"Point", line:"Ligne", t:"T", p:"P", square:"Carré", lightning:"Éclair", fish:"Poisson",
      knight:"Cavalier", awkward:"Bizarre", c:"C", w:"W", smallL:"Petit L",
      edges:"Arêtes seulement", adj:"Échange de coins voisins", diag:"Échange en diagonale" },
    classicSub:"Ton cube 3×3 à toi", monstroSub:"54 monstres rigolos", sudoSub:"Chiffres 1 à 9",
    challenge:"CHALLENGE", challengeSub:"Reproduis la face au chrono",
    faceTile:"SOLO", faceTileSub:"Reproduis la face au chrono",
    motifs:"MOTIFS", motifsSub:"Lettres et formes en deux couleurs",
    ctxMotifs:"Reproduis la forme affichée sur ton cube",
    reverseTile:"REVERSE", reverseTileSub:"Bats le compte à rebours",
    duel:"DUEL", duelSub:"1 contre 1 · 5 manches",
    blind:"BLIND", blindSub:"Mémorise puis reproduis à l'aveugle",
    chrono:"CHRONO CUBE", chronoSub:"Résolution complète",
    splitRace:"60S SPLIT RACE", splitRaceSub:"La résolution en étapes chronométrées",
    splitRaceTagline:"Termine ta résolution étape par étape. Tu as 60 secondes de temps de résolution au total.",
    splitRaceScramble:"Mélange", splitRaceNewScramble:"🔀 Nouveau mélange",
    stgCross:"Croix blanche", stgFirstLayer:"Coins blancs", stgF2l:"Étage du milieu", stgOll:"Croix jaune", stgPll:"Fin du cube",
    srReadyOf:"Étape {n} sur 5", srReadyHint:"Prépare-toi : le chrono démarre quand tu appuies sur GO.", srNextIs:"{s}", srBudgetLeft:"Il te reste",
    srQuitTitle:"Quitter la course ?", srQuitYes:"Oui, quitter", srQuitNo:"Non, continuer",
    srSteps:"Les 5 étapes de la course", srGoal:"Objectif", srRecord:"Record", srTip:"Ton conseil", srTipTxt:"Ton étape la plus lente : {s}.", srTipNone:"Fais une course : je te dirai où tu perds le plus de temps.",
    srTrain:"M'entraîner sur cette étape", srShare:"Répartition de ta course", srStats:"Mes stats",
    drWeak:"Point faible", drNew:"Nouveau", drMethod:"Revoir la méthode", drDaily:"Objectif du jour : {n} essais", drDailyDone:"🎉 Objectif du jour atteint !",
    drSumBests:"Somme des records", drStagesDone:"Étapes faites", drLast:"5 derniers essais",
    splitRaceTimeLeft:"Temps restant", splitRaceCurrentSplit:"Temps de cette étape",
    splitRaceComplete:"TERMINER", splitRaceStageDone:"✓",
    splitRacePB:"Record", splitRaceVsPB:"vs record", splitRaceTotalUsed:"Temps utilisé",
    splitRaceAnalyze:"🔍 ANALYSER", splitRaceNextStage:"ÉTAPE SUIVANTE →", splitRaceSeeResults:"VOIR LE RÉSULTAT 🏁",
    splitRaceAnalysisTitle:"ANALYSE", splitRaceCurrent:"Actuel", splitRaceAverage:"Moyenne",
    splitRaceDiffPB:"Écart vs record", splitRaceShare:"Part du temps total", splitRaceNewPB:"🏆 NOUVEAU RECORD !",
    splitRaceRunComplete:"COURSE TERMINÉE 🏁", splitRaceSplits:"Temps par étape", splitRaceTotal:"TOTAL",
    splitRaceBestSplit:"Étape la plus rapide", splitRaceLongestPhase:"Étape la plus longue",
    splitRaceShareOf:"part du temps", splitRaceBestTotal:"Meilleur total",
    splitRaceRetry:"↻ Rejouer", splitRaceNewScrambleBtn:"🔀 Nouveau mélange", splitRaceExit:"← Quitter",
    splitRaceTimeOut:"⏰ TEMPS ÉCOULÉ", splitRaceLastCompleted:"Dernière étape terminée",
    splitRaceNotCompleted:"Non terminée", splitRaceExitConfirm:"Ta course en cours sera perdue.",
    splitRaceCtxReady:"Mélange ton cube, puis appuie sur GO", splitRaceCtxSolving:"Résous cette étape, puis touche l'écran",
    splitRaceRuns:"Courses", splitRaceCompletedRuns:"Terminées",
    drillTitle:"Entraînement par étape", drillSub:"Isole une étape et répète-la",
    drillHint:"Mélange ton cube et appuie sur GO. Résous-le jusqu'à la fin de cette étape, puis touche l'écran.",
    drillPB:"Record", drillReps:"Essais", drillWarmup:"échauffement", drillCtxWarmup:"Résous cette étape pour continuer",
    drillSessionReps:"Cette session", drillAvg5:"Moy. 5", drillNext:"↻ Nouvel essai", drillRanking:"Classement",
    drillProgress:"Progression", drillProgressSub:"Toutes les étapes, tes meilleurs temps",
    drillSumBests:"Somme des meilleurs temps", drillWeakest:"À travailler", drillTotalReps:"Essais au total",
    hcDrill:"ENTRAÎNEMENT", hcDrillSub:"Isole une étape et progresse",
    solveurTitle:"Solveur de cube", corrTitle:"Correcteur de coin tourné", corrBig1:"CORRECTEUR", corrBig2:"DE COIN TOURNÉ", corrSub:"Scanne ton cube : il te montre le coin à tourner", corrBtn:"CONSULTER",
    daily:"DÉFI DU JOUR", dailyDone:"Fait en", dailyTodo:"Même face pour tous · 1 essai chrono",
    dailyLocked:"🔒 Défi déjà relevé aujourd'hui !", dailyOnce:"Un seul essai par jour — reviens demain pour une nouvelle face 🌙",
    dailyNext:"Prochain défi dans", dailyDoneShort:"Fait ✓",
    spaceStart:"⌨️ Barre espace = démarrer", spaceStop:"⌨️ ou barre espace",
    tapAnywhere:"👆 Touche l'écran pour arrêter",
    record:"Record", games:"Parties", streak:"Série",
    face:"⏱️ Face", reverse:"⏳ Reverse", blindMode:"🙈 Blind",
    instTitle:"Installe l'appli sur ton téléphone", instSub:"Ta progression et tes records restent bien gardés, et l'appli s'ouvre en un geste.",
    instBtn:"📲 Installer l'appli", instHow:"Comment l'installer ?",
    instIos:["1. Touche le bouton Partager ⬆️ en bas de Safari (ou en haut sur iPad).","2. Fais défiler et choisis « Sur l'écran d'accueil ».","3. Touche « Ajouter » : l'icône RUR'U' apparaît avec tes autres applis."],
    instAndroid:["1. Touche le menu ⋮ en haut à droite de Chrome.","2. Choisis « Installer l'application » (ou « Ajouter à l'écran d'accueil »).","3. Confirme : l'icône RUR'U' apparaît avec tes autres applis."],
    tapHalf:"Tape ton côté quand ton cube est fini",
    dateLoc:"fr-FR", tutoShort:"Tuto", go:"🚀 GO !", replay:"↻ Rejouer", menu:"← Accueil", chronoPickCube:"CHOISIS TON CUBE",
    tapGrid:"👆 Touche l'écran pour arrêter",
    tapCube:"👆 Touche l'écran quand c'est résolu",
    cubeReady:"Chrono résolution complète", cubePlay:"Résous tout ton cube !", cubeDone:"Bravo ! 🎉",
    timeUp:"⏰ Temps écoulé !", success:"✓ Réussi !", newRecord:"⭐ NOUVEAU RECORD !",
    objectives:"🎖️ Objectifs", obj:["Moins de 60s","Moins de 45s","Moins de 30s","Moins de 15s"],
    objHint:"Améliore ton temps et débloque les paliers !",
    shareBtn:"Partager mon résultat", shareCopy:"Copier l'image", shareCopied:"Copié ✓", shareSaveImg:"Enregistrer",
    shareImgCopied:"Image et texte copiés : colle-les dans ton message. Si seule l'image apparaît, touche « Copier le texte et le lien » et colle aussi.",
    shareCopyTxt:"🔗 Copier le texte et le lien de l'appli", shareTxtCopied:"Texte et lien copiés : colle-les dans ton message.",
    shareText:"J'ai résolu le défi du jour RUR'U' en {t} ! 🧩 À toi de jouer :",
    shareHint:"Ton résultat part en image. La légende est copiée : tu n'as qu'à la coller.",
    shareSaved:"Image enregistrée et texte copié. Publie-la où tu veux !",
    yourTime:"Ton temps",
    cardSolvedIn:"J'ai résolu le défi du jour en", cardBeatMe:"À toi de jouer : bats mon temps !", cardScan:"Scanne pour jouer", cardFree:"Gratuit · sans téléchargement",
    objShort:["< 60s","< 45s","< 30s","< 15s"],
    seeMore:"Voir plus", seeLess:"Réduire", bestTime:"Meilleur temps",
    prepCube:"Prépare ton cube",
    timesEvol:"📈 Évolution des temps", lastGames:"🕐 Dernières parties",
    chartHint:"🎮 Joue au moins 2 parties pour voir ta courbe !",
    duelRules:["Chaque joueur mélange le cube de l'autre","Au GO, l'app montre une face","Reproduis-la à fond la vitesse","Tape J'AI FINI quand tu es prêt","Face fausse ? Tape le temps du joueur → +30s 😈","Le plus rapide sur 5 manches gagne !"],
    round:"Manche", iDone:"J'AI FINI", wins:"gagne !", tie:"🤝 Égalité !",
    finalScore:"🏁 Score final", nextRound:"Manche suivante →",
    wins:"GAGNE !", whoDuels:"Qui s'affronte ?", duelSub2:"Choisis les deux joueurs de ce duel.",
    playerOne:"Joueur 1", playerTwo:"Joueur 2", startDuel:"Lancer le duel",
    p1Wins:"🏆 J1 GAGNE !", p2Wins:"🏆 J2 GAGNE !", revenge:"↻ Revanche !", total:"TOT",
    shopTitle:"NOS CUBES", soloName:"Monstro Solo", soloDesc:"Robuste · enfants & familles",
    duoName:"Monstro Duo", duoDesc:"2 cubes · mode Duel",
    collectorName:"Collector Magnétique", collectorDesc:"Premium · boîte métal · cubers",
    orderBtn:"🛒 Commander sur rurucube.com",
    shopCardTitle:"Joue avec nos cubes !",
    shopCardText:"L'appli fonctionne avec n'importe quel cube 3×3 — mais pour encore plus de fun, découvre le Monstrocube et le Sudocube, à commander sur notre site.",
    // Onboarding & aide
    obTitle:"Bienvenue dans RUR'U' !", obSub:"Le jeu de rapidité pour ton cube 3×3",
    obSteps:[
      {icon:"🎲",title:"Choisis ton cube",desc:"Ton cube 3×3 classique, ou nos cubes Monstro et Sudo."},
      {icon:"📱",title:"L'appli affiche une face",desc:"Une grille de 9 cases générée aléatoirement — toujours reproductible sur un vrai cube."},
      {icon:"⚡",title:"Reproduis-la vite !",desc:"Tourne ton cube pour obtenir la même face, puis tape la grille pour arrêter le chrono."},
      {icon:"🏆",title:"Bats tes records",desc:"Solo, en duel avec un ami, ou avec le défi du jour."},
    ],
    obStart:"GO !", obSkip:"Passer",
    howTo:"❓ Comment jouer", howToTitle:"Comment jouer",
    whoPlays:"Qui joue ?", profilesSub:"Chacun garde ses records et son défi du jour.",
    changePlayer:"changer", addProfile:"Ajouter un joueur", createProfile:"Créer",
    firstName:"Prénom", confirmDel:"Supprimer", cancel:"Annuler",
    profilesFoot:"Les profils sont enregistrés sur cet appareil uniquement.",
    tabMe:"Moi", tabFamily:"👨‍👩‍👧 Famille",
    famNobody:"Personne n'a encore joué à ce mode.",
    famFoot:"Meilleur temps de chaque joueur, tous univers séparés. La couronne revient au plus rapide.",
    progressTitle:"Ma progression", progressSub:"tous les modes",
    progGames:"parties", progModes:"modes joués", progBest:"meilleur temps",
    progPlay:"partie", progPlays:"parties", progNever:"Jamais joué — lance-toi !",
    progAvg:"Moyenne des 5 dernières :", progWin:"victoire", progWins:"victoires",
    progFoot:"Touche un mode pour y rejouer. La courbe montre tes 10 dernières parties : plus elle descend, plus tu progresses.",
    myProgress:"📊 Ma progression",
    helpCardTitle:"Comment jouer ?", helpCardSub:"Découvre les règles du jeu",
    uBest:"Meilleur temps", uGames:"Parties", uStreak:"Jours de défi", uSeeProgress:"Voir ma progression",
    uGroupSolo:"Seul contre le chrono", uGroupDuo:"À deux", uGroupDisc:"Découvrir", uNew:"Nouveau",
    uNextDaily:"Nouveau défi dans {h} h {m} min", uDailyTodo:"À faire aujourd'hui",
    hcResume:"REPRENDRE", hcNames:{monstro:"Monstrocube",classic:"Classique",sudoku:"Sudocube",illusion:"Illusion",chess3d:"Chess Cube",sudocolor:"Sudocouleur",sudomono:"Sudo Mono",savants:"Scientifiques",civi:"Civilisations",tuto:"Tutoriel",chrono:"Chrono",splitrace:"60s Split Race",drills:"Entraînement"}, hcChooseCube:"CHOISIS TON CUBE", hcDiscover:"CONTENU INTERACTIF", hcPlay:"JOUER", hcConsult:"CONSULTER",
    hcTraining:"ENTRAÎNEMENT",
    hcMonstroSub:"Amuse-toi\net progresse", hcClassicSub:"Résous la face\nau chrono", hcSudoSub:"Logique\net réflexion",
    hcTuto:"RUR'U' TUTORIEL", hcTutoSub:"Apprends à jouer pas à pas", hcTutoBigTitle:"TUTOS", hcTutoBigSub:"Apprends à résoudre le célèbre cube", hcTutoBigLine:"Pas à pas, même si tu n'as jamais réussi", hcTutoBigBtn:"COMMENCER",
    hcChrono:"RUR'U' CHRONO", hcChronoSub:"Bats tes records",
    hcSplitRace:"60S SPLIT RACE", hcSplitRaceSub:"Résolution en étapes chronométrées",
    hcSavants:"RUR'U' SCIENTIFIQUE", hcSavantsSub:"Découvre les sciences\nautrement",
    hcCivi:"CIVILISATION ANCIENNE", hcCiviSub:"Voyage\ndans le temps",
    hcShopText:"Découvre le Monstrocube et le Sudocube sur notre site.",
    hcShopBtn:"Commander sur rurucube.com",
    hcTagline:"RÉFLÉCHIR · JOUER · PROGRESSER",
    navHome:"Accueil", navTuto:"Comment jouer", navProgress:"Progression",
    tutoIntro:"Prends ton cube en main et suis les étapes dans l'ordre : chaque formule est animée en 3D, coup par coup.",
    tutoMeta:["8 étapes","Méthode débutant","≈ 30 min"], tutoProgress:"{n} / 8 étapes vues", tutoStart:"Commencer le tutoriel", tutoContinue:"Continuer : étape {n}",
    tutoAllDone:"Revoir le grand final", tutoGroups:["Avant de commencer","L'étage blanc","L'étage du milieu","L'étage jaune"],
    tutoFormulas:"Toutes les formules", tutoFormulasSub:"Une seule page pour réviser, cube en main",
    tutoBadgeOn:"J'ai résolu mon cube !", tutoBadgeOnSub:"Badge débloqué en terminant le grand final.", tutoBadgeShare:"Partager mon badge",
    tutoBadgeOff:"Badge à débloquer", tutoBadgeOffSub:"Termine le grand final de l'étape 8 pour gagner ton badge.",
    tutoBadgeMsg:"🏆 J'ai appris à résoudre le Rubik's Cube avec l'appli RUR'U' ! Essaie toi aussi :", tutoCopied:"Copié !",
    tutoStuck:"Bloqué avec ton cube ?", tutoStuckSub:"Le solveur te donne la solution, coup par coup.", tutoSeen:"vue", tutoDoneTag:"réussie", tutoProgressDone:"{n} / 8 étapes réussies",
    tutoStepOf:"Étape {n} sur {total}", tutoVideo:"La vidéo", cdTitle:"La démo en 3D", tutoTapCube:"Touche un cube pour voir la formule en action, coup par coup.", tutoReplay:"Revoir", finTitle:"Le final en 3D", finPlay:"Lancer le final", finCorner:"Coin {n}", finBravo:"Cube résolu !",
    finStart:"On part du cube de l'étape 7 : les coins sont à leur place mais mal tournés. Appuie sur Lancer !",
    finHold:"Le coin à tourner est devant toi, en haut à droite.",
    finTurn:"Di Bi D B, encore et encore, jusqu'à ce que le jaune de ce coin soit sur le dessus…",
    finEnd:"Le jaune est sur le dessus ! Termine bien la formule jusqu'au B final…",
    finU:"…puis H : le coin suivant arrive en haut à droite.",
    finDone:"Tout se remet en place : bravo, tu as résolu le cube !", tutoPass:"Formule {n} sur {t}", tutoPre:{"5.cotes":"Tourne tout le cube, doucement, pour mettre les 2 arêtes bien placées derrière et à gauche…", "5.opposees":"Tourne tout le cube pour avoir une arête bien placée à gauche (et l'autre à droite)…", "6.amis":"Repère le coin déjà à sa place, et tourne tout le cube pour le mettre devant, à droite…"}, tutoThen:{"2.haut":"puis tourne B et refais la formule", "4.point":"puis tourne H pour avoir la ligne à l'horizontale, et fais la formule de la ligne",
      "7.c1":"le jaune est dessus : puis H, le coin suivant arrive", "7.c2":"le jaune est dessus : puis H, le coin suivant arrive",
      "7.c3":"le jaune est dessus : puis H, le coin suivant arrive", "7.c4":"le jaune est dessus : puis H… et tout se remet en place !"}, cdEdge:"Arête blanc-{c}", cdColors:{B:"bleu",O:"orange",G:"vert",R:"rouge"}, cdCaps:{scr:"Voici un cube mélangé : blanc en haut, bleu à droite. Appuie sur ▶ pour voir la croix se faire.", rot:"Tourne tout le cube pour avoir le centre {c} à droite.", down:"Fais descendre l'arête sur la face Basse (sans casser ce qui est déjà fait).", align:"Tourne la face Basse jusqu'à ce que l'arête soit juste sous le centre {c}.", bas:"L'arête est sous le centre {c} : demi-tour de la face Droite.", milieu:"L'arête est sur la face Droite : tourne-la jusqu'en haut.", retournee:"Elle est en haut mais à l'envers : fais la formule.", ok:"Cette arête est déjà bien placée !", done:"La croix blanche est faite ! 🎉"}, cdPlay:"Regarder", cdPause:"Pause", cdStep:"Coup suivant", cdNew:"Nouveau mélange", cdCube:"cube", tutoPrev:"Précédente", tutoNext:"Étape suivante",
    tutoHold:"Comment tenir le cube", tutoGoal:"Ton but", tutoTurnMe:"↔ Fais-le tourner du doigt", tutoHow:"Comment faire",
    tutoDoneBtn:"J'ai réussi cette étape !", tutoDoneOn:"Étape réussie", tutoDoneUndo:"(touche pour annuler)", tutoNextIs:"Ensuite :",
    tutoSlow:"Lent", tutoFast:"Normal", tutoPauseBtn:"Pause", tutoGoBtn:"Reprendre", tutoStepBtn:"Coup suivant", tutoCases:"Les cas possibles", tutoPieces:"Les pièces", tutoMoves:"Chaque face a une lettre",
    tutoNotation:"fr", tutoTryMoves:"Touche une lettre : le cube fait le mouvement", tutoReset:"Remettre à zéro",
    tutoNotaFr:"Version française", tutoNotaEn:"Version anglaise", tutoPrimeTxt:"rotation dans le sens inverse", tutoHalfTxt:"demi-tour (180°)",
    tutoFaceNames:{ R:"face droite", L:"face gauche", U:"face du haut", D:"face du bas", F:"face avant", B:"face arrière" },
    tutoSteps:[
      { goal:"Connaître les 3 sortes de pièces et la lettre de chaque face.",
        cases:{ edges:{title:"Les arêtes", text:"Pièces à 2 couleurs, au milieu des bords du cube. Il y en a 12."},
                corners:{title:"Les coins", text:"Pièces à 3 couleurs, dans les coins. Il y en a 8."},
                centers:{title:"Les centres", text:"Pièces à 1 couleur, au centre de chaque face. Il y en a 6. Ils ne bougent jamais : c'est eux qui donnent la couleur de leur face. Le blanc est opposé au jaune, l'orange au rouge, le vert au bleu."} },
        moves:[["R","Droite"],["L","Gauche"],["U","Haute (le dessus)"],["D","Basse (le dessous)"],["F","Avant (face à toi)"],["B","Postérieure (l'arrière)"]],
        notes:["Une lettre seule = un quart de tour dans le sens des aiguilles d'une montre, quand tu regardes cette face en face. Garde toujours le cube face à toi pendant une formule."] },
      { hold:"Le centre blanc sur la face Haute (H).",
        goal:"Une croix blanche dessus, et chaque arête de la croix de la même couleur que le centre sur le côté.",
        intro:["Fais les arêtes dans cet ordre : bleu, orange, vert, rouge.","Garde le blanc en haut. Fais descendre l'arête blanc-bleu sur la face Basse (B), puis tourne B jusqu'à ce qu'elle soit juste sous le centre bleu. Tiens le cube pour avoir le centre bleu à droite (D)."],
        cases:{ bas:{title:"L'arête est sous le centre bleu", text:"Tourne la face Droite (D) jusqu'à ce que l'arête arrive en haut, au-dessus du centre bleu."},
                milieu:{title:"L'arête est sur la face Droite", text:"Même chose : tourne D jusqu'à ce qu'elle arrive en haut."},
                retournee:{title:"Elle est en haut, mais à l'envers", text:"Le blanc est sur le côté : fais cette formule, centre bleu toujours à droite."} },
        tips:["Si l'arête est bien placée, tourne le cube pour mettre le centre orange à droite et recommence. Quand ta croix ressemble au but, passe à l'étape 3 !"] },
      { hold:"La croix blanche sur la face Haute (H).",
        goal:"Toute la face blanche, et la rangée du haut de chaque côté de la bonne couleur.",
        intro:["Les coins ont un côté blanc et 2 autres couleurs. Si le coin est sur la face Basse (B), tourne B jusqu'à ce qu'il soit juste sous sa place (devant à droite). Il ressemble alors à l'un des 3 premiers cas."],
        cases:{ droite:{title:"Le blanc regarde à droite", text:"Fais la formule 1 fois."},
                dessous:{title:"Le blanc regarde en bas", text:"Fais la formule 3 fois."},
                devant:{title:"Le blanc regarde vers toi", text:"Fais la formule 5 fois."},
                haut:{title:"Le coin est en haut, mal placé", text:"Fais-le descendre sur la face Basse avec cette formule, puis tourne B pour le mettre sous sa place."} },
        tips:["En résumé : répète la formule jusqu'à ce que le coin soit bien placé. Fais pareil pour les 4 coins blancs, et tu auras fini un tiers du cube !"] },
      { hold:"Retourne le cube : la face blanche complète est maintenant en Bas (B).",
        goal:"Les deux premiers étages : le blanc et la rangée du milieu.",
        intro:["Tourne la face Haute (H) jusqu'à ce que la couleur avant d'une arête du haut (sans jaune) soit la même que le centre en dessous : ça fait une ligne verticale.","La couleur sur le dessus de cette arête indique de quel côté elle doit aller."],
        cases:{ droite:{title:"L'arête doit aller à droite", text:"Ici, le dessus est rouge et le centre rouge est à droite."},
                gauche:{title:"L'arête doit aller à gauche", text:"Ici, le dessus est orange et le centre orange est à gauche."},
                coincee:{title:"Une arête est au milieu, mais mal placée", text:"Fais n'importe laquelle des deux formules : elle remonte en haut, puis place-la comme d'habitude."} },
        tips:["Continue jusqu'à ce que les 4 arêtes du milieu soient en place : tu as fait les deux tiers du chemin !"] },
      { hold:"Le jaune sur la face Haute (H).",
        goal:"Une croix jaune sur le dessus. Les côtés des arêtes n'ont pas encore besoin d'être justes.",
        intro:["Regarde le dessus et trouve la configuration qui ressemble à ton cube. Si tu as déjà la croix, passe à l'étape suivante."],
        cases:{ point:{title:"Juste le centre jaune", text:"Fais cette formule, puis compare de nouveau avec les deux cas suivants."},
                L:{title:"Un L", text:"Tiens le L en haut à gauche, comme ici, puis fais la formule."},
                ligne:{title:"Une ligne", text:"Tiens la ligne à l'horizontale, comme ici, puis fais la formule."} },
        tips:["Astuce : tu peux n'apprendre qu'une seule formule, celle de la ligne (A D H Di Hi Ai), et l'utiliser dans les 3 cas. Avant chaque essai, tiens le L en haut à gauche ou la ligne à l'horizontale, puis refais la formule. Il faut 1 essai pour la ligne, 2 pour le L et 3 pour le point."] },
      { hold:"La croix jaune sur la face Haute (H). Fais très attention à l'orientation du cube pour ne pas perdre de temps !",
        goal:"La croix jaune, avec chaque arête de la même couleur que le centre sur le côté.",
        intro:["Tourne H jusqu'à ce que 2 arêtes soient bien alignées avec leur centre. Deux cas peuvent se présenter."],
        cases:{ cotes:{title:"2 arêtes voisines sont bien placées", text:"Mets-les derrière et à gauche (cube vu de derrière ici), puis fais la chaise : il se lève (D), part très loin (H H), sa chaise tombe (Di), il revient (Hi), la relève (D), se met dessus (Hi), se rassoit (Di). Il reste juste Hi."},
                opposees:{title:"2 arêtes opposées sont bien placées", text:"Fais la chaise une fois : tu te retrouves dans le cas d'au-dessus."} } },
      { hold:"La croix jaune bien alignée en haut (H).",
        goal:"Chaque coin à sa place : ses 3 couleurs vont avec les centres autour, même s'il est mal tourné.",
        intro:["Il faut placer un coin déjà bien placé devant à droite, comme ici."],
        cases:{ amis:{title:"La technique des amis", text:"Ses copains à gauche montent (Gi), il va les voir (H), ses copains à droite montent (D), il va les voir (Hi), ceux de gauche redescendent (G), il revient leur dire au revoir (H), ceux de droite redescendent (Di), et il revient à sa place (Hi). Recommence jusqu'à ce que les 4 coins soient à leur place."} },
        tips:["Si au départ aucun coin n'est à sa place, fais les amis une fois depuis n'importe où : il t'en restera un juste."] },
      { hold:"Le jaune en haut (H). Le coin à tourner est toujours devant toi, en haut à droite.",
        goal:"Le cube résolu ! C'est la même formule que pour remonter les coins blancs (étape 3) : Di Bi D B.",
        intro:["1. Tiens le cube face à toi, avec le coin à tourner en haut à droite.",
               "2. Fais Di Bi D B, encore et encore, jusqu'à ce que le jaune de ce coin soit sur le dessus (2 ou 4 fois).",
               "3. Dès que le jaune apparaît sur le dessus, termine bien la formule jusqu'au B final, puis fais H : le coin suivant arrive en haut à droite.",
               "4. Recommence Di Bi D B pour tous les coins, sans jamais tourner le cube en entier.",
               "Voici un exemple complet, coin par coin :"],
        cases:{ c1:{title:"1er coin : 4 fois, puis H", text:"Le jaune regarde vers toi : formule × 4, puis H."},
                c2:{title:"2e coin : 4 fois, puis H", text:"Le H a décalé l'étage du haut d'un cran : la rangée rouge est passée devant, et le coin qu'on vient de finir est en haut à gauche (jaune dessus). C'est normal, tout se remet en face des centres à la fin ! Le coin à tourner est en haut à droite, jaune vers toi : formule × 4."},
                c3:{title:"3e coin : 2 fois, puis H", text:"Le jaune regarde à droite : formule × 2, puis H."},
                c4:{title:"4e coin : 2 fois, puis H", text:"Après ce dernier coin, tout se remet en place : le cube est résolu !"} },
        tips:["Après le premier coin, le cube a l'air très mélangé. Pas d'inquiétude, continue : tout revient quand les 4 coins sont faits. Ne tourne jamais le cube entier entre deux formules !",
              "Astuce de pro : au lieu de faire la formule 4 fois, fais 2 fois l'inverse : Bi Di B D.",
              "Bravo, tu as résolu ton cube ! Entraîne-toi maintenant pour aller plus vite."] },
    ],
    tutoSoon:"Bientôt disponible", tutoSoonLong:"Cette vidéo arrive très bientôt. Reviens dans une prochaine mise à jour !",
    tutoChapters:[
      { t:"Faites connaissance avec votre cube", s:"Les pièces et les lettres des mouvements" },
      { t:"La croix blanche", s:"Le blanc en haut, arêtes bien alignées" },
      { t:"Les coins blancs", s:"Finir l'étage blanc" },
      { t:"L'étage du milieu", s:"Le blanc passe en bas" },
      { t:"La croix jaune", s:"1er pas de l'étage du haut" },
      { t:"La croix jaune bien alignée", s:"La technique de la chaise" },
      { t:"Les coins à leur place", s:"La technique des amis" },
      { t:"Tourner les coins jaunes", s:"Un coin à la fois · la dernière étape" },
    ],
    themeLight:"Thème clair", themeDark:"Thème sombre",
    civiComingTitle:"Bientôt disponible !", civiComingSub:"On prépare ce nouveau monde avec soin. Reviens vite pour découvrir Civilisation Ancienne.",
    htGeneral:"Le principe", htGeneralTxt:"L'appli te montre une face de cube. Tu dois la reproduire sur ton cube physique le plus vite possible. Le chrono s'arrête quand tu tapes la grille. Quatre modes t'attendent ci-dessous.",
    htFace:"🎯 Solo", htFaceTxt:"Reproduis la face affichée le plus vite possible. Le chrono s'arrête dès que tu tapes la grille. Simple, rapide, parfait pour battre ton record.",
    htReverse:"⏳ Reverse", htReverseTxt:"Même principe, mais à l'envers : choisis un temps limite (60/45/30/15/5 s) et reproduis la face avant qu'il ne s'écoule.",
    htDuel:"⚔️ Duel", htDuelTxt:"2 joueurs, 5 manches. Posez le téléphone entre vous. Chacun mélange le cube de l'autre. Au GO, reproduisez la face. Le premier fini tape J'AI FINI. Face fausse ? Tapez le temps du joueur → +30 s de pénalité 😈. Le total le plus bas gagne.",
    htBlind:"🙈 Blind", htBlindTxt:"Mémorise la face affichée avant qu'elle ne disparaisse derrière un voile, puis reproduis-la de mémoire. Choisis ton temps de mémorisation, de 2 à 8 secondes.",
    htChrono:"🧩 Chrono Cube", htChronoTxt:"Chronomètre ta résolution complète du cube, du mélange à la dernière pièce. Compte à rebours de 3 secondes avant le top départ. Disponible sur les 3 cubes : Monstro, Classique et Sudo.",
    htDaily:"🗓️ Défi du jour", htDailyTxt:"Une face identique pour tous les joueurs du monde aujourd'hui. Un seul essai chrono par jour — compare ton temps avec tes amis !",
    htTip:"💡 Astuce", htTipTxt:"Tu n'as pas besoin de savoir résoudre le cube ! Il suffit de reproduire la face affichée. Parfait pour débuter.",
    gotIt:"J'ai compris",
    // Consignes contextuelles
    ctxReady:"Prépare ton cube et appuie sur GO",
    ctxPlaying:"Reproduis cette face sur ton cube",
    ctxReverse:"Reproduis-la avant la fin du temps !",
    ctxBlindReady:"Mémorise vite, la face va disparaître !",
    ctxBlindMemo:"Mémorise la face avant qu'elle disparaisse...",
    ctxBlindHidden:"Reproduis-la de mémoire, tape quand t'as fini !",
    ctxDuelReady:"Mélangez vos cubes, puis appuyez sur GO",
    ctxDuelPlaying:"Reproduisez la face — le premier fini appuie sur son bouton",
    ctxDuelDone:"Vérifiez les faces. Face fausse ? Tapez le temps → +30 s",
    ctxChronoReady:"Cube mélangé en main ? Appuie sur GO pour le compte à rebours",
    ctxDailyReady:"Un seul essai aujourd'hui. Prêt ?",
    step:"Étape", nextStep:"Suivant →",
    savants:"COFFRET DES SCIENTIFIQUES", savantsSub:"6 génies · 48 symboles",
    savantsIntro:"Chaque face du cube est incarnée par un génie entouré de ses 8 symboles. Touche une carte pour l'ouvrir, puis un symbole pour découvrir sa signification — et le portrait au centre pour en savoir plus sur le savant.",
    symbols:"symboles", seeOnSite:"🌐 Voir sur rurucube.com",
    discTotal:"{n} / {t} symboles découverts", discQuizDone:"{n} / {t} quiz réussis", discSeen:"{n} / {t} découverts",
    discQuizBtn:"Quiz", discQuizSub:"4 questions pour tester", disc3d:"Cube 3D", discBioMore:"Lire la fiche complète",
    discQImg:"Quel symbole représente « {x} » ?", discQName:"Comment s'appelle ce symbole ?",
    discGood:"Bravo, c'est la bonne réponse !", discBad:"Raté ! C'était :", discNext:"Question suivante", discSeeScore:"Voir mon score",
    discResult:"Ton score : {n} / 4", discStar:"⭐ Quiz réussi ! L'étoile est gagnée.", discAlmost:"Il faut 3 bonnes réponses pour l'étoile. Réessaie !",
    discRetry:"Rejouer", discBack:"Retour", discPrev:"Précédent", discNextSym:"Suivant",
    discShopTitle:"Le vrai cube", discShopSub:"À manipuler en famille, en vrai", discShopBtn:"rurucube.com",
    savantsTile:"LE SAVOIR", savantsTileSub:"Décode les 6 faces des génies",
    civi:"Civilisation Ancienne", tuto:"Tutoriel", civiSub:"6 civilisations, 8 symboles chacune", civiIntro:"🌍 Chaque civilisation cache 8 symboles gravés dans la pierre. Touche une carte pour l'ouvrir, puis un symbole pour découvrir sa signification — et l'emblème au centre pour en savoir plus sur la civilisation.", kidsLabel:"🧒 Enfant", teenLabel:"🎓 Ado & Adulte", ageToggleHint:"Choisis ton niveau de lecture : définitions courtes et simples pour les enfants, complètes pour les ados et adultes.",
    savantsTapHint:"Touche un symbole pour afficher sa définition",
    bioBirth:"Naissance", bioDeath:"Décès", bioPath:"Parcours", bioVision:"Vision",
    chooseGame:"Choisis ton univers", switchCube:"Changer de cube",
    uni1:"Réflexion & Rapidité", uni1Sub:"Trois cubes, un chrono",
    uni2:"Réflexion & Éducation", uni2Sub:"Apprends en jouant",
    uni3:"Apprendre & Progresser", uni3Sub:"Prends ton cube en main, puis mesure tes progrès",
    speedFace:"SPEED FACE", speedFaceSub:"Joue avec ton propre cube 3×3",
    scienceCube:"LE CUBE SCIENTIFIQUE", scienceCubeSub:"6 génies · 48 symboles à découvrir",
    nudge:"Tu adores ce défi ? Le Monstrocube rend le jeu encore plus fun 🟢",
    nudgeBtn:"Découvrir →",
  },
  en: {
    slogan:"Order born from chaos",
    chooseCube:"Your cube", chooseMode:"Your challenge",
    classic:"Classic", monstro:"Monstro", sudo:"Sudo",
    illusion:"Illusion", illusionSub:"Patterns that fool the eye",
    hcIllusionSub:"Perception\nand focus",
    hcChess3dSub:"Full solve\ntimer, duel & 3D",
    sudocolor:"RUR'U' Sudocolour", sudocolorSub:"9 different colours on every face", hcSudocolorSub:"Full solve\ntimer, duel & 3D",
    sudocolorRuleTitle:"🎨 The RUR'U' Sudocolour cube", sudocolorRule:"Every piece of the cube is a single colour, with its own symbol. Like in a sudoku, every solved face shows 9 different colours, each in its place. The cube is solved when all 6 faces look exactly like a brand-new cube, centres included and upright.",
    chesscube:"RUR'U' Chess", chesscubeSub:"A giant chess piece on every face",
    chesscubeRuleTitle:"♞ The RUR'U' Chess cube", chesscubeRule:"Each face carries a big chess piece (knight, king, queen, bishop, rook, pawn). The cube is solved when all 6 pictures are complete and upright, centres included. Here you solve it completely: timer, countdown, duel or 3D cube.",
    sudomono:"Sudocube Mono", sudomonoSub:"The same pattern on all 6 faces", hcSudomonoSub:"Full solve\ntimer & duel",
    sudomonoRuleTitle:"🔢 The Sudocube Mono", sudomonoRule:"All 6 faces carry the same pattern. The cube is solved when every face shows the digits 1 to 9 in order, all upright. Here you solve it completely: timer, countdown, duel or 3D cube.",
    revChronoTile:"REVERSE TIMER", revChronoSub:"Solve the whole cube before time runs out", revChronoPick:"Time limit",
    revChronoReady:"Scramble your cube, pick your time limit, then tap GO", revChronoLeft:"time left",
    revChronoFail:"Time's up!", revChronoWin:"Solved in time!", revChronoWins:"Successes",
    duelSolveSub:"Full solve · 1 vs 1", ctxDuelSolve:"Solve your cubes! Tap your button as soon as yours is solved",
    duelSolveRules:["Each player scrambles the other's cube","At GO, solve your whole cube","Tap I'M DONE as soon as your cube is solved","Not really solved? Tap the player's time → +30s 😈","Fastest total over 3 rounds wins!"],
    sudo3dTitle:"SUDOCUBE 3D",
    cube3dTitle:"CLASSIC 3D", cube3dTile:"3D CUBE", cube3dSub:"Solve it with your finger, on screen",
    duelSolveTile:"SOLVE DUEL", knowSolveTitle:"Solve the cube", knowChronoSub:"Timed full solve",
    randomScrambleTitle:"Scramble", randomScramble:"Scramble your cube randomly, any way you like: no scramble sequence to follow.",
    ch3Move:"move", ch3Moves:"moves", ch3Solved:"Solved", ch3Mixed:"Scrambled", ch3Win:"Well done, cube solved!",
    ch3Loading:"Loading the 3D cube…", ch3Error:"Couldn't load the 3D cube. Check your internet connection, then come back to this page.",
    ch3Hint:"Swipe on the cube to turn a layer · swipe beside it to look around",
    ch3Scramble:"Scramble", ch3Undo:"Undo", ch3Reset:"Reset", ch3Flip:"Flip", ch3Recenter:"Recenter", ch3Left:"Turn the cube left", ch3Right:"Turn the cube right", ch3Up:"Tilt the cube up", ch3Down:"Tilt the cube down",
    hcAlgosSub:"F2L, OLL, PLL\nbeginner or full",
    alTitle:"ALGS", alSub:"Every CFOP algorithm, with a diagram for each case.",
    alSimple:"Beginner", alSimpleSub:"24 algs · 2-look", alAdv:"Advanced", alAdvSub:"119 algs · full",
    alCases:"cases", alLearned:"learned", alIsLearned:"Learned!", alMarkLearned:"Mark as learned", alAlt:"ALTERNATIVE",
    alNotation:"How to read the notation",
    alNotationRows:[["R","Turn the right face a quarter turn, upwards"],["R'","Apostrophe = same face, the other way"],["R2","2 = a half turn"],["U · D · L · F · B","Up · down · left · front · back"],["r · f","Lowercase = the face AND the middle slice together"],["M","Middle slice, turned like L"],["x · y","Rotate the whole cube (x like R, y like U)"]],
    alHold:"Hold the cube yellow on top, green in front, exactly as in the diagram. Turn the top face (U) if needed to find the case.",
    alHoldF2l:"Yellow on top, green in front: the pair goes into the front-right slot. Grey stickers don't matter.",
    alIntro_f2l:"F2L: pair a bottom corner with its edge to finish the first two layers.",
    alIntro_oll:"OLL: orient the last layer so the whole top face is yellow.",
    alIntro_pll:"PLL: permute the top pieces to finish the cube. Arrows show where each piece goes.",
    alF2lS1:"Direct inserts", alF2lS1n:"The pair is already built: one move sequence inserts it.",
    alF2lS2:"Pairs to build", alF2lS2n:"The most common cases: build the pair on top, then insert it.",
    alOllS1:"Step 1 · yellow cross", alOllS1n:"Look at the edges only: dot, small L or line. Grey corners don't matter.",
    alOllS2:"Step 2 · yellow face", alOllS2n:"The cross is done: count the yellow corners and pick one of these 7 cases.",
    alPllS1:"Step 1 · corners", alPllS1n:"Look for “headlights” (2 matching corners on one side): put them on the left and do the T-perm. No headlights: Y-perm.",
    alPllS2:"Step 2 · edges", alPllS2n:"Corners are placed: only 4 edge cases left.",
    alE_point:"Dot", alE_L:"Small L", alE_ligne:"Line", alPhares:"Headlights", alNoeud:"Bowtie", alPhares2:"Headlights left", alDiag:"Diagonal",
    alGroups:{ basic:"Direct inserts", topTop:"Corner and edge on top", cornerDown:"Corner in the bottom", edgeDown:"Edge in the slot", inSlot:"Both in the slot",
      ocll:"Cross already done", corners:"Corners already oriented", dot:"Dot", line:"Line", t:"T", p:"P", square:"Square", lightning:"Lightning", fish:"Fish",
      knight:"Knight", awkward:"Awkward", c:"C", w:"W", smallL:"Small L",
      edges:"Edges only", adj:"Adjacent corner swap", diag:"Diagonal swap" },
    classicSub:"Your own 3×3 cube", monstroSub:"54 funny monsters", sudoSub:"Digits 1 to 9",
    challenge:"CHALLENGE", challengeSub:"Match the face against the clock",
    faceTile:"SOLO", faceTileSub:"Match the face against the clock",
    motifs:"PATTERNS", motifsSub:"Letters and shapes in two colours",
    ctxMotifs:"Copy the shape shown onto your cube",
    reverseTile:"REVERSE", reverseTileSub:"Beat the countdown",
    duel:"DUEL", duelSub:"1 vs 1 · 5 rounds",
    blind:"BLIND", blindSub:"Memorize it, then rebuild it blind",
    chrono:"CUBE TIMER", chronoSub:"Full solve",
    splitRace:"60S SPLIT RACE", splitRaceSub:"Step-by-step timed solve",
    splitRaceTagline:"Complete the solve step by step. You have 60 seconds of solving time in total.",
    splitRaceScramble:"Scramble", splitRaceNewScramble:"🔀 New scramble",
    stgCross:"White cross", stgFirstLayer:"White corners", stgF2l:"Middle layer", stgOll:"Yellow cross", stgPll:"Finish",
    srReadyOf:"Stage {n} of 5", srReadyHint:"Get ready: the clock starts when you press GO.", srNextIs:"{s}", srBudgetLeft:"Time left",
    srQuitTitle:"Quit the race?", srQuitYes:"Yes, quit", srQuitNo:"No, keep going",
    srSteps:"The 5 stages of the race", srGoal:"Target", srRecord:"Record", srTip:"Your tip", srTipTxt:"Your slowest stage: {s}.", srTipNone:"Do one race: I'll tell you where you lose the most time.",
    srTrain:"Train on this stage", srShare:"How your race splits", srStats:"My stats",
    drWeak:"Weak spot", drNew:"New", drMethod:"Review the method", drDaily:"Today's goal: {n} attempts", drDailyDone:"🎉 Today's goal reached!",
    drSumBests:"Sum of records", drStagesDone:"Stages done", drLast:"Last 5 attempts",
    splitRaceTimeLeft:"Time left", splitRaceCurrentSplit:"Current split",
    splitRaceComplete:"COMPLETE", splitRaceStageDone:"✓",
    splitRacePB:"PB", splitRaceVsPB:"vs PB", splitRaceTotalUsed:"Total used",
    splitRaceAnalyze:"🔍 ANALYZE", splitRaceNextStage:"NEXT STAGE →", splitRaceSeeResults:"SEE RESULTS 🏁",
    splitRaceAnalysisTitle:"ANALYSIS", splitRaceCurrent:"Current", splitRaceAverage:"Average",
    splitRaceDiffPB:"Difference vs PB", splitRaceShare:"Share of total time", splitRaceNewPB:"🏆 NEW PB!",
    splitRaceRunComplete:"RUN COMPLETE 🏁", splitRaceSplits:"Splits", splitRaceTotal:"TOTAL",
    splitRaceBestSplit:"Best split", splitRaceLongestPhase:"Longest phase",
    splitRaceShareOf:"share of total", splitRaceBestTotal:"Best total",
    splitRaceRetry:"↻ Play again", splitRaceNewScrambleBtn:"🔀 New scramble", splitRaceExit:"← Exit",
    splitRaceTimeOut:"⏰ TIME OUT", splitRaceLastCompleted:"Last completed stage",
    splitRaceNotCompleted:"Not completed", splitRaceExitConfirm:"Exit the current run? Your progress will be lost.",
    splitRaceCtxReady:"Scramble your cube, then press GO", splitRaceCtxSolving:"Solve this stage, then tap the screen",
    splitRaceRuns:"Runs", splitRaceCompletedRuns:"Completed",
    drillTitle:"Stage training", drillSub:"Isolate one stage and drill it",
    drillHint:"Scramble your cube and press GO. Solve it up to the end of this stage, then tap the screen.",
    drillPB:"PB", drillReps:"Reps", drillWarmup:"warm-up", drillCtxWarmup:"Solve this stage to continue",
    drillSessionReps:"This session", drillAvg5:"Avg 5", drillNext:"↻ New rep", drillRanking:"Ranking",
    drillProgress:"Progress", drillProgressSub:"Every stage, your best times",
    drillSumBests:"Sum of best times", drillWeakest:"Needs work", drillTotalReps:"Total reps",
    hcDrill:"TRAINING", hcDrillSub:"Isolate a stage and improve",
    solveurTitle:"Cube solver", corrTitle:"Twisted corner fixer", corrBig1:"TWISTED", corrBig2:"CORNER FIXER", corrSub:"Scan your cube: it shows which corner to twist", corrBtn:"OPEN",
    daily:"DAILY CHALLENGE", dailyDone:"Done in", dailyTodo:"Same face for everyone · 1 timed try",
    dailyLocked:"🔒 Today's challenge is done!", dailyOnce:"One try per day — come back tomorrow for a new face 🌙",
    dailyNext:"Next challenge in", dailyDoneShort:"Done ✓",
    spaceStart:"⌨️ Spacebar = start", spaceStop:"⌨️ or spacebar",
    tapAnywhere:"👆 Tap the screen to stop",
    record:"Best", games:"Games", streak:"Streak",
    face:"⏱️ Face", reverse:"⏳ Reverse", blindMode:"🙈 Blind",
    instTitle:"Install the app on your phone", instSub:"Your progress and records stay safe, and the app opens in one tap.",
    instBtn:"📲 Install the app", instHow:"How to install it?",
    instIos:["1. Tap the Share button ⬆️ at the bottom of Safari (top on iPad).","2. Scroll and choose \"Add to Home Screen\".","3. Tap \"Add\": the RUR'U' icon shows up with your other apps."],
    instAndroid:["1. Tap the ⋮ menu at the top right of Chrome.","2. Choose \"Install app\" (or \"Add to Home screen\").","3. Confirm: the RUR'U' icon shows up with your other apps."],
    tapHalf:"Tap your side when your cube is done",
    dateLoc:"en-GB", tutoShort:"Tutorial", go:"🚀 GO!", replay:"↻ Replay", menu:"← Home", chronoPickCube:"PICK YOUR CUBE",
    tapGrid:"👆 Tap the screen to stop",
    tapCube:"👆 Tap the screen when solved",
    cubeReady:"Full solve timer", cubePlay:"Solve your whole cube!", cubeDone:"Well done! 🎉",
    timeUp:"⏰ Time's up!", success:"✓ Done!", newRecord:"⭐ NEW RECORD!",
    objectives:"🎖️ Goals", obj:["Under 60s","Under 45s","Under 30s","Under 15s"],
    objHint:"Beat your time and unlock the tiers!",
    shareBtn:"Share my result", shareCopy:"Copy image", shareCopied:"Copied ✓", shareSaveImg:"Save",
    shareImgCopied:"Image and text copied: paste them into your message. If only the image shows up, tap \"Copy text and link\" and paste that too.",
    shareCopyTxt:"🔗 Copy text and app link", shareTxtCopied:"Text and link copied: paste them into your message.",
    shareText:"I solved the RUR'U' daily challenge in {t}! 🧩 Your turn:",
    shareHint:"Your result is shared as an image. The caption is copied — just paste it.",
    shareSaved:"Image saved and text copied. Post it wherever you like!",
    yourTime:"Your time",
    cardSolvedIn:"I solved today's challenge in", cardBeatMe:"Your turn: beat my time!", cardScan:"Scan to play", cardFree:"Free · no download",
    objShort:["< 60s","< 45s","< 30s","< 15s"],
    seeMore:"See more", seeLess:"Collapse", bestTime:"Best time",
    prepCube:"Get your cube ready",
    timesEvol:"📈 Times evolution", lastGames:"🕐 Last games",
    chartHint:"🎮 Play at least 2 games to see your curve!",
    duelRules:["Each player scrambles the other's cube","At GO, the app shows a face","Match it as fast as you can","Tap I'M DONE when ready","Wrong face? Tap the player's time → +30s 😈","Fastest over 5 rounds wins!"],
    round:"Round", iDone:"I'M DONE", wins:"wins!", tie:"🤝 Tie!",
    finalScore:"🏁 Final score", nextRound:"Next round →",
    wins:"WINS!", whoDuels:"Who's duelling?", duelSub2:"Pick the two players for this duel.",
    playerOne:"Player 1", playerTwo:"Player 2", startDuel:"Start the duel",
    p1Wins:"🏆 P1 WINS!", p2Wins:"🏆 P2 WINS!", revenge:"↻ Rematch!", total:"TOT",
    shopTitle:"OUR CUBES", soloName:"Monstro Solo", soloDesc:"Sturdy · kids & families",
    duoName:"Monstro Duo", duoDesc:"2 cubes · Duel mode",
    collectorName:"Magnetic Collector", collectorDesc:"Premium · metal box · cubers",
    orderBtn:"🛒 Order on rurucube.com",
    shopCardTitle:"Play with our cubes!",
    shopCardText:"The app works with any 3×3 cube — but for even more fun, discover Monstrocube and Sudocube, available on our website.",
    // Onboarding & help
    obTitle:"Welcome to RUR'U'!", obSub:"The speed game for your 3×3 cube",
    obSteps:[
      {icon:"🎲",title:"Pick your cube",desc:"Your classic 3×3 cube, or our Monstro and Sudo cubes."},
      {icon:"📱",title:"The app shows a face",desc:"A 9-cell grid, randomly generated — always reproducible on a real cube."},
      {icon:"⚡",title:"Match it fast!",desc:"Turn your cube to get the same face, then tap the grid to stop the timer."},
      {icon:"🏆",title:"Beat your records",desc:"Solo, in a duel with a friend, or with the daily challenge."},
    ],
    obStart:"GO!", obSkip:"Skip",
    howTo:"❓ How to play", howToTitle:"How to play",
    whoPlays:"Who's playing?", profilesSub:"Everyone keeps their own records and daily challenge.",
    changePlayer:"change", addProfile:"Add a player", createProfile:"Create",
    firstName:"First name", confirmDel:"Delete", cancel:"Cancel",
    profilesFoot:"Profiles are stored on this device only.",
    tabMe:"Me", tabFamily:"👨‍👩‍👧 Family",
    famNobody:"Nobody has played this mode yet.",
    famFoot:"Each player's best time, per universe. The crown goes to the fastest.",
    progressTitle:"My progress", progressSub:"all modes",
    progGames:"games", progModes:"modes played", progBest:"best time",
    progPlay:"game", progPlays:"games", progNever:"Never played — give it a go!",
    progAvg:"Average of last 5:", progWin:"win", progWins:"wins",
    progFoot:"Tap a mode to play it again. The curve shows your last 10 games: the lower it goes, the better you get.",
    myProgress:"📊 My progress",
    helpCardTitle:"How to play?", helpCardSub:"Discover the rules of the game",
    uBest:"Best time", uGames:"Games", uStreak:"Challenge days", uSeeProgress:"See my progress",
    uGroupSolo:"Solo against the clock", uGroupDuo:"Two players", uGroupDisc:"Discover", uNew:"New",
    uNextDaily:"New challenge in {h} h {m} min", uDailyTodo:"To do today",
    hcResume:"CONTINUE", hcNames:{monstro:"Monstrocube",classic:"Classic",sudoku:"Sudocube",illusion:"Illusion",chess3d:"Chess Cube",sudocolor:"Sudocolour",sudomono:"Sudo Mono",savants:"Scientists",civi:"Civilisations",tuto:"Tutorial",chrono:"Chrono",splitrace:"60s Split Race",drills:"Training"}, hcChooseCube:"CHOOSE YOUR CUBE", hcDiscover:"INTERACTIVE CONTENT", hcPlay:"PLAY", hcConsult:"EXPLORE",
    hcTraining:"TRAINING",
    hcMonstroSub:"Have fun\nand improve", hcClassicSub:"Solve the face\nagainst the clock", hcSudoSub:"Logic\nand focus",
    hcTuto:"RUR'U' TUTORIAL", hcTutoSub:"Learn to play step by step", hcTutoBigTitle:"TUTORIALS", hcTutoBigSub:"Learn to solve the famous cube", hcTutoBigLine:"Step by step, even if you've never managed it", hcTutoBigBtn:"START",
    hcChrono:"RUR'U' TIMER", hcChronoSub:"Beat your records",
    hcSplitRace:"60S SPLIT RACE", hcSplitRaceSub:"Step-by-step timed solve",
    hcSavants:"RUR'U' SCIENCE", hcSavantsSub:"Discover science\nin a new way",
    hcCivi:"ANCIENT CIVILISATION", hcCiviSub:"Travel\nthrough time",
    hcShopText:"Discover the Monstrocube and the Sudocube on our site.",
    hcShopBtn:"Order on rurucube.com",
    hcTagline:"THINK · PLAY · IMPROVE",
    navHome:"Home", navTuto:"How to play", navProgress:"Progress",
    tutoIntro:"Grab your cube and follow the steps in order: every algorithm is animated in 3D, move by move.",
    tutoMeta:["8 steps","Beginner method","≈ 30 min"], tutoProgress:"{n} / 8 steps seen", tutoStart:"Start the tutorial", tutoContinue:"Continue: step {n}",
    tutoAllDone:"Watch the grand finale again", tutoGroups:["Before you start","The white layer","The middle layer","The yellow layer"],
    tutoFormulas:"All the algorithms", tutoFormulasSub:"One page to revise, cube in hand",
    tutoBadgeOn:"I solved my cube!", tutoBadgeOnSub:"Badge unlocked by finishing the grand finale.", tutoBadgeShare:"Share my badge",
    tutoBadgeOff:"Badge to unlock", tutoBadgeOffSub:"Finish the grand finale in step 8 to earn your badge.",
    tutoBadgeMsg:"🏆 I learned to solve the Rubik's Cube with the RUR'U' app! Try it too:", tutoCopied:"Copied!",
    tutoStuck:"Stuck with your cube?", tutoStuckSub:"The solver gives you the solution, move by move.", tutoSeen:"seen", tutoDoneTag:"done", tutoProgressDone:"{n} / 8 steps done",
    tutoStepOf:"Step {n} of {total}", tutoVideo:"The video", cdTitle:"The 3D demo", tutoTapCube:"Tap a cube to watch the algorithm in action, move by move.", tutoReplay:"Replay", finTitle:"The 3D finale", finPlay:"Start the finale", finCorner:"Corner {n}", finBravo:"Cube solved!",
    finStart:"We start from the step 7 cube: corners in place but twisted. Tap Start!",
    finHold:"The corner to twist is in front of you, top right.",
    finTurn:"R' D' R D, again and again, until this corner's yellow is on top…",
    finEnd:"Yellow is on top! Finish the algorithm with the last D…",
    finU:"…then U: the next corner comes to the top right.",
    finDone:"Everything falls into place: well done, you solved the cube!", tutoPass:"Algorithm {n} of {t}", tutoPre:{"5.cotes":"Slowly turn the whole cube to put the 2 good edges at the back and on the left…", "5.opposees":"Turn the whole cube so one good edge is on the left (and the other on the right)…", "6.amis":"Find the corner already in place, and turn the whole cube to put it front right…"}, tutoThen:{"2.haut":"then turn D and do the algorithm again", "4.point":"then turn U so the line is horizontal, and do the line algorithm",
      "7.c1":"yellow is on top: then U, the next corner comes", "7.c2":"yellow is on top: then U, the next corner comes",
      "7.c3":"yellow is on top: then U, the next corner comes", "7.c4":"yellow is on top: then U… and everything falls into place!"}, cdEdge:"White-{c} edge", cdColors:{B:"blue",O:"orange",G:"green",R:"red"}, cdCaps:{scr:"Here is a scrambled cube: white on top, blue on the right. Tap ▶ to watch the cross being built.", rot:"Turn the whole cube so the {c} centre is on the right.", down:"Bring the edge down to the Down face (without breaking what is done).", align:"Turn the Down face until the edge sits just under the {c} centre.", bas:"The edge is under the {c} centre: half turn of the Right face.", milieu:"The edge is on the Right face: turn it up to the top.", retournee:"It is on top but flipped: do the algorithm.", ok:"This edge is already in place!", done:"The white cross is done! 🎉"}, cdPlay:"Watch", cdPause:"Pause", cdStep:"Next move", cdNew:"New scramble", cdCube:"cube", tutoPrev:"Previous", tutoNext:"Next step",
    tutoHold:"How to hold the cube", tutoGoal:"Your goal", tutoTurnMe:"↔ Spin it with your finger", tutoHow:"How to do it",
    tutoDoneBtn:"I've done this step!", tutoDoneOn:"Step done", tutoDoneUndo:"(tap to undo)", tutoNextIs:"Next:",
    tutoSlow:"Slow", tutoFast:"Normal", tutoPauseBtn:"Pause", tutoGoBtn:"Resume", tutoStepBtn:"Next move", tutoCases:"Possible cases", tutoPieces:"The pieces", tutoMoves:"Each face has a letter",
    tutoNotation:"en", tutoTryMoves:"Tap a letter: the cube does the move", tutoReset:"Reset",
    tutoNotaFr:"French version", tutoNotaEn:"English version", tutoPrimeTxt:"turn the other way", tutoHalfTxt:"half turn (180°)",
    tutoFaceNames:{ R:"right face", L:"left face", U:"up face", D:"down face", F:"front face", B:"back face" },
    tutoSteps:[
      { goal:"Know the 3 kinds of pieces and each face's letter.",
        cases:{ edges:{title:"Edges", text:"Pieces with 2 colours, in the middle of the cube's edges. There are 12."},
                corners:{title:"Corners", text:"Pieces with 3 colours, in the corners. There are 8."},
                centers:{title:"Centres", text:"Pieces with 1 colour, in the middle of each face. There are 6. They never move: they set their face's colour. White is opposite yellow, orange opposite red, green opposite blue."} },
        moves:[["R","Right"],["L","Left"],["U","Up (top)"],["D","Down (bottom)"],["F","Front (facing you)"],["B","Back"]],
        notes:["A letter alone = a quarter turn clockwise, as you look straight at that face. Always keep the cube facing you during an algorithm."] },
      { hold:"White centre on the Up face (U).",
        goal:"A white cross on top, each cross edge matching the centre colour on the side.",
        intro:["Do the edges in this order: blue, orange, green, red.","Keep white on top. Bring the white-blue edge down to the Down face (D), then turn D until it sits right under the blue centre. Hold the cube with the blue centre on the right (R)."],
        cases:{ bas:{title:"The edge is under the blue centre", text:"Turn the Right face (R) until the edge reaches the top, above the blue centre."},
                milieu:{title:"The edge is on the Right face", text:"Same thing: turn R until it reaches the top."},
                retournee:{title:"It's on top, but flipped", text:"The white faces the side: do this algorithm, blue centre still on the right."} },
        tips:["If the edge is right, turn the cube to put the orange centre on the right and repeat. When your cross looks like the goal, go to step 3!"] },
      { hold:"The white cross on the Up face (U).",
        goal:"The whole white face, with the top row of each side in the right colour.",
        intro:["Corners have one white side and 2 other colours. If the corner is on the Down face (D), turn D until it is right under its spot (front right). It then looks like one of the first 3 cases."],
        cases:{ droite:{title:"White faces right", text:"Do the algorithm once."},
                dessous:{title:"White faces down", text:"Do the algorithm 3 times."},
                devant:{title:"White faces you", text:"Do the algorithm 5 times."},
                haut:{title:"The corner is on top, wrong", text:"Take it down to the Down face with this algorithm, then turn D to put it under its spot."} },
        tips:["In short: repeat the algorithm until the corner is right. Do the same for all 4 white corners, and a third of the cube is done!"] },
      { hold:"Flip the cube: the finished white face is now Down (D).",
        goal:"The first two layers: the white and the middle row.",
        intro:["Turn the Up face (U) until the front colour of a top edge (with no yellow) matches the centre below it: that makes a vertical line.","The colour on top of that edge tells you which way it must go."],
        cases:{ droite:{title:"The edge must go right", text:"Here the top is red and the red centre is on the right."},
                gauche:{title:"The edge must go left", text:"Here the top is orange and the orange centre is on the left."},
                coincee:{title:"An edge is in the middle, but wrong", text:"Do either algorithm: it comes back up, then place it as usual."} },
        tips:["Keep going until the 4 middle edges are in place: two thirds done!"] },
      { hold:"Yellow on the Up face (U).",
        goal:"A yellow cross on top. The edges' sides don't need to match yet.",
        intro:["Look at the top and find the pattern that looks like your cube. If you already have the cross, go to the next step."],
        cases:{ point:{title:"Just the yellow centre", text:"Do this algorithm, then compare again with the next two cases."},
                L:{title:"An L-shape", text:"Hold the L-shape at the top left, as here, then do the algorithm."},
                ligne:{title:"A line", text:"Hold the line horizontal, as here, then do the algorithm."} },
        tips:["Tip: you can learn just one algorithm, the line one (F R U R' U' F'), and use it in all 3 cases. Before each try, hold the L at the top left or the line horizontal, then do the algorithm again. It takes 1 try for the line, 2 for the L and 3 for the dot."] },
      { hold:"The yellow cross on the Up face (U). Watch the cube's orientation closely so you don't waste time!",
        goal:"The yellow cross, each edge matching the centre colour on the side.",
        intro:["Turn U until 2 edges line up with their centre. Two cases are possible."],
        cases:{ cotes:{title:"2 neighbouring edges are right", text:"Put them at the back and left (cube seen from behind here), then do the chair: he stands up (R), walks far away (U U), his chair falls (R'), he comes back (U'), picks it up (R), steps on it (U'), sits down (R'). Then just U'."},
                opposees:{title:"2 opposite edges are right", text:"Do the chair once: you land on the case above."} } },
      { hold:"The aligned yellow cross on top (U).",
        goal:"Each corner in its spot: its 3 colours match the centres around it, even if twisted.",
        intro:["Put a corner already in its spot front right, as here."],
        cases:{ amis:{title:"The friends technique", text:"His friends on the left go up (L'), he visits them (U), his friends on the right go up (R), he visits them (U'), the left ones come down (L), he says goodbye (U), the right ones come down (R'), and he goes home (U'). Repeat until all 4 corners are in their spot."} },
        tips:["If no corner is in its spot at the start, do the friends once from anywhere: one will be right."] },
      { hold:"Yellow on top (U). The corner to twist is always in front of you, top right.",
        goal:"The solved cube! It's the same algorithm as for bringing up the white corners (step 3): R' D' R D.",
        intro:["1. Hold the cube facing you, with the corner to twist at the top right.",
               "2. Do R' D' R D, again and again, until that corner's yellow is on top (2 or 4 times).",
               "3. As soon as the yellow shows on top, finish the algorithm right to the final D, then do U: the next corner comes to the top right.",
               "4. Repeat R' D' R D for every corner, without ever rotating the whole cube.",
               "Here's a full example, corner by corner:"],
        cases:{ c1:{title:"1st corner: 4 times, then U", text:"Yellow faces you: algorithm × 4, then U."},
                c2:{title:"2nd corner: 4 times, then U", text:"U shifted the top layer by one step: the red row moved to the front, and the corner we just finished is top left (yellow on top). That's normal, everything lines up with the centres at the end! The corner to twist is top right, yellow facing you: algorithm × 4."},
                c3:{title:"3rd corner: 2 times, then U", text:"Yellow faces right: algorithm × 2, then U."},
                c4:{title:"4th corner: 2 times, then U", text:"After this last corner everything comes back: the cube is solved!"} },
        tips:["After the first corner the cube looks very scrambled. Don't worry, carry on: it all comes back once the 4 corners are done. Never rotate the whole cube between algorithms!",
              "Advanced tip: instead of doing the algorithm 4 times, do its reverse twice: D' R' D R.",
              "Well done, you solved your cube! Now practise to get faster."] },
    ],
    tutoSoon:"Coming soon", tutoSoonLong:"This video is coming very soon. Check back in a future update!",
    tutoChapters:[
      { t:"Get to know your cube", s:"The pieces and the move letters" },
      { t:"The white cross", s:"White on top, edges lined up" },
      { t:"The white corners", s:"Finish the white layer" },
      { t:"The middle layer", s:"White goes to the bottom" },
      { t:"The yellow cross", s:"Top layer, step 1" },
      { t:"The aligned yellow cross", s:"The chair technique" },
      { t:"Corners in place", s:"The friends technique" },
      { t:"Twist the yellow corners", s:"One corner at a time · the last step" },
    ],
    themeLight:"Light theme", themeDark:"Dark theme",
    civiComingTitle:"Coming soon!", civiComingSub:"We're carefully building this new world. Check back soon to discover Ancient Civilisation.",
    htGeneral:"The idea", htGeneralTxt:"The app shows you a cube face. Reproduce it on your physical cube as fast as you can. The timer stops when you tap the grid. Four modes await below.",
    htFace:"🎯 Solo", htFaceTxt:"Match the face shown as fast as you can. The timer stops the moment you tap the grid. Simple, fast, perfect for beating your record.",
    htReverse:"⏳ Reverse", htReverseTxt:"Same idea, in reverse: pick a time limit (60/45/30/15/5 s) and match the face before it runs out.",
    htDuel:"⚔️ Duel", htDuelTxt:"2 players, 5 rounds. Lay the phone between you. Each scrambles the other's cube. At GO, match the face. First done taps I'M DONE. Wrong face? Tap the player's time → +30 s penalty 😈. Lowest total wins.",
    htBlind:"🙈 Blind", htBlindTxt:"Memorize the face before it vanishes behind a veil, then rebuild it from memory. Choose your memorizing time, from 2 to 8 seconds.",
    htChrono:"🧩 Cube Timer", htChronoTxt:"Time your full cube solve, from scramble to the last piece. 3-second countdown before go. Available on all 3 cubes: Monstro, Classic and Sudo.",
    htDaily:"🗓️ Daily challenge", htDailyTxt:"The same face for every player in the world today. One timed try per day — compare with your friends!",
    htTip:"💡 Tip", htTipTxt:"You don't need to know how to solve the cube! Just match the face shown. Perfect for beginners.",
    gotIt:"Got it",
    // Contextual hints
    ctxReady:"Get your cube ready and press GO",
    ctxPlaying:"Match this face on your cube",
    ctxReverse:"Match it before time runs out!",
    ctxBlindReady:"Memorize fast, the face is about to vanish!",
    ctxBlindMemo:"Memorize the face before it disappears...",
    ctxBlindHidden:"Recreate it from memory, tap when done!",
    ctxDuelReady:"Scramble your cubes, then press GO",
    ctxDuelPlaying:"Match the face — first done taps their button",
    ctxDuelDone:"Check the faces. Wrong face? Tap the time → +30 s",
    ctxChronoReady:"Scrambled cube in hand? Press GO for the countdown",
    ctxDailyReady:"One try today. Ready?",
    step:"Step", nextStep:"Next →",
    savants:"THE SCIENTISTS BOX", savantsSub:"6 geniuses · 48 symbols",
    savantsIntro:"Each face of the cube is embodied by a genius surrounded by 8 symbols. Tap a card to open it, then tap a symbol to discover its meaning — and the portrait in the center to learn more about the genius.",
    symbols:"symbols", seeOnSite:"🌐 See on rurucube.com",
    discTotal:"{n} / {t} symbols discovered", discQuizDone:"{n} / {t} quizzes passed", discSeen:"{n} / {t} discovered",
    discQuizBtn:"Quiz", discQuizSub:"4 questions to test yourself", disc3d:"3D cube", discBioMore:"Read the full profile",
    discQImg:"Which symbol stands for “{x}”?", discQName:"What is this symbol called?",
    discGood:"Well done, that's right!", discBad:"Wrong! It was:", discNext:"Next question", discSeeScore:"See my score",
    discResult:"Your score: {n} / 4", discStar:"⭐ Quiz passed! You earned the star.", discAlmost:"You need 3 right answers for the star. Try again!",
    discRetry:"Play again", discBack:"Back", discPrev:"Previous", discNextSym:"Next",
    discShopTitle:"The real cube", discShopSub:"To play with as a family, for real", discShopBtn:"rurucube.com",
    savantsTile:"KNOWLEDGE", savantsTileSub:"Decode the 6 faces of the geniuses",
    civi:"Ancient Civilisation", tuto:"Tutorial", civiSub:"6 civilisations, 8 symbols each", civiIntro:"🌍 Each civilisation hides 8 symbols carved in stone. Tap a card to open it, then tap a symbol to discover its meaning — and the emblem in the center to learn more about the civilisation.", kidsLabel:"🧒 Kid", teenLabel:"🎓 Teen & Adult", ageToggleHint:"Choose your reading level: short and simple definitions for kids, full ones for teens and adults.",
    savantsTapHint:"Tap a symbol to reveal its definition",
    bioBirth:"Born", bioDeath:"Died", bioPath:"Path", bioVision:"Vision",
    chooseGame:"Choose your universe", switchCube:"Switch cube",
    uni1:"Focus & Speed", uni1Sub:"Three cubes, one timer",
    uni2:"Focus & Learning", uni2Sub:"Learn while you play",
    uni3:"Learn & Improve", uni3Sub:"Get to grips with your cube, then track your progress",
    speedFace:"SPEED FACE", speedFaceSub:"Play with your own 3×3 cube",
    scienceCube:"THE SCIENCE CUBE", scienceCubeSub:"6 geniuses · 48 symbols to explore",
    nudge:"Loving this? Monstrocube makes it even more fun 🟢",
    nudgeBtn:"Discover →",
  },
  de: {
    slogan:"Ordnung aus dem Chaos",
    chooseCube:"Dein Würfel", chooseMode:"Deine Herausforderung",
    classic:"Klassik", monstro:"Monstro", sudo:"Sudo",
    illusion:"Illusion", illusionSub:"Muster, die das Auge täuschen",
    hcIllusionSub:"Wahrnehmung\nund Konzentration",
    hcChess3dSub:"Komplett lösen\nZeit, Duell & 3D",
    sudocolor:"RUR'U' Sudofarbe", sudocolorSub:"9 verschiedene Farben auf jeder Seite", hcSudocolorSub:"Komplett lösen\nZeit, Duell & 3D",
    sudocolorRuleTitle:"🎨 Der RUR'U' Sudofarbe-Würfel", sudocolorRule:"Jedes Teil des Würfels hat eine einzige Farbe, mit seinem eigenen Symbol. Wie bei einem Sudoku zeigt jede gelöste Seite 9 verschiedene Farben, jede an ihrem Platz. Der Würfel ist gelöst, wenn alle 6 Seiten genau wie bei einem neuen Würfel aussehen, Mitten eingeschlossen und aufrecht.",
    chesscube:"RUR'U' Chess", chesscubeSub:"Eine riesige Schachfigur auf jeder Seite",
    chesscubeRuleTitle:"♞ Der RUR'U' Chess-Würfel", chesscubeRule:"Jede Seite trägt eine große Schachfigur (Springer, König, Dame, Läufer, Turm, Bauer). Der Würfel ist gelöst, wenn alle 6 Bilder vollständig und aufrecht sind, Mittelsteine inklusive. Hier löst du ihn komplett: Zeitmessung, Countdown, Duell oder 3D-Würfel.",
    sudomono:"Sudocube Mono", sudomonoSub:"Das gleiche Muster auf allen 6 Seiten", hcSudomonoSub:"Komplett lösen\nZeit & Duell",
    sudomonoRuleTitle:"🔢 Der Sudocube Mono", sudomonoRule:"Alle 6 Seiten tragen das gleiche Muster. Der Würfel ist gelöst, wenn jede Seite die Ziffern 1 bis 9 der Reihe nach zeigt, alle aufrecht. Hier löst du ihn komplett: Zeitmessung, Countdown, Duell oder 3D-Würfel.",
    revChronoTile:"REVERSE-TIMER", revChronoSub:"Löse den ganzen Würfel, bevor die Zeit abläuft", revChronoPick:"Zeitlimit",
    revChronoReady:"Verdrehe deinen Würfel, wähle dein Zeitlimit und tippe auf GO", revChronoLeft:"verbleibend",
    revChronoFail:"Zeit abgelaufen!", revChronoWin:"Rechtzeitig gelöst!", revChronoWins:"Erfolge",
    duelSolveSub:"Komplett lösen · 1 gegen 1", ctxDuelSolve:"Löst eure Würfel! Tippe auf deinen Knopf, sobald deiner gelöst ist",
    duelSolveRules:["Jeder verdreht den Würfel des anderen","Bei GO löst du deinen ganzen Würfel","Tippe auf FERTIG, sobald dein Würfel gelöst ist","Nicht wirklich gelöst? Tippe auf die Zeit des Spielers → +30 s 😈","Die schnellste Gesamtzeit nach 3 Runden gewinnt!"],
    sudo3dTitle:"SUDOCUBE 3D",
    cube3dTitle:"KLASSIK 3D", cube3dTile:"3D-WÜRFEL", cube3dSub:"Mit dem Finger auf dem Bildschirm lösen",
    duelSolveTile:"LÖSE-DUELL", knowSolveTitle:"Den Würfel lösen", knowChronoSub:"Komplettlösung auf Zeit",
    randomScrambleTitle:"Verdrehen", randomScramble:"Verdrehe deinen Würfel ganz nach Lust und Laune: Du musst keiner Verdreh-Folge folgen.",
    ch3Move:"Zug", ch3Moves:"Züge", ch3Solved:"Gelöst", ch3Mixed:"Verdreht", ch3Win:"Bravo, Würfel gelöst!",
    ch3Loading:"3D-Würfel wird geladen…", ch3Error:"Der 3D-Würfel konnte nicht geladen werden. Prüfe deine Internetverbindung und öffne die Seite dann erneut.",
    ch3Hint:"Wische auf dem Würfel, um eine Ebene zu drehen · daneben wischen, um ihn anzuschauen",
    ch3Scramble:"Verdrehen", ch3Undo:"Zurück", ch3Reset:"Neu", ch3Flip:"Umdrehen", ch3Recenter:"Zentrieren", ch3Left:"Würfel nach links drehen", ch3Right:"Würfel nach rechts drehen", ch3Up:"Würfel nach oben kippen", ch3Down:"Würfel nach unten kippen",
    hcAlgosSub:"F2L, OLL, PLL\nAnfänger oder komplett",
    alTitle:"ALGOS", alSub:"Alle CFOP-Algorithmen, mit einem Schema für jeden Fall.",
    alSimple:"Anfänger", alSimpleSub:"24 Algos · 2-Look", alAdv:"Fortgeschritten", alAdvSub:"119 Algos · komplett",
    alCases:"Fälle", alLearned:"gelernt", alIsLearned:"Gelernt!", alMarkLearned:"Als gelernt markieren", alAlt:"ALTERNATIVE",
    alNotation:"So liest du die Notation",
    alNotationRows:[["R","Rechte Seite eine Vierteldrehung nach oben drehen"],["R'","Apostroph = gleiche Seite, andere Richtung"],["R2","2 = halbe Drehung"],["U · D · L · F · B","Oben · unten · links · vorne · hinten"],["r · f","Kleinbuchstabe = die Seite UND die mittlere Scheibe zusammen"],["M","Mittlere Scheibe, gedreht wie L"],["x · y","Den ganzen Würfel drehen (x wie R, y wie U)"]],
    alHold:"Halte den Würfel mit Gelb oben und Grün vorne, genau wie im Schema. Drehe bei Bedarf die obere Seite (U), um den Fall zu finden.",
    alHoldF2l:"Gelb oben, Grün vorne: Das Paar gehört in den Platz vorne rechts. Graue Felder sind egal.",
    alIntro_f2l:"F2L: Verbinde eine untere Ecke mit ihrer Kante, um die ersten zwei Ebenen fertigzustellen.",
    alIntro_oll:"OLL: Richte die letzte Ebene aus, bis die ganze obere Seite gelb ist.",
    alIntro_pll:"PLL: Vertausche die oberen Steine, um den Würfel fertigzustellen. Die Pfeile zeigen, wohin jeder Stein kommt.",
    alF2lS1:"Direktes Einsetzen", alF2lS1n:"Das Paar ist schon gebildet: Eine Zugfolge setzt es ein.",
    alF2lS2:"Paare bilden", alF2lS2n:"Die häufigsten Fälle: Bilde das Paar oben und setze es dann ein.",
    alOllS1:"Schritt 1 · gelbes Kreuz", alOllS1n:"Schau nur auf die Kanten: Punkt, kleines L oder Linie. Graue Ecken sind egal.",
    alOllS2:"Schritt 2 · gelbe Seite", alOllS2n:"Das Kreuz steht: Zähle die gelben Ecken und wähle einen dieser 7 Fälle.",
    alPllS1:"Schritt 1 · Ecken", alPllS1n:"Suche „Scheinwerfer“ (2 gleiche Ecken auf einer Seite): Lege sie nach links und mache die T-Perm. Keine Scheinwerfer: Y-Perm.",
    alPllS2:"Schritt 2 · Kanten", alPllS2n:"Die Ecken sitzen: Es bleiben nur 4 Kanten-Fälle.",
    alE_point:"Punkt", alE_L:"Kleines L", alE_ligne:"Linie", alPhares:"Scheinwerfer", alNoeud:"Fliege", alPhares2:"Scheinwerfer links", alDiag:"Diagonale",
    alGroups:{ basic:"Direktes Einsetzen", topTop:"Ecke und Kante oben", cornerDown:"Ecke unten", edgeDown:"Kante im Platz", inSlot:"Beide im Platz",
      ocll:"Kreuz schon fertig", corners:"Ecken schon ausgerichtet", dot:"Punkt", line:"Linie", t:"T", p:"P", square:"Quadrat", lightning:"Blitz", fish:"Fisch",
      knight:"Springer", awkward:"Knifflig", c:"C", w:"W", smallL:"Kleines L",
      edges:"Nur Kanten", adj:"Benachbarte Ecken tauschen", diag:"Diagonal tauschen" },
    classicSub:"Dein eigener 3×3-Würfel", monstroSub:"54 lustige Monster", sudoSub:"Ziffern 1 bis 9",
    challenge:"HERAUSFORDERUNG", challengeSub:"Bilde die Seite gegen die Uhr nach",
    faceTile:"SOLO", faceTileSub:"Bilde die Seite gegen die Uhr nach",
    motifs:"MUSTER", motifsSub:"Buchstaben und Formen in zwei Farben",
    ctxMotifs:"Bilde die gezeigte Form auf deinem Würfel nach",
    reverseTile:"REVERSE", reverseTileSub:"Schlag den Countdown",
    duel:"DUELL", duelSub:"1 gegen 1 · 5 Runden",
    blind:"BLIND", blindSub:"Merk sie dir und bau sie blind nach",
    chrono:"WÜRFEL-TIMER", chronoSub:"Komplettlösung",
    splitRace:"60S SPLIT RACE", splitRaceSub:"Lösen in Etappen auf Zeit",
    splitRaceTagline:"Löse den Würfel Etappe für Etappe. Du hast insgesamt 60 Sekunden Lösezeit.",
    splitRaceScramble:"Verdrehen", splitRaceNewScramble:"🔀 Neu verdrehen",
    stgCross:"Weißes Kreuz", stgFirstLayer:"Weiße Ecken", stgF2l:"Mittlere Ebene", stgOll:"Gelbes Kreuz", stgPll:"Abschluss",
    srReadyOf:"Etappe {n} von 5", srReadyHint:"Mach dich bereit: Die Uhr startet, wenn du GO drückst.", srNextIs:"{s}", srBudgetLeft:"Restzeit",
    srQuitTitle:"Rennen abbrechen?", srQuitYes:"Ja, abbrechen", srQuitNo:"Nein, weiter",
    srSteps:"Die 5 Etappen des Rennens", srGoal:"Ziel", srRecord:"Rekord", srTip:"Dein Tipp", srTipTxt:"Deine langsamste Etappe: {s}.", srTipNone:"Mach ein Rennen: Ich sage dir, wo du am meisten Zeit verlierst.",
    srTrain:"Diese Etappe trainieren", srShare:"So verteilt sich dein Rennen", srStats:"Meine Statistik",
    drWeak:"Schwachstelle", drNew:"Neu", drMethod:"Methode ansehen", drDaily:"Ziel heute: {n} Versuche", drDailyDone:"🎉 Tagesziel erreicht!",
    drSumBests:"Summe der Rekorde", drStagesDone:"Geübte Etappen", drLast:"Letzte 5 Versuche",
    splitRaceTimeLeft:"Restzeit", splitRaceCurrentSplit:"Aktuelle Etappe",
    splitRaceComplete:"FERTIG", splitRaceStageDone:"✓",
    splitRacePB:"PB", splitRaceVsPB:"vs. PB", splitRaceTotalUsed:"Verbraucht",
    splitRaceAnalyze:"🔍 ANALYSE", splitRaceNextStage:"NÄCHSTE ETAPPE →", splitRaceSeeResults:"ERGEBNIS 🏁",
    splitRaceAnalysisTitle:"ANALYSE", splitRaceCurrent:"Aktuell", splitRaceAverage:"Durchschnitt",
    splitRaceDiffPB:"Abstand zum PB", splitRaceShare:"Anteil an der Gesamtzeit", splitRaceNewPB:"🏆 NEUER PB!",
    splitRaceRunComplete:"RENNEN FERTIG 🏁", splitRaceSplits:"Etappen", splitRaceTotal:"GESAMT",
    splitRaceBestSplit:"Beste Etappe", splitRaceLongestPhase:"Längste Phase",
    splitRaceShareOf:"der Gesamtzeit", splitRaceBestTotal:"Beste Gesamtzeit",
    splitRaceRetry:"↻ Nochmal", splitRaceNewScrambleBtn:"🔀 Neu verdrehen", splitRaceExit:"← Verlassen",
    splitRaceTimeOut:"⏰ ZEIT ABGELAUFEN", splitRaceLastCompleted:"Letzte geschaffte Etappe",
    splitRaceNotCompleted:"Nicht geschafft", splitRaceExitConfirm:"Das laufende Rennen verlassen? Dein Fortschritt geht verloren.",
    splitRaceCtxReady:"Verdrehe deinen Würfel und drücke GO", splitRaceCtxSolving:"Löse diese Etappe und tippe dann auf den Bildschirm",
    splitRaceRuns:"Rennen", splitRaceCompletedRuns:"Geschafft",
    drillTitle:"Etappen-Training", drillSub:"Eine Etappe herausgreifen und üben",
    drillHint:"Verdrehe deinen Würfel und drücke GO. Löse ihn bis zum Ende dieser Etappe und tippe dann auf den Bildschirm.",
    drillPB:"PB", drillReps:"Versuche", drillWarmup:"Aufwärmen", drillCtxWarmup:"Löse diese Etappe, um weiterzumachen",
    drillSessionReps:"Diese Runde", drillAvg5:"Ø 5", drillNext:"↻ Neuer Versuch", drillRanking:"Rangliste",
    drillProgress:"Fortschritt", drillProgressSub:"Alle Etappen, deine besten Zeiten",
    drillSumBests:"Summe der Bestzeiten", drillWeakest:"Üben!", drillTotalReps:"Versuche gesamt",
    hcDrill:"TRAINING", hcDrillSub:"Eine Etappe üben und besser werden",
    solveurTitle:"Würfel-Löser", corrTitle:"Verdrehte Ecke finden", corrBig1:"VERDREHTE", corrBig2:"ECKE FINDEN", corrSub:"Scanne deinen Würfel: Er zeigt dir die Ecke zum Drehen", corrBtn:"ÖFFNEN",
    daily:"TAGES-CHALLENGE", dailyDone:"Geschafft in", dailyTodo:"Gleiche Seite für alle · 1 Versuch auf Zeit",
    dailyLocked:"🔒 Die Challenge von heute ist erledigt!", dailyOnce:"Ein Versuch pro Tag — komm morgen für eine neue Seite wieder 🌙",
    dailyNext:"Nächste Challenge in", dailyDoneShort:"Erledigt ✓",
    spaceStart:"⌨️ Leertaste = Start", spaceStop:"⌨️ oder Leertaste",
    tapAnywhere:"👆 Tippe auf den Bildschirm zum Stoppen",
    record:"Rekord", games:"Spiele", streak:"Serie",
    face:"⏱️ Seite", reverse:"⏳ Reverse", blindMode:"🙈 Blind",
    instTitle:"Installiere die App auf deinem Handy", instSub:"Deine Fortschritte und Rekorde bleiben gespeichert, und die App öffnet sich mit einem Tipp.",
    instBtn:"📲 App installieren", instHow:"Wie installiere ich sie?",
    instIos:["1. Tippe unten in Safari auf Teilen ⬆️ (oben auf dem iPad).","2. Scrolle und wähle „Zum Home-Bildschirm“.","3. Tippe auf „Hinzufügen“: Das RUR'U'-Symbol erscheint bei deinen anderen Apps."],
    instAndroid:["1. Tippe oben rechts in Chrome auf das Menü ⋮.","2. Wähle „App installieren“ (oder „Zum Startbildschirm hinzufügen“).","3. Bestätige: Das RUR'U'-Symbol erscheint bei deinen anderen Apps."],
    tapHalf:"Tippe auf deine Seite, wenn dein Würfel fertig ist",
    dateLoc:"de-DE", tutoShort:"Tutorial", go:"🚀 GO!", replay:"↻ Nochmal", menu:"← Start", chronoPickCube:"WÄHLE DEINEN WÜRFEL",
    tapGrid:"👆 Tippe auf den Bildschirm zum Stoppen",
    tapCube:"👆 Tippe auf den Bildschirm, wenn er gelöst ist",
    cubeReady:"Timer für die Komplettlösung", cubePlay:"Löse deinen ganzen Würfel!", cubeDone:"Bravo! 🎉",
    timeUp:"⏰ Zeit abgelaufen!", success:"✓ Geschafft!", newRecord:"⭐ NEUER REKORD!",
    objectives:"🎖️ Ziele", obj:["Unter 60 s","Unter 45 s","Unter 30 s","Unter 15 s"],
    objHint:"Schlag deine Zeit und schalte die Stufen frei!",
    shareBtn:"Mein Ergebnis teilen", shareCopy:"Bild kopieren", shareCopied:"Kopiert ✓", shareSaveImg:"Speichern",
    shareImgCopied:"Bild und Text kopiert: Füge sie in deine Nachricht ein. Wenn nur das Bild erscheint, tippe auf „Text und Link kopieren“ und füge das auch ein.",
    shareCopyTxt:"🔗 Text und App-Link kopieren", shareTxtCopied:"Text und Link kopiert: Füge sie in deine Nachricht ein.",
    shareText:"Ich habe die RUR'U' Tages-Challenge in {t} geschafft! 🧩 Jetzt du:",
    shareHint:"Dein Ergebnis wird als Bild geteilt. Der Text ist kopiert — einfach einfügen.",
    shareSaved:"Bild gespeichert und Text kopiert. Poste es, wo du willst!",
    yourTime:"Deine Zeit",
    cardSolvedIn:"Ich habe die heutige Challenge geschafft in", cardBeatMe:"Jetzt du: Schlag meine Zeit!", cardScan:"Scannen und spielen", cardFree:"Kostenlos · ohne Download",
    objShort:["< 60 s","< 45 s","< 30 s","< 15 s"],
    seeMore:"Mehr anzeigen", seeLess:"Weniger", bestTime:"Bestzeit",
    prepCube:"Mach deinen Würfel bereit",
    timesEvol:"📈 Entwicklung der Zeiten", lastGames:"🕐 Letzte Spiele",
    chartHint:"🎮 Spiele mindestens 2 Partien, um deine Kurve zu sehen!",
    duelRules:["Jeder verdreht den Würfel des anderen","Bei GO zeigt die App eine Seite","Bildet sie so schnell wie möglich nach","Tippe auf FERTIG, wenn du so weit bist","Falsche Seite? Tippe auf die Zeit des Spielers → +30 s 😈","Der Schnellste nach 5 Runden gewinnt!"],
    round:"Runde", iDone:"FERTIG", wins:"gewinnt!", tie:"🤝 Unentschieden!",
    finalScore:"🏁 Endstand", nextRound:"Nächste Runde →",
    wins:"GEWINNT!", whoDuels:"Wer spielt das Duell?", duelSub2:"Wähle die zwei Spieler für dieses Duell.",
    playerOne:"Spieler 1", playerTwo:"Spieler 2", startDuel:"Duell starten",
    p1Wins:"🏆 S1 GEWINNT!", p2Wins:"🏆 S2 GEWINNT!", revenge:"↻ Revanche!", total:"GES",
    shopTitle:"UNSERE WÜRFEL", soloName:"Monstro Solo", soloDesc:"Robust · Kinder & Familien",
    duoName:"Monstro Duo", duoDesc:"2 Würfel · Duell-Modus",
    collectorName:"Magnet-Sammleredition", collectorDesc:"Premium · Metallbox · Cuber",
    orderBtn:"🛒 Auf rurucube.com bestellen",
    shopCardTitle:"Spiel mit unseren Würfeln!",
    shopCardText:"Die App funktioniert mit jedem 3×3-Würfel — für noch mehr Spaß entdecke Monstrocube und Sudocube auf unserer Website.",
    // Onboarding & help
    obTitle:"Willkommen bei RUR'U'!", obSub:"Das Geschwindigkeitsspiel für deinen 3×3-Würfel",
    obSteps:[
      {icon:"🎲",title:"Wähle deinen Würfel",desc:"Dein klassischer 3×3-Würfel oder unsere Monstro- und Sudo-Würfel."},
      {icon:"📱",title:"Die App zeigt eine Seite",desc:"Ein Raster aus 9 Feldern, zufällig erzeugt — immer auf einem echten Würfel machbar."},
      {icon:"⚡",title:"Bilde sie schnell nach!",desc:"Drehe deinen Würfel, bis du die gleiche Seite hast, und tippe dann, um die Uhr zu stoppen."},
      {icon:"🏆",title:"Schlag deine Rekorde",desc:"Allein, im Duell mit Freunden oder in der Tages-Challenge."},
    ],
    obStart:"LOS!", obSkip:"Überspringen",
    howTo:"❓ So wird gespielt", howToTitle:"So wird gespielt",
    whoPlays:"Wer spielt?", profilesSub:"Jeder behält seine eigenen Rekorde und seine Tages-Challenge.",
    changePlayer:"wechseln", addProfile:"Spieler hinzufügen", createProfile:"Erstellen",
    firstName:"Vorname", confirmDel:"Löschen", cancel:"Abbrechen",
    profilesFoot:"Die Profile werden nur auf diesem Gerät gespeichert.",
    tabMe:"Ich", tabFamily:"👨‍👩‍👧 Familie",
    famNobody:"Niemand hat diesen Modus bisher gespielt.",
    famFoot:"Die Bestzeit jedes Spielers, pro Welt. Die Krone geht an den Schnellsten.",
    progressTitle:"Mein Fortschritt", progressSub:"alle Modi",
    progGames:"Spiele", progModes:"gespielte Modi", progBest:"Bestzeit",
    progPlay:"Spiel", progPlays:"Spiele", progNever:"Noch nie gespielt — probier es aus!",
    progAvg:"Schnitt der letzten 5:", progWin:"Sieg", progWins:"Siege",
    progFoot:"Tippe auf einen Modus, um ihn erneut zu spielen. Die Kurve zeigt deine letzten 10 Spiele: Je tiefer sie geht, desto besser wirst du.",
    myProgress:"📊 Mein Fortschritt",
    helpCardTitle:"So wird gespielt?", helpCardSub:"Entdecke die Spielregeln",
    uBest:"Bestzeit", uGames:"Spiele", uStreak:"Challenge-Tage", uSeeProgress:"Meinen Fortschritt ansehen",
    uGroupSolo:"Allein gegen die Uhr", uGroupDuo:"Zu zweit", uGroupDisc:"Entdecken", uNew:"Neu",
    uNextDaily:"Neue Challenge in {h} Std. {m} Min.", uDailyTodo:"Heute zu tun",
    hcResume:"WEITERSPIELEN", hcNames:{monstro:"Monstrocube",classic:"Klassik",sudoku:"Sudocube",illusion:"Illusion",chess3d:"Chess Cube",sudocolor:"Sudofarbe",sudomono:"Sudo Mono",savants:"Wissenschaftler",civi:"Zivilisationen",tuto:"Tutorial",chrono:"Timer",splitrace:"60s Split Race",drills:"Training"}, hcChooseCube:"WÄHLE DEINEN WÜRFEL", hcDiscover:"INTERAKTIVE INHALTE", hcPlay:"SPIELEN", hcConsult:"ENTDECKEN",
    hcTraining:"TRAINING",
    hcMonstroSub:"Spaß haben\nund besser werden", hcClassicSub:"Die Seite\ngegen die Uhr lösen", hcSudoSub:"Logik\nund Konzentration",
    hcTuto:"RUR'U' TUTORIAL", hcTutoSub:"Schritt für Schritt spielen lernen", hcTutoBigTitle:"TUTORIALS", hcTutoBigSub:"Lerne, den berühmten Würfel zu lösen", hcTutoBigLine:"Schritt für Schritt, auch wenn du es nie geschafft hast", hcTutoBigBtn:"LOS GEHT'S",
    hcChrono:"RUR'U' TIMER", hcChronoSub:"Schlag deine Rekorde",
    hcSplitRace:"60S SPLIT RACE", hcSplitRaceSub:"Lösen in Etappen auf Zeit",
    hcSavants:"RUR'U' WISSENSCHAFT", hcSavantsSub:"Wissenschaft\nneu entdecken",
    hcCivi:"ALTE ZIVILISATIONEN", hcCiviSub:"Eine Reise\ndurch die Zeit",
    hcShopText:"Entdecke den Monstrocube und den Sudocube auf unserer Website.",
    hcShopBtn:"Auf rurucube.com bestellen",
    hcTagline:"DENKEN · SPIELEN · BESSER WERDEN",
    navHome:"Start", navTuto:"So wird gespielt", navProgress:"Fortschritt",
    tutoIntro:"Nimm deinen Würfel und folge den Schritten der Reihe nach: Jeder Algorithmus ist in 3D animiert, Zug für Zug.",
    tutoMeta:["8 Schritte","Anfänger-Methode","≈ 30 Min."], tutoProgress:"{n} / 8 Schritte angesehen", tutoStart:"Tutorial starten", tutoContinue:"Weiter: Schritt {n}",
    tutoAllDone:"Das große Finale nochmal ansehen", tutoGroups:["Vor dem Start","Die weiße Ebene","Die mittlere Ebene","Die gelbe Ebene"],
    tutoFormulas:"Alle Algorithmen", tutoFormulasSub:"Eine Seite zum Wiederholen, Würfel in der Hand",
    tutoBadgeOn:"Ich habe meinen Würfel gelöst!", tutoBadgeOnSub:"Abzeichen freigeschaltet durch das große Finale.", tutoBadgeShare:"Mein Abzeichen teilen",
    tutoBadgeOff:"Abzeichen freischalten", tutoBadgeOffSub:"Schließe das große Finale in Schritt 8 ab, um dein Abzeichen zu bekommen.",
    tutoBadgeMsg:"🏆 Ich habe mit der RUR'U'-App gelernt, den Zauberwürfel zu lösen! Probier es auch:", tutoCopied:"Kopiert!",
    tutoStuck:"Kommst du mit deinem Würfel nicht weiter?", tutoStuckSub:"Der Löser zeigt dir die Lösung, Zug für Zug.", tutoSeen:"angesehen", tutoDoneTag:"erledigt", tutoProgressDone:"{n} / 8 Schritte erledigt",
    tutoStepOf:"Schritt {n} von {total}", tutoVideo:"Das Video", cdTitle:"Die 3D-Demo", tutoTapCube:"Tippe auf einen Würfel, um den Algorithmus in Aktion zu sehen, Zug für Zug.", tutoReplay:"Nochmal", finTitle:"Das 3D-Finale", finPlay:"Finale starten", finCorner:"Ecke {n}", finBravo:"Würfel gelöst!",
    finStart:"Wir starten mit dem Würfel aus Schritt 7: Ecken am richtigen Platz, aber verdreht. Tippe auf Starten!",
    finHold:"Die zu drehende Ecke ist vor dir, oben rechts.",
    finTurn:"R' D' R D, immer wieder, bis das Gelb dieser Ecke oben ist…",
    finEnd:"Gelb ist oben! Beende den Algorithmus mit dem letzten D…",
    finU:"…dann U: Die nächste Ecke kommt nach oben rechts.",
    finDone:"Alles fügt sich zusammen: Bravo, du hast den Würfel gelöst!", tutoPass:"Algorithmus {n} von {t}", tutoPre:{"5.cotes":"Drehe den ganzen Würfel langsam, bis die 2 richtigen Kanten hinten und links sind…", "5.opposees":"Drehe den ganzen Würfel, bis eine richtige Kante links ist (und die andere rechts)…", "6.amis":"Finde die Ecke, die schon richtig sitzt, und drehe den ganzen Würfel, bis sie vorne rechts ist…"}, tutoThen:{"2.haut":"dann D drehen und den Algorithmus wiederholen", "4.point":"dann U drehen, bis die Linie waagerecht ist, und den Linien-Algorithmus machen",
      "7.c1":"Gelb ist oben: dann U, die nächste Ecke kommt", "7.c2":"Gelb ist oben: dann U, die nächste Ecke kommt",
      "7.c3":"Gelb ist oben: dann U, die nächste Ecke kommt", "7.c4":"Gelb ist oben: dann U… und alles fügt sich zusammen!"}, cdEdge:"Kante Weiß-{c}", cdColors:{B:"Blau",O:"Orange",G:"Grün",R:"Rot"}, cdCaps:{scr:"Hier ist ein verdrehter Würfel: Weiß oben, Blau rechts. Tippe auf ▶, um zu sehen, wie das Kreuz entsteht.", rot:"Drehe den ganzen Würfel, bis der Mittelstein {c} rechts ist.", down:"Bringe die Kante auf die untere Seite (ohne Fertiges zu zerstören).", align:"Drehe die untere Seite, bis die Kante genau unter dem Mittelstein {c} ist.", bas:"Die Kante ist unter dem Mittelstein {c}: halbe Drehung der rechten Seite.", milieu:"Die Kante ist auf der rechten Seite: Drehe sie nach oben.", retournee:"Sie ist oben, aber verkehrt herum: Mach den Algorithmus.", ok:"Diese Kante sitzt schon richtig!", done:"Das weiße Kreuz ist fertig! 🎉"}, cdPlay:"Ansehen", cdPause:"Pause", cdStep:"Nächster Zug", cdNew:"Neu verdrehen", cdCube:"Würfel", tutoPrev:"Zurück", tutoNext:"Nächster Schritt",
    tutoHold:"So hältst du den Würfel", tutoGoal:"Dein Ziel", tutoTurnMe:"↔ Dreh ihn mit dem Finger", tutoHow:"So geht's",
    tutoDoneBtn:"Ich habe diesen Schritt geschafft!", tutoDoneOn:"Schritt geschafft", tutoDoneUndo:"(tippen zum Rückgängigmachen)", tutoNextIs:"Als Nächstes:",
    tutoSlow:"Langsam", tutoFast:"Normal", tutoPauseBtn:"Pause", tutoGoBtn:"Weiter", tutoStepBtn:"Nächster Zug", tutoCases:"Mögliche Fälle", tutoPieces:"Die Steine", tutoMoves:"Jede Seite hat einen Buchstaben",
    tutoNotation:"en", tutoTryMoves:"Tippe auf einen Buchstaben: Der Würfel macht den Zug", tutoReset:"Zurücksetzen",
    tutoNotaFr:"Französische Version", tutoNotaEn:"Internationale Version", tutoPrimeTxt:"in die andere Richtung drehen", tutoHalfTxt:"halbe Drehung (180°)",
    tutoFaceNames:{ R:"rechte Seite", L:"linke Seite", U:"obere Seite", D:"untere Seite", F:"vordere Seite", B:"hintere Seite" },
    tutoSteps:[
      { goal:"Die 3 Arten von Steinen und den Buchstaben jeder Seite kennen.",
        cases:{ edges:{title:"Kanten", text:"Steine mit 2 Farben, in der Mitte der Würfelkanten. Es gibt 12 davon."},
                corners:{title:"Ecken", text:"Steine mit 3 Farben, in den Ecken. Es gibt 8 davon."},
                centers:{title:"Mittelsteine", text:"Steine mit 1 Farbe, in der Mitte jeder Seite. Es gibt 6 davon. Sie bewegen sich nie: Sie bestimmen die Farbe ihrer Seite. Weiß liegt Gelb gegenüber, Orange liegt Rot gegenüber, Grün liegt Blau gegenüber."} },
        moves:[["R","Rechts"],["L","Links"],["U","Oben"],["D","Unten"],["F","Vorne (zu dir)"],["B","Hinten"]],
        notes:["Ein Buchstabe allein = eine Vierteldrehung im Uhrzeigersinn, wenn du direkt auf diese Seite schaust. Halte den Würfel während eines Algorithmus immer zu dir gerichtet."] },
      { hold:"Weißer Mittelstein auf der oberen Seite (U).",
        goal:"Ein weißes Kreuz oben, jede Kreuzkante passt zur Farbe des seitlichen Mittelsteins.",
        intro:["Mach die Kanten in dieser Reihenfolge: Blau, Orange, Grün, Rot.","Lass Weiß oben. Bringe die Kante Weiß-Blau auf die untere Seite (D) und drehe D, bis sie genau unter dem blauen Mittelstein ist. Halte den Würfel mit dem blauen Mittelstein rechts (R)."],
        cases:{ bas:{title:"Die Kante ist unter dem blauen Mittelstein", text:"Drehe die rechte Seite (R), bis die Kante oben über dem blauen Mittelstein ankommt."},
                milieu:{title:"Die Kante ist auf der rechten Seite", text:"Genauso: Drehe R, bis sie oben ankommt."},
                retournee:{title:"Sie ist oben, aber verkehrt herum", text:"Das Weiß zeigt zur Seite: Mach diesen Algorithmus, blauer Mittelstein weiter rechts."} },
        tips:["Wenn die Kante richtig ist, drehe den Würfel, bis der orange Mittelstein rechts ist, und wiederhole. Wenn dein Kreuz wie das Ziel aussieht, geht es zu Schritt 3!"] },
      { hold:"Das weiße Kreuz auf der oberen Seite (U).",
        goal:"Die ganze weiße Seite, und die obere Reihe jeder Seite in der richtigen Farbe.",
        intro:["Ecken haben eine weiße Seite und 2 andere Farben. Wenn die Ecke auf der unteren Seite (D) ist, drehe D, bis sie genau unter ihrem Platz ist (vorne rechts). Dann sieht sie aus wie einer der ersten 3 Fälle."],
        cases:{ droite:{title:"Weiß zeigt nach rechts", text:"Mach den Algorithmus einmal."},
                dessous:{title:"Weiß zeigt nach unten", text:"Mach den Algorithmus 3-mal."},
                devant:{title:"Weiß zeigt zu dir", text:"Mach den Algorithmus 5-mal."},
                haut:{title:"Die Ecke ist oben, aber falsch", text:"Bringe sie mit diesem Algorithmus auf die untere Seite und drehe D, bis sie unter ihrem Platz ist."} },
        tips:["Kurz gesagt: Wiederhole den Algorithmus, bis die Ecke richtig ist. Mach das für alle 4 weißen Ecken, und ein Drittel des Würfels ist fertig!"] },
      { hold:"Dreh den Würfel um: Die fertige weiße Seite ist jetzt unten (D).",
        goal:"Die ersten zwei Ebenen: das Weiß und die mittlere Reihe.",
        intro:["Drehe die obere Seite (U), bis die vordere Farbe einer oberen Kante (ohne Gelb) zum Mittelstein darunter passt: Das ergibt eine senkrechte Linie.","Die Farbe oben auf dieser Kante sagt dir, in welche Richtung sie muss."],
        cases:{ droite:{title:"Die Kante muss nach rechts", text:"Hier ist oben Rot, und der rote Mittelstein ist rechts."},
                gauche:{title:"Die Kante muss nach links", text:"Hier ist oben Orange, und der orange Mittelstein ist links."},
                coincee:{title:"Eine Kante ist in der Mitte, aber falsch", text:"Mach einen der beiden Algorithmen: Sie kommt wieder hoch, dann setzt du sie wie gewohnt ein."} },
        tips:["Mach weiter, bis die 4 mittleren Kanten sitzen: Zwei Drittel geschafft!"] },
      { hold:"Gelb auf der oberen Seite (U).",
        goal:"Ein gelbes Kreuz oben. Die Seiten der Kanten müssen noch nicht passen.",
        intro:["Schau auf die obere Seite und finde das Bild, das wie dein Würfel aussieht. Wenn du das Kreuz schon hast, geh zum nächsten Schritt."],
        cases:{ point:{title:"Nur der gelbe Mittelstein", text:"Mach diesen Algorithmus und vergleiche dann wieder mit den nächsten zwei Fällen."},
                L:{title:"Ein L", text:"Halte das L oben links wie hier und mach dann den Algorithmus."},
                ligne:{title:"Eine Linie", text:"Halte die Linie waagerecht wie hier und mach dann den Algorithmus."} },
        tips:["Tipp: Du kannst nur einen Algorithmus lernen, den der Linie (F R U R' U' F'), und ihn in allen 3 Fällen benutzen. Halte vor jedem Versuch das L oben links oder die Linie waagerecht und mach den Algorithmus erneut. Es braucht 1 Versuch für die Linie, 2 für das L und 3 für den Punkt."] },
      { hold:"Das gelbe Kreuz auf der oberen Seite (U). Achte gut auf die Ausrichtung des Würfels, um keine Zeit zu verlieren!",
        goal:"Das gelbe Kreuz, jede Kante passt zur Farbe des seitlichen Mittelsteins.",
        intro:["Drehe U, bis 2 Kanten zu ihrem Mittelstein passen. Zwei Fälle sind möglich."],
        cases:{ cotes:{title:"2 benachbarte Kanten stimmen", text:"Lege sie nach hinten und links (Würfel hier von hinten gesehen) und mach dann den Stuhl: Er steht auf (R), geht weit weg (U U), sein Stuhl fällt um (R'), er kommt zurück (U'), hebt ihn auf (R), steigt darauf (U'), setzt sich (R'). Dann nur noch U'."},
                opposees:{title:"2 gegenüberliegende Kanten stimmen", text:"Mach den Stuhl einmal: Du landest im Fall darüber."} } },
      { hold:"Das ausgerichtete gelbe Kreuz oben (U).",
        goal:"Jede Ecke an ihrem Platz: Ihre 3 Farben passen zu den Mittelsteinen drumherum, auch wenn sie verdreht ist.",
        intro:["Lege eine Ecke, die schon an ihrem Platz ist, nach vorne rechts, wie hier."],
        cases:{ amis:{title:"Die Freunde-Technik", text:"Seine Freunde links gehen hoch (L'), er besucht sie (U), seine Freunde rechts gehen hoch (R), er besucht sie (U'), die linken kommen runter (L), er sagt tschüss (U), die rechten kommen runter (R'), und er geht nach Hause (U'). Wiederhole, bis alle 4 Ecken an ihrem Platz sind."} },
        tips:["Wenn am Anfang keine Ecke an ihrem Platz ist, mach die Freunde einmal von irgendwo: Dann stimmt eine."] },
      { hold:"Gelb oben (U). Die zu drehende Ecke ist immer vor dir, oben rechts.",
        goal:"Der gelöste Würfel! Es ist derselbe Algorithmus wie zum Hochholen der weißen Ecken (Schritt 3): R' D' R D.",
        intro:["1. Halte den Würfel zu dir, mit der zu drehenden Ecke oben rechts.",
               "2. Mach R' D' R D, immer wieder, bis das Gelb dieser Ecke oben ist (2- oder 4-mal).",
               "3. Sobald das Gelb oben erscheint, beende den Algorithmus bis zum letzten D und mach dann U: Die nächste Ecke kommt nach oben rechts.",
               "4. Wiederhole R' D' R D für jede Ecke, ohne den ganzen Würfel jemals zu drehen.",
               "Hier ein ganzes Beispiel, Ecke für Ecke:"],
        cases:{ c1:{title:"1. Ecke: 4-mal, dann U", text:"Gelb zeigt zu dir: Algorithmus × 4, dann U."},
                c2:{title:"2. Ecke: 4-mal, dann U", text:"U hat die obere Ebene um einen Schritt verschoben: Die rote Reihe ist nach vorne gewandert, und die gerade fertige Ecke ist oben links (Gelb oben). Das ist normal, am Ende passt alles zu den Mittelsteinen! Die zu drehende Ecke ist oben rechts, Gelb zeigt zu dir: Algorithmus × 4."},
                c3:{title:"3. Ecke: 2-mal, dann U", text:"Gelb zeigt nach rechts: Algorithmus × 2, dann U."},
                c4:{title:"4. Ecke: 2-mal, dann U", text:"Nach dieser letzten Ecke kommt alles zurück: Der Würfel ist gelöst!"} },
        tips:["Nach der ersten Ecke sieht der Würfel sehr durcheinander aus. Keine Sorge, mach weiter: Alles kommt zurück, sobald die 4 Ecken fertig sind. Drehe zwischen den Algorithmen nie den ganzen Würfel!",
              "Profi-Tipp: Statt den Algorithmus 4-mal zu machen, mach zweimal seine Umkehrung: D' R' D R.",
              "Bravo, du hast deinen Würfel gelöst! Jetzt übe, um schneller zu werden."] },
    ],
    tutoSoon:"Bald verfügbar", tutoSoonLong:"Dieses Video kommt sehr bald. Schau bei einem nächsten Update wieder vorbei!",
    tutoChapters:[
      { t:"Lerne deinen Würfel kennen", s:"Die Steine und die Zug-Buchstaben" },
      { t:"Das weiße Kreuz", s:"Weiß oben, Kanten ausgerichtet" },
      { t:"Die weißen Ecken", s:"Die weiße Ebene fertigstellen" },
      { t:"Die mittlere Ebene", s:"Weiß kommt nach unten" },
      { t:"Das gelbe Kreuz", s:"Obere Ebene, Schritt 1" },
      { t:"Das ausgerichtete gelbe Kreuz", s:"Die Stuhl-Technik" },
      { t:"Ecken an ihren Platz", s:"Die Freunde-Technik" },
      { t:"Die gelben Ecken drehen", s:"Eine Ecke nach der anderen · der letzte Schritt" },
    ],
    themeLight:"Helles Design", themeDark:"Dunkles Design",
    civiComingTitle:"Bald verfügbar!", civiComingSub:"Wir bauen diese neue Welt mit viel Sorgfalt. Schau bald wieder vorbei, um die Alten Zivilisationen zu entdecken.",
    htGeneral:"Die Idee", htGeneralTxt:"Die App zeigt dir eine Würfelseite. Bilde sie so schnell wie möglich auf deinem echten Würfel nach. Die Uhr stoppt, wenn du auf den Bildschirm tippst.",
    htFace:"🎯 Solo", htFaceTxt:"Bilde die gezeigte Seite so schnell wie möglich nach. Die Uhr stoppt, sobald du tippst. Einfach, schnell, perfekt, um deinen Rekord zu schlagen.",
    htReverse:"⏳ Reverse", htReverseTxt:"Die gleiche Idee, umgekehrt: Wähle ein Zeitlimit (60/45/30/15/5 s) und bilde die Seite nach, bevor es abläuft.",
    htDuel:"⚔️ Duell", htDuelTxt:"2 Spieler, 5 Runden. Legt das Handy zwischen euch. Jeder verdreht den Würfel des anderen. Bei GO bildet ihr die Seite nach. Wer zuerst fertig ist, tippt auf FERTIG. Falsche Seite? Tippe auf die Zeit des Spielers → +30 s Strafe 😈. Die kleinste Gesamtzeit gewinnt.",
    htBlind:"🙈 Blind", htBlindTxt:"Merk dir die Seite, bevor sie hinter einem Schleier verschwindet, und bau sie dann aus dem Gedächtnis nach. Wähle deine Merkzeit, von 2 bis 8 Sekunden.",
    htChrono:"🧩 Würfel-Timer", htChronoTxt:"Miss die Zeit für das komplette Lösen deines Würfels, vom Verdrehen bis zum letzten Stein. 3 Sekunden Countdown vor dem Start.",
    htDaily:"🗓️ Tages-Challenge", htDailyTxt:"Heute die gleiche Seite für alle Spieler der Welt. Ein Versuch auf Zeit pro Tag — vergleiche dich mit deinen Freunden!",
    htTip:"💡 Tipp", htTipTxt:"Du musst den Würfel nicht lösen können! Bilde einfach die gezeigte Seite nach. Perfekt für Anfänger.",
    gotIt:"Verstanden",
    // Contextual hints
    ctxReady:"Mach deinen Würfel bereit und drücke GO",
    ctxPlaying:"Bilde diese Seite auf deinem Würfel nach",
    ctxReverse:"Bilde sie nach, bevor die Zeit abläuft!",
    ctxBlindReady:"Merk sie dir schnell, die Seite verschwindet gleich!",
    ctxBlindMemo:"Merk dir die Seite, bevor sie verschwindet…",
    ctxBlindHidden:"Bau sie aus dem Gedächtnis nach und tippe, wenn du fertig bist!",
    ctxDuelReady:"Verdreht eure Würfel und drückt GO",
    ctxDuelPlaying:"Bildet die Seite nach — wer zuerst fertig ist, tippt auf seinen Knopf",
    ctxDuelDone:"Prüft die Seiten. Falsche Seite? Tippe auf die Zeit → +30 s",
    ctxChronoReady:"Verdrehter Würfel in der Hand? Drücke GO für den Countdown",
    ctxDailyReady:"Ein Versuch heute. Bereit?",
    step:"Schritt", nextStep:"Weiter →",
    savants:"DIE WISSENSCHAFTLER-BOX", savantsSub:"6 Genies · 48 Symbole",
    savantsIntro:"Jede Seite des Würfels gehört einem Genie, umgeben von 8 Symbolen. Tippe auf eine Karte, um sie zu öffnen, dann auf ein Symbol, um seine Bedeutung zu entdecken — und auf das Porträt in der Mitte, um mehr über das Genie zu erfahren.",
    symbols:"Symbole", seeOnSite:"🌐 Auf rurucube.com ansehen",
    discTotal:"{n} / {t} Symbole entdeckt", discQuizDone:"{n} / {t} Quiz bestanden", discSeen:"{n} / {t} entdeckt",
    discQuizBtn:"Quiz", discQuizSub:"4 Fragen, um dich zu testen", disc3d:"3D-Würfel", discBioMore:"Ganzes Profil lesen",
    discQImg:"Welches Symbol steht für „{x}“?", discQName:"Wie heißt dieses Symbol?",
    discGood:"Bravo, richtig!", discBad:"Falsch! Richtig war:", discNext:"Nächste Frage", discSeeScore:"Mein Ergebnis",
    discResult:"Dein Ergebnis: {n} / 4", discStar:"⭐ Quiz bestanden! Du hast den Stern gewonnen.", discAlmost:"Für den Stern brauchst du 3 richtige Antworten. Versuch es nochmal!",
    discRetry:"Nochmal spielen", discBack:"Zurück", discPrev:"Vorheriges", discNextSym:"Nächstes",
    discShopTitle:"Der echte Würfel", discShopSub:"Zum Spielen mit der Familie, ganz in echt", discShopBtn:"rurucube.com",
    savantsTile:"WISSEN", savantsTileSub:"Entschlüssle die 6 Seiten der Genies",
    civi:"Alte Zivilisationen", tuto:"Tutorial", civiSub:"6 Zivilisationen, je 8 Symbole", civiIntro:"🌍 Jede Zivilisation verbirgt 8 in Stein gemeißelte Symbole. Tippe auf eine Karte, um sie zu öffnen, dann auf ein Symbol, um seine Bedeutung zu entdecken — und auf das Emblem in der Mitte, um mehr über die Zivilisation zu erfahren.", kidsLabel:"🧒 Kind", teenLabel:"🎓 Jugendliche & Erwachsene", ageToggleHint:"Wähle deine Lesestufe: kurze, einfache Erklärungen für Kinder, ausführliche für Jugendliche und Erwachsene.",
    savantsTapHint:"Tippe auf ein Symbol, um seine Erklärung zu sehen",
    bioBirth:"Geboren", bioDeath:"Gestorben", bioPath:"Werdegang", bioVision:"Vision",
    chooseGame:"Wähle deine Welt", switchCube:"Würfel wechseln",
    uni1:"Konzentration & Tempo", uni1Sub:"Drei Würfel, eine Uhr",
    uni2:"Konzentration & Lernen", uni2Sub:"Lernen beim Spielen",
    uni3:"Lernen & Besser werden", uni3Sub:"Lerne deinen Würfel kennen und verfolge deinen Fortschritt",
    speedFace:"SPEED FACE", speedFaceSub:"Spiel mit deinem eigenen 3×3-Würfel",
    scienceCube:"DER WISSENSCHAFTSWÜRFEL", scienceCubeSub:"6 Genies · 48 Symbole zum Entdecken",
    nudge:"Gefällt es dir? Mit dem Monstrocube macht es noch mehr Spaß 🟢",
    nudgeBtn:"Entdecken →",
  },
  it: {"slogan": "L'ordine nato dal caos", "chooseCube": "Il tuo cubo", "chooseMode": "La tua sfida", "classic": "Classico", "monstro": "Monstro", "sudo": "Sudo", "illusion": "Illusion", "illusionSub": "Motivi che ingannano l'occhio", "hcIllusionSub": "Percezione\ne concentrazione", "hcChess3dSub": "Risoluzione completa\ncrono, duello e 3D", "sudocolor": "RUR'U' Sudocolore", "sudocolorSub": "9 colori diversi su ogni faccia", "hcSudocolorSub": "Risoluzione completa\ncrono, duello e 3D", "sudocolorRuleTitle": "🎨 Il cubo RUR'U' Sudocolore", "sudocolorRule": "Ogni pezzo del cubo è di un solo colore, con il suo simbolo. Come in un sudoku, ogni faccia risolta mostra 9 colori diversi, ognuno al suo posto. Il cubo è risolto quando tutte e 6 le facce sono esattamente come un cubo nuovo, centri compresi e dritti.", "chesscube": "RUR'U' Chess", "chesscubeSub": "Un pezzo degli scacchi gigante su ogni faccia", "chesscubeRuleTitle": "♞ Il cubo RUR'U' Chess", "chesscubeRule": "Ogni faccia porta un grande pezzo degli scacchi (cavallo, re, regina, alfiere, torre, pedone). Il cubo è risolto quando le 6 immagini sono complete e dritte, centri compresi. Qui lo risolvi tutto: cronometro, conto alla rovescia, duello o cubo 3D.", "sudomono": "Sudocube Mono", "sudomonoSub": "Lo stesso motivo su tutte e 6 le facce", "hcSudomonoSub": "Risoluzione completa\ncrono e duello", "sudomonoRuleTitle": "🔢 Il Sudocube Mono", "sudomonoRule": "Tutte e 6 le facce portano lo stesso motivo. Il cubo è risolto quando ogni faccia mostra le cifre da 1 a 9 in ordine, tutte dritte. Qui lo risolvi tutto: cronometro, conto alla rovescia, duello o cubo 3D.", "revChronoTile": "CRONO INVERSO", "revChronoSub": "Risolvi tutto il cubo prima che scada il tempo", "revChronoPick": "Tempo limite", "revChronoReady": "Mescola il cubo, scegli il tempo limite, poi tocca GO", "revChronoLeft": "tempo rimasto", "revChronoFail": "Tempo scaduto!", "revChronoWin": "Risolto in tempo!", "revChronoWins": "Successi", "duelSolveSub": "Risoluzione completa · 1 contro 1", "ctxDuelSolve": "Risolvete i vostri cubi! Tocca il tuo pulsante appena il tuo è risolto", "duelSolveRules": ["Ogni giocatore mescola il cubo dell'altro", "Al GO, risolvi tutto il tuo cubo", "Tocca HO FINITO appena il tuo cubo è risolto", "Non è davvero risolto? Tocca il tempo del giocatore → +30s 😈", "Vince il totale più veloce su 3 manche!"], "sudo3dTitle": "SUDOCUBE 3D", "cube3dTitle": "CLASSICO 3D", "cube3dTile": "CUBO 3D", "cube3dSub": "Risolvilo con il dito, sullo schermo", "duelSolveTile": "DUELLO RISOLUZIONE", "knowSolveTitle": "Risolvere il cubo", "knowChronoSub": "Risoluzione completa cronometrata", "randomScrambleTitle": "Mescolare", "randomScramble": "Mescola il cubo a caso, come vuoi: nessuna sequenza da seguire.", "ch3Move": "mossa", "ch3Moves": "mosse", "ch3Solved": "Risolto", "ch3Mixed": "Mescolato", "ch3Win": "Bravo, cubo risolto!", "ch3Loading": "Caricamento del cubo 3D…", "ch3Error": "Impossibile caricare il cubo 3D. Controlla la connessione internet, poi torna su questa pagina.", "ch3Hint": "Scorri sul cubo per girare uno strato · scorri accanto per guardarlo intorno", "ch3Scramble": "Mescola", "ch3Undo": "Annulla", "ch3Reset": "Ricomincia", "ch3Flip": "Capovolgi", "ch3Recenter": "Ricentra", "ch3Left": "Gira il cubo a sinistra", "ch3Right": "Gira il cubo a destra", "ch3Up": "Inclina il cubo in alto", "ch3Down": "Inclina il cubo in basso", "hcAlgosSub": "F2L, OLL, PLL\nprincipiante o completo", "alTitle": "ALGORITMI", "alSub": "Tutti gli algoritmi CFOP, con uno schema per ogni caso.", "alSimple": "Principiante", "alSimpleSub": "24 algoritmi · 2-look", "alAdv": "Avanzato", "alAdvSub": "119 algoritmi · completo", "alCases": "casi", "alLearned": "imparati", "alIsLearned": "Imparato!", "alMarkLearned": "Segna come imparato", "alAlt": "ALTERNATIVA", "alNotation": "Come leggere la notazione", "alNotationRows": [["R", "Gira la faccia destra di un quarto, verso l'alto"], ["R'", "Apostrofo = stessa faccia, nell'altro senso"], ["R2", "2 = mezzo giro"], ["U · D · L · F · B", "Sopra · sotto · sinistra · davanti · dietro"], ["r · f", "Minuscola = la faccia E lo strato centrale insieme"], ["M", "Strato centrale, girato come L"], ["x · y", "Ruota tutto il cubo (x come R, y come U)"]], "alHold": "Tieni il cubo con il giallo sopra e il verde davanti, esattamente come nello schema. Gira la faccia superiore (U) se serve per trovare il caso.", "alHoldF2l": "Giallo sopra, verde davanti: la coppia va nello slot davanti a destra. Gli adesivi grigi non contano.", "alIntro_f2l": "F2L: abbina un angolo in basso al suo spigolo per finire i primi due strati.", "alIntro_oll": "OLL: orienta l'ultimo strato perché tutta la faccia superiore sia gialla.", "alIntro_pll": "PLL: permuta i pezzi in alto per finire il cubo. Le frecce mostrano dove va ogni pezzo.", "alF2lS1": "Inserimenti diretti", "alF2lS1n": "La coppia è già formata: una sola sequenza la inserisce.", "alF2lS2": "Coppie da formare", "alF2lS2n": "I casi più frequenti: forma la coppia in alto, poi inseriscila.", "alOllS1": "Fase 1 · croce gialla", "alOllS1n": "Guarda solo gli spigoli: punto, piccola L o linea. Gli angoli grigi non contano.", "alOllS2": "Fase 2 · faccia gialla", "alOllS2n": "La croce è fatta: conta gli angoli gialli e scegli uno di questi 7 casi.", "alPllS1": "Fase 1 · angoli", "alPllS1n": "Cerca i “fari” (2 angoli uguali su un lato): mettili a sinistra e fai la T-perm. Niente fari: Y-perm.", "alPllS2": "Fase 2 · spigoli", "alPllS2n": "Gli angoli sono a posto: restano solo 4 casi di spigoli.", "alE_point": "Punto", "alE_L": "Piccola L", "alE_ligne": "Linea", "alPhares": "Fari", "alNoeud": "Papillon", "alPhares2": "Fari a sinistra", "alDiag": "Diagonale", "alGroups": {"basic": "Inserimenti diretti", "topTop": "Angolo e spigolo in alto", "cornerDown": "Angolo in basso", "edgeDown": "Spigolo nello slot", "inSlot": "Entrambi nello slot", "ocll": "Croce già fatta", "corners": "Angoli già orientati", "dot": "Punto", "line": "Linea", "t": "T", "p": "P", "square": "Quadrato", "lightning": "Fulmine", "fish": "Pesce", "knight": "Cavallo", "awkward": "Scomodi", "c": "C", "w": "W", "smallL": "Piccola L", "edges": "Solo spigoli", "adj": "Scambio di angoli adiacenti", "diag": "Scambio in diagonale"}, "classicSub": "Il tuo cubo 3×3", "monstroSub": "54 mostri buffi", "sudoSub": "Cifre da 1 a 9", "challenge": "SFIDA", "challengeSub": "Rifai la faccia contro il tempo", "faceTile": "SOLO", "faceTileSub": "Rifai la faccia contro il tempo", "motifs": "MOTIVI", "motifsSub": "Lettere e forme in due colori", "ctxMotifs": "Riproduci sul cubo la forma mostrata", "reverseTile": "REVERSE", "reverseTileSub": "Batti il conto alla rovescia", "duel": "DUELLO", "duelSub": "1 contro 1 · 5 manche", "blind": "ALLA CIECA", "blindSub": "Memorizzala, poi rifalla alla cieca", "chrono": "CRONO CUBO", "chronoSub": "Risoluzione completa", "splitRace": "CORSA A TAPPE 60S", "splitRaceSub": "Risoluzione cronometrata per tappe", "splitRaceTagline": "Completa la risoluzione tappa per tappa. Hai 60 secondi di risoluzione in tutto.", "splitRaceScramble": "Mescolata", "splitRaceNewScramble": "🔀 Nuova mescolata", "stgCross": "Croce bianca", "stgFirstLayer": "Angoli bianchi", "stgF2l": "Strato centrale", "stgOll": "Croce gialla", "stgPll": "Fine", "srReadyOf": "Tappa {n} di 5", "srReadyHint": "Preparati: il tempo parte quando premi GO.", "srNextIs": "{s}", "srBudgetLeft": "Tempo rimasto", "srQuitTitle": "Abbandonare la corsa?", "srQuitYes": "Sì, abbandono", "srQuitNo": "No, continuo", "srSteps": "Le 5 tappe della corsa", "srGoal": "Obiettivo", "srRecord": "Record", "srTip": "Il tuo consiglio", "srTipTxt": "La tua tappa più lenta: {s}.", "srTipNone": "Fai una corsa: ti dirò dove perdi più tempo.", "srTrain": "Allenati su questa tappa", "srShare": "Come si divide la tua corsa", "srStats": "Le mie statistiche", "drWeak": "Punto debole", "drNew": "Nuovo", "drMethod": "Rivedi il metodo", "drDaily": "Obiettivo di oggi: {n} tentativi", "drDailyDone": "🎉 Obiettivo di oggi raggiunto!", "drSumBests": "Somma dei record", "drStagesDone": "Tappe fatte", "drLast": "Ultimi 5 tentativi", "splitRaceTimeLeft": "Tempo rimasto", "splitRaceCurrentSplit": "Parziale attuale", "splitRaceComplete": "COMPLETATO", "splitRaceStageDone": "✓", "splitRacePB": "PB", "splitRaceVsPB": "vs PB", "splitRaceTotalUsed": "Totale usato", "splitRaceAnalyze": "🔍 ANALIZZA", "splitRaceNextStage": "TAPPA SUCCESSIVA →", "splitRaceSeeResults": "VEDI I RISULTATI 🏁", "splitRaceAnalysisTitle": "ANALISI", "splitRaceCurrent": "Attuale", "splitRaceAverage": "Media", "splitRaceDiffPB": "Differenza vs PB", "splitRaceShare": "Quota del tempo totale", "splitRaceNewPB": "🏆 NUOVO PB!", "splitRaceRunComplete": "CORSA COMPLETATA 🏁", "splitRaceSplits": "Parziali", "splitRaceTotal": "TOTALE", "splitRaceBestSplit": "Miglior parziale", "splitRaceLongestPhase": "Fase più lunga", "splitRaceShareOf": "del totale", "splitRaceBestTotal": "Miglior totale", "splitRaceRetry": "↻ Gioca ancora", "splitRaceNewScrambleBtn": "🔀 Nuova mescolata", "splitRaceExit": "← Esci", "splitRaceTimeOut": "⏰ TEMPO SCADUTO", "splitRaceLastCompleted": "Ultima tappa completata", "splitRaceNotCompleted": "Non completata", "splitRaceExitConfirm": "Uscire dalla corsa in corso? I tuoi progressi andranno persi.", "splitRaceCtxReady": "Mescola il cubo, poi premi GO", "splitRaceCtxSolving": "Risolvi questa tappa, poi tocca lo schermo", "splitRaceRuns": "Corse", "splitRaceCompletedRuns": "Completate", "drillTitle": "Allenamento per tappe", "drillSub": "Isola una tappa e allenala", "drillHint": "Mescola il cubo e premi GO. Risolvilo fino alla fine di questa tappa, poi tocca lo schermo.", "drillPB": "PB", "drillReps": "Ripetizioni", "drillWarmup": "riscaldamento", "drillCtxWarmup": "Risolvi questa tappa per continuare", "drillSessionReps": "Questa sessione", "drillAvg5": "Media 5", "drillNext": "↻ Nuova ripetizione", "drillRanking": "Classifica", "drillProgress": "Progressi", "drillProgressSub": "Ogni tappa, i tuoi tempi migliori", "drillSumBests": "Somma dei tempi migliori", "drillWeakest": "Da migliorare", "drillTotalReps": "Ripetizioni totali", "hcDrill": "ALLENAMENTO", "hcDrillSub": "Isola una tappa e migliora", "solveurTitle": "Risolutore di cubo", "corrTitle": "Correttore di angolo ruotato", "corrBig1": "CORRETTORE", "corrBig2": "DI ANGOLO RUOTATO", "corrSub": "Scansiona il cubo: ti mostra l'angolo da ruotare", "corrBtn": "APRI", "daily": "SFIDA DEL GIORNO", "dailyDone": "Fatto in", "dailyTodo": "Stessa faccia per tutti · 1 tentativo cronometrato", "dailyLocked": "🔒 La sfida di oggi è fatta!", "dailyOnce": "Un tentativo al giorno: torna domani per una nuova faccia 🌙", "dailyNext": "Prossima sfida tra", "dailyDoneShort": "Fatto ✓", "spaceStart": "⌨️ Barra spaziatrice = via", "spaceStop": "⌨️ o barra spaziatrice", "tapAnywhere": "👆 Tocca lo schermo per fermare", "record": "Record", "games": "Partite", "streak": "Serie", "face": "⏱️ Faccia", "reverse": "⏳ Reverse", "blindMode": "🙈 Alla cieca", "instTitle": "Installa l'app sul telefono", "instSub": "I tuoi progressi e record restano al sicuro, e l'app si apre con un tocco.", "instBtn": "📲 Installa l'app", "instHow": "Come installarla?", "instIos": ["1. Tocca il pulsante Condividi ⬆️ in basso in Safari (in alto su iPad).", "2. Scorri e scegli \"Aggiungi alla schermata Home\".", "3. Tocca \"Aggiungi\": l'icona RUR'U' compare con le altre app."], "instAndroid": ["1. Tocca il menu ⋮ in alto a destra in Chrome.", "2. Scegli \"Installa app\" (o \"Aggiungi a schermata Home\").", "3. Conferma: l'icona RUR'U' compare con le altre app."], "tapHalf": "Tocca il tuo lato quando il cubo è fatto", "dateLoc": "it-IT", "tutoShort": "Tutorial", "go": "🚀 VIA!", "replay": "↻ Rigioca", "menu": "← Home", "chronoPickCube": "SCEGLI IL TUO CUBO", "tapGrid": "👆 Tocca lo schermo per fermare", "tapCube": "👆 Tocca lo schermo quando è risolto", "cubeReady": "Crono risoluzione completa", "cubePlay": "Risolvi tutto il cubo!", "cubeDone": "Bravo! 🎉", "timeUp": "⏰ Tempo scaduto!", "success": "✓ Riuscito!", "newRecord": "⭐ NUOVO RECORD!", "objectives": "🎖️ Obiettivi", "obj": ["Sotto i 60s", "Sotto i 45s", "Sotto i 30s", "Sotto i 15s"], "objHint": "Batti il tuo tempo e sblocca i livelli!", "shareBtn": "Condividi il mio risultato", "shareCopy": "Copia l'immagine", "shareCopied": "Copiato ✓", "shareSaveImg": "Salva", "shareImgCopied": "Immagine e testo copiati: incollali nel tuo messaggio. Se compare solo l'immagine, tocca \"Copia testo e link\" e incolla anche quello.", "shareCopyTxt": "🔗 Copia testo e link dell'app", "shareTxtCopied": "Testo e link copiati: incollali nel tuo messaggio.", "shareText": "Ho risolto la sfida del giorno RUR'U' in {t}! 🧩 Tocca a te:", "shareHint": "Il tuo risultato si condivide come immagine. La didascalia è copiata: basta incollarla.", "shareSaved": "Immagine salvata e testo copiato. Pubblicala dove vuoi!", "yourTime": "Il tuo tempo", "cardSolvedIn": "Ho risolto la sfida di oggi in", "cardBeatMe": "Tocca a te: batti il mio tempo!", "cardScan": "Scansiona per giocare", "cardFree": "Gratis · senza download", "objShort": ["< 60s", "< 45s", "< 30s", "< 15s"], "seeMore": "Mostra di più", "seeLess": "Riduci", "bestTime": "Miglior tempo", "prepCube": "Prepara il tuo cubo", "timesEvol": "📈 Andamento dei tempi", "lastGames": "🕐 Ultime partite", "chartHint": "🎮 Gioca almeno 2 partite per vedere la tua curva!", "duelRules": ["Ogni giocatore mescola il cubo dell'altro", "Al VIA, l'app mostra una faccia", "Rifalla il più in fretta possibile", "Tocca HO FINITO quando sei pronto", "Faccia sbagliata? Tocca il tempo del giocatore → +30s 😈", "Vince il più veloce su 5 manche!"], "round": "Manche", "iDone": "HO FINITO", "wins": "VINCE!", "tie": "🤝 Pareggio!", "finalScore": "🏁 Punteggio finale", "nextRound": "Manche successiva →", "whoDuels": "Chi si sfida?", "duelSub2": "Scegli i due giocatori di questo duello.", "playerOne": "Giocatore 1", "playerTwo": "Giocatore 2", "startDuel": "Inizia il duello", "p1Wins": "🏆 VINCE G1!", "p2Wins": "🏆 VINCE G2!", "revenge": "↻ Rivincita!", "total": "TOT", "shopTitle": "I NOSTRI CUBI", "soloName": "Monstro Solo", "soloDesc": "Robusto · bambini e famiglie", "duoName": "Monstro Duo", "duoDesc": "2 cubi · modalità Duello", "collectorName": "Collector Magnetico", "collectorDesc": "Premium · scatola in metallo · cuber", "orderBtn": "🛒 Ordina su rurucube.com", "shopCardTitle": "Gioca con i nostri cubi!", "shopCardText": "L'app funziona con qualsiasi cubo 3×3, ma per divertirti ancora di più scopri Monstrocube e Sudocube, disponibili sul nostro sito.", "obTitle": "Benvenuto in RUR'U'!", "obSub": "Il gioco di velocità per il tuo cubo 3×3", "obSteps": [{"icon": "🎲", "title": "Scegli il tuo cubo", "desc": "Il tuo cubo 3×3 classico, o i nostri cubi Monstro e Sudo."}, {"icon": "📱", "title": "L'app mostra una faccia", "desc": "Una griglia di 9 caselle generata a caso, sempre realizzabile su un cubo vero."}, {"icon": "⚡", "title": "Rifalla in fretta!", "desc": "Gira il cubo per ottenere la stessa faccia, poi tocca la griglia per fermare il tempo."}, {"icon": "🏆", "title": "Batti i tuoi record", "desc": "Da solo, in duello con un amico o con la sfida del giorno."}], "obStart": "VIA!", "obSkip": "Salta", "howTo": "❓ Come si gioca", "howToTitle": "Come si gioca", "whoPlays": "Chi gioca?", "profilesSub": "Ognuno ha i propri record e la propria sfida del giorno.", "changePlayer": "cambia", "addProfile": "Aggiungi un giocatore", "createProfile": "Crea", "firstName": "Nome", "confirmDel": "Elimina", "cancel": "Annulla", "profilesFoot": "I profili sono salvati solo su questo dispositivo.", "tabMe": "Io", "tabFamily": "👨‍👩‍👧 Famiglia", "famNobody": "Nessuno ha ancora giocato a questa modalità.", "famFoot": "Il miglior tempo di ogni giocatore, per universo. La corona va al più veloce.", "progressTitle": "I miei progressi", "progressSub": "tutte le modalità", "progGames": "partite", "progModes": "modalità giocate", "progBest": "miglior tempo", "progPlay": "partita", "progPlays": "partite", "progNever": "Mai giocata: provala!", "progAvg": "Media delle ultime 5:", "progWin": "vittoria", "progWins": "vittorie", "progFoot": "Tocca una modalità per giocarla di nuovo. La curva mostra le tue ultime 10 partite: più scende, più migliori.", "myProgress": "📊 I miei progressi", "helpCardTitle": "Come si gioca?", "helpCardSub": "Scopri le regole del gioco", "uBest": "Miglior tempo", "uGames": "Partite", "uStreak": "Giorni di sfida", "uSeeProgress": "Vedi i miei progressi", "uGroupSolo": "Da solo contro il tempo", "uGroupDuo": "In due", "uGroupDisc": "Scoprire", "uNew": "Novità", "uNextDaily": "Nuova sfida tra {h} h {m} min", "uDailyTodo": "Da fare oggi", "hcResume": "RIPRENDI", "hcNames": {"monstro": "Monstrocube", "classic": "Classico", "sudoku": "Sudocube", "illusion": "Illusion", "chess3d": "Chess Cube", "sudocolor": "Sudocolore", "sudomono": "Sudo Mono", "savants": "Scienziati", "civi": "Civiltà", "tuto": "Tutorial", "chrono": "Crono", "splitrace": "Corsa a tappe 60s", "drills": "Allenamento"}, "hcChooseCube": "SCEGLI IL TUO CUBO", "hcDiscover": "CONTENUTI INTERATTIVI", "hcPlay": "GIOCA", "hcConsult": "ESPLORA", "hcTraining": "ALLENAMENTO", "hcMonstroSub": "Divertiti\ne migliora", "hcClassicSub": "Risolvi la faccia\ncontro il tempo", "hcSudoSub": "Logica\ne concentrazione", "hcTuto": "TUTORIAL RUR'U'", "hcTutoSub": "Impara a giocare passo dopo passo", "hcTutoBigTitle": "TUTORIAL", "hcTutoBigSub": "Impara a risolvere il famoso cubo", "hcTutoBigLine": "Passo dopo passo, anche se non ci sei mai riuscito", "hcTutoBigBtn": "INIZIA", "hcChrono": "CRONO RUR'U'", "hcChronoSub": "Batti i tuoi record", "hcSplitRace": "CORSA A TAPPE 60S", "hcSplitRaceSub": "Risoluzione cronometrata per tappe", "hcSavants": "SCIENZA RUR'U'", "hcSavantsSub": "Scopri la scienza\nin modo nuovo", "hcCivi": "CIVILTÀ ANTICHE", "hcCiviSub": "Viaggia\nnel tempo", "hcShopText": "Scopri il Monstrocube e il Sudocube sul nostro sito.", "hcShopBtn": "Ordina su rurucube.com", "hcTagline": "PENSA · GIOCA · MIGLIORA", "navHome": "Home", "navTuto": "Come si gioca", "navProgress": "Progressi", "tutoIntro": "Prendi il tuo cubo e segui le tappe in ordine: ogni algoritmo è animato in 3D, mossa dopo mossa.", "tutoMeta": ["8 tappe", "Metodo per principianti", "≈ 30 min"], "tutoProgress": "{n} / 8 tappe viste", "tutoStart": "Inizia il tutorial", "tutoContinue": "Continua: tappa {n}", "tutoAllDone": "Rivedi il gran finale", "tutoGroups": ["Prima di iniziare", "Lo strato bianco", "Lo strato centrale", "Lo strato giallo"], "tutoFormulas": "Tutti gli algoritmi", "tutoFormulasSub": "Una pagina per ripassare, cubo in mano", "tutoBadgeOn": "Ho risolto il mio cubo!", "tutoBadgeOnSub": "Badge sbloccato finendo il gran finale.", "tutoBadgeShare": "Condividi il mio badge", "tutoBadgeOff": "Badge da sbloccare", "tutoBadgeOffSub": "Finisci il gran finale della tappa 8 per ottenere il tuo badge.", "tutoBadgeMsg": "🏆 Ho imparato a risolvere il cubo con l'app RUR'U'! Provala anche tu:", "tutoCopied": "Copiato!", "tutoStuck": "Bloccato con il tuo cubo?", "tutoStuckSub": "Il risolutore ti dà la soluzione, mossa dopo mossa.", "tutoSeen": "vista", "tutoDoneTag": "riuscita", "tutoProgressDone": "{n} / 8 tappe riuscite", "tutoStepOf": "Tappa {n} di {total}", "tutoVideo": "Il video", "cdTitle": "La demo 3D", "tutoTapCube": "Tocca un cubo per vedere l'algoritmo in azione, mossa dopo mossa.", "tutoReplay": "Rivedi", "finTitle": "Il finale in 3D", "finPlay": "Avvia il finale", "finCorner": "Angolo {n}", "finBravo": "Cubo risolto!", "finStart": "Partiamo dal cubo della tappa 7: angoli al loro posto ma ruotati. Tocca Avvia!", "finHold": "L'angolo da ruotare è davanti a te, in alto a destra.", "finTurn": "R' D' R D, ancora e ancora, finché il giallo di questo angolo è sopra…", "finEnd": "Il giallo è sopra! Finisci l'algoritmo con l'ultima D…", "finU": "…poi U: l'angolo successivo arriva in alto a destra.", "finDone": "Tutto va a posto: bravo, hai risolto il cubo!", "tutoPass": "Algoritmo {n} di {t}", "tutoPre": {"5.cotes": "Gira piano tutto il cubo per mettere i 2 spigoli giusti dietro e a sinistra…", "5.opposees": "Gira tutto il cubo perché uno spigolo giusto sia a sinistra (e l'altro a destra)…", "6.amis": "Trova l'angolo già al suo posto e gira tutto il cubo per metterlo davanti a destra…"}, "tutoThen": {"2.haut": "poi gira D e rifai l'algoritmo", "4.point": "poi gira U perché la linea sia orizzontale, e fai l'algoritmo della linea", "7.c1": "il giallo è sopra: poi U, arriva l'angolo successivo", "7.c2": "il giallo è sopra: poi U, arriva l'angolo successivo", "7.c3": "il giallo è sopra: poi U, arriva l'angolo successivo", "7.c4": "il giallo è sopra: poi U… e tutto va a posto!"}, "cdEdge": "Spigolo bianco-{c}", "cdColors": {"B": "blu", "O": "arancione", "G": "verde", "R": "rosso"}, "cdCaps": {"scr": "Ecco un cubo mescolato: bianco sopra, blu a destra. Tocca ▶ per vedere come si costruisce la croce.", "rot": "Gira tutto il cubo per mettere il centro {c} a destra.", "down": "Porta lo spigolo sulla faccia sotto (senza rompere ciò che è fatto).", "align": "Gira la faccia sotto finché lo spigolo è proprio sotto il centro {c}.", "bas": "Lo spigolo è sotto il centro {c}: mezzo giro della faccia destra.", "milieu": "Lo spigolo è sulla faccia destra: giralo fino in cima.", "retournee": "È sopra ma capovolto: fai l'algoritmo.", "ok": "Questo spigolo è già al suo posto!", "done": "La croce bianca è fatta! 🎉"}, "cdPlay": "Guarda", "cdPause": "Pausa", "cdStep": "Mossa successiva", "cdNew": "Nuova mescolata", "cdCube": "cubo", "tutoPrev": "Precedente", "tutoNext": "Tappa successiva", "tutoHold": "Come tenere il cubo", "tutoGoal": "Il tuo obiettivo", "tutoTurnMe": "↔ Giralo con il dito", "tutoHow": "Come fare", "tutoDoneBtn": "Ho fatto questa tappa!", "tutoDoneOn": "Tappa riuscita", "tutoDoneUndo": "(tocca per annullare)", "tutoNextIs": "Prossima:", "tutoSlow": "Lento", "tutoFast": "Normale", "tutoPauseBtn": "Pausa", "tutoGoBtn": "Riprendi", "tutoStepBtn": "Mossa successiva", "tutoCases": "Casi possibili", "tutoPieces": "I pezzi", "tutoMoves": "Ogni faccia ha una lettera", "tutoNotation": "en", "tutoTryMoves": "Tocca una lettera: il cubo fa la mossa", "tutoReset": "Ricomincia", "tutoNotaFr": "Versione francese", "tutoNotaEn": "Versione inglese", "tutoPrimeTxt": "giro nell'altro senso", "tutoHalfTxt": "mezzo giro (180°)", "tutoFaceNames": {"R": "faccia destra", "L": "faccia sinistra", "U": "faccia sopra", "D": "faccia sotto", "F": "faccia davanti", "B": "faccia dietro"}, "tutoSteps": [{"goal": "Conoscere i 3 tipi di pezzi e la lettera di ogni faccia.", "cases": {"edges": {"title": "Spigoli", "text": "Pezzi con 2 colori, al centro dei bordi del cubo. Sono 12."}, "corners": {"title": "Angoli", "text": "Pezzi con 3 colori, negli angoli. Sono 8."}, "centers": {"title": "Centri", "text": "Pezzi con 1 colore, al centro di ogni faccia. Sono 6. Non si spostano mai: danno il colore alla loro faccia. Il bianco è opposto al giallo, l'arancione al rosso, il verde al blu."}}, "moves": [["R", "Destra"], ["L", "Sinistra"], ["U", "Sopra (in alto)"], ["D", "Sotto (in basso)"], ["F", "Davanti (verso di te)"], ["B", "Dietro"]], "notes": ["Una lettera da sola = un quarto di giro in senso orario, guardando quella faccia di fronte. Tieni sempre il cubo davanti a te durante un algoritmo."]}, {"hold": "Centro bianco sulla faccia sopra (U).", "goal": "Una croce bianca in alto, con ogni spigolo della croce dello stesso colore del centro sul lato.", "intro": ["Fai gli spigoli in quest'ordine: blu, arancione, verde, rosso.", "Tieni il bianco sopra. Porta lo spigolo bianco-blu sulla faccia sotto (D), poi gira D finché è proprio sotto il centro blu. Tieni il cubo con il centro blu a destra (R)."], "cases": {"bas": {"title": "Lo spigolo è sotto il centro blu", "text": "Gira la faccia destra (R) finché lo spigolo arriva in alto, sopra il centro blu."}, "milieu": {"title": "Lo spigolo è sulla faccia destra", "text": "Stessa cosa: gira R finché arriva in alto."}, "retournee": {"title": "È in alto, ma capovolto", "text": "Il bianco guarda di lato: fai questo algoritmo, sempre con il centro blu a destra."}}, "tips": ["Se lo spigolo è giusto, gira il cubo per mettere il centro arancione a destra e ricomincia. Quando la tua croce è come l'obiettivo, passa alla tappa 3!"]}, {"hold": "La croce bianca sulla faccia sopra (U).", "goal": "Tutta la faccia bianca, con la prima fila di ogni lato del colore giusto.", "intro": ["Gli angoli hanno un lato bianco e altri 2 colori. Se l'angolo è sulla faccia sotto (D), gira D finché è proprio sotto il suo posto (davanti a destra). Allora somiglia a uno dei primi 3 casi."], "cases": {"droite": {"title": "Il bianco guarda a destra", "text": "Fai l'algoritmo una volta."}, "dessous": {"title": "Il bianco guarda in basso", "text": "Fai l'algoritmo 3 volte."}, "devant": {"title": "Il bianco guarda verso di te", "text": "Fai l'algoritmo 5 volte."}, "haut": {"title": "L'angolo è in alto, sbagliato", "text": "Portalo sulla faccia sotto con questo algoritmo, poi gira D per metterlo sotto il suo posto."}}, "tips": ["In breve: ripeti l'algoritmo finché l'angolo è giusto. Fai lo stesso con i 4 angoli bianchi, ed è fatto un terzo del cubo!"]}, {"hold": "Capovolgi il cubo: la faccia bianca finita ora è sotto (D).", "goal": "I primi due strati: il bianco e la fila centrale.", "intro": ["Gira la faccia sopra (U) finché il colore davanti di uno spigolo in alto (senza giallo) coincide con il centro sotto: forma una linea verticale.", "Il colore sopra quello spigolo ti dice da che parte deve andare."], "cases": {"droite": {"title": "Lo spigolo deve andare a destra", "text": "Qui il sopra è rosso e il centro rosso è a destra."}, "gauche": {"title": "Lo spigolo deve andare a sinistra", "text": "Qui il sopra è arancione e il centro arancione è a sinistra."}, "coincee": {"title": "Uno spigolo è al centro, ma sbagliato", "text": "Fai uno dei due algoritmi: risale in alto, poi lo sistemi come al solito."}}, "tips": ["Continua finché i 4 spigoli centrali sono a posto: due terzi fatti!"]}, {"hold": "Il giallo sulla faccia sopra (U).", "goal": "Una croce gialla in alto. I lati degli spigoli non devono ancora coincidere.", "intro": ["Guarda la faccia sopra e trova il disegno che somiglia al tuo cubo. Se hai già la croce, passa alla tappa successiva."], "cases": {"point": {"title": "Solo il centro giallo", "text": "Fai questo algoritmo, poi confronta di nuovo con i due casi seguenti."}, "L": {"title": "Una forma a L", "text": "Tieni la L in alto a sinistra, come qui, poi fai l'algoritmo."}, "ligne": {"title": "Una linea", "text": "Tieni la linea orizzontale, come qui, poi fai l'algoritmo."}}, "tips": ["Consiglio: puoi imparare un solo algoritmo, quello della linea (F R U R' U' F'), e usarlo nei 3 casi. Prima di ogni tentativo, metti la L in alto a sinistra o la linea in orizzontale, poi rifai l'algoritmo. Serve 1 tentativo per la linea, 2 per la L e 3 per il punto."]}, {"hold": "La croce gialla sulla faccia sopra (U). Guarda bene l'orientamento del cubo per non perdere tempo!", "goal": "La croce gialla, con ogni spigolo dello stesso colore del centro sul lato.", "intro": ["Gira U finché 2 spigoli sono allineati con il loro centro. Sono possibili due casi."], "cases": {"cotes": {"title": "2 spigoli vicini sono giusti", "text": "Mettili dietro e a sinistra (qui il cubo è visto da dietro), poi fai la sedia: si alza (R), va lontano (U U), la sedia cade (R'), torna (U'), la raccoglie (R), ci sale sopra (U'), si siede (R'). Poi solo U'."}, "opposees": {"title": "2 spigoli opposti sono giusti", "text": "Fai la sedia una volta: arrivi al caso qui sopra."}}}, {"hold": "La croce gialla allineata in alto (U).", "goal": "Ogni angolo al suo posto: i suoi 3 colori coincidono con i centri intorno, anche se è ruotato.", "intro": ["Metti un angolo già al suo posto davanti a destra, come qui."], "cases": {"amis": {"title": "La tecnica degli amici", "text": "I suoi amici a sinistra salgono (L'), va a trovarli (U), i suoi amici a destra salgono (R), va a trovarli (U'), quelli di sinistra scendono (L), li saluta (U), quelli di destra scendono (R') e torna a casa (U'). Ripeti finché i 4 angoli sono al loro posto."}}, "tips": ["Se all'inizio nessun angolo è al suo posto, fai gli amici una volta da qualsiasi posizione: uno sarà giusto."]}, {"hold": "Il giallo sopra (U). L'angolo da ruotare è sempre davanti a te, in alto a destra.", "goal": "Il cubo risolto! È lo stesso algoritmo usato per gli angoli bianchi (tappa 3): R' D' R D.", "intro": ["1. Tieni il cubo davanti a te, con l'angolo da ruotare in alto a destra.", "2. Fai R' D' R D, ancora e ancora, finché il giallo di quell'angolo è sopra (2 o 4 volte).", "3. Appena il giallo compare sopra, finisci l'algoritmo fino all'ultima D, poi fai U: l'angolo successivo arriva in alto a destra.", "4. Ripeti R' D' R D per ogni angolo, senza mai girare tutto il cubo.", "Ecco un esempio completo, angolo per angolo:"], "cases": {"c1": {"title": "1° angolo: 4 volte, poi U", "text": "Il giallo guarda verso di te: algoritmo × 4, poi U."}, "c2": {"title": "2° angolo: 4 volte, poi U", "text": "U ha spostato lo strato in alto di un passo: la fila rossa è passata davanti, e l'angolo appena finito è in alto a sinistra (giallo sopra). È normale, alla fine tutto si allinea con i centri! L'angolo da ruotare è in alto a destra, giallo verso di te: algoritmo × 4."}, "c3": {"title": "3° angolo: 2 volte, poi U", "text": "Il giallo guarda a destra: algoritmo × 2, poi U."}, "c4": {"title": "4° angolo: 2 volte, poi U", "text": "Dopo quest'ultimo angolo tutto torna a posto: il cubo è risolto!"}}, "tips": ["Dopo il primo angolo il cubo sembra molto mescolato. Non preoccuparti, continua: tutto torna quando i 4 angoli sono fatti. Non girare mai tutto il cubo tra un algoritmo e l'altro!", "Consiglio avanzato: invece di fare l'algoritmo 4 volte, fai due volte il suo inverso: D' R' D R.", "Bravo, hai risolto il tuo cubo! Ora allenati per diventare più veloce."]}], "tutoSoon": "In arrivo", "tutoSoonLong": "Questo video arriva molto presto. Torna a trovarci in un prossimo aggiornamento!", "tutoChapters": [{"t": "Conoscere il tuo cubo", "s": "I pezzi e le lettere delle mosse"}, {"t": "La croce bianca", "s": "Bianco sopra, spigoli allineati"}, {"t": "Gli angoli bianchi", "s": "Finire lo strato bianco"}, {"t": "Lo strato centrale", "s": "Il bianco va sotto"}, {"t": "La croce gialla", "s": "Strato superiore, fase 1"}, {"t": "La croce gialla allineata", "s": "La tecnica della sedia"}, {"t": "Angoli al loro posto", "s": "La tecnica degli amici"}, {"t": "Ruotare gli angoli gialli", "s": "Un angolo alla volta · l'ultima tappa"}], "themeLight": "Tema chiaro", "themeDark": "Tema scuro", "civiComingTitle": "In arrivo!", "civiComingSub": "Stiamo costruendo con cura questo nuovo mondo. Torna presto per scoprire le Civiltà antiche.", "htGeneral": "L'idea", "htGeneralTxt": "L'app ti mostra una faccia del cubo. Riproducila sul tuo cubo vero il più in fretta possibile. Il tempo si ferma quando tocchi la griglia. Qui sotto ti aspettano quattro modalità.", "htFace": "🎯 Solo", "htFaceTxt": "Rifai la faccia mostrata il più in fretta possibile. Il tempo si ferma appena tocchi la griglia. Semplice, veloce, perfetto per battere il tuo record.", "htReverse": "⏳ Reverse", "htReverseTxt": "Stessa idea, al contrario: scegli un tempo limite (60/45/30/15/5 s) e rifai la faccia prima che scada.", "htDuel": "⚔️ Duello", "htDuelTxt": "2 giocatori, 5 manche. Metti il telefono tra voi. Ognuno mescola il cubo dell'altro. Al VIA, rifate la faccia. Il primo che finisce tocca HO FINITO. Faccia sbagliata? Tocca il tempo del giocatore → penalità di +30 s 😈. Vince il totale più basso.", "htBlind": "🙈 Alla cieca", "htBlindTxt": "Memorizza la faccia prima che sparisca dietro un velo, poi rifalla a memoria. Scegli il tempo per memorizzare, da 2 a 8 secondi.", "htChrono": "🧩 Crono cubo", "htChronoTxt": "Cronometra la risoluzione completa del cubo, dalla mescolata all'ultimo pezzo. Conto alla rovescia di 3 secondi prima del via. Disponibile sui 3 cubi: Monstro, Classico e Sudo.", "htDaily": "🗓️ Sfida del giorno", "htDailyTxt": "Oggi la stessa faccia per tutti i giocatori del mondo. Un tentativo cronometrato al giorno: confrontati con i tuoi amici!", "htTip": "💡 Consiglio", "htTipTxt": "Non serve saper risolvere il cubo! Basta rifare la faccia mostrata. Perfetto per i principianti.", "gotIt": "Ho capito", "ctxReady": "Prepara il tuo cubo e premi VIA", "ctxPlaying": "Rifai questa faccia sul tuo cubo", "ctxReverse": "Rifalla prima che scada il tempo!", "ctxBlindReady": "Memorizza in fretta, la faccia sta per sparire!", "ctxBlindMemo": "Memorizza la faccia prima che sparisca...", "ctxBlindHidden": "Rifalla a memoria, tocca quando hai finito!", "ctxDuelReady": "Mescolate i cubi, poi premete VIA", "ctxDuelPlaying": "Rifate la faccia: il primo che finisce tocca il suo pulsante", "ctxDuelDone": "Controllate le facce. Faccia sbagliata? Tocca il tempo → +30 s", "ctxChronoReady": "Cubo mescolato in mano? Premi VIA per il conto alla rovescia", "ctxDailyReady": "Un solo tentativo oggi. Pronto?", "step": "Tappa", "nextStep": "Avanti →", "savants": "IL COFANETTO DEGLI SCIENZIATI", "savantsSub": "6 geni · 48 simboli", "savantsIntro": "Ogni faccia del cubo è incarnata da un genio circondato da 8 simboli. Tocca una scheda per aprirla, poi tocca un simbolo per scoprirne il significato, e il ritratto al centro per saperne di più sul genio.", "symbols": "simboli", "seeOnSite": "🌐 Vedi su rurucube.com", "discTotal": "{n} / {t} simboli scoperti", "discQuizDone": "{n} / {t} quiz superati", "discSeen": "{n} / {t} scoperti", "discQuizBtn": "Quiz", "discQuizSub": "4 domande per metterti alla prova", "disc3d": "Cubo 3D", "discBioMore": "Leggi la scheda completa", "discQImg": "Quale simbolo rappresenta “{x}”?", "discQName": "Come si chiama questo simbolo?", "discGood": "Bravo, giusto!", "discBad": "Sbagliato! Era:", "discNext": "Domanda successiva", "discSeeScore": "Vedi il mio punteggio", "discResult": "Il tuo punteggio: {n} / 4", "discStar": "⭐ Quiz superato! Hai vinto la stella.", "discAlmost": "Servono 3 risposte giuste per la stella. Riprova!", "discRetry": "Gioca ancora", "discBack": "Indietro", "discPrev": "Precedente", "discNextSym": "Successivo", "discShopTitle": "Il cubo vero", "discShopSub": "Per giocarci in famiglia, dal vivo", "discShopBtn": "rurucube.com", "savantsTile": "CONOSCENZA", "savantsTileSub": "Decifra le 6 facce dei geni", "civi": "Civiltà antiche", "tuto": "Tutorial", "civiSub": "6 civiltà, 8 simboli ciascuna", "civiIntro": "🌍 Ogni civiltà nasconde 8 simboli scolpiti nella pietra. Tocca una scheda per aprirla, poi tocca un simbolo per scoprirne il significato, e l'emblema al centro per saperne di più sulla civiltà.", "kidsLabel": "🧒 Bambino", "teenLabel": "🎓 Ragazzo e adulto", "ageToggleHint": "Scegli il livello di lettura: definizioni brevi e semplici per i bambini, complete per ragazzi e adulti.", "savantsTapHint": "Tocca un simbolo per scoprirne la definizione", "bioBirth": "Nascita", "bioDeath": "Morte", "bioPath": "Percorso", "bioVision": "Visione", "chooseGame": "Scegli il tuo universo", "switchCube": "Cambia cubo", "uni1": "Concentrazione e velocità", "uni1Sub": "Tre cubi, un cronometro", "uni2": "Concentrazione e apprendimento", "uni2Sub": "Impara giocando", "uni3": "Imparare e migliorare", "uni3Sub": "Prendi confidenza con il cubo, poi segui i tuoi progressi", "speedFace": "SPEED FACE", "speedFaceSub": "Gioca con il tuo cubo 3×3", "scienceCube": "IL CUBO DELLA SCIENZA", "scienceCubeSub": "6 geni · 48 simboli da esplorare", "nudge": "Ti piace? Con il Monstrocube è ancora più divertente 🟢", "nudgeBtn": "Scopri →"},
  es: {"slogan": "El orden nacido del caos", "chooseCube": "Tu cubo", "chooseMode": "Tu reto", "classic": "Clásico", "monstro": "Monstro", "sudo": "Sudo", "illusion": "Illusion", "illusionSub": "Motivos que engañan al ojo", "hcIllusionSub": "Percepción\ny concentración", "hcChess3dSub": "Resolución completa\ncrono, duelo y 3D", "sudocolor": "RUR'U' Sudocolor", "sudocolorSub": "9 colores distintos en cada cara", "hcSudocolorSub": "Resolución completa\ncrono, duelo y 3D", "sudocolorRuleTitle": "🎨 El cubo RUR'U' Sudocolor", "sudocolorRule": "Cada pieza del cubo es de un solo color, con su propio símbolo. Como en un sudoku, cada cara resuelta muestra 9 colores distintos, cada uno en su sitio. El cubo está resuelto cuando las 6 caras quedan exactamente como un cubo nuevo, centros incluidos y derechos.", "chesscube": "RUR'U' Chess", "chesscubeSub": "Una pieza de ajedrez gigante en cada cara", "chesscubeRuleTitle": "♞ El cubo RUR'U' Chess", "chesscubeRule": "Cada cara lleva una gran pieza de ajedrez (caballo, rey, reina, alfil, torre, peón). El cubo está resuelto cuando las 6 imágenes están completas y derechas, centros incluidos. Aquí lo resuelves entero: cronómetro, cuenta atrás, duelo o cubo 3D.", "sudomono": "Sudocube Mono", "sudomonoSub": "El mismo motivo en las 6 caras", "hcSudomonoSub": "Resolución completa\ncrono y duelo", "sudomonoRuleTitle": "🔢 El Sudocube Mono", "sudomonoRule": "Las 6 caras llevan el mismo motivo. El cubo está resuelto cuando cada cara muestra las cifras del 1 al 9 en orden, todas derechas. Aquí lo resuelves entero: cronómetro, cuenta atrás, duelo o cubo 3D.", "revChronoTile": "CRONO INVERSO", "revChronoSub": "Resuelve todo el cubo antes de que se acabe el tiempo", "revChronoPick": "Tiempo límite", "revChronoReady": "Mezcla tu cubo, elige el tiempo límite y toca GO", "revChronoLeft": "tiempo restante", "revChronoFail": "¡Se acabó el tiempo!", "revChronoWin": "¡Resuelto a tiempo!", "revChronoWins": "Éxitos", "duelSolveSub": "Resolución completa · 1 contra 1", "ctxDuelSolve": "¡Resolved vuestros cubos! Toca tu botón en cuanto el tuyo esté resuelto", "duelSolveRules": ["Cada jugador mezcla el cubo del otro", "Al GO, resuelve todo tu cubo", "Toca HE TERMINADO en cuanto tu cubo esté resuelto", "¿No está resuelto de verdad? Toca el tiempo del jugador → +30s 😈", "¡Gana el total más rápido en 3 rondas!"], "sudo3dTitle": "SUDOCUBE 3D", "cube3dTitle": "CLÁSICO 3D", "cube3dTile": "CUBO 3D", "cube3dSub": "Resuélvelo con el dedo, en la pantalla", "duelSolveTile": "DUELO DE RESOLUCIÓN", "knowSolveTitle": "Resolver el cubo", "knowChronoSub": "Resolución completa cronometrada", "randomScrambleTitle": "Mezclar", "randomScramble": "Mezcla tu cubo al azar, como quieras: no hay secuencia que seguir.", "ch3Move": "movimiento", "ch3Moves": "movimientos", "ch3Solved": "Resuelto", "ch3Mixed": "Mezclado", "ch3Win": "¡Bien hecho, cubo resuelto!", "ch3Loading": "Cargando el cubo 3D…", "ch3Error": "No se pudo cargar el cubo 3D. Comprueba tu conexión a internet y vuelve a esta página.", "ch3Hint": "Desliza sobre el cubo para girar una capa · desliza al lado para mirarlo alrededor", "ch3Scramble": "Mezclar", "ch3Undo": "Deshacer", "ch3Reset": "Reiniciar", "ch3Flip": "Voltear", "ch3Recenter": "Recentrar", "ch3Left": "Girar el cubo a la izquierda", "ch3Right": "Girar el cubo a la derecha", "ch3Up": "Inclinar el cubo hacia arriba", "ch3Down": "Inclinar el cubo hacia abajo", "hcAlgosSub": "F2L, OLL, PLL\nprincipiante o completo", "alTitle": "ALGORITMOS", "alSub": "Todos los algoritmos CFOP, con un esquema para cada caso.", "alSimple": "Principiante", "alSimpleSub": "24 algoritmos · 2-look", "alAdv": "Avanzado", "alAdvSub": "119 algoritmos · completo", "alCases": "casos", "alLearned": "aprendidos", "alIsLearned": "¡Aprendido!", "alMarkLearned": "Marcar como aprendido", "alAlt": "ALTERNATIVA", "alNotation": "Cómo leer la notación", "alNotationRows": [["R", "Gira la cara derecha un cuarto de vuelta, hacia arriba"], ["R'", "Apóstrofo = misma cara, en el otro sentido"], ["R2", "2 = media vuelta"], ["U · D · L · F · B", "Arriba · abajo · izquierda · delante · detrás"], ["r · f", "Minúscula = la cara Y la capa central a la vez"], ["M", "Capa central, girada como L"], ["x · y", "Gira todo el cubo (x como R, y como U)"]], "alHold": "Sujeta el cubo con el amarillo arriba y el verde delante, exactamente como en el esquema. Gira la cara de arriba (U) si hace falta para encontrar el caso.", "alHoldF2l": "Amarillo arriba, verde delante: la pareja va al hueco delantero derecho. Las pegatinas grises no cuentan.", "alIntro_f2l": "F2L: empareja una esquina de abajo con su arista para terminar las dos primeras capas.", "alIntro_oll": "OLL: orienta la última capa para que toda la cara de arriba sea amarilla.", "alIntro_pll": "PLL: permuta las piezas de arriba para terminar el cubo. Las flechas indican adónde va cada pieza.", "alF2lS1": "Inserciones directas", "alF2lS1n": "La pareja ya está formada: una sola secuencia la inserta.", "alF2lS2": "Parejas por formar", "alF2lS2n": "Los casos más frecuentes: forma la pareja arriba y luego insértala.", "alOllS1": "Paso 1 · cruz amarilla", "alOllS1n": "Mira solo las aristas: punto, pequeña L o línea. Las esquinas grises no cuentan.", "alOllS2": "Paso 2 · cara amarilla", "alOllS2n": "La cruz está hecha: cuenta las esquinas amarillas y elige uno de estos 7 casos.", "alPllS1": "Paso 1 · esquinas", "alPllS1n": "Busca los “faros” (2 esquinas iguales en un lado): ponlos a la izquierda y haz la T-perm. Sin faros: Y-perm.", "alPllS2": "Paso 2 · aristas", "alPllS2n": "Las esquinas están colocadas: solo quedan 4 casos de aristas.", "alE_point": "Punto", "alE_L": "Pequeña L", "alE_ligne": "Línea", "alPhares": "Faros", "alNoeud": "Pajarita", "alPhares2": "Faros a la izquierda", "alDiag": "Diagonal", "alGroups": {"basic": "Inserciones directas", "topTop": "Esquina y arista arriba", "cornerDown": "Esquina abajo", "edgeDown": "Arista en el hueco", "inSlot": "Ambas en el hueco", "ocll": "Cruz ya hecha", "corners": "Esquinas ya orientadas", "dot": "Punto", "line": "Línea", "t": "T", "p": "P", "square": "Cuadrado", "lightning": "Rayo", "fish": "Pez", "knight": "Caballo", "awkward": "Incómodos", "c": "C", "w": "W", "smallL": "Pequeña L", "edges": "Solo aristas", "adj": "Intercambio de esquinas adyacentes", "diag": "Intercambio en diagonal"}, "classicSub": "Tu propio cubo 3×3", "monstroSub": "54 monstruos divertidos", "sudoSub": "Cifras del 1 al 9", "challenge": "RETO", "challengeSub": "Reproduce la cara contra el reloj", "faceTile": "SOLO", "faceTileSub": "Reproduce la cara contra el reloj", "motifs": "MOTIVOS", "motifsSub": "Letras y formas en dos colores", "ctxMotifs": "Reproduce en tu cubo la forma mostrada", "reverseTile": "REVERSE", "reverseTileSub": "Gana a la cuenta atrás", "duel": "DUELO", "duelSub": "1 contra 1 · 5 rondas", "blind": "A CIEGAS", "blindSub": "Memorízala y rehazla a ciegas", "chrono": "CRONO CUBO", "chronoSub": "Resolución completa", "splitRace": "CARRERA POR ETAPAS 60S", "splitRaceSub": "Resolución cronometrada por etapas", "splitRaceTagline": "Completa la resolución etapa por etapa. Tienes 60 segundos de resolución en total.", "splitRaceScramble": "Mezcla", "splitRaceNewScramble": "🔀 Nueva mezcla", "stgCross": "Cruz blanca", "stgFirstLayer": "Esquinas blancas", "stgF2l": "Capa central", "stgOll": "Cruz amarilla", "stgPll": "Final", "srReadyOf": "Etapa {n} de 5", "srReadyHint": "Prepárate: el reloj arranca cuando pulses GO.", "srNextIs": "{s}", "srBudgetLeft": "Tiempo restante", "srQuitTitle": "¿Abandonar la carrera?", "srQuitYes": "Sí, abandono", "srQuitNo": "No, sigo", "srSteps": "Las 5 etapas de la carrera", "srGoal": "Objetivo", "srRecord": "Récord", "srTip": "Tu consejo", "srTipTxt": "Tu etapa más lenta: {s}.", "srTipNone": "Haz una carrera: te diré dónde pierdes más tiempo.", "srTrain": "Entrenar esta etapa", "srShare": "Cómo se reparte tu carrera", "srStats": "Mis estadísticas", "drWeak": "Punto débil", "drNew": "Nuevo", "drMethod": "Repasar el método", "drDaily": "Objetivo de hoy: {n} intentos", "drDailyDone": "🎉 ¡Objetivo de hoy conseguido!", "drSumBests": "Suma de récords", "drStagesDone": "Etapas hechas", "drLast": "Últimos 5 intentos", "splitRaceTimeLeft": "Tiempo restante", "splitRaceCurrentSplit": "Parcial actual", "splitRaceComplete": "COMPLETADO", "splitRaceStageDone": "✓", "splitRacePB": "PB", "splitRaceVsPB": "vs PB", "splitRaceTotalUsed": "Total usado", "splitRaceAnalyze": "🔍 ANALIZAR", "splitRaceNextStage": "SIGUIENTE ETAPA →", "splitRaceSeeResults": "VER RESULTADOS 🏁", "splitRaceAnalysisTitle": "ANÁLISIS", "splitRaceCurrent": "Actual", "splitRaceAverage": "Media", "splitRaceDiffPB": "Diferencia vs PB", "splitRaceShare": "Parte del tiempo total", "splitRaceNewPB": "🏆 ¡NUEVO PB!", "splitRaceRunComplete": "CARRERA COMPLETADA 🏁", "splitRaceSplits": "Parciales", "splitRaceTotal": "TOTAL", "splitRaceBestSplit": "Mejor parcial", "splitRaceLongestPhase": "Fase más larga", "splitRaceShareOf": "del total", "splitRaceBestTotal": "Mejor total", "splitRaceRetry": "↻ Jugar otra vez", "splitRaceNewScrambleBtn": "🔀 Nueva mezcla", "splitRaceExit": "← Salir", "splitRaceTimeOut": "⏰ TIEMPO AGOTADO", "splitRaceLastCompleted": "Última etapa completada", "splitRaceNotCompleted": "Sin completar", "splitRaceExitConfirm": "¿Salir de la carrera en curso? Perderás tu progreso.", "splitRaceCtxReady": "Mezcla tu cubo y pulsa GO", "splitRaceCtxSolving": "Resuelve esta etapa y toca la pantalla", "splitRaceRuns": "Carreras", "splitRaceCompletedRuns": "Completadas", "drillTitle": "Entrenamiento por etapas", "drillSub": "Aísla una etapa y entrénala", "drillHint": "Mezcla tu cubo y pulsa GO. Resuélvelo hasta el final de esta etapa y toca la pantalla.", "drillPB": "PB", "drillReps": "Repeticiones", "drillWarmup": "calentamiento", "drillCtxWarmup": "Resuelve esta etapa para continuar", "drillSessionReps": "Esta sesión", "drillAvg5": "Media 5", "drillNext": "↻ Nueva repetición", "drillRanking": "Clasificación", "drillProgress": "Progreso", "drillProgressSub": "Cada etapa, tus mejores tiempos", "drillSumBests": "Suma de mejores tiempos", "drillWeakest": "A mejorar", "drillTotalReps": "Repeticiones totales", "hcDrill": "ENTRENAMIENTO", "hcDrillSub": "Aísla una etapa y mejora", "solveurTitle": "Solucionador de cubo", "corrTitle": "Corrector de esquina girada", "corrBig1": "CORRECTOR", "corrBig2": "DE ESQUINA GIRADA", "corrSub": "Escanea tu cubo: te muestra la esquina que hay que girar", "corrBtn": "ABRIR", "daily": "RETO DEL DÍA", "dailyDone": "Hecho en", "dailyTodo": "La misma cara para todos · 1 intento cronometrado", "dailyLocked": "🔒 ¡El reto de hoy está hecho!", "dailyOnce": "Un intento al día: vuelve mañana para una nueva cara 🌙", "dailyNext": "Próximo reto en", "dailyDoneShort": "Hecho ✓", "spaceStart": "⌨️ Barra espaciadora = empezar", "spaceStop": "⌨️ o barra espaciadora", "tapAnywhere": "👆 Toca la pantalla para parar", "record": "Récord", "games": "Partidas", "streak": "Racha", "face": "⏱️ Cara", "reverse": "⏳ Reverse", "blindMode": "🙈 A ciegas", "instTitle": "Instala la app en tu móvil", "instSub": "Tu progreso y tus récords quedan a salvo, y la app se abre con un toque.", "instBtn": "📲 Instalar la app", "instHow": "¿Cómo instalarla?", "instIos": ["1. Toca el botón Compartir ⬆️ abajo en Safari (arriba en iPad).", "2. Desplázate y elige \"Añadir a pantalla de inicio\".", "3. Toca \"Añadir\": el icono RUR'U' aparece con tus otras apps."], "instAndroid": ["1. Toca el menú ⋮ arriba a la derecha en Chrome.", "2. Elige \"Instalar aplicación\" (o \"Añadir a pantalla de inicio\").", "3. Confirma: el icono RUR'U' aparece con tus otras apps."], "tapHalf": "Toca tu lado cuando tu cubo esté hecho", "dateLoc": "es-ES", "tutoShort": "Tutorial", "go": "🚀 ¡YA!", "replay": "↻ Repetir", "menu": "← Inicio", "chronoPickCube": "ELIGE TU CUBO", "tapGrid": "👆 Toca la pantalla para parar", "tapCube": "👆 Toca la pantalla cuando esté resuelto", "cubeReady": "Crono de resolución completa", "cubePlay": "¡Resuelve todo tu cubo!", "cubeDone": "¡Bien hecho! 🎉", "timeUp": "⏰ ¡Se acabó el tiempo!", "success": "✓ ¡Conseguido!", "newRecord": "⭐ ¡NUEVO RÉCORD!", "objectives": "🎖️ Objetivos", "obj": ["Menos de 60s", "Menos de 45s", "Menos de 30s", "Menos de 15s"], "objHint": "¡Bate tu tiempo y desbloquea los niveles!", "shareBtn": "Compartir mi resultado", "shareCopy": "Copiar la imagen", "shareCopied": "Copiado ✓", "shareSaveImg": "Guardar", "shareImgCopied": "Imagen y texto copiados: pégalos en tu mensaje. Si solo aparece la imagen, toca \"Copiar texto y enlace\" y pégalo también.", "shareCopyTxt": "🔗 Copiar texto y enlace de la app", "shareTxtCopied": "Texto y enlace copiados: pégalos en tu mensaje.", "shareText": "¡He resuelto el reto del día RUR'U' en {t}! 🧩 Te toca:", "shareHint": "Tu resultado se comparte como imagen. El texto está copiado: solo tienes que pegarlo.", "shareSaved": "Imagen guardada y texto copiado. ¡Publícala donde quieras!", "yourTime": "Tu tiempo", "cardSolvedIn": "He resuelto el reto de hoy en", "cardBeatMe": "Te toca: ¡bate mi tiempo!", "cardScan": "Escanea para jugar", "cardFree": "Gratis · sin descarga", "objShort": ["< 60s", "< 45s", "< 30s", "< 15s"], "seeMore": "Ver más", "seeLess": "Reducir", "bestTime": "Mejor tiempo", "prepCube": "Prepara tu cubo", "timesEvol": "📈 Evolución de los tiempos", "lastGames": "🕐 Últimas partidas", "chartHint": "🎮 ¡Juega al menos 2 partidas para ver tu curva!", "duelRules": ["Cada jugador mezcla el cubo del otro", "Al YA, la app muestra una cara", "Reprodúcela lo más rápido posible", "Toca HE TERMINADO cuando estés listo", "¿Cara incorrecta? Toca el tiempo del jugador → +30s 😈", "¡Gana el más rápido en 5 rondas!"], "round": "Ronda", "iDone": "HE TERMINADO", "wins": "¡GANA!", "tie": "🤝 ¡Empate!", "finalScore": "🏁 Puntuación final", "nextRound": "Siguiente ronda →", "whoDuels": "¿Quién se enfrenta?", "duelSub2": "Elige los dos jugadores de este duelo.", "playerOne": "Jugador 1", "playerTwo": "Jugador 2", "startDuel": "Empezar el duelo", "p1Wins": "🏆 ¡GANA J1!", "p2Wins": "🏆 ¡GANA J2!", "revenge": "↻ ¡Revancha!", "total": "TOT", "shopTitle": "NUESTROS CUBOS", "soloName": "Monstro Solo", "soloDesc": "Resistente · niños y familias", "duoName": "Monstro Duo", "duoDesc": "2 cubos · modo Duelo", "collectorName": "Coleccionista Magnético", "collectorDesc": "Premium · caja de metal · cuberos", "orderBtn": "🛒 Pedir en rurucube.com", "shopCardTitle": "¡Juega con nuestros cubos!", "shopCardText": "La app funciona con cualquier cubo 3×3, pero para divertirte aún más descubre Monstrocube y Sudocube, disponibles en nuestra web.", "obTitle": "¡Bienvenido a RUR'U'!", "obSub": "El juego de velocidad para tu cubo 3×3", "obSteps": [{"icon": "🎲", "title": "Elige tu cubo", "desc": "Tu cubo 3×3 clásico, o nuestros cubos Monstro y Sudo."}, {"icon": "📱", "title": "La app muestra una cara", "desc": "Una cuadrícula de 9 casillas generada al azar, siempre posible en un cubo real."}, {"icon": "⚡", "title": "¡Reprodúcela rápido!", "desc": "Gira tu cubo para obtener la misma cara y toca la cuadrícula para parar el tiempo."}, {"icon": "🏆", "title": "Bate tus récords", "desc": "Solo, en duelo con un amigo o con el reto del día."}], "obStart": "¡YA!", "obSkip": "Saltar", "howTo": "❓ Cómo se juega", "howToTitle": "Cómo se juega", "whoPlays": "¿Quién juega?", "profilesSub": "Cada uno guarda sus récords y su reto del día.", "changePlayer": "cambiar", "addProfile": "Añadir un jugador", "createProfile": "Crear", "firstName": "Nombre", "confirmDel": "Eliminar", "cancel": "Cancelar", "profilesFoot": "Los perfiles se guardan solo en este dispositivo.", "tabMe": "Yo", "tabFamily": "👨‍👩‍👧 Familia", "famNobody": "Nadie ha jugado todavía a este modo.", "famFoot": "El mejor tiempo de cada jugador, por universo. La corona es para el más rápido.", "progressTitle": "Mi progreso", "progressSub": "todos los modos", "progGames": "partidas", "progModes": "modos jugados", "progBest": "mejor tiempo", "progPlay": "partida", "progPlays": "partidas", "progNever": "Nunca jugado: ¡pruébalo!", "progAvg": "Media de las últimas 5:", "progWin": "victoria", "progWins": "victorias", "progFoot": "Toca un modo para volver a jugarlo. La curva muestra tus 10 últimas partidas: cuanto más baja, más mejoras.", "myProgress": "📊 Mi progreso", "helpCardTitle": "¿Cómo se juega?", "helpCardSub": "Descubre las reglas del juego", "uBest": "Mejor tiempo", "uGames": "Partidas", "uStreak": "Días de reto", "uSeeProgress": "Ver mi progreso", "uGroupSolo": "Solo contra el reloj", "uGroupDuo": "De dos", "uGroupDisc": "Descubrir", "uNew": "Nuevo", "uNextDaily": "Nuevo reto en {h} h {m} min", "uDailyTodo": "Por hacer hoy", "hcResume": "CONTINUAR", "hcNames": {"monstro": "Monstrocube", "classic": "Clásico", "sudoku": "Sudocube", "illusion": "Illusion", "chess3d": "Chess Cube", "sudocolor": "Sudocolor", "sudomono": "Sudo Mono", "savants": "Científicos", "civi": "Civilizaciones", "tuto": "Tutorial", "chrono": "Crono", "splitrace": "Carrera por etapas 60s", "drills": "Entrenamiento"}, "hcChooseCube": "ELIGE TU CUBO", "hcDiscover": "CONTENIDOS INTERACTIVOS", "hcPlay": "JUGAR", "hcConsult": "EXPLORAR", "hcTraining": "ENTRENAMIENTO", "hcMonstroSub": "Diviértete\ny mejora", "hcClassicSub": "Resuelve la cara\ncontra el reloj", "hcSudoSub": "Lógica\ny concentración", "hcTuto": "TUTORIAL RUR'U'", "hcTutoSub": "Aprende a jugar paso a paso", "hcTutoBigTitle": "TUTORIALES", "hcTutoBigSub": "Aprende a resolver el famoso cubo", "hcTutoBigLine": "Paso a paso, aunque nunca lo hayas conseguido", "hcTutoBigBtn": "EMPEZAR", "hcChrono": "CRONO RUR'U'", "hcChronoSub": "Bate tus récords", "hcSplitRace": "CARRERA POR ETAPAS 60S", "hcSplitRaceSub": "Resolución cronometrada por etapas", "hcSavants": "CIENCIA RUR'U'", "hcSavantsSub": "Descubre la ciencia\nde otra manera", "hcCivi": "CIVILIZACIONES ANTIGUAS", "hcCiviSub": "Viaja\nen el tiempo", "hcShopText": "Descubre el Monstrocube y el Sudocube en nuestra web.", "hcShopBtn": "Pedir en rurucube.com", "hcTagline": "PIENSA · JUEGA · MEJORA", "navHome": "Inicio", "navTuto": "Cómo se juega", "navProgress": "Progreso", "tutoIntro": "Coge tu cubo y sigue las etapas en orden: cada algoritmo está animado en 3D, movimiento a movimiento.", "tutoMeta": ["8 etapas", "Método para principiantes", "≈ 30 min"], "tutoProgress": "{n} / 8 etapas vistas", "tutoStart": "Empezar el tutorial", "tutoContinue": "Continuar: etapa {n}", "tutoAllDone": "Volver a ver el gran final", "tutoGroups": ["Antes de empezar", "La capa blanca", "La capa central", "La capa amarilla"], "tutoFormulas": "Todos los algoritmos", "tutoFormulasSub": "Una página para repasar, con el cubo en la mano", "tutoBadgeOn": "¡He resuelto mi cubo!", "tutoBadgeOnSub": "Insignia desbloqueada al terminar el gran final.", "tutoBadgeShare": "Compartir mi insignia", "tutoBadgeOff": "Insignia por desbloquear", "tutoBadgeOffSub": "Termina el gran final de la etapa 8 para ganar tu insignia.", "tutoBadgeMsg": "🏆 ¡He aprendido a resolver el cubo con la app RUR'U'! Pruébala tú también:", "tutoCopied": "¡Copiado!", "tutoStuck": "¿Atascado con tu cubo?", "tutoStuckSub": "El solucionador te da la solución, movimiento a movimiento.", "tutoSeen": "vista", "tutoDoneTag": "conseguida", "tutoProgressDone": "{n} / 8 etapas conseguidas", "tutoStepOf": "Etapa {n} de {total}", "tutoVideo": "El vídeo", "cdTitle": "La demo 3D", "tutoTapCube": "Toca un cubo para ver el algoritmo en acción, movimiento a movimiento.", "tutoReplay": "Repetir", "finTitle": "El final en 3D", "finPlay": "Empezar el final", "finCorner": "Esquina {n}", "finBravo": "¡Cubo resuelto!", "finStart": "Partimos del cubo de la etapa 7: esquinas en su sitio pero giradas. ¡Toca Empezar!", "finHold": "La esquina que hay que girar está delante de ti, arriba a la derecha.", "finTurn": "R' D' R D, una y otra vez, hasta que el amarillo de esta esquina quede arriba…", "finEnd": "¡El amarillo está arriba! Termina el algoritmo con la última D…", "finU": "…y luego U: la siguiente esquina llega arriba a la derecha.", "finDone": "Todo encaja: ¡bien hecho, has resuelto el cubo!", "tutoPass": "Algoritmo {n} de {t}", "tutoPre": {"5.cotes": "Gira despacio todo el cubo para poner las 2 aristas buenas detrás y a la izquierda…", "5.opposees": "Gira todo el cubo para que una arista buena quede a la izquierda (y la otra a la derecha)…", "6.amis": "Busca la esquina que ya está en su sitio y gira todo el cubo para ponerla delante a la derecha…"}, "tutoThen": {"2.haut": "luego gira D y vuelve a hacer el algoritmo", "4.point": "luego gira U para que la línea quede horizontal y haz el algoritmo de la línea", "7.c1": "el amarillo está arriba: luego U, llega la siguiente esquina", "7.c2": "el amarillo está arriba: luego U, llega la siguiente esquina", "7.c3": "el amarillo está arriba: luego U, llega la siguiente esquina", "7.c4": "el amarillo está arriba: luego U… ¡y todo encaja!"}, "cdEdge": "Arista blanca-{c}", "cdColors": {"B": "azul", "O": "naranja", "G": "verde", "R": "roja"}, "cdCaps": {"scr": "Aquí tienes un cubo mezclado: blanco arriba, azul a la derecha. Toca ▶ para ver cómo se construye la cruz.", "rot": "Gira todo el cubo para poner el centro {c} a la derecha.", "down": "Baja la arista a la cara de abajo (sin romper lo que ya está hecho).", "align": "Gira la cara de abajo hasta que la arista quede justo debajo del centro {c}.", "bas": "La arista está debajo del centro {c}: media vuelta de la cara derecha.", "milieu": "La arista está en la cara derecha: gírala hasta arriba.", "retournee": "Está arriba pero al revés: haz el algoritmo.", "ok": "¡Esta arista ya está en su sitio!", "done": "¡La cruz blanca está hecha! 🎉"}, "cdPlay": "Ver", "cdPause": "Pausa", "cdStep": "Siguiente movimiento", "cdNew": "Nueva mezcla", "cdCube": "cubo", "tutoPrev": "Anterior", "tutoNext": "Siguiente etapa", "tutoHold": "Cómo sujetar el cubo", "tutoGoal": "Tu objetivo", "tutoTurnMe": "↔ Gíralo con el dedo", "tutoHow": "Cómo hacerlo", "tutoDoneBtn": "¡He hecho esta etapa!", "tutoDoneOn": "Etapa conseguida", "tutoDoneUndo": "(toca para deshacer)", "tutoNextIs": "Siguiente:", "tutoSlow": "Lento", "tutoFast": "Normal", "tutoPauseBtn": "Pausa", "tutoGoBtn": "Seguir", "tutoStepBtn": "Siguiente movimiento", "tutoCases": "Casos posibles", "tutoPieces": "Las piezas", "tutoMoves": "Cada cara tiene una letra", "tutoNotation": "en", "tutoTryMoves": "Toca una letra: el cubo hace el movimiento", "tutoReset": "Reiniciar", "tutoNotaFr": "Versión francesa", "tutoNotaEn": "Versión inglesa", "tutoPrimeTxt": "girar en el otro sentido", "tutoHalfTxt": "media vuelta (180°)", "tutoFaceNames": {"R": "cara derecha", "L": "cara izquierda", "U": "cara de arriba", "D": "cara de abajo", "F": "cara de delante", "B": "cara de detrás"}, "tutoSteps": [{"goal": "Conocer los 3 tipos de piezas y la letra de cada cara.", "cases": {"edges": {"title": "Aristas", "text": "Piezas con 2 colores, en medio de los bordes del cubo. Hay 12."}, "corners": {"title": "Esquinas", "text": "Piezas con 3 colores, en las esquinas. Hay 8."}, "centers": {"title": "Centros", "text": "Piezas con 1 color, en medio de cada cara. Hay 6. Nunca se mueven: dan el color a su cara. El blanco está enfrente del amarillo, el naranja del rojo y el verde del azul."}}, "moves": [["R", "Derecha"], ["L", "Izquierda"], ["U", "Arriba"], ["D", "Abajo"], ["F", "Delante (hacia ti)"], ["B", "Detrás"]], "notes": ["Una letra sola = un cuarto de vuelta en sentido horario, mirando esa cara de frente. Mantén siempre el cubo frente a ti durante un algoritmo."]}, {"hold": "Centro blanco en la cara de arriba (U).", "goal": "Una cruz blanca arriba, con cada arista de la cruz del mismo color que el centro del lado.", "intro": ["Haz las aristas en este orden: azul, naranja, verde, roja.", "Mantén el blanco arriba. Baja la arista blanca-azul a la cara de abajo (D) y gira D hasta que quede justo debajo del centro azul. Sujeta el cubo con el centro azul a la derecha (R)."], "cases": {"bas": {"title": "La arista está debajo del centro azul", "text": "Gira la cara derecha (R) hasta que la arista llegue arriba, encima del centro azul."}, "milieu": {"title": "La arista está en la cara derecha", "text": "Lo mismo: gira R hasta que llegue arriba."}, "retournee": {"title": "Está arriba, pero al revés", "text": "El blanco mira hacia el lado: haz este algoritmo, con el centro azul todavía a la derecha."}}, "tips": ["Si la arista está bien, gira el cubo para poner el centro naranja a la derecha y repite. Cuando tu cruz se parezca al objetivo, ¡pasa a la etapa 3!"]}, {"hold": "La cruz blanca en la cara de arriba (U).", "goal": "Toda la cara blanca, con la primera fila de cada lado del color correcto.", "intro": ["Las esquinas tienen un lado blanco y otros 2 colores. Si la esquina está en la cara de abajo (D), gira D hasta que quede justo debajo de su sitio (delante a la derecha). Entonces se parece a uno de los 3 primeros casos."], "cases": {"droite": {"title": "El blanco mira a la derecha", "text": "Haz el algoritmo una vez."}, "dessous": {"title": "El blanco mira hacia abajo", "text": "Haz el algoritmo 3 veces."}, "devant": {"title": "El blanco mira hacia ti", "text": "Haz el algoritmo 5 veces."}, "haut": {"title": "La esquina está arriba, mal colocada", "text": "Bájala a la cara de abajo con este algoritmo y luego gira D para ponerla debajo de su sitio."}}, "tips": ["En resumen: repite el algoritmo hasta que la esquina esté bien. Haz lo mismo con las 4 esquinas blancas, ¡y ya tienes un tercio del cubo!"]}, {"hold": "Da la vuelta al cubo: la cara blanca terminada queda ahora abajo (D).", "goal": "Las dos primeras capas: el blanco y la fila central.", "intro": ["Gira la cara de arriba (U) hasta que el color delantero de una arista de arriba (sin amarillo) coincida con el centro de debajo: forma una línea vertical.", "El color de encima de esa arista te dice hacia qué lado debe ir."], "cases": {"droite": {"title": "La arista debe ir a la derecha", "text": "Aquí el de arriba es rojo y el centro rojo está a la derecha."}, "gauche": {"title": "La arista debe ir a la izquierda", "text": "Aquí el de arriba es naranja y el centro naranja está a la izquierda."}, "coincee": {"title": "Una arista está en medio, pero mal", "text": "Haz uno de los dos algoritmos: vuelve a subir y luego la colocas como siempre."}}, "tips": ["Sigue hasta que las 4 aristas centrales estén en su sitio: ¡dos tercios hechos!"]}, {"hold": "El amarillo en la cara de arriba (U).", "goal": "Una cruz amarilla arriba. Los lados de las aristas todavía no tienen que coincidir.", "intro": ["Mira la cara de arriba y busca el dibujo que se parece a tu cubo. Si ya tienes la cruz, pasa a la siguiente etapa."], "cases": {"point": {"title": "Solo el centro amarillo", "text": "Haz este algoritmo y vuelve a comparar con los dos casos siguientes."}, "L": {"title": "Una forma de L", "text": "Pon la L arriba a la izquierda, como aquí, y haz el algoritmo."}, "ligne": {"title": "Una línea", "text": "Pon la línea horizontal, como aquí, y haz el algoritmo."}}, "tips": ["Truco: puedes aprender un solo algoritmo, el de la línea (F R U R' U' F'), y usarlo en los 3 casos. Antes de cada intento, pon la L arriba a la izquierda o la línea horizontal, y vuelve a hacer el algoritmo. Hace falta 1 intento para la línea, 2 para la L y 3 para el punto."]}, {"hold": "La cruz amarilla en la cara de arriba (U). ¡Fíjate bien en la orientación del cubo para no perder tiempo!", "goal": "La cruz amarilla, con cada arista del mismo color que el centro del lado.", "intro": ["Gira U hasta que 2 aristas estén alineadas con su centro. Hay dos casos posibles."], "cases": {"cotes": {"title": "2 aristas vecinas están bien", "text": "Ponlas detrás y a la izquierda (aquí el cubo se ve desde atrás) y haz la silla: se levanta (R), se va lejos (U U), su silla se cae (R'), vuelve (U'), la recoge (R), se sube encima (U'), se sienta (R'). Luego solo U'."}, "opposees": {"title": "2 aristas opuestas están bien", "text": "Haz la silla una vez: llegas al caso de arriba."}}}, {"hold": "La cruz amarilla alineada arriba (U).", "goal": "Cada esquina en su sitio: sus 3 colores coinciden con los centros de alrededor, aunque esté girada.", "intro": ["Pon una esquina que ya esté en su sitio delante a la derecha, como aquí."], "cases": {"amis": {"title": "La técnica de los amigos", "text": "Sus amigos de la izquierda suben (L'), va a verlos (U), sus amigos de la derecha suben (R), va a verlos (U'), los de la izquierda bajan (L), se despide (U), los de la derecha bajan (R') y vuelve a casa (U'). Repite hasta que las 4 esquinas estén en su sitio."}}, "tips": ["Si al principio ninguna esquina está en su sitio, haz los amigos una vez desde cualquier posición: una quedará bien."]}, {"hold": "El amarillo arriba (U). La esquina que hay que girar está siempre delante de ti, arriba a la derecha.", "goal": "¡El cubo resuelto! Es el mismo algoritmo que para subir las esquinas blancas (etapa 3): R' D' R D.", "intro": ["1. Sujeta el cubo frente a ti, con la esquina que hay que girar arriba a la derecha.", "2. Haz R' D' R D, una y otra vez, hasta que el amarillo de esa esquina quede arriba (2 o 4 veces).", "3. En cuanto el amarillo aparezca arriba, termina el algoritmo hasta la última D y haz U: la siguiente esquina llega arriba a la derecha.", "4. Repite R' D' R D para cada esquina, sin girar nunca todo el cubo.", "Aquí tienes un ejemplo completo, esquina a esquina:"], "cases": {"c1": {"title": "1.ª esquina: 4 veces, luego U", "text": "El amarillo mira hacia ti: algoritmo × 4, luego U."}, "c2": {"title": "2.ª esquina: 4 veces, luego U", "text": "U ha movido la capa de arriba un paso: la fila roja ha pasado delante, y la esquina que acabamos de terminar está arriba a la izquierda (amarillo arriba). Es normal, ¡al final todo se alinea con los centros! La esquina que hay que girar está arriba a la derecha, amarillo hacia ti: algoritmo × 4."}, "c3": {"title": "3.ª esquina: 2 veces, luego U", "text": "El amarillo mira a la derecha: algoritmo × 2, luego U."}, "c4": {"title": "4.ª esquina: 2 veces, luego U", "text": "Después de esta última esquina todo vuelve a su sitio: ¡el cubo está resuelto!"}}, "tips": ["Después de la primera esquina el cubo parece muy mezclado. No te preocupes, sigue: todo vuelve cuando las 4 esquinas están hechas. ¡Nunca gires todo el cubo entre algoritmos!", "Truco avanzado: en vez de hacer el algoritmo 4 veces, haz dos veces su inverso: D' R' D R.", "¡Bien hecho, has resuelto tu cubo! Ahora practica para ir más rápido."]}], "tutoSoon": "Muy pronto", "tutoSoonLong": "Este vídeo llega muy pronto. ¡Vuelve en una próxima actualización!", "tutoChapters": [{"t": "Conocer tu cubo", "s": "Las piezas y las letras de los movimientos"}, {"t": "La cruz blanca", "s": "Blanco arriba, aristas alineadas"}, {"t": "Las esquinas blancas", "s": "Terminar la capa blanca"}, {"t": "La capa central", "s": "El blanco va abajo"}, {"t": "La cruz amarilla", "s": "Capa superior, paso 1"}, {"t": "La cruz amarilla alineada", "s": "La técnica de la silla"}, {"t": "Esquinas en su sitio", "s": "La técnica de los amigos"}, {"t": "Girar las esquinas amarillas", "s": "Una esquina cada vez · la última etapa"}], "themeLight": "Tema claro", "themeDark": "Tema oscuro", "civiComingTitle": "¡Muy pronto!", "civiComingSub": "Estamos construyendo con cuidado este nuevo mundo. Vuelve pronto para descubrir las Civilizaciones antiguas.", "htGeneral": "La idea", "htGeneralTxt": "La app te muestra una cara del cubo. Reprodúcela en tu cubo real lo más rápido posible. El tiempo se para cuando tocas la cuadrícula. Abajo te esperan cuatro modos.", "htFace": "🎯 Solo", "htFaceTxt": "Reproduce la cara mostrada lo más rápido posible. El tiempo se para en cuanto tocas la cuadrícula. Sencillo, rápido, perfecto para batir tu récord.", "htReverse": "⏳ Reverse", "htReverseTxt": "La misma idea, al revés: elige un tiempo límite (60/45/30/15/5 s) y reproduce la cara antes de que se acabe.", "htDuel": "⚔️ Duelo", "htDuelTxt": "2 jugadores, 5 rondas. Pon el móvil entre los dos. Cada uno mezcla el cubo del otro. Al YA, reproducid la cara. El primero que termina toca HE TERMINADO. ¿Cara incorrecta? Toca el tiempo del jugador → penalización de +30 s 😈. Gana el total más bajo.", "htBlind": "🙈 A ciegas", "htBlindTxt": "Memoriza la cara antes de que desaparezca detrás de un velo y rehazla de memoria. Elige tu tiempo para memorizar, de 2 a 8 segundos.", "htChrono": "🧩 Crono cubo", "htChronoTxt": "Cronometra la resolución completa de tu cubo, desde la mezcla hasta la última pieza. Cuenta atrás de 3 segundos antes de empezar. Disponible en los 3 cubos: Monstro, Clásico y Sudo.", "htDaily": "🗓️ Reto del día", "htDailyTxt": "Hoy, la misma cara para todos los jugadores del mundo. Un intento cronometrado al día: ¡compárate con tus amigos!", "htTip": "💡 Consejo", "htTipTxt": "¡No necesitas saber resolver el cubo! Basta con reproducir la cara mostrada. Perfecto para principiantes.", "gotIt": "Entendido", "ctxReady": "Prepara tu cubo y pulsa YA", "ctxPlaying": "Reproduce esta cara en tu cubo", "ctxReverse": "¡Reprodúcela antes de que se acabe el tiempo!", "ctxBlindReady": "¡Memoriza rápido, la cara va a desaparecer!", "ctxBlindMemo": "Memoriza la cara antes de que desaparezca...", "ctxBlindHidden": "¡Rehazla de memoria y toca cuando termines!", "ctxDuelReady": "Mezclad vuestros cubos y pulsad YA", "ctxDuelPlaying": "Reproducid la cara: el primero que termine toca su botón", "ctxDuelDone": "Revisad las caras. ¿Cara incorrecta? Toca el tiempo → +30 s", "ctxChronoReady": "¿Cubo mezclado en la mano? Pulsa YA para la cuenta atrás", "ctxDailyReady": "Un solo intento hoy. ¿Listo?", "step": "Etapa", "nextStep": "Siguiente →", "savants": "EL ESTUCHE DE LOS CIENTÍFICOS", "savantsSub": "6 genios · 48 símbolos", "savantsIntro": "Cada cara del cubo la encarna un genio rodeado de 8 símbolos. Toca una ficha para abrirla, toca un símbolo para descubrir su significado y el retrato del centro para saber más sobre el genio.", "symbols": "símbolos", "seeOnSite": "🌐 Ver en rurucube.com", "discTotal": "{n} / {t} símbolos descubiertos", "discQuizDone": "{n} / {t} cuestionarios superados", "discSeen": "{n} / {t} descubiertos", "discQuizBtn": "Quiz", "discQuizSub": "4 preguntas para ponerte a prueba", "disc3d": "Cubo 3D", "discBioMore": "Leer la ficha completa", "discQImg": "¿Qué símbolo representa “{x}”?", "discQName": "¿Cómo se llama este símbolo?", "discGood": "¡Bien, correcto!", "discBad": "¡Incorrecto! Era:", "discNext": "Siguiente pregunta", "discSeeScore": "Ver mi puntuación", "discResult": "Tu puntuación: {n} / 4", "discStar": "⭐ ¡Quiz superado! Has ganado la estrella.", "discAlmost": "Necesitas 3 respuestas correctas para la estrella. ¡Inténtalo de nuevo!", "discRetry": "Jugar otra vez", "discBack": "Volver", "discPrev": "Anterior", "discNextSym": "Siguiente", "discShopTitle": "El cubo de verdad", "discShopSub": "Para jugar en familia, de verdad", "discShopBtn": "rurucube.com", "savantsTile": "CONOCIMIENTO", "savantsTileSub": "Descifra las 6 caras de los genios", "civi": "Civilizaciones antiguas", "tuto": "Tutorial", "civiSub": "6 civilizaciones, 8 símbolos cada una", "civiIntro": "🌍 Cada civilización esconde 8 símbolos tallados en piedra. Toca una ficha para abrirla, toca un símbolo para descubrir su significado y el emblema del centro para saber más sobre la civilización.", "kidsLabel": "🧒 Niño", "teenLabel": "🎓 Joven y adulto", "ageToggleHint": "Elige tu nivel de lectura: definiciones cortas y sencillas para niños, completas para jóvenes y adultos.", "savantsTapHint": "Toca un símbolo para descubrir su definición", "bioBirth": "Nacimiento", "bioDeath": "Muerte", "bioPath": "Trayectoria", "bioVision": "Visión", "chooseGame": "Elige tu universo", "switchCube": "Cambiar de cubo", "uni1": "Concentración y velocidad", "uni1Sub": "Tres cubos, un cronómetro", "uni2": "Concentración y aprendizaje", "uni2Sub": "Aprende jugando", "uni3": "Aprender y mejorar", "uni3Sub": "Domina tu cubo y luego sigue tu progreso", "speedFace": "SPEED FACE", "speedFaceSub": "Juega con tu propio cubo 3×3", "scienceCube": "EL CUBO DE LA CIENCIA", "scienceCubeSub": "6 genios · 48 símbolos por explorar", "nudge": "¿Te gusta? Con el Monstrocube es aún más divertido 🟢", "nudgeBtn": "Descubrir →"},
};

/* ─── Stockage (localStorage si dispo, sinon mémoire) ─────────── */
const SKEY = "rurucube_v3";
let MEM = {};
/* Les données de jeu sont désormais rangées par profil (voir plus bas).
   loadS/saveS lisent et écrivent celles du profil actif : tout le reste
   du code continue de fonctionner sans modification. */
function loadS(){ const r=loadRoot(); return (r.profiles[r.current] && r.profiles[r.current].data) || {}; }
function saveS(d){ const r=loadRoot(); if(!r.profiles[r.current]) return; r.profiles[r.current].data=d; saveRoot(r); }

/* ═══ PROFILS DE JOUEURS ════════════════════════════════════════
   Plusieurs personnes partagent le même appareil : chacune a ses
   records, son historique et son propre défi du jour.
   Tout reste dans localStorage, sous la même clé qu'avant.
   ═══════════════════════════════════════════════════════════════ */
const PROFILE_EMOJIS = ["🦊","🐻","🐼","🦁","🐸","🐙","🦄","🐝","🐳","🦖","🐧","🐨"];

function newProfileId(){ return "p"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36); }

/* Lit la racine du stockage et migre l'ancien format le cas échéant */
function loadRoot(){
  let v = null;
  try{ v = JSON.parse(localStorage.getItem(SKEY) || "null"); }catch(e){ v = null; }
  if(!v || typeof v!=="object") v = MEM && MEM.profiles ? MEM : null;
  if(!v || typeof v!=="object") v = {};

  if(!v.profiles){
    /* Migration : les anciennes données étaient posées à la racine.
       On les conserve dans un premier profil pour ne rien perdre. */
    const anciennes = {};
    for(const k of Object.keys(v)) if(k!=="profiles" && k!=="current") anciennes[k] = v[k];
    const id = "p1";
    v = { current:id, profiles:{ [id]:{ name:"Joueur 1", emoji:"🦊", data:anciennes, born:Date.now() } } };
    saveRoot(v);
  }
  if(!v.profiles[v.current]) v.current = Object.keys(v.profiles)[0];
  return v;
}
function saveRoot(r){ MEM = r; try{ localStorage.setItem(SKEY, JSON.stringify(r)); }catch(e){} }

/* Écrit dans les données d'un profil qui n'est pas forcément l'actif
   (nécessaire pour le duel, qui met à jour les deux joueurs). */
function saveProfileData(id, transformer){
  const r=loadRoot(); const p=r.profiles[id];
  if(!p) return;
  p.data = transformer(p.data || {});
  saveRoot(r);
}
function listProfiles(){ const r=loadRoot(); return Object.entries(r.profiles).map(([id,p])=>({id,...p})); }
function currentProfile(){ const r=loadRoot(); return { id:r.current, ...r.profiles[r.current] }; }
function switchProfile(id){ const r=loadRoot(); if(r.profiles[id]){ r.current=id; saveRoot(r); } }
function addProfile(name, emoji, devenirCourant=true){
  const r=loadRoot(); const id=newProfileId();
  r.profiles[id] = { name:(name||"").trim().slice(0,14) || "Joueur", emoji:emoji||"🦊", data:{}, born:Date.now() };
  if(devenirCourant) r.current = id;
  saveRoot(r); return id;
}
function removeProfile(id){
  const r=loadRoot();
  if(Object.keys(r.profiles).length<=1) return false;   /* on garde toujours un profil */
  delete r.profiles[id];
  if(r.current===id) r.current = Object.keys(r.profiles)[0];
  saveRoot(r); return true;
}

/* ─── Écran d'accueil (splash + choix langue/prénom au premier lancement) ─── */
function isOnboarded(){ return !!loadRoot().onboarded; }
function finishOnboarding(name, emoji){
  const r=loadRoot(); const p=r.profiles[r.current];
  if(p){
    if(name) p.name = name.trim().slice(0,14);
    if(emoji) p.emoji = emoji;
  }
  r.onboarded = true;
  saveRoot(r);
}

/* ─── Fenêtre de choix / gestion des profils ─────────────────── */
function ProfileModal({ t, onClose, onChange }){
  const [profils,setProfils] = useState(listProfiles());
  const [cur,setCur] = useState(currentProfile().id);
  const [ajout,setAjout] = useState(false);
  const [nom,setNom] = useState("");
  const [emo,setEmo] = useState(PROFILE_EMOJIS[0]);
  const [aSupprimer,setASupprimer] = useState(null);

  const rafraichir = ()=>{ setProfils(listProfiles()); setCur(currentProfile().id); onChange&&onChange(); };
  const choisir = (id)=>{ switchProfile(id); rafraichir(); onClose(); };
  const creer = ()=>{ if(!nom.trim()) return; addProfile(nom,emo); setNom(""); setAjout(false); rafraichir(); onClose(); };
  const supprimer = (id)=>{ removeProfile(id); setASupprimer(null); rafraichir(); };

  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:120,background:"rgba(8,6,20,.78)",
      display:"flex",alignItems:"center",justifyContent:"center",padding:16,backdropFilter:"blur(3px)"}}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:380,maxHeight:"86vh",overflowY:"auto",
        background:`linear-gradient(170deg,${PAL.card},${PAL.bg2})`,borderRadius:24,padding:"20px 18px",
        boxShadow:`0 0 0 2px ${PAL.gold}, 0 20px 50px rgba(0,0,0,.6)`}}>

        <div style={{display:"flex",alignItems:"center",marginBottom:4}}>
          <div style={{flex:1,fontWeight:800,fontSize:19,color:PAL.text}}>{t.whoPlays}</div>
          <button onClick={onClose} style={{background:"transparent",border:"none",cursor:"pointer",
            color:PAL.textDim,fontSize:22,lineHeight:1,padding:4}}>✕</button>
        </div>
        <div style={{fontSize:12.5,color:PAL.textDim,fontWeight:600,marginBottom:16}}>{t.profilesSub}</div>

        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {profils.map(p=>{
            const actif = p.id===cur;
            const parties = Object.values(p.data||{}).reduce((a,uni)=>
              a + Object.values(uni||{}).reduce((b,st)=>b+((st&&st.games)||0),0), 0);
            return (
              <div key={p.id} style={{display:"flex",alignItems:"center",gap:10,borderRadius:16,padding:"11px 12px",
                background:actif?`linear-gradient(135deg,${PAL.gold}33,${PAL.card})`:PAL.bg2,
                boxShadow:`0 0 0 2px ${actif?PAL.gold:PAL.cardHi}`}}>
                <button onClick={()=>choisir(p.id)} style={{flex:1,minWidth:0,display:"flex",alignItems:"center",gap:11,
                  background:"transparent",border:"none",cursor:"pointer",textAlign:"left",padding:0}}>
                  <span style={{fontSize:26,flexShrink:0}}>{p.emoji}</span>
                  <span style={{flex:1,minWidth:0}}>
                    <span style={{display:"block",fontWeight:800,fontSize:15,color:PAL.text}}>{p.name}</span>
                    <span style={{display:"block",fontSize:12.5,color:PAL.textDim,fontWeight:600,marginTop:2}}>
                      {parties} {parties>1?t.progPlays:t.progPlay}
                    </span>
                  </span>
                  {actif&&<span style={{fontSize:16,color:PAL.gold,flexShrink:0}}>✓</span>}
                </button>
                {profils.length>1&&(
                  aSupprimer===p.id
                    ? <span style={{display:"flex",gap:6,flexShrink:0}}>
                        <button onClick={()=>supprimer(p.id)} style={{background:PAL.red,border:"none",borderRadius:10,
                          padding:"7px 10px",color:"#fff",fontWeight:700,fontSize:12.5,cursor:"pointer"}}>{t.confirmDel}</button>
                        <button onClick={()=>setASupprimer(null)} style={{background:"transparent",border:"none",
                          color:PAL.textDim,fontSize:12.5,fontWeight:700,cursor:"pointer"}}>{t.cancel}</button>
                      </span>
                    : <button onClick={()=>setASupprimer(p.id)} style={{background:"transparent",border:"none",
                        cursor:"pointer",color:PAL.textFaint,fontSize:16,padding:4,flexShrink:0}}>🗑️</button>
                )}
              </div>
            );
          })}
        </div>

        {ajout ? (
          <div style={{marginTop:14,background:PAL.bg2,borderRadius:16,padding:"14px 13px",
            boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
            <input value={nom} onChange={e=>setNom(e.target.value)} maxLength={14} placeholder={t.firstName}
              style={{width:"100%",background:PAL.card,border:`2px solid ${PAL.cardHi}`,borderRadius:12,
                padding:"11px 12px",color:PAL.text,fontSize:15,fontWeight:600,fontFamily:"inherit",outline:"none"}}/>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,margin:"12px 0 14px"}}>
              {PROFILE_EMOJIS.map(e=>(
                <button key={e} onClick={()=>setEmo(e)} style={{width:40,height:40,borderRadius:12,cursor:"pointer",
                  border:"none",fontSize:21,background:emo===e?`${PAL.gold}33`:PAL.card,
                  boxShadow:`0 0 0 2px ${emo===e?PAL.gold:PAL.cardHi}`}}>{e}</button>
              ))}
            </div>
            <div style={{display:"flex",gap:9}}>
              <button onClick={creer} disabled={!nom.trim()}
                style={{flex:1,border:"none",borderRadius:14,padding:"12px 8px",cursor:nom.trim()?"pointer":"default",
                  background:nom.trim()?`linear-gradient(180deg,${shade(PAL.gold,30)},${PAL.gold})`:PAL.cardHi,
                  color:nom.trim()?"#3a2a00":PAL.textFaint,fontWeight:800,fontSize:14,
                  boxShadow:nom.trim()?`0 4px 0 ${shade(PAL.gold,-70)}`:"none"}}>{t.createProfile}</button>
              <button onClick={()=>setAjout(false)} style={{background:"transparent",border:"none",
                color:PAL.textDim,fontWeight:700,fontSize:13,cursor:"pointer",padding:"0 10px"}}>{t.cancel}</button>
            </div>
          </div>
        ) : (
          <button onClick={()=>setAjout(true)} style={{width:"100%",marginTop:14,border:"none",cursor:"pointer",
            borderRadius:16,padding:"13px 8px",background:PAL.bg2,color:PAL.text,fontWeight:800,fontSize:14,
            boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>＋ {t.addProfile}</button>
        )}

        <div style={{fontSize:12.5,color:PAL.textFaint,fontWeight:600,marginTop:14,lineHeight:1.5,textAlign:"center"}}>
          {t.profilesFoot}
        </div>
      </div>
    </div>
  );
}


/* ─── Simulateur de cube (faces physiquement valides) ─────────── */
const CUBE_FACES = ["U","L","F","R","B","D"];
const CUBE_COLOR = { U:"yellow", L:"red", F:"green", R:"orange", B:"teal", D:"white" };
const OPPOSITE = { yellow:"white", white:"yellow", red:"orange", orange:"red", green:"teal", teal:"green" };
function cubeSolved(){ const s={}; for(const f of CUBE_FACES){ s[f]=[]; for(let i=0;i<9;i++) s[f].push({c:CUBE_COLOR[f],i}); } return s; }
function rotCW(a){ return [a[6],a[3],a[0],a[7],a[4],a[1],a[8],a[5],a[2]]; }
const CM = {
  U:(s)=>{ s.U=rotCW(s.U); const F=s.F.slice(),R=s.R.slice(),B=s.B.slice(),L=s.L.slice();
    for(let i=0;i<3;i++){ s.F[i]=R[i]; s.L[i]=F[i]; s.B[i]=L[i]; s.R[i]=B[i]; } },
  D:(s)=>{ s.D=rotCW(s.D); const F=s.F.slice(),R=s.R.slice(),B=s.B.slice(),L=s.L.slice();
    for(let i=6;i<9;i++){ s.F[i]=L[i]; s.R[i]=F[i]; s.B[i]=R[i]; s.L[i]=B[i]; } },
  R:(s)=>{ s.R=rotCW(s.R); const U=s.U.slice(),F=s.F.slice(),D=s.D.slice(),B=s.B.slice();
    [2,5,8].forEach(i=>{ s.F[i]=D[i]; s.U[i]=F[i]; }); s.B[6]=U[2];s.B[3]=U[5];s.B[0]=U[8];
    s.D[2]=B[6];s.D[5]=B[3];s.D[8]=B[0]; },
  L:(s)=>{ s.L=rotCW(s.L); const U=s.U.slice(),F=s.F.slice(),D=s.D.slice(),B=s.B.slice();
    [0,3,6].forEach(i=>{ s.F[i]=U[i]; s.D[i]=F[i]; }); s.B[8]=D[0];s.B[5]=D[3];s.B[2]=D[6];
    s.U[0]=B[8];s.U[3]=B[5];s.U[6]=B[2]; },
  F:(s)=>{ s.F=rotCW(s.F); const U=s.U.slice(),R=s.R.slice(),D=s.D.slice(),L=s.L.slice();
    s.U[6]=L[8];s.U[7]=L[5];s.U[8]=L[2]; s.R[0]=U[6];s.R[3]=U[7];s.R[6]=U[8];
    s.D[2]=R[0];s.D[1]=R[3];s.D[0]=R[6]; s.L[2]=D[0];s.L[5]=D[1];s.L[8]=D[2]; },
  B:(s)=>{ s.B=rotCW(s.B); const U=s.U.slice(),R=s.R.slice(),D=s.D.slice(),L=s.L.slice();
    s.U[0]=R[2];s.U[1]=R[5];s.U[2]=R[8];
    s.R[2]=D[8];s.R[5]=D[7];s.R[8]=D[6];
    s.D[8]=L[6];s.D[7]=L[3];s.D[6]=L[0];
    s.L[6]=U[0];s.L[3]=U[1];s.L[0]=U[2]; },
};
const CM_KEYS = ["U","D","R","L","F","B"];

/* RNG seedable (Défi du jour = même face pour tout le monde) */
function mulberry32(seed){ return function(){ let t = seed += 0x6D2B79F5;
  t = Math.imul(t ^ (t>>>15), t | 1); t ^= t + Math.imul(t ^ (t>>>7), t | 61);
  return ((t ^ (t>>>14)) >>> 0) / 4294967296; }; }
function strSeed(s){ let h=1779033703; for(let i=0;i<s.length;i++){ h=Math.imul(h^s.charCodeAt(i),3432918353); h=(h<<13)|(h>>>19);} return h>>>0; }

/* Générateurs de faces par skin */
function classicFace(rng){
  const R = rng || Math.random;
  const s = cubeSolved();
  const n = 18 + Math.floor(R()*12);
  for(let i=0;i<n;i++) CM[CM_KEYS[Math.floor(R()*6)]](s);
  const f = CUBE_FACES[Math.floor(R()*6)];
  return s[f].map(st=>({colorId:st.c, typeId:0}));
}
// Sudocube : vraie face d'un cube mélangé. Chaque sticker garde le chiffre de sa
// position d'origine (1..9 dans l'ordre de lecture sur chaque face du cube résolu),
// donc deux stickers collés sur une même pièce ne peuvent jamais coexister sur une
// face affichée -> toujours reproductible physiquement.
// ─── Carte des pièces, dérivée du moteur lui-même ──────────────────────────
// Deux stickers appartenant à la même pièce (arête ou coin) ne peuvent JAMAIS
// apparaître ensemble sur une face. On calcule cette carte une fois au démarrage.
const PIECE_OF = (()=>{
  const tag = ()=>{ const s={}; let id=0;
    for(const f of CUBE_FACES){ s[f]=[]; for(let i=0;i<9;i++) s[f].push({c:CUBE_COLOR[f],i,id:id++}); } return s; };
  const home = {}; { const s=tag(); for(const f of CUBE_FACES) for(let i=0;i<9;i++) home[f+i]=s[f][i].id; }
  const maps = CM_KEYS.map(m=>{ const s=tag(); CM[m](s); const pos={};
    for(const f of CUBE_FACES) for(let i=0;i<9;i++) pos[s[f][i].id]=f+i; return pos; });
  const slots=[]; for(const f of CUBE_FACES) for(let i=0;i<9;i++) slots.push(f+i);
  const together=(a,b)=>maps.every(pm=>((pm[home[a]]!==a)===(pm[home[b]]!==b)));
  const par={}; slots.forEach(x=>par[x]=x);
  const find=x=>par[x]===x?x:(par[x]=find(par[x]));
  for(let x=0;x<slots.length;x++) for(let y=x+1;y<slots.length;y++){
    if(slots[x][1]==="4"||slots[y][1]==="4") continue;           // centres : pièces isolées
    if(together(slots[x],slots[y])) par[find(slots[x])]=find(slots[y]);
  }
  // sticker "couleur-position" -> identifiant de pièce
  const map={};
  for(const f of CUBE_FACES) for(let i=0;i<9;i++) map[CUBE_COLOR[f]+"-"+i] = (i===4? "C"+f : find(f+i));
  return map;
})();

// Face "à motifs fixes" (Sudo & Monstro) : le motif (chiffre / monstre) reste à sa
// position i, et on choisit les COULEURS de façon que les 9 cases proviennent
// toujours de 9 pièces DIFFÉRENTES du cube -> face reproductible physiquement.
const ALL_COLORS = ["yellow","white","red","orange","green","teal"];
function patternFace(rng){
  const R = rng || Math.random;
  const shuf = a => { const r=a.slice(); for(let i=r.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [r[i],r[j]]=[r[j],r[i]]; } return r; };
  const used = new Set();
  const out = new Array(9);
  function place(i){
    if(i===9) return true;
    for(const c of shuf(ALL_COLORS)){
      const piece = PIECE_OF[c+"-"+i];
      if(used.has(piece)) continue;
      used.add(piece); out[i]={colorId:c, typeId:i};
      if(place(i+1)) return true;
      used.delete(piece);
    }
    return false;
  }
  place(0);
  return out;
}
function sudoFace(rng){ return patternFace(rng); }
function monstroFace(rng){ return patternFace(rng); }
function illusionFace(rng){ return patternFace(rng); }
/* ═══ MOTIFS ENFANTS — deux couleurs, formes reconnaissables ═════
   Chaque motif est une grille de 9 caractères, lue de gauche à droite
   et de haut en bas : "#" prend la couleur de la forme, "." celle du
   fond. Le fond est la couleur du centre de la face, ce qui rend tous
   ces motifs réalisables sur un vrai cube : il reste quatre arêtes et
   quatre coins de chaque couleur, de quoi composer n'importe laquelle
   de ces figures.
   ═══════════════════════════════════════════════════════════════ */
const MOTIFS = [
  /* lettres */
  { id:"L", nom:"L", g:"#..#..###" },
  { id:"T", nom:"T", g:"###.#..#." },
  { id:"H", nom:"H", g:"#.#####.#" },
  { id:"I", nom:"I", g:"###.#.###" },
  { id:"U", nom:"U", g:"#.##.####" },
  { id:"O", nom:"O", g:"####.####" },
  { id:"C", nom:"C", g:"####..###" },
  { id:"J", nom:"J", g:"..#..###." },
  { id:"X", nom:"X", g:"#.#.#.#.#" },
  { id:"Y", nom:"Y", g:"#.#.#..#." },
  /* pièces de Tetris */
  { id:"tetT", nom:"Tetris T", g:"###.#...." },
  { id:"tetL", nom:"Tetris L", g:"#..#..##." },
  { id:"tetJ", nom:"Tetris J", g:"..#..#.##" },
  { id:"tetS", nom:"Tetris S", g:".####...." },
  { id:"tetZ", nom:"Tetris Z", g:"##..##..." },
  { id:"tetO", nom:"Tetris O", g:"##.##...." },
  { id:"tetI", nom:"Tetris I", g:"#..#..#.." },
  /* figures simples */
  { id:"croix",    nom:"Croix",    g:".#.###.#." },
  { id:"coins",    nom:"Coins",    g:"#.#...#.#" },
  { id:"point",    nom:"Point",    g:"....#...." },
  { id:"escalier", nom:"Escalier", g:"#...#...#" },
  { id:"pyramide", nom:"Pyramide", g:".#.###..." },
  { id:"drapeau",  nom:"Drapeau",  g:"######..." },
];

const MOTIF_COULEURS = ["white","orange","yellow","red","green","teal"];

/* Fabrique une face à partir d'un motif tiré au sort. */
function motifFace(rng){
  const R = rng || Math.random;
  const m = MOTIFS[Math.floor(R()*MOTIFS.length)];
  const fond = MOTIF_COULEURS[Math.floor(R()*6)];
  let forme = fond;
  while(forme===fond) forme = MOTIF_COULEURS[Math.floor(R()*6)];
  return m.g.split("").map((c,i)=>({ colorId: c==="#" ? forme : fond, typeId:i }));
}

/* Sudocube : fond indigo avec des halos aux couleurs du logo (rouge, bleu, vert, jaune, orange) */
const SUDO_BG = "radial-gradient(circle at 0% 0%, rgba(255,59,92,.42), transparent 42%), radial-gradient(circle at 100% 6%, rgba(47,123,255,.5), transparent 44%), radial-gradient(circle at 0% 60%, rgba(47,212,107,.36), transparent 40%), radial-gradient(circle at 100% 72%, rgba(255,214,10,.36), transparent 40%), radial-gradient(circle at 50% 104%, rgba(255,138,26,.42), transparent 46%), linear-gradient(180deg,#1d1748,#100c2c)";
const SKINS = {
  classic: { name:"classic", sprites:()=>CLASSIC_SPRITES, gen:classicFace, color:"#c69c6d", emoji:"🎨" },
  monstro: { name:"monstro", sprites:()=>MONSTER_SPRITES, gen:monstroFace, color:PAL.green, emoji:"👾" },
  sudoku:  { name:"sudoku",  sprites:()=>SUDOKUBE_SPRITES, gen:sudoFace,   color:"#38b6ff",  emoji:"🔢" },
  illusion:{ name:"illusion",sprites:()=>ILLUSION_SPRITES, gen:illusionFace, color:"#8b5cf6", emoji:"🌀" },
  /* Sudocube Mono : 6 faces identiques -> uniquement des modes de résolution complète */
  sudomono:{ name:"sudomono", sprites:()=>SUDOKUBE_SPRITES, gen:sudoFace, color:"#ff3b4e", emoji:"🔢" },
  chesscube:{ name:"chesscube", sprites:()=>SUDOKUBE_SPRITES, gen:sudoFace, color:"#ffcc33", emoji:"♞" },
  sudocolor:{ name:"sudocolor", sprites:()=>SUDOKUBE_SPRITES, gen:sudoFace, color:"#9b4dde", emoji:"🎨" },
};
/* univers où l'on résout le cube en entier (pas de face à reproduire) */
const FULL_SOLVE = ["sudomono","chesscube","sudocolor"];
function todayKey(){ const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function dailyFace(skin){ const rng = mulberry32(strSeed(todayKey()+"·"+skin)); return SKINS[skin].gen(rng); }

/* ─── Défi du jour : temps restant avant le prochain (minuit local) ─── */
function msToMidnight(){ const n=new Date(); const m=new Date(n); m.setHours(24,0,0,0); return m-n; }
function fmtHMS(ms){
  const s=Math.max(0,Math.floor(ms/1000));
  const h=Math.floor(s/3600), mi=Math.floor((s%3600)/60), se=s%60;
  return `${h}h ${String(mi).padStart(2,"0")}m ${String(se).padStart(2,"0")}s`;
}
function DailyCountdown({ t, color }){
  const [left,setLeft] = useState(msToMidnight());
  useEffect(()=>{ const id=setInterval(()=>setLeft(msToMidnight()),1000); return ()=>clearInterval(id); },[]);
  return (
    <div style={{fontSize:13,fontWeight:700,color:color||PAL.gold,marginTop:8,fontVariantNumeric:"tabular-nums"}}>
      ⏳ {t.dailyNext} {fmtHMS(left)}
    </div>
  );
}

/* ─── Ordinateur : la barre espace démarre / arrête le chrono ─── */
const isDesktop = typeof window!=="undefined" && !!window.matchMedia && window.matchMedia("(pointer:fine)").matches;
function useSpaceKey(handler, enabled){
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(()=>{
    if(enabled===false) return;
    function onKey(e){
      if(e.code!=="Space" && e.key!==" " && e.key!=="Spacebar") return;
      if(e.repeat) return;
      const el = document.activeElement;
      const tag = el && el.tagName;
      if(tag==="INPUT" || tag==="TEXTAREA" || (el && el.isContentEditable)) return;
      e.preventDefault();          // évite le scroll ET le double clic sur un bouton focus
      ref.current && ref.current();
    }
    window.addEventListener("keydown", onKey);
    return ()=>window.removeEventListener("keydown", onKey);
  },[enabled]);
}

/* Format temps */
function fmt(ms){
  if(ms==null) return "—";
  const s = ms/1000;
  if(s<60) return s.toFixed(2)+"s";
  const m = Math.floor(s/60); const r = s-m*60;
  return m+":"+r.toFixed(1).padStart(4,"0");
}

/* ─── Détection paysage / desktop (réactive au resize & rotation) ─── */
function useWide(){
  const get = ()=> typeof window!=="undefined" && window.innerWidth>=760 && window.innerWidth>window.innerHeight;
  const [wide,setWide] = useState(get);
  useEffect(()=>{
    function onResize(){ setWide(get()); }
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return ()=>{ window.removeEventListener("resize", onResize); window.removeEventListener("orientationchange", onResize); };
  },[]);
  return wide;
}

/* ─── Styles globaux ──────────────────────────────────────────── */
function GlobalStyles(){
  return <style>{`
    @keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
    @keyframes pop{0%{transform:scale(0.6);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
    @keyframes scrIn{0%{transform:translateX(26px);opacity:0}100%{transform:none;opacity:1}}
    @keyframes scrBack{0%{transform:translateX(-26px);opacity:0}100%{transform:none;opacity:1}}
    @media (prefers-reduced-motion: reduce){ .scr{animation:none!important} }
    @keyframes wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
    @keyframes slideUp{0%{transform:translateY(16px);opacity:0}100%{transform:translateY(0);opacity:1}}
    @keyframes bgshift{0%,100%{transform:translate(0,0)}50%{transform:translate(-2%,2%)}}
    @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
    @keyframes confettiFall{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(540deg);opacity:.6}}
    .stagger>*{animation:slideUp .4s ease-out backwards}
    .stagger>*:nth-child(1){animation-delay:.03s}.stagger>*:nth-child(2){animation-delay:.09s}
    .stagger>*:nth-child(3){animation-delay:.15s}.stagger>*:nth-child(4){animation-delay:.21s}
    .stagger>*:nth-child(5){animation-delay:.27s}.stagger>*:nth-child(6){animation-delay:.33s}
    *{-webkit-tap-highlight-color:transparent}
    html{scroll-behavior:smooth}
    button{font-family:'Fredoka',sans-serif;user-select:none}
    img{user-select:none;-webkit-user-drag:none}
  `}</style>;
}
function Bg({ light }){
  /* Fond complètement noir (clair sur les pages Split Race / Entraînement) */
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,background:light?"linear-gradient(180deg,#f6f8fc 0%,#e6eaf4 100%)":"#000"}}/>;
}
function AgeToggle({ kids, toggleKids, t, color }){
  return (
    <div style={{width:"100%",maxWidth:360,marginBottom:14,display:"flex",gap:8}}>
      {[{v:false,label:t.teenLabel},{v:true,label:t.kidsLabel}].map(o=>(
        <button key={String(o.v)} onClick={()=>toggleKids(o.v)} style={{flex:1,padding:"10px 6px",border:"none",borderRadius:14,cursor:"pointer",
          background:kids===o.v?`linear-gradient(180deg,${shade(color,35)},${color} 50%)`:"#f5efe2",
          color:"#2a2012",fontWeight:700,fontSize:13,
          boxShadow:kids===o.v?`0 3px 0 ${shade(color,-40)}, 0 0 0 2px ${PAL.gold}`:`0 3px 0 #b9ac93, 0 0 0 2px ${PAL.gold}`}}>{o.label}</button>
      ))}
    </div>
  );
}
function Confetti(){
  const colors=[PAL.gold,PAL.pink,PAL.green,PAL.blue,PAL.orange,PAL.purple];
  const pieces=Array.from({length:26},(_,i)=>({left:(i*3.8+Math.random()*3)+"%",delay:(Math.random()*0.5)+"s",dur:(1.2+Math.random()*1.2)+"s",color:colors[i%colors.length],size:6+Math.random()*7}));
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:60,overflow:"hidden"}}>
      {pieces.map((p,i)=>(<div key={i} style={{position:"absolute",top:-12,left:p.left,width:p.size,height:p.size,background:p.color,borderRadius:i%3===0?"50%":3,animation:`confettiFall ${p.dur} ease-in ${p.delay} forwards`,boxShadow:`0 0 6px ${p.color}66`}}/>))}
    </div>
  );
}

/* ─── Boutons ─────────────────────────────────────────────────── */
function CandyBtn({ onClick, color, children, small, ring }){
  const [press,setPress]=useState(false);
  return (
    <button onClick={onClick} onPointerDown={()=>setPress(true)} onPointerUp={()=>setPress(false)} onPointerLeave={()=>setPress(false)}
      style={{ width:small?"auto":"100%", padding:small?"12px 26px":"17px 20px",
        background:`linear-gradient(180deg,${shade(color,35)},${color} 45%)`, border:`2px solid ${ring||PAL.gold}`, borderRadius:20,
        boxShadow:press?`0 2px 0 ${shade(color,-40)}`:`0 6px 0 ${shade(color,-40)}, 0 8px 20px ${color}44, inset 0 2px 4px rgba(255,255,255,.45)`,
        transform:press?"translateY(4px)":"none", color:"#1a1228", fontWeight:700, fontSize:small?16:19,
        letterSpacing:1, cursor:"pointer", transition:"all .1s" }}>{children}</button>
  );
}
function ComingSoonScreen({ onBack, t }){
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"20px 16px",minHeight:"100vh",position:"relative",zIndex:1,textAlign:"center"}}>
      <div style={{position:"absolute",top:20,left:16}}>
        <GhostBtn onClick={onBack} color={PAL.gold}>←</GhostBtn>
      </div>
      <img src={CIVI_BTN} alt={t.civi} style={{width:"100%",maxWidth:340,marginBottom:26,filter:"drop-shadow(0 8px 22px rgba(0,0,0,.45))"}}/>
      <div style={{fontSize:52,marginBottom:10,animation:"floaty 4s ease-in-out infinite"}}>🏗️</div>
      <div style={{fontSize:22,fontWeight:700,color:PAL.text,marginBottom:10}}>{t.civiComingTitle}</div>
      <div style={{fontSize:15,color:PAL.textDim,maxWidth:320,lineHeight:1.6,marginBottom:24}}>{t.civiComingSub}</div>
      <GhostBtn onClick={onBack} color={PAL.gold}>{t.menu}</GhostBtn>
    </div>
  );
}
/* ═══ ÉCRAN TUTORIEL — une vidéo par étape ══════════════════════
   Colle entre les guillemets le lien YouTube de la vidéo de chaque
   étape (lien complet, lien court youtu.be ou lien Shorts : tout marche).
   Chaîne vide = pas de vidéo : le bloc vidéo n'apparaît pas sur l'étape.
   Optionnel : ytEn / ytDe pour une version anglaise / allemande
   (sinon la vidéo française est montrée à tous).
   vertical:true si la vidéo est filmée en vertical (format Shorts).
   ═══════════════════════════════════════════════════════════════ */
const TUTO_VIDEOS = [
  { id:"pieces",        yt:"https://youtu.be/v5Jeh9WXk2k", ytEn:"", ytDe:"", vertical:false },   /* 1 · les pièces et les mouvements */
  { id:"croix",         yt:"https://youtu.be/b3eBxadFqLg", ytEn:"", ytDe:"", vertical:false },   /* 2 · la croix blanche bien alignée */
  { id:"couronne1",     yt:"https://youtu.be/EAvKMfUPY34", ytEn:"", ytDe:"", vertical:false },   /* 3 · la première couronne */
  { id:"couronne2",     yt:"https://youtu.be/Z0FcnIqjxus", ytEn:"", ytDe:"", vertical:false },   /* 4 · la deuxième couronne */
  { id:"croixJaune",    yt:"https://youtu.be/wTpdzoUe6XE", ytEn:"", ytDe:"", vertical:false },   /* 5 · la croix jaune */
  { id:"croixAlignee",  yt:"https://youtu.be/NrC6O5lxVnE", ytEn:"", ytDe:"", vertical:false },   /* 6 · la croix jaune bien alignée */
  { id:"coinsPlaces",   yt:"https://youtu.be/M48FUigUDCw", ytEn:"", ytDe:"", vertical:false },   /* 7 · les coins à leur place */
  { id:"coinsTournes",  yt:"https://youtu.be/UhhuSJhpl14", ytEn:"", ytDe:"", vertical:false },   /* 8 · les coins bien tournés */
];
/* identifiant YouTube à partir d'un lien collé (ou d'un identifiant seul) */
const ytIdOf = s=>{ s=(s||"").trim(); if(!s) return "";
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(s) ? s : ""); };
const tutoVideoOf = (idx,t)=>{ const v=TUTO_VIDEOS[idx]; if(!v) return null; const L=LANG_OF(t);
  const id = ytIdOf((L==="en"&&v.ytEn)||(L==="de"&&v.ytDe)||v.yt); return id ? {id,vertical:!!v.vertical} : null; };
/* lecteur léger : la miniature s'affiche, YouTube ne se charge qu'au toucher */
function TutoVideo({ t, video, col }){
  const [play,setPlay] = useState(false);
  const ratio = video.vertical ? "9 / 16" : "16 / 9";
  return (
    <div style={{marginBottom:14}}>
      <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:PAL.textDim,margin:"0 0 9px"}}>🎬 {t.tutoVideo.toUpperCase()}</div>
      <div style={{position:"relative",width:"100%",maxWidth:video.vertical?300:"100%",margin:"0 auto",aspectRatio:ratio,borderRadius:16,overflow:"hidden",
        background:"#000",boxShadow:`0 0 0 2px ${col}88, 0 8px 22px rgba(0,0,0,.45)`}}>
        {play
          ? <iframe src={"https://www.youtube-nocookie.com/embed/"+video.id+"?autoplay=1&rel=0&playsinline=1&modestbranding=1"}
              title={t.tutoVideo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
              style={{position:"absolute",inset:0,width:"100%",height:"100%",border:"none"}}/>
          : <button onClick={()=>setPlay(true)} aria-label={t.tutoVideo}
              style={{position:"absolute",inset:0,width:"100%",height:"100%",border:"none",padding:0,cursor:"pointer",background:"#000"}}>
              <img src={"https://i.ytimg.com/vi/"+video.id+"/hqdefault.jpg"} alt="" loading="lazy"
                style={{width:"100%",height:"100%",objectFit:"cover",display:"block",opacity:.85}}/>
              <span style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",width:68,height:68,borderRadius:"50%",
                display:"flex",alignItems:"center",justifyContent:"center",background:col,boxShadow:"0 6px 20px rgba(0,0,0,.55)",
                fontSize:28,color:"#1a1228",paddingLeft:5}}>▶</span>
            </button>}
      </div>
    </div>
  );
}

function TutoMovesCube({ t, fr, labels }){
  const stageRef = useRef(null);
  const api = useRef({});
  const [status,setStatus] = useState("loading");
  useEffect(()=>{
    let dead=false, raf=0; const cleanups=[];
    loadThree().then(THREE=>{
      if(dead) return;
      const stage = stageRef.current;
      const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      Object.assign(renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",touchAction:"none"});
      stage.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32,1,0.1,100);
      scene.add(new THREE.AmbientLight(0xffffff,.6));
      const dl = new THREE.DirectionalLight(0xffffff,.8); dl.position.set(4,6,5); scene.add(dl);
      const V=(x,y,z)=>new THREE.Vector3(x,y,z);
      const FACES={ F:{n:V(0,0,1),r:V(1,0,0),u:V(0,1,0)}, B:{n:V(0,0,-1),r:V(-1,0,0),u:V(0,1,0)},
        R:{n:V(1,0,0),r:V(0,0,-1),u:V(0,1,0)}, L:{n:V(-1,0,0),r:V(0,0,1),u:V(0,1,0)},
        U:{n:V(0,1,0),r:V(1,0,0),u:V(0,0,-1)}, D:{n:V(0,-1,0),r:V(1,0,0),u:V(0,0,1)} };
      const disposables=[], MAT={};
      for(const k in FACES){ MAT[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(TUTO_HEX[{U:'W',D:'Y',F:'R',B:'O',R:'B',L:'G'}[k]]).convertSRGBToLinear()}); disposables.push(MAT[k]); }
      const bodyMat=new THREE.MeshStandardMaterial({color:0x0c0c0c,roughness:.45,metalness:.1});
      const bodyGeo=new THREE.BoxGeometry(.97,.97,.97); disposables.push(bodyMat,bodyGeo);
      const S=.45,RAD=.08,shape=new THREE.Shape();
      shape.moveTo(-S+RAD,-S);shape.lineTo(S-RAD,-S);shape.quadraticCurveTo(S,-S,S,-S+RAD);
      shape.lineTo(S,S-RAD);shape.quadraticCurveTo(S,S,S-RAD,S);shape.lineTo(-S+RAD,S);
      shape.quadraticCurveTo(-S,S,-S,S-RAD);shape.lineTo(-S,-S+RAD);shape.quadraticCurveTo(-S,-S,-S+RAD,-S);
      const sticker=new THREE.ShapeGeometry(shape,6); disposables.push(sticker);
      const cubies=[];
      for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
        if(!x&&!y&&!z) continue;
        const c=new THREE.Group(); c.position.set(x,y,z); c.userData.home=V(x,y,z); c.add(new THREE.Mesh(bodyGeo,bodyMat));
        for(const k in FACES){ const f=FACES[k]; if(c.position.dot(f.n)!==1) continue;
          const m=new THREE.Mesh(sticker,MAT[k]); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.r,f.u,f.n));
          m.position.copy(f.n).multiplyScalar(.487); c.add(m); }
        scene.add(c); cubies.push(c);
      }
      /* caméra : même vue que le cube 3D Classique, on peut tourner autour en glissant */
      const THETA0=.42, PHI0=1.18; let theta=THETA0, phi=PHI0, dist=11.5;
      const placeCam=()=>{camera.position.set(dist*Math.sin(phi)*Math.sin(theta),dist*Math.cos(phi),dist*Math.sin(phi)*Math.cos(theta));camera.lookAt(0,0,0)};
      const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight; if(!w||!h) return; renderer.setSize(w,h,false); camera.aspect=w/h;
        dist=w/h<1?11.5/(w/h)*.64+2:11.5; camera.updateProjectionMatrix(); placeCam()};
      const ro=new ResizeObserver(resize); ro.observe(stage); resize(); cleanups.push(()=>ro.disconnect());
      /* coups dans le repère fixe : R = x+, U = y+, F = z+ (sens horaire vu de la face) */
      const MV={R:['x',1,-1],L:['x',-1,1],U:['y',1,-1],D:['y',-1,1],F:['z',1,-1],B:['z',-1,1]};
      const decode=tok=>{ const [ax,l,d]=MV[tok[0]]; const prime=tok.endsWith("'"); return {ax,l,dir:prime?-d:d,turns:tok.endsWith("2")?2:1}; };
      const pivot=new THREE.Group(); scene.add(pivot);
      const snap=c=>{c.position.set(Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z));
        const m=new THREE.Matrix4().makeRotationFromQuaternion(c.quaternion),e=m.elements;
        for(const i of [0,1,2,4,5,6,8,9,10]) e[i]=Math.round(e[i]); c.quaternion.setFromRotationMatrix(m)};
      const grab=(ax,l)=>{ pivot.rotation.set(0,0,0); pivot.updateMatrixWorld();
        const items=cubies.filter(c=>Math.round(c.position[ax])===l); items.forEach(c=>pivot.attach(c)); return items; };
      const release=items=>{ pivot.updateMatrixWorld(); items.forEach(c=>{scene.attach(c); snap(c);}); };
      const instant=tok=>{ const {ax,l,dir,turns}=decode(tok); const it=grab(ax,l); pivot.rotation[ax]=dir*turns*Math.PI/2; release(it); };
      let anim=null;
      const animate=(tok,dur,done)=>{ const {ax,l,dir,turns}=decode(tok); anim={ax,dir,turns,items:grab(ax,l),t0:performance.now(),dur:dur*(turns===2?1.5:1),done}; };
      const reset=()=>{ anim=null; pivot.rotation.set(0,0,0); pivot.updateMatrixWorld();
        cubies.forEach(c=>{ scene.attach(c); c.position.copy(c.userData.home); c.quaternion.identity(); }); };
      const loop=now=>{
        if(anim){ const tt=Math.min(1,(now-anim.t0)/anim.dur), e=tt<.5?2*tt*tt:1-Math.pow(-2*tt+2,2)/2;
          pivot.rotation[anim.ax]=anim.dir*anim.turns*Math.PI/2*e;
          if(tt>=1){ const a=anim; anim=null; release(a.items); a.done&&a.done(); } }
        renderer.render(scene,camera); raf=requestAnimationFrame(loop); };
      raf=requestAnimationFrame(loop);
      /* cube figé : vue de face, on ne peut pas le faire tourner */
      api.current={
        prepare(setupToks){ reset(); setupToks.forEach(instant); },
        play(tok,dur,done){ animate(tok,dur,done); },
        busy(){ return !!anim; },
        recenter(){ theta=THETA0; phi=PHI0; placeCam(); },
      };
      setStatus("ready");
      cleanups.push(()=>{ cancelAnimationFrame(raf); disposables.forEach(d=>d.dispose&&d.dispose()); renderer.dispose(); renderer.domElement.remove(); });
    }).catch(()=>{ if(!dead) setStatus("error"); });
    return ()=>{ dead=true; cancelAnimationFrame(raf); cleanups.forEach(f=>f()); };
  },[]);

  const [busy,setBusy] = useState(false);
  const [last,setLast] = useState(null);
  const play = tok=>{ const a=api.current; if(!a.play || a.busy()) return; setLast(tok); setBusy(true); a.play(tok,460,()=>setBusy(false)); };
  const reset = ()=>{ const a=api.current; if(!a.prepare || a.busy()) return; a.prepare([]); a.recenter(); setLast(null); };
  const MOVES = ["R","L","U","D","F","B"];
  const btn = (tok)=>{ const on=last===tok; return (
    <button key={tok} onClick={()=>play(tok)} style={{flex:1,minWidth:0,border:"none",cursor:"pointer",borderRadius:11,padding:"9px 0",fontFamily:"inherit",
      fontWeight:800,fontSize:16,color:on?"#1a1228":PAL.text,background:on?PAL.gold:PAL.bg2,
      boxShadow:on?`0 3px 0 ${shade(PAL.gold,-55)}`:`0 3px 0 #0006, 0 0 0 2px ${PAL.cardHi}`}}>{tutoNote(tok,fr)}</button>); };
  return (
    <div style={{width:"100%"}}>
      {/* le cube, figé de face */}
      <div ref={stageRef} style={{position:"relative",width:"100%",height:240,borderRadius:16,overflow:"hidden",
        background:"radial-gradient(circle at 50% 40%, #2a2350, #120f26 75%)",boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
        {status!=="ready"&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
          color:PAL.textDim,fontWeight:700,fontSize:13.5,padding:20,textAlign:"center"}}>{status==="error"?t.ch3Error:t.ch3Loading}</div>}
        {last&&<div style={{position:"absolute",top:10,left:12,zIndex:2,pointerEvents:"none",fontWeight:800,fontSize:28,color:PAL.gold,textShadow:"0 2px 6px rgba(0,0,0,.6)"}}>{tutoNote(last,fr)}</div>}
        <button onClick={reset} style={{position:"absolute",top:10,right:10,zIndex:2,border:"none",cursor:"pointer",borderRadius:999,padding:"6px 11px",
          fontFamily:"inherit",fontWeight:700,fontSize:12,color:PAL.text,background:"#0008"}}>↺ {t.tutoReset}</button>
      </div>
      <div style={{fontSize:12,color:PAL.textFaint,fontWeight:600,textAlign:"center",margin:"8px 0 10px"}}>{t.tutoTryMoves}</div>
      {/* les lettres : une ligne par face, avec le sens inverse et le demi-tour */}
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {MOVES.map(m=>(
          <div key={m} style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:104,flexShrink:0,fontSize:12.5,fontWeight:700,color:PAL.text,lineHeight:1.2}}>
              <span style={{color:PAL.gold,fontWeight:800}}>{tutoNote(m,fr)}</span> = {(labels||{})[m]}</div>
            {btn(m)}{btn(m+"'")}{btn(m+"2")}
          </div>))}
      </div>
      <div style={{marginTop:11,fontSize:12.5,color:PAL.textDim,fontWeight:600,lineHeight:1.55}}>
        <div><b style={{color:PAL.gold}}>{fr?"i":"'"}</b> = {t.tutoPrimeTxt}</div>
        <div><b style={{color:PAL.gold}}>2</b> = {t.tutoHalfTxt}</div>
      </div>
    </div>
  );
}

/* ═══ TUTORIEL — méthode du guide officiel, 7 étapes, illustrée en 3D ═══
   Chaque étape : comment tenir le cube, l'objectif (cube 3D qui tourne),
   puis les cas possibles, chacun avec son cube 3D et sa formule.
   Les cubes des cas ont été calculés en appliquant à l'envers la formule
   sur un cube résolu : faire la formule sur ce cube donne bien l'objectif.
   Cases grises = pièces pas encore placées (on ne s'en occupe pas). */
const TUTO_STATES = {"0":{"edges":"XXXXWWXWXXRXXRXXXXXBXXBXXXXXXXXYXXXXXXXXGXXXXXXXXOXXXX","corners":"XXXXWXXXWXXRXRXXXXBXXXBXXXXXXXXYXXXXXXXXGXXXXXXXXOXXXX","centers":"XXXXWXXXXXXXXRXXXXXXXXBXXXXXXXXYXXXXXXXXGXXXXXXXXOXXXX","goal":"WWWWWWWWWRRRRRRRRRBBBBBBBBBYYYYYYYYYGGGGGGGGGOOOOOOOOO"},"1":{"goal":"XWXWWWXWXXRXXRXXXXXBXXBXXXXXXXXYXXXXXGXXGXXXXXOXXOXXXX","bas":"XWXWWXXWXXRXXRXXXXXXXXBXXBXXXXXYWXXXXGXXGXXXXXOXXOXXXX","milieu":"XWXWWXXWXXRXXRWXXXXXXBBXXXXXXXXYXXXXXGXXGXXXXXOXXOXXXX","retournee":"XWXWWBXWXXRXXRXXXXXWXXBXXXXXXXXYXXXXXGXXGXXXXXOXXOXXXX"},"2":{"goal":"WWWWWWWWWRRRXRXXXXBBBXBXXXXXXXXYXXXXGGGXGXXXXOOOXOXXXX","droite":"WWWWWWWWXRRXXRXXXRXBBXBXWXXXXBXYXXXXGGGXGXXXXOOOXOXXXX","dessous":"WWWWWWWWXRRXXRXXXBXBBXBXRXXXXWXYXXXXGGGXGXXXXOOOXOXXXX","devant":"WWWWWWWWXRRXXRXXXWXBBXBXBXXXXRXYXXXXGGGXGXXXXOOOXOXXXX","haut":"WWWWWWWWRRRBXRXXXXWBBXBXXXXXXXXYXXXXGGGXGXXXXOOOXOXXXX"},"3":{"goal":"XXXXYXXXXXXXBBBBBBXXXRRRRRRWWWWWWWWWXXXOOOOOOXXXGGGGGG","droite":"XXXXYXXRXXBXBBXBBBXXXXRRRRRWWWWWWWWWXXXOOOOOOXXXGGGGGG","gauche":"XXXXYXXOXXBXXBBBBBXXXRRRRRRWWWWWWWWWXXXOOXOOOXXXGGGGGG","coincee":"XXXXYXXXXXXXBBRBBBXXXBRRRRRWWWWWWWWWXXXOOOOOOXXXGGGGGG"},"4":{"goal":"XYXYYYXYXXXXBBBBBBXXXRRRRRRWWWWWWWWWXXXOOOOOOXXXGGGGGG","point":"XXXXYXXXXXYXBBBBBBXYXRRRRRRWWWWWWWWWXYXOOOOOOXYXGGGGGG","L":"XYXYYXXXXXYXBBBBBBXYXRRRRRRWWWWWWWWWXXXOOOOOOXXXGGGGGG","ligne":"XXXYYYXXXXYXBBBBBBXXXRRRRRRWWWWWWWWWXXXOOOOOOXYXGGGGGG"},"5":{"goal":"XYXYYYXYXXBXBBBBBBXRXRRRRRRWWWWWWWWWXOXOOOOOOXGXGGGGGG","cotes":"XYXYYYXYXXRXBBBBBBXBXRRRRRRWWWWWWWWWXOXOOOOOOXGXGGGGGG","opposees":"XYXYYYXYXXBXBBBBBBXOXRRRRRRWWWWWWWWWXRXOOOOOOXGXGGGGGG"},"6":{"goal":"GYGYYYOYRYBYBBBBBBBRYRRRRRRWWWWWWWWWYOBOOOOOORGOGGGGGG","amis":"YYBYYYOYRGBYBBBBBBBRYRRRRRRWWWWWWWWWGOYOOOOOOOGRGGGGGG"},"7":{"goal":"YYYYYYYYYBBBBBBBBBRRRRRRRRRWWWWWWWWWOOOOOOOOOGGGGGGGGG","c1":"GYGYYYOYRYBYBBBBBBBRYRRRRRRWWWWWWWWWYOBOOOOOORGOGGGGGG","c2":"OYGYYYYYGRRYBBWBBWRGOGRRBRGWWRWWBGWRYBBOOOWOOYOBGGGWRO","c3":"YYOYYYYYGGGOBBWBBRYOBRRRWGWWWBWWWOBGRRROOOGOOYBBGGGRRW","c4":"YYYYYYYYOOOBBBWBBWYBBGRRBRGWWRWWBGWRGGGOOOWOORRRGGGWRO"}};
const TUTO_HEX = { W:"#f5f5f5", Y:"#ffd500", R:"#e62b2b", O:"#ff8c1a", B:"#2b8cff", G:"#2bbf3f", X:"#55555f" };
/* formules affichées pour chaque cas (le cube montré est calculé à partir de ces formules) */
const TUTO_ALGS = {
  1:{ bas:"R2", milieu:"R", retournee:"R' U F' U'" },
  2:{ droite:"R' D' R D", dessous:"R' D' R D", devant:"R' D' R D", haut:"R' D' R" },
  3:{ droite:"U R U' R' U' F' U F", gauche:"U' L' U L U F U' F'", coincee:"U R U' R' U' F' U F" },
  4:{ point:"F U R U' R' F'", L:"F U R U' R' F'", ligne:"F R U R' U' F'" },
  5:{ cotes:"R U2 R' U' R U' R' U'", opposees:"R U2 R' U' R U' R'" },
  6:{ amis:"L' U R U' L U R' U'" },
  7:{ c1:"R' D' R D", c2:"R' D' R D", c3:"R' D' R D", c4:"R' D' R D" },
};
const TUTO_CASES = [ ["edges","corners","centers"], ["bas","milieu","retournee"], ["droite","dessous","devant","haut"],
  ["droite","gauche","coincee"], ["point","L","ligne"], ["cotes","opposees"], ["amis"], ["c1","c2","c3","c4"] ];
const TUTO_VIEW = { "5.cotes":"back", "3.gauche":"left" };   /* formule de gauche : cube vu par la gauche */
const TUTO_NUM = ["1","2","3","4","5","6","7","8"];   /* numéros des étapes du guide */
/* notation : en français comme dans le guide (D droite, G gauche, H haut, B bas, A avant, P arrière ; i = inverse) */
const TUTO_FR = { R:"D", L:"G", U:"H", D:"B", F:"A", B:"P" };
/* textes : les lettres des mouvements suivent la notation choisie
   (textes FR écrits en notation française, textes EN en notation RUR'U') */
const TUTO_RU = { D:"R", G:"L", H:"U", B:"D", A:"F", P:"B" };
function tutoTxt(str, fr, srcFr){
  if(typeof str!=="string") return str;
  if(srcFr && !fr) return str.replace(/(^|[^A-Za-zÀ-ÿ'])([DGHBAP])(i|2)?(?![A-Za-zÀ-ÿ])/g,(m,pre,l,suf)=>pre+TUTO_RU[l]+(suf==="i"?"'":(suf||"")));
  if(!srcFr && fr) return str.replace(/(^|[^A-Za-z'])([RLUDFB])('|2)?(?![A-Za-z-])/g,(m,pre,l,suf)=>pre+TUTO_FR[l]+(suf==="'"?"i":(suf||"")));
  return str;
}
function tutoNote(tok, fr){ if(!fr) return tok; return TUTO_FR[tok[0]] + (tok.endsWith("'")?"i":(tok.endsWith("2")?"2":"")); }
const TUTO_COLOR = ["#ffd23f","#ffd23f","#4ea8ff","#3ddc84","#ff5ea8","#ff8a3d","#9d6cff","#2ee6cf"];

/* cube CSS à 6 faces, état donné face par face (U F R D L B, 9 cases chacune) */
function TutoCube({ state, size=100, back=false, left=false, spin=false, glow }){
  const s=size, half=s/2, f={};
  "UFRDLB".split("").forEach((k,i)=>{ f[k]=state.slice(i*9,i*9+9).split(""); });
  const faceStyle=transform=>({position:"absolute",width:s,height:s,transform,display:"grid",
    gridTemplateColumns:"repeat(3,1fr)",gridTemplateRows:"repeat(3,1fr)",gap:Math.max(2,s*.035),padding:Math.max(3,s*.055),
    background:"#0b0b0f",borderRadius:s*.07,boxSizing:"border-box",backfaceVisibility:"hidden"});
  const cells=k=>f[k].map((c,i)=><div key={i} style={{background:TUTO_HEX[c]||TUTO_HEX.X,borderRadius:Math.max(2,s*.05),
    boxShadow:"inset 0 -2px 3px rgba(0,0,0,.25), inset 0 2px 2px rgba(255,255,255,.3)"}}/>);
  const ry = back ? 142 : (left ? 38 : -38);
  return (
    <div style={{width:s*1.45,height:s*1.5,perspective:s*5,display:"flex",alignItems:"center",justifyContent:"center",
      filter:`drop-shadow(0 0 ${glow?14:0}px ${glow||"transparent"}) drop-shadow(0 8px 12px rgba(0,0,0,.45))`}}>
      <style>{`@keyframes tutospin{from{transform:rotateX(-28deg) rotateY(-38deg);}to{transform:rotateX(-28deg) rotateY(322deg);}}`}</style>
      <div style={{width:s,height:s,position:"relative",flexShrink:0,transformStyle:"preserve-3d",
        transform:`rotateX(-28deg) rotateY(${ry}deg)`,animation:spin?"tutospin 12s linear infinite":"none"}}>
        <div style={faceStyle(`rotateX(90deg) translateZ(${half}px)`)}>{cells("U")}</div>
        <div style={faceStyle(`rotateX(-90deg) translateZ(${half}px)`)}>{cells("D")}</div>
        <div style={faceStyle(`translateZ(${half}px)`)}>{cells("F")}</div>
        <div style={faceStyle(`rotateY(180deg) translateZ(${half}px)`)}>{cells("B")}</div>
        <div style={faceStyle(`rotateY(90deg) translateZ(${half}px)`)}>{cells("R")}</div>
        <div style={faceStyle(`rotateY(-90deg) translateZ(${half}px)`)}>{cells("L")}</div>
      </div>
    </div>
  );
}

const tutoAlgToks = (alg, fr)=> fr ? alg.split(" ").flatMap(m=>m.endsWith("2")?[m[0],m[0]]:[m]) : alg.split(" ");
function TutoAlg({ alg, color, fr, cur=null }){
  if(!alg) return null;
  const toks = tutoAlgToks(alg, fr);
  return (
    <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"center"}}>
      {toks.map((m0,j)=>{ const m=tutoNote(m0,fr); const on=cur===j, past=cur!=null&&cur>=0&&j<cur; return (
        <span key={j} style={{minWidth:28,padding:"4px 7px",borderRadius:8,fontWeight:800,fontSize:14,textAlign:"center",
          color:on?"#fff":"#1a1228",background:on?"#1a1228":color,opacity:past?.45:1,
          boxShadow:on?`0 0 0 2px ${color}`:"none",transform:on?"scale(1.12)":"none",transition:"transform .15s"}}>{m}</span>); })}
    </div>
  );
}

/* Générateur : mélange + croix blanche selon la méthode du tutoriel (cube : blanc en haut, rouge devant, bleu à droite) */
const CROSS_MV={R:['x',1,-1],L:['x',-1,1],U:['y',1,-1],D:['y',-1,1],F:['z',1,-1],B:['z',-1,1],y:['y',null,-1],z:['z',null,-1],x:['x',null,-1]};
/* étape 4 : les animations des cas sont filmées de face (un peu au-dessus pour voir la couleur du dessus de l'arête) */
const TUTO_ANIM_CAM={"3.droite":{theta:.3,phi:1.2},"3.gauche":{theta:-.3,phi:1.2},"3.coincee":{theta:.3,phi:1.2}};
const crossRot=(v,ax,d)=>{const [x,y,z]=v; return ax==='x'?[x,-d*z,d*y]:ax==='y'?[d*z,y,-d*x]:[-d*y,d*x,z];};
function crossNewCube(){
  const cs=[], col=n=>n[1]===1?'W':n[1]===-1?'Y':n[2]===1?'R':n[2]===-1?'O':n[0]===1?'B':'G';
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){ if(!x&&!y&&!z) continue;
    const st=[]; [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(n=>{ if(n[0]*x+n[1]*y+n[2]*z===1) st.push({n,c:col(n)}); });
    cs.push({p:[x,y,z],st}); }
  return cs;
}
function crossApply(cs,tok){
  const [ax,l,d0]=CROSS_MV[tok[0]]; const prime=tok.endsWith("'"), turns=tok.endsWith("2")?2:1, d=prime?-d0:d0, i='xyz'.indexOf(ax);
  cs.forEach(c=>{ if(l!==null && c.p[i]!==l) return;
    for(let k=0;k<turns;k++){ c.p=crossRot(c.p,ax,d); c.st.forEach(s=>s.n=crossRot(s.n,ax,d)); } });
}
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
const centerDir=(cs,c)=>cs.find(q=>q.st.length===1&&q.st[0].c===c).p;
const findEdge=(cs,c)=>cs.find(q=>q.st.length===2&&q.st.some(s=>s.c==='W')&&q.st.some(s=>s.c===c));
function edgeSolved(cs,c){ const e=findEdge(cs,c), d=centerDir(cs,c);
  return eq(e.p,[d[0],1,d[2]]) && eq(e.st.find(s=>s.c==='W').n,[0,1,0]); }
const inv=tok=>tok.endsWith("2")?tok:(tok.endsWith("'")?tok[0]:tok+"'");

function crossSolve(scr){
  const cs=crossNewCube(); scr.forEach(m=>crossApply(cs,m));
  const steps=[]; const done=[];
  const add=(tok,cap,edge)=>{ crossApply(cs,tok); steps.push({tok,cap,edge}); };
  const ORDER=['B','O','G','R'];
  ORDER.forEach((C,ei)=>{
    /* tenir le cube : centre C à droite */
    let g=0; while(!eq(centerDir(cs,C),[1,0,0])){ add('y','rot',ei); if(++g>4) throw 'rot'; }
    if(edgeSolved(cs,C)){ steps.push({tok:null,cap:'ok',edge:ei}); done.push(C); return; }
    const flipFix=()=>{ if(!edgeSolved(cs,C)) "R' U F' U'".split(' ').forEach(m=>add(m,'retournee',ei)); };
    let e=findEdge(cs,C);
    const at=()=>findEdge(cs,C).p;
    if(eq(at(),[1,1,0])){ flipFix(); }
    else if(at()[0]===1&&at()[1]===0){
      const t0=["R","R'"].find(m=>{ const tmp=JSON.parse(JSON.stringify(cs)); crossApply(tmp,m); return eq(findEdge(tmp,C).p,[1,1,0]); });
      add(t0,'milieu',ei); flipFix();
    } else {
      if(at()[1]!==-1){
        /* la faire descendre sur la face Basse sans abîmer les arêtes déjà faites */
        if(at()[1]===1){ const p=at(); const f=p[2]===1?'F':p[2]===-1?'B':'L'; add(f+'2','down',ei); }
        else {
          const p=at(); const opts=[]; const faces=[p[0]===1?'R':'L', p[2]===1?'F':'B'];
          faces.forEach(f=>[f,f+"'"].forEach(m=>['D',"D'",'D2'].forEach(dm=>opts.push([m,dm,inv(m)]))));
          const ok=opts.find(seq=>{ const tmp=JSON.parse(JSON.stringify(cs)); seq.forEach(m=>crossApply(tmp,m));
            return findEdge(tmp,C).p[1]===-1 && done.every(c=>edgeSolved(tmp,c)); });
          if(!ok) throw 'down';
          ok.forEach(m=>add(m,'down',ei));
        }
      }
      let k=0; while(!eq(at(),[1,-1,0])){ add('D','align',ei); if(++k>3) throw 'align'; }
      add('R2','bas',ei); flipFix();
    }
    if(!edgeSolved(cs,C)) throw 'edge '+C;
    done.push(C);
    if(!done.every(c=>edgeSolved(cs,c))) throw 'broke';
  });
  /* simplifier les D D → D2, D D D → D' */
  const out=[];
  steps.forEach(s=>{ const p=out[out.length-1];
    if(p&&s.tok==='D'&&p.tok&&p.tok[0]==='D'&&p.cap==='align'&&s.cap==='align'){ p.tok=p.tok==='D'?'D2':(p.tok==='D2'?"D'":null); if(!p.tok) out.pop(); }
    else out.push({...s}); });
  return out;
}
function crossScramble(n=12){ const F='RLUDFB'; const out=[]; let last='';
  for(let i=0;i<n;i++){ let f; do{ f=F[Math.floor(Math.random()*6)]; }while(f===last); last=f; out.push(f+['',"'",'2'][Math.floor(Math.random()*3)]); } return out; }

/* Démo 3D de l'étape 2 : un cube mélangé, puis la croix blanche faite pas à pas
   avec la méthode et les formules du tutoriel (calculées par crossSolve). */
const CD_EDGES=['B','O','G','R'];
function TutoCrossDemo({ t, fr, col }){
  const stageRef=useRef(null), api=useRef({});
  const [status,setStatus]=useState("loading");
  const [run,setRun]=useState(null);          /* {scr, sol} */
  const [pos,setPos]=useState(0);             /* prochain coup à jouer */
  const [playing,setPlaying]=useState(false);
  const [act,setAct]=useState(null);         /* coup en cours (ou dernier joué) */
  const busyRef=useRef(false), timerRef=useRef(0), posRef=useRef(0), playRef=useRef(false);
  posRef.current=pos; playRef.current=playing;

  useEffect(()=>{
    let dead=false, raf=0; const cleanups=[];
    loadThree().then(THREE=>{
      if(dead) return;
      const stage=stageRef.current;
      const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.outputEncoding=THREE.sRGBEncoding;
      Object.assign(renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"});
      stage.appendChild(renderer.domElement);
      const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(32,1,0.1,100);
      scene.add(new THREE.AmbientLight(0xffffff,.6));
      const dl=new THREE.DirectionalLight(0xffffff,.8); dl.position.set(4,6,5); scene.add(dl);
      const V=(x,y,z)=>new THREE.Vector3(x,y,z);
      const FACES={ F:{n:V(0,0,1),r:V(1,0,0),u:V(0,1,0)}, B:{n:V(0,0,-1),r:V(-1,0,0),u:V(0,1,0)},
        R:{n:V(1,0,0),r:V(0,0,-1),u:V(0,1,0)}, L:{n:V(-1,0,0),r:V(0,0,1),u:V(0,1,0)},
        U:{n:V(0,1,0),r:V(1,0,0),u:V(0,0,-1)}, D:{n:V(0,-1,0),r:V(1,0,0),u:V(0,0,1)} };
      const disposables=[], MAT={};
      for(const k in FACES){ MAT[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(TUTO_HEX[{U:'W',D:'Y',F:'R',B:'O',R:'B',L:'G'}[k]]).convertSRGBToLinear()}); disposables.push(MAT[k]); }
      const bodyMat=new THREE.MeshStandardMaterial({color:0x0c0c0c,roughness:.45,metalness:.1});
      const bodyGeo=new THREE.BoxGeometry(.97,.97,.97); disposables.push(bodyMat,bodyGeo);
      const S=.45,RAD=.08,shape=new THREE.Shape();
      shape.moveTo(-S+RAD,-S);shape.lineTo(S-RAD,-S);shape.quadraticCurveTo(S,-S,S,-S+RAD);
      shape.lineTo(S,S-RAD);shape.quadraticCurveTo(S,S,S-RAD,S);shape.lineTo(-S+RAD,S);
      shape.quadraticCurveTo(-S,S,-S,S-RAD);shape.lineTo(-S,-S+RAD);shape.quadraticCurveTo(-S,-S,-S+RAD,-S);
      const sticker=new THREE.ShapeGeometry(shape,6); disposables.push(sticker);
      const cubies=[];
      for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
        if(!x&&!y&&!z) continue;
        const c=new THREE.Group(); c.position.set(x,y,z); c.userData.home=V(x,y,z); c.add(new THREE.Mesh(bodyGeo,bodyMat));
        for(const k in FACES){ const f=FACES[k]; if(c.position.dot(f.n)!==1) continue;
          const m=new THREE.Mesh(sticker,MAT[k]); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.r,f.u,f.n));
          m.position.copy(f.n).multiplyScalar(.487); c.add(m); }
        scene.add(c); cubies.push(c);
      }
      const theta=.5, phi=.86; let dist=11.5;   /* vue un peu plongeante : on voit bien le dessus (la croix) */
      const placeCam=()=>{camera.position.set(dist*Math.sin(phi)*Math.sin(theta),dist*Math.cos(phi),dist*Math.sin(phi)*Math.cos(theta));camera.lookAt(0,0,0)};
      const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight; if(!w||!h) return; renderer.setSize(w,h,false); camera.aspect=w/h;
        dist=w/h<1?11.5/(w/h)*.64+2:11.5; camera.updateProjectionMatrix(); placeCam()};
      const ro=new ResizeObserver(resize); ro.observe(stage); resize(); cleanups.push(()=>ro.disconnect());
      const decode=tok=>{ const [ax,l,d]=CROSS_MV[tok[0]]; const prime=tok.endsWith("'"); return {ax,l,dir:prime?-d:d,turns:tok.endsWith("2")?2:1}; };
      const pivot=new THREE.Group(); scene.add(pivot);
      const snap=c=>{c.position.set(Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z));
        const m=new THREE.Matrix4().makeRotationFromQuaternion(c.quaternion),e=m.elements;
        for(const i of [0,1,2,4,5,6,8,9,10]) e[i]=Math.round(e[i]); c.quaternion.setFromRotationMatrix(m)};
      const grab=(ax,l)=>{ pivot.rotation.set(0,0,0); pivot.updateMatrixWorld();
        const items=cubies.filter(c=>l===null||Math.round(c.position[ax])===l); items.forEach(c=>pivot.attach(c)); return items; };
      const release=items=>{ pivot.updateMatrixWorld(); items.forEach(c=>{scene.attach(c); snap(c);}); };
      const instant=tok=>{ const {ax,l,dir,turns}=decode(tok); const it=grab(ax,l); pivot.rotation[ax]=dir*turns*Math.PI/2; release(it); };
      let anim=null;
      const loop=now=>{
        if(anim){ const tt=Math.min(1,(now-anim.t0)/anim.dur), e=tt<.5?2*tt*tt:1-Math.pow(-2*tt+2,2)/2;
          pivot.rotation[anim.ax]=anim.dir*anim.turns*Math.PI/2*e;
          if(tt>=1){ const a=anim; anim=null; release(a.items); a.done&&a.done(); } }
        renderer.render(scene,camera); raf=requestAnimationFrame(loop); };
      raf=requestAnimationFrame(loop);
      api.current={
        prepare(toks){ anim=null; pivot.rotation.set(0,0,0); pivot.updateMatrixWorld();
          cubies.forEach(c=>{ scene.attach(c); c.position.copy(c.userData.home); c.quaternion.identity(); }); toks.forEach(instant); },
        play(tok,dur,done){ const {ax,l,dir,turns}=decode(tok); anim={ax,dir,turns,items:grab(ax,l),t0:performance.now(),dur:dur*(turns===2?1.4:1),done}; },
      };
      setStatus("ready");
      cleanups.push(()=>{ cancelAnimationFrame(raf); disposables.forEach(d=>d.dispose&&d.dispose()); renderer.dispose(); renderer.domElement.remove(); });
    }).catch(()=>{ if(!dead) setStatus("error"); });
    return ()=>{ dead=true; cancelAnimationFrame(raf); clearTimeout(timerRef.current); cleanups.forEach(f=>f()); };
  },[]);

  const fresh=()=>{
    clearTimeout(timerRef.current); setPlaying(false); busyRef.current=false;
    let r=null; for(let i=0;i<20&&!r;i++){ try{ const scr=crossScramble(12); const sol=crossSolve(scr);
      if(sol.filter(x=>x.tok&&x.tok!=='y').length<=24) r={scr,sol}; }catch(e){} }
    if(!r) return;
    api.current.prepare&&api.current.prepare(r.scr); setRun(r); setPos(0); setAct(null);
  };
  useEffect(()=>{ if(status==="ready") fresh(); },[status]);

  /* joue le coup n° i, puis enchaîne si la lecture continue */
  const stepOnce=()=>{
    if(!run||busyRef.current) return;
    const i=posRef.current; if(i>=run.sol.length){ setPlaying(false); return; }
    const s=run.sol[i], next=run.sol[i+1];
    const after=()=>{ busyRef.current=false; setPos(i+1);
      if(playRef.current){ const gap=!next?0:(next.cap!==s.cap||next.edge!==s.edge?1100:300);
        timerRef.current=setTimeout(()=>{ if(playRef.current) stepOnce(); },gap); } };
    busyRef.current=true; setAct(i);
    if(!s.tok){ timerRef.current=setTimeout(after,1300); return; }
    api.current.play(s.tok, s.tok==='y'?750:560, after);
  };
  useEffect(()=>{ if(playing) stepOnce(); else clearTimeout(timerRef.current); },[playing]);

  const sol=run?run.sol:[];
  const finished=run&&pos>=sol.length;
  const now = act===null ? null : (busyRef.current ? sol[act] : (sol[pos]||sol[act]));   /* ce qu'on explique */
  const showStep = act===null||finished ? null : sol[act];      /* le coup en cours ou le dernier joué */
  const edgeIdx = finished ? 3 : (act===null ? -1 : (now||showStep).edge);
  const capKey = !run ? null : finished ? "done" : act===null ? "scr" : (now||showStep).cap;
  const cName = edgeIdx>=0 ? t.cdColors[CD_EDGES[edgeIdx]] : "";
  const caption = capKey ? (t.cdCaps[capKey]||"").replace("{c}",cName) : "";
  const lab = tok=> tok==='y' ? "↻ "+t.cdCube : tutoNote(tok,fr);
  const edgeMoves = edgeIdx>=0 ? sol.map((s,i)=>({...s,i})).filter(s=>s.edge===edgeIdx&&s.tok) : [];
  const DOT={B:"#2b8cff",O:"#ff8c1a",G:"#2bbf3f",R:"#e62b2b"};
  const btnS=(bg,fg)=>({flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"10px 6px",fontFamily:"inherit",fontWeight:800,fontSize:13.5,color:fg,background:bg});
  return (
    <div style={{width:"100%"}}>
      <div ref={stageRef} style={{position:"relative",width:"100%",height:250,borderRadius:16,overflow:"hidden",
        background:"radial-gradient(circle at 50% 40%, #2a2350, #120f26 75%)",boxShadow:`0 0 0 2px ${col}88`}}>
        {status!=="ready"&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
          color:PAL.textDim,fontWeight:700,fontSize:13.5,padding:20,textAlign:"center"}}>{status==="error"?t.ch3Error:t.ch3Loading}</div>}
        {showStep&&showStep.tok&&!finished&&<div style={{position:"absolute",top:10,left:12,pointerEvents:"none",fontWeight:800,fontSize:showStep.tok==='y'?20:30,color:col,textShadow:"0 2px 6px rgba(0,0,0,.6)"}}>{lab(showStep.tok)}</div>}
        {edgeIdx>=0&&<div style={{position:"absolute",top:10,right:10,display:"flex",gap:5}}>
          {CD_EDGES.map((c,k)=><span key={c} style={{width:14,height:14,borderRadius:4,background:DOT[c],opacity:k<edgeIdx||finished?1:(k===edgeIdx?1:.25),
            boxShadow:k===edgeIdx&&!finished?"0 0 0 2px #fff":"none"}}/>)}</div>}
      </div>
      {/* l'arête en cours et ce qu'on fait */}
      <div style={{background:PAL.bg2,borderRadius:14,padding:"10px 12px",marginTop:10,minHeight:64}}>
        {edgeIdx>=0&&!finished&&<div style={{display:"flex",alignItems:"center",gap:7,fontWeight:800,fontSize:13,color:PAL.text,marginBottom:4}}>
          <span style={{width:12,height:12,borderRadius:3,background:DOT[CD_EDGES[edgeIdx]],boxShadow:"0 0 0 2px #fff"}}/>
          {t.cdEdge.replace("{c}",cName)} · {edgeIdx+1}/4</div>}
        <div style={{fontSize:13,lineHeight:1.45,fontWeight:600,color:finished?PAL.green:PAL.textDim}}>{caption}</div>
        {edgeMoves.length>0&&!finished&&<div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:8}}>
          {edgeMoves.map(s=>{ const st = s.i===act?"cur":(s.i<pos?"done":"todo"); return (
            <span key={s.i} style={{padding:"3px 7px",borderRadius:7,fontWeight:800,fontSize:12.5,
              background:st==="cur"?col:(st==="done"?"transparent":PAL.card),color:st==="cur"?"#1a1228":(st==="done"?PAL.textFaint:PAL.text),
              boxShadow:st==="done"?`inset 0 0 0 1px ${PAL.cardHi}`:"none"}}>{lab(s.tok)}</span>); })}
        </div>}
      </div>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <button disabled={!run||finished} onClick={()=>setPlaying(p=>!p)} style={{...btnS(col,"#1a1228"),opacity:!run||finished?.4:1}}>{playing?"❚❚ "+t.cdPause:"▶ "+t.cdPlay}</button>
        <button disabled={!run||finished||playing} onClick={stepOnce} style={{...btnS(PAL.card,PAL.text),opacity:!run||finished||playing?.4:1}}>{t.cdStep} ›</button>
        <button disabled={status!=="ready"} onClick={fresh} style={btnS(PAL.card,PAL.text)}>↺ {t.cdNew}</button>
      </div>
    </div>
  );
}

/* Cube d'un cas, animé en 3D : part de l'état du cas et joue la formule coup par coup
   (même sens que partout : R = x+, U = y+, F = z+, horaire vu de la face).
   Un seul cube animé à la fois sur la page (un seul contexte WebGL). */
const TUTO_FACE_POS = {
  U:(r,c)=>[c-1,1,r-1], F:(r,c)=>[c-1,1-r,1], R:(r,c)=>[1,1-r,1-c],
  D:(r,c)=>[c-1,-1,1-r], L:(r,c)=>[-1,1-r,c-1], B:(r,c)=>[1-c,1-r,-1] };
const TUTO_FACE_N = { U:[0,1,0], F:[0,0,1], R:[1,0,0], D:[0,-1,0], L:[-1,0,0], B:[0,0,-1] };
/* combien de fois répéter la formule pour arriver au but de l'étape (comme dans le texte : 1, 3 ou 5 fois…) */
function tutoCubiesOf(st){ const m={}; "UFRDLB".split("").forEach((f,fi)=>{ for(let i=0;i<9;i++){ const p=TUTO_FACE_POS[f](Math.floor(i/3),i%3), k=p.join();
  (m[k]=m[k]||{p,st:[]}).st.push({n:TUTO_FACE_N[f].slice(),c:st[fi*9+i]}); } }); return Object.values(m); }
function tutoStrOf(cs){ let out=""; "UFRDLB".split("").forEach(f=>{ for(let i=0;i<9;i++){ const p=TUTO_FACE_POS[f](Math.floor(i/3),i%3).join();
  const c=cs.find(q=>q.p.join()===p); out+=c.st.find(x=>x.n.join()===TUTO_FACE_N[f].join()).c; } }); return out; }
/* cas où, après la formule, on tourne B puis on refait la formule (le coin descend, puis se place) */
/* cas où l'on commence par tourner tout le cube (lentement) pour bien le tenir avant la formule */
const TUTO_ANIM_PRE = { "5.cotes":["y","y"], "5.opposees":["y"], "6.amis":["y'"] };
/* étape 7 : le but est atteint quand chaque coin est à sa place (même mal tourné) */
function tutoCornersPlaced(cs){ const cen=d=>cs.find(q=>q.st.length===1&&q.p.join()===d.join()).st[0].c;
  return cs.filter(q=>q.st.length===3).every(q=>[[q.p[0],0,0],[0,q.p[1],0],[0,0,q.p[2]]].map(cen).sort().join()===q.st.map(x=>x.c).sort().join()); }
/* étape 8 : un passage est fini quand le jaune du coin en haut à droite est sur le dessus */
const tutoCornerUp = cs=>{ const q=cs.find(c=>c.p.join()==="1,1,1"), y=q&&q.st.find(x=>x.c==="Y"); return !!y&&y.n.join()==="0,1,0"; };
const TUTO_GOAL_FN = { 6:tutoCornersPlaced, 7:tutoCornerUp };
/* vue du cube animé quand elle diffère de l'image fixe : de face, on voit les bonnes arêtes partir vers la gauche
   et l'arête qui se répare à droite */
const TUTO_ANIM_VIEW = { "5.cotes":"front", "5.opposees":"front" };
const TUTO_ANIM_THEN = { "2.haut":["D","R'","D'","R","D"], "4.point":["U","F","R","U","R'","U'","F'"],
  "7.c1":["U"], "7.c2":["U"], "7.c3":["U"], "7.c4":["U"] };
function tutoPlan(idx, k, fr){
  const st=(TUTO_STATES[idx]||{})[k], alg=(TUTO_ALGS[idx]||{})[k]; if(!st||!alg) return {moves:[],hi:[],pass:[],reps:1,start:st};
  const toks=tutoAlgToks(alg,fr), goal=(TUTO_STATES[idx]||{}).goal;
  const pre=TUTO_ANIM_PRE[idx+"."+k]||[];
  let start=st;
  if(pre.length){ try{ const c0=tutoCubiesOf(st); pre.slice().reverse().forEach(m=>crossApply(c0,m.endsWith("'")?m[0]:m+"'")); start=tutoStrOf(c0); }catch(e){} }
  let reps=1;
  try{ const cs=tutoCubiesOf(st);
    const fn=TUTO_GOAL_FN[idx];
    for(let n=1;n<=6;n++){ toks.forEach(m=>crossApply(cs,m)); if(fn?fn(cs):tutoStrOf(cs)===goal){ reps=n; break; } } }catch(e){}
  const moves=[], hi=[], pass=[];
  pre.forEach(m=>{ moves.push(m); hi.push(-1); pass.push(-1); });
  for(let n=0;n<reps;n++) toks.forEach((m,j)=>{ moves.push(m); hi.push(j); pass.push(n+1); });
  (TUTO_ANIM_THEN[idx+"."+k]||[]).forEach(m=>{ moves.push(m); hi.push(-1); pass.push(0); });
  return {moves,hi,pass,reps,start};
}

function TutoAnimCube({ state, moves, size, view, onTok, loopKey, box, speed=1, topMark, paused=false, stepTick=0, slow=false, orbit=false, cam=null }){
  const stageRef=useRef(null);
  const [status,setStatus]=useState("loading");
  const pausedRef=useRef(paused), slowRef=useRef(slow), stepRef=useRef(false), kickRef=useRef(null);
  pausedRef.current=paused; slowRef.current=slow;
  useEffect(()=>{ if(!paused&&kickRef.current) kickRef.current(); },[paused]);
  useEffect(()=>{ if(stepTick>0&&kickRef.current){ stepRef.current=true; kickRef.current(); } },[stepTick]);
  useEffect(()=>{
    let dead=false, raf=0, timer=0; const cleanups=[];
    loadThree().then(THREE=>{
      if(dead) return;
      const stage=stageRef.current;
      const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.outputEncoding=THREE.sRGBEncoding;
      Object.assign(renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"});
      stage.appendChild(renderer.domElement);
      const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(30,1,0.1,100);
      scene.add(new THREE.AmbientLight(0xffffff,.65));
      const dl=new THREE.DirectionalLight(0xffffff,.75); dl.position.set(4,6,5); scene.add(dl);
      const disposables=[], MAT={};
      Object.keys(TUTO_HEX).forEach(k=>{ MAT[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(TUTO_HEX[k]).convertSRGBToLinear()}); disposables.push(MAT[k]); });
      const bodyMat=new THREE.MeshStandardMaterial({color:0x0c0c0c,roughness:.45,metalness:.1});
      const bodyGeo=new THREE.BoxGeometry(.97,.97,.97); disposables.push(bodyMat,bodyGeo);
      const S=.45,RAD=.08,shape=new THREE.Shape();
      shape.moveTo(-S+RAD,-S);shape.lineTo(S-RAD,-S);shape.quadraticCurveTo(S,-S,S,-S+RAD);
      shape.lineTo(S,S-RAD);shape.quadraticCurveTo(S,S,S-RAD,S);shape.lineTo(-S+RAD,S);
      shape.quadraticCurveTo(-S,S,-S,S-RAD);shape.lineTo(-S,-S+RAD);shape.quadraticCurveTo(-S,-S,-S+RAD,-S);
      const sticker=new THREE.ShapeGeometry(shape,6); disposables.push(sticker);
      const V=(x,y,z)=>new THREE.Vector3(x,y,z);
      const BASIS={ F:[V(1,0,0),V(0,1,0)], B:[V(-1,0,0),V(0,1,0)], R:[V(0,0,-1),V(0,1,0)], L:[V(0,0,1),V(0,1,0)], U:[V(1,0,0),V(0,0,-1)], D:[V(1,0,0),V(0,0,1)] };
      const cubies={};
      for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
        if(!x&&!y&&!z) continue;
        const c=new THREE.Group(); c.position.set(x,y,z); c.add(new THREE.Mesh(bodyGeo,bodyMat)); scene.add(c); cubies[[x,y,z].join()]=c; }
      /* autocollants posés d'après l'état du cas (54 lettres, faces U F R D L B) */
      const build=()=>{
        Object.values(cubies).forEach(c=>{ c.children.slice(1).forEach(m=>c.remove(m)); });
        "UFRDLB".split("").forEach((f,fi)=>{ const n=TUTO_FACE_N[f], [r0,u0]=BASIS[f];
          for(let i=0;i<9;i++){ const p=TUTO_FACE_POS[f](Math.floor(i/3),i%3), c=cubies[p.join()];
            const m=new THREE.Mesh(sticker,MAT[state[fi*9+i]]||MAT.X);
            m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r0,u0,V(...n)));
            m.position.set(n[0]*.487,n[1]*.487,n[2]*.487); c.add(m); } });
      };
      let theta = cam ? cam.theta : (view==="back" ? Math.PI+.62 : (view==="left" ? -.62 : .62)), phi=cam ? cam.phi : .98, dist=10.2;
      const placeCam=()=>{ camera.position.set(dist*Math.sin(phi)*Math.sin(theta),dist*Math.cos(phi),dist*Math.sin(phi)*Math.cos(theta)); camera.lookAt(0,0,0); };
      const resize=()=>{ const w=stage.clientWidth,h=stage.clientHeight; if(!w||!h) return; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
        dist=10.2/Math.min(1,w/h*1.05); placeCam(); };
      if(orbit){   /* on fait tourner le cube du doigt */
        let drag=null; const el=renderer.domElement; el.style.touchAction="none"; el.style.cursor="grab";
        const down=e=>{ drag={x:e.clientX,y:e.clientY}; try{ el.setPointerCapture(e.pointerId); }catch(_){} };
        const move=e=>{ if(!drag) return; theta-=(e.clientX-drag.x)*.012; phi=Math.max(.25,Math.min(2.9,phi-(e.clientY-drag.y)*.012)); drag={x:e.clientX,y:e.clientY}; placeCam(); };
        const up=()=>{ drag=null; };
        el.addEventListener("pointerdown",down); el.addEventListener("pointermove",move); el.addEventListener("pointerup",up); el.addEventListener("pointercancel",up);
        cleanups.push(()=>{ el.removeEventListener("pointerdown",down); el.removeEventListener("pointermove",move); el.removeEventListener("pointerup",up); el.removeEventListener("pointercancel",up); });
      }
      const ro=new ResizeObserver(resize); ro.observe(stage); resize(); cleanups.push(()=>ro.disconnect());
      const pivot=new THREE.Group(); scene.add(pivot);
      const list=Object.values(cubies);
      /* lettre + flèche posées sur la face du haut pendant un mouvement U (H) */
      let mark=null;
      if(topMark){
        const cv=document.createElement("canvas"); cv.width=cv.height=256; const g=cv.getContext("2d");
        g.strokeStyle="#ffffff"; g.lineWidth=16; g.lineCap="round";
        g.beginPath(); g.arc(128,128,96,Math.PI*.15,Math.PI*1.75); g.stroke();
        const ax=128+96*Math.cos(Math.PI*.15), ay=128+96*Math.sin(Math.PI*.15);
        g.fillStyle="#ffffff"; g.beginPath(); g.moveTo(ax+26,ay-6); g.lineTo(ax-20,ay-14); g.lineTo(ax+4,ay+30); g.closePath(); g.fill();
        g.font="bold 120px Fredoka, Arial, sans-serif"; g.textAlign="center"; g.textBaseline="middle";
        g.lineWidth=14; g.strokeStyle="#1a1228"; g.strokeText(topMark,128,136); g.fillText(topMark,128,136);
        const tex=new THREE.CanvasTexture(cv); const mm=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthTest:false});
        const pg=new THREE.PlaneGeometry(2.4,2.4); disposables.push(tex,mm,pg);
        mark=new THREE.Mesh(pg,mm); mark.rotation.x=-Math.PI/2; mark.position.set(0,1.56,0); mark.visible=false; mark.renderOrder=10; scene.add(mark);
      }
      const snap=c=>{ c.position.set(Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z));
        const m=new THREE.Matrix4().makeRotationFromQuaternion(c.quaternion),e=m.elements;
        for(const i of [0,1,2,4,5,6,8,9,10]) e[i]=Math.round(e[i]); c.quaternion.setFromRotationMatrix(m); };
      const reset=()=>{ pivot.rotation.set(0,0,0); pivot.updateMatrixWorld();
        list.forEach(c=>{ scene.attach(c); }); 
        Object.entries(cubies).forEach(([k,c])=>{ const [x,y,z]=k.split(",").map(Number); c.position.set(x,y,z); c.quaternion.identity(); });
        build(); };
      let anim=null, i=0, waiting=false;
      const startMove=()=>{
        if(i>=moves.length){ onTok&&onTok(moves.length); return; }   /* fini : on reste sur le résultat */
        if(pausedRef.current&&!stepRef.current){ waiting=true; return; }   /* en pause : on attend Reprendre / Coup suivant */
        stepRef.current=false; waiting=false;
        const tok=moves[i]; const [ax,l,d0]=CROSS_MV[tok[0]]; const prime=tok.endsWith("'"), turns=tok.endsWith("2")?2:1;
        pivot.rotation.set(0,0,0); pivot.updateMatrixWorld();
        const items=list.filter(c=>l===null||Math.round(c.position[ax])===l); items.forEach(c=>pivot.attach(c));
        onTok&&onTok(i);
        if(mark){ mark.visible = tok[0]==="U"; if(mark.visible){ mark.rotation.z=0; } }
        anim={ax,dir:prime?-d0:d0,turns,items,t0:performance.now(),dur:(l===null?1500:(turns===2?700:520))*speed*(slowRef.current?1.9:1)};
      };
      const loop=now=>{
        if(anim){ const tt=Math.min(1,(now-anim.t0)/anim.dur), e=tt<.5?2*tt*tt:1-Math.pow(-2*tt+2,2)/2;
          pivot.rotation[anim.ax]=anim.dir*anim.turns*Math.PI/2*e;
          if(mark&&mark.visible) mark.rotation.z = anim.dir*anim.turns*Math.PI/2*e;   /* la flèche tourne avec la face */
          if(tt>=1){ const a=anim; anim=null; pivot.updateMatrixWorld(); a.items.forEach(c=>{ scene.attach(c); snap(c); }); i++; if(mark) mark.visible=false;
            const isCube=m=>m&&"xyz".includes(m[0]), wasCube=isCube(moves[i-1]), nextCube=isCube(moves[i]);
            timer=setTimeout(startMove, wasCube&&!nextCube?1000:260); } }
        renderer.render(scene,camera); raf=requestAnimationFrame(loop); };
      kickRef.current=()=>{ if(waiting&&!anim){ clearTimeout(timer); startMove(); } };
      reset(); raf=requestAnimationFrame(loop); onTok&&onTok(-1); if(moves.length) timer=setTimeout(startMove,800);
      setStatus("ready");
      cleanups.push(()=>{ disposables.forEach(d=>d.dispose&&d.dispose()); renderer.dispose(); renderer.domElement.remove(); });
    }).catch(()=>{ if(!dead) setStatus("error"); });
    return ()=>{ dead=true; cancelAnimationFrame(raf); clearTimeout(timer); cleanups.forEach(f=>f()); };
  },[state, moves.join(" "), view, loopKey]);
  return (
    <div ref={stageRef} style={{position:"relative",width:box?box.w:size*1.45,height:box?box.h:size*1.5}}>
      {status!=="ready"&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <TutoCube state={state} size={size} back={view==="back"} left={view==="left"}/></div>}
    </div>
  );
}

/* ═══ ÉTAPE 8 : le final en grand ═══
   On part du résultat de l'étape 7 (coins à leur place, mal tournés) et on tourne
   chaque coin avec Di Bi D B (R' D' R D) jusqu'à ce que le jaune soit dessus,
   puis H (U) pour amener le coin suivant. Cube résolu → confettis ! */
function tutoFinalePlan(){
  const cs=tutoCubiesOf(TUTO_STATES[6].goal), F=["R'","D'","R","D"];
  const yUp=()=>{ const q=cs.find(c=>c.p.join()==="1,1,1"), y=q&&q.st.find(x=>x.c==="Y"); return !!y&&y.n.join()==="0,1,0"; };
  const moves=[], meta=[], reps=[];
  for(let c=0;c<4;c++){
    let r=0;
    while(!yUp()&&r<6){ r++;
      F.forEach((m,j)=>{ crossApply(cs,m); moves.push(m); meta.push({c,r,j,ph:"f"}); });
    }
    reps.push(r);
    /* le jaune vient d'apparaître pendant le dernier passage : on le signale sur le « B » final */
    if(r>0){ meta[meta.length-1].ph="end"; }
    crossApply(cs,"U"); moves.push("U"); meta.push({c,r,j:-1,ph:"u"});
  }
  return {moves,meta,reps};
}
function TutoFinale({ t, fr, col }){
  const plan = useMemo(tutoFinalePlan,[]);
  const [run,setRun]=useState(0);          /* 0 = pas lancé ; sinon numéro de lecture */
  const [cur,setCur]=useState(-1);
  const done = run>0 && cur>=plan.moves.length;
  useEffect(()=>{ if(done){ try{ localStorage.setItem("rurucube_tuto_badge","1"); }catch(e){} } },[done]);
  const m = cur>=0&&cur<plan.moves.length ? plan.meta[cur] : null;
  const F=["R'","D'","R","D"];
  const T = x=>tutoTxt(x, fr, t.tutoNotation==="fr");
  let cap = run===0 ? t.finStart : done ? t.finDone : !m ? t.finHold :
    m.ph==="u" ? t.finU : m.ph==="end" ? t.finEnd : t.finTurn;
  cap = T(cap||"");
  return (
    <div style={{background:PAL.card,borderRadius:18,padding:"12px 12px 14px",boxShadow:`0 0 0 2px ${col}`,position:"relative"}}>
      {done&&<Confetti key={run}/>}
      <div style={{position:"relative",width:"100%",height:280,borderRadius:14,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",
        background:"radial-gradient(circle at 50% 40%, #2a2350, #120f26 75%)"}}>
        {run>0
          ? <TutoAnimCube key={run} state={TUTO_STATES[6].goal} moves={plan.moves} size={150} box={{w:"100%",h:280}} onTok={setCur} speed={.8} topMark={tutoNote("U",fr)}/>
          : <TutoCube state={TUTO_STATES[6].goal} size={150}/>}
        {m&&m.ph!=="u"&&<div style={{position:"absolute",top:10,left:12,fontWeight:800,fontSize:30,color:col,textShadow:"0 2px 6px rgba(0,0,0,.6)",pointerEvents:"none"}}>{tutoNote(plan.moves[cur],fr)}</div>}
        {m&&m.ph==="u"&&<div style={{position:"absolute",top:10,left:12,fontWeight:800,fontSize:30,color:PAL.gold,textShadow:"0 2px 6px rgba(0,0,0,.6)",pointerEvents:"none"}}>{tutoNote("U",fr)}</div>}
        {done&&<div style={{position:"absolute",bottom:12,left:0,right:0,textAlign:"center",fontWeight:800,fontSize:22,color:PAL.gold,textShadow:"0 2px 8px rgba(0,0,0,.7)",pointerEvents:"none"}}>🎉 {t.finBravo} 🎉</div>}
      </div>
      {/* les 4 coins */}
      <div style={{display:"flex",alignItems:"center",gap:8,marginTop:10}}>
        {[0,1,2,3].map(c=>{ const fin = done || (m&&(c<m.c||(c===m.c&&m.ph==="u"))); const now = m&&c===m.c&&!fin; return (
          <div key={c} style={{flex:1,borderRadius:10,padding:"6px 4px",textAlign:"center",fontSize:12.5,fontWeight:800,
            background:fin?PAL.green:(now?col:PAL.bg2),color:fin||now?"#1a1228":PAL.textDim}}>
            {fin?"✓ ":""}{t.finCorner.replace("{n}",c+1)}{now&&m.r?` · ${m.r}/${plan.reps[c]}`:""}</div>); })}
      </div>
      {/* la formule, coup par coup, puis H */}
      <div style={{display:"flex",gap:5,justifyContent:"center",marginTop:10,flexWrap:"wrap"}}>
        {F.map((mv,j)=>{ const on=m&&m.ph!=="u"&&m.j===j; return (
          <span key={j} style={{minWidth:34,padding:"5px 8px",borderRadius:9,fontWeight:800,fontSize:15,textAlign:"center",
            color:on?"#fff":"#1a1228",background:on?"#1a1228":col,boxShadow:on?`0 0 0 2px ${col}`:"none",transform:on?"scale(1.12)":"none"}}>{tutoNote(mv,fr)}</span>); })}
        <span style={{alignSelf:"center",color:PAL.textDim,fontWeight:800}}>→</span>
        {(()=>{ const on=m&&m.ph==="u"; return (
          <span style={{minWidth:34,padding:"5px 8px",borderRadius:9,fontWeight:800,fontSize:15,textAlign:"center",
            color:on?"#fff":"#3a2a00",background:on?"#1a1228":PAL.gold,boxShadow:on?`0 0 0 2px ${PAL.gold}`:"none",transform:on?"scale(1.12)":"none"}}>{tutoNote("U",fr)}</span>); })()}
      </div>
      <div style={{marginTop:10,minHeight:40,fontSize:13.5,lineHeight:1.45,fontWeight:700,textAlign:"center",
        color:done?PAL.green:(m&&(m.ph==="end"||m.ph==="u")?PAL.gold:PAL.text)}}>{cap}</div>
      <button onClick={()=>{ setCur(-1); setRun(n=>n+1); }} style={{marginTop:8,width:"100%",border:"none",cursor:"pointer",borderRadius:13,padding:"12px 8px",
        fontFamily:"inherit",fontWeight:800,fontSize:15,color:"#1a1228",background:col,boxShadow:`0 4px 0 ${shade(col,-50)}`}}>
        {run===0?"▶ "+t.finPlay:"↺ "+t.tutoReplay}</button>
    </div>
  );
}

function TutoStepPage({ t, idx, onBack, onGo, video, onSolveur }){
  /* notation : française (D G H B A P, i) ou RUR'U' (R L U D F B, ') — retenue pour tout le tutoriel */
  const [nota,setNota] = useState(()=>{ try{ return localStorage.getItem("rurucube_tuto_nota") || (t.tutoNotation==="fr"?"fr":"ruru"); }catch(e){ return t.tutoNotation==="fr"?"fr":"ruru"; } });
  const pickNota = v=>{ setNota(v); try{ localStorage.setItem("rurucube_tuto_nota",v); }catch(e){} };
  const fr = nota==="fr";
  const notaToggle = (
    <div style={{display:"flex",gap:6,background:PAL.bg2,borderRadius:999,padding:4,marginBottom:12}}>
      {[["fr",t.tutoNotaFr],["ruru",t.tutoNotaEn]].map(([v,l])=>{ const on=nota===v; return (
        <button key={v} onClick={()=>pickNota(v)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:999,padding:"8px 6px",fontFamily:"inherit",
          fontWeight:800,fontSize:13,color:on?"#1a1228":PAL.textDim,background:on?PAL.gold:"transparent"}}>{l}</button>); })}
    </div>);
  const srcFr = t.tutoNotation==="fr";
  const T = x=>tutoTxt(x, fr, srcFr);
  const ch0 = (t.tutoChapters||[])[idx] || {t:"",s:""};
  const ch = { t:T(ch0.t), s:T(ch0.s) };
  const info0 = (t.tutoSteps||[])[idx] || {};
  const info = { ...info0, hold:T(info0.hold), goal:T(info0.goal), intro:(info0.intro||[]).map(T), tips:(info0.tips||[]).map(T),
    notes:(info0.notes||[]).map(T),
    cases:Object.fromEntries(Object.entries(info0.cases||{}).map(([k,c])=>[k,{title:T(c.title),text:T(c.text)}])) };
  const n = TUTO_VIDEOS.length;
  const col = TUTO_COLOR[idx] || PAL.gold;
  const st = TUTO_STATES[idx] || {};
  const [spin,setSpin] = useState(true);
  const [animCase,setAnimCase] = useState(null);     /* le cas dont le cube est animé */
  const [tokCur,setTokCur] = useState(-1);
  const [loopKey,setLoopKey] = useState(0);
  useEffect(()=>{ window.scrollTo(0,0); setAnimCase(null); setTokCur(-1); },[idx]);   /* rien ne bouge tant qu'on n'appuie pas sur ▶ */
  const wide = useWide();
  const caseSize = wide ? 96 : 84;
  const [paused,setPaused] = useState(false);
  const [stepTick,setStepTick] = useState(0);
  const [slow,setSlow] = useState(false);
  const [doneList,setDoneList] = useState(tutoLoadDone);
  const [party,setParty] = useState(0);
  const isDone = doneList.includes(idx);
  const toggleDone = ()=>{ const nx = isDone ? doneList.filter(x=>x!==idx) : [...doneList,idx];
    setDoneList(nx); try{ localStorage.setItem("rurucube_tuto_done",JSON.stringify(nx)); }catch(e){} if(!isDone) setParty(p=>p+1); };
  useEffect(()=>{ setPaused(false); setStepTick(0); },[animCase,loopKey]);
  useEffect(()=>{ if(!party) return; const tm=setTimeout(()=>setParty(0),2600); return ()=>clearTimeout(tm); },[party]);
  const card = {background:PAL.card,borderRadius:16,padding:"13px 14px",boxShadow:`0 0 0 2px ${PAL.cardHi}`};
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 14px 120px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={PAL.gold} maxWidth={460} backLabel={"← "+t.tutoShort} title={t.tutoStepOf.replace("{n}",TUTO_NUM[idx]).replace("{total}","8")}/>
      {party>0&&<Confetti key={party}/>}
      <div style={{width:"100%",maxWidth:460}}>
        {/* où on en est dans le parcours */}
        <div style={{display:"flex",gap:4,marginBottom:14}}>
          {[0,1,2,3,4,5,6,7].map(i=>(
            <button key={i} onClick={()=>i!==idx&&onGo(i)} aria-label={t.tutoStepOf.replace("{n}",TUTO_NUM[i]).replace("{total}","8")}
              style={{flex:1,height:i===idx?10:7,alignSelf:"center",border:"none",padding:0,cursor:"pointer",borderRadius:99,
                background:i===idx?col:(doneList.includes(i)?PAL.green:PAL.cardHi),boxShadow:i===idx?`0 0 10px ${col}88`:"none"}}/>))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
          <span style={{width:40,height:40,flexShrink:0,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
            fontWeight:800,fontSize:TUTO_NUM[idx].length>1?13:17,background:col,color:"#1a1228"}}>{TUTO_NUM[idx]}</span>
          <div>
            <div style={{fontWeight:800,fontSize:20,color:PAL.text,lineHeight:1.15}}>{ch.t}</div>
            <div style={{fontSize:12.5,color:PAL.textDim,fontWeight:600,marginTop:3}}>{ch.s}</div>
          </div>
        </div>

        {/* la vidéo de l'étape (si son lien est renseigné dans TUTO_VIDEOS) */}
        {(()=>{ const v=tutoVideoOf(idx,t); return v ? <TutoVideo key={"v"+idx} t={t} video={v} col={col}/> : null; })()}

        {idx===0&&notaToggle}

        {/* comment tenir le cube */}
        {info.hold&&<div style={{...card,marginBottom:12,display:"flex",gap:10,alignItems:"flex-start"}}>
          <span style={{fontSize:20,lineHeight:1}}>✋</span>
          <div><div style={{fontSize:12.5,fontWeight:800,letterSpacing:1,color:PAL.green,textTransform:"uppercase",marginBottom:3}}>{t.tutoHold}</div>
            <div style={{fontSize:14,color:PAL.text,fontWeight:600,lineHeight:1.45}}>{info.hold}</div></div>
        </div>}

        {/* l'objectif */}
        {st.goal&&<div style={{...card,marginBottom:12,padding:"12px 12px 14px",boxShadow:`0 0 0 2px ${col}88`}}>
          <div style={{fontSize:12.5,fontWeight:800,letterSpacing:1,color:col,textTransform:"uppercase",marginBottom:4}}>🎯 {t.tutoGoal}</div>
          <div style={{fontSize:14,color:PAL.text,fontWeight:600,lineHeight:1.45,marginBottom:6}}>{tutoHL(info.goal,col)}</div>
          <div style={{position:"relative",borderRadius:14,overflow:"hidden",background:"radial-gradient(circle at 50% 45%, #2a2350, #120f26 75%)"}}>
            <TutoAnimCube key={"goal"+idx} state={st.goal} moves={[]} size={110} box={{w:"100%",h:wide?230:200}} orbit/>
            <div style={{position:"absolute",bottom:7,left:0,right:0,textAlign:"center",fontSize:12.5,fontWeight:700,color:PAL.textFaint,pointerEvents:"none"}}>{t.tutoTurnMe}</div>
          </div>
        </div>}

        {(info.intro||[]).length>0&&<div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:PAL.textDim,margin:"6px 0 9px"}}>{t.tutoHow.toUpperCase()}</div>}
        {(info.intro||[]).map((p,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",margin:"0 0 9px"}}>
            <span style={{width:24,height:24,flexShrink:0,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",
              fontWeight:800,fontSize:12.5,background:`${col}33`,color:col,marginTop:1}}>{i+1}</span>
            <p style={{margin:0,fontSize:14,lineHeight:1.55,color:PAL.text,fontWeight:500}}>{tutoHL(p,col)}</p>
          </div>))}

        {/* étape 8 : le final animé en grand */}
        {idx===7&&<div style={{margin:"6px 0 14px"}}>
          <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:PAL.textDim,margin:"0 0 9px"}}>🎬 {t.finTitle.toUpperCase()}</div>
          <TutoFinale t={t} fr={fr} col={col}/>
        </div>}

        {/* les cas */}
        {(TUTO_CASES[idx]||[]).length>0&&<div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:PAL.textDim,margin:"8px 0 9px"}}>
          {idx===0?t.tutoPieces.toUpperCase():t.tutoCases.toUpperCase()}</div>}
        {idx>0&&(TUTO_CASES[idx]||[]).some(k=>(TUTO_ALGS[idx]||{})[k])&&<div style={{fontSize:12.5,color:PAL.textFaint,fontWeight:600,margin:"-3px 2px 10px"}}>👆 {t.tutoTapCube}</div>}
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {(TUTO_CASES[idx]||[]).map(k=>{ const c=(info.cases||{})[k]||{}; const alg=(TUTO_ALGS[idx]||{})[k]; const algShow=alg;
            const plan = animCase===k ? tutoPlan(idx,k,fr) : null;
            const hiNow = plan&&tokCur>=0&&tokCur<plan.moves.length ? plan.hi[tokCur] : (plan&&tokCur>=plan.moves.length?999:null);
            const passNow = plan&&tokCur>=0 ? (tokCur<plan.moves.length?plan.pass[tokCur]:plan.reps) : 1;
            return (
              <div key={k} style={{...card,display:"flex",flexDirection:animCase===k&&alg?"column":"row",alignItems:animCase===k&&alg?"stretch":"center",gap:10,boxShadow:animCase===k?`0 0 0 2px ${col}`:card.boxShadow}}>
                <div style={{flexShrink:0,position:"relative",cursor:alg?"pointer":"default",alignSelf:animCase===k&&alg?"center":"auto"}}
                  onClick={()=>{ if(!alg) return; if(animCase===k) setLoopKey(n=>n+1); else { setAnimCase(k); } setTokCur(-1); }}>
                  {alg&&animCase===k
                    ? <TutoAnimCube state={plan.start} moves={plan.moves} size={wide?150:132} view={TUTO_ANIM_VIEW[idx+"."+k]||TUTO_VIEW[idx+"."+k]} cam={TUTO_ANIM_CAM[idx+"."+k]} onTok={setTokCur} loopKey={loopKey} topMark={tutoNote("U",fr)}
                        paused={paused} stepTick={stepTick} slow={slow}/>
                    : <TutoCube state={st[k]} size={caseSize} left={TUTO_VIEW[idx+"."+k]==="left"} back={TUTO_VIEW[idx+"."+k]==="back"}/>}
                  {alg&&<span style={{position:"absolute",bottom:2,right:2,fontSize:12.5,fontWeight:800,borderRadius:999,padding:"3px 8px",
                    color:"#1a1228",background:col,boxShadow:"0 2px 6px rgba(0,0,0,.4)"}}>{animCase===k?"↺ "+t.tutoReplay:"▶"}</span>}
                </div>
                <div style={{minWidth:0,flex:1,display:"flex",flexDirection:"column",gap:7}}>
                  <div style={{fontWeight:800,fontSize:14.5,color:PAL.text,lineHeight:1.2}}>{c.title}</div>
                  {c.text&&<div style={{fontSize:12.5,color:PAL.textDim,fontWeight:600,lineHeight:1.45}}>{tutoHL(c.text,col)}</div>}
                  {algShow&&<div style={{alignSelf:"flex-start"}}><TutoAlg alg={algShow} color={col} fr={fr} cur={animCase===k?hiNow:null}/></div>}
                  {plan&&(plan.reps>1||plan.moves.length>plan.reps*tutoAlgToks(alg,fr).length)&&tokCur>=0&&<div style={{fontSize:12,fontWeight:800,color:col}}>
                    {tokCur>=plan.moves.length && plan.reps===1 ? "✓" : passNow===-1 ? "↻ "+T((t.tutoPre||{})[idx+"."+k]||"") : (passNow===0 ? "→ "+T((t.tutoThen||{})[idx+"."+k]||"") : (plan.reps>1?t.tutoPass.replace("{n}",passNow).replace("{t}",plan.reps):""))}{tokCur>=plan.moves.length&&plan.reps>1?" ✓":""}</div>}
                  {plan&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:2}}>
                    {[[paused?"▶ "+t.tutoGoBtn:"❚❚ "+t.tutoPauseBtn,()=>setPaused(v=>!v),paused],
                      [t.tutoStepBtn+" ›",()=>{ setPaused(true); setStepTick(n=>n+1); },false],
                      [slow?"🐢 "+t.tutoSlow:"🐇 "+t.tutoFast,()=>setSlow(v=>!v),slow]].map(([l,fn,on],j)=>(
                      <button key={j} onClick={fn} disabled={tokCur>=plan.moves.length} style={{border:"none",cursor:"pointer",borderRadius:10,padding:"7px 11px",fontFamily:"inherit",
                        fontWeight:800,fontSize:12.5,color:on?"#1a1228":PAL.text,background:on?col:PAL.bg2,opacity:tokCur>=plan.moves.length?.4:1}}>{l}</button>))}
                  </div>}
                </div>
              </div>);
          })}
        </div>

        {/* étape 1 : choix de la notation, cube vu de face en haut, lettres à toucher en bas */}
        {idx===0&&<div style={{...card,marginTop:12}}>
          <div style={{fontSize:12.5,fontWeight:800,letterSpacing:1,color:PAL.textDim,textTransform:"uppercase",marginBottom:9}}>{t.tutoMoves}</div>
          <TutoMovesCube t={t} fr={fr} labels={t.tutoFaceNames}/>
          <div style={{marginTop:12}}>{notaToggle}</div>
          {(info.notes||[]).map((p,i)=><p key={i} style={{margin:"10px 0 0",fontSize:13,lineHeight:1.5,color:PAL.textDim,fontWeight:600}}>{p}</p>)}
        </div>}

        {(info.tips||[]).map((p,i)=>(
          <div key={i} style={{marginTop:10,fontSize:13,lineHeight:1.5,color:PAL.text,fontWeight:600,background:`${col}22`,borderRadius:12,padding:"10px 12px"}}>💡 {p}</div>))}

        {idx>0&&<div style={{marginTop:14}}>{notaToggle}</div>}

        <button onClick={toggleDone} style={{width:"100%",marginTop:20,border:"none",cursor:"pointer",borderRadius:16,padding:"14px 10px",fontFamily:"inherit",
          fontWeight:800,fontSize:16,color:isDone?"#06210f":"#1a1228",background:isDone?PAL.green:col,boxShadow:`0 4px 0 ${shade(isDone?PAL.green:col,-55)}`}}>
          {isDone?<>✓ {t.tutoDoneOn} <span style={{fontSize:12.5,fontWeight:700,opacity:.7}}>{t.tutoDoneUndo}</span></>:<>✓ {t.tutoDoneBtn}</>}
        </button>
        {idx<n-1&&<div style={{marginTop:14,fontSize:12,color:PAL.textDim,fontWeight:700,textAlign:"right"}}>{t.tutoNextIs} <span style={{color:TUTO_COLOR[idx+1]}}>{T(((t.tutoChapters||[])[idx+1]||{}).t||"")}</span></div>}
        <div style={{display:"flex",gap:10,marginTop:8}}>
          <button disabled={idx===0} onClick={()=>onGo(idx-1)} style={{flex:1,border:"none",cursor:idx===0?"default":"pointer",borderRadius:14,padding:"12px 8px",
            fontFamily:"inherit",fontWeight:800,fontSize:14,color:PAL.text,background:PAL.card,opacity:idx===0?.35:1,boxShadow:`0 3px 0 ${PAL.bg2}, 0 0 0 2px ${PAL.cardHi}`}}>‹ {t.tutoPrev}</button>
          <button disabled={idx===n-1} onClick={()=>onGo(idx+1)} style={{flex:1,border:"none",cursor:idx===n-1?"default":"pointer",borderRadius:14,padding:"12px 8px",
            fontFamily:"inherit",fontWeight:800,fontSize:14,color:"#3a2a00",background:`linear-gradient(180deg,#ffe066,${PAL.gold})`,opacity:idx===n-1?.35:1,boxShadow:`0 4px 0 ${shade(PAL.gold,-55)}`}}>{t.tutoNext} ›</button>
        </div>
        {onSolveur&&<button onClick={onSolveur} style={{display:"block",margin:"16px auto 0",border:"none",background:"transparent",cursor:"pointer",fontFamily:"inherit",
          fontWeight:700,fontSize:13,color:"#7fe3ff",textDecoration:"underline",textUnderlineOffset:3}}>🧩 {t.tutoStuck}</button>}
      </div>
    </div>
  );
}

/* mots importants surlignés dans la couleur de l'étape */
const TUTO_HL_RE = /(\d+\s*(?:fois|times)|(?:la |the )?face (?:Droite|Gauche|du Haut|du Bas|Avant|Arrière|Haute|Basse|Haut|Bas)|(?:Right|Left|Up|Down|Front|Back) face|jusqu'à ce que|until)/gi;
function tutoHL(text, col){
  const parts=String(text||"").split(TUTO_HL_RE);
  return parts.map((p,i)=> i%2 ? <b key={i} style={{color:col,fontWeight:800}}>{p}</b> : p);
}
const tutoLoadDone = ()=>{ try{ return JSON.parse(localStorage.getItem("rurucube_tuto_done")||"[]"); }catch(e){ return []; } };

/* ═══ Accueil du tutoriel : un parcours en 4 parties, avec la progression du joueur ═══ */
const TUTO_GROUPS = [[0],[1,2],[3],[4,5,6,7]];
const TUTO_GROUP_COL = ["#c9b8ff","#f4f4f4","#4ea8ff","#ffd23f"];
const tutoLoadSeen = ()=>{ try{ return JSON.parse(localStorage.getItem("rurucube_tuto_seen")||"[]"); }catch(e){ return []; } };
function TutoScreen({ onBack, t, onSolveur, startStep=null }){
  const wide = useWide();
  const W = wide?560:440;
  const [ouvert,setOuvert] = useState(startStep);
  const [seen,setSeen] = useState(tutoLoadSeen);
  const [done,setDone] = useState(tutoLoadDone);
  const [badge,setBadge] = useState(()=>{ try{ return localStorage.getItem("rurucube_tuto_badge")==="1"; }catch(e){ return false; } });
  const [showAlgs,setShowAlgs] = useState(false);
  useBackLayer(ouvert!==null && ouvert!==startStep, ()=>setOuvert(null));
  useBackLayer(showAlgs, ()=>setShowAlgs(false));
  const [copied,setCopied] = useState(false);
  const [nota,setNota] = useState(()=>{ try{ return localStorage.getItem("rurucube_tuto_nota") || (t.tutoNotation==="fr"?"fr":"ruru"); }catch(e){ return t.tutoNotation==="fr"?"fr":"ruru"; } });
  const pickNota = v=>{ setNota(v); try{ localStorage.setItem("rurucube_tuto_nota",v); }catch(e){} };
  const fr = nota==="fr", T = x=>tutoTxt(x, fr, t.tutoNotation==="fr");
  const chapitres = t.tutoChapters || [];
  const open = i=>{
    setOuvert(i);
    setSeen(prev=>{ if(prev.includes(i)) return prev; const nx=[...prev,i]; try{ localStorage.setItem("rurucube_tuto_seen",JSON.stringify(nx)); }catch(e){} return nx; });
  };
  if(ouvert!=null) return <TutoStepPage t={t} idx={ouvert} video={null} onSolveur={onSolveur}
    onBack={()=>{ if(startStep!=null){ onBack(); return; }   /* ouvert depuis l'Entraînement : on y retourne */
      setOuvert(null); setDone(tutoLoadDone()); setNota(()=>{ try{ return localStorage.getItem("rurucube_tuto_nota")||nota; }catch(e){ return nota; } });
      try{ setBadge(localStorage.getItem("rurucube_tuto_badge")==="1"); }catch(e){} window.scrollTo(0,0); }}
    onGo={i=>open(i)}/>;

  const nSeen = seen.filter(i=>i>=0&&i<8).length;
  const nDone = done.filter(i=>i>=0&&i<8).length;
  const next = [0,1,2,3,4,5,6,7].find(i=>!done.includes(i));
  const share = async ()=>{
    const url="https://ruru-cube.vercel.app/", text=t.tutoBadgeMsg;
    try{ if(navigator.share){ await navigator.share({title:"RUR'U'",text,url}); return; } }catch(e){ return; }
    try{ await navigator.clipboard.writeText(text+" "+url); setCopied(true); setTimeout(()=>setCopied(false),1800); }catch(e){}
  };
  const box = {width:"100%",maxWidth:W,boxSizing:"border-box"};
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 14px 120px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={PAL.gold} maxWidth={W} mb={12}/>

      <img src={IMG_INTL(TUTO_BTN,t)} alt={t.tuto} draggable={false}
        style={{width:"100%",maxWidth:330,marginBottom:10,filter:"drop-shadow(0 8px 22px rgba(0,0,0,.45))"}}/>

      <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center",marginBottom:10}}>
        {(t.tutoMeta||[]).map((x,i)=>(
          <span key={i} style={{fontSize:12.5,fontWeight:800,color:PAL.text,background:PAL.card,borderRadius:999,padding:"5px 11px",boxShadow:`0 0 0 1.5px ${PAL.cardHi}`}}>{x}</span>))}
      </div>
      <div style={{fontSize:13,color:PAL.textDim,fontWeight:600,textAlign:"center",maxWidth:340,lineHeight:1.5,marginBottom:14}}>{t.tutoIntro}</div>

      {/* notation */}
      <div style={{...box,display:"flex",gap:6,background:PAL.bg2,borderRadius:999,padding:4,marginBottom:14}}>
        {[["fr",t.tutoNotaFr],["ruru",t.tutoNotaEn]].map(([v,l])=>{ const on=nota===v; return (
          <button key={v} onClick={()=>pickNota(v)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:999,padding:"8px 6px",fontFamily:"inherit",
            fontWeight:800,fontSize:13,color:on?"#1a1228":PAL.textDim,background:on?PAL.gold:"transparent"}}>{l}</button>); })}
      </div>
      {/* les lettres des faces dans la version choisie : on voit tout de suite le changement */}
      <div style={{...box,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,margin:"-6px 0 16px"}}>
        {["R","L","U","D","F","B"].map(k=>(
          <div key={k} style={{display:"flex",alignItems:"center",gap:7,background:PAL.card,borderRadius:11,padding:"6px 8px",boxShadow:`0 0 0 1.5px ${PAL.cardHi}`}}>
            <span style={{minWidth:26,height:26,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14,
              background:PAL.gold,color:"#1a1228",transition:"transform .2s"}} key={nota+k}>{tutoNote(k,fr)}</span>
            <span style={{fontSize:12.5,fontWeight:700,color:PAL.textDim,lineHeight:1.15}}>{((t.tutoFaceNames||{})[k]||"").replace(/^face /,"").replace(/ face$/,"")}</span>
          </div>))}
      </div>

      {/* progression + reprendre */}
      <div style={{...box,background:PAL.card,borderRadius:20,padding:"14px 14px 14px",boxShadow:`0 0 0 2px ${PAL.gold}`,marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8}}>
          <span style={{fontWeight:800,fontSize:14,color:PAL.text}}>{t.tutoProgressDone.replace("{n}",nDone)}</span>
          {badge&&<span style={{fontSize:18}}>🏆</span>}
        </div>
        <div style={{display:"flex",gap:4,marginBottom:12}}>
          {[0,1,2,3,4,5,6,7].map(i=>(
            <div key={i} style={{flex:1,height:8,borderRadius:99,background:done.includes(i)?PAL.green:(seen.includes(i)?TUTO_COLOR[i]+"66":PAL.bg2),transition:"background .3s"}}/>))}
        </div>
        <button onClick={()=>open(next==null?7:next)} style={{width:"100%",border:"none",cursor:"pointer",borderRadius:14,padding:"13px 10px",
          fontFamily:"inherit",fontWeight:800,fontSize:15.5,color:"#1a1228",background:PAL.gold,boxShadow:`0 4px 0 ${shade(PAL.gold,-55)}`}}>
          ▶ {next==null ? t.tutoAllDone : nSeen===0&&nDone===0 ? t.tutoStart : t.tutoContinue.replace("{n}",TUTO_NUM[next])}
        </button>
        {next!=null&&(nSeen>0||nDone>0)&&<div style={{textAlign:"center",fontSize:12,color:PAL.textDim,fontWeight:700,marginTop:7}}>{T((chapitres[next]||{}).t||"")}</div>}
      </div>

      {/* le parcours */}
      <div style={box}>
        {TUTO_GROUPS.map((grp,gi)=>(
          <div key={gi} style={{marginBottom:6}}>
            <div style={{display:"flex",alignItems:"center",gap:8,margin:"4px 0 10px"}}>
              <span style={{width:10,height:10,borderRadius:3,background:TUTO_GROUP_COL[gi],boxShadow:"0 0 0 2px rgba(0,0,0,.35)"}}/>
              <span style={{fontSize:12.5,fontWeight:800,letterSpacing:1.6,color:PAL.textDim,textTransform:"uppercase"}}>{(t.tutoGroups||[])[gi]}</span>
              <span style={{flex:1,height:1,background:`linear-gradient(90deg,${PAL.cardHi},transparent)`}}/>
            </div>
            {grp.map((i,k)=>{
              const ch = chapitres[i] || { t:"", s:"" }, vu = done.includes(i), ouv = seen.includes(i), col = TUTO_COLOR[i]||PAL.gold, isNext = i===next;
              const last = i===7;
              return (
                <div key={i} style={{display:"flex",gap:10,alignItems:"stretch"}}>
                  {/* le chemin */}
                  <div style={{width:34,flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center"}}>
                    <div style={{width:3,flex:"0 0 14px",background:i===0?"transparent":(done.includes(i-1)&&vu?PAL.green:PAL.cardHi)}}/>
                    <div style={{width:34,height:34,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
                      fontWeight:800,fontSize:vu?16:14,background:vu?PAL.green:(isNext?col:PAL.bg2),color:vu||isNext?"#1a1228":PAL.textDim,
                      boxShadow:isNext?`0 0 0 3px ${col}55, 0 0 14px ${col}88`:"none"}}>{vu?"✓":TUTO_NUM[i]}</div>
                    <div style={{width:3,flex:1,minHeight:14,background:last?"transparent":(vu&&done.includes(i+1)?PAL.green:PAL.cardHi)}}/>
                  </div>
                  {/* la carte */}
                  <button onClick={()=>open(i)} style={{flex:1,minWidth:0,margin:"4px 0 10px",border:"none",cursor:"pointer",textAlign:"left",fontFamily:"inherit",
                    background:PAL.card,borderRadius:18,padding:"10px 12px 10px 8px",display:"flex",alignItems:"center",gap:10,
                    boxShadow:`0 0 0 2px ${isNext?col:PAL.cardHi}, 0 4px 12px rgba(0,0,0,.25)`}}>
                    <div style={{width:62,height:58,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {(TUTO_STATES[i]||{}).goal&&<TutoCube state={TUTO_STATES[i].goal} size={36}/>}
                    </div>
                    <span style={{flex:1,minWidth:0}}>
                      <span style={{display:"block",fontSize:12,fontWeight:800,letterSpacing:1,color:col,marginBottom:2}}>
                        {t.tutoStepOf.replace("{n}",TUTO_NUM[i]).replace("{total}","8").toUpperCase()}{vu?` · ✓ ${t.tutoDoneTag}`:(ouv?` · ${t.tutoSeen}`:"")}</span>
                      <span style={{display:"block",fontWeight:800,fontSize:14.5,color:PAL.text,lineHeight:1.2}}>{T(ch.t)}</span>
                      <span style={{display:"block",fontSize:12.5,color:PAL.textDim,fontWeight:600,marginTop:3}}>{T(ch.s)}</span>
                    </span>
                    <span style={{fontSize:20,fontWeight:800,color:col,flexShrink:0}}>›</span>
                  </button>
                </div>);
            })}
          </div>
        ))}
      </div>

      {/* toutes les formules */}
      <div style={{...box,marginTop:10}}>
        <button onClick={()=>setShowAlgs(v=>!v)} style={{width:"100%",border:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left",
          background:PAL.card,borderRadius:18,padding:"13px 14px",display:"flex",alignItems:"center",gap:12,boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
          <span style={{fontSize:24}}>📋</span>
          <span style={{flex:1}}>
            <span style={{display:"block",fontWeight:800,fontSize:14.5,color:PAL.text}}>{t.tutoFormulas}</span>
            <span style={{display:"block",fontSize:12.5,color:PAL.textDim,fontWeight:600,marginTop:2}}>{t.tutoFormulasSub}</span>
          </span>
          <span style={{fontSize:18,fontWeight:800,color:PAL.gold,transform:showAlgs?"rotate(90deg)":"none",transition:"transform .2s"}}>›</span>
        </button>
        {showAlgs&&(
          <div style={{background:PAL.bg2,borderRadius:16,padding:"6px 12px 12px",marginTop:8}}>
            {[1,2,3,4,5,6,7].map(i=>{ const algs=TUTO_ALGS[i]||{}; const cases=((t.tutoSteps||[])[i]||{}).cases||{};
              const seenAlg=new Set(); const rows=(TUTO_CASES[i]||[]).filter(k=>algs[k]&&!seenAlg.has(algs[k])&&seenAlg.add(algs[k]));
              if(!rows.length) return null;
              return (
                <div key={i} style={{paddingTop:10}}>
                  <div style={{fontSize:12.5,fontWeight:800,letterSpacing:1.2,color:TUTO_COLOR[i],marginBottom:6}}>
                    {TUTO_NUM[i]} · {T((chapitres[i]||{}).t||"").toUpperCase()}</div>
                  {rows.map(k=>(
                    <div key={k} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,flexWrap:"wrap"}}>
                      <span style={{fontSize:12,fontWeight:700,color:PAL.textDim,flex:"1 1 120px",minWidth:0}}>{T((cases[k]||{}).title||"")}</span>
                      <TutoAlg alg={algs[k]} color={TUTO_COLOR[i]} fr={fr}/>
                    </div>))}
                </div>); })}
          </div>
        )}
      </div>

      {/* le badge */}
      <div style={{...box,marginTop:12,borderRadius:18,padding:"14px",display:"flex",alignItems:"center",gap:12,
        background:badge?`linear-gradient(135deg,${shade(PAL.gold,-10)},${PAL.gold})`:PAL.card,boxShadow:`0 0 0 2px ${badge?PAL.gold:PAL.cardHi}`}}>
        <span style={{fontSize:34,filter:badge?"none":"grayscale(1) opacity(.45)"}}>🏆</span>
        <span style={{flex:1}}>
          <span style={{display:"block",fontWeight:800,fontSize:15,color:badge?"#1a1228":PAL.text}}>{badge?t.tutoBadgeOn:t.tutoBadgeOff}</span>
          <span style={{display:"block",fontSize:12.5,fontWeight:700,marginTop:2,color:badge?"#3a2a00":PAL.textDim}}>{badge?t.tutoBadgeOnSub:t.tutoBadgeOffSub}</span>
          {badge&&<button onClick={share} style={{marginTop:9,border:"none",cursor:"pointer",borderRadius:12,padding:"8px 14px",fontFamily:"inherit",
            fontWeight:800,fontSize:13,color:PAL.gold,background:"#1a1228"}}>{copied?"✓ "+t.tutoCopied:"📤 "+t.tutoBadgeShare}</button>}
        </span>
      </div>

      {/* bloqué ? le solveur */}
      {onSolveur&&<button onClick={onSolveur} style={{...box,marginTop:12,border:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left",
        background:"linear-gradient(135deg,#0b3a63,#0f5fa0)",borderRadius:18,padding:"13px 14px",display:"flex",alignItems:"center",gap:12,
        boxShadow:"0 0 0 2px #2fd0ff88"}}>
        <span style={{fontSize:24}}>🧩</span>
        <span style={{flex:1}}>
          <span style={{display:"block",fontWeight:800,fontSize:14.5,color:"#e9f8ff"}}>{t.tutoStuck}</span>
          <span style={{display:"block",fontSize:12.5,color:"#a9dcff",fontWeight:600,marginTop:2}}>{t.tutoStuckSub}</span>
        </span>
        <span style={{fontSize:20,fontWeight:800,color:"#7fe3ff"}}>›</span>
      </button>}
    </div>
  );
}
function GhostBtn({ onClick, children, color, bg, border, shadow }){
  return (
    <button onClick={onClick} style={{background:bg||PAL.card,border:`2px solid ${border||PAL.gold}`,borderRadius:14,padding:"8px 16px",color:color||PAL.textDim,fontWeight:700,fontSize:14,cursor:"pointer",boxShadow:`0 3px 0 ${shadow||PAL.bg2}`}}>{children}</button>
  );
}
function SectionLabel({ children, wood, paper }){
  const lc = wood ? "#8a6539" : paper ? "#9fb6d3" : PAL.cardHi;
  return (
    <div style={{display:"flex",alignItems:"center",gap:10,width:"100%",maxWidth:380,margin:"26px 0 12px"}}>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,transparent,${lc})`}}/>
      <div style={{fontWeight:700,fontSize:12,letterSpacing:2.5,color:wood?"#4a3418":paper?"#2a4570":PAL.textDim,textTransform:"uppercase"}}>{children}</div>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,${lc},transparent)`}}/>
    </div>
  );
}
function StatChip({ label, value, color, bg, ring, labelColor }){
  return (
    <div style={{background:bg||PAL.card,borderRadius:14,padding:"8px 14px",textAlign:"center",boxShadow:`0 0 0 2px ${ring||PAL.gold}`}}>
      <div style={{fontWeight:700,fontSize:17,color}}>{value}</div>
      <div style={{fontSize:12.5,color:labelColor||PAL.textFaint,fontWeight:600,letterSpacing:.5}}>{label}</div>
    </div>
  );
}

/* ─── Grille de cube ──────────────────────────────────────────── */
function CubeFace({ cells, size, glow, sprites, onClick, dark, light }){
  const s = size || 260;
  const cell = (s-24)/3;
  return (
    <div onClick={onClick} style={{width:s,height:s,background:dark?"#000":(light?"#fdf6ea":"#171327"),borderRadius:22,padding:6,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,boxShadow:glow?(dark?`0 0 30px ${glow}, 0 0 60px ${glow}66, 0 10px 30px rgba(0,0,0,.6), 0 0 0 2px ${glow}`:(light?`0 0 22px ${glow}66, 0 8px 22px rgba(120,90,50,.25), 0 0 0 2px ${glow}`:`0 0 28px ${glow}55, 0 10px 30px rgba(0,0,0,.45)`)):(light?"0 8px 22px rgba(120,90,50,.2)":"0 10px 30px rgba(0,0,0,.45)"),cursor:onClick?"pointer":"default",animation:"pop .35s ease-out"}}>
      {cells.map((c,i)=>{
        const sprite = sprites[c.colorId]?.[c.typeId??i];
        return <div key={i} style={{borderRadius:12,overflow:"hidden",background:dark?"#170004":(light?"#f0e0c4":"#241d3c")}}>
          {sprite&&<img src={sprite} alt="" draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>}
        </div>;
      })}
    </div>
  );
}

/* ─── Courbe de progression ───────────────────────────────────── */
function ProgressChart({ sessions, color, t }){
  if(!sessions||sessions.length<2)
    return <div style={{textAlign:"center",color:PAL.textFaint,fontSize:13,padding:20,fontWeight:600}}>{t.chartHint}</div>;
  const last = sessions.slice(-12);
  const w=280,h=110,pad=10;
  const ts = last.map(s=>s.time);
  const mn=Math.min(...ts), mx=Math.max(...ts);
  const pts = last.map((s,i)=>{
    const x = pad + (i/(last.length-1))*(w-2*pad);
    const y = mx===mn ? h/2 : pad + ((s.time-mn)/(mx-mn))*(h-2*pad);
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      {last.map((s,i)=>{
        const x = pad + (i/(last.length-1))*(w-2*pad);
        const y = mx===mn ? h/2 : pad + ((s.time-mn)/(mx-mn))*(h-2*pad);
        return <circle key={i} cx={x} cy={y} r="4" fill={s.time===mn?PAL.gold:color}/>;
      })}
    </svg>
  );
}
function ProgressPanel({ t, stats, color }){
  const [open,setOpen]=useState(false);
  const sessions = stats.sessions||[];
  const best = stats.best;
  return (
    <div style={{width:"100%",maxWidth:340,marginTop:16}}>
      <button onClick={()=>setOpen(o=>!o)} style={{width:"100%",border:"none",cursor:"pointer",background:PAL.card,borderRadius:16,padding:"13px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",boxShadow:`0 4px 0 ${PAL.bg2}, 0 0 0 2px ${PAL.gold}`}}>
        <span style={{fontWeight:700,fontSize:15,color}}>{t.timesEvol}</span>
        <span style={{fontSize:18,color,transform:open?"rotate(180deg)":"none",transition:"transform .2s"}}>▾</span>
      </button>
      {open&&(
        <div style={{background:PAL.card,border:`2px solid ${PAL.cardHi}`,borderRadius:18,padding:16,marginTop:10,animation:"slideUp .3s ease-out"}}>
          <ProgressChart sessions={sessions} color={color} t={t}/>
          {sessions.length>0&&(
            <div style={{marginTop:10}}>
              <div style={{fontWeight:700,fontSize:13,color:PAL.textDim,marginBottom:8}}>{t.lastGames}</div>
              {sessions.slice(-6).reverse().map((s,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:i<5?`1px solid ${PAL.cardHi}`:"none"}}>
                  <span style={{fontSize:12,color:PAL.textFaint,fontWeight:600}}>{new Date(s.date).toLocaleDateString(t.dateLoc)}</span>
                  <span style={{fontWeight:700,fontSize:17,color:s.time===best?PAL.gold:PAL.text}}>{s.time===best?"⭐ ":""}{fmt(s.time)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Nudge boutique (après un record) ────────────────────────── */
function ShopNudge({ t }){
  return (
    <a href="https://rurucube.com" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none",display:"block",width:"100%",maxWidth:340,marginTop:14}}>
      <div style={{display:"flex",alignItems:"center",gap:10,background:`linear-gradient(135deg,${PAL.green}22,${PAL.card})`,borderRadius:16,padding:"12px 14px",boxShadow:`0 0 0 2px ${PAL.gold}`,animation:"slideUp .4s ease-out"}}>
        <span style={{fontSize:22}}>👾</span>
        <span style={{flex:1,fontSize:13,color:PAL.text,fontWeight:600,lineHeight:1.35,textAlign:"left"}}>{t.nudge}</span>
        <span style={{fontSize:13,fontWeight:700,color:PAL.green,flexShrink:0}}>{t.nudgeBtn}</span>
      </div>
    </a>
  );
}


/* ─── Bandeau de consigne contextuelle ────────────────────────── */
function Hint({ children, color, icon, th }){
  const c = color||PAL.purple;
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,borderRadius:16,padding:"13px 16px",maxWidth:360,width:"100%",
      background:th?`linear-gradient(180deg,${th.carte},${th.carte2})`:`linear-gradient(135deg,${c}30,${PAL.card})`,
      boxShadow:th?`${th.carteOmbre}, 0 4px 0 ${th.bord}`:`0 4px 0 ${PAL.bg2}, 0 0 18px ${c}33`,
      border:th?"none":`2px solid ${PAL.gold}`,
      animation:"slideUp .3s ease-out"}}>
      <span style={{fontSize:24,flexShrink:0}}>{icon||"👉"}</span>
      <span style={{fontSize:16,color:th?th.ink:PAL.ink,fontWeight:700,lineHeight:1.4,textAlign:"left"}}>{children}</span>
    </div>
  );
}

/* ─── Modale "Comment jouer" ──────────────────────────────────── */
function HowToPlay({ t, onClose, skin }){
  const neon = skin==="sudoku", wood = skin==="classic", paper = skin==="monstro";
  const isLight = wood || paper;
  const theme = neon ? SKINS.sudoku.color : wood ? "#8a6539" : paper ? "#132a4d" : PAL.gold;
  const modalBg = neon ? "#1a1540" : wood ? "#fdf6ea" : paper ? "#ffffff" : PAL.card;
  const modalBorder = neon ? SKINS.sudoku.color : wood ? "#c69c6d" : paper ? "#2a4570" : PAL.gold;
  const titleColor = isLight ? "#2a2012" : "#ffffff";
  const bodyColor = isLight ? "#2a2012" : "#ffffff";
  const sectionBg = neon ? "#221c52" : wood ? "#f3e6d0" : paper ? "#eef2f7" : PAL.bg2;
  const closeBg = isLight ? "#e7dcc4" : PAL.bg2;
  const closeColor = isLight ? "#2a2012" : PAL.textDim;

  const sections = [
    ...(skin==="sudomono" ? [{h:t.sudomonoRuleTitle, p:t.sudomonoRule, c:SKINS.sudomono.color}] : []),
    ...(skin==="chesscube" ? [{h:t.chesscubeRuleTitle, p:t.chesscubeRule, c:SKINS.chesscube.color}] : []),
    ...(skin==="sudocolor" ? [{h:t.sudocolorRuleTitle, p:t.sudocolorRule, c:SKINS.sudocolor.color}] : []),
    {h:t.htGeneral, p:t.htGeneralTxt, c:theme},
    {h:t.htFace, p:t.htFaceTxt, c:PAL.gold},
    {h:t.htReverse, p:t.htReverseTxt, c:PAL.orange},
    {h:t.htDuel, p:t.htDuelTxt, c:PAL.green},
    {h:t.htBlind, p:t.htBlindTxt, c:PAL.blue},
    {h:t.htChrono, p:t.htChronoTxt, c:theme},
    {h:t.htDaily, p:t.htDailyTxt, c:PAL.purple},
    {h:t.htTip, p:t.htTipTxt, c:PAL.pink},
  ];
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:70,background:"rgba(13,11,26,.82)",backdropFilter:"blur(6px)",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:480,maxHeight:"88vh",overflowY:"auto",background:modalBg,border:`3px solid ${modalBorder}`,borderBottom:"none",borderRadius:"28px 28px 0 0",padding:"22px 20px 30px",boxShadow:"0 -10px 40px rgba(0,0,0,.5)",animation:"slideUp .3s ease-out"}}>
        <div style={{width:44,height:5,borderRadius:3,background:modalBorder,margin:"0 auto 16px",opacity:.5}}/>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <div style={{fontWeight:700,fontSize:26,color:titleColor}}>{t.howToTitle}</div>
          <button onClick={onClose} style={{background:closeBg,border:"none",borderRadius:12,width:36,height:36,color:closeColor,fontSize:18,cursor:"pointer",fontWeight:700}}>✕</button>
        </div>
        {sections.map((s,i)=>(
          <div key={i} style={{background:sectionBg,borderLeft:`5px solid ${s.c}`,borderRadius:14,padding:"14px 16px",marginBottom:12}}>
            <div style={{fontWeight:700,fontSize:18,color:s.c,marginBottom:6}}>{s.h}</div>
            <div style={{fontSize:16,color:bodyColor,fontWeight:500,lineHeight:1.6}}>{s.p}</div>
          </div>
        ))}
        <div style={{marginTop:14}}><CandyBtn onClick={onClose} color={theme}>{t.gotIt}</CandyBtn></div>
      </div>
    </div>
  );
}

/* ─── Pastille « qui joue » (tap pour changer de joueur) ────────── */
function PlayerBadge({ tone, t }){
  const [open,setOpen] = useState(false);
  const [,setTick] = useState(0);
  const p = currentProfile();
  const clair = tone==="paper" || tone==="wood";
  return (
    <>
      <button onClick={()=>setOpen(true)} style={{display:"inline-flex",alignItems:"center",gap:6,flexShrink:0,
        border:"none",cursor:"pointer",fontFamily:"inherit",
        borderRadius:999,padding:"7px 11px 7px 8px",maxWidth:118,
        background: tone==="paper" ? "#ffffff"
                 : tone==="wood"  ? "#fbeed8"
                 : tone==="neon"  ? "#1c1745" : PAL.card,
        boxShadow: tone==="paper" ? "0 0 0 2px #2a4570"
                 : tone==="wood"  ? "0 0 0 2px #c69c6d"
                 : tone==="neon"  ? `0 0 0 1.5px ${SKINS.sudoku.color}, 0 0 10px ${SKINS.sudoku.color}55`
                 : `0 0 0 1.5px ${PAL.cardHi}`}}>
        <span style={{fontSize:15,lineHeight:1}}>{p.emoji}</span>
        <span style={{fontWeight:800,fontSize:13,lineHeight:1,overflow:"hidden",
          textOverflow:"ellipsis",whiteSpace:"nowrap",
          color: clair ? (tone==="wood" ? "#4a3418" : "#132a4d") : PAL.text}}>{p.name}</span>
        <span style={{fontSize:12,opacity:.6,flexShrink:0,
          color: clair ? (tone==="wood" ? "#4a3418" : "#132a4d") : PAL.text}}>▾</span>
      </button>
      {open&&<ProfileModal t={t} onClose={()=>setOpen(false)} onChange={()=>setTick(x=>x+1)}/>}
    </>
  );
}

/* ─── Header d'écran de jeu ───────────────────────────────────── */
/* Haut d'écran identique partout : ← retour à gauche, titre au centre (une seule ligne),
   joueur à droite, et « ? » tout à droite quand l'écran a une aide */
function Header({ onBack, title, color, sub, t, bg, border, shadow, tone, onHelp, maxWidth=420, mb=14, backLabel }){
  const clair = tone==="paper" || tone==="wood";
  const dim = tone==="wood" ? "#8a6539" : tone==="paper" ? "#2a4570" : PAL.textDim;
  const hb = tone==="paper" ? {b:"#2a4570",bg:"#ffffff",c:"#132a4d",sh:"0 3px 0 #2a4570"}
           : tone==="wood"  ? {b:"#c69c6d",bg:"#fbeed8",c:"#4a3418",sh:"0 3px 0 #8a6539"}
           : tone==="mono"  ? {b:"#ffffff",bg:"#ffffff",c:"#0d0d0d",sh:"0 3px 0 #8a8a8f"}
           : tone==="neon"  ? {b:color,bg:"#161236",c:color,sh:`0 0 10px ${color}66`}
           : {b:border||PAL.gold,bg:PAL.card,c:color||PAL.gold,sh:`0 3px 0 ${PAL.bg2}`};
  return (
    <div style={{width:"100%",maxWidth,marginBottom:mb,boxSizing:"border-box"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,minHeight:42}}>
        <GhostBtn onClick={onBack} color={color} bg={bg} border={border} shadow={shadow}>{backLabel||t.menu}</GhostBtn>
        <span style={{flex:1}}/>
        <PlayerBadge tone={tone==="mono"?undefined:tone} t={t}/>
        {onHelp&&<button onClick={onHelp} aria-label="?" style={{width:38,height:38,flexShrink:0,borderRadius:12,cursor:"pointer",fontFamily:"inherit",
          fontSize:18,fontWeight:800,border:`2px solid ${hb.b}`,background:hb.bg,color:hb.c,boxShadow:hb.sh}}>?</button>}
      </div>
      {(title||sub)&&<div style={{textAlign:"center",marginTop:10}}>
        {title&&<div style={{fontWeight:700,fontSize:21,lineHeight:1.15,color}}>{title}</div>}
        {sub&&<div style={{fontSize:13,color:dim,fontWeight:600,marginTop:3}}>{sub}</div>}
      </div>}
    </div>
  );
}

/* ═══ ÉCRAN CHALLENGE (Face / Reverse / Défi du jour) ═══════════ */
/* Zone tactile plein écran : pendant qu'un chrono tourne, toucher n'importe où l'arrête */
function TapStop({ onStop }){
  return <div onClick={e=>{ e.preventDefault(); e.stopPropagation(); onStop(); }}
    style={{position:"fixed",inset:0,zIndex:50,cursor:"pointer",background:"transparent",WebkitTapHighlightColor:"transparent",touchAction:"manipulation"}}/>;
}
function ChallengeScreen({ onBack, t, skin, daily, forceMode }){
  const wide = useWide();
  const S = SKINS[skin];
  const sprites = S.sprites();
  const [mode,setMode] = useState(forceMode||"normal");  // normal | reverse | blind | motifs
  const [memoLimit,setMemoLimit] = useState(5);
  const [ph,setPh] = useState("ready");             // ready | count | playing | done
  const [count,setCount] = useState(3);
  const [face,setFace] = useState(null);
  const [ms,setMs] = useState(0);
  const [limit,setLimit] = useState(60);
  const [failed,setFailed] = useState(false);
  const [isRecord,setIsRecord] = useState(false);
  const timer = useRef(null);
  const startRef = useRef(0);

  const statKey = daily ? "daily" : (mode==="normal"?"challenge":(mode==="reverse"?"reverse":(mode==="motifs"?"motifs":"blind")));
  const data = loadS();
  const skinData = data[skin] || {};
  const stats = skinData[statKey] || { best:null, games:0, sessions:[], streak:0 };
  const today = todayKey();
  const dailyDoneTime = daily ? (skinData.daily?.days?.[today] ?? null) : null;
  const dailyLocked = daily && dailyDoneTime!=null;   // 1 seul essai par jour

  useEffect(()=>()=>clearInterval(timer.current),[]);

  function begin(){
    if(dailyLocked) return;                            // défi déjà relevé aujourd'hui
    setCount(3); setPh("count");
    let c = 3;
    clearInterval(timer.current);
    timer.current = setInterval(()=>{
      c -= 1;
      if(c<=0){
        clearInterval(timer.current);
        const f = daily ? dailyFace(skin) : (mode==="motifs" ? motifFace() : S.gen());
        setFace(f); setFailed(false); setIsRecord(false); setMs(0);
        setPh("playing");
        startRef.current = Date.now();
        timer.current = setInterval(()=>{
          const el = Date.now()-startRef.current;
          if(mode==="reverse" && !daily && el >= limit*1000){
            clearInterval(timer.current); setMs(limit*1000); setFailed(true); setPh("done");
          } else setMs(el);
        }, 47);
      } else setCount(c);
    }, 900);
  }
  function stop(){
    if(ph!=="playing") return;
    clearInterval(timer.current);
    const el = Date.now()-startRef.current;
    setMs(el);
    const d = loadS(); const sd = d[skin]||{};
    if(daily){
      const dd = sd.daily || { days:{} , best:null, games:0, sessions:[] };
      if(dd.days[today]==null){                        // un seul temps enregistré par jour
        dd.days[today]=el;
        dd.games=(dd.games||0)+1;
        if(dd.best==null || el<dd.best) dd.best=el;
      }
      sd.daily = dd; d[skin]=sd; saveS(d);
    } else {
      const st = sd[statKey] || { best:null, games:0, sessions:[], streak:0 };
      const rec = st.best==null || el < st.best;
      if(rec){ st.best = el; setIsRecord(true); }
      st.games=(st.games||0)+1;
      st.streak=(st.streak||0)+1;
      st.sessions=[...(st.sessions||[]),{date:Date.now(),time:el}].slice(-50);
      sd[statKey]=st; d[skin]=sd; saveS(d);
    }
    setPh("done");
  }
  const color = daily ? PAL.purple : (mode==="normal"?PAL.gold:(mode==="reverse"?PAL.orange:PAL.blue));
  const hidden = mode==="blind" && !daily && ph==="playing" && ms >= memoLimit*1000;

  // Ordinateur : barre espace = démarrer (ready) / arrêter le chrono (playing)
  useSpaceKey(()=>{
    if(ph==="ready"){ begin(); }
    else if(ph==="playing"){
      if(mode==="blind" && !daily && !hidden) return;  // en Blind, on attend la phase à l'aveugle
      stop();
    }
    else if(ph==="done" && !daily){ setPh("ready"); }
  });

  const neon = skin==="sudoku";
  const wood = skin==="classic";
  const paper = skin==="monstro";
  const mono  = skin==="illusion";   /* noir et blanc, seules les cartes de mode sont colorées */
  const th = SKIN_UI[skin] || null;   /* habillage des pages de jeu */
  const OBJ_E=["🐌","🚶","🏃","⚡"];
  const objTimes=[60000,45000,30000,15000];

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {neon&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:SUDO_BG}}/>}
      {wood&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #fffdf8 0%, #fbeed8 55%, #f3ddb8 100%)"}}/>}
      {mono&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"linear-gradient(180deg,#1c1c1e 0%,#0d0d0f 60%,#000000 100%)"}}/>}
      {paper&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #ffffff 0%, #eef1f4 55%, #dfe3e8 100%)"}}/>}
      <Header onBack={onBack} t={t} tone={wood?"wood":(paper?"paper":(neon?"neon":undefined))} color={wood?"#4a3418":(paper?"#132a4d":color)}
        bg={wood?"#fbeed8":(paper?"#ffffff":undefined)} border={wood?"#c69c6d":(paper?"#2a4570":undefined)} shadow={wood?"#8a6539":(paper?"#2a4570":undefined)}
        title={daily?`🗓️ ${t.daily}`:(mode==="reverse"?`⏳ ${t.reverseTile}`:(mode==="blind"?`🙈 ${t.blind}`:(mode==="motifs"?`🔤 ${t.motifs}`:`🎯 ${t.faceTile}`)))}
        sub={daily?new Date().toLocaleDateString(t.dateLoc):undefined}/>

      {ph==="ready"&&!daily&&!forceMode&&(
        <div style={{display:"flex",gap:8,width:"100%",maxWidth:340,marginBottom:14}}>
          {[{id:"normal",label:t.face,color:PAL.gold},{id:"reverse",label:t.reverse,color:PAL.orange},{id:"blind",label:t.blindMode,color:PAL.blue}].map(m=>(
            <button key={m.id} onClick={()=>setMode(m.id)} style={{flex:1,padding:"14px 4px",border:"none",borderRadius:18,cursor:"pointer",
              background:mode===m.id?`linear-gradient(180deg,${shade(m.color,30)},${m.color} 45%)`:(wood?"#fbeed8":(paper?"#ffffff":PAL.card)),
              color:mode===m.id?"#1a1228":(wood?"#4a3418":(paper?"#132a4d":PAL.textDim)),fontWeight:700,fontSize:16,
              boxShadow:mode===m.id?`0 5px 0 ${shade(m.color,-40)}, inset 0 2px 4px rgba(255,255,255,.4)`:(wood?`0 4px 0 #8a6539, 0 0 0 2px #c69c6d`:(paper?`0 4px 0 #2a4570, 0 0 0 2px #2a4570`:`0 4px 0 ${PAL.bg2}, 0 0 0 2px ${PAL.gold}`)),
              transition:"all .1s"}}>{m.label}</button>
          ))}
        </div>
      )}

      {ph==="ready"&&mode==="reverse"&&!daily&&(
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap",justifyContent:"center"}}>
          {[60,45,30,15,5].map(l=>(
            <button key={l} onClick={()=>setLimit(l)} style={{padding:"8px 14px",border:"none",borderRadius:12,cursor:"pointer",
              background:limit===l?PAL.orange:(wood?"#fbeed8":(paper?"#ffffff":PAL.card)),color:limit===l?"#1a1228":(wood?"#4a3418":(paper?"#132a4d":PAL.textDim)),fontWeight:700,fontSize:14,
              boxShadow:limit===l?`0 3px 0 ${shade(PAL.orange,-40)}`:(wood?`0 3px 0 #8a6539`:(paper?`0 3px 0 #2a4570`:`0 3px 0 ${PAL.bg2}`))}}>{l}s</button>
          ))}
        </div>
      )}
      {ph==="ready"&&mode==="blind"&&!daily&&(
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap",justifyContent:"center"}}>
          {[8,5,3,2].map(l=>(
            <button key={l} onClick={()=>setMemoLimit(l)} style={{padding:"8px 14px",border:"none",borderRadius:12,cursor:"pointer",
              background:memoLimit===l?PAL.blue:(wood?"#fbeed8":(paper?"#ffffff":PAL.card)),color:memoLimit===l?"#1a1228":(wood?"#4a3418":(paper?"#132a4d":PAL.textDim)),fontWeight:700,fontSize:14,
              boxShadow:memoLimit===l?`0 3px 0 ${shade(PAL.blue,-40)}`:(wood?`0 3px 0 #8a6539`:(paper?`0 3px 0 #2a4570`:`0 3px 0 ${PAL.bg2}`))}}>{l}s</button>
          ))}
        </div>
      )}

      {/* Chrono */}
      {th ? (
        <div style={{marginBottom:ph==="ready"?18:14}}>
          <ClTimer th={th}
            valeur={mode==="reverse"&&!daily&&ph==="playing" ? fmt(Math.max(0,limit*1000-ms)) : fmt(ms)}
            sousTitre={ph==="ready"&&!dailyLocked ? t.prepCube : null}/>
        </div>
      ) : (
        <div style={{fontWeight:700,fontSize:52,color,lineHeight:1,margin:"6px 0 14px",fontVariantNumeric:"tabular-nums",textShadow:`0 0 22px ${color}44`}}>
          {mode==="reverse"&&!daily&&ph==="playing" ? fmt(Math.max(0,limit*1000-ms)) : fmt(ms)}
        </div>
      )}

      {ph==="count"&&(
        <div style={{fontWeight:700,fontSize:110,color,animation:"pop .3s ease-out",textShadow:`0 0 40px ${color}66`,margin:"30px 0"}}>{count}</div>
      )}

      {ph==="ready"&&(
        <>
          {daily&&(
            <div style={{borderRadius:16,padding:"14px 18px",marginBottom:16,maxWidth:320,textAlign:"center",
              background:th?`linear-gradient(180deg,${th.carte},${th.carte2})`:PAL.card,
              boxShadow:th?th.carteOmbre:`0 0 0 2px ${dailyLocked?PAL.purple:PAL.gold}`}}>
              {dailyLocked ? (
                <>
                  <div style={{fontSize:16,color:th?th.ink:"#ffffff",fontWeight:700,lineHeight:1.4}}>{t.dailyLocked}</div>
                  <div style={{marginTop:8,fontWeight:700,fontSize:28,color:PAL.gold,fontVariantNumeric:"tabular-nums"}}>{fmt(dailyDoneTime)}</div>
                  <div style={{marginTop:8,fontSize:14,color:th?th.ink2:"#ffffffcc",fontWeight:600,lineHeight:1.5}}>{t.dailyOnce}</div>
                  <DailyCountdown t={t} color={PAL.purple}/>
                  {th&&dailyDoneTime!=null&&(
                    <ShareDaily t={t} th={th} skin={skin} face={dailyFace(skin)} sprites={sprites} ms={dailyDoneTime}/>
                  )}
                </>
              ) : (
                <div style={{fontSize:15,color:th?th.ink:"#ffffff",fontWeight:600,lineHeight:1.5}}>{t.dailyTodo}</div>
              )}
            </div>
          )}

          {(()=>{
            const hintBlock = !dailyLocked&&!(th&&!daily&&mode==="normal")&&(
              <div style={{marginBottom:14,width:"100%",display:"flex",justifyContent:"center"}}>
                <Hint th={th} color={color} icon={daily?"🗓️":"🎲"}>{daily?t.ctxDailyReady:(mode==="reverse"?t.ctxReverse:(mode==="blind"?t.ctxBlindReady:(mode==="motifs"?t.ctxMotifs:t.ctxReady)))}</Hint>
              </div>
            );
            const btnBlock = (
              <>
                <div style={{width:"100%",maxWidth:300}}>
                  {dailyLocked
                    ? <GhostBtn onClick={onBack} color={wood?"#4a3418":(paper?"#132a4d":PAL.purple)} bg={wood?"#fbeed8":(paper?"#ffffff":undefined)} border={wood?"#c69c6d":(paper?"#2a4570":undefined)} shadow={wood?"#8a6539":(paper?"#2a4570":undefined)}>{t.menu}</GhostBtn>
                    : (th
                        ? <ClBigBtn th={th} onClick={begin} icon="🚀">{t.go.replace(/^[^A-Za-zÀ-ÿ]+/,"")}</ClBigBtn>
                        : <CandyBtn onClick={begin} color={neon?SKINS.sudoku.color:(paper?"#ffffff":color)} ring={neon?SKINS.sudoku.color:(paper?"#132a4d":undefined)}>{t.go}</CandyBtn>)}
                </div>
                {isDesktop&&!dailyLocked&&(
                  <div style={{marginTop:8,fontSize:12,fontWeight:600,color:wood?"#8a6539":(paper?"#2a4570":PAL.textFaint)}}>{t.spaceStart}</div>
                )}
              </>
            );
            const statsBlock = !daily&&(
              <>
                {th&&<ClStats th={th} t={t} stats={stats}/>}
                {!th&&<div style={{display:"flex",gap:10,marginTop:18}}>
                  <StatChip label={t.record} value={fmt(stats.best)} color={color} bg={neon?"#161236":(wood?"#fbeed8":(paper?"#eef2f7":undefined))} ring={neon?SKINS.sudoku.color:(wood?"#c69c6d":(paper?"#2a4570":undefined))} labelColor={wood?"#4a3418":(paper?"#2a4570":undefined)}/>
                  <StatChip label={t.games} value={stats.games||0} color={PAL.green} bg={neon?"#161236":(wood?"#fbeed8":(paper?"#eef2f7":undefined))} ring={neon?SKINS.sudoku.color:(wood?"#c69c6d":(paper?"#2a4570":undefined))} labelColor={wood?"#4a3418":(paper?"#2a4570":undefined)}/>
                  <StatChip label={t.streak} value={`${stats.streak||0}🔥`} color={PAL.orange} bg={neon?"#161236":(wood?"#fbeed8":(paper?"#eef2f7":undefined))} ring={neon?SKINS.sudoku.color:(wood?"#c69c6d":(paper?"#2a4570":undefined))} labelColor={wood?"#4a3418":(paper?"#2a4570":undefined)}/>
                </div>}
                {th&&mode==="normal"&&<ClObjectifs th={th} t={t} stats={stats}/>}
                {!th&&mode==="normal"&&(
                  <div style={{width:"100%",maxWidth:340,marginTop:18}}>
                    <div style={{fontWeight:700,fontSize:14,color:wood?"#4a3418":(paper?"#132a4d":PAL.textDim),marginBottom:8}}>{t.objectives}</div>
                    <div style={{display:"flex",gap:8}}>
                      {t.obj.map((o,i)=>{
                        const ok = stats.best!=null && stats.best<=objTimes[i];
                        const tileBg = neon?"#161236":(wood?"#fbeed8":(paper?"#eef2f7":PAL.card));
                        const tileRing = neon?SKINS.sudoku.color:(wood?"#c69c6d":(paper?"#2a4570":PAL.gold));
                        const tileLabel = wood?"#4a3418":(paper?"#132a4d":PAL.textDim);
                        return <div key={i} style={{flex:1,background:tileBg,borderRadius:12,padding:"10px 4px",textAlign:"center",opacity:ok?1:.45,boxShadow:ok?`0 0 0 2px ${tileRing}`:"none"}}>
                          <div style={{fontSize:20,color:neon?SKINS.sudoku.color:tileLabel}}>{OBJ_E[i]}</div>
                          <div style={{fontSize:12,color:tileLabel,fontWeight:600,marginTop:2}}>{o}</div>
                        </div>;
                      })}
                    </div>
                  </div>
                )}
                {th ? <ClChartPanel th={th} t={t} stats={stats}/> : <ProgressPanel t={t} stats={stats} color={color}/>}
              </>
            );
            if(wide && !daily) return (
              <div style={{display:"flex",gap:36,width:"100%",maxWidth:820,alignItems:"flex-start",justifyContent:"center",flexWrap:"wrap"}}>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:"0 1 320px"}}>
                  {hintBlock}{btnBlock}
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:"1 1 360px",maxWidth:420}}>
                  {statsBlock}
                </div>
              </div>
            );
            return <>{hintBlock}{btnBlock}{statsBlock}</>;
          })()}
        </>
      )}

      {ph==="playing"&&face&&(
        <>
          {(mode!=="blind"||daily||hidden)&&<TapStop onStop={stop}/>}
          <div style={{marginBottom:12,width:"100%",display:"flex",justifyContent:"center"}}>
            <Hint th={th} color={color} icon={hidden?"🙈":"⚡"}>
              {mode==="reverse"&&!daily?t.ctxReverse:(mode==="blind"?(hidden?t.ctxBlindHidden:t.ctxBlindMemo):t.ctxPlaying)}
            </Hint>
          </div>
          {hidden ? (
            <div onClick={stop} style={{width:Math.min(300,window.innerWidth-60),height:Math.min(300,window.innerWidth-60),
              borderRadius:22,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
              background:neon?`linear-gradient(160deg,${shade(SKINS.sudoku.color,-70)},#100c2c)`:(wood?`linear-gradient(160deg,#fffdf8,#fbeed8)`:`linear-gradient(160deg,${shade(PAL.blue,-70)},${PAL.dark})`),
              boxShadow:neon?`0 0 30px ${SKINS.sudoku.color}, 0 10px 30px rgba(0,0,0,.6), 0 0 0 2px ${SKINS.sudoku.color}`:(wood?`0 0 22px #c69c6d66, 0 8px 22px rgba(120,90,50,.25), 0 0 0 2px #c69c6d`:`0 0 28px ${PAL.blue}55, 0 10px 30px rgba(0,0,0,.45), 0 0 0 2px ${PAL.gold}`),
              animation:"pop .35s ease-out"}}>
              <span style={{fontSize:64,filter:"drop-shadow(0 4px 10px rgba(0,0,0,.5))"}}>🙈</span>
            </div>
          ) : (
            <CubeFace cells={face} size={Math.min(300,window.innerWidth-60)} glow={neon?SKINS.sudoku.color:(wood?"#c69c6d":color)} sprites={sprites} onClick={mode==="blind"?undefined:stop} dark={neon} light={wood}/>
          )}
          {(mode!=="blind"||daily||hidden)&&<div style={{marginTop:14,fontSize:16,color:th?(th.pageInk||th.ink):"#ffffff",fontWeight:700}}>
            {t.tapGrid}{isDesktop&&<span style={{opacity:.8,fontSize:13,fontWeight:600}}> {t.spaceStop}</span>}
          </div>}
        </>
      )}

      {ph==="done"&&(
        <div style={{textAlign:"center",display:"flex",flexDirection:wide&&!daily?"row":"column",
          alignItems:wide&&!daily?"flex-start":"center",justifyContent:"center",gap:wide&&!daily?36:0,
          width:"100%",maxWidth:wide&&!daily?820:undefined,flexWrap:"wrap"}}>
          {isRecord&&<Confetti/>}
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:wide&&!daily?"0 1 320px":undefined}}>
            <div style={{borderRadius:22,padding:"14px 22px",marginBottom:14,animation:"pop .35s ease-out",
              background:th?`linear-gradient(180deg,${th.plaque1},${th.plaque2})`:PAL.card,
              boxShadow:th?th.plaqueRing:`0 0 0 2px ${PAL.gold}`}}>
              <div style={{fontSize:12.5,letterSpacing:2,color:th?th.ink2:PAL.textFaint,fontWeight:700}}>{isRecord?"🏆":"⏱️"}</div>
              <div style={{fontWeight:800,fontSize:44,lineHeight:1.05,fontVariantNumeric:"tabular-nums",
                color:th?th.ink:(isRecord?PAL.gold:color)}}>{fmt(ms)}</div>
            </div>
            {face&&<CubeFace cells={face} size={Math.min(220,window.innerWidth-110)} sprites={sprites} dark={neon} light={wood} glow={neon?SKINS.sudoku.color:(wood?"#c69c6d":null)}/>}
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:wide&&!daily?"1 1 300px":undefined,maxWidth:wide&&!daily?360:undefined}}>
            {mode==="reverse"&&!daily&&<div style={{fontWeight:700,fontSize:18,color:failed?PAL.red:PAL.green,marginTop:12}}>{failed?t.timeUp:t.success}</div>}
            {isRecord&&<div style={{fontWeight:700,fontSize:17,color:PAL.gold,marginTop:8,animation:"wiggle .6s ease-in-out 3"}}>{t.newRecord}</div>}
            {daily&&(
              <>
                {th&&<ShareDaily t={t} th={th} skin={skin} face={face} sprites={sprites} ms={ms}/>}
                <div style={{marginTop:12,textAlign:"center",maxWidth:300}}>
                  <div style={{fontSize:14,color:th?th.ink2:"#ffffffcc",fontWeight:600,lineHeight:1.5}}>{t.dailyOnce}</div>
                  <DailyCountdown t={t} color={PAL.purple}/>
                </div>
              </>
            )}
            <div style={{marginTop:16,width:"100%",maxWidth:300}}>
              {!daily
                ? (th ? <ClBigBtn th={th} onClick={()=>{setPh("ready");}} icon="🔁">{t.replay.replace(/^[^A-Za-zÀ-ÿ]+/,"")}</ClBigBtn>
                        : <CandyBtn onClick={()=>{setPh("ready");}} color={neon?SKINS.sudoku.color:(paper?"#ffffff":color)} ring={neon?SKINS.sudoku.color:(paper?"#132a4d":undefined)}>{t.replay}</CandyBtn>)
                : (th ? <ClBigBtn th={th} onClick={onBack} icon="🏠">{t.menu.replace("← ","")}</ClBigBtn>
                        : <CandyBtn onClick={onBack} color={neon?SKINS.sudoku.color:(paper?"#ffffff":color)} ring={neon?SKINS.sudoku.color:(paper?"#132a4d":undefined)}>{t.menu.replace("← ","")}</CandyBtn>)}
            </div>
            {(isRecord||daily)&&skin==="classic"&&<ShopNudge t={t}/>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══ ÉCRAN CHRONO CUBE (résolution complète) ═══════════════════ */
/* ─── Le cube du challenge en 3D qui tourne (chronos de résolution complète) ───
   Faces du vrai cube : cases images (Monstro, Sudocube, Illusion, Savants, Civilisations),
   grandes images (Chess, Sudocube Mono) ou couleurs unies (Classique). */
/* Les cubes de la collection RUR'U' que l'on peut chronométrer */
const CHRONO_CUBES = [
  { id:"monstro", fr:"Monstro", en:"Monstro", it:"Monstro", es:"Monstro", color:"#2fd46b" }, { id:"classic", fr:"Classique", en:"Classic", de:"Klassik", it:"Classico", es:"Clásico", color:"#2f7bff" },
  { id:"sudoku", fr:"Sudocube", en:"Sudocube", it:"Sudocube", es:"Sudocube", color:"#ff2b2b" }, { id:"illusion", fr:"Illusion", en:"Illusion", it:"Illusion", es:"Illusion", color:"#ffd60a" },
  { id:"chesscube", fr:"Chess", en:"Chess", it:"Chess", es:"Chess", color:"#22c7e8" }, { id:"sudomono", fr:"Sudo Mono", en:"Sudo Mono", it:"Sudo Mono", es:"Sudo Mono", color:"#ff4fb0" },
  { id:"sudocolor", fr:"Sudocouleur", en:"Sudocolour", de:"Sudofarbe", it:"Sudocolore", es:"Sudocolor", color:"#9b4dde" },
  { id:"savants", fr:"Scientifiques", en:"Scientists", de:"Wissenschaftler", it:"Scienziati", es:"Científicos", color:"#a066ff" }, { id:"civi", fr:"Civilisations", en:"Civilisations", de:"Zivilisationen", it:"Civiltà", es:"Civilizaciones", color:"#ff8a1a" },
];
function ChronoCubePicker({ t, value, onChange }){
  const lk = LANG_OF(t);
  return (
    <div style={{width:"100%",maxWidth:340,marginBottom:6}}>
      <div style={{fontSize:12.5,fontWeight:800,letterSpacing:1.5,color:PAL.textDim,textAlign:"center",marginBottom:8}}>{t.chronoPickCube}</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
        {CHRONO_CUBES.map(c=>{ const on=value===c.id; return (
          <button key={c.id} onClick={()=>onChange(c.id)} style={{border:"none",cursor:"pointer",borderRadius:12,padding:"7px 2px",fontFamily:"inherit",
            fontWeight:800,fontSize:12.5,lineHeight:1.15,color:on?"#1a1228":PAL.text,background:on?c.color:PAL.card,
            boxShadow:on?`0 3px 0 ${shade(c.color,-55)}`:`0 3px 0 ${PAL.bg2}, 0 0 0 2px ${c.color}88`}}>{c[lk]||c.en}</button>); })}
      </div>
    </div>
  );
}
function SkinSpinCube({ skin, size=150, glow, onClick }){
  const s=size, half=s/2;
  const tiles = (typeof tiles3d==="function") ? tiles3d(skin) : null;
  const big = skin==="chesscube" ? CHESS3D_IMG : skin==="sudomono" ? SUDOMONO_IMG : skin==="sudocolor" ? SUDOCOLOR_IMG : null;
  const face = k=>{
    if(tiles) return tiles[k].map((src,i)=>(
      <img key={i} src={src} alt="" draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:Math.max(2,s*.035),display:"block"}}/>));
    if(big) return null;
    return Array.from({length:9},(_,i)=>(
      <div key={i} style={{background:CLASSIC3D_COLORS[k],borderRadius:Math.max(2,s*.04),
        boxShadow:"inset 0 -2px 3px rgba(0,0,0,.25), inset 0 2px 2px rgba(255,255,255,.3)"}}/>));
  };
  const st = (k,transform)=>({position:"absolute",width:s,height:s,transform,boxSizing:"border-box",backfaceVisibility:"hidden",
    background:"#0c0c0c",borderRadius:s*.06,overflow:"hidden",
    ...(big ? {backgroundImage:`url(${big[k]})`,backgroundSize:"cover",backgroundPosition:"center",border:`${Math.max(3,s*.03)}px solid #0c0c0c`}
            : {display:"grid",gridTemplateColumns:"repeat(3,1fr)",gridTemplateRows:"repeat(3,1fr)",gap:Math.max(2,s*.025),padding:Math.max(3,s*.035)})});
  return (
    <div onClick={onClick} style={{width:s*1.55,height:s*1.6,perspective:s*5,display:"flex",alignItems:"center",justifyContent:"center",
      cursor:onClick?"pointer":"default",animation:"floaty 3s ease-in-out infinite",
      filter:`drop-shadow(0 0 26px ${glow||"#ffffff"}66) drop-shadow(0 10px 16px rgba(0,0,0,.5))`}}>
      <style>{`@keyframes skinspin{from{transform:rotateX(-24deg) rotateY(0deg);}to{transform:rotateX(-24deg) rotateY(360deg);}}`}</style>
      <div style={{width:s,height:s,position:"relative",flexShrink:0,transformStyle:"preserve-3d",animation:"skinspin 9s linear infinite"}}>
        <div style={st("U",`rotateX(90deg) translateZ(${half}px)`)}>{face("U")}</div>
        <div style={st("D",`rotateX(-90deg) translateZ(${half}px)`)}>{face("D")}</div>
        <div style={st("F",`translateZ(${half}px)`)}>{face("F")}</div>
        <div style={st("B",`rotateY(180deg) translateZ(${half}px)`)}>{face("B")}</div>
        <div style={st("R",`rotateY(90deg) translateZ(${half}px)`)}>{face("R")}</div>
        <div style={st("L",`rotateY(-90deg) translateZ(${half}px)`)}>{face("L")}</div>
      </div>
    </div>
  );
}

function ChronoScreen({ onBack, t, skin:skin0, pick }){
  const wide = useWide();
  const [ph,setPh] = useState("ready");   // ready | count | playing | done
  const [ms,setMs] = useState(0);
  const [count,setCount] = useState(3);
  const [isRecord,setIsRecord] = useState(false);
  const timer = useRef(null);
  const startRef = useRef(0);

  /* depuis l'accueil (pick) : on choisit le cube de sa collection, mémorisé */
  const [skin,setSkinC] = useState(()=>{ if(!pick) return skin0; try{ const v=localStorage.getItem("rurucube_chrono_cube"); return CHRONO_CUBES.some(c=>c.id===v)?v:"classic"; }catch(e){ return "classic"; } });
  const chooseCube = id=>{ setSkinC(id); try{ localStorage.setItem("rurucube_chrono_cube",id); }catch(e){} };
  const data = loadS(); const sd = data[skin]||{};
  const stats = sd.chrono || { best:null, games:0, sessions:[] };

  useEffect(()=>()=>clearInterval(timer.current),[]);

  function begin(){
    setIsRecord(false); setMs(0); setCount(3); setPh("count");
    let c = 3;
    timer.current = setInterval(()=>{
      c -= 1;
      if(c<=0){
        clearInterval(timer.current);
        setPh("playing");
        startRef.current = Date.now();
        timer.current = setInterval(()=>setMs(Date.now()-startRef.current), 47);
      } else setCount(c);
    }, 900);
  }
  function stop(){
    if(ph!=="playing") return;
    clearInterval(timer.current);
    const el = Date.now()-startRef.current; setMs(el);
    const d = loadS(); const s2 = d[skin]||{};
    const st = s2.chrono || { best:null, games:0, sessions:[] };
    const rec = st.best==null || el<st.best;
    if(rec){ st.best=el; setIsRecord(true); }
    st.games=(st.games||0)+1;
    st.sessions=[...(st.sessions||[]),{date:Date.now(),time:el}].slice(-50);
    s2.chrono=st; d[skin]=s2; saveS(d);
    setPh("done");
  }

  // Ordinateur : barre espace = démarrer / arrêter le chrono
  useSpaceKey(()=>{
    if(ph==="ready") begin();
    else if(ph==="playing") stop();
    else if(ph==="done") setPh("ready");
  });

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={PAL.blue} title={`🧩 ${t.chrono}`} sub={t.chronoSub}/>
      <div style={{fontWeight:700,fontSize:58,color:PAL.blue,lineHeight:1,margin:"8px 0 16px",fontVariantNumeric:"tabular-nums",textShadow:`0 0 22px ${PAL.blue}44`}}>{fmt(ms)}</div>

      {ph==="ready"&&(
        wide ? (
          <div style={{display:"flex",gap:36,width:"100%",maxWidth:760,alignItems:"flex-start",justifyContent:"center",flexWrap:"wrap"}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:"0 1 300px"}}>
              <div style={{marginBottom:16,width:"100%",display:"flex",flexDirection:"column",alignItems:"center"}}>
                {pick&&<ChronoCubePicker t={t} value={skin} onChange={chooseCube}/>}
              <div style={{display:"flex",justifyContent:"center",margin:"4px 0 10px"}}><SkinSpinCube key={skin} skin={skin} size={110} glow={PAL.blue}/></div>
              <Hint color={PAL.blue} icon="🧩">{t.ctxChronoReady}</Hint>
              </div>
              <div style={{width:"100%",maxWidth:300}}><CandyBtn onClick={begin} color={PAL.blue}>{t.go}</CandyBtn></div>
              {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.spaceStart}</div>}
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:"1 1 340px",maxWidth:400}}>
              <div style={{display:"flex",gap:10}}>
                <StatChip label={t.record} value={fmt(stats.best)} color={PAL.blue}/>
                <StatChip label={t.games} value={stats.games||0} color={PAL.green}/>
              </div>
              <ProgressPanel t={t} stats={stats} color={PAL.blue}/>
            </div>
          </div>
        ) : (
        <>
          <div style={{marginBottom:16,width:"100%",display:"flex",flexDirection:"column",alignItems:"center"}}>
            {pick&&<ChronoCubePicker t={t} value={skin} onChange={chooseCube}/>}
              <div style={{display:"flex",justifyContent:"center",margin:"4px 0 10px"}}><SkinSpinCube key={skin} skin={skin} size={110} glow={PAL.blue}/></div>
              <Hint color={PAL.blue} icon="🧩">{t.ctxChronoReady}</Hint>
          </div>
          <div style={{width:"100%",maxWidth:300}}><CandyBtn onClick={begin} color={PAL.blue}>{t.go}</CandyBtn></div>
          {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.spaceStart}</div>}
          <div style={{display:"flex",gap:10,marginTop:18}}>
            <StatChip label={t.record} value={fmt(stats.best)} color={PAL.blue}/>
            <StatChip label={t.games} value={stats.games||0} color={PAL.green}/>
          </div>
          <ProgressPanel t={t} stats={stats} color={PAL.blue}/>
        </>
        )
      )}
      {ph==="count"&&(
        <div style={{fontWeight:700,fontSize:110,color:PAL.gold,animation:"pop .3s ease-out",textShadow:`0 0 40px ${PAL.gold}66`}}>{count}</div>
      )}
      {ph==="playing"&&(
        <>
          <TapStop onStop={stop}/>
          <SkinSpinCube skin={skin} size={Math.min(170,window.innerWidth*.42)} glow={PAL.blue} onClick={stop}/>
          <div style={{marginTop:8,fontSize:18,color:"#ffffff",fontWeight:700}}>{t.cubePlay}</div>
          <div style={{fontSize:15,color:"#ffffff",fontWeight:600,marginTop:6,opacity:.9}}>
            {t.tapCube}{isDesktop&&<span style={{opacity:.8,fontSize:13}}> {t.spaceStop}</span>}
          </div>
        </>
      )}
      {ph==="done"&&(
        <div style={{textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center"}}>
          {isRecord&&<Confetti/>}
          <div style={{fontSize:64}}>🎉</div>
          <div style={{fontWeight:700,fontSize:18,color:PAL.green,marginTop:6}}>{t.cubeDone}</div>
          {isRecord&&<div style={{fontWeight:700,fontSize:17,color:PAL.gold,marginTop:8,animation:"wiggle .6s ease-in-out 3"}}>{t.newRecord}</div>}
          <div style={{marginTop:16,width:"100%",maxWidth:300}}>
            <CandyBtn onClick={()=>setPh("ready")} color={PAL.blue}>{t.replay}</CandyBtn>
          </div>
          {isRecord&&skin==="classic"&&<ShopNudge t={t}/>}
        </div>
      )}
    </div>
  );
}

/* ═══ 60S SPLIT RACE — résolution réelle en étapes chronométrées ═══
   Le joueur mélange son VRAI cube à la main (le scramble n'est
   qu'affiché, jamais simulé), puis résout étape par étape en tapant
   TERMINER à chaque phase. Le budget de 60s ne décompte QUE pendant
   les phases de résolution active ; il est intégralement suspendu
   pendant les écrans de pause/analyse entre deux étapes.
   ═══════════════════════════════════════════════════════════════ */
const SPLIT_BUDGET = 60000;
const SPLIT_STAGE_KEYS = ["cross","firstLayer","f2l","oll","pll"];
const SPLIT_STAGE_ICONS = ["➕","🔲","🧩","🟡","🏁"];
const SPLIT_STAGE_COLORS = ["#2f5bd6","#2f5bd6","#2f5bd6","#2f5bd6","#2f5bd6"]; // gold, bleu, vert, rose, violet — une couleur par étape
/* objectif de temps par étape (total 60 s) et étape du tutoriel correspondante */
const SPLIT_TARGET = [10000,12000,14000,10000,14000];
const SPLIT_TUTO = [1,2,3,4,7];
/* l'étape la plus « lente » = la plus loin de son objectif (moyenne des 5 derniers temps) */
function splitWeakest(stages){
  let w=null, wr=0;
  SPLIT_STAGE_KEYS.forEach((k,i)=>{ const tm=(stages[k]||{}).times||[]; if(!tm.length) return;
    const last=tm.slice(-5), avg=last.reduce((a,b)=>a+b,0)/last.length, r=avg/SPLIT_TARGET[i]; if(w==null||r>wr){ w=i; wr=r; } });
  return w;
}
/* mini-courbe des derniers temps */
function MiniCurve({ times, color, w=86, h=26 }){
  const v=(times||[]).slice(-5); if(v.length<2) return <span style={{fontSize:12,color:PAL.textFaint,fontWeight:700}}>—</span>;
  const mx=Math.max(...v), mn=Math.min(...v), sp=mx-mn||1;
  const pts=v.map((x,i)=>[i/(v.length-1)*(w-6)+3, 3+(x-mn)/sp*(h-6)]);
  return <svg width={w} height={h} style={{display:"block"}}><polyline points={pts.map(p=>p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="3.2" fill={color}/></svg>;
}
/* objectif du jour pour l'entraînement */
const drillToday = ()=>{ try{ const d=JSON.parse(localStorage.getItem("rurucube_drill_day")||"{}"); return d.date===todayKey()?(d.n||0):0; }catch(e){ return 0; } };
const drillTodayAdd = ()=>{ try{ const n=drillToday()+1; localStorage.setItem("rurucube_drill_day",JSON.stringify({date:todayKey(),n})); }catch(e){} };
const DRILL_DAILY = 5;

/* Petit cube 3D CSS (3 faces visibles) — décoratif, teinté selon l'étape en cours */
const CUBE3D_UNSOLVED = "#1a1a1a";
/* Couleurs réelles des 6 faces (mêmes teintes que le reste de l'app) */
const CUBE3D_FACE_HEX = { top:"#f5f5f5", bottom:"#ffd500", front:"#e62b2b", back:"#ff8c1a", right:"#2b8cff", left:"#2bbf3f" };
const CUBE3D_FLIP_ROWS = [6,7,8,3,4,5,0,1,2];   // retourne une grille 3×3 (rangée du bas ↔ rangée du haut)

/* Motif de progression : les CENTRES sont toujours dans leur vraie couleur
   (sur un vrai cube ils ne bougent jamais) ; arêtes et coins restent gris
   tant qu'ils ne sont pas correctement placés — ce qui montre bien les
   arêtes se positionner par rapport aux centres au fil des étapes.
   0 Cross → croix blanche dessus + arêtes latérales alignées sur leur centre
   1 First Layer → couronne du dessus + rangée du haut de chaque côté
   2 F2L → deux couronnes (rangée du haut + du milieu)
   3 Croix jaune → on RETOURNE le cube (jaune dessus, 2 couronnes dessous) :
     croix jaune sur la face du dessus, les côtés pas encore permutés
   4 Face jaune complète → face du dessus 100% jaune + côtés permutés (fini) */
function stageTopCells(hexTop, stageIdx){
  const c = [CUBE3D_UNSOLVED,CUBE3D_UNSOLVED,CUBE3D_UNSOLVED,CUBE3D_UNSOLVED,hexTop,CUBE3D_UNSOLVED,CUBE3D_UNSOLVED,CUBE3D_UNSOLVED,CUBE3D_UNSOLVED];
  if(stageIdx>=0){ c[1]=hexTop; c[3]=hexTop; c[5]=hexTop; c[7]=hexTop; } // croix
  if(stageIdx>=1){ c[0]=hexTop; c[2]=hexTop; c[6]=hexTop; c[8]=hexTop; } // coins
  return c;
}
function stageSideCells(hex, stageIdx){
  const c = Array(9).fill(CUBE3D_UNSOLVED); c[4]=hex;               // le centre est toujours visible
  if(stageIdx==null||stageIdx<0) return c;                          // cube pas encore commencé
  if(stageIdx>=0) c[1]=hex;                                         // arête de la croix, alignée sur le centre
  if(stageIdx>=1){ c[0]=hex; c[2]=hex; }                             // 1ère couronne : toute la rangée du haut
  if(stageIdx>=2){ c[3]=hex; c[5]=hex; }                             // F2L : + rangée du milieu
  if(stageIdx===3) c[7]=hex;                                        // croix jaune : son arête, alignée sur le centre (coins pas encore faits)
  if(stageIdx>=4){ c[6]=hex; c[7]=hex; c[8]=hex; }                   // face jaune complète : dernière rangée permutée
  return c;
}

function Cube3D({ size=110, color, spin=true, stageIdx=null, finished=false }){
  const s = size, half = s/2;
  const F = CUBE3D_FACE_HEX;
  const flip = !finished && stageIdx!=null && stageIdx>=3;          // croix jaune / face jaune complète : cube retourné
  const faceCells = (key)=>{
    if(finished) return Array(9).fill(F[key]);
    if(flip){
      if(key==="top")    return stageTopCells(F.bottom, stageIdx-3);         // -3 : étape 3 = croix seule, étape 4 = face complète
      if(key==="bottom") return stageTopCells(F.top, 1);                     // le blanc (déjà fini) passe en dessous
      return CUBE3D_FLIP_ROWS.map(i=>stageSideCells(F[key], stageIdx)[i]);   // rangées inversées par le retournement
    }
    if(key==="top") return stageTopCells(F.top, stageIdx);
    if(key==="bottom") return Array(9).fill(CUBE3D_UNSOLVED).map((v,i)=>i===4?F.bottom:v); // dernière couche : centre seul
    return stageSideCells(F[key], stageIdx);   // front / back / right / left : les 4 côtés progressent ensemble
  };
  const faceStyle = (transform)=>({position:"absolute",width:s,height:s,transform,
    display:"grid",gridTemplateColumns:"repeat(3,1fr)",gridTemplateRows:"repeat(3,1fr)",
    gap:Math.max(2,s*.035),padding:Math.max(3,s*.06),background:"#000",boxSizing:"border-box",backfaceVisibility:"hidden"});
  const cells = (arr)=>arr.map((hex,i)=>(
    <div key={i} style={{background:hex,borderRadius:Math.max(2,s*.05),boxShadow:"inset 0 -2px 3px rgba(0,0,0,.25), inset 0 2px 2px rgba(255,255,255,.3)"}}/>
  ));
  return (
    <div style={{width:s*1.3,height:s*1.35,perspective:s*5,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"center",
      filter:color?`drop-shadow(0 0 16px ${color}bb) drop-shadow(0 8px 14px rgba(0,0,0,.5))`:"drop-shadow(0 8px 14px rgba(0,0,0,.5))"}}>
      <style>{`@keyframes cube3dspin{from{transform:rotateX(-26deg) rotateY(0deg);}to{transform:rotateX(-26deg) rotateY(360deg);}}`}</style>
      <div style={{width:s,height:s,position:"relative",flexShrink:0,
        transformStyle:"preserve-3d",
        transform:"rotateX(-26deg) rotateY(42deg)",
        animation:spin?"cube3dspin 10s linear infinite":"none"}}>
        <div style={faceStyle(`rotateX(90deg) translateZ(${half}px)`)}>{cells(faceCells("top"))}</div>
        <div style={faceStyle(`rotateX(-90deg) translateZ(${half}px)`)}>{cells(faceCells("bottom"))}</div>
        <div style={faceStyle(`translateZ(${half}px)`)}>{cells(faceCells("front"))}</div>
        <div style={faceStyle(`rotateY(180deg) translateZ(${half}px)`)}>{cells(faceCells("back"))}</div>
        <div style={faceStyle(`rotateY(90deg) translateZ(${half}px)`)}>{cells(faceCells("right"))}</div>
        <div style={faceStyle(`rotateY(-90deg) translateZ(${half}px)`)}>{cells(faceCells("left"))}</div>
      </div>
    </div>
  );
}

/* Scramble WCA-like : jamais deux mouvements de suite sur le même axe */
function genScramble(len=20){
  const faces=["U","D","L","R","F","B"];
  const axisOf=f=>({U:0,D:0,L:1,R:1,F:2,B:2}[f]);
  const seq=[]; let lastAxis=-1;
  while(seq.length<len){
    const f = faces[Math.floor(Math.random()*6)];
    if(axisOf(f)===lastAxis) continue;
    const mod=["","'","2"][Math.floor(Math.random()*3)];
    seq.push(f+mod); lastAxis=axisOf(f);
  }
  return seq.join(" ");
}

/* Formatage à 2 décimales fixes (le fmt() global bascule en m:ss au-delà
   de 60s, ce qui ne convient pas ici : un budget de 60.00s doit rester
   affiché tel quel). */
function fmt2(ms){ if(ms==null) return "—"; return (Math.max(0,ms)/1000).toFixed(2)+"s"; }

function emptySplitRaceStats(){
  const stages={};
  SPLIT_STAGE_KEYS.forEach(k=>{ stages[k]={best:null,times:[]}; });
  return { bestTotal:null, totalRuns:0, completedRuns:0, stages, runs:[] };
}
function loadSplitRaceStats(){
  const d = loadS();
  const st = d.splitRace || emptySplitRaceStats();
  SPLIT_STAGE_KEYS.forEach(k=>{ if(!st.stages[k]) st.stages[k]={best:null,times:[]}; });
  return st;
}
function saveSplitRaceRun(run){
  const d = loadS();
  const st = d.splitRace || emptySplitRaceStats();
  st.totalRuns = (st.totalRuns||0)+1;
  if(run.completed) st.completedRuns = (st.completedRuns||0)+1;
  SPLIT_STAGE_KEYS.forEach(k=>{
    const ms = run.splits[k];
    if(ms==null) return;
    const s = st.stages[k] || (st.stages[k]={best:null,times:[]});
    s.times = [...(s.times||[]), ms].slice(-50);
    if(s.best==null || ms<s.best) s.best = ms;
  });
  if(run.completed && (st.bestTotal==null || run.totalTime<st.bestTotal)) st.bestTotal = run.totalTime;
  st.runs = [...(st.runs||[]), run].slice(-50);
  d.splitRace = st; saveS(d);
  return st;
}

/* Frise de progression des 5 étapes */
function StageProgress({ stageIdx, labels }){
  const cur = SPLIT_STAGE_COLORS[Math.min(stageIdx,4)];
  return (
    <div style={{display:"flex",alignItems:"center",gap:4,width:"100%",maxWidth:360}}>
      {SPLIT_STAGE_KEYS.map((k,i)=>(
        <React.Fragment key={k}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,flex:1,minWidth:0}}>
            <span style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:13,flexShrink:0,
              background:i<stageIdx?PAL.green:(i===stageIdx?cur:PAL.card),
              boxShadow:`0 0 0 2px ${i<=stageIdx?(i<stageIdx?PAL.green:cur):PAL.cardHi}`,
              color:i<=stageIdx?"#ffffff":PAL.textFaint,fontWeight:800}}>
              {i<stageIdx?"✓":i+1}
            </span>
            <span style={{fontSize:12.5,fontWeight:700,color:i===stageIdx?cur:PAL.textFaint,textAlign:"center",
              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",width:"100%"}}>{labels[i]}</span>
          </div>
          {i<4&&<div style={{height:2,flex:.5,background:i<stageIdx?PAL.green:PAL.cardHi,marginBottom:14}}/>}
        </React.Fragment>
      ))}
    </div>
  );
}

function SplitRaceScreen({ onBack, t, onDrill }){
  const wide = useWide();
  const labels = [t.stgCross,t.stgFirstLayer,t.stgF2l,t.stgOll,t.stgPll];

  const [ph,setPh] = useState("start");            // start | count | stage | break | results | timeout
  const [scramble,setScramble] = useState(()=>genScramble());
  const [count,setCount] = useState(3);
  const [pendingIdx,setPendingIdx] = useState(0);   // étape visée par le compte à rebours en cours
  const [stageIdx,setStageIdx] = useState(0);
  const [usedMs,setUsedMs] = useState(0);
  const [elapsedCur,setElapsedCur] = useState(0);
  const [splits,setSplits] = useState({});
  const [newPbFlags,setNewPbFlags] = useState({});
  const [analyzeOpen,setAnalyzeOpen] = useState(false);
  const [lastRun,setLastRun] = useState(null);
  const [totalIsPb,setTotalIsPb] = useState(false);

  const statsRef = useRef(loadSplitRaceStats());
  const usedMsRef = useRef(0);
  const timer = useRef(null);
  const startRef = useRef(0);

  useEffect(()=>()=>clearInterval(timer.current),[]);

  function beginStage(idx){
    setStageIdx(idx);
    setElapsedCur(0);
    setPh("stage");
    startRef.current = performance.now();
    clearInterval(timer.current);
    timer.current = setInterval(()=>{
      const cur = performance.now()-startRef.current;
      const remaining = SPLIT_BUDGET - usedMsRef.current - cur;
      if(remaining<=0){
        clearInterval(timer.current);
        setElapsedCur(SPLIT_BUDGET-usedMsRef.current);
        finishTimeout();
      } else setElapsedCur(cur);
    }, 47);
  }

  /* plus de compte à rebours 3-2-1 : l'étape démarre tout de suite */
  function startCountdownFor(idx){
    setPendingIdx(idx);
    beginStage(idx);
  }

  /* on annonce l'étape (nom, objectif) ; le chrono ne part qu'au GO */
  function announce(idx){ clearInterval(timer.current); setStageIdx(idx); setPendingIdx(idx); setElapsedCur(0); setPh("ready"); }
  function startRun(){
    setSplits({}); setNewPbFlags({}); setUsedMs(0); usedMsRef.current=0;
    setTotalIsPb(false); setLastRun(null);
    announce(0);
  }

  function completeStage(){
    if(ph!=="stage") return;
    clearInterval(timer.current);
    const remainingBefore = SPLIT_BUDGET - usedMsRef.current;
    let split = performance.now()-startRef.current;
    if(split>remainingBefore) split = remainingBefore;   // ne dépasse jamais le budget restant
    const key = SPLIT_STAGE_KEYS[stageIdx];
    const newUsed = usedMsRef.current + split;
    usedMsRef.current = newUsed;
    setUsedMs(newUsed);
    setElapsedCur(split);
    setSplits(s=>({ ...s, [key]:split }));
    const prevBest = statsRef.current.stages[key]?.best;
    setNewPbFlags(f=>({ ...f, [key]: prevBest==null || split<prevBest }));
    setAnalyzeOpen(false);
    setPh("break");
  }

  function nextStage(){
    setAnalyzeOpen(false);
    if(stageIdx>=SPLIT_STAGE_KEYS.length-1) finishResults();
    else announce(stageIdx+1);
  }

  function finishResults(){
    const run = { date:new Date().toISOString(), scramble, completed:true,
      totalTime:usedMsRef.current, remainingTime:SPLIT_BUDGET-usedMsRef.current, splits };
    const updated = saveSplitRaceRun(run);
    statsRef.current = updated;
    setTotalIsPb(updated.bestTotal===run.totalTime);
    setLastRun(run);
    setPh("results");
  }

  function finishTimeout(){
    const run = { date:new Date().toISOString(), scramble, completed:false,
      totalTime:SPLIT_BUDGET, remainingTime:0, splits };
    const updated = saveSplitRaceRun(run);
    statsRef.current = updated;
    setLastRun(run);
    setPh("timeout");
  }

  function retry(){ setPh("start"); }
  function newScramble(){ setScramble(genScramble()); setPh("start"); }
  const [askQuit,setAskQuit] = useState(false);
  function handleExit(){
    if(ph==="ready"||ph==="stage"||ph==="break"){ setAskQuit(true); return; }
    clearInterval(timer.current);
    onBack();
  }
  function quitNow(){ clearInterval(timer.current); setAskQuit(false); onBack(); }

  useSpaceKey(()=>{
    if(askQuit) return;
    if(ph==="start") startRun();
    else if(ph==="ready") beginStage(stageIdx);
    else if(ph==="stage") completeStage();
    else if(ph==="break") nextStage();
  }, ph==="start"||ph==="ready"||ph==="stage"||ph==="break");

  const stats = statsRef.current;
  const key = SPLIT_STAGE_KEYS[stageIdx];
  const remaining = ph==="stage" ? Math.max(0,SPLIT_BUDGET-usedMs-elapsedCur) : SPLIT_BUDGET-usedMs;

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={handleExit} t={t} color={PAL.blue} title={ph==="start"?null:`🏁 ${t.splitRace}`} maxWidth={wide?520:420}/>

      {ph==="start"&&(()=>{ const weak=splitWeakest(stats.stages||{}); return (
        <div style={{width:"100%",maxWidth:wide?520:400,display:"flex",flexDirection:"column",alignItems:"stretch"}}>
          <img src={IMG_INTL(HC_TH_SPLITRACE,t)} alt={t.splitRace} draggable={false} style={{width:"100%",maxWidth:250,alignSelf:"center",borderRadius:20,marginBottom:12,
            boxShadow:"0 0 0 2px #2f5bd6, 0 8px 22px rgba(47,91,214,.25)"}}/>
          <div style={{fontSize:13.5,fontWeight:700,color:PAL.text,textAlign:"center",lineHeight:1.45,marginBottom:12}}>{t.splitRaceTagline}</div>
          {/* mes stats */}
          <div style={{display:"flex",gap:8,marginBottom:16}}>
            {[["🏆",fmt2(stats.bestTotal),t.splitRacePB],["🏁",stats.totalRuns||0,t.splitRaceRuns],["✅",stats.completedRuns||0,t.splitRaceCompletedRuns]].map(([ic,v,l],i)=>(
              <div key={i} style={{flex:1,minWidth:0,background:PAL.card,borderRadius:14,padding:"9px 4px",textAlign:"center",boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
                <div style={{fontWeight:800,fontSize:16,color:PAL.text,fontVariantNumeric:"tabular-nums"}}>{ic} {v}</div>
                <div style={{fontSize:12,fontWeight:700,color:PAL.textDim,marginTop:2}}>{l}</div>
              </div>))}
          </div>
          {/* les 5 étapes, avec objectif et record */}
          <div style={{fontSize:12.5,fontWeight:800,letterSpacing:1.4,color:PAL.textDim,marginBottom:8}}>{t.srSteps.toUpperCase()}</div>
          <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:14}}>
            {SPLIT_STAGE_KEYS.map((k,i)=>{ const best=(stats.stages[k]||{}).best, c=SPLIT_STAGE_COLORS[i]; return (
              <div key={k} style={{display:"flex",alignItems:"center",gap:10,background:PAL.card,borderRadius:14,padding:"6px 10px 6px 6px",
                boxShadow:`0 0 0 2px ${weak===i?PAL.orange:c+"88"}`}}>
                <span style={{width:24,height:24,borderRadius:8,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:12.5,background:c,color:"#ffffff"}}>{i+1}</span>
                <div style={{width:44,height:42,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {(TUTO_STATES[SPLIT_TUTO[i]]||{}).goal&&<TutoCube state={TUTO_STATES[SPLIT_TUTO[i]].goal} size={26}/>}
                </div>
                <div style={{flex:1,minWidth:0,fontWeight:800,fontSize:13,color:c}}>{labels[i]}
                  {weak===i&&<span style={{marginLeft:6,fontSize:12.5,color:PAL.orange}}>⚠ {t.drWeak}</span>}</div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:12.5,fontWeight:700,color:PAL.textFaint}}>{t.srGoal} {(SPLIT_TARGET[i]/1000).toFixed(0)} s</div>
                  <div style={{fontSize:12.5,fontWeight:800,color:best!=null?PAL.text:PAL.textFaint,fontVariantNumeric:"tabular-nums"}}>{best!=null?"🏆 "+fmt2(best):"—"}</div>
                </div>
              </div>); })}
          </div>
          {/* conseil */}
          <div style={{background:PAL.card,borderRadius:16,padding:"11px 13px",marginBottom:14,boxShadow:`0 0 0 2px ${PAL.orange}88`}}>
            <div style={{fontSize:12.5,fontWeight:800,letterSpacing:1.2,color:PAL.orange,marginBottom:4}}>💡 {t.srTip.toUpperCase()}</div>
            <div style={{fontSize:13,fontWeight:700,color:PAL.text,lineHeight:1.4}}>{weak==null?t.srTipNone:t.srTipTxt.replace("{s}",labels[weak])}</div>
            {weak!=null&&onDrill&&<button onClick={()=>onDrill(weak)} style={{marginTop:9,border:"none",cursor:"pointer",borderRadius:11,padding:"8px 12px",fontFamily:"inherit",
              fontWeight:800,fontSize:12.5,color:"#ffffff",background:SPLIT_STAGE_COLORS[weak]}}>🎯 {t.srTrain} ›</button>}
          </div>
          <div style={{fontSize:12,fontWeight:600,color:PAL.textDim,textAlign:"center",marginBottom:12}}>🎲 {t.randomScramble}</div>
          <div style={{width:"100%",maxWidth:300,alignSelf:"center"}}><CandyBtn onClick={startRun} color={PAL.blue}>{t.go}</CandyBtn></div>
          {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint,textAlign:"center"}}>{t.spaceStart}</div>}
        </div>); })()}

      {askQuit&&(
        <div style={{position:"fixed",inset:0,zIndex:60,background:"rgba(0,0,0,.65)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{width:"100%",maxWidth:320,background:PAL.card,borderRadius:20,padding:"18px 16px",textAlign:"center",boxShadow:`0 0 0 2px ${PAL.blue}`}}>
            <div style={{fontWeight:800,fontSize:18,color:PAL.text}}>{t.srQuitTitle}</div>
            <div style={{fontSize:13,fontWeight:600,color:PAL.textDim,margin:"6px 0 16px"}}>{t.splitRaceExitConfirm}</div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setAskQuit(false)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"11px 6px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:PAL.bg2,color:PAL.text}}>{t.srQuitNo}</button>
              <button onClick={quitNow} style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"11px 6px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:PAL.red,color:"#fff"}}>{t.srQuitYes}</button>
            </div>
          </div>
        </div>
      )}

      {ph==="ready"&&(()=>{ const c=SPLIT_STAGE_COLORS[stageIdx]; return (
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:"100%",maxWidth:380}}>
          <div style={{marginBottom:16,width:"100%",display:"flex",justifyContent:"center"}}><StageProgress stageIdx={stageIdx} labels={labels}/></div>
          <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:PAL.textDim}}>{t.srReadyOf.replace("{n}",stageIdx+1).toUpperCase()}</div>
          <div style={{fontWeight:800,fontSize:30,color:c,margin:"4px 0 6px",textAlign:"center",animation:"pop .35s ease-out"}}>{SPLIT_STAGE_ICONS[stageIdx]} {labels[stageIdx]}</div>
          <div style={{margin:"4px 0 10px"}}><Cube3D size={100} color={c} spin={false} stageIdx={stageIdx}/></div>
          <div style={{display:"flex",gap:10,marginBottom:14}}>
            <StatChip label={t.srGoal} value={`${(SPLIT_TARGET[stageIdx]/1000).toFixed(0)} s`} color={c}/>
            <StatChip label={t.srBudgetLeft} value={fmt2(SPLIT_BUDGET-usedMs)} color={PAL.green}/>
            {(stats.stages[SPLIT_STAGE_KEYS[stageIdx]]||{}).best!=null&&<StatChip label={t.splitRacePB} value={fmt2(stats.stages[SPLIT_STAGE_KEYS[stageIdx]].best)} color={PAL.gold}/>}
          </div>
          <div style={{fontSize:13,fontWeight:700,color:PAL.textDim,textAlign:"center",marginBottom:14}}>{t.srReadyHint}</div>
          <div style={{width:"100%",maxWidth:300}}><CandyBtn onClick={()=>beginStage(stageIdx)} color={c}>{t.go}</CandyBtn></div>
          {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.spaceStart}</div>}
        </div>); })()}

      {ph==="count"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div style={{fontWeight:800,fontSize:16,color:SPLIT_STAGE_COLORS[pendingIdx],letterSpacing:1,marginBottom:6}}>
            {SPLIT_STAGE_ICONS[pendingIdx]} {labels[pendingIdx]}
          </div>
          <Cube3D color={SPLIT_STAGE_COLORS[pendingIdx]} spin={false} stageIdx={pendingIdx}/>
          <div style={{fontWeight:700,fontSize:100,color:SPLIT_STAGE_COLORS[pendingIdx],animation:"pop .3s ease-out",
            textShadow:`0 0 40px ${SPLIT_STAGE_COLORS[pendingIdx]}66`,margin:"14px 0 0"}}>
            {count>0?count:"GO"}
          </div>
        </div>
      )}

      {ph==="stage"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:"100%",cursor:"pointer"}}>
          {!askQuit&&<TapStop onStop={completeStage}/>}
          <div style={{marginBottom:16}}><StageProgress stageIdx={stageIdx} labels={labels}/></div>
          <div style={{fontWeight:800,fontSize:22,color:SPLIT_STAGE_COLORS[stageIdx],letterSpacing:1,marginBottom:10}}>{SPLIT_STAGE_ICONS[stageIdx]} {labels[stageIdx]}</div>
          <div style={{marginBottom:10}}><Cube3D size={100} color={SPLIT_STAGE_COLORS[stageIdx]} stageIdx={stageIdx}/></div>
          <div style={{fontSize:12,fontWeight:700,color:PAL.textDim,textTransform:"uppercase",letterSpacing:1,marginBottom:2}}>{t.splitRaceTimeLeft}</div>
          <div style={{fontWeight:700,fontSize:52,color:remaining<10000?PAL.red:PAL.text,lineHeight:1,margin:"2px 0 10px",
            fontVariantNumeric:"tabular-nums",textShadow:`0 0 22px ${SPLIT_STAGE_COLORS[stageIdx]}44`}}>{fmt2(remaining)}</div>
          <div style={{fontSize:12,fontWeight:700,color:PAL.textDim,marginBottom:18}}>
            {t.splitRaceCurrentSplit}: <span style={{color:PAL.text,fontWeight:800}}>{fmt2(elapsedCur)}</span>
          </div>
          <div style={{marginBottom:16,width:"100%",display:"flex",justifyContent:"center"}}>
            <Hint color={SPLIT_STAGE_COLORS[stageIdx]} icon="⚡">{t.splitRaceCtxSolving}</Hint>
          </div>
          <div style={{width:"100%",maxWidth:300}}>
            <CandyBtn color={SPLIT_STAGE_COLORS[stageIdx]}>{t.splitRaceComplete}</CandyBtn>
          </div>
          <div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.tapAnywhere}</div>
        </div>
      )}

      {ph==="break"&&(()=>{
        const isLast = stageIdx>=SPLIT_STAGE_KEYS.length-1;
        const split = splits[key];
        const prevBest = stats.stages[key]?.best;
        const isPb = newPbFlags[key];
        const times = stats.stages[key]?.times||[];
        const avg = times.length ? times.slice(-5).reduce((a,v)=>a+v,0)/Math.min(5,times.length) : null;
        const diff = prevBest!=null ? split-prevBest : null;
        const share = usedMs>0 ? (split/usedMs*100) : 100;
        return (
          <>
            <div style={{marginBottom:16}}><StageProgress stageIdx={stageIdx+1} labels={labels}/></div>
            {isPb&&<Confetti/>}
            <div style={{textAlign:"center",borderRadius:22,padding:"16px 26px",marginBottom:14,animation:"pop .35s ease-out",
              background:PAL.card,boxShadow:`0 0 0 2px ${isPb?PAL.gold:PAL.blue}`}}>
              <div style={{fontSize:12.5,letterSpacing:2,color:PAL.textFaint,fontWeight:700,marginBottom:4}}>
                {SPLIT_STAGE_ICONS[stageIdx]} {labels[stageIdx]} {t.splitRaceStageDone}
              </div>
              <div style={{fontWeight:800,fontSize:40,lineHeight:1.05,fontVariantNumeric:"tabular-nums",
                color:isPb?PAL.gold:PAL.text}}>{fmt2(split)}</div>
              {isPb&&<div style={{fontWeight:700,fontSize:14,color:PAL.gold,marginTop:6,animation:"wiggle .6s ease-in-out 3"}}>{t.splitRaceNewPB}</div>}
              {!isPb&&prevBest!=null&&(
                <div style={{fontSize:12,color:PAL.textDim,fontWeight:600,marginTop:6}}>
                  {t.splitRacePB} {fmt2(prevBest)} · {diff>=0?"+":""}{(diff/1000).toFixed(2)}s {t.splitRaceVsPB}
                </div>
              )}
            </div>
            <div style={{display:"flex",gap:10,marginBottom:16}}>
              <StatChip label={t.splitRaceTotalUsed} value={fmt2(usedMs)} color={PAL.blue}/>
              <StatChip label={t.splitRaceTimeLeft} value={fmt2(SPLIT_BUDGET-usedMs)} color={PAL.green}/>
            </div>
            {analyzeOpen&&(
              <div style={{width:"100%",maxWidth:340,background:PAL.card,borderRadius:18,padding:"15px 18px",marginBottom:16,
                boxShadow:`0 0 0 2px ${PAL.cardHi}`,animation:"slideUp .3s ease-out"}}>
                <div style={{fontWeight:800,fontSize:13,color:PAL.blue,letterSpacing:1,marginBottom:10}}>{t.splitRaceAnalysisTitle} — {labels[stageIdx]}</div>
                {[[t.splitRaceCurrent,fmt2(split)],[t.splitRacePB,fmt2(prevBest)],[t.splitRaceAverage,fmt2(avg)],
                  [t.splitRaceDiffPB,diff!=null?`${diff>=0?"+":""}${(diff/1000).toFixed(2)}s`:"—"],
                  [t.splitRaceShare,`${share.toFixed(1)}%`]].map(([l,v])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${PAL.cardHi}`}}>
                    <span style={{fontSize:12.5,color:PAL.textDim,fontWeight:600}}>{l}</span>
                    <span style={{fontSize:13.5,color:PAL.text,fontWeight:800}}>{v}</span>
                  </div>
                ))}
              </div>
            )}
            <div style={{width:"100%",maxWidth:300,display:"flex",flexDirection:"column",gap:10}}>
              <GhostBtn onClick={()=>setAnalyzeOpen(o=>!o)} color={PAL.blue}>{t.splitRaceAnalyze}</GhostBtn>
              <CandyBtn onClick={nextStage} color={isLast?PAL.blue:SPLIT_STAGE_COLORS[stageIdx+1]}>{isLast?t.splitRaceSeeResults:t.srNextIs.replace("{s}",labels[stageIdx+1])+" →"}</CandyBtn>
            </div>
          </>
        );
      })()}

      {(ph==="results"||ph==="timeout")&&lastRun&&(()=>{
        const entries = SPLIT_STAGE_KEYS.map((k,i)=>({ k, label:labels[i], icon:SPLIT_STAGE_ICONS[i], ms:lastRun.splits[k]??null }));
        const done = entries.filter(e=>e.ms!=null);
        const best = done.length ? done.reduce((a,b)=>a.ms<b.ms?a:b) : null;
        const longest = done.length ? done.reduce((a,b)=>a.ms>b.ms?a:b) : null;
        const isTimeout = ph==="timeout";
        return (
          <div style={{textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",width:"100%"}}>
            {!isTimeout&&totalIsPb&&<Confetti/>}
            {!isTimeout&&<div style={{marginBottom:6}}><Cube3D finished color={PAL.gold} spin/></div>}
            {isTimeout&&<div style={{marginBottom:6}}><Cube3D stageIdx={done.length-1} color={PAL.orange} spin={false}/></div>}
            <div style={{fontWeight:800,fontSize:20,color:isTimeout?PAL.orange:PAL.green,letterSpacing:1,marginBottom:10}}>
              {isTimeout?t.splitRaceTimeOut:t.splitRaceRunComplete}
            </div>
            <div style={{borderRadius:22,padding:"14px 26px",marginBottom:16,background:PAL.card,
              boxShadow:`0 0 0 2px ${isTimeout?PAL.orange:(totalIsPb?PAL.gold:PAL.blue)}`}}>
              <div style={{fontWeight:800,fontSize:44,lineHeight:1.05,fontVariantNumeric:"tabular-nums",
                color:isTimeout?PAL.orange:(totalIsPb?PAL.gold:PAL.text)}}>{fmt2(lastRun.totalTime)}</div>
              {totalIsPb&&!isTimeout&&<div style={{fontWeight:700,fontSize:14,color:PAL.gold,marginTop:4}}>{t.splitRaceNewPB}</div>}
            </div>
            <div style={{display:"flex",gap:10,marginBottom:18}}>
              <StatChip label={t.splitRaceTimeLeft} value={fmt2(lastRun.remainingTime)} color={PAL.green}/>
              {isTimeout&&<StatChip label={t.splitRaceLastCompleted} value={done.length?done[done.length-1].label:"—"} color={PAL.orange}/>}
            </div>

            {done.length>0&&<div style={{width:"100%",maxWidth:360,marginBottom:14}}>
              <div style={{fontWeight:800,fontSize:12,color:PAL.textDim,letterSpacing:1,textTransform:"uppercase",marginBottom:7,textAlign:"left"}}>{t.srShare}</div>
              <div style={{display:"flex",height:22,borderRadius:8,overflow:"hidden",boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
                {entries.map((e,i)=>e.ms==null?null:<div key={e.k} title={e.label} style={{width:`${e.ms/SPLIT_BUDGET*100}%`,background:SPLIT_STAGE_COLORS[i],
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:12.5,fontWeight:800,color:"#ffffff",overflow:"hidden"}}>{e.ms>=5000?i+1:""}</div>)}
                <div style={{flex:1,background:PAL.bg2}}/>
              </div>
            </div>}
            <div style={{width:"100%",maxWidth:360,background:PAL.card,borderRadius:18,padding:"14px 16px",marginBottom:16,
              boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
              <div style={{fontWeight:800,fontSize:12,color:PAL.textDim,letterSpacing:1,textTransform:"uppercase",marginBottom:8,textAlign:"left"}}>{t.splitRaceSplits}</div>
              {entries.map(e=>(
                <div key={e.k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${PAL.cardHi}`}}>
                  <span style={{fontSize:13,color:PAL.text,fontWeight:700,textAlign:"left"}}>{e.icon} {e.label}</span>
                  <span style={{fontSize:14,fontWeight:800,color:e.ms==null?PAL.textFaint:(best&&e.k===best.k?PAL.gold:PAL.text)}}>
                    {e.ms==null?t.splitRaceNotCompleted:fmt2(e.ms)}
                    {e.ms!=null&&(()=>{ const pb=(stats.stages[e.k]||{}).best; if(pb==null||pb===e.ms) return null; const d=e.ms-pb;
                      return <span style={{fontSize:12.5,fontWeight:700,marginLeft:6,color:d>0?PAL.orange:PAL.green}}>({d>0?"+":""}{(d/1000).toFixed(1)})</span>; })()}
                  </span>
                </div>
              ))}
              {!isTimeout&&(
                <div style={{display:"flex",justifyContent:"space-between",padding:"9px 0 0",marginTop:4}}>
                  <span style={{fontSize:13,color:PAL.text,fontWeight:800,textAlign:"left"}}>{t.splitRaceTotal}</span>
                  <span style={{fontSize:15,fontWeight:800,color:PAL.blue}}>{fmt2(lastRun.totalTime)}</span>
                </div>
              )}
            </div>

            {!isTimeout&&best&&longest&&(
              <div style={{width:"100%",maxWidth:360,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}}>
                <StatChip label={t.splitRaceBestSplit} value={`${best.icon} ${fmt2(best.ms)}`} color={PAL.gold}/>
                <StatChip label={t.splitRaceLongestPhase} value={`${longest.icon} ${fmt2(longest.ms)}`} color={PAL.orange}/>
                <StatChip label={`${longest.label} ${t.splitRaceShareOf}`} value={`${(longest.ms/lastRun.totalTime*100).toFixed(1)}%`} color={PAL.blue}/>
                <StatChip label={t.splitRaceBestTotal} value={fmt2(stats.bestTotal)} color={PAL.green}/>
              </div>
            )}

            {(()=>{ const w=splitWeakest(stats.stages||{}); return w!=null&&onDrill&&(
              <button onClick={()=>onDrill(w)} style={{width:"100%",maxWidth:360,marginBottom:14,border:"none",cursor:"pointer",borderRadius:14,padding:"11px 12px",fontFamily:"inherit",
                textAlign:"left",background:PAL.card,boxShadow:`0 0 0 2px ${SPLIT_STAGE_COLORS[w]}`,color:PAL.text,fontWeight:700,fontSize:13}}>
                💡 {t.srTipTxt.replace("{s}",labels[w])} <span style={{color:SPLIT_STAGE_COLORS[w],fontWeight:800}}>🎯 {t.srTrain} ›</span></button>); })()}
            <div style={{width:"100%",maxWidth:300,display:"flex",flexDirection:"column",gap:10}}>
              <CandyBtn onClick={retry} color={PAL.blue}>{t.splitRaceRetry}</CandyBtn>
              <GhostBtn onClick={onBack} color={PAL.textDim}>{t.splitRaceExit}</GhostBtn>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

/* ─── Entraînement par étape — 5 drills (Croix / 1ère couronne / F2L / Croix jaune / Face jaune) ───
   Contrairement à Split Race, pas de budget global : on chronomètre en continu depuis le début
   du tour, et seul le split de l'ÉTAPE CIBLÉE est enregistré comme record — exactement comme un
   cubeur isole une phase à l'entraînement (il repart d'un scramble complet à chaque tour). */
function emptyDrillStats(){
  const s={}; SPLIT_STAGE_KEYS.forEach(k=>{ s[k]={best:null,times:[]}; }); return s;
}
function loadDrillStats(){
  const d = loadS();
  const s = d.stageDrill || emptyDrillStats();
  SPLIT_STAGE_KEYS.forEach(k=>{ if(!s[k]) s[k]={best:null,times:[]}; });
  return s;
}
function saveDrillRep(key, ms){
  const d = loadS();
  const s = d.stageDrill || emptyDrillStats();
  const e = s[key] || (s[key]={best:null,times:[]});
  e.times = [...(e.times||[]), ms].slice(-50);
  drillTodayAdd();
  const isPb = e.best==null || ms<e.best;
  if(isPb) e.best = ms;
  d.stageDrill = s; saveS(d);
  return { stats:s, isPb };
}

/* Écran de sélection : une tuile par étape */
function StageDrillPicker({ onBack, t, openDrill, openProgress, openTuto }){
  const wide = useWide();
  const labels = [t.stgCross,t.stgFirstLayer,t.stgF2l,t.stgOll,t.stgPll];
  const stats = loadDrillStats();
  const weak = splitWeakest(stats);
  const bests = SPLIT_STAGE_KEYS.map(k=>stats[k]?.best);
  const nDone = bests.filter(b=>b!=null).length;
  const sumB = nDone===5 ? bests.reduce((a,b)=>a+b,0) : null;
  const today = drillToday();
  const W = wide?720:400;
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 110px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={PAL.purple} maxWidth={W} mb={12}/>
      <img src={IMG_INTL(HC_TH_DRILLS,t)} alt={t.drillTitle} draggable={false} style={{width:"100%",maxWidth:250,borderRadius:20,marginBottom:10,
        boxShadow:"0 0 0 2px #2f5bd6, 0 8px 22px rgba(47,91,214,.25)"}}/>
      <div style={{fontSize:13,fontWeight:700,color:PAL.textDim,textAlign:"center",marginBottom:12}}>{t.drillSub}</div>

      {/* mes stats → progression */}
      <button onClick={openProgress} style={{width:"100%",maxWidth:W,border:"none",background:"transparent",padding:0,cursor:"pointer",fontFamily:"inherit",marginBottom:12}}>
        <div style={{display:"flex",gap:8}}>
          {[["🏆",sumB!=null?fmt2(sumB):"—",t.drSumBests],["✅",nDone+"/5",t.drStagesDone],["🔁",SPLIT_STAGE_KEYS.reduce((a,k)=>a+(stats[k]?.times?.length||0),0),t.drillTotalReps]].map(([ic,v,l],i)=>(
            <div key={i} style={{flex:1,minWidth:0,background:PAL.card,borderRadius:14,padding:"9px 4px",textAlign:"center",boxShadow:`0 0 0 2px ${PAL.cardHi}`}}>
              <div style={{fontWeight:800,fontSize:16,color:PAL.text,fontVariantNumeric:"tabular-nums"}}>{ic} {v}</div>
              <div style={{fontSize:12,fontWeight:700,color:PAL.textDim,marginTop:2}}>{l}</div>
            </div>))}
        </div>
        <div style={{fontSize:12,fontWeight:800,color:PAL.purple,textAlign:"right",marginTop:7}}>📊 {t.drillProgress} ›</div>
      </button>

      {/* objectif du jour */}
      <div style={{width:"100%",maxWidth:W,background:PAL.card,borderRadius:16,padding:"10px 13px",marginBottom:16,boxShadow:`0 0 0 2px ${today>=DRILL_DAILY?PAL.green:PAL.cardHi}`,boxSizing:"border-box"}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12.5,fontWeight:800,color:today>=DRILL_DAILY?PAL.green:PAL.text,marginBottom:7}}>
          <span>{today>=DRILL_DAILY?t.drDailyDone:"🎯 "+t.drDaily.replace("{n}",DRILL_DAILY)}</span><span>{Math.min(today,DRILL_DAILY)}/{DRILL_DAILY}</span></div>
        <div style={{display:"flex",gap:4}}>{Array.from({length:DRILL_DAILY},(_,i)=><div key={i} style={{flex:1,height:7,borderRadius:99,background:i<today?PAL.green:PAL.bg2}}/>)}</div>
      </div>

      <div style={{width:"100%",maxWidth:W,display:"grid",gridTemplateColumns:wide?"1fr 1fr":"1fr",gap:12}}>
        {SPLIT_STAGE_KEYS.map((k,i)=>{ const st=stats[k]||{}, c=SPLIT_STAGE_COLORS[i], isNew=!(st.times||[]).length; return (
          <div key={k} style={{background:PAL.card,borderRadius:18,padding:"10px 12px",boxShadow:`0 0 0 2px ${weak===i?PAL.orange:c}`,position:"relative"}}>
            {(weak===i||isNew)&&<span style={{position:"absolute",top:-9,right:12,fontSize:12,fontWeight:800,borderRadius:999,padding:"3px 9px",
              background:weak===i?PAL.orange:"#ffffff",color:"#1a1228"}}>{weak===i?"⚠ "+t.drWeak:"✨ "+t.drNew}</span>}
            <button onClick={()=>openDrill(i)} style={{display:"flex",alignItems:"center",gap:10,width:"100%",border:"none",background:"transparent",cursor:"pointer",padding:0,textAlign:"left",fontFamily:"inherit"}}>
              <div style={{width:54,height:52,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                {(TUTO_STATES[SPLIT_TUTO[i]]||{}).goal&&<TutoCube state={TUTO_STATES[SPLIT_TUTO[i]].goal} size={32}/>}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:800,fontSize:15,color:c}}>{i+1}. {labels[i]}</div>
                <div style={{fontSize:12,color:PAL.textDim,fontWeight:700,marginTop:2}}>🏆 {fmt2(st.best)}</div>
              </div>
              <div style={{flexShrink:0,textAlign:"right"}}>
                <MiniCurve times={st.times} color={c}/>
                <div style={{fontSize:12.5,fontWeight:700,color:PAL.textFaint,marginTop:2}}>{t.drLast}</div>
              </div>
              <span style={{fontSize:20,color:c,fontWeight:800,flexShrink:0}}>›</span>
            </button>
            {openTuto&&<button onClick={()=>openTuto(SPLIT_TUTO[i])} style={{marginTop:7,border:"none",background:"transparent",cursor:"pointer",padding:0,fontFamily:"inherit",
              fontSize:12,fontWeight:800,color:PAL.textDim}}>📖 {t.drMethod} ›</button>}
          </div>); })}
      </div>
    </div>
  );
}

/* Vue d'ensemble : les 5 étapes et leurs meilleurs temps regroupés ─── */
function DrillProgressScreen({ onBack, t }){
  const wide = useWide();
  const labels = [t.stgCross,t.stgFirstLayer,t.stgF2l,t.stgOll,t.stgPll];
  const stats = loadDrillStats();
  const bests = SPLIT_STAGE_KEYS.map(k=>stats[k]?.best);
  const totalReps = SPLIT_STAGE_KEYS.reduce((a,k)=>a+(stats[k]?.times?.length||0),0);
  const allDone = bests.every(b=>b!=null);
  const sumBests = allDone ? bests.reduce((a,b)=>a+b,0) : null;
  const weakest = allDone ? bests.reduce((wi,b,i,arr)=>b>arr[wi]?i:wi,0) : null;

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={PAL.purple} title={`📊 ${t.drillProgress}`} sub={t.drillProgressSub}/>

      {sumBests!=null&&(
        <div style={{width:"100%",maxWidth:380,textAlign:"center",borderRadius:20,padding:"16px 20px",marginBottom:16,
          background:PAL.card,boxShadow:`0 0 0 2px ${PAL.gold}`}}>
          <div style={{fontSize:12.5,fontWeight:700,color:PAL.textDim,letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>{t.drillSumBests}</div>
          <div style={{fontWeight:800,fontSize:34,color:PAL.gold,fontVariantNumeric:"tabular-nums"}}>{fmt2(sumBests)}</div>
        </div>
      )}

      <div style={{width:"100%",maxWidth:wide?720:380,display:wide?"grid":"flex",
        gridTemplateColumns:wide?"1fr 1fr":undefined,flexDirection:wide?undefined:"column",gap:12,marginBottom:8}}>
        {SPLIT_STAGE_KEYS.map((k,i)=>{
          const st = stats[k]||{best:null,times:[]};
          const isWeak = weakest===i;
          return (
            <div key={k} style={{display:"flex",alignItems:"center",gap:14,borderRadius:18,padding:"14px 16px",
              background:PAL.card,boxShadow:`0 0 0 2px ${isWeak?PAL.orange:SPLIT_STAGE_COLORS[i]}`}}>
              <span style={{fontSize:26,flexShrink:0}}>{SPLIT_STAGE_ICONS[i]}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:800,fontSize:14,color:SPLIT_STAGE_COLORS[i]}}>{labels[i]}
                  {isWeak&&<span style={{marginLeft:7,fontSize:12.5,fontWeight:800,color:PAL.orange}}>{t.drillWeakest}</span>}
                </div>
                <div style={{fontSize:12.5,color:PAL.textDim,fontWeight:600,marginTop:2}}>{st.times.length} {t.drillReps.toLowerCase()}</div>
              </div>
              <div style={{fontWeight:800,fontSize:19,color:st.best!=null?PAL.text:PAL.textFaint,fontVariantNumeric:"tabular-nums",flexShrink:0}}>
                {fmt2(st.best)}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{width:"100%",maxWidth:380,textAlign:"center",marginTop:8}}>
        <StatChip label={t.drillTotalReps} value={totalReps} color={PAL.green}/>
      </div>
    </div>
  );
}

/* Classement : les derniers temps triés du plus rapide au plus lent */
function DrillRanking({ times, color, t }){
  if(!times||times.length===0)
    return <div style={{textAlign:"center",color:PAL.textFaint,fontSize:13,padding:"16px 0",fontWeight:600}}>{t.chartHint}</div>;
  const ranked = times.map((ms,i)=>({ms,i})).sort((a,b)=>a.ms-b.ms).slice(0,15);
  const medal = ["🥇","🥈","🥉"];
  return (
    <div style={{width:"100%"}}>
      {ranked.map((r,rank)=>(
        <div key={r.i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 4px",
          borderBottom:rank<ranked.length-1?`1px solid ${PAL.cardHi}`:"none"}}>
          <span style={{width:26,textAlign:"center",fontSize:rank<3?16:12,fontWeight:800,
            color:rank<3?undefined:PAL.textFaint,flexShrink:0}}>{rank<3?medal[rank]:`#${rank+1}`}</span>
          <span style={{flex:1,fontWeight:700,fontSize:15,color:rank===0?PAL.gold:PAL.text,fontVariantNumeric:"tabular-nums"}}>{fmt2(r.ms)}</span>
        </div>
      ))}
    </div>
  );
}

function StageDrillScreen({ onBack, t, targetIdx }){
  const wide = useWide();
  const labels = [t.stgCross,t.stgFirstLayer,t.stgF2l,t.stgOll,t.stgPll];
  const key = SPLIT_STAGE_KEYS[targetIdx];
  const color = SPLIT_STAGE_COLORS[targetIdx];

  const [ph,setPh] = useState("start");         // start | count | stage | done
  const [scramble,setScramble] = useState(()=>genScramble());
  const [count,setCount] = useState(3);
  const [elapsed,setElapsed] = useState(0);
  const [repCount,setRepCount] = useState(0);
  const [lastSplit,setLastSplit] = useState(null);
  const [lastIsPb,setLastIsPb] = useState(false);
  const [session,setSession] = useState([]);     // splits de cette session (affichage seulement)
  const [showRanking,setShowRanking] = useState(false);

  const statsRef = useRef(loadDrillStats());
  const timer = useRef(null);
  const startRef = useRef(0);

  useEffect(()=>()=>clearInterval(timer.current),[]);

  function startTimer(){
    setElapsed(0); setPh("stage");
    startRef.current = performance.now();
    clearInterval(timer.current);
    timer.current = setInterval(()=> setElapsed(performance.now()-startRef.current), 47);
  }

  /* plus de compte à rebours 3-2-1 : le chrono part tout de suite */
  function beginRep(){ startTimer(); }

  function complete(){
    if(ph!=="stage") return;
    clearInterval(timer.current);
    const split = performance.now()-startRef.current;
    const { stats, isPb } = saveDrillRep(key, split);
    statsRef.current = stats;
    setLastSplit(split); setLastIsPb(isPb);
    setSession(s=>[...s, split]);
    setRepCount(c=>c+1);
    setPh("done");
  }

  function newRep(){ setScramble(genScramble()); beginRep(); }
  const [askQuit,setAskQuit] = useState(false);
  function handleExit(){
    if(ph==="stage"){ setAskQuit(true); return; }
    clearInterval(timer.current);
    onBack();
  }
  function quitNow(){ clearInterval(timer.current); setAskQuit(false); onBack(); }

  useSpaceKey(()=>{
    if(askQuit) return;
    if(ph==="start") beginRep();
    else if(ph==="stage") complete();
    else if(ph==="done") newRep();
  }, ph==="start"||ph==="stage"||ph==="done");

  const stats = statsRef.current;
  const times = stats[key]?.times||[];
  const avg5 = session.length ? session.slice(-5).reduce((a,v)=>a+v,0)/Math.min(5,session.length) : null;

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={handleExit} t={t} color={color} title={`🎯 ${labels[targetIdx]}`}/>
      {askQuit&&(
        <div style={{position:"fixed",inset:0,zIndex:60,background:"rgba(0,0,0,.65)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{width:"100%",maxWidth:320,background:PAL.card,borderRadius:20,padding:"18px 16px",textAlign:"center",boxShadow:`0 0 0 2px ${color}`}}>
            <div style={{fontWeight:800,fontSize:18,color:PAL.text,marginBottom:16}}>{t.srQuitTitle}</div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setAskQuit(false)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"11px 6px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:PAL.bg2,color:PAL.text}}>{t.srQuitNo}</button>
              <button onClick={quitNow} style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"11px 6px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:PAL.red,color:"#fff"}}>{t.srQuitYes}</button>
            </div>
          </div>
        </div>
      )}

      {ph==="start"&&(
        <div style={{display:"flex",flexDirection:wide?"row":"column",gap:wide?36:0,alignItems:wide?"flex-start":"center",justifyContent:"center",width:"100%",maxWidth:wide?720:undefined,flexWrap:"wrap"}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:wide?"0 1 340px":undefined}}>
            <div style={{marginBottom:10}}><Cube3D color={color} stageIdx={targetIdx}/></div>
            <div style={{marginBottom:14,width:"100%",display:"flex",justifyContent:"center"}}>
              <Hint color={color} icon="🎯">{t.drillHint}</Hint>
            </div>
            <div style={{width:"100%",maxWidth:340,background:PAL.card,borderRadius:16,padding:"13px 15px",marginBottom:16,
              boxShadow:`0 0 0 2px ${PAL.cardHi}`,display:"flex",alignItems:"center",gap:12,textAlign:"left"}}>
              <span style={{fontSize:30,lineHeight:1,flexShrink:0}}>🎲</span>
              <div>
                <div style={{fontSize:12.5,fontWeight:700,color:PAL.textDim,letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>{t.randomScrambleTitle}</div>
                <div style={{fontSize:14,fontWeight:700,color:PAL.text,lineHeight:1.45}}>{t.randomScramble}</div>
              </div>
            </div>
            <div style={{width:"100%",maxWidth:300}}>
              <CandyBtn onClick={beginRep} color={color}>{t.go}</CandyBtn>
            </div>
            {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.spaceStart}</div>}
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:wide?"1 1 300px":undefined,maxWidth:340,marginTop:wide?0:18}}>
            <div style={{display:"flex",gap:10}}>
              <StatChip label={t.drillPB} value={fmt2(stats[key]?.best)} color={color}/>
              <StatChip label={t.drillReps} value={times.length} color={PAL.green}/>
            </div>
            <ProgressPanel t={t} stats={{sessions:times.map(ms=>({date:new Date().toISOString(),time:ms})), best:stats[key]?.best}} color={color}/>
            <div style={{width:"100%",maxWidth:340,marginTop:12}}>
              <button onClick={()=>setShowRanking(o=>!o)} style={{width:"100%",border:"none",cursor:"pointer",background:PAL.card,
                borderRadius:16,padding:"13px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",
                boxShadow:`0 4px 0 ${PAL.bg2}, 0 0 0 2px ${color}`}}>
                <span style={{fontWeight:700,fontSize:15,color}}>🏆 {t.drillRanking}</span>
                <span style={{fontSize:18,color,transform:showRanking?"rotate(180deg)":"none",transition:"transform .2s"}}>▾</span>
              </button>
              {showRanking&&(
                <div style={{background:PAL.card,border:`2px solid ${PAL.cardHi}`,borderRadius:18,padding:"6px 14px",marginTop:10,animation:"slideUp .3s ease-out"}}>
                  <DrillRanking times={times} color={color} t={t}/>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {ph==="count"&&(
        <div style={{fontWeight:700,fontSize:110,color,animation:"pop .3s ease-out",textShadow:`0 0 40px ${color}66`,margin:"30px 0"}}>
          {count>0?count:"GO"}
        </div>
      )}

      {ph==="stage"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:"100%",cursor:"pointer"}}>
          {!askQuit&&<TapStop onStop={complete}/>}
          <div style={{fontWeight:800,fontSize:22,color,letterSpacing:1,marginBottom:10}}>{SPLIT_STAGE_ICONS[targetIdx]} {labels[targetIdx]}</div>
          <div style={{marginBottom:10}}><Cube3D size={100} color={color} stageIdx={targetIdx}/></div>
          <div style={{fontWeight:700,fontSize:52,color:PAL.text,lineHeight:1,margin:"2px 0 10px",
            fontVariantNumeric:"tabular-nums",textShadow:`0 0 22px ${color}44`}}>{fmt2(elapsed)}</div>
          <div style={{marginBottom:16,width:"100%",display:"flex",justifyContent:"center"}}>
            <Hint color={color} icon="⚡">{t.splitRaceCtxSolving}</Hint>
          </div>
          <div style={{width:"100%",maxWidth:300}}>
            <CandyBtn color={color}>{t.splitRaceComplete}</CandyBtn>
          </div>
          <div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.tapAnywhere}</div>
        </div>
      )}

      {ph==="done"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:"100%"}}>
          {lastIsPb&&<Confetti/>}
          <div style={{marginBottom:10}}><Cube3D color={color} stageIdx={targetIdx}/></div>
          <div style={{textAlign:"center",borderRadius:22,padding:"14px 26px",marginBottom:16,animation:"pop .35s ease-out",
            background:PAL.card,boxShadow:`0 0 0 2px ${lastIsPb?PAL.gold:color}`}}>
            <div style={{fontSize:12.5,letterSpacing:2,color:PAL.textFaint,fontWeight:700,marginBottom:4}}>
              {SPLIT_STAGE_ICONS[targetIdx]} {labels[targetIdx]}
            </div>
            <div style={{fontWeight:800,fontSize:44,lineHeight:1.05,fontVariantNumeric:"tabular-nums",
              color:lastIsPb?PAL.gold:PAL.text}}>{fmt2(lastSplit)}</div>
            {lastIsPb&&<div style={{fontWeight:700,fontSize:14,color:PAL.gold,marginTop:6,animation:"wiggle .6s ease-in-out 3"}}>{t.splitRaceNewPB}</div>}
          </div>
          <div style={{display:"flex",gap:10,marginBottom:18}}>
            <StatChip label={t.drillPB} value={fmt2(stats[key]?.best)} color={color}/>
            <StatChip label={t.drillSessionReps} value={repCount} color={PAL.green}/>
            {avg5!=null&&<StatChip label={t.drillAvg5} value={fmt2(avg5)} color={PAL.blue}/>}
          </div>
          <div style={{width:"100%",maxWidth:340,marginBottom:18}}>
            <div style={{fontWeight:700,fontSize:13,color:PAL.textDim,marginBottom:8,textAlign:"left"}}>🏆 {t.drillRanking}</div>
            <div style={{background:PAL.card,border:`2px solid ${PAL.cardHi}`,borderRadius:18,padding:"6px 14px"}}>
              <DrillRanking times={times} color={color} t={t}/>
            </div>
          </div>
          <div style={{width:"100%",maxWidth:300,display:"flex",flexDirection:"column",gap:10}}>
            <CandyBtn onClick={newRep} color={color}>{t.drillNext}</CandyBtn>
            <GhostBtn onClick={onBack} color={PAL.textDim}>{t.splitRaceExit}</GhostBtn>
          </div>
          {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.spaceStart}</div>}
        </div>
      )}
    </div>
  );
}

function DuelScreen({ onBack, t, skin, full }){
  const wide = useWide();
  const S = SKINS[skin]; const sprites = S.sprites();
  const neon = skin==="sudoku";
  const wood = skin==="classic";
  const paper = skin==="monstro";
  const R = full ? 3 : 5;                 /* résolution complète : 3 manches */
  const DK = full ? "duelsolve" : "duel"; /* clé de progression */
  const [profs,setProfs] = useState(listProfiles);
  const [pick,setPick] = useState(true);
  const [idA,setIdA] = useState(()=>currentProfile().id);
  const [idB,setIdB] = useState(()=>{
    const l = listProfiles(), c = currentProfile().id;
    const autre = l.find(p=>p.id!==c);
    return autre ? autre.id : null;
  });
  const joueur = (id)=>profs.find(p=>p.id===id) || null;
  const nomA = joueur(idA) ? `${joueur(idA).emoji} ${joueur(idA).name}` : "J1";
  const nomB = joueur(idB) ? `${joueur(idB).emoji} ${joueur(idB).name}` : "J2";
  const [showRules,setShowRules] = useState(true);
  const [round,setRound] = useState(1);
  const [ph,setPh] = useState("ready");  // ready | count | playing | roundDone | over
  const [count,setCount] = useState(3);
  const [face,setFace] = useState(null);
  const [p1,setP1] = useState({d:false,v:null,pen:false});
  const [p2,setP2] = useState({d:false,v:null,pen:false});
  const [scores,setScores] = useState([]);
  const [ms,setMs] = useState(0);
  const startRef = useRef(0);
  const tick = useRef(null);
  useEffect(()=>()=>clearInterval(tick.current),[]);

  function go(){
    setCount(3); setPh("count");
    let c = 3;
    clearInterval(tick.current);
    tick.current = setInterval(()=>{
      c -= 1;
      if(c<=0){
        clearInterval(tick.current);
        setFace(S.gen()); setP1({d:false,v:null,pen:false}); setP2({d:false,v:null,pen:false});
        startRef.current = Date.now(); setMs(0); setPh("playing");
        tick.current = setInterval(()=>setMs(Date.now()-startRef.current), 47);
      } else setCount(c);
    }, 900);
  }
  const PEN = 30000;
  function done(who){
    const el = Date.now()-startRef.current;
    if(who===1&&!p1.d) setP1({d:true,v:el,pen:false});
    if(who===2&&!p2.d) setP2({d:true,v:el,pen:false});
  }
  function togglePen(who){
    if(who===1&&p1.d) setP1(p=>({...p,pen:!p.pen}));
    if(who===2&&p2.d) setP2(p=>({...p,pen:!p.pen}));
  }
  const eff = (p)=>p.v + (p.pen?PEN:0);
  useEffect(()=>{
    if(ph==="playing"&&p1.d&&p2.d){
      clearInterval(tick.current);
      setPh("roundDone");
    }
  },[p1,p2,ph]);
  /* Enregistre le duel dans la progression des deux joueurs */
  function majDuel(id, monTotal, advTotal, advNom){
    if(!id) return;
    saveProfileData(id, d=>{
      const sd = d[skin] || {};
      const st = sd[DK] || { best:null, games:0, wins:0, sessions:[] };
      st.games = (st.games||0)+1;
      if(monTotal < advTotal) st.wins = (st.wins||0)+1;
      if(st.best==null || monTotal < st.best) st.best = monTotal;
      st.sessions = [...(st.sessions||[]),
        { date:Date.now(), time:monTotal, won:monTotal<advTotal, opp:advNom }].slice(-50);
      sd[DK] = st; d[skin] = sd; return d;
    });
  }
  function next(){
    const toutes = [...scores, { p1:eff(p1), p2:eff(p2) }];
    setScores(toutes);
    if(round>=R){
      const tA = toutes.reduce((a,x)=>a+x.p1,0);
      const tB = toutes.reduce((a,x)=>a+x.p2,0);
      majDuel(idA, tA, tB, nomB);
      majDuel(idB, tB, tA, nomA);
      setPh("over");
    }
    else { setRound(r=>r+1); setPh("ready"); }
  }
  function reset(){ setRound(1); setScores([]); setPh("ready"); setShowRules(false); setProfs(listProfiles()); setPick(true); }
  const p1T = scores.reduce((a,s)=>a+s.p1,0);
  const p2T = scores.reduce((a,s)=>a+s.p2,0);
  const rw = ()=>{ if(!(p1.d&&p2.d)) return null;
    const a=eff(p1), b=eff(p2);
    return a<b?"J1":b<a?"J2":null; };

  if(pick) return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {neon&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:SUDO_BG}}/>}
      {wood&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #fffdf8 0%, #fbeed8 55%, #f3ddb8 100%)"}}/>}
      {paper&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #ffffff 0%, #eef1f4 55%, #dfe3e8 100%)"}}/>}
      <Header onBack={onBack} t={t} tone={paper?"paper":(wood?"wood":(neon?"neon":undefined))} color={paper?"#132a4d":(wood?"#4a3418":PAL.green)} bg={paper?"#ffffff":(wood?"#fbeed8":undefined)} border={paper?"#2a4570":(wood?"#c69c6d":undefined)} shadow={paper?"#2a4570":(wood?"#8a6539":undefined)} title={`⚔️ ${t.duel}`} sub={t.whoDuels}/>

      <div style={{fontSize:13,color:wood?"#8a6539":(paper?"#4a6a96":PAL.textDim),fontWeight:600,
        maxWidth:340,textAlign:"center",marginBottom:16,lineHeight:1.5}}>{t.duelSub2}</div>

      <div style={{width:"100%",maxWidth:wide?780:380,display:"flex",
        flexDirection:wide?"row":"column",gap:14,alignItems:"stretch"}}>
      {[{k:"a",label:t.playerOne,val:idA,set:setIdA,autre:idB,color:PAL.blue},
        {k:"b",label:t.playerTwo,val:idB,set:setIdB,autre:idA,color:PAL.pink}].map(col=>(
        <div key={col.k} style={{width:"100%",boxSizing:"border-box",flex:wide?1:undefined,marginBottom:wide?0:14,
          background:neon?"#1c1745":(wood?"#fffaf0":(paper?"#ffffff":PAL.card)),
          borderRadius:18,padding:"13px 13px 14px",
          boxShadow:`0 0 0 2px ${col.color}`}}>
          <div style={{fontWeight:800,fontSize:13,color:col.color,marginBottom:9,letterSpacing:.5}}>{col.label}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {profs.map(p=>{
              const actif = col.val===p.id;
              const prisAilleurs = col.autre===p.id;
              return (
                <button key={p.id} disabled={prisAilleurs}
                  onClick={()=>col.set(p.id)}
                  style={{display:"flex",alignItems:"center",gap:7,border:"none",borderRadius:999,
                    padding:"9px 13px",cursor:prisAilleurs?"default":"pointer",
                    opacity:prisAilleurs?.35:1,
                    background:actif?col.color:(wood?"#f3e3c8":(paper?"#eef2f7":(neon?"#2c2563":PAL.bg2))),
                    color:actif?"#ffffff":(wood?"#4a3418":(paper?"#132a4d":PAL.text)),
                    fontWeight:800,fontSize:13,fontFamily:"inherit"}}>
                  <span style={{fontSize:16}}>{p.emoji}</span>{p.name}
                </button>
              );
            })}
            <button onClick={()=>{
                const nb = profs.length+1;
                const id = addProfile(`${t.playerOne.split(" ")[0]} ${nb}`, PROFILE_EMOJIS[nb%PROFILE_EMOJIS.length], false);
                const liste = listProfiles(); setProfs(liste); col.set(id);
              }}
              style={{border:"none",borderRadius:999,padding:"9px 13px",cursor:"pointer",
                background:"transparent",fontWeight:800,fontSize:13,fontFamily:"inherit",
                color:wood?"#8a6539":(paper?"#4a6a96":PAL.textDim),
                boxShadow:`0 0 0 2px ${wood?"#e6d3b0":(paper?"#c4d6e8":PAL.cardHi)}`}}>
              ＋ {t.addProfile}
            </button>
          </div>
        </div>
      ))}
      </div>

      <div style={{marginTop:6,width:"100%",maxWidth:300}}>
        <CandyBtn onClick={()=>{ if(idA&&idB&&idA!==idB) setPick(false); }}
          color={paper?"#ffffff":PAL.green} ring={paper?"#132a4d":undefined}>{t.startDuel}</CandyBtn>
      </div>
    </div>
  );

  if(showRules) return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {neon&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:SUDO_BG}}/>}
      {wood&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #fffdf8 0%, #fbeed8 55%, #f3ddb8 100%)"}}/>}
      {paper&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #ffffff 0%, #eef1f4 55%, #dfe3e8 100%)"}}/>}
      <Header onBack={onBack} t={t} tone={paper?"paper":(wood?"wood":(neon?"neon":undefined))} color={paper?"#132a4d":(wood?"#4a3418":PAL.green)} bg={paper?"#ffffff":(wood?"#fbeed8":undefined)} border={paper?"#2a4570":(wood?"#c69c6d":undefined)} shadow={paper?"#2a4570":(wood?"#8a6539":undefined)} title={`⚔️ ${t.duel}`}/>
      <div style={{background:PAL.card,borderRadius:20,padding:"20px 18px",maxWidth:340,width:"100%",boxShadow:`0 0 0 2px ${PAL.gold}`}}>
        {(full?t.duelSolveRules:t.duelRules).map((r,i,arr)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:i<arr.length-1?12:0}}>
            <span style={{width:28,height:28,borderRadius:"50%",background:PAL.green,color:"#1a1228",fontWeight:700,fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</span>
            <span style={{fontSize:16,color:"#ffffff",fontWeight:600,lineHeight:1.5}}>{r}</span>
          </div>
        ))}
      </div>
      <div style={{marginTop:20,width:"100%",maxWidth:300}}><CandyBtn onClick={()=>setShowRules(false)} color={paper?"#ffffff":PAL.green} ring={paper?"#132a4d":undefined}>{t.go}</CandyBtn></div>
    </div>
  );

  if(ph==="over") return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {neon&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:SUDO_BG}}/>}
      {wood&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #fffdf8 0%, #fbeed8 55%, #f3ddb8 100%)"}}/>}
      {paper&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #ffffff 0%, #eef1f4 55%, #dfe3e8 100%)"}}/>}
      <Confetti/>
      <Header onBack={onBack} t={t} tone={paper?"paper":(wood?"wood":(neon?"neon":undefined))} color={paper?"#132a4d":(wood?"#4a3418":PAL.green)} bg={paper?"#ffffff":(wood?"#fbeed8":undefined)} border={paper?"#2a4570":(wood?"#c69c6d":undefined)} shadow={paper?"#2a4570":(wood?"#8a6539":undefined)} title={t.finalScore}/>
      <div style={{fontWeight:700,fontSize:30,color:PAL.gold,margin:"10px 0 18px",animation:"pop .4s ease-out"}}>
        {p1T<p2T?`🏆 ${nomA} ${t.wins}`:p2T<p1T?`🏆 ${nomB} ${t.wins}`:t.tie}
      </div>
      <div style={{background:PAL.card,borderRadius:18,padding:16,width:"100%",maxWidth:320}}>
        {scores.map((s,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 4px",fontSize:14,fontWeight:600,color:PAL.textDim}}>
            <span>{t.round} {i+1}</span>
            <span style={{color:s.p1<s.p2?PAL.gold:PAL.text}}>{fmt(s.p1)}</span>
            <span style={{color:s.p2<s.p1?PAL.gold:PAL.text}}>{fmt(s.p2)}</span>
          </div>
        ))}
        <div style={{display:"flex",justifyContent:"space-between",padding:"10px 4px 2px",fontSize:15,fontWeight:700,color:PAL.text,borderTop:`2px solid ${PAL.cardHi}`,marginTop:6}}>
          <span style={{color:PAL.textFaint,fontSize:12.5}}>{t.total}</span>
          <span style={{color:p1T<p2T?PAL.gold:PAL.text}}>{fmt(p1T)}</span>
          <span style={{color:p2T<p1T?PAL.gold:PAL.text}}>{fmt(p2T)}</span>
        </div>
      </div>
      <div style={{marginTop:20,width:"100%",maxWidth:300,display:"flex",flexDirection:"column",gap:10}}>
        <CandyBtn onClick={reset} color={paper?"#ffffff":PAL.green} ring={paper?"#132a4d":undefined}>{t.revenge}</CandyBtn>
        <GhostBtn onClick={onBack}>{t.menu}</GhostBtn>
      </div>
    </div>
  );

  if(ph==="count") return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {neon&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:SUDO_BG}}/>}
      {wood&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #fffdf8 0%, #fbeed8 55%, #f3ddb8 100%)"}}/>}
      {paper&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #ffffff 0%, #eef1f4 55%, #dfe3e8 100%)"}}/>}
      <div style={{fontWeight:700,fontSize:120,color:PAL.green,animation:"pop .3s ease-out",textShadow:`0 0 40px ${PAL.green}66`}}>{count}</div>
    </div>
  );

  if(ph==="playing"||ph==="roundDone"){
    const sz = wide
      ? Math.min(window.innerWidth-320, window.innerHeight-260, 340)
      : Math.min(window.innerWidth-70, window.innerHeight-390, 310);
    /* L'écran est coupé en deux dans la longueur : moitié gauche bleue (joueur 1),
       moitié droite rose (joueur 2). Toute la moitié est le bouton « J'ai fini ».
       Le chrono, la face et les commandes flottent au milieu. */
    const half = (n,p,col,nom,side)=>{
      const dn=!!p.d;
      return (
        <button onClick={()=>dn?togglePen(n):done(n)} disabled={!dn&&ph!=="playing"}
          style={{position:"fixed",top:0,bottom:0,[side]:0,width:"50%",border:"none",margin:0,padding:"0 10px 34px",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",fontFamily:"inherit",
            background:dn
              ? `linear-gradient(180deg,${shade(col,-95)},${shade(col,-125)})`
              : `linear-gradient(180deg,${shade(col,45)} 0%,${col} 55%,${shade(col,-35)} 100%)`,
            boxShadow:side==="left"?"inset -3px 0 0 rgba(0,0,0,.25)":"inset 3px 0 0 rgba(255,255,255,.18)",
            transition:"background .25s"}}>
          <div style={{fontSize:13,fontWeight:800,opacity:.8,color:dn?"#fff":"#1a1228",maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
            {nom}{p.pen?" · 😈+30s":""}</div>
          <div style={{fontSize:dn?30:24,fontWeight:800,letterSpacing:.5,marginTop:4,color:dn?(p.pen?PAL.red:col):"#1a1228",fontVariantNumeric:"tabular-nums"}}>
            {dn?fmt(eff(p)):t.iDone}</div>
          {!dn&&<div style={{fontSize:12.5,fontWeight:700,color:"#1a1228",opacity:.6,marginTop:3}}>👆 {t.tapHalf}</div>}
        </button>
      );
    };
    return (
      <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
        {half(1,p1,PAL.blue,nomA,"left")}
        {half(2,p2,PAL.pink,nomB,"right")}
        <div style={{position:"fixed",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
          padding:"14px 14px 120px",pointerEvents:"none",zIndex:2}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"14px 14px 12px",borderRadius:24,
            background:"rgba(20,16,48,.62)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",boxShadow:"0 10px 30px rgba(0,0,0,.35)",maxWidth:"92%"}}>
            <div style={{fontWeight:700,fontSize:42,color:PAL.green,lineHeight:1,fontVariantNumeric:"tabular-nums",textShadow:`0 0 20px ${PAL.green}44`}}>{fmt(ms)}</div>
            {full
              ? <SkinSpinCube skin={skin} size={Math.min(sz*.55,140)} glow={PAL.green}/>
              : <CubeFace cells={face} size={Math.min(sz,280)} glow={neon?SKINS.sudoku.color:(wood?"#c69c6d":(ph==="playing"?PAL.green:null))} sprites={sprites} dark={neon} light={wood}/>}
            {ph==="roundDone"&&<div style={{fontSize:12.5,fontWeight:700,color:PAL.gold,textAlign:"center",maxWidth:260}}>🔍 {t.ctxDuelDone}</div>}
            <div style={{display:"flex",alignItems:"center",gap:12,pointerEvents:"auto"}}>
              <GhostBtn onClick={onBack} color={PAL.green}>✕</GhostBtn>
              <span style={{fontWeight:700,fontSize:14,color:PAL.green,letterSpacing:1}}>⚔️ {t.round} {round}/{R}</span>
              {ph==="roundDone"&&(
                <>
                  <span style={{fontWeight:700,fontSize:14,color:PAL.gold}}>{rw()?`🏆 ${rw()} ${t.wins}`:t.tie}</span>
                  <CandyBtn small onClick={next} color={PAL.green}>{round>=R?"🏁":"→"}</CandyBtn>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} tone={paper?"paper":(wood?"wood":(neon?"neon":undefined))} color={paper?"#132a4d":(wood?"#4a3418":PAL.green)} bg={paper?"#ffffff":(wood?"#fbeed8":undefined)} border={paper?"#2a4570":(wood?"#c69c6d":undefined)} shadow={paper?"#2a4570":(wood?"#8a6539":undefined)} title={`⚔️ ${t.round} ${round}/${R}`}/>
      {ph==="ready"&&(
        <>
          <div style={{marginTop:22,marginBottom:14,width:"100%",display:"flex",justifyContent:"center"}}>
            <Hint color={PAL.green} icon="🔀">{t.ctxDuelReady}</Hint>
          </div>
          <div style={{width:"100%",maxWidth:300}}><CandyBtn onClick={go} color={paper?"#ffffff":PAL.green} ring={paper?"#132a4d":undefined}>{t.go}</CandyBtn></div>
        </>
      )}
    </div>
  );
}


const EINSTEIN_TILES = [EINSTEIN_TILES_0,EINSTEIN_TILES_1,EINSTEIN_TILES_2,EINSTEIN_TILES_3,EINSTEIN_TILES_4,EINSTEIN_TILES_5,EINSTEIN_TILES_6,EINSTEIN_TILES_7,EINSTEIN_TILES_8];

const CURIE_TILES = [CURIE_TILES_0,CURIE_TILES_1,CURIE_TILES_2,CURIE_TILES_3,CURIE_TILES_4,CURIE_TILES_5,CURIE_TILES_6,CURIE_TILES_7,CURIE_TILES_8];

const TESLA_TILES = [TESLA_TILES_0,TESLA_TILES_1,TESLA_TILES_2,TESLA_TILES_3,TESLA_TILES_4,TESLA_TILES_5,TESLA_TILES_6,TESLA_TILES_7,TESLA_TILES_8];

const NEWTON_TILES = [NEWTON_TILES_0,NEWTON_TILES_1,NEWTON_TILES_2,NEWTON_TILES_3,NEWTON_TILES_4,NEWTON_TILES_5,NEWTON_TILES_6,NEWTON_TILES_7,NEWTON_TILES_8];

const DARWIN_TILES = [DARWIN_TILES_0,DARWIN_TILES_1,DARWIN_TILES_2,DARWIN_TILES_3,DARWIN_TILES_4,DARWIN_TILES_5,DARWIN_TILES_6,DARWIN_TILES_7,DARWIN_TILES_8];

const GALILEE_TILES = [GALILEE_TILES_0,GALILEE_TILES_1,GALILEE_TILES_2,GALILEE_TILES_3,GALILEE_TILES_4,GALILEE_TILES_5,GALILEE_TILES_6,GALILEE_TILES_7,GALILEE_TILES_8];
const RAPANUI_TILES = [RAPANUI_TILES_0,RAPANUI_TILES_1,RAPANUI_TILES_2,RAPANUI_TILES_3,RAPANUI_TILES_4,RAPANUI_TILES_5,RAPANUI_TILES_6,RAPANUI_TILES_7,RAPANUI_TILES_8];
const MAYA_TILES = [MAYA_TILES_0,MAYA_TILES_1,MAYA_TILES_2,MAYA_TILES_3,MAYA_TILES_4,MAYA_TILES_5,MAYA_TILES_6,MAYA_TILES_7,MAYA_TILES_8];
const ROME_TILES = [ROME_TILES_0,ROME_TILES_1,ROME_TILES_2,ROME_TILES_3,ROME_TILES_4,ROME_TILES_5,ROME_TILES_6,ROME_TILES_7,ROME_TILES_8];
const EGYPT_TILES = [EGYPT_TILES_0,EGYPT_TILES_1,EGYPT_TILES_2,EGYPT_TILES_3,EGYPT_TILES_4,EGYPT_TILES_5,EGYPT_TILES_6,EGYPT_TILES_7,EGYPT_TILES_8];
const MESO_TILES = [MESO_TILES_0,MESO_TILES_1,MESO_TILES_2,MESO_TILES_3,MESO_TILES_4,MESO_TILES_5,MESO_TILES_6,MESO_TILES_7,MESO_TILES_8];
const CHINA_TILES = [CHINA_TILES_0,CHINA_TILES_1,CHINA_TILES_2,CHINA_TILES_3,CHINA_TILES_4,CHINA_TILES_5,CHINA_TILES_6,CHINA_TILES_7,CHINA_TILES_8];

/* ═══ LE COFFRET DES SCIENTIFIQUES — 6 faces, 6 génies, 8 symboles chacun ═══ */
/* Traductions des fiches Scientifiques / Civilisations (le français reste la version d'origine) */
const DISC_TR = { en:{"einstein":{"name":"Albert Einstein","tag":"Relativity · Modern physics","bio":{"birth":"14 March 1879 in Ulm, Germany","death":"18 April 1955 in Princeton, USA","path":"While working at the patent office in Bern, he published several papers in 1905 that turned physics upside down. A professor in Zurich, Prague and then Berlin, he fled Nazi Germany in 1933 for Princeton, where he ended his career.","vision":"He believed in the simplicity and harmony of the laws of nature, and stood up for peace and the responsible use of science."},"bioKid":{"birth":"Born on 14 March 1879 in Germany.","death":"Died on 18 April 1955 in the USA.","path":"He first worked in an office, then became a great scientist, famous all over the world.","vision":"He thought science should be simple and help bring peace to the world."},"items":[{"t":"The discovery of einsteinium","d":"This element is named after Albert Einstein, even though he did not discover it. It was named in his honour because of how important his work was for modern physics. Einsteinium, atomic number 99, was identified in 1952 in the debris of a thermonuclear explosion.","dKid":"A chemical element is named after Einstein to honour him! It was discovered after a very powerful explosion."},{"t":"The special theory of relativity","d":"Published in 1905, it deeply changed our understanding of space and time. It shows that space and time are linked, and that how we measure them depends on the observer's motion. When an object moves close to the speed of light, time passes more slowly for it and lengths shrink in the direction of motion. This theory also led to the famous relation between mass and energy: E = mc².","dKid":"Einstein showed that time doesn't always pass at the same speed. The faster you go, the slower time goes!"},{"t":"Einstein's scientific works","d":"Albert Einstein wrote many major scientific papers, as well as several books and lecture collections about relativity and other big ideas in physics. One of his best-known titles is The Meaning of Relativity. These publications helped spread his ideas about space-time, energy, light and the structure of the universe.","dKid":"Einstein wrote lots of books to explain his ideas about space, time and light."},{"t":"The mass–energy equation","d":"The famous formula E = mc² expresses the equivalence of mass and energy. It means that a small amount of mass can be turned into a huge amount of energy. This relation is key to understanding nuclear energy and how stars work.","dKid":"His formula E = mc² says that a tiny bit of matter can give an enormous amount of energy."},{"t":"General relativity and curved space-time","d":"Published in 1915, it describes gravity as the curvature of space-time caused by mass and energy. Massive objects like stars and planets bend space-time around them, and this curvature affects how other bodies move. This theory was a decisive step in our understanding of the universe.","dKid":"Einstein explained that very heavy things like stars bend space around them, a bit like a ball on a trampoline."},{"t":"Time dilation","d":"The theory of relativity predicts that time does not pass at the same rate depending on speed or the strength of gravity. Someone travelling close to the speed of light, or standing near a very massive object, would see their time pass more slowly than someone in ordinary conditions.","dKid":"If you travel really, really fast, time passes more slowly for you than for the people who stayed on Earth!"},{"t":"Explaining the photoelectric effect","d":"In 1905, Einstein gave a decisive explanation of the photoelectric effect by suggesting that light is made of quanta of energy, now called photons. He showed that each photon carries a precise amount of energy, which explains why some materials give off electrons when light shines on them. This work earned him the Nobel Prize in Physics in 1921.","dKid":"Einstein discovered that light is made of tiny packets of energy called photons. This idea won him a Nobel Prize."},{"t":"Brownian motion","d":"In 1905, Einstein gave a theoretical explanation of the random movement of tiny particles floating in a fluid. He showed that it comes from endless collisions with the fluid's molecules. His work was important proof that atoms and molecules exist, and it played a major role in the atomic theory of matter.","dKid":"Einstein explained why tiny particles keep jiggling in water: they're being bumped by invisible atoms."}]},"curie":{"name":"Marie Curie","tag":"Radioactivity · Two Nobel Prizes","bio":{"birth":"7 November 1867 in Warsaw, Poland","death":"4 July 1934 in Haute-Savoie, France","path":"She came to study in Paris and became the first woman professor at the Sorbonne. With Pierre Curie, she discovered polonium and radium, then founded the Radium Institute.","vision":"She wanted science to serve humanity and research to be open to women, and proved it by equipping mobile X-ray units during the war."},"bioKid":{"birth":"Born on 7 November 1867 in Poland.","death":"Died on 4 July 1934 in France.","path":"She came to study in Paris and became a famous scientist who discovered two new chemical elements.","vision":"She wanted science to help everyone, girls and boys alike."},"items":[{"t":"The laboratory flask","d":"It stands for her pioneering research on radioactivity. With Pierre Curie, she carried out many experiments on radioactive substances that led to the discovery of polonium and radium in 1898. This object stands for the long hours of work, the scientific rigour and the hard conditions she worked in. Some objects and papers from her laboratory are still radioactive today.","dKid":"This flask reminds us of the long hours Marie Curie spent doing experiments in her lab."},{"t":"The discovery of radium","d":"Marie Curie discovered radium with Pierre Curie in 1898 while studying radioactive substances. The couple developed ways to separate it from uranium ores, which made it possible to identify and study the element. Radium played a major role in research on radioactivity and was later used in medicine, before its dangers were properly understood.","dKid":"Marie and Pierre Curie discovered radium in 1898, an element that glows and is radioactive."},{"t":"The discovery of polonium","d":"Marie Curie identified polonium with Pierre Curie in 1898 during her work on radioactive substances. She chose the name to honour her home country, Poland. This discovery strengthened the idea that radioactivity is a property of the atom itself, not just the result of a chemical reaction.","dKid":"Marie Curie discovered polonium and named it after her home country, Poland."},{"t":"Radioactivity","d":"Marie Curie played a key role in the study of radioactivity at the end of the 1890s. The phenomenon was first observed by Henri Becquerel in 1896, but Marie Curie studied it systematically and coined the word radioactivity. Her work deeply changed our understanding of matter by showing that the atom was not indivisible, as people believed.","dKid":"Marie Curie studied radioactivity, an invisible energy given off by some elements. She even invented the word!"},{"t":"The microscope","d":"The microscope can stand for Marie Curie's precision and scientific rigour. However, it is not one of the objects most directly linked to her discoveries about radioactivity. To show her work more faithfully, it is usually better to feature her lab instruments, samples, notebooks or the equipment used to study radioactive substances.","dKid":"The microscope reminds us how precise Marie Curie was, even if it's not the object most linked to her discoveries."},{"t":"The Bunsen burner","d":"The Bunsen burner is a believable symbol of Marie Curie's lab work, because this kind of tool was widely used in chemistry to heat substances and carry out separations. It is better presented as a symbol of experimental lab work than as one of her own iconic objects.","dKid":"This tool was used to heat things in her lab, like all chemists did at the time."},{"t":"The Nobel Prizes","d":"Marie Curie received two Nobel Prizes. In 1903 she shared the Nobel Prize in Physics with Pierre Curie and Henri Becquerel for their work on radiation. In 1911 she received the Nobel Prize in Chemistry for discovering polonium and radium, isolating radium and studying its compounds. She is the only woman to have won two Nobel Prizes, and the only person to have won them in two different sciences.","dKid":"Marie Curie won two Nobel Prizes, one in physics and one in chemistry. She's the only person in the world to do that in two different sciences!"},{"t":"The X-ray cars","d":"During the First World War, Marie Curie had mobile X-ray cars fitted out to bring X-rays as close as possible to the front lines. Later nicknamed the “little Curies”, these vehicles helped treat the wounded by letting surgeons quickly find bullets and internal injuries. They show Marie Curie's commitment to science, and also to wartime medicine.","dKid":"During the war, Marie Curie invented cars with X-ray machines to help treat injured soldiers."}]},"tesla":{"name":"Nikola Tesla","tag":"Electricity · Alternating current","bio":{"birth":"10 July 1856 in Smiljan, Austrian Empire","death":"7 January 1943 in New York, USA","path":"An engineer who emigrated to the USA, he worked briefly for Edison before developing the alternating current system on his own and filing hundreds of patents.","vision":"A visionary, he dreamed of wireless energy for everyone and believed technology could set humanity free."},"bioKid":{"birth":"Born on 10 July 1856 in Europe.","death":"Died on 7 January 1943 in the USA.","path":"He invented lots of electrical machines that we still use today.","vision":"He dreamed of bringing free electricity to everyone, all over the world."},"items":[{"t":"The numbers 3, 6 and 9","d":"Nikola Tesla gave special importance to the numbers 3, 6 and 9. He saw them as almost mystical, believing they revealed basic patterns of the universe. This idea belongs more to his personal philosophy than to a proven scientific theory. Even so, it still intrigues people and fuels many discussions about his personality.","dKid":"Tesla loved the numbers 3, 6 and 9. He thought they hid secrets about the universe."},{"t":"Alternating current","d":"Alternating current is an electric current whose direction changes regularly. Unlike direct current, it swings back and forth, which makes it possible to carry electricity efficiently over long distances. This principle is at the heart of modern power grids and of Nikola Tesla's great breakthroughs.","dKid":"It's an electric current that changes direction very often. It lets electricity travel very far, all the way to your home!"},{"t":"Wardenclyffe Tower","d":"Nikola Tesla was very interested in sending energy and information without wires. Wardenclyffe Tower was built to test wireless transmission over long distances. Although the project was never finished or used as Tesla hoped, it shows how bold his vision was and how much he wanted to change communications and access to energy.","dKid":"Tesla wanted to build a giant tower to send energy without wires all over the world. The project was never finished."},{"t":"Tesla's pigeons","d":"Late in life, in New York, Nikola Tesla spent much of his time and money on pigeons. He fed them every day in the parks, took some into his hotel room and cared for injured ones. He spoke of being deeply attached to one white dove, and said that when she died he felt his work was finished. This pigeon recalls the solitary, sensitive and endearing side of this genius of electricity.","dKid":"Tesla loved pigeons! In New York he fed them every day and looked after injured ones, sometimes in his hotel room."},{"t":"The Tesla coil","d":"The Tesla coil is a resonant transformer circuit invented in 1891. It produces electricity at very high voltage, high frequency and low current. Tesla used it in his research on electrical resonance, high-frequency discharges and wireless transmission. Today it is mostly used in science demonstrations, experiments and some electronics and radio devices.","dKid":"This machine makes big electric sparks! It's still used today for fun experiments."},{"t":"The electric motor","d":"At the end of the 1880s, Tesla developed an alternating-current motor based on a rotating magnetic field. It turned electrical energy into motion more efficiently and reliably than many earlier models. His invention was hugely important for industrial machines, household appliances and many modern devices.","dKid":"Tesla invented a motor that runs on alternating current, an invention found in lots of machines today."},{"t":"Radio signals","d":"Nikola Tesla was one of the pioneers of wireless transmission. His experiments showed that signals could be sent over a distance without wires, helping to develop radio technology. Even though the invention of radio was later debated and credited to several people, Tesla's work played an important role in modern radio communication.","dKid":"Tesla did experiments to send messages without wires, years before radio was invented."},{"t":"The rotating magnetic field","d":"Discovered by Tesla in 1882, it played a fundamental role in the development of alternating current. A rotating magnetic field is created when alternating currents flow through several suitably arranged coils, producing a field that turns in space. This principle is the basis of modern electric motors and many power systems.","dKid":"Tesla found out how to make a magnetic field spin, a key idea for his electric motors."}]},"newton":{"name":"Isaac Newton","tag":"Gravity · Classical mechanics","bio":{"birth":"4 January 1643 in Woolsthorpe, England","death":"31 March 1727 in London, England","path":"A professor at Cambridge, he published the Principia Mathematica in 1687, later became Master of the Royal Mint and President of the Royal Society.","vision":"He believed the universe obeys universal mathematical laws that are rational and within reach of human reason."},"bioKid":{"birth":"Born on 4 January 1643 in England.","death":"Died on 31 March 1727 in London.","path":"He wrote a very important book that explains how things move in the universe.","vision":"He thought everything in the universe follows rules we can understand with maths."},"items":[{"t":"The newton, unit of force","d":"The newton, symbol N, is the unit of force in the International System of Units. It is named after Isaac Newton to honour his work on the laws of motion. One newton is the force needed to accelerate a mass of 1 kilogram by 1 metre per second squared. It is used in physics, engineering and many force calculations.","dKid":"The unit used to measure force, the newton, is named after him to honour him."},{"t":"The apple, symbol of discovery","d":"The apple has become the most famous symbol linked to Isaac Newton. According to tradition, watching an apple fall from a tree set him thinking about gravity. Even if the story is partly legend, it captures Newton's scientific spirit well: observing a simple event to find a universal law. Since then, the apple has stood for curiosity, observation and scientific discovery.","dKid":"Legend says an apple fell on Newton's head and gave him the idea of gravity!"},{"t":"The prism experiments","d":"In the 1660s, Newton carried out experiments with prisms to study light. By passing sunlight through a prism, he showed that it splits into several colours, forming the visible spectrum. He concluded that white light is made of all these colours. His work played a major role in the development of optics.","dKid":"Newton shone a beam of light through a prism and found that it contains all the colours of the rainbow."},{"t":"Calculus","d":"At the end of the 17th century, Newton developed a mathematical method now called calculus, which includes differential and integral calculus. It is used to study change, speeds, curves, areas and motion. Newton used it to deepen his work on mechanics, gravity and the motion of the planets. Calculus later became a fundamental tool in mathematics, physics and engineering.","dKid":"Newton invented a new way of doing maths to study movement and change."},{"t":"The force formula","d":"Newton stated a basic law of mechanics, often summed up as F = m × a, where F is force, m is mass and a is acceleration. It says that a force applied to an object causes an acceleration that depends on its mass. It is Newton's second law of motion and one of the foundations of classical physics.","dKid":"Newton found a formula that explains how a force makes things move."},{"t":"Universal gravitation","d":"In the 17th century, Newton formulated the law of universal gravitation. He showed that all bodies attract each other through a force called gravity. This force explains both why objects fall on Earth and how the planets move around the Sun. His work laid an essential foundation for classical physics and modern astronomy.","dKid":"Newton explained why things fall to the ground and why the Moon goes around the Earth: it's gravity!"},{"t":"Newton's cradle","d":"Newton's cradle is a famous object that shows how momentum and energy are passed on during collisions. Although it is named after him in honour of his work on mechanics, Isaac Newton did not invent it himself. It makes some principles of the laws of motion and the conservation of energy easy to see.","dKid":"This toy with balls that clack together shows how energy passes from one object to another."},{"t":"Newton's telescope","d":"In 1668, Newton designed a reflecting telescope that used a mirror instead of lenses to gather and focus light. This reduced the colour blurring seen in some lens telescopes. Newton's telescope was an important step in the history of astronomy and inspired many modern observing instruments.","dKid":"Newton invented a telescope with mirrors that worked better than the old telescopes with lenses."}]},"darwin":{"name":"Charles Darwin","tag":"Evolution · Natural selection","bio":{"birth":"12 February 1809 in Shrewsbury, England","death":"19 April 1882 in Downe, England","path":"A naturalist, he spent five years aboard HMS Beagle, then more than twenty years refining his theory before publishing On the Origin of Species in 1859.","vision":"He believed all species share common ancestors and evolve by natural selection, based on patient and careful observation of living things."},"bioKid":{"birth":"Born on 12 February 1809 in England.","death":"Died on 19 April 1882 in England.","path":"He sailed around the world to observe animals, then wrote a famous book about evolution.","vision":"He thought all living things are cousins and slowly change over time."},"items":[{"t":"The tree of life","d":"The tree of life is an image Charles Darwin used to show how living things are related. It shows that species share common ancestors and branch out over time into many lineages. It illustrates the idea of “descent with modification”, at the heart of Darwin's thinking on evolution.","dKid":"Darwin drew a tree to show how all species are linked, like one big family."},{"t":"The Darwin fish","d":"The “Darwin fish” is a modern symbol linked to the theory of evolution. It takes the well-known stylised fish (the ichthys) and adds little legs, as if a fish were leaving the water to walk on dry land. It appeared in the United States in the 1980s and recalls that the first land vertebrates descend from water animals. It wasn't drawn by Darwin himself; it's an emblem often used to stand for evolution, science and critical thinking.","dKid":"A fish with legs! It reminds us that, a very long time ago, some animals left the water to live on land."},{"t":"Studying fossils","d":"Darwin studied fossils to better understand the history of life on Earth. Fossils, the remains or traces of ancient living things preserved in rock, showed him that many species existed before today's forms. Studying them strengthened the idea that living things change over time, with some species dying out while others gradually transform.","dKid":"Darwin studied fossils to understand how animals changed over millions of years."},{"t":"The march of evolution","d":"This line of figures slowly standing up straight, from ape to human, is one of the most famous images linked to Darwin. In The Descent of Man (1871), he argued that humans share common ancestors with the great apes and are themselves the product of natural selection. The drawing popularised in 1965 as the “March of Progress” is a big simplification, though: evolution isn't a queue in a straight line but a tree with many branches, and humans don't descend from today's apes.","dKid":"This drawing shows that humans and great apes have ancestors in common, following Darwin's ideas. In reality, evolution looks more like a tree than a queue!"},{"t":"On the Origin of Species","d":"Published in 1859, it is Charles Darwin's most famous book. In it he sets out his theory of evolution by natural selection, based on many observations of animals, plants, fossils and where living things are found. The book deeply changed biology and remains one of the founding texts of modern science.","dKid":"In his best-known book, Darwin explains how species slowly change thanks to natural selection."},{"t":"Extinction, a natural process","d":"Darwin saw extinction as a natural part of the history of life. He showed that some species disappear when conditions change or when they are less well adapted to their environment than others. Extinction is part of the general process by which life changes over time, alongside the appearance of new forms of life.","dKid":"Darwin understood that some species disappear naturally, while others appear and take their place."},{"t":"HMS Beagle","d":"HMS Beagle is the ship Charles Darwin sailed on from 1831 to 1836. During the voyage he observed many landscapes, fossils, plants and animals, especially in South America and the Galápagos Islands. These observations shaped his thinking and played a major role in developing his ideas on evolution.","dKid":"Darwin spent five years sailing around the world on this ship, observing lots of different animals and plants."},{"t":"Observing nature","d":"Darwin devoted much of his work to carefully observing animals, plants and their variations. By comparing species, their shapes and their adaptations, he gradually understood that life changes over time. This careful observation of nature led him to his theory of evolution by natural selection.","dKid":"Darwin spent hours patiently watching animals and plants to understand how they live."}]},"galilee":{"name":"Galileo Galilei","tag":"Astronomy · Experimental method","bio":{"birth":"15 February 1564 in Pisa, Italy","death":"8 January 1642 in Arcetri, near Florence, Italy","path":"A mathematics professor in Pisa and then Padua, he improved the telescope and made discoveries that supported the Sun-centred model, which led to his trial by the Inquisition in 1633.","vision":"A pioneer of the scientific method, he believed nature is written in the language of mathematics and defended truth through observation, despite the beliefs of his time."},"bioKid":{"birth":"Born on 15 February 1564 in Italy.","death":"Died on 8 January 1642 in Italy.","path":"He improved the telescope to look at the sky and made great discoveries about stars and planets.","vision":"He thought you had to observe and do experiments to understand the world, even if it upset some people."},"items":[{"t":"Jupiter's four moons","d":"In 1610, Galileo discovered Jupiter's four largest moons, now called the Galilean moons: Io, Europa, Ganymede and Callisto. This was a crucial observation, because it proved that some bodies could orbit a planet other than the Earth.","dKid":"Galileo discovered four big moons going around Jupiter. Today we call them the Galilean moons!"},{"t":"Galileo's compass","d":"Galileo designed and improved a geometric and military compass, a calculating instrument used to measure, draw and do various calculations useful in mathematics, artillery and navigation. It was a versatile mathematical instrument, not just an improved direction compass.","dKid":"Galileo invented a compass that helps with maths and military calculations."},{"t":"Observing Saturn's rings","d":"Galileo was the first to observe Saturn through a telescope in 1610, but his instrument couldn't show the rings clearly. At first he thought he saw two “companions” on either side of the planet. Later, astronomers understood that these were actually Saturn's rings.","dKid":"Galileo saw the first signs of Saturn's rings without quite understanding what he was looking at."},{"t":"Galileo's telescope","d":"In 1609, Galileo greatly improved the telescope, though he did not invent it. His instruments, which could magnify up to about 20 times, let him observe the Moon, Jupiter and other bodies more closely. This technical improvement was decisive for his great astronomical discoveries.","dKid":"Galileo improved the telescope to see the sky up close, discovering lots of things nobody had seen before."},{"t":"The thermoscope","d":"Galileo is usually linked to a thermoscope, an early 17th-century instrument seen as an ancestor of the thermometer. It could show changes in temperature, but without giving an exact reading in numbers like a modern thermometer.","dKid":"Galileo invented one of the first devices to show changes in temperature."},{"t":"Galileo's microscope","d":"Galileo is also linked to an early microscope from the beginning of the 17th century. It was very simple compared with modern microscopes, but it took part in the beginnings of magnified observation of small things. So he designed or used an early microscope, not a microscope in today's sense.","dKid":"Galileo also put together a microscope to look at tiny things you can't see with your eyes alone."},{"t":"Falling bodies and acceleration","d":"Galileo transformed the study of motion by showing that freely falling bodies speed up at a constant rate, if air resistance is ignored. His experiments and reasoning, especially with inclined planes, disproved the old idea that heavier objects naturally fall faster than lighter ones.","dKid":"Galileo showed that all objects fall at the same speed, whether they're heavy or light!"},{"t":"Observing the Moon","d":"Using the telescope he had improved, Galileo observed the Moon in unprecedented detail in the early 17th century. He showed that its surface was not smooth and perfect, but covered with mountains, shadows and craters. This discovery challenged the old idea of a perfect, unchanging sky and was a major step in the history of astronomy.","dKid":"Thanks to his telescope, Galileo saw that the Moon has mountains and craters and isn't perfectly smooth."}]},"rapanui":{"name":"Rapa Nui (Easter Island)","tag":"Moai statues · Polynesian culture","bio":{"birth":"Around the 8th–12th century, by Polynesian navigators who settled on the most isolated island in the Pacific.","death":"From the 17th century, deforestation and exhausted resources led to an ecological and social collapse, made worse by the first European contacts from 1722.","path":"This isolated Polynesian society carved nearly 900 giant moai statues from volcanic rock, standing them facing inland to watch over the living.","vision":"The Rapa Nui believed that mana, a spiritual force, lived in the moai and protected their community through the ancestors they represented."},"bioKid":{"birth":"People from other Pacific islands arrived about 1,000 years ago.","death":"The islanders cut down too many trees, which made life on the island very hard.","path":"They carved almost 900 huge stone statues called moai, facing the inside of the island.","vision":"They believed the moai had a special power called mana that protected the people."},"items":[{"t":"Reimiro","d":"This crescent-shaped ornament was worn around the neck by high-ranking Rapa Nui men. Often carved from wood, it stood for authority; its curved shape recalls a canoe, while the heads at each end connect to the world of the ancestors.","dKid":"This crescent-moon jewel was worn around the neck. It showed you were an important chief."},{"t":"Manu Piri","d":"This symbol shows two birds joined together, often linked to love and the union of two people. It was used to mark a friendship and sometimes, more deeply, the bond between two souls.","dKid":"This symbol shows two birds together. It stands for friendship or love between two people."},{"t":"Komari","d":"An ancient symbol of fertility and creation, the Komari embodies life and links to the ancestors who came before. Past and present are tied together in it, strengthening the Rapa Nui people's bond with their ancestors.","dKid":"A very old symbol that stands for life and family, linked to the ancestors."},{"t":"Honu","d":"Inspired by the sea turtle and its strong spiritual presence, it stands for long life and guidance from the ancestors. According to the myths, it grants safe passage to anyone who sees it, a sign of ancestral guardians watching over their people.","dKid":"The sea turtle is a sacred animal. People believe it brings luck and protects them."},{"t":"Ceremonial weapon (Ua and Paoa)","d":"Much more than a simple fighting tool, this sacred weapon was also a symbol of power and ritual. In the hands of warriors it expressed authority and protection over the people's lands.","dKid":"This wooden weapon was used at celebrations and showed that its owner was powerful."},{"t":"Mangai","d":"An artefact and symbol found all over Rapa Nui, considered the most precious object in their culture. A sign of abundance and prosperity, the Mangai was believed to help master the sea and keep the spiritual link with the ocean gods.","dKid":"A very precious fish hook. The islanders thought it helped them fish well and protected the sea."},{"t":"Manutara","d":"The sacred bird of the Rapa Nui; its name means “lucky bird”. Its arrival announced the renewal of life and the turn of the seasons: food came back in plenty and the people could carry on.","dKid":"A lucky bird! When it came to the island, it meant there would soon be plenty of food."},{"t":"Make Make","d":"This figure is commonly linked to the creator god Make Make. According to legend, he created the Earth, then, by giving life to the red clay beneath him, brought forth man and then woman, linking this god to creation, fertility and spiritual authority.","dKid":"He's the creator god of the Rapa Nui. The story says he made the Earth, then the first men and women."}]},"maya":{"name":"The Maya","tag":"Mesoamerica · Calendar and city-states","bio":{"birth":"Around 2000 BC, in the forests of today's Yucatán, Guatemala and Belize.","death":"The great southern cities began to decline around AD 800–900, for reasons still debated (droughts, wars, worn-out soils); the northern Maya lasted until the Spanish conquest in the 16th century.","path":"The Maya built rival city-states decorated with pyramids and stelae, developed a complex hieroglyphic writing and a number system that used zero.","vision":"They saw time as cyclical and sacred, set by several interlocking calendars that ruled religious, farming and political life."},"bioKid":{"birth":"This civilisation began about 4,000 years ago in the forests of Central America.","death":"Many big Maya cities were abandoned around the year 900, maybe because of droughts or wars.","path":"The Maya built huge pyramids and invented a writing made of pictures called glyphs.","vision":"They thought time went round in a loop, like a circle, and kept track of it with several calendars."},"items":[{"t":"Maize","d":"Maize was at the heart of the Maya diet and of all Mesoamerica. Before the Spanish arrived, it was so important that it is seen as one of the reasons nomadic hunter-gatherers became settled farmers. The myths show it: the Maya people were said to have been shaped from maize dough. In Maya beliefs, the cycles of life, death and rebirth of the maize god served as a model for the life of an ajaw (lord).","dKid":"Maize was the Maya's most important food. Thanks to it, they could stop moving around to hunt and build villages. Their legends even say the first humans were made from maize dough!"},{"t":"Chichén Itzá pyramid","d":"Also called El Castillo. The platform at the top of the pyramid was used for religious ceremonies honouring Kukulkán, the Maya serpent god. Chichén Itzá was one of the most important cities of Maya culture, probably the centre of a league of city-states. It flourished between AD 750 and 1200.","dKid":"It's also called El Castillo, “the castle”. Right at the top, the Maya held ceremonies for Kukulkán, their serpent god. Chichén Itzá was one of the biggest Maya cities, about 1,000 years ago."},{"t":"Glyphs (Maya writing)","d":"A glyph is a sign in the Maya writing system that stands for a syllable, a whole word or an idea. The writing combines logograms (signs for ideas) and syllabograms (signs for syllables) to form blocks of writing and complex texts. It is a mixed system, called logosyllabic, using both logograms and sound signs, including phonetic complements.","dKid":"Glyphs are the pictures of Maya writing. A glyph can stand for a sound, a whole word or an idea. By putting them together, the Maya wrote real stories carved in stone."},{"t":"Tzolk'in","d":"The modern name for the sacred 260-day cycle of Maya culture, which governed ceremonial life. It follows a base-20 system and combines a cycle of 13 numbers with 20 day names, creating a unique combination for each of the cycle's 260 days.","dKid":"It's the Maya's sacred calendar. It lasts 260 days and mixes 13 numbers with 20 day names. It was used to choose the dates of festivals and ceremonies."},{"t":"Jaguar (Balam)","d":"King of the big cats of Mesoamerica, the jaguar had a rich meaning for the Maya, linked to the power of the lords (ajaw). As a night animal, it was also associated with the forces of the night and the underworld. It was closely tied to shamanic rituals in which priests transformed into animals, a symbolic way of gaining supernatural powers.","dKid":"The jaguar is the king of the big cats in America. For the Maya, it stood for the strength of kings. Because it hunts at night, it was also linked to the world of the night and to the priests' magic powers."},{"t":"Kukulkán (feathered serpent)","d":"His name comes from k'uk'ul (feathered) and kan (serpent). The feathered serpent god appears under different names all over Mesoamerica: Quetzalcóatl for the Toltecs and Aztecs, Kukulkán for the Maya of Yucatán, Gucumatz for the K'iche' Maya of Guatemala. Mesoamerican cultures saw him above all as the creator god who brings wind and rain. His temple stood at Chichén Itzá. His form combines the quetzal bird and a serpent, whose open mouth is the entrance to the underworld.","dKid":"Kukulkán is the feathered serpent god: a mix of a snake and a quetzal bird. For the Maya, he created the world and brought the wind and rain. His temple is at Chichén Itzá."},{"t":"Maya warfare","d":"For a long time the Maya were not seen as warlike (unlike the Aztecs), yet conflict was everywhere in their culture. Wars between Maya city-states had economic, ceremonial and prestige motives. Evidence shows how important it was to capture nobles for human sacrifice. The most common weapons were spears and obsidian knives for close combat.","dKid":"Maya cities often fought each other to become richer or more powerful. Warriors fought with spears and knives made of obsidian, a very sharp black stone."},{"t":"The ball game","d":"A ritual sport with mystical and military meanings, popular throughout Mesoamerica. In Maya culture, two teams faced each other, standing for the underworld and the upper world in an endless struggle. A stone ring was added in the late (Postclassic) Maya period and remained in use in Aztec culture.","dKid":"It was the Maya's big sport, but also a ceremony. Two teams played with a ball: one stood for the world below, the other for the world above. Later, players had to get the ball through a stone ring."}]},"rome":{"name":"Ancient Rome","tag":"Roman Empire · Law and legions","bio":{"birth":"According to legend, founded in 753 BC by Romulus; the Republic began in 509 BC, followed by the Empire in 27 BC.","death":"The Western Roman Empire fell in AD 476, while its eastern, Byzantine part lasted almost another thousand years.","path":"From an Italian city to a Mediterranean empire, Rome passed on its law, its engineering (roads, aqueducts), its army organised in legions and its language, Latin, to much of Europe.","vision":"The Romans valued civic discipline, law and expansion, summed up in the motto SPQR: the Senate and the Roman people governing together."},"bioKid":{"birth":"According to legend, Rome was founded in 753 BC by a man named Romulus.","death":"The Roman Empire fell in AD 476, but its eastern part lasted a long time after.","path":"The Romans built roads, aqueducts to carry water, and a very powerful army called the legions.","vision":"They liked rules and laws, and thought the Senate and the people should govern together."},"items":[{"t":"Laurel wreath","d":"Woven from laurel leaves, this wreath was a great honour. Given to heroes and military leaders, it marked their high rank and their triumph in the service of the Roman state.","dKid":"This wreath of leaves rewarded soldiers and leaders who had won a great battle."},{"t":"Roman shield (Scutum)","d":"Carried by legionaries, this shield bore different designs depending on the troops and the period. It stood for the discipline and strength of Rome's many armies in battle.","dKid":"This big shield protected Roman soldiers, called legionaries, during battles."},{"t":"Jupiter's thunderbolt","d":"The weapon of the god Jupiter, this symbol stood for his rule over the sky. A sign of his absolute power, the thunderbolt helped him reign over gods and mortals alike.","dKid":"The thunderbolt was the weapon of Jupiter, the chief of all the Roman gods."},{"t":"Fasces","d":"An ancient symbol of authority, the fasces were carried by the guards who protected magistrates. Made of birch or elm, they bound rods around an axe, standing for Roman strength and power.","dKid":"This bundle of sticks tied around an axe showed the power of Roman leaders."},{"t":"Galea helmet","d":"The standard helmet of Roman legionaries, often made of bronze or iron. A symbol of the legion's strength, it stood for the fighting spirit its wearers carried within them.","dKid":"This metal helmet protected Roman soldiers' heads in war."},{"t":"Roman eagle (Aquila)","d":"Used as the main military standard, the eagle stood for the power, strength and courage of Rome. This symbol later inspired other rulers, such as Napoleon I, who adopted it for his imperial regiments.","dKid":"The eagle was the most sacred symbol of the Roman armies. Losing it was a great shame."},{"t":"SPQR","d":"A symbol of the shared power of Roman civilisation, SPQR stands for “Senatus Populusque Romanus”, the Senate and the people of Rome. Found throughout society, it showed the unique balance between the Senate and Roman citizens.","dKid":"These four letters mean “the Senate and the Roman people”. They were everywhere in Rome!"},{"t":"Amphora","d":"An iconic vessel of ancient Rome, the amphora had two essential roles. Made of terracotta, it was used to store and carry wine, oil and grain, and was often stamped with marks that tell us about Roman daily life and trade.","dKid":"This big clay jar was used to carry wine, oil or wheat."}]},"egypt":{"name":"Ancient Egypt","tag":"Nile Valley · Pharaohs and pyramids","bio":{"birth":"Around 3100 BC, when Upper and Lower Egypt were united under one pharaoh.","death":"Egypt lost its independence in 30 BC on the death of Cleopatra VII, the last queen of the Ptolemaic dynasty, and was absorbed by Rome.","path":"For nearly three thousand years, the Egyptians built pyramids and temples along the Nile, invented hieroglyphic writing and developed advanced knowledge in medicine and astronomy.","vision":"They believed in a life after death in which the dead person's heart was weighed against the goddess Maat, and mummified their dead to prepare them for this journey into eternity."},"bioKid":{"birth":"Ancient Egypt began about 5,000 years ago along the River Nile.","death":"Egypt's last queen, Cleopatra, died in 30 BC, and Egypt became Roman.","path":"The Egyptians built enormous pyramids and invented a writing made of pictures, the hieroglyphs.","vision":"They believed in life after death and mummified bodies to prepare them for this great journey."},"items":[{"t":"Bastet","d":"This goddess of ancient Egypt was worshipped as a protector and goddess of fertility. Bastet watched over homes and was sometimes believed to come down to Earth as a house cat.","dKid":"Bastet is the cat goddess. She protected homes and families."},{"t":"Eye of Horus","d":"Widely used as a symbol of protection and healing, the Eye of Horus was well known to the living and the dead. The myth tells that it was damaged in battle and then restored by the gods, becoming a powerful amulet.","dKid":"This symbol protects against danger. The Egyptians thought it brought luck and healed people."},{"t":"Ra-Horakhty","d":"The oldest and most important god of Egypt, this falcon god, son of Isis and Osiris, carries many symbols. Above all he stands for protection and royal power, making sure light returns over darkness.","dKid":"This falcon god stood for the Sun and protected the pharaohs, the kings of Egypt."},{"t":"Lotus flower","d":"Blooming along the Nile, the lotus flower linked Egyptian society to the Sun and the gods, carrying ideas of creation, life and rebirth. It is painted in tombs and temples as a reminder that life renews itself.","dKid":"This flower opens every morning with the Sun. It stands for a new life beginning."},{"t":"Ankh","d":"Seen as the key of life, the ankh is an Egyptian cross often held by the gods and offered to pharaohs. Some see it as the very first cross, a symbol of eternal existence and life after death.","dKid":"It's the key of life! The Egyptians thought it gave eternal life."},{"t":"Horus","d":"Before merging with the Sun god Ra to become Ra-Horakhty, Horus was seen as the living spirit of the pharaohs. He flew over the land, defending Egypt against chaos and injustice.","dKid":"Horus is a falcon god who protected Egypt and its pharaohs from danger."},{"t":"Scarab","d":"The scarab beetle was linked to the god Khepri, who was said to roll the Sun across the sky each day, just as the beetle rolls its ball of dung along the ground. Each cycle stood for a chance of rebirth and transformation.","dKid":"This little beetle stood for renewal. The Egyptians thought it helped the Sun rise every day."},{"t":"Feather of Maat","d":"A key object of the Egyptian afterlife, the feather of Maat was placed on a scale opposite the dead person's heart, to judge whether the soul deserved eternal life. This symbol of truth and balance held a central place in Egyptian culture.","dKid":"After death, a person's heart was weighed against this feather to see if they had been good and fair."}]},"meso":{"name":"Mesopotamia","tag":"Sumer, Babylon, Assyria · Cuneiform writing","bio":{"birth":"Around 3500 BC in Mesopotamia, in today's Iraq, birthplace of the first cities such as Uruk and Ur.","death":"The region lost its political independence after the Persian Achaemenid conquest in 539 BC, though its cultural influence lasted long after.","path":"The Sumerians, Babylonians and then Assyrians invented cuneiform writing, one of the oldest known writing systems, as well as the first written law codes, such as that of Hammurabi.","vision":"They saw the world as ruled by a vast family of gods linked to the stars, and recorded laws, myths and astronomical observations on clay tablets."},"bioKid":{"birth":"This civilisation began about 5,500 years ago, in what is now Iraq.","death":"It lost its independence about 2,500 years ago, conquered by the Persians.","path":"Its people invented one of the very first writing systems in the world, and the first written laws.","vision":"They believed many gods ruled the world, each linked to a star or a planet."},"items":[{"t":"Dingir","d":"Sumerian in origin rather than broadly Mesopotamian, this stylised cuneiform sign stood for the gods and goddesses of the sky. It expresses heavenly authority and the presence of the divine among humans.","dKid":"This very old sign was used to write the word “god”, or anything that comes from the sky."},{"t":"Mušḫuššu","d":"This hybrid serpent-dragon decorated the Ishtar Gate at the entrance to Babylon. Linked to divine power and protection, it stands for the victory over chaos that makes it possible to rule the world.","dKid":"This imaginary dragon, a mix of several animals, protected the city of Babylon."},{"t":"Foundation cone","d":"Its shape is inspired by the foundation cones buried in the sacred buildings of Mesopotamia. They honoured the gods and asserted the authority of the kings and cities that had them built.","dKid":"These little clay cones were buried under buildings to bring good luck."},{"t":"Crescent of Sin","d":"A key symbol of the Moon god Sin, this crescent is linked to the passing of time and divine guidance. It reflects the role of the Moon in calendars and rituals, and its deep link with wisdom.","dKid":"This crescent stands for the Moon god. It helped people count the days and months."},{"t":"Star of Shamash","d":"Close to the solar and star symbol of Shamash, god of justice. The radiating points stand for light, truth and the four directions, while the waves around them recall the Sun's power to give life to everything on Earth.","dKid":"This star stands for the Sun god, who sees everything and gives justice."},{"t":"Eight-pointed star of Ishtar","d":"This star stands for Inanna/Ishtar, goddess of love, fertility and war. An influential symbol in Mesopotamia, it reflects the goddess's power over both creation and destruction.","dKid":"This star stands for a very powerful goddess, goddess of both love and war."},{"t":"Lamassu","d":"Often seen as a protective god, the lamassu guarded palaces and cities against evil. Its lion's body stands for strength, its eagle's wings for speed, and its human head for the wisdom that can stop chaos.","dKid":"This huge statue, half bull and half human with wings, protected palaces from danger."},{"t":"Symbol of the Earth","d":"This basic sign stood for the earth itself. It expresses stability and the physical world, rooting civilisation in the ground it stood on.","dKid":"This symbol simply stood for the earth itself, the ground people lived on."}]},"china":{"name":"Imperial China","tag":"Chinese dynasties · Wisdom and invention","bio":{"birth":"Around 2070 BC according to tradition, with the Xia dynasty, whose exact origins are still debated by historians.","death":"Unlike the other civilisations in this gallery, Chinese civilisation never died out: it has changed through the dynasties right up to today.","path":"Birthplace of silk, paper, the compass and printing, imperial China also gave rise to lasting philosophies such as Confucianism and Taoism.","vision":"Traditional Chinese thought sought harmony between people, society and the universe, embodied in the balance of Yin and Yang."},"bioKid":{"birth":"According to legend, the first Chinese dynasty appeared more than 4,000 years ago.","death":"Unlike the other civilisations, China never disappeared: it still exists today!","path":"The Chinese invented silk, paper, the compass and printing.","vision":"They thought it was important to keep the balance between people, nature and the universe."},"items":[{"t":"Leiwen pattern (cloud and thunder)","d":"Known as the cloud-and-thunder pattern, this design recalls the storms that sweep across sky and earth. Its endless movement stands for keeping the balance of the heavens.","dKid":"This design stands for thunder and clouds that keep moving across the sky."},{"t":"Crane","d":"Often a symbol of high rank, the crane decorated the badges of powerful scholars under the Ming and Qing dynasties. Linked to long life in Chinese culture, it is also seen as the mount that lets immortals travel between heaven and earth.","dKid":"This elegant bird stands for a long life. People thought it could fly all the way to heaven."},{"t":"Xiangyun (lucky cloud)","d":"This cloud stands for good fortune and happy omens. An ancient decorative pattern in Chinese architecture, clothing and objects, its swirling shape is said to bring blessings to whoever uses it.","dKid":"This swirly cloud brings luck and happiness."},{"t":"福 (Fú)","d":"A symbol of Chinese culture often displayed at Chinese New Year, it brings fortune and happiness to whoever carries it.","dKid":"This Chinese word means “happiness”. It's often put up for Chinese New Year."},{"t":"Fenghuang","d":"This bird, seen as the Chinese phoenix, travels the world bringing harmony between heaven and earth. By driving away chaos, it seeks to bring balance and peace.","dKid":"It's the Chinese phoenix! It brings harmony and peace wherever it flies."},{"t":"Yin and Yang (Taijitu)","d":"An important symbol of duality for the Chinese, it shows how opposite forces can complete and balance each other. The curve shows endless movement, while the dots remind us that a part of each force always lives in the other.","dKid":"This symbol shows two opposite forces balancing each other, like day and night."},{"t":"Chinese dragon","d":"The most powerful symbol in Chinese culture, the dragon is its emblem above all others. Standing for strength, wisdom and imperial power, it rises proudly among its people.","dKid":"The dragon is China's most powerful symbol. It stands for strength and wisdom."},{"t":"Bagua","d":"This symbol stands for balance and the eight basic forces. Each plays a part in nature and change, shaping the patterns of reality and destiny.","dKid":"This eight-sided symbol stands for the forces of nature and the universe."}]}},
  de:{"einstein":{"name":"Albert Einstein","tag":"Relativität · Moderne Physik","bio":{"birth":"14. März 1879 in Ulm, Deutschland","death":"18. April 1955 in Princeton, USA","path":"Als Angestellter des Patentamts in Bern veröffentlicht er 1905 mehrere Artikel, die die Physik umwälzen. Er ist Professor in Zürich, Prag und Berlin, flieht 1933 vor dem nationalsozialistischen Deutschland nach Princeton und beendet dort seine Laufbahn.","vision":"Er glaubte an die Einfachheit und Harmonie der Naturgesetze und setzte sich für den Frieden und einen verantwortungsvollen Umgang mit der Wissenschaft ein."},"bioKid":{"birth":"Geboren am 14. März 1879 in Deutschland.","death":"Gestorben am 18. April 1955 in den USA.","path":"Zuerst arbeitete er in einem Büro, dann wurde er ein ganz großer Wissenschaftler, bekannt auf der ganzen Welt.","vision":"Er fand, dass Wissenschaft einfach sein und dem Frieden in der Welt dienen sollte."},"items":[{"t":"Die Entdeckung des Einsteiniums","d":"Dieses Element trägt den Namen Albert Einsteins, obwohl er es nicht selbst entdeckt hat. Es wurde ihm zu Ehren so benannt, wegen der Bedeutung seiner Arbeiten für die moderne Physik. Einsteinium mit der Ordnungszahl 99 wurde 1952 in den Überresten einer thermonuklearen Explosion nachgewiesen.","dKid":"Ein chemisches Element trägt Einsteins Namen, um ihn zu ehren! Man hat es nach einer sehr starken Explosion entdeckt."},{"t":"Die spezielle Relativitätstheorie","d":"1905 veröffentlicht, hat sie unser Verständnis von Raum und Zeit tiefgreifend verändert. Sie zeigt, dass Raum und Zeit zusammenhängen und dass ihre Messung von der Bewegung des Beobachters abhängt. Bewegt sich ein Objekt fast mit Lichtgeschwindigkeit, vergeht die Zeit für es langsamer, und Längen ziehen sich in Bewegungsrichtung zusammen. Diese Theorie führte auch zur berühmten Beziehung zwischen Masse und Energie: E = mc².","dKid":"Einstein hat gezeigt, dass die Zeit nicht immer gleich schnell vergeht. Je schneller man ist, desto langsamer vergeht die Zeit!"},{"t":"Einsteins wissenschaftliche Werke","d":"Albert Einstein schrieb zahlreiche bedeutende wissenschaftliche Artikel sowie mehrere Bücher und Vortragssammlungen über die Relativität und andere große Konzepte der Physik. Zu seinen bekanntesten Titeln gehört „Grundzüge der Relativitätstheorie“. Diese Veröffentlichungen machten seine Ideen über Raumzeit, Energie, Licht und den Aufbau des Universums bekannt.","dKid":"Einstein hat viele Bücher geschrieben, um seine Ideen über Raum, Zeit und Licht zu erklären."},{"t":"Die Gleichung von Masse und Energie","d":"Die berühmte Formel E = mc² drückt die Gleichwertigkeit von Masse und Energie aus. Sie bedeutet, dass eine kleine Menge Masse in eine sehr große Menge Energie umgewandelt werden kann. Diese Beziehung ist grundlegend, um die Kernenergie und das Funktionieren der Sterne zu verstehen.","dKid":"Seine Formel E = mc² sagt, dass ein winziges Stück Materie riesig viel Energie liefern kann."},{"t":"Die allgemeine Relativitätstheorie und die Krümmung der Raumzeit","d":"1915 veröffentlicht, beschreibt sie die Gravitation als Krümmung der Raumzeit durch Masse und Energie. Massereiche Objekte wie Sterne und Planeten verformen die Raumzeit um sich herum, und diese Krümmung beeinflusst die Bewegung anderer Körper. Diese Theorie war ein entscheidender Schritt für unser Verständnis des Universums.","dKid":"Einstein hat erklärt, dass sehr schwere Dinge wie Sterne den Raum um sich herum krümmen, ein bisschen wie eine Kugel auf einem Trampolin."},{"t":"Die Zeitdilatation","d":"Die Relativitätstheorie sagt voraus, dass die Zeit je nach Geschwindigkeit oder Stärke des Schwerefelds unterschiedlich schnell vergeht. Eine Person, die fast mit Lichtgeschwindigkeit reist oder sich in der Nähe eines sehr massereichen Objekts befindet, würde ihre Zeit langsamer vergehen sehen als eine Person unter gewöhnlichen Bedingungen.","dKid":"Wenn du ganz, ganz schnell reist, vergeht die Zeit für dich langsamer als für die Leute, die auf der Erde geblieben sind!"},{"t":"Die Erklärung des photoelektrischen Effekts","d":"1905 lieferte Einstein eine entscheidende Erklärung des photoelektrischen Effekts, indem er vorschlug, dass Licht aus Energiequanten besteht, die man heute Photonen nennt. Er zeigte, dass jedes Photon eine genau bestimmte Energiemenge trägt. So lässt sich erklären, warum bestimmte Materialien Elektronen aussenden, wenn Licht auf sie fällt. Dafür erhielt er 1921 den Nobelpreis für Physik.","dKid":"Einstein hat entdeckt, dass Licht aus kleinen Energiepaketen besteht, den Photonen. Dafür bekam er einen Nobelpreis."},{"t":"Die Brownsche Bewegung","d":"1905 lieferte Einstein eine theoretische Erklärung für die zufällige Bewegung kleiner Teilchen in einer Flüssigkeit. Er zeigte, dass dieses Phänomen durch unablässige Stöße mit den Molekülen der Flüssigkeit entsteht. Seine Arbeit war ein wichtiger Beweis für die Existenz von Atomen und Molekülen und spielte eine große Rolle für die Atomtheorie der Materie.","dKid":"Einstein hat erklärt, warum winzige Teilchen im Wasser ständig zappeln: Sie werden von unsichtbaren Atomen angestoßen."}]},"curie":{"name":"Marie Curie","tag":"Radioaktivität · Zwei Nobelpreise","bio":{"birth":"7. November 1867 in Warschau, Polen","death":"4. Juli 1934 in Hochsavoyen, Frankreich","path":"Sie kommt zum Studium nach Paris und wird die erste Professorin an der Sorbonne. Mit Pierre Curie entdeckt sie Polonium und Radium und gründet dann das Radium-Institut.","vision":"Sie wollte die Wissenschaft in den Dienst der Menschheit stellen und die Forschung für Frauen zugänglich machen. Im Krieg bewies sie es, indem sie mobile Röntgeneinheiten ausrüstete."},"bioKid":{"birth":"Geboren am 7. November 1867 in Polen.","death":"Gestorben am 4. Juli 1934 in Frankreich.","path":"Sie kam zum Studium nach Paris und wurde eine berühmte Wissenschaftlerin, die zwei neue chemische Elemente entdeckte.","vision":"Sie wollte, dass die Wissenschaft allen hilft, Mädchen und Jungen."},"items":[{"t":"Der Versuchskolben","d":"Er steht für ihre bahnbrechende Forschung zur Radioaktivität. Mit Pierre Curie führte sie zahlreiche Experimente mit radioaktiven Stoffen durch, die 1898 zur Entdeckung von Polonium und Radium führten. Dieser Gegenstand steht für die langen Arbeitsstunden, die wissenschaftliche Sorgfalt und die schwierigen Bedingungen, unter denen sie arbeitete. Manche Gegenstände und Dokumente aus ihrem Labor sind bis heute radioaktiv.","dKid":"Dieser Kolben erinnert an die vielen Stunden, die Marie Curie mit Experimenten in ihrem Labor verbrachte."},{"t":"Die Entdeckung des Radiums","d":"Marie Curie entdeckte 1898 zusammen mit Pierre Curie das Radium bei Forschungen über radioaktive Stoffe. Das Paar entwickelte Trennverfahren aus Uranerzen, mit denen sich dieses Element nachweisen und untersuchen ließ. Radium spielte eine große Rolle für die Erforschung der Radioaktivität und wurde später auch in der Medizin eingesetzt, bevor man seine Gefahren besser verstand.","dKid":"Marie und Pierre Curie entdeckten 1898 das Radium, ein Element, das leuchtet und radioaktiv ist."},{"t":"Die Entdeckung des Poloniums","d":"Marie Curie wies 1898 zusammen mit Pierre Curie bei ihren Arbeiten über radioaktive Stoffe das Polonium nach. Sie wählte den Namen zu Ehren ihres Heimatlandes Polen. Diese Entdeckung bestärkte die Idee, dass Radioaktivität eine Eigenschaft des Atoms selbst ist und nicht nur das Ergebnis einer chemischen Reaktion.","dKid":"Marie Curie entdeckte das Polonium und benannte es nach ihrem Heimatland Polen."},{"t":"Die Radioaktivität","d":"Marie Curie spielte Ende der 1890er-Jahre eine grundlegende Rolle bei der Erforschung der Radioaktivität. Das Phänomen selbst hatte Henri Becquerel 1896 zuerst beobachtet, doch Marie Curie untersuchte es systematisch und prägte den Begriff Radioaktivität. Ihre Arbeiten veränderten das Verständnis der Materie grundlegend, denn sie zeigten, dass das Atom nicht unteilbar ist, wie man glaubte.","dKid":"Marie Curie erforschte die Radioaktivität, eine unsichtbare Energie, die manche Elemente abgeben. Sie hat sogar dieses Wort erfunden!"},{"t":"Das Mikroskop","d":"Das Mikroskop kann für die Genauigkeit und wissenschaftliche Sorgfalt von Marie Curie stehen. Es gehört jedoch nicht zu den Gegenständen, die am direktesten mit ihren Entdeckungen zur Radioaktivität verbunden sind. Um ihre Arbeit treffender darzustellen, zeigt man besser ihre Laborgeräte, ihre Proben, ihre Notizbücher oder die Ausrüstung zur Untersuchung radioaktiver Stoffe.","dKid":"Das Mikroskop erinnert an Marie Curies Genauigkeit, auch wenn es nicht der Gegenstand ist, der am meisten mit ihren Entdeckungen zu tun hat."},{"t":"Der Bunsenbrenner","d":"Der Bunsenbrenner ist ein glaubwürdiges Symbol für Marie Curies Laborarbeit, denn dieses Werkzeug wurde in der Chemie häufig benutzt, um Stoffe zu erhitzen und Trennungen durchzuführen. Man stellt ihn aber besser als Symbol für die Experimentierarbeit im Labor dar und nicht als ihren persönlichen, typischen Gegenstand.","dKid":"Mit diesem Gerät erhitzte sie Stoffe in ihrem Labor, wie alle Chemiker ihrer Zeit."},{"t":"Die Nobelpreise","d":"Marie Curie erhielt zwei Nobelpreise. 1903 teilte sie sich den Nobelpreis für Physik mit Pierre Curie und Henri Becquerel für ihre Arbeiten über Strahlungsphänomene. 1911 erhielt sie den Nobelpreis für Chemie für die Entdeckung von Polonium und Radium sowie für die Isolierung des Radiums und die Untersuchung seiner Verbindungen. Sie ist die einzige Frau mit zwei Nobelpreisen und die einzige Person, die Nobelpreise in zwei verschiedenen Wissenschaften gewonnen hat.","dKid":"Marie Curie bekam zwei Nobelpreise, einen in Physik und einen in Chemie. Sie ist der einzige Mensch der Welt, der das in zwei verschiedenen Wissenschaften geschafft hat!"},{"t":"Die Röntgenwagen","d":"Im Ersten Weltkrieg ließ Marie Curie mobile Röntgenwagen ausrüsten, um das Röntgen möglichst nah an die Kampfgebiete zu bringen. Diese Fahrzeuge, später „kleine Curies“ genannt, halfen, Verwundete besser zu versorgen, weil Chirurgen Geschosse und innere Verletzungen schnell finden konnten. Sie stehen für Marie Curies Einsatz für die Wissenschaft, aber auch für die Kriegsmedizin.","dKid":"Im Krieg erfand Marie Curie Autos mit Röntgengeräten, um Verletzte besser zu behandeln."}]},"tesla":{"name":"Nikola Tesla","tag":"Elektrizität · Wechselstrom","bio":{"birth":"10. Juli 1856 in Smiljan, Kaiserreich Österreich","death":"7. Januar 1943 in New York, USA","path":"Als in die USA ausgewanderter Ingenieur arbeitet er kurz für Edison, bevor er allein das Wechselstromsystem entwickelt und Hunderte Patente anmeldet.","vision":"Als Visionär träumte er von drahtloser Energie für alle und glaubte, dass Technik die Menschheit befreien könne."},"bioKid":{"birth":"Geboren am 10. Juli 1856 in Europa.","death":"Gestorben am 7. Januar 1943 in den USA.","path":"Er hat viele elektrische Maschinen erfunden, die wir heute noch benutzen.","vision":"Er träumte davon, allen Menschen auf der ganzen Welt kostenlosen Strom zu bringen."},"items":[{"t":"Die Zahlen 3, 6 und 9","d":"Nikola Tesla maß den Zahlen 3, 6 und 9 eine besondere Bedeutung bei. Er schrieb ihnen eine fast mystische Bedeutung zu und glaubte, dass sie bestimmte Grundmuster des Universums verraten. Diese Idee gehört eher zu seinem persönlichen und philosophischen Denken als zu einer bewiesenen wissenschaftlichen Theorie. Trotzdem fasziniert sie bis heute und sorgt für viele Diskussionen über seine Persönlichkeit.","dKid":"Tesla liebte die Zahlen 3, 6 und 9. Er glaubte, dass sie Geheimnisse über das Universum verbergen."},{"t":"Der Wechselstrom","d":"Wechselstrom ist ein elektrischer Strom, dessen Fließrichtung sich regelmäßig ändert. Anders als Gleichstrom schwingt er hin und her, wodurch sich Strom effizient über weite Strecken transportieren lässt. Dieses Prinzip ist das Herzstück moderner Stromnetze und der großen Fortschritte von Nikola Tesla.","dKid":"Das ist ein Strom, der ganz oft seine Richtung wechselt. So kann man Strom sehr weit schicken, bis zu dir nach Hause!"},{"t":"Der Wardenclyffe-Turm","d":"Nikola Tesla interessierte sich sehr für die drahtlose Übertragung von Energie und Informationen. Der Wardenclyffe-Turm wurde gebaut, um die drahtlose Übertragung über große Entfernungen zu erproben. Auch wenn das Projekt nie fertiggestellt und nie so genutzt wurde, wie Tesla es sich erhoffte, zeigt es den Mut seiner Vision und seinen Wunsch, Kommunikation und Zugang zu Energie zu verändern.","dKid":"Tesla wollte einen riesigen Turm bauen, um Energie ohne Kabel in die ganze Welt zu schicken. Das Projekt wurde nie fertig."},{"t":"Teslas Tauben","d":"Gegen Ende seines Lebens widmete Nikola Tesla in New York einen großen Teil seiner Zeit und seines Geldes den Tauben. Er fütterte sie jeden Tag in den Parks, nahm einige in sein Hotelzimmer auf und pflegte verletzte Tiere. Er erzählte, er habe eine weiße Taube besonders geliebt, und sagte, als sie starb, habe er gespürt, dass sein Werk vollendet sei. Diese Taube erinnert an die einsame, sensible und liebenswerte Seite dieses Genies der Elektrizität.","dKid":"Tesla liebte Tauben! In New York fütterte er sie jeden Tag und pflegte verletzte Tiere, manchmal sogar in seinem Hotelzimmer."},{"t":"Die Tesla-Spule","d":"Die Tesla-Spule ist ein Resonanztransformator, der 1891 erfunden wurde. Dieses Gerät erzeugt Strom mit sehr hoher Spannung, hoher Frequenz und geringer Stromstärke. Tesla nutzte sie für seine Forschungen zur elektrischen Resonanz, zu Hochfrequenzentladungen und zur drahtlosen Übertragung. Heute wird sie vor allem für wissenschaftliche Vorführungen, Experimente und manche Geräte der Elektronik und des Funks verwendet.","dKid":"Diese Maschine macht große elektrische Blitze! Man benutzt sie heute noch für lustige Experimente."},{"t":"Der Elektromotor","d":"Tesla entwickelte Ende der 1880er-Jahre einen Wechselstrommotor, der das Prinzip des Drehfelds nutzt. Dieser Motor wandelte elektrische Energie effizienter und zuverlässiger in Bewegung um als viele frühere Modelle. Seine Erfindung war enorm wichtig für die Entwicklung von Industriemaschinen, Haushaltsgeräten und vielen modernen Geräten.","dKid":"Tesla erfand einen Motor, der mit Wechselstrom läuft. Diese Erfindung steckt heute in vielen Maschinen."},{"t":"Die Funksignale","d":"Nikola Tesla war einer der Pioniere der drahtlosen Übertragung. Er führte Experimente durch, die zeigten, dass man Signale ohne Kabel über eine Entfernung senden kann, und trug so zur Entwicklung der Funktechnik bei. Auch wenn die Erfindung des Radios später historisch umstritten war und mehreren Personen zugeschrieben wurde, spielten Teslas Arbeiten eine wichtige Rolle für die moderne Funkkommunikation.","dKid":"Tesla machte Experimente, um Nachrichten ohne Kabel zu senden, Jahre bevor das Radio erfunden wurde."},{"t":"Das Drehfeld","d":"Von Tesla 1882 entdeckt, spielte es eine grundlegende Rolle für die Entwicklung des Wechselstroms. Ein magnetisches Drehfeld entsteht, wenn Wechselströme durch mehrere passend angeordnete Spulen fließen und ein Feld erzeugen, das sich im Raum dreht. Dieses Prinzip ist die Grundlage moderner Elektromotoren und vieler Energieversorgungssysteme.","dKid":"Tesla entdeckte, wie man ein Magnetfeld kreisen lässt, eine wichtige Idee für seine Elektromotoren."}]},"newton":{"name":"Isaac Newton","tag":"Gravitation · Klassische Mechanik","bio":{"birth":"4. Januar 1643 in Woolsthorpe, England","death":"31. März 1727 in London, England","path":"Als Professor in Cambridge veröffentlicht er 1687 die Principia Mathematica, wird später Leiter der königlichen Münze und Präsident der Royal Society.","vision":"Er glaubte, dass das Universum universellen mathematischen Gesetzen gehorcht, die vernünftig und für den menschlichen Verstand zugänglich sind."},"bioKid":{"birth":"Geboren am 4. Januar 1643 in England.","death":"Gestorben am 31. März 1727 in London.","path":"Er schrieb ein sehr wichtiges Buch, das erklärt, wie sich Dinge im Universum bewegen.","vision":"Er glaubte, dass alles im Universum Regeln folgt, die man mit Mathematik verstehen kann."},"items":[{"t":"Das Newton, Einheit der Kraft","d":"Das Newton, Zeichen N, ist die Einheit der Kraft im Internationalen Einheitensystem. Es trägt den Namen Isaac Newtons zu Ehren seiner Arbeiten über die Bewegungsgesetze. Ein Newton ist die Kraft, die nötig ist, um eine Masse von 1 Kilogramm um 1 Meter pro Sekunde zum Quadrat zu beschleunigen. Diese Einheit wird in Physik, Technik und vielen Kraftberechnungen verwendet.","dKid":"Die Einheit, mit der man Kraft misst, das Newton, trägt seinen Namen, um ihn zu ehren."},{"t":"Der Apfel, Symbol der Entdeckungen","d":"Der Apfel ist das bekannteste Symbol, das mit Isaac Newton verbunden wird. Der Überlieferung nach soll ihn ein vom Baum fallender Apfel zum Nachdenken über die Gravitation gebracht haben. Auch wenn die Anekdote teilweise eine Legende ist, zeigt sie Newtons wissenschaftlichen Geist gut: ein einfaches Phänomen beobachten und daraus ein allgemeines Gesetz ableiten. Seitdem steht der Apfel für Neugier, Beobachtung und wissenschaftliche Entdeckung.","dKid":"Die Legende sagt, dass Newton ein Apfel auf den Kopf gefallen ist und ihn auf die Idee der Schwerkraft gebracht hat!"},{"t":"Die Experimente mit dem Prisma","d":"In den 1660er-Jahren führte Newton Experimente mit Prismen durch, um das Licht zu untersuchen. Als er Sonnenlicht durch ein Prisma schickte, zeigte er, dass es sich in mehrere Farben zerlegt und das sichtbare Spektrum bildet. Daraus schloss er, dass weißes Licht aus all diesen Farben besteht. Seine Arbeiten spielten eine große Rolle für die Entwicklung der Optik.","dKid":"Newton schickte einen Lichtstrahl durch ein Prisma und entdeckte, dass Licht alle Farben des Regenbogens enthält."},{"t":"Die Infinitesimalrechnung","d":"Newton entwickelte Ende des 17. Jahrhunderts eine mathematische Methode, die man heute Infinitesimalrechnung nennt und die Differential- und Integralrechnung umfasst. Mit diesem Werkzeug kann man Veränderungen, Geschwindigkeiten, Kurven, Flächen und Bewegungen untersuchen. Newton nutzte es, um seine Arbeiten zur Mechanik, zur Gravitation und zur Bewegung der Planeten zu vertiefen. Die Infinitesimalrechnung wurde später zu einem grundlegenden Werkzeug der Mathematik, Physik und Technik.","dKid":"Newton erfand eine neue Art zu rechnen, um Bewegung und Veränderung zu untersuchen."},{"t":"Die Formel der Kraft","d":"Newton formulierte ein Grundgesetz der Mechanik, das oft mit F = m × a zusammengefasst wird. Dabei steht F für die Kraft, m für die Masse und a für die Beschleunigung. Die Beziehung besagt, dass eine auf einen Körper wirkende Kraft eine Beschleunigung bewirkt, die von seiner Masse abhängt. Sie entspricht dem zweiten Newtonschen Gesetz und ist eine der Grundlagen der klassischen Physik.","dKid":"Newton fand eine Formel, die erklärt, wie eine Kraft Dinge in Bewegung bringt."},{"t":"Die allgemeine Gravitation","d":"Im 17. Jahrhundert formulierte Newton das Gravitationsgesetz. Er zeigte, dass sich alle Körper gegenseitig durch eine Kraft anziehen, die man Gravitation nennt. Diese Kraft erklärt sowohl das Fallen von Gegenständen auf der Erde als auch die Bewegung der Planeten um die Sonne. Seine Arbeiten legten eine wesentliche Grundlage für die klassische Physik und die moderne Astronomie.","dKid":"Newton erklärte, warum Dinge auf den Boden fallen und warum der Mond um die Erde kreist: Das ist die Schwerkraft!"},{"t":"Das Newtonpendel","d":"Das Newtonpendel ist ein berühmter Gegenstand, der zeigt, wie Impuls und Energie bei Zusammenstößen übertragen werden. Obwohl es zu Ehren seiner Arbeiten zur Mechanik seinen Namen trägt, hat Isaac Newton es nicht selbst erfunden. Es macht bestimmte Prinzipien der Bewegungsgesetze und der Energieerhaltung einfach sichtbar.","dKid":"Dieses Spielzeug mit Kugeln, die aneinanderstoßen, zeigt, wie Energie von einem Gegenstand zum anderen wandert."},{"t":"Newtons Teleskop","d":"1668 entwarf Newton ein Spiegelteleskop, das statt Linsen einen Spiegel benutzt, um das Licht zu sammeln und zu bündeln. Dieses System verringerte die Farbfehler mancher Linsenfernrohre. Newtons Teleskop war ein wichtiger Fortschritt in der Geschichte der Astronomie und inspirierte viele moderne Beobachtungsinstrumente.","dKid":"Newton erfand ein Teleskop mit Spiegeln, das besser war als die alten Fernrohre mit Linsen."}]},"darwin":{"name":"Charles Darwin","tag":"Evolution · Natürliche Selektion","bio":{"birth":"12. Februar 1809 in Shrewsbury, England","death":"19. April 1882 in Downe, England","path":"Als Naturforscher reist er fünf Jahre an Bord der HMS Beagle und verbringt dann mehr als zwanzig Jahre damit, seine Theorie zu verfeinern, bevor er 1859 „Über die Entstehung der Arten“ veröffentlicht.","vision":"Er glaubte, dass alle Arten gemeinsame Vorfahren haben und sich durch natürliche Selektion entwickeln, gestützt auf geduldige und genaue Beobachtung des Lebendigen."},"bioKid":{"birth":"Geboren am 12. Februar 1809 in England.","death":"Gestorben am 19. April 1882 in England.","path":"Er reiste mit dem Schiff um die Welt, um Tiere zu beobachten, und schrieb dann ein berühmtes Buch über die Evolution.","vision":"Er glaubte, dass alle Lebewesen miteinander verwandt sind und sich mit der Zeit langsam verändern."},"items":[{"t":"Der Baum des Lebens","d":"Der Baum des Lebens ist ein Bild, mit dem Charles Darwin die Verwandtschaft zwischen den Lebewesen darstellte. Er zeigt, dass Arten gemeinsame Vorfahren haben und sich im Laufe der Zeit in viele Linien aufspalten. Dieses Bild veranschaulicht die Idee der „Abstammung mit Veränderung“, die im Mittelpunkt von Darwins Denken über die Evolution steht.","dKid":"Darwin zeichnete einen Baum, um zu zeigen, wie alle Arten miteinander verbunden sind, wie eine große Familie."},{"t":"Der Darwin-Fisch","d":"Der „Darwin-Fisch“ ist ein modernes Symbol für die Evolutionstheorie. Er greift den bekannten stilisierten Fisch (den Ichthys) auf und gibt ihm kleine Beine, als würde ein Fisch das Wasser verlassen und an Land laufen. Er tauchte in den 1980er-Jahren in den USA auf und erinnert daran, dass die ersten Landwirbeltiere von Wassertieren abstammen. Darwin hat ihn nicht selbst gezeichnet; er ist ein Emblem, das oft für Evolution, Wissenschaft und kritisches Denken steht.","dKid":"Ein Fisch mit Beinen! Er erinnert daran, dass vor sehr langer Zeit Tiere aus dem Wasser kamen, um an Land zu leben."},{"t":"Die Untersuchung der Fossilien","d":"Darwin untersuchte Fossilien, um die Geschichte des Lebens auf der Erde besser zu verstehen. Fossilien, also in Gestein erhaltene Reste oder Spuren früherer Lebewesen, zeigten ihm, dass viele Arten vor den heutigen Formen existiert hatten. Ihre Untersuchung stärkte die Idee, dass sich Lebewesen im Laufe der Zeit verändern und dass manche Arten aussterben, während andere sich allmählich wandeln.","dKid":"Darwin untersuchte Fossilien, um zu verstehen, wie sich die Tiere über Millionen von Jahren verändert haben."},{"t":"Der Marsch der Evolution","d":"Diese Reihe von Gestalten, die sich nach und nach aufrichten, vom Affen bis zum Menschen, ist eines der bekanntesten Bilder, die mit Darwin verbunden werden. In Die Abstammung des Menschen (1871) vertrat er die Idee, dass der Mensch gemeinsame Vorfahren mit den Menschenaffen hat und ebenfalls ein Ergebnis der natürlichen Auslese ist. Die 1965 als „Marsch des Fortschritts“ bekannt gewordene Zeichnung vereinfacht jedoch stark: Evolution ist keine gerade Warteschlange, sondern ein Baum mit vielen Ästen, und der Mensch stammt nicht von den heutigen Affen ab.","dKid":"Diese Zeichnung zeigt, dass Menschen und Menschenaffen nach Darwins Ideen gemeinsame Vorfahren haben. In Wirklichkeit sieht die Evolution eher wie ein Baum aus als wie eine Schlange!"},{"t":"Über die Entstehung der Arten","d":"1859 veröffentlicht, ist es Charles Darwins berühmtestes Werk. Darin legt er seine Theorie der Evolution durch natürliche Selektion dar, gestützt auf zahlreiche Beobachtungen über Tiere, Pflanzen, Fossilien und die Verbreitung der Lebewesen. Dieses Buch hat die Biologie tiefgreifend verändert und gehört bis heute zu den Grundtexten der modernen Wissenschaft.","dKid":"In seinem bekanntesten Buch erklärt Darwin, wie sich Arten dank der natürlichen Selektion langsam verändern."},{"t":"Das Aussterben, ein natürliches Phänomen","d":"Darwin sah das Aussterben als natürlichen Teil der Geschichte des Lebens. Er zeigte, dass manche Arten verschwinden, wenn sich die Bedingungen ändern oder wenn sie schlechter an ihre Umwelt angepasst sind als andere. Das Aussterben gehört also zum allgemeinen Wandel des Lebendigen im Laufe der Zeit. Es geht mit dem Entstehen neuer Lebensformen einher.","dKid":"Darwin verstand, dass manche Arten auf natürliche Weise verschwinden, während andere neu entstehen und ihnen folgen."},{"t":"Die HMS Beagle","d":"Die HMS Beagle ist das Schiff, mit dem Charles Darwin von 1831 bis 1836 reiste. Während dieser Expedition beobachtete er viele Landschaften, Fossilien, Pflanzen und Tiere, vor allem in Südamerika und auf den Galápagosinseln. Diese Beobachtungen prägten sein Denken stark und spielten eine große Rolle für seine Ideen zur Evolution.","dKid":"Darwin reiste fünf Jahre mit diesem Schiff um die Welt und beobachtete viele verschiedene Tiere und Pflanzen."},{"t":"Die Beobachtung der Natur","d":"Darwin widmete einen großen Teil seiner Arbeit der genauen Beobachtung von Tieren, Pflanzen und ihren Unterschieden. Indem er Arten, ihre Formen und ihre Anpassungen verglich, verstand er nach und nach, dass sich das Lebendige im Laufe der Zeit verändert. Diese sorgfältige Naturbeobachtung führte ihn zur Theorie der Evolution durch natürliche Selektion.","dKid":"Darwin beobachtete stundenlang geduldig Tiere und Pflanzen, um zu verstehen, wie sie leben."}]},"galilee":{"name":"Galileo Galilei","tag":"Astronomie · Experimentelle Methode","bio":{"birth":"15. Februar 1564 in Pisa, Italien","death":"8. Januar 1642 in Arcetri bei Florenz, Italien","path":"Als Mathematikprofessor in Pisa und dann Padua verbessert er das Fernrohr und macht Entdeckungen, die das heliozentrische Weltbild stützen. Dafür wird ihm 1633 von der Inquisition der Prozess gemacht.","vision":"Als Pionier der wissenschaftlichen Methode glaubte er, dass die Natur in der Sprache der Mathematik geschrieben ist, und verteidigte die Wahrheit durch Beobachtung, trotz der Dogmen seiner Zeit."},"bioKid":{"birth":"Geboren am 15. Februar 1564 in Italien.","death":"Gestorben am 8. Januar 1642 in Italien.","path":"Er verbesserte das Fernrohr, um den Himmel zu beobachten, und machte große Entdeckungen über Sterne und Planeten.","vision":"Er glaubte, dass man beobachten und experimentieren muss, um die Welt zu verstehen, auch wenn das manche Leute störte."},"items":[{"t":"Die vier Monde des Jupiter","d":"1610 entdeckte Galilei die vier größten Monde des Jupiter, die man heute Galileische Monde nennt: Io, Europa, Ganymed und Kallisto. Diese Beobachtung war von großer Bedeutung, denn sie bewies, dass manche Himmelskörper um einen anderen Planeten als die Erde kreisen können.","dKid":"Galilei entdeckte vier große Monde, die um Jupiter kreisen. Heute heißen sie Galileische Monde!"},{"t":"Galileis Zirkel","d":"Galilei entwarf und verbesserte einen geometrischen und militärischen Proportionalzirkel, ein Rechengerät zum Messen, Zeichnen und für verschiedene Berechnungen in Mathematik, Artillerie und Navigation. Es war ein vielseitiges mathematisches Instrument und keine bloße Verbesserung des gewöhnlichen Zirkels.","dKid":"Galilei erfand einen Zirkel, der bei mathematischen und militärischen Berechnungen hilft."},{"t":"Die Beobachtung der Saturnringe","d":"Galilei beobachtete Saturn 1610 als Erster mit einem Fernrohr, doch sein Instrument zeigte die Ringe nicht deutlich. Er glaubte zunächst, zwei „Begleiter“ zu beiden Seiten des Planeten zu sehen. Später verstanden die Astronomen, dass es in Wirklichkeit die Saturnringe waren.","dKid":"Galilei sah die ersten Spuren der Saturnringe, ohne genau zu verstehen, was er da sah."},{"t":"Galileis Fernrohr","d":"1609 verbesserte Galilei das astronomische Fernrohr erheblich, ohne es selbst erfunden zu haben. Seine Instrumente vergrößerten bis etwa 20-fach und ermöglichten ihm, den Mond, Jupiter und andere Himmelskörper genauer zu beobachten. Diese technische Verbesserung war entscheidend für seine großen astronomischen Entdeckungen.","dKid":"Galilei verbesserte das Fernrohr, um den Himmel aus der Nähe zu sehen, und entdeckte viele Dinge, die vor ihm niemand gesehen hatte."},{"t":"Das Thermoskop","d":"Galilei wird meist mit einem Thermoskop in Verbindung gebracht, einem Instrument vom Anfang des 17. Jahrhunderts, das als Vorläufer des Thermometers gilt. Mit diesem Gerät ließen sich Temperaturschwankungen zeigen, aber nicht genau in Zahlen messen wie mit einem modernen Thermometer.","dKid":"Galilei erfand eines der ersten Geräte, um Temperaturänderungen zu zeigen."},{"t":"Galileis Mikroskop","d":"Galilei wird auch mit einem frühen Mikroskop vom Anfang des 17. Jahrhunderts verbunden. Dieses Instrument war im Vergleich zu modernen Mikroskopen sehr einfach, trug aber zu den Anfängen der vergrößerten Beobachtung kleiner Dinge bei. Er entwarf oder benutzte also ein frühes Mikroskop, nicht ein Mikroskop im heutigen Sinne.","dKid":"Galilei bastelte auch ein Mikroskop, um winzige Dinge zu beobachten, die man mit bloßem Auge nicht sieht."},{"t":"Der freie Fall und die Beschleunigung","d":"Galilei erneuerte die Untersuchung der Bewegung grundlegend, indem er zeigte, dass frei fallende Körper gleichmäßig beschleunigt werden, wenn man den Luftwiderstand vernachlässigt. Seine Experimente und Überlegungen, vor allem mit schiefen Ebenen, widerlegten die alte Vorstellung, dass schwerere Gegenstände von Natur aus schneller fallen als leichtere.","dKid":"Galilei zeigte, dass alle Dinge gleich schnell fallen, egal ob sie schwer oder leicht sind!"},{"t":"Die Beobachtungen des Mondes","d":"Mit seinem verbesserten Fernrohr beobachtete Galilei Anfang des 17. Jahrhunderts den Mond so genau wie nie zuvor. Er zeigte, dass seine Oberfläche nicht glatt und vollkommen ist, sondern Berge, Schatten und Krater hat. Diese Entdeckung stellte die alte Vorstellung eines vollkommenen und unveränderlichen Himmels infrage und war ein großer Schritt in der Geschichte der Astronomie.","dKid":"Mit seinem Fernrohr sah Galilei, dass der Mond Berge und Krater hat und nicht ganz glatt ist."}]},"rapanui":{"name":"Rapa Nui (Osterinsel)","tag":"Moai-Statuen · Polynesische Kultur","bio":{"birth":"Etwa im 8.–12. Jahrhundert, durch polynesische Seefahrer, die sich auf der abgelegensten Insel des Pazifiks niederließen.","death":"Ab dem 17. Jahrhundert führen Abholzung und erschöpfte Ressourcen zu einem ökologischen und gesellschaftlichen Zusammenbruch, verschärft durch die ersten Kontakte mit Europäern ab 1722.","path":"Diese abgeschiedene polynesische Gesellschaft schuf fast 900 riesige Moai-Statuen aus Vulkangestein, die ins Landesinnere blicken, um über die Lebenden zu wachen.","vision":"Die Rapa Nui glaubten, dass das Mana, eine spirituelle Kraft, in den Moai wohnte und ihre Gemeinschaft durch die dargestellten Ahnen beschützte."},"bioKid":{"birth":"Menschen von anderen Inseln im Pazifik kamen vor etwa 1000 Jahren hierher.","death":"Die Bewohner fällten zu viele Bäume, was das Leben auf der Insel sehr schwer machte.","path":"Sie meißelten fast 900 riesige Steinstatuen, die Moai heißen und ins Innere der Insel schauen.","vision":"Sie glaubten, dass die Moai eine besondere Kraft hatten, das Mana, die die Bewohner beschützte."},"items":[{"t":"Reimiro","d":"Dieser halbmondförmige Schmuck wurde von ranghohen Rapa-Nui-Männern um den Hals getragen. Meist aus Holz geschnitzt, stand er für Autorität. Seine geschwungene Form erinnert an ein Kanu, und die Köpfe an beiden Enden verbinden mit der Welt der Ahnen.","dKid":"Dieser Schmuck in Form einer Mondsichel wurde um den Hals getragen. Er zeigte, dass man ein wichtiger Anführer war."},{"t":"Manu Piri","d":"Dieses Symbol zeigt zwei verbundene Vögel und steht oft für die Liebe und die Verbindung zweier Menschen. Es diente dazu, eine Freundschaft zu besiegeln, und manchmal, noch tiefer, das Band zwischen zwei Seelen.","dKid":"Dieses Symbol zeigt zwei Vögel zusammen. Es steht für Freundschaft oder Liebe zwischen zwei Menschen."},{"t":"Komari","d":"Als altes Symbol der Fruchtbarkeit und Schöpfung verkörpert das Komari das Leben und verbindet mit den Ahnen, die vorher lebten. Vergangenheit und Gegenwart sind darin verknüpft, was das Band des Volkes der Rapa Nui zu seinen Ahnen stärkt.","dKid":"Ein sehr altes Symbol, das für das Leben und die Familie steht, verbunden mit den Ahnen."},{"t":"Honu","d":"Inspiriert von der Meeresschildkröte und ihrer großen spirituellen Bedeutung, steht sie für ein langes Leben und die Führung durch die Ahnen. Den Mythen nach schenkt sie jedem, der sie sieht, eine sichere Reise, als Zeichen der Ahnenwächter, die über ihr Volk wachen.","dKid":"Die Meeresschildkröte ist ein heiliges Tier. Man glaubt, dass sie Glück bringt und die Menschen beschützt."},{"t":"Zeremonienwaffe (Ua und Paoa)","d":"Viel mehr als ein einfaches Kampfwerkzeug war diese heilige Waffe auch ein Symbol für Macht und Rituale. In den Händen der Krieger drückte sie Autorität und Schutz über das Land des Volkes aus.","dKid":"Diese Holzwaffe wurde bei Festen benutzt und zeigte, dass ihr Besitzer mächtig war."},{"t":"Mangai","d":"Ein auf ganz Rapa Nui verbreiteter Gegenstand und ein Symbol, das als wertvollstes Objekt ihrer Kultur galt. Als Zeichen für Fülle und Wohlstand half das Mangai, so glaubte man, das Meer zu beherrschen und die spirituelle Verbindung zu den Gottheiten des Ozeans zu bewahren.","dKid":"Ein sehr wertvoller Angelhaken. Die Bewohner glaubten, dass er beim Fischen half und das Meer beschützte."},{"t":"Manutara","d":"Der heilige Vogel der Rapa Nui, sein Name bedeutet „Glücksvogel“. Seine Ankunft kündigte die Erneuerung des Lebens und den Wechsel der Jahreszeiten an: Die Nahrung kam reichlich zurück, und das Volk konnte weiterleben.","dKid":"Ein Glücksvogel! Wenn er auf die Insel kam, bedeutete das, dass es bald reichlich Essen geben würde."},{"t":"Make Make","d":"Diese Figur wird meist mit dem Schöpfergott Make Make verbunden. Der Legende nach erschuf er die Erde und ließ dann aus der roten Erde unter sich den Mann und danach die Frau entstehen. So ist dieser Gott mit der Schöpfung, der Fruchtbarkeit und der spirituellen Autorität verbunden.","dKid":"Das ist der Schöpfergott der Rapa Nui. Man erzählt, dass er die Erde erschaffen hat und dann die ersten Männer und Frauen."}]},"maya":{"name":"Die Maya","tag":"Mesoamerika · Kalender und Stadtstaaten","bio":{"birth":"Um 2000 v. Chr., in den Wäldern des heutigen Yucatán, Guatemala und Belize.","death":"Der Niedergang der großen Städte im Süden beginnt um 800–900 n. Chr., aus noch umstrittenen Gründen (Dürren, Kriege, ausgelaugte Böden). Der Norden der Maya besteht bis zur spanischen Eroberung im 16. Jahrhundert.","path":"Die Maya bauten rivalisierende Stadtstaaten mit Pyramiden und Stelen, entwickelten eine komplexe Hieroglyphenschrift und ein Zahlensystem mit der Null.","vision":"Sie sahen die Zeit als zyklisch und heilig an, bestimmt von mehreren ineinandergreifenden Kalendern, die das religiöse, landwirtschaftliche und politische Leben regelten."},"bioKid":{"birth":"Diese Zivilisation entstand vor etwa 4000 Jahren in den Wäldern Mittelamerikas.","death":"Viele große Maya-Städte wurden um das Jahr 900 verlassen, vielleicht wegen Dürren oder Kriegen.","path":"Die Maya bauten riesige Pyramiden und erfanden eine Schrift aus Bildzeichen, den Glyphen.","vision":"Sie glaubten, dass die Zeit sich im Kreis dreht, und beobachteten sie mit mehreren Kalendern."},"items":[{"t":"Der Mais","d":"Mais war das Herzstück der Ernährung der Maya und ganz Mesoamerikas. In vorspanischer Zeit war er so wichtig, dass er als einer der Gründe für den Übergang von nomadischen Jägern und Sammlern zu sesshaften Bauern gilt. Die Mythen zeugen davon: Die Menschen der Maya sollen aus Maisteig geformt worden sein. In der Schöpfungslehre der Maya dienten die Zyklen von Leben, Tod und Wiedergeburt des Maisgottes als Vorbild für das Leben eines Ajaw (Herrschers).","dKid":"Mais war das wichtigste Essen der Maya. Dank ihm konnten sie aufhören, zum Jagen umherzuziehen, und Dörfer bauen. Ihre Legenden erzählen sogar, dass die ersten Menschen aus Maisteig gemacht wurden!"},{"t":"Pyramide von Chichén Itzá","d":"Auch El Castillo genannt. Die Plattform auf der Spitze der Pyramide diente religiösen Zeremonien zu Ehren von Kukulkán, dem Schlangengott der Maya. Chichén Itzá war eine der wichtigsten Städte der Maya-Kultur, vermutlich das Zentrum eines Bundes von Stadtstaaten. Sie blühte zwischen 750 und 1200 n. Chr.","dKid":"Man nennt sie auch El Castillo, „die Burg“. Ganz oben hielten die Maya Zeremonien für Kukulkán ab, ihren Schlangengott. Chichén Itzá war vor etwa 1000 Jahren eine der größten Maya-Städte."},{"t":"Glyphen (Maya-Schrift)","d":"Eine Glyphe ist ein Schriftzeichen der Maya, das eine Silbe, ein ganzes Wort oder eine Idee darstellt. Die Schrift verbindet Logogramme (Zeichen für eine Idee) und Silbenzeichen (Zeichen für eine Silbe) zu Schriftblöcken und komplexen Texten. Es ist ein gemischtes, sogenanntes logosyllabisches System, das sowohl Logogramme als auch Lautzeichen verwendet, darunter lautliche Ergänzungen.","dKid":"Glyphen sind die Bildzeichen der Maya-Schrift. Eine Glyphe kann einen Laut, ein ganzes Wort oder eine Idee darstellen. Zusammengesetzt schrieben die Maya echte Geschichten, in Stein gemeißelt."},{"t":"Tzolk'in","d":"Moderner Name für den heiligen 260-Tage-Zyklus der Maya-Kultur, der das zeremonielle Leben bestimmte. Er folgt einem Zwanzigersystem und kombiniert einen Zyklus aus 13 Zahlen mit 20 Tagesnamen, sodass in den 260 Tagen des Zyklus einzigartige Kombinationen entstehen.","dKid":"Das ist der heilige Kalender der Maya. Er dauert 260 Tage und mischt 13 Zahlen mit 20 Tagesnamen. Damit wählten sie die Daten für Feste und Zeremonien."},{"t":"Jaguar (Balam)","d":"Als König der Raubkatzen Mesoamerikas hatte der Jaguar bei den Maya eine vielschichtige Bedeutung, verbunden mit der Macht der Herrscher (Ajaw). Als nachtaktives Tier wurde er auch mit den Mächten der Nacht und der Unterwelt verbunden. Seine Gestalt war eng mit schamanischen Ritualen verknüpft, bei denen sich Priester in Tiere verwandelten, um symbolisch übernatürliche Kräfte zu erlangen.","dKid":"Der Jaguar ist der König der Raubkatzen Amerikas. Für die Maya stand er für die Stärke der Könige. Weil er nachts jagt, verband man ihn auch mit der Welt der Nacht und den magischen Kräften der Priester."},{"t":"Kukulkán (Gefiederte Schlange)","d":"Sein Name kommt von k'uk'ul (gefiedert) und kan (Schlange). Der Gott der gefiederten Schlange erscheint in ganz Mesoamerika unter verschiedenen Namen: Quetzalcóatl bei den Tolteken und Azteken, Kukulkán bei den Maya von Yucatán, Gucumatz bei den K'iche'-Maya in Guatemala. Die mesoamerikanischen Kulturen stellten ihn vor allem als Schöpfergott dar, der Wind und Regen bringt. Sein Tempel stand in Chichén Itzá. Seine Gestalt verbindet den Quetzalvogel mit einer Schlange, deren offenes Maul den Eingang zur Unterwelt darstellt.","dKid":"Kukulkán ist der Gott der gefiederten Schlange: eine Mischung aus Schlange und Quetzalvogel. Für die Maya hatte er die Welt erschaffen und brachte Wind und Regen. Sein Tempel steht in Chichén Itzá."},{"t":"Der Krieg der Maya","d":"Lange sah man die Maya nicht als kriegerisches Volk an (anders als die Azteken), doch Konflikte waren in ihrer Kultur allgegenwärtig. Kriege zwischen Maya-Stadtstaaten hatten wirtschaftliche, zeremonielle und Prestigegründe. Hinweise zeigen, wie wichtig die Gefangennahme von Adligen für Menschenopfer war. Die häufigsten Waffen waren Speere und Obsidianmesser für den Nahkampf.","dKid":"Die Maya-Städte führten oft Krieg gegeneinander, um reicher oder mächtiger zu werden. Die Krieger kämpften mit Speeren und Messern aus Obsidian, einem schwarzen, sehr scharfen Stein."},{"t":"Das Ballspiel","d":"Ein rituelles Spiel mit mystischer und militärischer Bedeutung, beliebt in ganz Mesoamerika. In der Maya-Kultur traten zwei Mannschaften gegeneinander an, die die Unterwelt und die Oberwelt in ihrem ewigen Kampf darstellten. In der späten (postklassischen) Maya-Zeit kam ein Steinring hinzu, der auch in der Kultur der Azteken genutzt wurde.","dKid":"Das war der große Sport der Maya, aber auch eine Zeremonie. Zwei Mannschaften spielten mit einem Ball: Eine stand für die untere Welt, die andere für die obere Welt. Später musste man den Ball durch einen Steinring bringen."}]},"rome":{"name":"Das antike Rom","tag":"Römisches Reich · Recht und Legionen","bio":{"birth":"Der Legende nach 753 v. Chr. von Romulus gegründet. Die Republik entsteht 509 v. Chr., das Kaiserreich 27 v. Chr.","death":"Das Weströmische Reich bricht 476 n. Chr. zusammen, während sein östlicher, byzantinischer Teil noch fast tausend Jahre besteht.","path":"Von einer italienischen Stadt zu einem Mittelmeerreich: Rom hinterließ einem großen Teil Europas sein Recht, seine Ingenieurskunst (Straßen, Aquädukte), sein in Legionen gegliedertes Heer und seine Sprache, Latein.","vision":"Die Römer schätzten Bürgerdisziplin, Gesetz und Ausdehnung, zusammengefasst in der Formel SPQR: Senat und Volk von Rom regieren gemeinsam."},"bioKid":{"birth":"Rom wurde der Legende nach 753 vor Christus von einem Mann namens Romulus gegründet.","death":"Das Römische Reich brach 476 nach Christus zusammen, aber sein östlicher Teil bestand noch lange.","path":"Die Römer bauten Straßen, Aquädukte für das Wasser und ein sehr mächtiges Heer, die Legionen.","vision":"Sie mochten Regeln und Gesetze und fanden, dass Senat und Volk gemeinsam regieren sollten."},"items":[{"t":"Lorbeerkranz","d":"Aus Lorbeerblättern geflochten, war dieser Kranz eine große Ehre. Er wurde Helden und Heerführern überreicht und zeigte ihren hohen Rang und ihren Triumph im Dienst des römischen Staates.","dKid":"Dieser Blätterkranz belohnte Soldaten und Anführer, die eine große Schlacht gewonnen hatten."},{"t":"Römischer Schild (Scutum)","d":"Dieser von den Legionären getragene Schild hatte je nach Truppe und Zeit unterschiedliche Muster. Er verkörperte die Disziplin und die Kampfkraft der vielen Heere Roms.","dKid":"Dieser große Schild schützte die römischen Soldaten, die Legionäre, im Kampf."},{"t":"Jupiters Blitz","d":"Als Waffe des Gottes Jupiter stand dieses Symbol für seine Herrschaft über den Himmel. Als Zeichen seiner absoluten Macht half ihm der Blitz, über Götter wie Sterbliche zu herrschen.","dKid":"Der Blitz war die Waffe des Gottes Jupiter, des Anführers aller römischen Götter."},{"t":"Rutenbündel (Fasces)","d":"Dieses alte Symbol der Autorität wurde von den Wachen getragen, die die Beamten beschützten. Aus Birken- oder Ulmenholz band es Ruten um ein Beil und verkörperte so römische Stärke und Macht.","dKid":"Dieses Bündel aus Stöcken um ein Beil zeigte die Macht der römischen Anführer."},{"t":"Galea-Helm","d":"Der Standardhelm der römischen Legionäre, oft aus Bronze oder Eisen geschmiedet. Als Symbol der Stärke der Legion verkörperte er für seine Träger den Kampfgeist, den sie in sich trugen.","dKid":"Dieser Metallhelm schützte im Krieg den Kopf der römischen Soldaten."},{"t":"Römischer Adler (Aquila)","d":"Als wichtigstes Feldzeichen verkörperte der Adler die Macht, die Stärke und den Mut Roms. Dieses Symbol inspirierte später auch andere Herrscher, etwa Napoleon I., der ihn für seine kaiserlichen Regimenter übernahm.","dKid":"Der Adler war das heiligste Zeichen der römischen Heere. Ihn zu verlieren war eine große Schande."},{"t":"SPQR","d":"Als Symbol der doppelten Macht der römischen Zivilisation bedeutet SPQR „Senatus Populusque Romanus“, der Senat und das Volk von Rom. In der ganzen Gesellschaft präsent, zeigte es das einzigartige Gleichgewicht zwischen dem Senat und den römischen Bürgern.","dKid":"Diese vier Buchstaben bedeuten „der Senat und das Volk von Rom“. Sie waren überall in Rom zu sehen!"},{"t":"Amphore","d":"Als typisches Gefäß des antiken Roms erfüllte die Amphore zwei wichtige Aufgaben. Aus gebranntem Ton gefertigt, diente sie zum Lagern und Transportieren von Wein, Öl und Getreide und trug oft Stempel, die vom römischen Alltag und Handel erzählen.","dKid":"Dieses große Tongefäß diente dazu, Wein, Öl oder Weizen zu transportieren."}]},"egypt":{"name":"Das alte Ägypten","tag":"Niltal · Pharaonen und Pyramiden","bio":{"birth":"Um 3100 v. Chr., mit der Vereinigung von Ober- und Unterägypten unter einem Pharao.","death":"Ägypten verliert 30 v. Chr. seine Unabhängigkeit, beim Tod von Kleopatra VII., der letzten Königin der ptolemäischen Dynastie, und wird Teil Roms.","path":"Fast dreitausend Jahre lang bauten die Ägypter Pyramiden und Tempel entlang des Nils, erfanden die Hieroglyphenschrift und entwickelten fortgeschrittenes Wissen in Medizin und Astronomie.","vision":"Sie glaubten an ein Leben nach dem Tod, in dem das Herz des Verstorbenen gegen die Göttin Maat gewogen wurde, und mumifizierten ihre Toten, um sie auf diesen Übergang in die Ewigkeit vorzubereiten."},"bioKid":{"birth":"Das alte Ägypten entstand vor etwa 5000 Jahren entlang des Flusses Nil.","death":"Die letzte Königin Ägyptens, Kleopatra, starb 30 vor Christus, und Ägypten wurde römisch.","path":"Die Ägypter bauten riesige Pyramiden und erfanden eine Schrift aus Bildern, die Hieroglyphen.","vision":"Sie glaubten an ein Leben nach dem Tod und mumifizierten die Körper, um sie auf diese große Reise vorzubereiten."},"items":[{"t":"Bastet","d":"Diese Gottheit des alten Ägypten wurde als Schutzgöttin und Göttin der Fruchtbarkeit verehrt. Bastet wachte über die Häuser und soll manchmal in Gestalt einer Hauskatze auf die Erde gekommen sein.","dKid":"Bastet ist die Katzengöttin. Sie beschützte die Häuser und die Familien."},{"t":"Horusauge","d":"Das Horusauge ist als Symbol für Schutz und Heilung weit verbreitet und bei Lebenden wie Toten bekannt. Der Mythos erzählt, dass es im Kampf verletzt und dann von den Göttern wiederhergestellt wurde und so zu einem mächtigen Amulett wurde.","dKid":"Dieses Symbol schützt vor Gefahr. Die Ägypter glaubten, dass es Glück bringt und heilt."},{"t":"Re-Harachte","d":"Diese älteste und wichtigste Gottheit Ägyptens, ein Falkengott und Sohn von Isis und Osiris, trägt viele Symbole. Vor allem verkörpert er Schutz und königliche Macht und sorgt dafür, dass das Licht über die Dunkelheit zurückkehrt.","dKid":"Dieser Falkengott stand für die Sonne und beschützte die Pharaonen, die Könige Ägyptens."},{"t":"Lotusblume","d":"Die am Nil blühende Lotusblume verband die ägyptische Gesellschaft mit der Sonne und den Göttern und stand für Schöpfung, Leben und Wiedergeburt. Man findet sie in Gräbern und Tempeln gemalt, als Erinnerung an die Erneuerung des Lebens.","dKid":"Diese Blume öffnet sich jeden Morgen mit der Sonne. Sie steht für ein neues Leben, das beginnt."},{"t":"Anch","d":"Das Anch gilt als Schlüssel des Lebens. Es ist ein ägyptisches Kreuz, das oft von Göttern getragen und Pharaonen überreicht wurde. Manche sehen darin das allererste Kreuz, ein Symbol für ewiges Dasein und das Leben nach dem Tod.","dKid":"Das ist der Schlüssel des Lebens! Die Ägypter glaubten, dass er ewiges Leben schenkt."},{"t":"Horus","d":"Bevor er mit dem Sonnengott Re zu Re-Harachte verschmolz, galt Horus als lebendiger Geist der Pharaonen. Er flog über das Land und verteidigte Ägypten gegen Chaos und Ungerechtigkeit.","dKid":"Horus ist ein Falkengott, der Ägypten und seine Pharaonen vor Gefahr beschützte."},{"t":"Skarabäus","d":"Der Skarabäus wurde mit dem Gott Chepre verbunden, der die Sonne jeden Tag über den Himmel rollen sollte, so wie der Käfer seine Mistkugel über den Boden rollt. Jeder Kreislauf stand für eine Chance auf Wiedergeburt und Verwandlung.","dKid":"Dieser kleine Käfer stand für Erneuerung. Die Ägypter glaubten, dass er der Sonne half, jeden Tag aufzugehen."},{"t":"Feder der Maat","d":"Als wichtiger Gegenstand des ägyptischen Jenseits wurde die Feder der Maat auf eine Waage gegenüber dem Herzen des Verstorbenen gelegt, um zu entscheiden, ob die Seele des ewigen Lebens würdig war. Dieses Symbol für Wahrheit und Gleichgewicht hatte in der ägyptischen Kultur einen zentralen Platz.","dKid":"Nach dem Tod wurde das Herz eines Menschen mit dieser Feder gewogen, um zu sehen, ob er gerecht gewesen war."}]},"meso":{"name":"Mesopotamien","tag":"Sumer, Babylon, Assyrien · Keilschrift","bio":{"birth":"Um 3500 v. Chr. in Mesopotamien, im heutigen Irak, der Wiege der ersten Städte wie Uruk und Ur.","death":"Die Region verliert ihre politische Unabhängigkeit nach der Eroberung durch die persischen Achämeniden 539 v. Chr., auch wenn ihr kultureller Einfluss noch lange nachwirkt.","path":"Sumerer, Babylonier und dann Assyrer erfanden die Keilschrift, eines der ältesten bekannten Schriftsysteme, sowie die ersten schriftlichen Gesetzbücher wie das des Hammurabi.","vision":"Sie sahen die Welt von einer großen Götterwelt regiert, die mit den Gestirnen verbunden war, und hielten Gesetze, Mythen und Himmelsbeobachtungen auf Tontafeln fest."},"bioKid":{"birth":"Diese Zivilisation entstand vor etwa 5500 Jahren im heutigen Irak.","death":"Vor etwa 2500 Jahren verlor sie ihre Unabhängigkeit, erobert von den Persern.","path":"Die Bewohner erfanden eine der allerersten Schriften der Welt und die ersten geschriebenen Gesetze.","vision":"Sie glaubten, dass viele Götter die Welt regieren, jeder mit einem Stern oder Planeten verbunden."},"items":[{"t":"Dingir","d":"Dieses stilisierte Keilschriftzeichen, eher sumerischen als allgemein mesopotamischen Ursprungs, bezeichnete die Götter und Göttinnen des Himmels. Es steht für himmlische Autorität und göttliche Gegenwart unter den Menschen.","dKid":"Mit diesem sehr alten Zeichen schrieb man das Wort „Gott“ oder alles, was vom Himmel kommt."},{"t":"Mušḫuššu","d":"Dieser Mischwesen-Drache mit Schlangenkörper schmückte unter anderem das Ischtar-Tor am Eingang Babylons. Verbunden mit göttlicher Macht und Schutz, verkörpert er den Sieg über das Chaos, der es erlaubt, über die Welt zu herrschen.","dKid":"Dieser Fantasiedrache, eine Mischung aus mehreren Tieren, beschützte die Stadt Babylon."},{"t":"Gründungskegel","d":"Seine Form ist den Gründungskegeln nachempfunden, die man in heiligen Gebäuden Mesopotamiens vergrub. Sie ehrten die Götter und bekräftigten die Autorität der Könige und Städte, die sie errichten ließen.","dKid":"Diese kleinen Tonkegel wurden unter Gebäuden vergraben, um Glück zu bringen."},{"t":"Sichel des Sin","d":"Als wichtiges Symbol des Mondgottes Sin ist diese Sichel mit dem Vergehen der Zeit und göttlicher Führung verbunden. Sie zeigt die Rolle des Mondes in Kalendern und Ritualen und seine tiefe Verbindung mit der Weisheit.","dKid":"Diese Sichel steht für den Mondgott. Mit ihm zählte man die Tage und Monate."},{"t":"Stern des Schamasch","d":"Ähnlich dem Sonnen- und Sternsymbol des Schamasch, des Gottes der Gerechtigkeit. Die strahlenden Spitzen stehen für Licht, Wahrheit und Himmelsrichtungen, die Wellen ringsum für die Kraft der Sonne, alles auf der Erde leben zu lassen.","dKid":"Dieser Stern steht für den Sonnengott, der alles sieht und für Gerechtigkeit sorgt."},{"t":"Achtzackiger Stern der Ischtar","d":"Dieser Stern steht für Inanna/Ischtar, die Göttin der Liebe, der Fruchtbarkeit und des Krieges. Als einflussreiches Symbol in Mesopotamien zeigt er die Macht der Göttin über Schöpfung und Zerstörung.","dKid":"Dieser Stern steht für eine sehr mächtige Göttin, zugleich Göttin der Liebe und des Krieges."},{"t":"Lamassu","d":"Oft als Schutzgottheit gesehen, bewachte der Lamassu Paläste und Städte vor dem Bösen. Sein Löwenkörper steht für Stärke, seine Adlerflügel für Schnelligkeit und sein Menschenkopf für die Weisheit, die das Chaos aufhalten kann.","dKid":"Diese riesige Statue, halb Stier, halb Mensch, mit Flügeln, beschützte die Paläste vor Gefahr."},{"t":"Symbol der Erde","d":"Dieses grundlegende Zeichen bezeichnete die Erde selbst. Es steht für Beständigkeit und die greifbare Welt und verankert die Zivilisation im Boden, auf dem sie stand.","dKid":"Dieses Symbol stand einfach für die Erde selbst, den Boden, auf dem die Menschen lebten."}]},"china":{"name":"Das kaiserliche China","tag":"Chinesische Dynastien · Weisheit und Erfindungen","bio":{"birth":"Der Überlieferung nach um 2070 v. Chr., mit der Xia-Dynastie, deren genaue Ursprünge unter Historikern umstritten sind.","death":"Anders als die anderen Zivilisationen dieser Galerie ist die chinesische nie untergegangen: Sie hat sich über die Dynastien hinweg bis heute verwandelt.","path":"Als Wiege von Seide, Papier, Kompass und Buchdruck brachte das kaiserliche China auch beständige Philosophien wie den Konfuzianismus und den Daoismus hervor.","vision":"Das traditionelle chinesische Denken suchte die Harmonie zwischen Mensch, Gesellschaft und Universum, verkörpert durch das Gleichgewicht von Yin und Yang."},"bioKid":{"birth":"Der Legende nach entstand die erste chinesische Dynastie vor mehr als 4000 Jahren.","death":"Anders als die anderen Zivilisationen ist China nie verschwunden: Es gibt es heute noch!","path":"Die Chinesen erfanden Seide, Papier, den Kompass und den Buchdruck.","vision":"Sie glaubten, dass man das Gleichgewicht zwischen den Menschen, der Natur und dem Universum bewahren muss."},"items":[{"t":"Leiwen-Muster (Wolke und Donner)","d":"Bekannt als Wolken-und-Donner-Muster, erinnert diese Zeichnung an die Gewitter, die über Himmel und Erde ziehen. Seine endlose Bewegung steht für die Erhaltung des himmlischen Gleichgewichts.","dKid":"Diese Zeichnung steht für den Donner und die Wolken, die sich ständig am Himmel bewegen."},{"t":"Kranich","d":"Oft ein Symbol für hohen Rang, schmückte der Kranich die Abzeichen mächtiger Gelehrter unter den Ming- und Qing-Dynastien. In der chinesischen Kultur mit einem langen Leben verbunden, gilt er auch als Reittier der Unsterblichen, um zwischen Himmel und Erde zu reisen.","dKid":"Dieser elegante Vogel steht für ein langes Leben. Man glaubte, dass er bis in den Himmel reisen kann."},{"t":"Xiangyun (Glückswolke)","d":"Diese Wolke steht für Glück und gute Vorzeichen. Als altes Schmuckmotiv in chinesischer Architektur, Kleidung und auf Gegenständen soll ihre gewundene Form jedem, der sie benutzt, Segen bringen.","dKid":"Diese Wolke voller Spiralen bringt Glück und Freude."},{"t":"福 (Fú)","d":"Ein Symbol der chinesischen Kultur, das oft zum chinesischen Neujahr aufgehängt wird. Es bringt dem, der es trägt, Reichtum und Glück.","dKid":"Dieses chinesische Wort bedeutet „Glück“. Man hängt es oft zum chinesischen Neujahr auf."},{"t":"Fenghuang","d":"Dieser Vogel, der als chinesischer Phönix gilt, durchstreift die Welt und bringt Harmonie zwischen Himmel und Erde. Indem er das Chaos vertreibt, will er Gleichgewicht und Frieden schaffen.","dKid":"Das ist der chinesische Phönix! Er bringt Harmonie und Frieden überall dorthin, wo er fliegt."},{"t":"Yin und Yang (Taijitu)","d":"Ein wichtiges Symbol der Dualität für die Chinesen. Es zeigt, wie sich gegensätzliche Kräfte ergänzen und ausgleichen können. Die Kurve steht für eine ewige Bewegung, die Punkte erinnern daran, dass in jeder Kraft immer ein Teil der anderen wohnt.","dKid":"Dieses Symbol zeigt zwei gegensätzliche Kräfte, die sich ausgleichen, wie Tag und Nacht."},{"t":"Chinesischer Drache","d":"Als mächtigstes Symbol der chinesischen Kultur ist der Drache ihr Wahrzeichen schlechthin. Er steht für Stärke, Weisheit und kaiserliche Macht und erhebt sich stolz inmitten seines Volkes.","dKid":"Der Drache ist das mächtigste Symbol Chinas. Er steht für Stärke und Weisheit."},{"t":"Bagua","d":"Dieses Symbol steht für das Gleichgewicht und die acht Grundkräfte. Jede spielt eine Rolle in der Natur und im Wandel und formt die Muster der Wirklichkeit und des Schicksals.","dKid":"Dieses achteckige Symbol steht für die Kräfte der Natur und des Universums."}]}},
  it:{"einstein": {"name": "Albert Einstein", "tag": "Relatività · Fisica moderna", "bio": {"birth": "14 marzo 1879 a Ulm, Germania", "death": "18 aprile 1955 a Princeton, Stati Uniti", "path": "Mentre lavora all'ufficio brevetti di Berna, nel 1905 pubblica diversi articoli che rivoluzionano la fisica. Professore a Zurigo, Praga e poi Berlino, nel 1933 fugge dalla Germania nazista per Princeton, dove conclude la sua carriera.", "vision": "Credeva nella semplicità e nell'armonia delle leggi della natura, e si batté per la pace e per un uso responsabile della scienza."}, "bioKid": {"birth": "Nato il 14 marzo 1879 in Germania.", "death": "Morto il 18 aprile 1955 negli Stati Uniti.", "path": "Prima ha lavorato in un ufficio, poi è diventato un grandissimo scienziato, famoso in tutto il mondo.", "vision": "Pensava che la scienza dovesse essere semplice e aiutare a portare la pace nel mondo."}, "items": [{"t": "La scoperta dell'einsteinio", "d": "Questo elemento porta il nome di Albert Einstein, anche se non l'ha scoperto lui. È stato chiamato così in suo onore, per l'importanza del suo lavoro per la fisica moderna. L'einsteinio, numero atomico 99, fu identificato nel 1952 nei residui di un'esplosione termonucleare.", "dKid": "Un elemento chimico porta il nome di Einstein per rendergli onore! È stato scoperto dopo un'esplosione molto potente."}, {"t": "La teoria della relatività ristretta", "d": "Pubblicata nel 1905, ha cambiato profondamente la nostra comprensione dello spazio e del tempo. Mostra che spazio e tempo sono legati e che il modo in cui li misuriamo dipende dal movimento dell'osservatore. Quando un oggetto si muove vicino alla velocità della luce, per lui il tempo scorre più lentamente e le lunghezze si accorciano nella direzione del moto. Questa teoria ha portato anche alla famosa relazione tra massa ed energia: E = mc².", "dKid": "Einstein ha dimostrato che il tempo non scorre sempre alla stessa velocità. Più vai veloce, più il tempo rallenta!"}, {"t": "Le opere scientifiche di Einstein", "d": "Albert Einstein scrisse molti articoli scientifici importanti, oltre a diversi libri e raccolte di conferenze sulla relatività e su altre grandi idee della fisica. Uno dei titoli più noti è Il significato della relatività. Queste pubblicazioni hanno diffuso le sue idee sullo spazio-tempo, l'energia, la luce e la struttura dell'universo.", "dKid": "Einstein ha scritto tanti libri per spiegare le sue idee sullo spazio, il tempo e la luce."}, {"t": "L'equazione massa-energia", "d": "La famosa formula E = mc² esprime l'equivalenza tra massa ed energia. Significa che una piccola quantità di massa può trasformarsi in un'enorme quantità di energia. Questa relazione è fondamentale per capire l'energia nucleare e il funzionamento delle stelle.", "dKid": "La sua formula E = mc² dice che un pezzettino di materia può dare un'enorme quantità di energia."}, {"t": "La relatività generale e la curvatura dello spazio-tempo", "d": "Pubblicata nel 1915, descrive la gravità come la curvatura dello spazio-tempo causata dalla massa e dall'energia. Gli oggetti massicci come stelle e pianeti deformano lo spazio-tempo intorno a sé, e questa curvatura influenza il movimento degli altri corpi. Questa teoria fu un passo decisivo nella nostra comprensione dell'universo.", "dKid": "Einstein ha spiegato che le cose molto pesanti, come le stelle, curvano lo spazio intorno a sé, un po' come una palla su un trampolino."}, {"t": "La dilatazione del tempo", "d": "La teoria della relatività prevede che il tempo non scorra allo stesso ritmo a seconda della velocità o dell'intensità della gravità. Chi viaggiasse vicino alla velocità della luce, o si trovasse vicino a un oggetto molto massiccio, vedrebbe il proprio tempo scorrere più lentamente di chi è in condizioni normali.", "dKid": "Se viaggi davvero velocissimo, per te il tempo passa più piano che per chi è rimasto sulla Terra!"}, {"t": "La spiegazione dell'effetto fotoelettrico", "d": "Nel 1905 Einstein diede una spiegazione decisiva dell'effetto fotoelettrico, proponendo che la luce sia fatta di quanti di energia, oggi chiamati fotoni. Dimostrò che ogni fotone trasporta una quantità precisa di energia, il che spiega perché alcuni materiali emettono elettroni quando vengono colpiti dalla luce. Questo lavoro gli valse il premio Nobel per la fisica nel 1921.", "dKid": "Einstein ha scoperto che la luce è fatta di piccoli pacchetti di energia chiamati fotoni. Per questa idea ha vinto un premio Nobel."}, {"t": "Il moto browniano", "d": "Nel 1905 Einstein diede una spiegazione teorica del movimento casuale di piccole particelle sospese in un fluido. Dimostrò che deriva dagli urti continui con le molecole del fluido. Il suo lavoro fu una prova importante dell'esistenza di atomi e molecole e ebbe un ruolo fondamentale nella teoria atomica della materia.", "dKid": "Einstein ha spiegato perché le particelle piccolissime si agitano sempre nell'acqua: vengono spinte da atomi invisibili."}]}, "curie": {"name": "Marie Curie", "tag": "Radioattività · Due premi Nobel", "bio": {"birth": "7 novembre 1867 a Varsavia, Polonia", "death": "4 luglio 1934 in Alta Savoia, Francia", "path": "Arriva a Parigi per studiare e diventa la prima donna professoressa alla Sorbona. Con Pierre Curie scopre il polonio e il radio, poi fonda l'Istituto del Radio.", "vision": "Voleva che la scienza fosse al servizio dell'umanità e che la ricerca fosse aperta alle donne, e lo dimostrò attrezzando unità radiologiche mobili durante la guerra."}, "bioKid": {"birth": "Nata il 7 novembre 1867 in Polonia.", "death": "Morta il 4 luglio 1934 in Francia.", "path": "È venuta a studiare a Parigi ed è diventata una scienziata famosa che ha scoperto due nuovi elementi chimici.", "vision": "Voleva che la scienza aiutasse tutti, ragazze e ragazzi."}, "items": [{"t": "La provetta da laboratorio", "d": "Rappresenta le sue ricerche pionieristiche sulla radioattività. Con Pierre Curie condusse molti esperimenti su sostanze radioattive che portarono alla scoperta del polonio e del radio nel 1898. Questo oggetto rappresenta le lunghe ore di lavoro, il rigore scientifico e le dure condizioni in cui lavorava. Alcuni oggetti e documenti del suo laboratorio sono ancora radioattivi oggi.", "dKid": "Questa provetta ricorda le lunghe ore che Marie Curie passava a fare esperimenti nel suo laboratorio."}, {"t": "La scoperta del radio", "d": "Marie Curie scoprì il radio con Pierre Curie nel 1898 studiando le sostanze radioattive. La coppia mise a punto metodi per separarlo dai minerali di uranio, che permisero di identificare e studiare l'elemento. Il radio ebbe un ruolo importante nella ricerca sulla radioattività e fu poi usato in medicina, prima che se ne capissero bene i pericoli.", "dKid": "Marie e Pierre Curie hanno scoperto il radio nel 1898, un elemento che brilla ed è radioattivo."}, {"t": "La scoperta del polonio", "d": "Marie Curie identificò il polonio con Pierre Curie nel 1898 durante i suoi lavori sulle sostanze radioattive. Scelse il nome in onore del suo paese d'origine, la Polonia. Questa scoperta rafforzò l'idea che la radioattività sia una proprietà dell'atomo stesso e non solo il risultato di una reazione chimica.", "dKid": "Marie Curie ha scoperto il polonio e gli ha dato il nome del suo paese, la Polonia."}, {"t": "La radioattività", "d": "Marie Curie ebbe un ruolo fondamentale nello studio della radioattività alla fine degli anni 1890. Il fenomeno era stato osservato per primo da Henri Becquerel nel 1896, ma Marie Curie lo studiò in modo sistematico e coniò la parola radioattività. Il suo lavoro cambiò profondamente la comprensione della materia, mostrando che l'atomo non era indivisibile come si credeva.", "dKid": "Marie Curie ha studiato la radioattività, un'energia invisibile emessa da alcuni elementi. Ha perfino inventato questa parola!"}, {"t": "Il microscopio", "d": "Il microscopio può rappresentare la precisione e il rigore scientifico di Marie Curie. Tuttavia non è tra gli oggetti più direttamente legati alle sue scoperte sulla radioattività. Per mostrare il suo lavoro in modo più fedele, di solito è meglio presentare i suoi strumenti di laboratorio, i campioni, i quaderni o le apparecchiature usate per studiare le sostanze radioattive.", "dKid": "Il microscopio ricorda quanto fosse precisa Marie Curie, anche se non è l'oggetto più legato alle sue scoperte."}, {"t": "Il becco Bunsen", "d": "Il becco Bunsen è un simbolo credibile del lavoro di laboratorio di Marie Curie, perché questo tipo di strumento era molto usato in chimica per riscaldare sostanze ed effettuare separazioni. È meglio presentarlo come simbolo del lavoro sperimentale in laboratorio che come uno dei suoi oggetti emblematici.", "dKid": "Questo strumento serviva a scaldare le sostanze nel suo laboratorio, come facevano tutti i chimici dell'epoca."}, {"t": "I premi Nobel", "d": "Marie Curie ricevette due premi Nobel. Nel 1903 condivise il Nobel per la fisica con Pierre Curie e Henri Becquerel per i loro lavori sulle radiazioni. Nel 1911 ricevette il Nobel per la chimica per la scoperta del polonio e del radio, l'isolamento del radio e lo studio dei suoi composti. È l'unica donna ad aver vinto due premi Nobel e l'unica persona ad averli vinti in due scienze diverse.", "dKid": "Marie Curie ha vinto due premi Nobel, uno in fisica e uno in chimica. È l'unica persona al mondo ad esserci riuscita in due scienze diverse!"}, {"t": "Le auto radiologiche", "d": "Durante la Prima guerra mondiale, Marie Curie fece attrezzare automobili radiologiche mobili per portare i raggi X il più vicino possibile al fronte. Soprannominati più tardi le “piccole Curie”, questi veicoli aiutarono a curare i feriti permettendo ai chirurghi di trovare rapidamente proiettili e lesioni interne. Mostrano l'impegno di Marie Curie per la scienza, ma anche per la medicina di guerra.", "dKid": "Durante la guerra, Marie Curie ha inventato delle auto con apparecchi a raggi X per curare meglio i soldati feriti."}]}, "tesla": {"name": "Nikola Tesla", "tag": "Elettricità · Corrente alternata", "bio": {"birth": "10 luglio 1856 a Smiljan, Impero austriaco", "death": "7 gennaio 1943 a New York, Stati Uniti", "path": "Ingegnere emigrato negli Stati Uniti, lavora per poco tempo con Edison prima di sviluppare da solo il sistema a corrente alternata e depositare centinaia di brevetti.", "vision": "Visionario, sognava un'energia senza fili per tutti e credeva che la tecnologia potesse liberare l'umanità."}, "bioKid": {"birth": "Nato il 10 luglio 1856 in Europa.", "death": "Morto il 7 gennaio 1943 negli Stati Uniti.", "path": "Ha inventato tante macchine elettriche che usiamo ancora oggi.", "vision": "Sognava di portare elettricità gratuita a tutti, in tutto il mondo."}, "items": [{"t": "I numeri 3, 6 e 9", "d": "Nikola Tesla dava un'importanza particolare ai numeri 3, 6 e 9. Li considerava quasi mistici e pensava che rivelassero schemi fondamentali dell'universo. Questa idea appartiene più alla sua filosofia personale che a una teoria scientifica dimostrata. Eppure continua a incuriosire e alimenta molte discussioni sulla sua personalità.", "dKid": "Tesla adorava i numeri 3, 6 e 9. Pensava che nascondessero segreti sull'universo."}, {"t": "La corrente alternata", "d": "La corrente alternata è una corrente elettrica che cambia direzione regolarmente. A differenza della corrente continua, oscilla avanti e indietro, e questo permette di trasportare l'elettricità in modo efficiente su lunghe distanze. Questo principio è al centro delle reti elettriche moderne e dei grandi progressi di Nikola Tesla.", "dKid": "È una corrente elettrica che cambia direzione molto spesso. Permette all'elettricità di viaggiare lontanissimo, fino a casa tua!"}, {"t": "La torre di Wardenclyffe", "d": "Nikola Tesla era molto interessato a trasmettere energia e informazioni senza fili. La torre di Wardenclyffe fu costruita per sperimentare la trasmissione senza fili a lunga distanza. Anche se il progetto non fu mai completato né usato come Tesla sperava, mostra quanto fosse audace la sua visione e quanto volesse cambiare le comunicazioni e l'accesso all'energia.", "dKid": "Tesla voleva costruire una torre gigante per mandare energia senza fili in tutto il mondo. Il progetto non è mai stato finito."}, {"t": "I piccioni di Tesla", "d": "Negli ultimi anni, a New York, Nikola Tesla dedicò molto tempo e denaro ai piccioni. Li nutriva ogni giorno nei parchi, ne portava alcuni nella sua stanza d'albergo e curava quelli feriti. Raccontava di essere profondamente legato a una colomba bianca e disse che, quando lei morì, sentì che il suo lavoro era finito. Questo piccione ricorda il lato solitario, sensibile e commovente di questo genio dell'elettricità.", "dKid": "Tesla adorava i piccioni! A New York li nutriva ogni giorno e curava quelli feriti, a volte nella sua stanza d'albergo."}, {"t": "La bobina di Tesla", "d": "La bobina di Tesla è un circuito trasformatore risonante inventato nel 1891. Produce elettricità ad altissima tensione, alta frequenza e bassa corrente. Tesla la usò nelle sue ricerche sulla risonanza elettrica, sulle scariche ad alta frequenza e sulla trasmissione senza fili. Oggi si usa soprattutto in dimostrazioni scientifiche, esperimenti e in alcuni dispositivi elettronici e radio.", "dKid": "Questa macchina fa grandi scintille elettriche! Si usa ancora oggi per esperimenti divertenti."}, {"t": "Il motore elettrico", "d": "Alla fine degli anni 1880, Tesla sviluppò un motore a corrente alternata basato su un campo magnetico rotante. Trasformava l'energia elettrica in movimento in modo più efficiente e affidabile di molti modelli precedenti. La sua invenzione fu importantissima per le macchine industriali, gli elettrodomestici e molti dispositivi moderni.", "dKid": "Tesla ha inventato un motore che funziona a corrente alternata, un'invenzione che si trova oggi in tantissime macchine."}, {"t": "I segnali radio", "d": "Nikola Tesla fu uno dei pionieri della trasmissione senza fili. I suoi esperimenti mostrarono che si potevano inviare segnali a distanza senza fili, contribuendo allo sviluppo della radio. Anche se l'invenzione della radio fu poi discussa e attribuita a più persone, il lavoro di Tesla ebbe un ruolo importante nelle radiocomunicazioni moderne.", "dKid": "Tesla faceva esperimenti per mandare messaggi senza fili, anni prima dell'invenzione della radio."}, {"t": "Il campo magnetico rotante", "d": "Scoperto da Tesla nel 1882, ebbe un ruolo fondamentale nello sviluppo della corrente alternata. Un campo magnetico rotante si crea quando correnti alternate attraversano più bobine disposte in modo adatto, producendo un campo che gira nello spazio. Questo principio è alla base dei motori elettrici moderni e di molti sistemi elettrici.", "dKid": "Tesla ha scoperto come far girare un campo magnetico, un'idea chiave per i suoi motori elettrici."}]}, "newton": {"name": "Isaac Newton", "tag": "Gravità · Meccanica classica", "bio": {"birth": "4 gennaio 1643 a Woolsthorpe, Inghilterra", "death": "31 marzo 1727 a Londra, Inghilterra", "path": "Professore a Cambridge, pubblica i Principia Mathematica nel 1687, poi diventa direttore della Zecca reale e presidente della Royal Society.", "vision": "Credeva che l'universo obbedisca a leggi matematiche universali, razionali e alla portata della ragione umana."}, "bioKid": {"birth": "Nato il 4 gennaio 1643 in Inghilterra.", "death": "Morto il 31 marzo 1727 a Londra.", "path": "Ha scritto un libro importantissimo che spiega come si muovono le cose nell'universo.", "vision": "Pensava che tutto nell'universo segua regole che possiamo capire con la matematica."}, "items": [{"t": "Il newton, unità di forza", "d": "Il newton, simbolo N, è l'unità di forza del Sistema internazionale di unità. Porta il nome di Isaac Newton in onore dei suoi lavori sulle leggi del moto. Un newton è la forza necessaria per accelerare una massa di 1 chilogrammo di 1 metro al secondo quadrato. Si usa in fisica, in ingegneria e in molti calcoli di forze.", "dKid": "L'unità che serve a misurare la forza, il newton, porta il suo nome per rendergli onore."}, {"t": "La mela, simbolo della scoperta", "d": "La mela è diventata il simbolo più famoso legato a Isaac Newton. Secondo la tradizione, vedere una mela cadere da un albero lo fece riflettere sulla gravità. Anche se la storia è in parte leggenda, riassume bene lo spirito scientifico di Newton: osservare un fatto semplice per trovare una legge universale. Da allora la mela rappresenta la curiosità, l'osservazione e la scoperta scientifica.", "dKid": "La leggenda dice che una mela è caduta in testa a Newton e gli ha fatto venire l'idea della gravità!"}, {"t": "Gli esperimenti con il prisma", "d": "Negli anni 1660 Newton fece esperimenti con i prismi per studiare la luce. Facendo passare la luce del sole attraverso un prisma, mostrò che si scompone in più colori, formando lo spettro visibile. Ne concluse che la luce bianca è composta da tutti questi colori. I suoi lavori ebbero un ruolo importante nello sviluppo dell'ottica.", "dKid": "Newton ha fatto passare un raggio di luce in un prisma e ha scoperto che contiene tutti i colori dell'arcobaleno."}, {"t": "Il calcolo infinitesimale", "d": "Alla fine del XVII secolo Newton sviluppò un metodo matematico oggi chiamato calcolo infinitesimale, che comprende il calcolo differenziale e integrale. Serve a studiare i cambiamenti, le velocità, le curve, le aree e il moto. Newton lo usò per approfondire i suoi lavori sulla meccanica, la gravità e il moto dei pianeti. Il calcolo è poi diventato uno strumento fondamentale in matematica, fisica e ingegneria.", "dKid": "Newton ha inventato un nuovo modo di fare matematica per studiare il movimento e i cambiamenti."}, {"t": "La formula della forza", "d": "Newton formulò una legge fondamentale della meccanica, spesso riassunta come F = m × a, dove F è la forza, m la massa e a l'accelerazione. Dice che una forza applicata a un oggetto provoca un'accelerazione che dipende dalla sua massa. È la seconda legge del moto di Newton e una delle basi della fisica classica.", "dKid": "Newton ha trovato una formula che spiega come una forza fa muovere le cose."}, {"t": "La gravitazione universale", "d": "Nel XVII secolo Newton formulò la legge della gravitazione universale. Mostrò che tutti i corpi si attraggono grazie a una forza chiamata gravità. Questa forza spiega sia perché gli oggetti cadono sulla Terra sia come i pianeti si muovono intorno al Sole. I suoi lavori posero una base essenziale per la fisica classica e l'astronomia moderna.", "dKid": "Newton ha spiegato perché le cose cadono a terra e perché la Luna gira intorno alla Terra: è la gravità!"}, {"t": "Il pendolo di Newton", "d": "Il pendolo di Newton è un oggetto famoso che mostra come quantità di moto ed energia si trasmettono durante gli urti. Anche se porta il suo nome in onore dei suoi lavori sulla meccanica, Isaac Newton non lo ha inventato. Rende facili da vedere alcuni principi delle leggi del moto e della conservazione dell'energia.", "dKid": "Questo gioco con le palline che si scontrano mostra come l'energia passa da un oggetto all'altro."}, {"t": "Il telescopio di Newton", "d": "Nel 1668 Newton progettò un telescopio a riflessione che usava uno specchio invece delle lenti per raccogliere e concentrare la luce. Questo riduceva le sbavature di colore presenti in alcuni telescopi a lenti. Il telescopio di Newton fu un passo importante nella storia dell'astronomia e ispirò molti strumenti di osservazione moderni.", "dKid": "Newton ha inventato un telescopio con specchi che funzionava meglio dei vecchi telescopi con le lenti."}]}, "darwin": {"name": "Charles Darwin", "tag": "Evoluzione · Selezione naturale", "bio": {"birth": "12 febbraio 1809 a Shrewsbury, Inghilterra", "death": "19 aprile 1882 a Downe, Inghilterra", "path": "Naturalista, passa cinque anni a bordo dell'HMS Beagle, poi più di vent'anni a perfezionare la sua teoria prima di pubblicare L'origine delle specie nel 1859.", "vision": "Credeva che tutte le specie abbiano antenati comuni ed evolvano per selezione naturale, basandosi su un'osservazione paziente e attenta degli esseri viventi."}, "bioKid": {"birth": "Nato il 12 febbraio 1809 in Inghilterra.", "death": "Morto il 19 aprile 1882 in Inghilterra.", "path": "Ha fatto il giro del mondo in nave per osservare gli animali, poi ha scritto un libro famoso sull'evoluzione.", "vision": "Pensava che tutti gli esseri viventi siano cugini e cambino piano piano nel tempo."}, "items": [{"t": "L'albero della vita", "d": "L'albero della vita è un'immagine usata da Charles Darwin per mostrare la parentela tra gli esseri viventi. Mostra che le specie hanno antenati comuni e si ramificano nel tempo in molte discendenze. Illustra l'idea di «discendenza con modificazioni», al centro del pensiero di Darwin sull'evoluzione.", "dKid": "Darwin ha disegnato un albero per mostrare come tutte le specie sono legate, come una grande famiglia."}, {"t": "Il pesce di Darwin", "d": "Il «pesce di Darwin» è un simbolo moderno legato alla teoria dell'evoluzione. Riprende il noto pesce stilizzato (l'ichthys) e gli aggiunge delle zampette, come se un pesce uscisse dall'acqua per camminare sulla terraferma. È nato negli Stati Uniti negli anni 1980 e ricorda che i primi vertebrati terrestri discendono da animali acquatici. Non è stato disegnato da Darwin: è un emblema spesso usato per rappresentare l'evoluzione, la scienza e il pensiero critico.", "dKid": "Un pesce con le zampe! Ricorda che, tantissimo tempo fa, alcuni animali sono usciti dall'acqua per vivere sulla terra."}, {"t": "Lo studio dei fossili", "d": "Darwin studiò i fossili per capire meglio la storia della vita sulla Terra. I fossili, resti o tracce di antichi esseri viventi conservati nella roccia, gli mostrarono che molte specie erano esistite prima delle forme attuali. Il loro studio rafforzò l'idea che gli esseri viventi cambiano nel tempo: alcune specie si estinguono mentre altre si trasformano gradualmente.", "dKid": "Darwin ha studiato i fossili per capire come gli animali sono cambiati in milioni di anni."}, {"t": "La marcia dell'evoluzione", "d": "Questa fila di figure che si raddrizzano piano piano, dalla scimmia all'uomo, è una delle immagini più famose legate a Darwin. Ne L'origine dell'uomo (1871) sostenne che gli esseri umani hanno antenati comuni con le grandi scimmie e sono anch'essi il risultato della selezione naturale. Il disegno reso popolare nel 1965 come «Marcia del progresso» è però una grande semplificazione: l'evoluzione non è una fila in linea retta ma un albero con molti rami, e l'uomo non discende dalle scimmie di oggi.", "dKid": "Questo disegno mostra che gli esseri umani e le grandi scimmie hanno antenati in comune, secondo le idee di Darwin. In realtà l'evoluzione assomiglia più a un albero che a una fila!"}, {"t": "L'origine delle specie", "d": "Pubblicato nel 1859, è il libro più famoso di Charles Darwin. Vi espone la sua teoria dell'evoluzione per selezione naturale, basata su molte osservazioni di animali, piante, fossili e della distribuzione degli esseri viventi. Il libro ha cambiato profondamente la biologia e resta uno dei testi fondanti della scienza moderna.", "dKid": "Nel suo libro più famoso, Darwin spiega come le specie cambiano piano piano grazie alla selezione naturale."}, {"t": "L'estinzione, un processo naturale", "d": "Darwin vedeva l'estinzione come una parte naturale della storia della vita. Mostrò che alcune specie scompaiono quando le condizioni cambiano o quando sono meno adatte all'ambiente rispetto ad altre. L'estinzione fa parte del processo generale con cui la vita cambia nel tempo, insieme alla comparsa di nuove forme di vita.", "dKid": "Darwin ha capito che alcune specie scompaiono in modo naturale, mentre altre compaiono e prendono il loro posto."}, {"t": "L'HMS Beagle", "d": "L'HMS Beagle è la nave su cui Charles Darwin viaggiò dal 1831 al 1836. Durante il viaggio osservò molti paesaggi, fossili, piante e animali, soprattutto in Sud America e alle isole Galápagos. Queste osservazioni nutrirono il suo pensiero ed ebbero un ruolo importante nello sviluppo delle sue idee sull'evoluzione.", "dKid": "Darwin ha passato cinque anni a fare il giro del mondo su questa nave, osservando tanti animali e piante diversi."}, {"t": "L'osservazione della natura", "d": "Darwin dedicò gran parte del suo lavoro all'osservazione attenta di animali, piante e delle loro variazioni. Confrontando le specie, le loro forme e i loro adattamenti, capì gradualmente che la vita cambia nel tempo. Questa osservazione attenta della natura lo portò alla sua teoria dell'evoluzione per selezione naturale.", "dKid": "Darwin passava ore a osservare con pazienza animali e piante per capire come vivono."}]}, "galilee": {"name": "Galileo Galilei", "tag": "Astronomia · Metodo sperimentale", "bio": {"birth": "15 febbraio 1564 a Pisa, Italia", "death": "8 gennaio 1642 ad Arcetri, vicino a Firenze, Italia", "path": "Professore di matematica a Pisa e poi a Padova, perfeziona il cannocchiale e fa scoperte che sostengono il modello eliocentrico, il che lo porta al processo dell'Inquisizione nel 1633.", "vision": "Pioniere del metodo scientifico, credeva che la natura sia scritta in lingua matematica e difese la verità basata sull'osservazione, nonostante le credenze del suo tempo."}, "bioKid": {"birth": "Nato il 15 febbraio 1564 in Italia.", "death": "Morto l'8 gennaio 1642 in Italia.", "path": "Ha migliorato il cannocchiale per osservare il cielo e ha fatto grandi scoperte su stelle e pianeti.", "vision": "Pensava che bisognasse osservare e fare esperimenti per capire il mondo, anche se questo dava fastidio a qualcuno."}, "items": [{"t": "Le quattro lune di Giove", "d": "Nel 1610 Galileo scoprì le quattro lune più grandi di Giove, oggi chiamate satelliti galileiani: Io, Europa, Ganimede e Callisto. Fu un'osservazione decisiva, perché dimostrava che alcuni corpi potevano girare intorno a un pianeta diverso dalla Terra.", "dKid": "Galileo ha scoperto quattro grandi lune che girano intorno a Giove. Oggi le chiamiamo lune galileiane!"}, {"t": "Il compasso di Galileo", "d": "Galileo progettò e perfezionò un compasso geometrico e militare, uno strumento di calcolo usato per misurare, disegnare ed eseguire vari calcoli utili in matematica, artiglieria e navigazione. Era uno strumento matematico versatile, non una semplice bussola migliorata.", "dKid": "Galileo ha inventato un compasso che aiuta a fare calcoli di matematica e militari."}, {"t": "L'osservazione degli anelli di Saturno", "d": "Galileo fu il primo a osservare Saturno con un cannocchiale nel 1610, ma il suo strumento non mostrava chiaramente gli anelli. All'inizio credette di vedere due «compagni» ai lati del pianeta. Più tardi gli astronomi capirono che si trattava in realtà degli anelli di Saturno.", "dKid": "Galileo ha visto i primi segni degli anelli di Saturno senza capire bene cosa stesse guardando."}, {"t": "Il cannocchiale di Galileo", "d": "Nel 1609 Galileo migliorò molto il cannocchiale, anche se non lo inventò. I suoi strumenti, che ingrandivano fino a circa 20 volte, gli permisero di osservare più da vicino la Luna, Giove e altri corpi celesti. Questo miglioramento tecnico fu decisivo per le sue grandi scoperte astronomiche.", "dKid": "Galileo ha migliorato il cannocchiale per vedere il cielo da vicino, scoprendo tante cose che nessuno aveva mai visto."}, {"t": "Il termoscopio", "d": "Galileo è di solito associato a un termoscopio, uno strumento dell'inizio del XVII secolo considerato un antenato del termometro. Mostrava le variazioni di temperatura, ma senza dare una misura precisa in numeri come un termometro moderno.", "dKid": "Galileo ha inventato uno dei primi apparecchi per vedere i cambiamenti di temperatura."}, {"t": "Il microscopio di Galileo", "d": "Galileo è legato anche a un primo microscopio dell'inizio del XVII secolo. Era molto semplice rispetto ai microscopi moderni, ma partecipò agli inizi dell'osservazione ingrandita delle cose piccole. Dunque progettò o usò un primo microscopio, non un microscopio nel senso di oggi.", "dKid": "Galileo ha costruito anche un microscopio per guardare le cose piccolissime che non si vedono a occhio nudo."}, {"t": "La caduta dei corpi e l'accelerazione", "d": "Galileo rivoluzionò lo studio del moto mostrando che i corpi in caduta libera accelerano in modo costante, se si trascura la resistenza dell'aria. I suoi esperimenti e ragionamenti, in particolare con i piani inclinati, smentirono la vecchia idea che gli oggetti più pesanti cadano naturalmente più in fretta di quelli leggeri.", "dKid": "Galileo ha dimostrato che tutti gli oggetti cadono alla stessa velocità, pesanti o leggeri!"}, {"t": "L'osservazione della Luna", "d": "Con il cannocchiale che aveva perfezionato, all'inizio del XVII secolo Galileo osservò la Luna con un dettaglio mai visto. Mostrò che la sua superficie non era liscia e perfetta, ma coperta di montagne, ombre e crateri. Questa scoperta mise in discussione l'antica idea di un cielo perfetto e immutabile e fu un passo importante nella storia dell'astronomia.", "dKid": "Grazie al suo cannocchiale, Galileo ha visto che la Luna ha montagne e crateri e non è perfettamente liscia."}]}, "rapanui": {"name": "Rapa Nui (Isola di Pasqua)", "tag": "Statue moai · Cultura polinesiana", "bio": {"birth": "Tra l'VIII e il XII secolo circa, da parte di navigatori polinesiani che si stabilirono sull'isola più isolata del Pacifico.", "death": "Dal XVII secolo, il disboscamento e l'esaurimento delle risorse portano a un crollo ecologico e sociale, aggravato dai primi contatti con gli europei dal 1722.", "path": "Questa società polinesiana isolata scolpì quasi 900 statue giganti, i moai, nella roccia vulcanica, e le eresse rivolte verso l'interno dell'isola per vegliare sui vivi.", "vision": "I Rapa Nui credevano che il mana, una forza spirituale, abitasse i moai e proteggesse la comunità attraverso gli antenati che rappresentavano."}, "bioKid": {"birth": "Persone venute da altre isole del Pacifico sono arrivate circa 1.000 anni fa.", "death": "Gli abitanti hanno tagliato troppi alberi, e la vita sull'isola è diventata molto difficile.", "path": "Hanno scolpito quasi 900 enormi statue di pietra chiamate moai, rivolte verso l'interno dell'isola.", "vision": "Credevano che i moai avessero un potere speciale, il mana, che proteggeva il popolo."}, "items": [{"t": "Reimiro", "d": "Questo ornamento a forma di mezzaluna veniva portato al collo dagli uomini Rapa Nui di alto rango. Spesso scolpito nel legno, rappresentava l'autorità; la sua forma curva ricorda una canoa, mentre le teste alle due estremità lo collegano al mondo degli antenati.", "dKid": "Questo gioiello a forma di luna crescente si portava al collo. Mostrava che eri un capo importante."}, {"t": "Manu Piri", "d": "Questo simbolo mostra due uccelli uniti, spesso associati all'amore e all'unione di due persone. Si usava per indicare un'amicizia e a volte, più profondamente, il legame tra due anime.", "dKid": "Questo simbolo mostra due uccelli insieme. Rappresenta l'amicizia o l'amore tra due persone."}, {"t": "Komari", "d": "Antico simbolo di fertilità e di creazione, il Komari incarna la vita e il legame con gli antenati che ci hanno preceduto. Passato e presente vi si uniscono, rafforzando il legame del popolo Rapa Nui con i suoi antenati.", "dKid": "Un simbolo antichissimo che rappresenta la vita e la famiglia, legato agli antenati."}, {"t": "Honu", "d": "Ispirato alla tartaruga marina e alla sua forte presenza spirituale, rappresenta la longevità e la guida degli antenati. Secondo i miti, garantisce un passaggio sicuro a chi la vede, segno di antenati protettori che vegliano sul loro popolo.", "dKid": "La tartaruga marina è un animale sacro. Si crede che porti fortuna e protegga."}, {"t": "Arma cerimoniale (Ua e Paoa)", "d": "Molto più di un semplice strumento di combattimento, quest'arma sacra era anche un simbolo di potere e di rito. Nelle mani dei guerrieri esprimeva l'autorità e la protezione sulle terre del popolo.", "dKid": "Quest'arma di legno si usava durante le feste e mostrava che chi la portava era potente."}, {"t": "Mangai", "d": "Manufatto e simbolo diffuso in tutta Rapa Nui, considerato l'oggetto più prezioso della loro cultura. Segno di abbondanza e prosperità, si credeva che il Mangai aiutasse a dominare il mare e a mantenere il legame spirituale con gli dei dell'oceano.", "dKid": "Un amo da pesca preziosissimo. Gli abitanti pensavano che li aiutasse a pescare bene e proteggesse il mare."}, {"t": "Manutara", "d": "L'uccello sacro dei Rapa Nui; il suo nome significa «uccello della fortuna». Il suo arrivo annunciava il rinnovamento della vita e il cambio delle stagioni: il cibo tornava in abbondanza e il popolo poteva andare avanti.", "dKid": "Un uccello portafortuna! Quando arrivava sull'isola, voleva dire che presto ci sarebbe stato tanto cibo."}, {"t": "Make Make", "d": "Questa figura è comunemente associata al dio creatore Make Make. Secondo la leggenda creò la Terra, poi, dando vita all'argilla rossa sotto di sé, fece nascere l'uomo e poi la donna, legando questo dio alla creazione, alla fertilità e all'autorità spirituale.", "dKid": "È il dio creatore dei Rapa Nui. La storia racconta che ha fatto la Terra, poi i primi uomini e le prime donne."}]}, "maya": {"name": "I Maya", "tag": "Mesoamerica · Calendario e città-stato", "bio": {"birth": "Intorno al 2000 a.C., nelle foreste degli attuali Yucatán, Guatemala e Belize.", "death": "Le grandi città del sud iniziano a declinare intorno all'800–900 d.C., per ragioni ancora discusse (siccità, guerre, suoli impoveriti); i Maya del nord resistono fino alla conquista spagnola nel XVI secolo.", "path": "I Maya costruirono città-stato rivali decorate con piramidi e stele, svilupparono una complessa scrittura geroglifica e un sistema numerico che usava lo zero.", "vision": "Vedevano il tempo come ciclico e sacro, scandito da più calendari intrecciati che regolavano la vita religiosa, agricola e politica."}, "bioKid": {"birth": "Questa civiltà è nata circa 4.000 anni fa nelle foreste dell'America centrale.", "death": "Molte grandi città maya sono state abbandonate verso l'anno 900, forse a causa di siccità o guerre.", "path": "I Maya hanno costruito piramidi enormi e inventato una scrittura fatta di disegni chiamati glifi.", "vision": "Pensavano che il tempo girasse in tondo, come un cerchio, e lo contavano con più calendari."}, "items": [{"t": "Il mais", "d": "Il mais era al centro dell'alimentazione maya e di tutta la Mesoamerica. Prima dell'arrivo degli spagnoli era così importante da essere considerato una delle ragioni per cui i cacciatori-raccoglitori nomadi diventarono agricoltori sedentari. I miti lo mostrano: si diceva che il popolo maya fosse stato modellato con pasta di mais. Nelle credenze maya, i cicli di vita, morte e rinascita del dio del mais servivano da modello per la vita di un ajaw (signore).", "dKid": "Il mais era il cibo più importante dei Maya. Grazie a lui hanno potuto smettere di spostarsi per cacciare e costruire villaggi. Le loro leggende dicono perfino che i primi esseri umani erano fatti di pasta di mais!"}, {"t": "La piramide di Chichén Itzá", "d": "Chiamata anche El Castillo. La piattaforma in cima alla piramide serviva per le cerimonie religiose in onore di Kukulkán, il dio serpente maya. Chichén Itzá fu una delle città più importanti della cultura maya, probabilmente il centro di una lega di città-stato. Fiorì tra il 750 e il 1200 d.C.", "dKid": "Si chiama anche El Castillo, «il castello». Proprio in cima, i Maya facevano cerimonie per Kukulkán, il loro dio serpente. Chichén Itzá era una delle più grandi città maya, circa 1.000 anni fa."}, {"t": "I glifi (scrittura maya)", "d": "Un glifo è un segno del sistema di scrittura maya che rappresenta una sillaba, una parola intera o un'idea. La scrittura combina logogrammi (segni per le idee) e sillabogrammi (segni per le sillabe) per formare blocchi di scrittura e testi complessi. È un sistema misto, detto logosillabico, che usa sia logogrammi sia segni fonetici, compresi i complementi fonetici.", "dKid": "I glifi sono i disegni della scrittura maya. Un glifo può indicare un suono, una parola intera o un'idea. Mettendoli insieme, i Maya scrivevano vere storie incise nella pietra."}, {"t": "Tzolk'in", "d": "Nome moderno del ciclo sacro di 260 giorni della cultura maya, che regolava la vita cerimoniale. Segue un sistema in base 20 e combina un ciclo di 13 numeri con 20 nomi di giorni, creando una combinazione unica per ciascuno dei 260 giorni del ciclo.", "dKid": "È il calendario sacro dei Maya. Dura 260 giorni e mescola 13 numeri con 20 nomi di giorni. Serviva a scegliere le date delle feste e delle cerimonie."}, {"t": "Il giaguaro (Balam)", "d": "Re dei grandi felini della Mesoamerica, il giaguaro aveva per i Maya un significato ricco, legato al potere dei signori (ajaw). Animale notturno, era associato anche alle forze della notte e al mondo sotterraneo. Era strettamente legato ai riti sciamanici in cui i sacerdoti si trasformavano in animali, un modo simbolico di ottenere poteri soprannaturali.", "dKid": "Il giaguaro è il re dei grandi felini d'America. Per i Maya rappresentava la forza dei re. Siccome caccia di notte, era legato anche al mondo della notte e ai poteri magici dei sacerdoti."}, {"t": "Kukulkán (serpente piumato)", "d": "Il suo nome viene da k'uk'ul (piumato) e kan (serpente). Il dio serpente piumato compare con nomi diversi in tutta la Mesoamerica: Quetzalcóatl per Toltechi e Aztechi, Kukulkán per i Maya dello Yucatán, Gucumatz per i Maya K'iche' del Guatemala. Le culture mesoamericane lo vedevano soprattutto come il dio creatore che porta il vento e la pioggia. Il suo tempio sorgeva a Chichén Itzá. La sua forma unisce l'uccello quetzal e un serpente, la cui bocca aperta è l'ingresso del mondo sotterraneo.", "dKid": "Kukulkán è il dio serpente piumato: un misto tra un serpente e un uccello quetzal. Per i Maya aveva creato il mondo e portava il vento e la pioggia. Il suo tempio è a Chichén Itzá."}, {"t": "La guerra maya", "d": "Per molto tempo i Maya non furono considerati un popolo guerriero (a differenza degli Aztechi), eppure il conflitto era ovunque nella loro cultura. Le guerre tra città-stato maya avevano motivi economici, cerimoniali e di prestigio. Le prove mostrano quanto fosse importante catturare nobili per i sacrifici umani. Le armi più comuni erano lance e coltelli di ossidiana per il combattimento ravvicinato.", "dKid": "Le città maya si combattevano spesso per diventare più ricche o più potenti. I guerrieri lottavano con lance e coltelli di ossidiana, una pietra nera molto tagliente."}, {"t": "Il gioco della palla", "d": "Sport rituale con significati mistici e militari, popolare in tutta la Mesoamerica. Nella cultura maya due squadre si affrontavano, rappresentando il mondo sotterraneo e il mondo superiore in una lotta senza fine. Un anello di pietra fu aggiunto nel periodo maya tardo (postclassico) e rimase in uso nella cultura azteca.", "dKid": "Era il grande sport dei Maya, ma anche una cerimonia. Due squadre giocavano con una palla: una rappresentava il mondo di sotto, l'altra il mondo di sopra. Più tardi i giocatori dovevano far passare la palla in un anello di pietra."}]}, "rome": {"name": "Antica Roma", "tag": "Impero romano · Diritto e legioni", "bio": {"birth": "Secondo la leggenda, fondata nel 753 a.C. da Romolo; la Repubblica nasce nel 509 a.C., seguita dall'Impero nel 27 a.C.", "death": "L'Impero romano d'Occidente cade nel 476 d.C., mentre la sua parte orientale, bizantina, dura quasi altri mille anni.", "path": "Da città italica a impero del Mediterraneo, Roma trasmise a gran parte dell'Europa il suo diritto, la sua ingegneria (strade, acquedotti), il suo esercito organizzato in legioni e la sua lingua, il latino.", "vision": "I Romani davano valore alla disciplina civica, al diritto e all'espansione, riassunti nel motto SPQR: il Senato e il popolo romano che governano insieme."}, "bioKid": {"birth": "Secondo la leggenda, Roma è stata fondata nel 753 a.C. da un uomo chiamato Romolo.", "death": "L'Impero romano è caduto nel 476 d.C., ma la sua parte orientale è durata ancora a lungo.", "path": "I Romani hanno costruito strade, acquedotti per portare l'acqua e un esercito potentissimo, le legioni.", "vision": "Amavano le regole e le leggi, e pensavano che il Senato e il popolo dovessero governare insieme."}, "items": [{"t": "Corona d'alloro", "d": "Intrecciata con foglie di alloro, questa corona era un grande onore. Data a eroi e comandanti militari, segnava il loro alto rango e il loro trionfo al servizio dello Stato romano.", "dKid": "Questa corona di foglie premiava i soldati e i capi che avevano vinto una grande battaglia."}, {"t": "Scudo romano (Scutum)", "d": "Portato dai legionari, questo scudo aveva disegni diversi secondo le truppe e le epoche. Rappresentava la disciplina e la forza dei numerosi eserciti di Roma in battaglia.", "dKid": "Questo grande scudo proteggeva i soldati romani, chiamati legionari, durante le battaglie."}, {"t": "Il fulmine di Giove", "d": "Arma del dio Giove, questo simbolo rappresentava il suo dominio sul cielo. Segno del suo potere assoluto, il fulmine gli permetteva di regnare sugli dei come sui mortali.", "dKid": "Il fulmine era l'arma di Giove, il capo di tutti gli dei romani."}, {"t": "Fasci", "d": "Antico simbolo di autorità, i fasci erano portati dalle guardie che proteggevano i magistrati. Fatti di betulla o di olmo, legavano delle verghe intorno a un'ascia, a rappresentare la forza e il potere romani.", "dKid": "Questo fascio di bastoni legati intorno a un'ascia mostrava il potere dei capi romani."}, {"t": "Elmo galea", "d": "L'elmo standard dei legionari romani, spesso di bronzo o di ferro. Simbolo della forza della legione, rappresentava lo spirito combattivo che chi lo portava aveva dentro di sé.", "dKid": "Questo elmo di metallo proteggeva la testa dei soldati romani in guerra."}, {"t": "Aquila romana (Aquila)", "d": "Usata come principale insegna militare, l'aquila rappresentava il potere, la forza e il coraggio di Roma. Questo simbolo ispirò più tardi altri sovrani, come Napoleone I, che lo adottò per i suoi reggimenti imperiali.", "dKid": "L'aquila era il simbolo più sacro degli eserciti romani. Perderla era una grande vergogna."}, {"t": "SPQR", "d": "Simbolo del potere condiviso della civiltà romana, SPQR significa «Senatus Populusque Romanus», il Senato e il popolo di Roma. Presente in tutta la società, mostrava l'equilibrio unico tra il Senato e i cittadini romani.", "dKid": "Queste quattro lettere vogliono dire «il Senato e il popolo romano». A Roma erano dappertutto!"}, {"t": "Anfora", "d": "Recipiente simbolo dell'antica Roma, l'anfora aveva due ruoli essenziali. Fatta di terracotta, serviva a conservare e trasportare vino, olio e cereali, ed era spesso timbrata con marchi che ci raccontano la vita quotidiana e il commercio romani.", "dKid": "Questo grande vaso di argilla serviva a trasportare vino, olio o grano."}]}, "egypt": {"name": "Antico Egitto", "tag": "Valle del Nilo · Faraoni e piramidi", "bio": {"birth": "Intorno al 3100 a.C., quando l'Alto e il Basso Egitto vengono uniti sotto un solo faraone.", "death": "L'Egitto perde l'indipendenza nel 30 a.C. alla morte di Cleopatra VII, ultima regina della dinastia tolemaica, e viene assorbito da Roma.", "path": "Per quasi tremila anni gli Egizi costruirono piramidi e templi lungo il Nilo, inventarono la scrittura geroglifica e svilupparono conoscenze avanzate in medicina e astronomia.", "vision": "Credevano in una vita dopo la morte in cui il cuore del defunto veniva pesato con la piuma della dea Maat, e mummificavano i morti per prepararli a questo viaggio verso l'eternità."}, "bioKid": {"birth": "L'antico Egitto è nato circa 5.000 anni fa lungo il fiume Nilo.", "death": "L'ultima regina d'Egitto, Cleopatra, è morta nel 30 a.C., e l'Egitto è diventato romano.", "path": "Gli Egizi hanno costruito piramidi enormi e inventato una scrittura fatta di disegni, i geroglifici.", "vision": "Credevano nella vita dopo la morte e mummificavano i corpi per prepararli a questo grande viaggio."}, "items": [{"t": "Bastet", "d": "Questa dea dell'antico Egitto era venerata come protettrice e dea della fertilità. Bastet vegliava sulle case e a volte si credeva che scendesse sulla Terra sotto forma di gatto domestico.", "dKid": "Bastet è la dea gatta. Proteggeva le case e le famiglie."}, {"t": "Occhio di Horus", "d": "Molto usato come simbolo di protezione e guarigione, l'Occhio di Horus era ben noto ai vivi e ai morti. Il mito racconta che fu ferito in battaglia e poi restaurato dagli dei, diventando un potente amuleto.", "dKid": "Questo simbolo protegge dai pericoli. Gli Egizi pensavano che portasse fortuna e guarisse."}, {"t": "Ra-Horakhty", "d": "Il dio più antico e importante dell'Egitto, questo dio falco, figlio di Iside e Osiride, porta molti simboli. Rappresenta soprattutto la protezione e il potere regale, facendo sì che la luce torni sempre a vincere l'oscurità.", "dKid": "Questo dio falco rappresentava il Sole e proteggeva i faraoni, i re d'Egitto."}, {"t": "Fiore di loto", "d": "Sbocciando lungo il Nilo, il fiore di loto legava la società egizia al Sole e agli dei, portando con sé le idee di creazione, vita e rinascita. È dipinto nelle tombe e nei templi per ricordare che la vita si rinnova.", "dKid": "Questo fiore si apre ogni mattina con il Sole. Rappresenta una nuova vita che comincia."}, {"t": "Ankh", "d": "Considerata la chiave della vita, l'ankh è una croce egizia spesso tenuta in mano dagli dei e offerta ai faraoni. C'è chi la vede come la primissima croce, simbolo dell'esistenza eterna e della vita dopo la morte.", "dKid": "È la chiave della vita! Gli Egizi pensavano che desse la vita eterna."}, {"t": "Horus", "d": "Prima di fondersi con il dio del Sole Ra per diventare Ra-Horakhty, Horus era visto come lo spirito vivente dei faraoni. Volava sopra il paese, difendendo l'Egitto dal caos e dall'ingiustizia.", "dKid": "Horus è un dio falco che proteggeva l'Egitto e i suoi faraoni dai pericoli."}, {"t": "Scarabeo", "d": "Lo scarabeo era legato al dio Khepri, che si diceva facesse rotolare il Sole nel cielo ogni giorno, proprio come lo scarabeo fa rotolare la sua pallina di sterco sul terreno. Ogni ciclo rappresentava una possibilità di rinascita e di trasformazione.", "dKid": "Questo piccolo coleottero rappresentava il rinnovamento. Gli Egizi pensavano che aiutasse il Sole a sorgere ogni giorno."}, {"t": "La piuma di Maat", "d": "Oggetto chiave dell'aldilà egizio, la piuma di Maat veniva posta su una bilancia di fronte al cuore del defunto, per giudicare se l'anima meritasse la vita eterna. Questo simbolo di verità ed equilibrio aveva un posto centrale nella cultura egizia.", "dKid": "Dopo la morte, il cuore di una persona veniva pesato con questa piuma per vedere se era stata buona e giusta."}]}, "meso": {"name": "Mesopotamia", "tag": "Sumer, Babilonia, Assiria · Scrittura cuneiforme", "bio": {"birth": "Intorno al 3500 a.C. in Mesopotamia, nell'attuale Iraq, culla delle prime città come Uruk e Ur.", "death": "La regione perde l'indipendenza politica dopo la conquista persiana achemenide nel 539 a.C., anche se la sua influenza culturale dura ancora a lungo.", "path": "Sumeri, Babilonesi e poi Assiri inventarono la scrittura cuneiforme, uno dei più antichi sistemi di scrittura conosciuti, e i primi codici di leggi scritti, come quello di Hammurabi.", "vision": "Vedevano il mondo governato da una grande famiglia di dei legati agli astri, e registravano leggi, miti e osservazioni astronomiche su tavolette d'argilla."}, "bioKid": {"birth": "Questa civiltà è nata circa 5.500 anni fa, nell'attuale Iraq.", "death": "Ha perso l'indipendenza circa 2.500 anni fa, conquistata dai Persiani.", "path": "Il suo popolo ha inventato uno dei primissimi sistemi di scrittura al mondo e le prime leggi scritte.", "vision": "Credevano che tanti dei governassero il mondo, ciascuno legato a una stella o a un pianeta."}, "items": [{"t": "Dingir", "d": "Di origine sumera più che genericamente mesopotamica, questo segno cuneiforme stilizzato rappresentava gli dei e le dee del cielo. Esprime l'autorità celeste e la presenza del divino tra gli esseri umani.", "dKid": "Questo segno antichissimo serviva a scrivere la parola «dio», o tutto ciò che viene dal cielo."}, {"t": "Mušḫuššu", "d": "Questo serpente-drago ibrido decorava la Porta di Ishtar all'ingresso di Babilonia. Legato al potere divino e alla protezione, rappresenta la vittoria sul caos che permette di governare il mondo.", "dKid": "Questo drago immaginario, un miscuglio di più animali, proteggeva la città di Babilonia."}, {"t": "Cono di fondazione", "d": "La sua forma si ispira ai coni di fondazione sepolti negli edifici sacri della Mesopotamia. Onoravano gli dei e affermavano l'autorità dei re e delle città che li avevano fatti costruire.", "dKid": "Questi piccoli coni di argilla venivano sepolti sotto gli edifici per portare fortuna."}, {"t": "Mezzaluna di Sin", "d": "Simbolo chiave del dio della Luna Sin, questa mezzaluna è legata allo scorrere del tempo e alla guida divina. Riflette il ruolo della Luna nei calendari e nei riti, e il suo legame profondo con la saggezza.", "dKid": "Questa mezzaluna rappresenta il dio della Luna. Aiutava a contare i giorni e i mesi."}, {"t": "Stella di Shamash", "d": "Vicina al simbolo solare e stellare di Shamash, dio della giustizia. Le punte raggianti rappresentano la luce, la verità e le quattro direzioni, mentre le onde intorno ricordano il potere del Sole di dare vita a tutto sulla Terra.", "dKid": "Questa stella rappresenta il dio del Sole, che vede tutto e fa giustizia."}, {"t": "Stella a otto punte di Ishtar", "d": "Questa stella rappresenta Inanna/Ishtar, dea dell'amore, della fertilità e della guerra. Simbolo influente in Mesopotamia, riflette il potere della dea sia sulla creazione sia sulla distruzione.", "dKid": "Questa stella rappresenta una dea potentissima, dea dell'amore e anche della guerra."}, {"t": "Lamassu", "d": "Spesso visto come un dio protettore, il lamassu custodiva palazzi e città contro il male. Il suo corpo di leone rappresenta la forza, le ali d'aquila la velocità e la testa umana la saggezza capace di fermare il caos.", "dKid": "Questa enorme statua, metà toro e metà uomo con le ali, proteggeva i palazzi dai pericoli."}, {"t": "Simbolo della Terra", "d": "Questo segno semplice rappresentava la terra stessa. Esprime la stabilità e il mondo fisico, radicando la civiltà nel suolo su cui viveva.", "dKid": "Questo simbolo rappresentava semplicemente la terra, il suolo su cui vivevano le persone."}]}, "china": {"name": "Cina imperiale", "tag": "Dinastie cinesi · Saggezza e invenzioni", "bio": {"birth": "Intorno al 2070 a.C. secondo la tradizione, con la dinastia Xia, le cui origini esatte sono ancora discusse dagli storici.", "death": "A differenza delle altre civiltà di questa galleria, la civiltà cinese non è mai scomparsa: si è trasformata attraverso le dinastie fino a oggi.", "path": "Culla della seta, della carta, della bussola e della stampa, la Cina imperiale ha dato vita anche a filosofie durature come il confucianesimo e il taoismo.", "vision": "Il pensiero cinese tradizionale cercava l'armonia tra le persone, la società e l'universo, incarnata nell'equilibrio di Yin e Yang."}, "bioKid": {"birth": "Secondo la leggenda, la prima dinastia cinese è nata più di 4.000 anni fa.", "death": "A differenza delle altre civiltà, la Cina non è mai scomparsa: esiste ancora oggi!", "path": "I Cinesi hanno inventato la seta, la carta, la bussola e la stampa.", "vision": "Pensavano che fosse importante mantenere l'equilibrio tra le persone, la natura e l'universo."}, "items": [{"t": "Motivo Leiwen (nuvole e tuono)", "d": "Conosciuto come motivo delle nuvole e del tuono, questo disegno ricorda le tempeste che attraversano cielo e terra. Il suo movimento infinito rappresenta il mantenimento dell'equilibrio dei cieli.", "dKid": "Questo disegno rappresenta il tuono e le nuvole che si muovono sempre nel cielo."}, {"t": "Gru", "d": "Spesso simbolo di alto rango, la gru decorava le insegne dei potenti funzionari letterati sotto le dinastie Ming e Qing. Associata alla longevità nella cultura cinese, è vista anche come la cavalcatura che permette agli immortali di viaggiare tra cielo e terra.", "dKid": "Questo uccello elegante rappresenta una lunga vita. Si pensava che potesse volare fino al cielo."}, {"t": "Xiangyun (nuvola di buon augurio)", "d": "Questa nuvola rappresenta la buona sorte e i presagi felici. Antico motivo decorativo dell'architettura, degli abiti e degli oggetti cinesi, si dice che la sua forma a spirale porti benedizioni a chi la usa.", "dKid": "Questa nuvola a spirale porta fortuna e felicità."}, {"t": "福 (Fú)", "d": "Simbolo della cultura cinese spesso esposto per il Capodanno cinese, porta fortuna e felicità a chi lo possiede.", "dKid": "Questa parola cinese vuol dire «felicità». Si appende spesso per il Capodanno cinese."}, {"t": "Fenghuang", "d": "Questo uccello, considerato la fenice cinese, viaggia per il mondo portando armonia tra cielo e terra. Scacciando il caos, cerca di portare equilibrio e pace.", "dKid": "È la fenice cinese! Porta armonia e pace ovunque voli."}, {"t": "Yin e Yang (Taijitu)", "d": "Importante simbolo della dualità per i Cinesi, mostra come forze opposte possano completarsi ed equilibrarsi. La curva indica un movimento senza fine, mentre i punti ricordano che una parte di ogni forza vive sempre nell'altra.", "dKid": "Questo simbolo mostra due forze opposte che si equilibrano, come il giorno e la notte."}, {"t": "Drago cinese", "d": "Il simbolo più potente della cultura cinese, il drago è il suo emblema per eccellenza. Rappresenta la forza, la saggezza e il potere imperiale, e si erge fiero in mezzo al suo popolo.", "dKid": "Il drago è il simbolo più potente della Cina. Rappresenta la forza e la saggezza."}, {"t": "Bagua", "d": "Questo simbolo rappresenta l'equilibrio e le otto forze fondamentali. Ognuna ha un ruolo nella natura e nel cambiamento, e dà forma agli schemi della realtà e del destino.", "dKid": "Questo simbolo a otto lati rappresenta le forze della natura e dell'universo."}]}},
  es:{"einstein": {"name": "Albert Einstein", "tag": "Relatividad · Física moderna", "bio": {"birth": "14 de marzo de 1879 en Ulm, Alemania", "death": "18 de abril de 1955 en Princeton, Estados Unidos", "path": "Mientras trabaja en la oficina de patentes de Berna, publica en 1905 varios artículos que revolucionan la física. Profesor en Zúrich, Praga y luego Berlín, huye de la Alemania nazi en 1933 hacia Princeton, donde termina su carrera.", "vision": "Creía en la sencillez y la armonía de las leyes de la naturaleza, y defendió la paz y un uso responsable de la ciencia."}, "bioKid": {"birth": "Nació el 14 de marzo de 1879 en Alemania.", "death": "Murió el 18 de abril de 1955 en Estados Unidos.", "path": "Primero trabajó en una oficina y luego se convirtió en un gran científico, famoso en todo el mundo.", "vision": "Pensaba que la ciencia debía ser sencilla y ayudar a traer la paz al mundo."}, "items": [{"t": "El descubrimiento del einstenio", "d": "Este elemento lleva el nombre de Albert Einstein, aunque él no lo descubrió. Se le puso ese nombre en su honor, por la importancia de su trabajo para la física moderna. El einstenio, de número atómico 99, se identificó en 1952 en los restos de una explosión termonuclear.", "dKid": "¡Un elemento químico lleva el nombre de Einstein para homenajearlo! Se descubrió después de una explosión muy potente."}, {"t": "La teoría de la relatividad especial", "d": "Publicada en 1905, cambió profundamente nuestra forma de entender el espacio y el tiempo. Muestra que el espacio y el tiempo están unidos, y que la forma de medirlos depende del movimiento del observador. Cuando un objeto se mueve cerca de la velocidad de la luz, el tiempo pasa más despacio para él y las longitudes se acortan en la dirección del movimiento. Esta teoría también llevó a la famosa relación entre masa y energía: E = mc².", "dKid": "Einstein demostró que el tiempo no siempre pasa a la misma velocidad. ¡Cuanto más rápido vas, más despacio pasa el tiempo!"}, {"t": "Las obras científicas de Einstein", "d": "Albert Einstein escribió muchos artículos científicos importantes, además de varios libros y recopilaciones de conferencias sobre la relatividad y otras grandes ideas de la física. Uno de sus títulos más conocidos es El significado de la relatividad. Estas publicaciones difundieron sus ideas sobre el espacio-tiempo, la energía, la luz y la estructura del universo.", "dKid": "Einstein escribió muchos libros para explicar sus ideas sobre el espacio, el tiempo y la luz."}, {"t": "La ecuación masa-energía", "d": "La famosa fórmula E = mc² expresa la equivalencia entre masa y energía. Significa que una pequeña cantidad de masa puede convertirse en una enorme cantidad de energía. Esta relación es clave para entender la energía nuclear y el funcionamiento de las estrellas.", "dKid": "Su fórmula E = mc² dice que un trocito de materia puede dar una cantidad enorme de energía."}, {"t": "La relatividad general y la curvatura del espacio-tiempo", "d": "Publicada en 1915, describe la gravedad como la curvatura del espacio-tiempo causada por la masa y la energía. Los objetos masivos como las estrellas y los planetas deforman el espacio-tiempo a su alrededor, y esa curvatura influye en el movimiento de los demás cuerpos. Esta teoría fue un paso decisivo en nuestra comprensión del universo.", "dKid": "Einstein explicó que las cosas muy pesadas, como las estrellas, curvan el espacio a su alrededor, un poco como una pelota sobre una cama elástica."}, {"t": "La dilatación del tiempo", "d": "La teoría de la relatividad predice que el tiempo no pasa al mismo ritmo según la velocidad o la intensidad de la gravedad. Alguien que viajara cerca de la velocidad de la luz, o que estuviera cerca de un objeto muy masivo, vería pasar su tiempo más despacio que alguien en condiciones normales.", "dKid": "¡Si viajas muy, muy rápido, el tiempo pasa más despacio para ti que para la gente que se quedó en la Tierra!"}, {"t": "La explicación del efecto fotoeléctrico", "d": "En 1905, Einstein dio una explicación decisiva del efecto fotoeléctrico al proponer que la luz está formada por cuantos de energía, que hoy llamamos fotones. Demostró que cada fotón transporta una cantidad precisa de energía, lo que explica por qué algunos materiales emiten electrones cuando la luz incide sobre ellos. Este trabajo le valió el premio Nobel de Física en 1921.", "dKid": "Einstein descubrió que la luz está hecha de pequeños paquetes de energía llamados fotones. Esta idea le hizo ganar un premio Nobel."}, {"t": "El movimiento browniano", "d": "En 1905, Einstein dio una explicación teórica del movimiento al azar de pequeñas partículas suspendidas en un fluido. Demostró que se debe a los choques continuos con las moléculas del fluido. Su trabajo fue una prueba importante de la existencia de átomos y moléculas y tuvo un papel clave en la teoría atómica de la materia.", "dKid": "Einstein explicó por qué las partículas diminutas no paran de moverse en el agua: las empujan átomos invisibles."}]}, "curie": {"name": "Marie Curie", "tag": "Radiactividad · Dos premios Nobel", "bio": {"birth": "7 de noviembre de 1867 en Varsovia, Polonia", "death": "4 de julio de 1934 en Alta Saboya, Francia", "path": "Llega a París para estudiar y se convierte en la primera mujer profesora de la Sorbona. Con Pierre Curie descubre el polonio y el radio, y después funda el Instituto del Radio.", "vision": "Quería que la ciencia estuviera al servicio de la humanidad y que la investigación se abriera a las mujeres, y lo demostró equipando unidades móviles de rayos X durante la guerra."}, "bioKid": {"birth": "Nació el 7 de noviembre de 1867 en Polonia.", "death": "Murió el 4 de julio de 1934 en Francia.", "path": "Vino a estudiar a París y se convirtió en una científica famosa que descubrió dos nuevos elementos químicos.", "vision": "Quería que la ciencia ayudara a todo el mundo, chicas y chicos por igual."}, "items": [{"t": "El matraz de laboratorio", "d": "Representa sus investigaciones pioneras sobre la radiactividad. Con Pierre Curie realizó muchos experimentos con sustancias radiactivas que llevaron al descubrimiento del polonio y del radio en 1898. Este objeto representa las largas horas de trabajo, el rigor científico y las duras condiciones en las que trabajaba. Algunos objetos y documentos de su laboratorio siguen siendo radiactivos hoy.", "dKid": "Este matraz nos recuerda las largas horas que Marie Curie pasaba haciendo experimentos en su laboratorio."}, {"t": "El descubrimiento del radio", "d": "Marie Curie descubrió el radio con Pierre Curie en 1898 mientras estudiaba sustancias radiactivas. La pareja desarrolló métodos para separarlo de los minerales de uranio, lo que permitió identificar y estudiar el elemento. El radio tuvo un papel importante en la investigación sobre la radiactividad y más tarde se usó en medicina, antes de que se entendieran bien sus peligros.", "dKid": "Marie y Pierre Curie descubrieron el radio en 1898, un elemento que brilla y es radiactivo."}, {"t": "El descubrimiento del polonio", "d": "Marie Curie identificó el polonio con Pierre Curie en 1898 durante sus trabajos sobre sustancias radiactivas. Eligió el nombre en honor a su país natal, Polonia. Este descubrimiento reforzó la idea de que la radiactividad es una propiedad del propio átomo y no solo el resultado de una reacción química.", "dKid": "Marie Curie descubrió el polonio y le puso el nombre de su país, Polonia."}, {"t": "La radiactividad", "d": "Marie Curie tuvo un papel fundamental en el estudio de la radiactividad a finales de la década de 1890. El fenómeno lo observó primero Henri Becquerel en 1896, pero Marie Curie lo estudió de forma sistemática y acuñó la palabra radiactividad. Su trabajo cambió profundamente la comprensión de la materia al mostrar que el átomo no era indivisible, como se creía.", "dKid": "Marie Curie estudió la radiactividad, una energía invisible que desprenden algunos elementos. ¡Incluso inventó esa palabra!"}, {"t": "El microscopio", "d": "El microscopio puede representar la precisión y el rigor científico de Marie Curie. Sin embargo, no es uno de los objetos más directamente relacionados con sus descubrimientos sobre la radiactividad. Para mostrar su trabajo con más fidelidad, suele ser mejor presentar sus instrumentos de laboratorio, muestras, cuadernos o los aparatos usados para estudiar sustancias radiactivas.", "dKid": "El microscopio recuerda lo precisa que era Marie Curie, aunque no sea el objeto más relacionado con sus descubrimientos."}, {"t": "El mechero Bunsen", "d": "El mechero Bunsen es un símbolo creíble del trabajo de laboratorio de Marie Curie, porque este tipo de herramienta se usaba mucho en química para calentar sustancias y hacer separaciones. Es mejor presentarlo como símbolo del trabajo experimental en el laboratorio que como uno de sus objetos emblemáticos.", "dKid": "Esta herramienta servía para calentar sustancias en su laboratorio, como hacían todos los químicos de la época."}, {"t": "Los premios Nobel", "d": "Marie Curie recibió dos premios Nobel. En 1903 compartió el Nobel de Física con Pierre Curie y Henri Becquerel por sus trabajos sobre la radiación. En 1911 recibió el Nobel de Química por el descubrimiento del polonio y del radio, el aislamiento del radio y el estudio de sus compuestos. Es la única mujer que ha ganado dos premios Nobel y la única persona que los ha ganado en dos ciencias distintas.", "dKid": "Marie Curie ganó dos premios Nobel, uno de física y otro de química. ¡Es la única persona del mundo que lo ha conseguido en dos ciencias distintas!"}, {"t": "Los coches de rayos X", "d": "Durante la Primera Guerra Mundial, Marie Curie hizo equipar coches radiológicos móviles para llevar los rayos X lo más cerca posible del frente. Apodados más tarde las “pequeñas Curie”, estos vehículos ayudaron a atender a los heridos al permitir a los cirujanos encontrar rápidamente balas y lesiones internas. Muestran el compromiso de Marie Curie con la ciencia, y también con la medicina de guerra.", "dKid": "Durante la guerra, Marie Curie inventó coches con aparatos de rayos X para atender mejor a los soldados heridos."}]}, "tesla": {"name": "Nikola Tesla", "tag": "Electricidad · Corriente alterna", "bio": {"birth": "10 de julio de 1856 en Smiljan, Imperio austriaco", "death": "7 de enero de 1943 en Nueva York, Estados Unidos", "path": "Ingeniero emigrado a Estados Unidos, trabaja poco tiempo para Edison antes de desarrollar por su cuenta el sistema de corriente alterna y registrar cientos de patentes.", "vision": "Visionario, soñaba con una energía sin cables para todos y creía que la tecnología podía liberar a la humanidad."}, "bioKid": {"birth": "Nació el 10 de julio de 1856 en Europa.", "death": "Murió el 7 de enero de 1943 en Estados Unidos.", "path": "Inventó muchas máquinas eléctricas que todavía usamos hoy.", "vision": "Soñaba con llevar electricidad gratis a todo el mundo."}, "items": [{"t": "Los números 3, 6 y 9", "d": "Nikola Tesla daba una importancia especial a los números 3, 6 y 9. Los veía casi místicos y creía que revelaban patrones básicos del universo. Esta idea pertenece más a su filosofía personal que a una teoría científica demostrada. Aun así, sigue despertando curiosidad y alimenta muchos debates sobre su personalidad.", "dKid": "A Tesla le encantaban los números 3, 6 y 9. Pensaba que escondían secretos del universo."}, {"t": "La corriente alterna", "d": "La corriente alterna es una corriente eléctrica que cambia de sentido con regularidad. A diferencia de la corriente continua, va y viene, lo que permite transportar la electricidad de forma eficiente a largas distancias. Este principio está en el centro de las redes eléctricas modernas y de los grandes avances de Nikola Tesla.", "dKid": "Es una corriente eléctrica que cambia de sentido muy a menudo. ¡Permite que la electricidad viaje muy lejos, hasta tu casa!"}, {"t": "La torre Wardenclyffe", "d": "A Nikola Tesla le interesaba mucho enviar energía e información sin cables. La torre Wardenclyffe se construyó para probar la transmisión inalámbrica a larga distancia. Aunque el proyecto nunca se terminó ni se usó como Tesla esperaba, muestra lo audaz de su visión y cuánto quería cambiar las comunicaciones y el acceso a la energía.", "dKid": "Tesla quería construir una torre gigante para enviar energía sin cables a todo el mundo. El proyecto nunca se terminó."}, {"t": "Las palomas de Tesla", "d": "Al final de su vida, en Nueva York, Nikola Tesla dedicó mucho tiempo y dinero a las palomas. Les daba de comer cada día en los parques, se llevaba algunas a su habitación de hotel y cuidaba de las heridas. Contaba que estaba muy unido a una paloma blanca y dijo que, cuando murió, sintió que su obra había terminado. Esta paloma recuerda el lado solitario, sensible y entrañable de este genio de la electricidad.", "dKid": "¡A Tesla le encantaban las palomas! En Nueva York les daba de comer cada día y cuidaba de las heridas, a veces en su habitación de hotel."}, {"t": "La bobina de Tesla", "d": "La bobina de Tesla es un circuito transformador resonante inventado en 1891. Produce electricidad a muy alta tensión, alta frecuencia y baja corriente. Tesla la usó en sus investigaciones sobre la resonancia eléctrica, las descargas de alta frecuencia y la transmisión inalámbrica. Hoy se usa sobre todo en demostraciones científicas, experimentos y algunos aparatos electrónicos y de radio.", "dKid": "¡Esta máquina hace grandes chispas eléctricas! Todavía se usa hoy para experimentos divertidos."}, {"t": "El motor eléctrico", "d": "A finales de la década de 1880, Tesla desarrolló un motor de corriente alterna basado en un campo magnético giratorio. Convertía la energía eléctrica en movimiento de forma más eficiente y fiable que muchos modelos anteriores. Su invento fue muy importante para las máquinas industriales, los electrodomésticos y muchos aparatos modernos.", "dKid": "Tesla inventó un motor que funciona con corriente alterna, un invento que hoy está en muchísimas máquinas."}, {"t": "Las señales de radio", "d": "Nikola Tesla fue uno de los pioneros de la transmisión inalámbrica. Sus experimentos mostraron que se podían enviar señales a distancia sin cables, lo que ayudó a desarrollar la radio. Aunque la invención de la radio se discutió después y se atribuyó a varias personas, el trabajo de Tesla tuvo un papel importante en las radiocomunicaciones modernas.", "dKid": "Tesla hacía experimentos para enviar mensajes sin cables, años antes de que se inventara la radio."}, {"t": "El campo magnético giratorio", "d": "Descubierto por Tesla en 1882, tuvo un papel fundamental en el desarrollo de la corriente alterna. Un campo magnético giratorio se crea cuando corrientes alternas pasan por varias bobinas bien colocadas, produciendo un campo que gira en el espacio. Este principio es la base de los motores eléctricos modernos y de muchos sistemas eléctricos.", "dKid": "Tesla descubrió cómo hacer girar un campo magnético, una idea clave para sus motores eléctricos."}]}, "newton": {"name": "Isaac Newton", "tag": "Gravedad · Mecánica clásica", "bio": {"birth": "4 de enero de 1643 en Woolsthorpe, Inglaterra", "death": "31 de marzo de 1727 en Londres, Inglaterra", "path": "Profesor en Cambridge, publica los Principia Mathematica en 1687 y más tarde es director de la Real Casa de la Moneda y presidente de la Royal Society.", "vision": "Creía que el universo obedece a leyes matemáticas universales, racionales y al alcance de la razón humana."}, "bioKid": {"birth": "Nació el 4 de enero de 1643 en Inglaterra.", "death": "Murió el 31 de marzo de 1727 en Londres.", "path": "Escribió un libro muy importante que explica cómo se mueven las cosas en el universo.", "vision": "Pensaba que todo en el universo sigue reglas que podemos entender con las matemáticas."}, "items": [{"t": "El newton, unidad de fuerza", "d": "El newton, de símbolo N, es la unidad de fuerza del Sistema Internacional de Unidades. Lleva el nombre de Isaac Newton en honor a sus trabajos sobre las leyes del movimiento. Un newton es la fuerza necesaria para acelerar una masa de 1 kilogramo a 1 metro por segundo al cuadrado. Se usa en física, ingeniería y muchos cálculos de fuerzas.", "dKid": "La unidad que sirve para medir la fuerza, el newton, lleva su nombre para homenajearlo."}, {"t": "La manzana, símbolo del descubrimiento", "d": "La manzana se ha convertido en el símbolo más famoso relacionado con Isaac Newton. Según la tradición, ver caer una manzana de un árbol lo hizo pensar en la gravedad. Aunque la historia es en parte leyenda, resume bien el espíritu científico de Newton: observar un hecho sencillo para encontrar una ley universal. Desde entonces, la manzana representa la curiosidad, la observación y el descubrimiento científico.", "dKid": "¡La leyenda dice que una manzana le cayó a Newton en la cabeza y le dio la idea de la gravedad!"}, {"t": "Los experimentos con el prisma", "d": "En la década de 1660, Newton hizo experimentos con prismas para estudiar la luz. Al hacer pasar la luz del sol por un prisma, mostró que se descompone en varios colores, formando el espectro visible. Concluyó que la luz blanca está formada por todos esos colores. Sus trabajos tuvieron un papel importante en el desarrollo de la óptica.", "dKid": "Newton hizo pasar un rayo de luz por un prisma y descubrió que contiene todos los colores del arcoíris."}, {"t": "El cálculo infinitesimal", "d": "A finales del siglo XVII, Newton desarrolló un método matemático que hoy llamamos cálculo infinitesimal, que incluye el cálculo diferencial e integral. Sirve para estudiar los cambios, las velocidades, las curvas, las áreas y el movimiento. Newton lo usó para profundizar en sus trabajos sobre la mecánica, la gravedad y el movimiento de los planetas. El cálculo se convirtió después en una herramienta fundamental en matemáticas, física e ingeniería.", "dKid": "Newton inventó una nueva forma de hacer matemáticas para estudiar el movimiento y los cambios."}, {"t": "La fórmula de la fuerza", "d": "Newton enunció una ley básica de la mecánica, a menudo resumida como F = m × a, donde F es la fuerza, m la masa y a la aceleración. Dice que una fuerza aplicada a un objeto le provoca una aceleración que depende de su masa. Es la segunda ley del movimiento de Newton y una de las bases de la física clásica.", "dKid": "Newton encontró una fórmula que explica cómo una fuerza hace que las cosas se muevan."}, {"t": "La gravitación universal", "d": "En el siglo XVII, Newton formuló la ley de la gravitación universal. Mostró que todos los cuerpos se atraen mediante una fuerza llamada gravedad. Esta fuerza explica tanto por qué los objetos caen en la Tierra como el movimiento de los planetas alrededor del Sol. Sus trabajos sentaron una base esencial para la física clásica y la astronomía moderna.", "dKid": "Newton explicó por qué las cosas caen al suelo y por qué la Luna gira alrededor de la Tierra: ¡es la gravedad!"}, {"t": "El péndulo de Newton", "d": "El péndulo de Newton es un objeto famoso que muestra cómo se transmiten la cantidad de movimiento y la energía en los choques. Aunque lleva su nombre en honor a sus trabajos sobre mecánica, Isaac Newton no lo inventó. Permite ver fácilmente algunos principios de las leyes del movimiento y de la conservación de la energía.", "dKid": "Este juguete de bolas que chocan muestra cómo la energía pasa de un objeto a otro."}, {"t": "El telescopio de Newton", "d": "En 1668, Newton diseñó un telescopio reflector que usaba un espejo en lugar de lentes para recoger y concentrar la luz. Así se reducían las franjas de color de algunos telescopios de lentes. El telescopio de Newton fue un paso importante en la historia de la astronomía e inspiró muchos instrumentos de observación modernos.", "dKid": "Newton inventó un telescopio con espejos que funcionaba mejor que los antiguos telescopios de lentes."}]}, "darwin": {"name": "Charles Darwin", "tag": "Evolución · Selección natural", "bio": {"birth": "12 de febrero de 1809 en Shrewsbury, Inglaterra", "death": "19 de abril de 1882 en Downe, Inglaterra", "path": "Naturalista, pasa cinco años a bordo del HMS Beagle y luego más de veinte años perfeccionando su teoría antes de publicar El origen de las especies en 1859.", "vision": "Creía que todas las especies tienen antepasados comunes y evolucionan por selección natural, a partir de una observación paciente y minuciosa de los seres vivos."}, "bioKid": {"birth": "Nació el 12 de febrero de 1809 en Inglaterra.", "death": "Murió el 19 de abril de 1882 en Inglaterra.", "path": "Dio la vuelta al mundo en barco para observar animales y luego escribió un libro famoso sobre la evolución.", "vision": "Pensaba que todos los seres vivos son primos y cambian poco a poco con el tiempo."}, "items": [{"t": "El árbol de la vida", "d": "El árbol de la vida es una imagen que Charles Darwin usó para mostrar el parentesco entre los seres vivos. Muestra que las especies tienen antepasados comunes y se ramifican con el tiempo en muchos linajes. Ilustra la idea de «descendencia con modificación», en el centro del pensamiento de Darwin sobre la evolución.", "dKid": "Darwin dibujó un árbol para mostrar cómo todas las especies están unidas, como una gran familia."}, {"t": "El pez de Darwin", "d": "El «pez de Darwin» es un símbolo moderno relacionado con la teoría de la evolución. Toma el conocido pez estilizado (el ichthys) y le añade patitas, como si un pez saliera del agua para caminar por tierra firme. Apareció en Estados Unidos en los años 1980 y recuerda que los primeros vertebrados terrestres descienden de animales acuáticos. No lo dibujó Darwin: es un emblema que se usa a menudo para representar la evolución, la ciencia y el pensamiento crítico.", "dKid": "¡Un pez con patas! Recuerda que, hace muchísimo tiempo, algunos animales salieron del agua para vivir en tierra."}, {"t": "El estudio de los fósiles", "d": "Darwin estudió los fósiles para entender mejor la historia de la vida en la Tierra. Los fósiles, restos o huellas de antiguos seres vivos conservados en la roca, le mostraron que muchas especies habían existido antes que las actuales. Su estudio reforzó la idea de que los seres vivos cambian con el tiempo: algunas especies desaparecen mientras otras se transforman poco a poco.", "dKid": "Darwin estudió los fósiles para entender cómo cambiaron los animales durante millones de años."}, {"t": "La marcha de la evolución", "d": "Esta fila de figuras que se van enderezando, del mono al ser humano, es una de las imágenes más famosas relacionadas con Darwin. En El origen del hombre (1871) defendió que los seres humanos comparten antepasados con los grandes simios y que también son fruto de la selección natural. Pero el dibujo popularizado en 1965 como la «Marcha del progreso» es una gran simplificación: la evolución no es una fila en línea recta, sino un árbol con muchas ramas, y el ser humano no desciende de los simios actuales.", "dKid": "Este dibujo muestra que los seres humanos y los grandes simios tienen antepasados comunes, según las ideas de Darwin. ¡En realidad la evolución se parece más a un árbol que a una fila!"}, {"t": "El origen de las especies", "d": "Publicado en 1859, es el libro más famoso de Charles Darwin. En él expone su teoría de la evolución por selección natural, basada en muchas observaciones de animales, plantas, fósiles y de dónde viven los seres vivos. El libro cambió profundamente la biología y sigue siendo uno de los textos fundadores de la ciencia moderna.", "dKid": "En su libro más conocido, Darwin explica cómo las especies cambian poco a poco gracias a la selección natural."}, {"t": "La extinción, un proceso natural", "d": "Darwin veía la extinción como una parte natural de la historia de la vida. Mostró que algunas especies desaparecen cuando cambian las condiciones o cuando están peor adaptadas a su entorno que otras. La extinción forma parte del proceso general por el que la vida cambia con el tiempo, junto con la aparición de nuevas formas de vida.", "dKid": "Darwin entendió que algunas especies desaparecen de forma natural, mientras otras aparecen y ocupan su lugar."}, {"t": "El HMS Beagle", "d": "El HMS Beagle es el barco en el que Charles Darwin viajó de 1831 a 1836. Durante el viaje observó muchos paisajes, fósiles, plantas y animales, sobre todo en Sudamérica y en las islas Galápagos. Estas observaciones alimentaron su pensamiento y tuvieron un papel importante en el desarrollo de sus ideas sobre la evolución.", "dKid": "Darwin pasó cinco años dando la vuelta al mundo en este barco, observando muchísimos animales y plantas."}, {"t": "La observación de la naturaleza", "d": "Darwin dedicó gran parte de su trabajo a observar con atención animales, plantas y sus variaciones. Comparando las especies, sus formas y sus adaptaciones, entendió poco a poco que la vida cambia con el tiempo. Esta observación minuciosa de la naturaleza lo llevó a su teoría de la evolución por selección natural.", "dKid": "Darwin pasaba horas observando con paciencia animales y plantas para entender cómo viven."}]}, "galilee": {"name": "Galileo Galilei", "tag": "Astronomía · Método experimental", "bio": {"birth": "15 de febrero de 1564 en Pisa, Italia", "death": "8 de enero de 1642 en Arcetri, cerca de Florencia, Italia", "path": "Profesor de matemáticas en Pisa y luego en Padua, perfecciona el telescopio y hace descubrimientos que apoyan el modelo heliocéntrico, lo que lo lleva al juicio de la Inquisición en 1633.", "vision": "Pionero del método científico, creía que la naturaleza está escrita en lenguaje matemático y defendió la verdad basada en la observación, pese a las creencias de su época."}, "bioKid": {"birth": "Nació el 15 de febrero de 1564 en Italia.", "death": "Murió el 8 de enero de 1642 en Italia.", "path": "Mejoró el telescopio para mirar el cielo e hizo grandes descubrimientos sobre las estrellas y los planetas.", "vision": "Pensaba que había que observar y hacer experimentos para entender el mundo, aunque eso molestara a algunos."}, "items": [{"t": "Las cuatro lunas de Júpiter", "d": "En 1610, Galileo descubrió las cuatro lunas más grandes de Júpiter, hoy llamadas satélites galileanos: Ío, Europa, Ganímedes y Calisto. Fue una observación decisiva, porque demostraba que algunos cuerpos podían girar alrededor de un planeta distinto de la Tierra.", "dKid": "Galileo descubrió cuatro grandes lunas que giran alrededor de Júpiter. ¡Hoy las llamamos lunas galileanas!"}, {"t": "El compás de Galileo", "d": "Galileo diseñó y perfeccionó un compás geométrico y militar, un instrumento de cálculo usado para medir, dibujar y hacer diversos cálculos útiles en matemáticas, artillería y navegación. Era un instrumento matemático versátil, no una simple brújula mejorada.", "dKid": "Galileo inventó un compás que ayuda a hacer cálculos de matemáticas y militares."}, {"t": "La observación de los anillos de Saturno", "d": "Galileo fue el primero en observar Saturno con un telescopio en 1610, pero su instrumento no mostraba con claridad los anillos. Al principio creyó ver dos «compañeros» a cada lado del planeta. Más tarde, los astrónomos entendieron que eran en realidad los anillos de Saturno.", "dKid": "Galileo vio las primeras señales de los anillos de Saturno sin entender del todo lo que estaba mirando."}, {"t": "El telescopio de Galileo", "d": "En 1609, Galileo mejoró mucho el telescopio, aunque no lo inventó. Sus instrumentos, que aumentaban hasta unas 20 veces, le permitieron observar más de cerca la Luna, Júpiter y otros astros. Esta mejora técnica fue decisiva para sus grandes descubrimientos astronómicos.", "dKid": "Galileo mejoró el telescopio para ver el cielo de cerca y descubrió muchas cosas que nadie había visto antes."}, {"t": "El termoscopio", "d": "A Galileo se le suele relacionar con un termoscopio, un instrumento de principios del siglo XVII considerado antepasado del termómetro. Mostraba los cambios de temperatura, pero sin dar una medida exacta en números como un termómetro moderno.", "dKid": "Galileo inventó uno de los primeros aparatos para ver los cambios de temperatura."}, {"t": "El microscopio de Galileo", "d": "A Galileo también se le relaciona con un primer microscopio de principios del siglo XVII. Era muy sencillo comparado con los microscopios modernos, pero formó parte de los comienzos de la observación aumentada de cosas pequeñas. Así que diseñó o usó un primer microscopio, no un microscopio en el sentido actual.", "dKid": "Galileo también montó un microscopio para mirar cosas diminutas que no se ven a simple vista."}, {"t": "La caída de los cuerpos y la aceleración", "d": "Galileo transformó el estudio del movimiento al mostrar que los cuerpos en caída libre aceleran de forma constante, si no se tiene en cuenta la resistencia del aire. Sus experimentos y razonamientos, sobre todo con planos inclinados, refutaron la vieja idea de que los objetos más pesados caen por naturaleza más rápido que los ligeros.", "dKid": "¡Galileo demostró que todos los objetos caen a la misma velocidad, pesen mucho o poco!"}, {"t": "La observación de la Luna", "d": "Con el telescopio que había perfeccionado, Galileo observó la Luna con un detalle nunca visto a principios del siglo XVII. Mostró que su superficie no era lisa y perfecta, sino que estaba cubierta de montañas, sombras y cráteres. Este descubrimiento puso en duda la antigua idea de un cielo perfecto e inmutable y fue un paso importante en la historia de la astronomía.", "dKid": "Gracias a su telescopio, Galileo vio que la Luna tiene montañas y cráteres y no es perfectamente lisa."}]}, "rapanui": {"name": "Rapa Nui (Isla de Pascua)", "tag": "Estatuas moái · Cultura polinesia", "bio": {"birth": "Hacia los siglos VIII–XII, por navegantes polinesios que se asentaron en la isla más aislada del Pacífico.", "death": "Desde el siglo XVII, la deforestación y el agotamiento de los recursos provocan un colapso ecológico y social, agravado por los primeros contactos con europeos a partir de 1722.", "path": "Esta sociedad polinesia aislada talló casi 900 estatuas gigantes, los moáis, en roca volcánica, y las levantó mirando hacia el interior de la isla para velar por los vivos.", "vision": "Los rapanui creían que el mana, una fuerza espiritual, habitaba en los moáis y protegía a la comunidad a través de los antepasados que representaban."}, "bioKid": {"birth": "Gente de otras islas del Pacífico llegó hace unos 1.000 años.", "death": "Los habitantes cortaron demasiados árboles y la vida en la isla se volvió muy difícil.", "path": "Tallaron casi 900 enormes estatuas de piedra llamadas moáis, mirando hacia el interior de la isla.", "vision": "Creían que los moáis tenían un poder especial llamado mana que protegía al pueblo."}, "items": [{"t": "Reimiro", "d": "Este adorno en forma de media luna lo llevaban al cuello los hombres rapanui de alto rango. A menudo tallado en madera, representaba la autoridad; su forma curva recuerda una canoa, mientras que las cabezas de los extremos lo unen al mundo de los antepasados.", "dKid": "Esta joya en forma de luna creciente se llevaba al cuello. Mostraba que eras un jefe importante."}, {"t": "Manu Piri", "d": "Este símbolo muestra dos pájaros unidos, a menudo asociados al amor y a la unión de dos personas. Se usaba para señalar una amistad y a veces, más profundamente, el vínculo entre dos almas.", "dKid": "Este símbolo muestra dos pájaros juntos. Representa la amistad o el amor entre dos personas."}, {"t": "Komari", "d": "Antiguo símbolo de fertilidad y creación, el Komari encarna la vida y el vínculo con los antepasados que nos precedieron. En él se unen pasado y presente, reforzando el lazo del pueblo rapanui con sus antepasados.", "dKid": "Un símbolo muy antiguo que representa la vida y la familia, unido a los antepasados."}, {"t": "Honu", "d": "Inspirado en la tortuga marina y su fuerte presencia espiritual, representa la longevidad y la guía de los antepasados. Según los mitos, concede un paso seguro a quien la ve, señal de antepasados protectores que velan por su pueblo.", "dKid": "La tortuga marina es un animal sagrado. Se cree que trae suerte y protege."}, {"t": "Arma ceremonial (Ua y Paoa)", "d": "Mucho más que una simple herramienta de combate, esta arma sagrada era también un símbolo de poder y de rito. En manos de los guerreros expresaba la autoridad y la protección sobre las tierras del pueblo.", "dKid": "Esta arma de madera se usaba en las fiestas y mostraba que su dueño era poderoso."}, {"t": "Mangai", "d": "Objeto y símbolo presente en toda Rapa Nui, considerado el más valioso de su cultura. Señal de abundancia y prosperidad, se creía que el Mangai ayudaba a dominar el mar y a mantener el vínculo espiritual con los dioses del océano.", "dKid": "Un anzuelo muy valioso. Los habitantes pensaban que les ayudaba a pescar bien y protegía el mar."}, {"t": "Manutara", "d": "El ave sagrada de los rapanui; su nombre significa «pájaro de la suerte». Su llegada anunciaba la renovación de la vida y el cambio de estación: la comida volvía en abundancia y el pueblo podía seguir adelante.", "dKid": "¡Un pájaro de la suerte! Cuando llegaba a la isla, significaba que pronto habría mucha comida."}, {"t": "Make Make", "d": "Esta figura se asocia comúnmente al dios creador Make Make. Según la leyenda, creó la Tierra y luego, dando vida a la arcilla roja bajo sus pies, hizo nacer al hombre y después a la mujer, lo que une a este dios con la creación, la fertilidad y la autoridad espiritual.", "dKid": "Es el dios creador de los rapanui. La historia cuenta que hizo la Tierra y luego a los primeros hombres y mujeres."}]}, "maya": {"name": "Los mayas", "tag": "Mesoamérica · Calendario y ciudades-estado", "bio": {"birth": "Hacia el 2000 a. C., en las selvas de los actuales Yucatán, Guatemala y Belice.", "death": "Las grandes ciudades del sur empiezan a decaer hacia el 800–900 d. C., por razones aún debatidas (sequías, guerras, suelos agotados); los mayas del norte resisten hasta la conquista española en el siglo XVI.", "path": "Los mayas construyeron ciudades-estado rivales adornadas con pirámides y estelas, y desarrollaron una compleja escritura jeroglífica y un sistema de numeración que usaba el cero.", "vision": "Veían el tiempo como cíclico y sagrado, marcado por varios calendarios entrelazados que regían la vida religiosa, agrícola y política."}, "bioKid": {"birth": "Esta civilización nació hace unos 4.000 años en las selvas de América Central.", "death": "Muchas grandes ciudades mayas se abandonaron hacia el año 900, quizá por sequías o guerras.", "path": "Los mayas construyeron pirámides enormes e inventaron una escritura hecha de dibujos llamados glifos.", "vision": "Pensaban que el tiempo daba vueltas, como un círculo, y lo contaban con varios calendarios."}, "items": [{"t": "El maíz", "d": "El maíz estaba en el centro de la alimentación maya y de toda Mesoamérica. Antes de la llegada de los españoles era tan importante que se considera una de las razones por las que los cazadores-recolectores nómadas se convirtieron en agricultores sedentarios. Los mitos lo muestran: se decía que el pueblo maya había sido modelado con masa de maíz. En las creencias mayas, los ciclos de vida, muerte y renacimiento del dios del maíz servían de modelo para la vida de un ajaw (señor).", "dKid": "El maíz era el alimento más importante de los mayas. Gracias a él pudieron dejar de moverse para cazar y construir pueblos. ¡Sus leyendas incluso dicen que los primeros humanos se hicieron con masa de maíz!"}, {"t": "La pirámide de Chichén Itzá", "d": "También llamada El Castillo. La plataforma de la cima de la pirámide servía para las ceremonias religiosas en honor de Kukulkán, el dios serpiente maya. Chichén Itzá fue una de las ciudades más importantes de la cultura maya, probablemente el centro de una liga de ciudades-estado. Floreció entre el 750 y el 1200 d. C.", "dKid": "También se llama El Castillo. Arriba del todo, los mayas hacían ceremonias para Kukulkán, su dios serpiente. Chichén Itzá era una de las mayores ciudades mayas, hace unos 1.000 años."}, {"t": "Los glifos (escritura maya)", "d": "Un glifo es un signo del sistema de escritura maya que representa una sílaba, una palabra entera o una idea. La escritura combina logogramas (signos para ideas) y silabogramas (signos para sílabas) para formar bloques de escritura y textos complejos. Es un sistema mixto, llamado logosilábico, que usa tanto logogramas como signos fonéticos, incluidos los complementos fonéticos.", "dKid": "Los glifos son los dibujos de la escritura maya. Un glifo puede indicar un sonido, una palabra entera o una idea. Juntándolos, los mayas escribían verdaderas historias grabadas en piedra."}, {"t": "Tzolk'in", "d": "Nombre moderno del ciclo sagrado de 260 días de la cultura maya, que regía la vida ceremonial. Sigue un sistema de base 20 y combina un ciclo de 13 números con 20 nombres de días, creando una combinación única para cada uno de los 260 días del ciclo.", "dKid": "Es el calendario sagrado de los mayas. Dura 260 días y mezcla 13 números con 20 nombres de días. Servía para elegir las fechas de las fiestas y ceremonias."}, {"t": "El jaguar (Balam)", "d": "Rey de los grandes felinos de Mesoamérica, el jaguar tenía para los mayas un significado rico, ligado al poder de los señores (ajaw). Como animal nocturno, también se asociaba a las fuerzas de la noche y al inframundo. Estaba muy unido a los ritos chamánicos en los que los sacerdotes se transformaban en animales, una forma simbólica de obtener poderes sobrenaturales.", "dKid": "El jaguar es el rey de los grandes felinos de América. Para los mayas representaba la fuerza de los reyes. Como caza de noche, también se relacionaba con el mundo de la noche y con los poderes mágicos de los sacerdotes."}, {"t": "Kukulkán (serpiente emplumada)", "d": "Su nombre viene de k'uk'ul (emplumado) y kan (serpiente). El dios serpiente emplumada aparece con distintos nombres en toda Mesoamérica: Quetzalcóatl para toltecas y aztecas, Kukulkán para los mayas de Yucatán, Gucumatz para los mayas k'iche' de Guatemala. Las culturas mesoamericanas lo veían sobre todo como el dios creador que trae el viento y la lluvia. Su templo estaba en Chichén Itzá. Su forma une el ave quetzal y una serpiente, cuya boca abierta es la entrada al inframundo.", "dKid": "Kukulkán es el dios serpiente emplumada: una mezcla de serpiente y ave quetzal. Para los mayas, creó el mundo y traía el viento y la lluvia. Su templo está en Chichén Itzá."}, {"t": "La guerra maya", "d": "Durante mucho tiempo no se consideró a los mayas un pueblo guerrero (a diferencia de los aztecas), pero el conflicto estaba en todas partes en su cultura. Las guerras entre ciudades-estado mayas tenían motivos económicos, ceremoniales y de prestigio. Las pruebas muestran lo importante que era capturar nobles para los sacrificios humanos. Las armas más comunes eran las lanzas y los cuchillos de obsidiana para el combate cuerpo a cuerpo.", "dKid": "Las ciudades mayas luchaban a menudo entre sí para ser más ricas o más poderosas. Los guerreros peleaban con lanzas y cuchillos de obsidiana, una piedra negra muy afilada."}, {"t": "El juego de pelota", "d": "Deporte ritual con significados místicos y militares, popular en toda Mesoamérica. En la cultura maya se enfrentaban dos equipos que representaban el inframundo y el mundo superior en una lucha sin fin. En el periodo maya tardío (posclásico) se añadió un aro de piedra, que siguió usándose en la cultura azteca.", "dKid": "Era el gran deporte de los mayas, pero también una ceremonia. Dos equipos jugaban con una pelota: uno representaba el mundo de abajo y el otro el mundo de arriba. Más tarde, los jugadores tenían que pasar la pelota por un aro de piedra."}]}, "rome": {"name": "Antigua Roma", "tag": "Imperio romano · Derecho y legiones", "bio": {"birth": "Según la leyenda, fundada en el 753 a. C. por Rómulo; la República nace en el 509 a. C., seguida del Imperio en el 27 a. C.", "death": "El Imperio romano de Occidente cae en el 476 d. C., mientras que su parte oriental, bizantina, dura casi mil años más.", "path": "De ciudad italiana a imperio mediterráneo, Roma transmitió a gran parte de Europa su derecho, su ingeniería (calzadas, acueductos), su ejército organizado en legiones y su lengua, el latín.", "vision": "Los romanos valoraban la disciplina cívica, el derecho y la expansión, resumidos en el lema SPQR: el Senado y el pueblo romano gobernando juntos."}, "bioKid": {"birth": "Según la leyenda, Roma la fundó en el 753 a. C. un hombre llamado Rómulo.", "death": "El Imperio romano cayó en el 476 d. C., pero su parte oriental duró mucho tiempo más.", "path": "Los romanos construyeron calzadas, acueductos para llevar el agua y un ejército muy poderoso: las legiones.", "vision": "Les gustaban las reglas y las leyes, y pensaban que el Senado y el pueblo debían gobernar juntos."}, "items": [{"t": "Corona de laurel", "d": "Tejida con hojas de laurel, esta corona era un gran honor. Se entregaba a héroes y jefes militares, y marcaba su alto rango y su triunfo al servicio del Estado romano.", "dKid": "Esta corona de hojas premiaba a los soldados y jefes que habían ganado una gran batalla."}, {"t": "Escudo romano (Scutum)", "d": "Llevado por los legionarios, este escudo tenía diseños distintos según las tropas y la época. Representaba la disciplina y la fuerza de los numerosos ejércitos de Roma en combate.", "dKid": "Este gran escudo protegía a los soldados romanos, llamados legionarios, durante las batallas."}, {"t": "El rayo de Júpiter", "d": "Arma del dios Júpiter, este símbolo representaba su dominio sobre el cielo. Señal de su poder absoluto, el rayo le permitía reinar tanto sobre los dioses como sobre los mortales.", "dKid": "El rayo era el arma de Júpiter, el jefe de todos los dioses romanos."}, {"t": "Fasces", "d": "Antiguo símbolo de autoridad, las fasces las llevaban los guardias que protegían a los magistrados. Hechas de abedul o de olmo, ataban varas alrededor de un hacha y representaban la fuerza y el poder romanos.", "dKid": "Este haz de palos atados alrededor de un hacha mostraba el poder de los jefes romanos."}, {"t": "Casco galea", "d": "El casco habitual de los legionarios romanos, a menudo de bronce o de hierro. Símbolo de la fuerza de la legión, representaba el espíritu de lucha que llevaban dentro quienes lo usaban.", "dKid": "Este casco de metal protegía la cabeza de los soldados romanos en la guerra."}, {"t": "Águila romana (Aquila)", "d": "Usada como principal estandarte militar, el águila representaba el poder, la fuerza y el valor de Roma. Este símbolo inspiró más tarde a otros gobernantes, como Napoleón I, que lo adoptó para sus regimientos imperiales.", "dKid": "El águila era el símbolo más sagrado de los ejércitos romanos. Perderla era una gran vergüenza."}, {"t": "SPQR", "d": "Símbolo del poder compartido de la civilización romana, SPQR significa «Senatus Populusque Romanus», el Senado y el pueblo de Roma. Presente en toda la sociedad, mostraba el equilibrio único entre el Senado y los ciudadanos romanos.", "dKid": "Estas cuatro letras significan «el Senado y el pueblo romano». ¡En Roma estaban por todas partes!"}, {"t": "Ánfora", "d": "Recipiente emblemático de la antigua Roma, el ánfora tenía dos funciones esenciales. Hecha de terracota, servía para guardar y transportar vino, aceite y grano, y a menudo llevaba sellos que nos hablan de la vida diaria y el comercio romanos.", "dKid": "Esta gran vasija de barro servía para transportar vino, aceite o trigo."}]}, "egypt": {"name": "Antiguo Egipto", "tag": "Valle del Nilo · Faraones y pirámides", "bio": {"birth": "Hacia el 3100 a. C., cuando el Alto y el Bajo Egipto se unen bajo un solo faraón.", "death": "Egipto pierde su independencia en el 30 a. C. con la muerte de Cleopatra VII, última reina de la dinastía ptolemaica, y pasa a formar parte de Roma.", "path": "Durante casi tres mil años, los egipcios construyeron pirámides y templos a orillas del Nilo, inventaron la escritura jeroglífica y desarrollaron conocimientos avanzados de medicina y astronomía.", "vision": "Creían en una vida después de la muerte en la que el corazón del difunto se pesaba frente a la pluma de la diosa Maat, y momificaban a sus muertos para prepararlos para ese viaje a la eternidad."}, "bioKid": {"birth": "El antiguo Egipto comenzó hace unos 5.000 años a orillas del río Nilo.", "death": "La última reina de Egipto, Cleopatra, murió en el 30 a. C., y Egipto pasó a ser romano.", "path": "Los egipcios construyeron pirámides enormes e inventaron una escritura hecha de dibujos: los jeroglíficos.", "vision": "Creían en la vida después de la muerte y momificaban los cuerpos para prepararlos para ese gran viaje."}, "items": [{"t": "Bastet", "d": "Esta diosa del antiguo Egipto era venerada como protectora y diosa de la fertilidad. Bastet velaba por los hogares y a veces se creía que bajaba a la Tierra en forma de gato doméstico.", "dKid": "Bastet es la diosa gata. Protegía los hogares y las familias."}, {"t": "Ojo de Horus", "d": "Muy usado como símbolo de protección y curación, el Ojo de Horus era bien conocido por los vivos y los muertos. El mito cuenta que resultó dañado en combate y que los dioses lo restauraron, convirtiéndolo en un poderoso amuleto.", "dKid": "Este símbolo protege del peligro. Los egipcios pensaban que traía suerte y curaba."}, {"t": "Ra-Horajti", "d": "El dios más antiguo e importante de Egipto, este dios halcón, hijo de Isis y Osiris, reúne muchos símbolos. Representa sobre todo la protección y el poder real, y hace que la luz vuelva siempre a vencer a la oscuridad.", "dKid": "Este dios halcón representaba el Sol y protegía a los faraones, los reyes de Egipto."}, {"t": "Flor de loto", "d": "Floreciendo a orillas del Nilo, la flor de loto unía la sociedad egipcia al Sol y a los dioses, con las ideas de creación, vida y renacimiento. Aparece pintada en tumbas y templos para recordar que la vida se renueva.", "dKid": "Esta flor se abre cada mañana con el Sol. Representa una nueva vida que empieza."}, {"t": "Anj", "d": "Considerado la llave de la vida, el anj es una cruz egipcia que a menudo sostienen los dioses y que se ofrecía a los faraones. Hay quien lo ve como la primerísima cruz, símbolo de la existencia eterna y de la vida después de la muerte.", "dKid": "¡Es la llave de la vida! Los egipcios pensaban que daba la vida eterna."}, {"t": "Horus", "d": "Antes de fundirse con el dios del Sol Ra para convertirse en Ra-Horajti, Horus era visto como el espíritu vivo de los faraones. Volaba sobre el país, defendiendo Egipto del caos y la injusticia.", "dKid": "Horus es un dios halcón que protegía Egipto y a sus faraones de los peligros."}, {"t": "Escarabajo", "d": "El escarabajo estaba unido al dios Jepri, de quien se decía que hacía rodar el Sol por el cielo cada día, igual que el escarabajo hace rodar su bola de estiércol por el suelo. Cada ciclo representaba una oportunidad de renacer y transformarse.", "dKid": "Este pequeño escarabajo representaba la renovación. Los egipcios pensaban que ayudaba al Sol a salir cada día."}, {"t": "La pluma de Maat", "d": "Objeto clave del más allá egipcio, la pluma de Maat se colocaba en una balanza frente al corazón del difunto, para juzgar si el alma merecía la vida eterna. Este símbolo de verdad y equilibrio ocupaba un lugar central en la cultura egipcia.", "dKid": "Después de morir, el corazón de una persona se pesaba con esta pluma para ver si había sido buena y justa."}]}, "meso": {"name": "Mesopotamia", "tag": "Sumer, Babilonia, Asiria · Escritura cuneiforme", "bio": {"birth": "Hacia el 3500 a. C. en Mesopotamia, en el actual Irak, cuna de las primeras ciudades como Uruk y Ur.", "death": "La región pierde su independencia política tras la conquista persa aqueménida en el 539 a. C., aunque su influencia cultural dura mucho tiempo después.", "path": "Sumerios, babilonios y después asirios inventaron la escritura cuneiforme, uno de los sistemas de escritura más antiguos que se conocen, y los primeros códigos de leyes escritos, como el de Hammurabi.", "vision": "Veían el mundo gobernado por una gran familia de dioses ligados a los astros, y anotaban leyes, mitos y observaciones astronómicas en tablillas de arcilla."}, "bioKid": {"birth": "Esta civilización empezó hace unos 5.500 años, en lo que hoy es Irak.", "death": "Perdió su independencia hace unos 2.500 años, conquistada por los persas.", "path": "Su pueblo inventó uno de los primeros sistemas de escritura del mundo y las primeras leyes escritas.", "vision": "Creían que muchos dioses gobernaban el mundo, cada uno unido a una estrella o a un planeta."}, "items": [{"t": "Dingir", "d": "De origen sumerio más que mesopotámico en general, este signo cuneiforme estilizado representaba a los dioses y diosas del cielo. Expresa la autoridad celeste y la presencia de lo divino entre los humanos.", "dKid": "Este signo antiquísimo servía para escribir la palabra «dios», o todo lo que viene del cielo."}, {"t": "Mušḫuššu", "d": "Esta serpiente-dragón híbrida decoraba la Puerta de Ishtar a la entrada de Babilonia. Ligada al poder divino y a la protección, representa la victoria sobre el caos que permite gobernar el mundo.", "dKid": "Este dragón imaginario, mezcla de varios animales, protegía la ciudad de Babilonia."}, {"t": "Cono de fundación", "d": "Su forma se inspira en los conos de fundación enterrados en los edificios sagrados de Mesopotamia. Honraban a los dioses y afirmaban la autoridad de los reyes y las ciudades que los mandaban construir.", "dKid": "Estos pequeños conos de barro se enterraban bajo los edificios para traer buena suerte."}, {"t": "Media luna de Sin", "d": "Símbolo clave del dios de la Luna, Sin, esta media luna está ligada al paso del tiempo y a la guía divina. Refleja el papel de la Luna en los calendarios y los ritos, y su profundo vínculo con la sabiduría.", "dKid": "Esta media luna representa al dios de la Luna. Ayudaba a contar los días y los meses."}, {"t": "Estrella de Shamash", "d": "Próxima al símbolo solar y estelar de Shamash, dios de la justicia. Las puntas radiantes representan la luz, la verdad y las cuatro direcciones, mientras que las ondas que las rodean recuerdan el poder del Sol para dar vida a todo en la Tierra.", "dKid": "Esta estrella representa al dios del Sol, que lo ve todo y hace justicia."}, {"t": "Estrella de ocho puntas de Ishtar", "d": "Esta estrella representa a Inanna/Ishtar, diosa del amor, la fertilidad y la guerra. Símbolo influyente en Mesopotamia, refleja el poder de la diosa tanto sobre la creación como sobre la destrucción.", "dKid": "Esta estrella representa a una diosa muy poderosa, diosa del amor y también de la guerra."}, {"t": "Lamassu", "d": "A menudo visto como un dios protector, el lamassu guardaba palacios y ciudades contra el mal. Su cuerpo de león representa la fuerza, sus alas de águila la rapidez y su cabeza humana la sabiduría capaz de detener el caos.", "dKid": "Esta enorme estatua, mitad toro y mitad hombre con alas, protegía los palacios de los peligros."}, {"t": "Símbolo de la Tierra", "d": "Este signo sencillo representaba la propia tierra. Expresa la estabilidad y el mundo físico, y arraiga la civilización en el suelo que pisaba.", "dKid": "Este símbolo representaba simplemente la tierra, el suelo donde vivía la gente."}]}, "china": {"name": "China imperial", "tag": "Dinastías chinas · Sabiduría e inventos", "bio": {"birth": "Hacia el 2070 a. C. según la tradición, con la dinastía Xia, cuyos orígenes exactos aún debaten los historiadores.", "death": "A diferencia de las demás civilizaciones de esta galería, la civilización china nunca desapareció: se ha transformado a lo largo de las dinastías hasta hoy.", "path": "Cuna de la seda, el papel, la brújula y la imprenta, la China imperial también dio origen a filosofías duraderas como el confucianismo y el taoísmo.", "vision": "El pensamiento chino tradicional buscaba la armonía entre las personas, la sociedad y el universo, encarnada en el equilibrio del Yin y el Yang."}, "bioKid": {"birth": "Según la leyenda, la primera dinastía china apareció hace más de 4.000 años.", "death": "A diferencia de las demás civilizaciones, China nunca desapareció: ¡todavía existe hoy!", "path": "Los chinos inventaron la seda, el papel, la brújula y la imprenta.", "vision": "Pensaban que era importante mantener el equilibrio entre las personas, la naturaleza y el universo."}, "items": [{"t": "Motivo Leiwen (nubes y trueno)", "d": "Conocido como motivo de nubes y trueno, este diseño recuerda las tormentas que recorren el cielo y la tierra. Su movimiento sin fin representa el mantenimiento del equilibrio de los cielos.", "dKid": "Este diseño representa el trueno y las nubes que no paran de moverse por el cielo."}, {"t": "Grulla", "d": "A menudo símbolo de alto rango, la grulla decoraba las insignias de los poderosos funcionarios letrados bajo las dinastías Ming y Qing. Asociada a la longevidad en la cultura china, también se considera la montura que permite a los inmortales viajar entre el cielo y la tierra.", "dKid": "Este pájaro elegante representa una vida larga. Se pensaba que podía volar hasta el cielo."}, {"t": "Xiangyun (nube de la suerte)", "d": "Esta nube representa la buena fortuna y los presagios felices. Antiguo motivo decorativo de la arquitectura, la ropa y los objetos chinos, se dice que su forma en espiral trae bendiciones a quien la usa.", "dKid": "Esta nube en espiral trae suerte y felicidad."}, {"t": "福 (Fú)", "d": "Símbolo de la cultura china que se suele exponer en el Año Nuevo chino, trae fortuna y felicidad a quien lo lleva.", "dKid": "Esta palabra china significa «felicidad». Se cuelga a menudo en el Año Nuevo chino."}, {"t": "Fenghuang", "d": "Este pájaro, considerado el fénix chino, recorre el mundo llevando la armonía entre el cielo y la tierra. Al ahuyentar el caos, busca traer equilibrio y paz.", "dKid": "¡Es el fénix chino! Lleva armonía y paz allí donde vuela."}, {"t": "Yin y Yang (Taijitu)", "d": "Importante símbolo de la dualidad para los chinos, muestra cómo fuerzas opuestas pueden completarse y equilibrarse. La curva indica un movimiento sin fin, y los puntos recuerdan que una parte de cada fuerza vive siempre en la otra.", "dKid": "Este símbolo muestra dos fuerzas opuestas que se equilibran, como el día y la noche."}, {"t": "Dragón chino", "d": "El símbolo más poderoso de la cultura china, el dragón es su emblema por excelencia. Representa la fuerza, la sabiduría y el poder imperial, y se alza orgulloso entre su pueblo.", "dKid": "El dragón es el símbolo más poderoso de China. Representa la fuerza y la sabiduría."}, {"t": "Bagua", "d": "Este símbolo representa el equilibrio y las ocho fuerzas fundamentales. Cada una tiene un papel en la naturaleza y en el cambio, y da forma a los patrones de la realidad y del destino.", "dKid": "Este símbolo de ocho lados representa las fuerzas de la naturaleza y del universo."}]}} };

function discLoc(x, L){
  const tr = DISC_TR[L] && DISC_TR[L][x.id]; if(!tr) return x;
  return { ...x, name:tr.name||x.name, tag:tr.tag||x.tag, bio:{...x.bio,...tr.bio}, bioKid:{...x.bioKid,...tr.bioKid},
    items:(x.items||[]).map((it,i)=>tr.items&&tr.items[i]?{...it,...tr.items[i]}:it) };
}
const SAVANTS = [
  { id:"einstein", name:"Albert Einstein", emoji:"🧠", color:"#ffd23f", tag:"Relativité · Physique moderne", bio:{birth:"14 mars 1879 à Ulm, Allemagne",death:"18 avril 1955 à Princeton, États-Unis",path:"Employé au bureau des brevets de Berne, il publie en 1905 plusieurs articles qui bouleversent la physique. Professeur à Zurich, Prague puis Berlin, il fuit l'Allemagne nazie en 1933 pour Princeton, où il termine sa carrière.",vision:"Il croyait en la simplicité et l'harmonie des lois de la nature, et défendait la paix et l'usage responsable de la science."}, bioKid:{birth:"Né le 14 mars 1879 en Allemagne.",death:"Mort le 18 avril 1955 aux États-Unis.",path:"Il a d'abord travaillé dans un bureau, puis est devenu un très grand scientifique, connu dans le monde entier.",vision:"Il pensait que la science devait être simple et servir la paix dans le monde."}, tiles:EINSTEIN_TILES, order:[5,3,7,0,-1,2,6,1,4], items:[
    {t:"La découverte de l'einsteinium", d:"Cet élément porte le nom d'Albert Einstein, même s'il n'a pas été découvert par lui. Il a été nommé en son honneur en raison de l'importance de ses travaux pour la physique moderne. L'einsteinium, de numéro atomique 99, a été identifié en 1952 dans les débris d'une explosion thermonucléaire.", dKid:"Un élément chimique porte le nom d'Einstein, pour lui rendre hommage ! On l'a découvert après une explosion très puissante."},
    {t:"La théorie de la relativité restreinte", d:"Publiée en 1905, elle a profondément transformé notre compréhension de l'espace et du temps. Elle montre que l'espace et le temps sont liés, et que leur mesure dépend du mouvement de l'observateur. Lorsqu'un objet se déplace à une vitesse proche de celle de la lumière, le temps s'écoule plus lentement pour lui et les longueurs se contractent dans la direction du mouvement. Cette théorie a aussi conduit à la célèbre relation entre masse et énergie : E = mc².", dKid:"Einstein a montré que le temps ne va pas toujours à la même vitesse. Plus on va vite, plus le temps ralentit !"},
    {t:"Les ouvrages scientifiques d'Einstein", d:"Albert Einstein a écrit de nombreux articles scientifiques majeurs, ainsi que plusieurs ouvrages et recueils de conférences consacrés à la relativité et à d'autres grands concepts de la physique. Parmi ses titres les plus connus figure La signification de la relativité. Ces publications ont contribué à faire connaître ses idées sur l'espace-temps, l'énergie, la lumière et la structure de l'univers.", dKid:"Einstein a écrit plein de livres pour expliquer ses idées sur l'espace, le temps et la lumière."},
    {t:"L'équation sur la masse et l'énergie", d:"La célèbre formule E = mc² exprime l'équivalence entre la masse et l'énergie. Elle signifie qu'une petite quantité de masse peut être transformée en une très grande quantité d'énergie. Cette relation est fondamentale pour comprendre l'énergie nucléaire ainsi que le fonctionnement des étoiles.", dKid:"Sa formule E = mc² dit qu'un tout petit morceau de matière peut donner énormément d'énergie."},
    {t:"La relativité générale et la courbure de l'espace-temps", d:"Publiée en 1915, elle décrit la gravitation comme la courbure de l'espace-temps provoquée par la présence de masse et d'énergie. Les objets massifs, comme les étoiles et les planètes, déforment l'espace-temps autour d'eux, et cette courbure influence le mouvement des autres corps. Cette théorie a marqué une étape décisive dans notre compréhension de l'univers.", dKid:"Einstein a expliqué que les objets très lourds, comme les étoiles, courbent l'espace autour d'eux, un peu comme une boule sur un trampoline."},
    {t:"La dilatation du temps", d:"La théorie de la relativité prévoit que le temps ne s'écoule pas au même rythme selon la vitesse de déplacement ou l'intensité du champ gravitationnel. Une personne voyageant à une vitesse proche de celle de la lumière, ou se trouvant près d'un objet très massif, verrait son temps s'écouler plus lentement qu'une personne placée dans des conditions ordinaires.", dKid:"Si tu voyages très très vite, le temps s'écoule plus lentement pour toi que pour les gens restés sur Terre !"},
    {t:"L'explication de l'effet photoélectrique", d:"En 1905, Einstein a donné une explication décisive de l'effet photoélectrique en proposant que la lumière soit constituée de quanta d'énergie, aujourd'hui appelés photons. Il a montré que chaque photon transporte une quantité précise d'énergie, ce qui permet d'expliquer l'émission d'électrons par certains matériaux exposés à la lumière. Cette contribution lui a valu le prix Nobel de physique en 1921.", dKid:"Einstein a découvert que la lumière est faite de petits paquets d'énergie appelés photons. Cette idée lui a valu un prix Nobel."},
    {t:"Le mouvement brownien", d:"En 1905, Einstein a fourni une explication théorique du mouvement aléatoire de petites particules en suspension dans un fluide. Il a montré que ce phénomène résulte des chocs incessants avec les molécules du fluide. Son travail a constitué une preuve importante de l'existence des atomes et des molécules, et a joué un rôle majeur dans le développement de la théorie atomique de la matière.", dKid:"Einstein a expliqué pourquoi de minuscules particules bougent tout le temps dans l'eau : elles sont bousculées par des atomes invisibles."},
  ]},
  { id:"curie", name:"Marie Curie", emoji:"⚗️", color:"#ffffff", tag:"Radioactivité · Deux prix Nobel", bio:{birth:"7 novembre 1867 à Varsovie, Pologne",death:"4 juillet 1934 en Haute-Savoie, France",path:"Venue étudier à Paris, elle devient la première femme professeure à la Sorbonne. Avec Pierre Curie, elle découvre le polonium et le radium, puis fonde l'Institut du radium.",vision:"Elle voulait mettre la science au service de l'humanité, rendre la recherche accessible aux femmes, et l'a prouvé en équipant des unités mobiles de radiographie pendant la guerre."}, bioKid:{birth:"Née le 7 novembre 1867 en Pologne.",death:"Morte le 4 juillet 1934 en France.",path:"Elle est venue étudier à Paris et est devenue une scientifique célèbre, découvrant deux nouveaux éléments chimiques.",vision:"Elle voulait que la science aide tout le monde, filles et garçons."}, tiles:CURIE_TILES, order:[7,1,0,2,-1,3,5,6,4], items:[
    {t:"Le flacon expérimental", d:"Il symbolise ses recherches pionnières sur la radioactivité. Avec Pierre Curie, elle a mené de nombreuses expériences sur des substances radioactives qui ont conduit à la découverte du polonium et du radium en 1898. Ce type d'objet représente les longues heures de travail, la rigueur scientifique et les conditions difficiles dans lesquelles elle a travaillé. Certains objets et documents liés à son laboratoire sont encore radioactifs aujourd'hui.", dKid:"Ce flacon rappelle les longues heures que Marie Curie passait à faire des expériences dans son laboratoire."},
    {t:"La découverte du radium", d:"Marie Curie, avec Pierre Curie, a découvert le radium en 1898 au cours de recherches sur les substances radioactives. Le couple a mis au point des méthodes de séparation à partir de minerais d'uranium, ce qui a permis d'identifier puis d'étudier cet élément. Le radium a joué un rôle majeur dans le développement de la recherche sur la radioactivité et a ensuite trouvé des applications médicales, avant que ses dangers ne soient mieux compris.", dKid:"Marie et Pierre Curie ont découvert le radium en 1898, un élément qui brille et qui est radioactif."},
    {t:"La découverte du polonium", d:"Marie Curie, avec Pierre Curie, a identifié le polonium en 1898 dans le cadre de ses travaux sur les substances radioactives. Elle a choisi ce nom en hommage à son pays natal, la Pologne. Cette découverte a renforcé l'idée que la radioactivité est une propriété de l'atome lui-même, et non simplement le résultat d'une réaction chimique.", dKid:"Marie Curie a découvert le polonium et lui a donné le nom de son pays natal, la Pologne."},
    {t:"La radioactivité", d:"Marie Curie a joué un rôle fondamental dans l'étude de la radioactivité à la fin des années 1890. Le phénomène lui-même avait d'abord été observé par Henri Becquerel en 1896, mais Marie Curie l'a étudié de manière systématique et a introduit le terme radioactivité. Ses travaux ont profondément transformé la compréhension de la matière en montrant que l'atome n'était pas indivisible comme on le croyait.", dKid:"Marie Curie a étudié la radioactivité, une énergie invisible que dégagent certains éléments. Elle a même inventé ce mot !"},
    {t:"Le microscope", d:"Le microscope peut symboliser la précision et la rigueur scientifique de Marie Curie dans ses recherches. Toutefois, il ne fait pas partie des objets les plus directement associés à ses découvertes sur la radioactivité. Pour représenter son travail de manière plus fidèle, il est généralement préférable de mettre en avant ses instruments de laboratoire, ses échantillons, ses carnets ou le matériel utilisé pour l'étude des substances radioactives.", dKid:"Le microscope rappelle la précision de Marie Curie, même s'il n'est pas l'objet le plus lié à ses découvertes."},
    {t:"Le bec Bunsen", d:"Le bec Bunsen est un symbole crédible du travail de laboratoire de Marie Curie, car ce type d'outil était couramment utilisé en chimie pour chauffer des substances et réaliser des séparations. En revanche, il vaut mieux le présenter comme un symbole du travail expérimental en laboratoire plutôt que comme un objet personnel emblématique.", dKid:"Cet outil servait à chauffer des produits dans son laboratoire, comme le faisaient tous les chimistes de l'époque."},
    {t:"Les prix Nobel", d:"Marie Curie a reçu deux prix Nobel. En 1903, elle a partagé le prix Nobel de physique avec Pierre Curie et Henri Becquerel pour leurs travaux sur les phénomènes de rayonnement. En 1911, elle a reçu le prix Nobel de chimie pour la découverte du polonium et du radium, ainsi que pour l'isolement du radium et l'étude de ses composés. Elle est la seule femme à avoir reçu deux prix Nobel, et la seule personne à avoir remporté des Nobel dans deux sciences différentes.", dKid:"Marie Curie a reçu deux prix Nobel, un en physique et un en chimie. Elle est la seule personne au monde à avoir réussi ça dans deux sciences différentes !"},
    {t:"Les voitures radiologiques", d:"Durant la Première Guerre mondiale, Marie Curie fit équiper des voitures radiologiques mobiles afin d'apporter la radiographie au plus près des zones de combat. Surnommés plus tard les « petites Curies », ces véhicules permirent de mieux soigner les blessés en aidant les chirurgiens à repérer rapidement les projectiles et les lésions internes. Ils représentent l'engagement de Marie Curie au service de la science, mais aussi de la médecine de guerre.", dKid:"Pendant la guerre, Marie Curie a inventé des voitures avec des appareils de radiographie pour aider à soigner les blessés."},
  ]},
  { id:"tesla", name:"Nikola Tesla", emoji:"⚡", color:"#ff9f43", tag:"Électricité · Courant alternatif", bio:{birth:"10 juillet 1856 à Smiljan, Empire austro-hongrois",death:"7 janvier 1943 à New York, États-Unis",path:"Ingénieur émigré aux États-Unis, il travaille brièvement pour Edison avant de développer seul le système à courant alternatif et de déposer des centaines de brevets.",vision:"Visionnaire, il rêvait d'une énergie sans fil accessible à tous et pensait que la technologie pouvait libérer l'humanité."}, bioKid:{birth:"Né le 10 juillet 1856 en Europe.",death:"Mort le 7 janvier 1943 aux États-Unis.",path:"Il a inventé plein de machines électriques qui nous servent encore aujourd'hui.",vision:"Il rêvait d'apporter l'électricité gratuite à tout le monde, partout dans le monde."}, tiles:TESLA_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Les nombres 3, 6 et 9", d:"Nikola Tesla accordait une importance particulière aux nombres 3, 6 et 9. Il leur attribuait une signification presque mystique, estimant qu'ils révélaient certains schémas fondamentaux de l'univers. Cette idée relève davantage de sa pensée personnelle et philosophique que d'une théorie scientifique démontrée. Elle continue néanmoins à intriguer et à alimenter de nombreuses discussions autour de sa personnalité.", dKid:"Tesla adorait les nombres 3, 6 et 9. Il pensait qu'ils cachaient des secrets sur l'univers."},
    {t:"Le courant alternatif", d:"Le courant alternatif est un courant électrique dont le sens de circulation change régulièrement. Contrairement au courant continu, il oscille d'un côté puis de l'autre, ce qui permet de transporter l'électricité efficacement sur de longues distances. Ce principe est au cœur des réseaux électriques modernes et des grandes avancées de Nikola Tesla.", dKid:"C'est un courant électrique qui change de sens très souvent. Il permet d'envoyer l'électricité très loin, jusque chez toi !"},
    {t:"La tour de Wardenclyffe", d:"Nikola Tesla s'intéressait vivement à la transmission sans fil de l'énergie et de l'information. La tour de Wardenclyffe fut conçue dans le but d'expérimenter la transmission sans fil sur de longues distances. Même si le projet n'a jamais été achevé ni exploité comme Tesla l'espérait, il illustre l'audace de sa vision et son désir de transformer les communications et l'accès à l'énergie.", dKid:"Tesla voulait construire une tour géante pour envoyer de l'énergie sans fil, partout dans le monde. Le projet n'a jamais été terminé."},
    {t:"Les pigeons de Tesla", d:"À la fin de sa vie, à New York, Nikola Tesla consacrait une grande partie de son temps et de son argent aux pigeons. Il les nourrissait chaque jour dans les parcs, en accueillait dans sa chambre d'hôtel et soignait ceux qui étaient blessés. Il racontait avoir été très attaché à une colombe blanche, et affirmait qu'à sa mort il avait senti que son œuvre était terminée. Ce pigeon rappelle le côté solitaire, sensible et attachant de ce génie de l'électricité.", dKid:"Tesla adorait les pigeons ! À New York, il les nourrissait tous les jours et soignait ceux qui étaient blessés, parfois dans sa chambre d'hôtel."},
    {t:"La bobine de Tesla", d:"La bobine de Tesla est un circuit transformateur résonant inventé en 1891. Cet appareil produit une électricité à très haute tension, à haute fréquence et à faible intensité. Tesla l'utilisait pour ses recherches sur la résonance électrique, les décharges à haute fréquence et la transmission sans fil. Aujourd'hui, elle est surtout utilisée dans des démonstrations scientifiques, des expériences et certains dispositifs liés à l'électronique et à la radio.", dKid:"Cette machine fabrique de grands éclairs électriques ! Elle sert encore aujourd'hui pour des expériences amusantes."},
    {t:"Le moteur électrique", d:"Tesla a développé à la fin des années 1880 un moteur à courant alternatif utilisant le principe du champ magnétique tournant. Ce moteur transformait l'énergie électrique en mouvement mécanique de manière plus efficace et plus fiable que de nombreux modèles antérieurs. Son invention a eu une importance considérable dans le développement des machines industrielles, des appareils électroménagers et de nombreux équipements modernes.", dKid:"Tesla a inventé un moteur qui fonctionne avec du courant alternatif, une invention utilisée dans plein de machines aujourd'hui."},
    {t:"Les signaux radio", d:"Nikola Tesla fut l'un des pionniers des transmissions sans fil. Il mena des expériences montrant qu'il était possible de transmettre des signaux à distance sans fil, contribuant ainsi au développement des technologies radio. Même si l'invention de la radio a ensuite fait l'objet de débats historiques et de reconnaissances partagées, les travaux de Tesla ont joué un rôle important dans l'émergence des communications radio modernes.", dKid:"Tesla a fait des expériences pour envoyer des messages sans fil, des années avant l'invention de la radio."},
    {t:"Le champ magnétique tournant", d:"Mis en évidence par Tesla en 1882, il a joué un rôle fondamental dans le développement du courant alternatif. Un champ magnétique tournant est produit lorsque des courants alternatifs circulent dans plusieurs bobines disposées de façon appropriée, créant un champ qui tourne dans l'espace. Ce principe est à la base du fonctionnement des moteurs électriques modernes et de nombreux systèmes d'alimentation en énergie.", dKid:"Tesla a découvert comment faire tourner un champ magnétique, une idée essentielle pour ses moteurs électriques."},
  ]},
  { id:"newton", name:"Isaac Newton", emoji:"🍎", color:"#4ea8ff", tag:"Gravitation · Mécanique classique", bio:{birth:"4 janvier 1643 à Woolsthorpe, Angleterre",death:"31 mars 1727 à Londres, Angleterre",path:"Professeur à Cambridge, il publie en 1687 les Principia Mathematica, devient plus tard directeur de la Monnaie royale et président de la Royal Society.",vision:"Il pensait que l'univers obéit à des lois mathématiques universelles, rationnelles et accessibles à la raison humaine."}, bioKid:{birth:"Né le 4 janvier 1643 en Angleterre.",death:"Mort le 31 mars 1727 à Londres.",path:"Il a écrit un livre très important qui explique comment bougent les objets dans l'univers.",vision:"Il pensait que tout dans l'univers suit des règles qu'on peut comprendre avec les mathématiques."}, tiles:NEWTON_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Le newton, unité de force", d:"Le newton, symbole N, est l'unité de force du Système international. Il porte le nom d'Isaac Newton en hommage à ses travaux sur les lois du mouvement. Un newton correspond à la force nécessaire pour accélérer une masse de 1 kilogramme de 1 mètre par seconde carrée. Cette unité est utilisée en physique, en ingénierie et dans de nombreux calculs liés aux forces.", dKid:"L'unité qui mesure la force, le newton, porte son nom pour lui rendre hommage."},
    {t:"La pomme, symbole des découvertes", d:"La pomme est devenue le symbole le plus célèbre associé à Isaac Newton. Selon la tradition, l'observation d'une pomme tombant d'un arbre aurait nourri sa réflexion sur la gravitation. Même si l'anecdote relève en partie de la légende, elle représente bien l'esprit scientifique de Newton : observer un phénomène simple pour en tirer une loi universelle. Depuis, la pomme symbolise la curiosité, l'observation et la découverte scientifique.", dKid:"La légende dit qu'une pomme est tombée sur la tête de Newton, lui donnant l'idée de la gravité !"},
    {t:"Les expériences avec le prisme", d:"Dans les années 1660, Newton a mené des expériences avec des prismes pour étudier la lumière. En faisant passer la lumière du Soleil à travers un prisme, il a montré qu'elle se décompose en plusieurs couleurs, formant le spectre visible. Il en a conclu que la lumière blanche est composée de toutes ces couleurs. Ses travaux ont joué un rôle majeur dans le développement de l'optique.", dKid:"Newton a fait passer un rayon de lumière dans un prisme et a découvert qu'elle contient toutes les couleurs de l'arc-en-ciel."},
    {t:"Le calcul infinitésimal", d:"Newton a développé, à la fin du XVIIe siècle, une méthode mathématique aujourd'hui appelée calcul infinitésimal, qui comprend le calcul différentiel et le calcul intégral. Cet outil permet d'étudier les variations, les vitesses, les courbes, les aires et les mouvements. Newton s'en est servi pour approfondir ses travaux sur la mécanique, la gravitation et le mouvement des planètes. Le calcul est ensuite devenu un outil fondamental en mathématiques, en physique et en ingénierie.", dKid:"Newton a inventé une nouvelle façon de faire des calculs mathématiques pour étudier le mouvement et le changement."},
    {t:"La formule de la force", d:"Newton a formulé une loi fondamentale de la mécanique, souvent résumée par la relation F = m × a, où F représente la force, m la masse et a l'accélération. Cette relation exprime qu'une force appliquée à un objet provoque une accélération proportionnelle à sa masse. Elle correspond à la deuxième loi du mouvement de Newton et constitue l'un des fondements de la physique classique.", dKid:"Newton a trouvé une formule qui explique comment une force fait bouger les objets."},
    {t:"La gravitation universelle", d:"Au XVIIe siècle, Newton a formulé la loi de la gravitation universelle. Il a montré que tous les corps s'attirent mutuellement par une force appelée gravitation. Cette force explique à la fois la chute des objets sur Terre et le mouvement des planètes autour du Soleil. Ses travaux ont posé une base essentielle pour la physique classique et l'astronomie moderne.", dKid:"Newton a expliqué pourquoi les objets tombent par terre et pourquoi la Lune tourne autour de la Terre : c'est la gravité !"},
    {t:"Le pendule de Newton", d:"Le pendule de Newton est un objet devenu célèbre pour illustrer le transfert de quantité de mouvement et d'énergie lors des collisions. Bien qu'il porte son nom en hommage à ses travaux sur la mécanique, il n'a pas été inventé par Isaac Newton lui-même. Il permet de visualiser simplement certains principes liés aux lois du mouvement et à la conservation de l'énergie.", dKid:"Ce jouet avec des boules qui s'entrechoquent montre comment l'énergie se transmet d'un objet à l'autre."},
    {t:"Le télescope de Newton", d:"En 1668, Newton a conçu un télescope à réflexion utilisant un miroir plutôt que des lentilles pour recueillir et focaliser la lumière. Ce système permettait de réduire les aberrations chromatiques observées dans certains télescopes à lentilles. Le télescope de Newton a marqué une avancée importante dans l'histoire de l'astronomie et a inspiré de nombreux instruments d'observation modernes.", dKid:"Newton a inventé un télescope avec des miroirs, plus performant que les anciens télescopes à lentilles."},
  ]},
  { id:"darwin", name:"Charles Darwin", emoji:"🐢", color:"#3ddc84", tag:"Évolution · Sélection naturelle", bio:{birth:"12 février 1809 à Shrewsbury, Angleterre",death:"19 avril 1882 à Downe, Angleterre",path:"Naturaliste, il embarque cinq ans à bord du HMS Beagle, puis passe plus de vingt ans à affiner sa théorie avant de publier L'Origine des espèces en 1859.",vision:"Il pensait que toutes les espèces partagent des ancêtres communs et évoluent par sélection naturelle, à partir d'une observation patiente et minutieuse du vivant."}, bioKid:{birth:"Né le 12 février 1809 en Angleterre.",death:"Mort le 19 avril 1882 en Angleterre.",path:"Il a voyagé autour du monde en bateau pour observer les animaux, puis a écrit un livre célèbre sur l'évolution.",vision:"Il pensait que tous les êtres vivants sont cousins et changent lentement au fil du temps."}, tiles:DARWIN_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"L'arbre de la vie", d:"L'arbre de la vie est une image utilisée par Charles Darwin pour représenter les relations entre les êtres vivants. Il montre que les espèces partagent des ancêtres communs et se diversifient au fil du temps en de multiples lignées. Cette représentation illustre l'idée de « descendance avec modification », au cœur de la pensée de Darwin sur l'évolution.", dKid:"Darwin a dessiné un arbre pour montrer comment toutes les espèces sont reliées entre elles, comme une grande famille."},
    {t:"Le poisson de Darwin", d:"Le « poisson de Darwin » est un symbole moderne associé à la théorie de l'évolution. Il reprend le célèbre poisson stylisé (l'ichthys) en lui ajoutant de petites pattes, comme si un poisson sortait de l'eau pour marcher sur la terre ferme. Apparu aux États-Unis dans les années 1980, il rappelle que les premiers vertébrés terrestres descendent d'animaux aquatiques. Ce n'est pas un dessin de Darwin lui-même, mais un emblème souvent utilisé pour évoquer l'évolution, la science et la pensée critique.", dKid:"Un poisson avec des pattes ! Il rappelle que, il y a très longtemps, des animaux sont sortis de l'eau pour vivre sur la terre."},
    {t:"L'étude des fossiles", d:"Darwin a étudié les fossiles pour mieux comprendre l'histoire de la vie sur Terre. Les fossiles, restes ou traces d'êtres vivants anciens conservés dans les roches, lui ont montré que de nombreuses espèces avaient existé avant les formes actuelles. Leur étude a contribué à renforcer l'idée que les êtres vivants changent au cours du temps, et que certaines espèces disparaissent tandis que d'autres se transforment progressivement.", dKid:"Darwin a étudié des fossiles pour comprendre comment les animaux ont changé au fil de millions d'années."},
    {t:"La marche de l'évolution", d:"Cette silhouette qui se redresse peu à peu, du primate à l'humain, est l'une des images les plus célèbres associées à Darwin. Dans La Filiation de l'homme (1871), il défend l'idée que l'être humain partage des ancêtres communs avec les grands singes et qu'il est lui aussi le produit de la sélection naturelle. Le dessin popularisé en 1965 sous le nom de « marche du progrès » simplifie pourtant beaucoup : l'évolution n'est pas une file d'attente en ligne droite, mais un arbre aux nombreuses branches, et l'humain ne descend pas des singes actuels.", dKid:"Ce dessin montre que les humains et les grands singes ont des ancêtres en commun, d'après les idées de Darwin. En vrai, l'évolution ressemble plus à un arbre qu'à une file indienne !"},
    {t:"De l'origine des espèces", d:"Publié en 1859, c'est l'ouvrage le plus célèbre de Charles Darwin. Il y expose sa théorie de l'évolution par sélection naturelle en s'appuyant sur de nombreuses observations concernant les animaux, les plantes, les fossiles et la géographie du vivant. Cet ouvrage a profondément transformé la biologie et demeure l'un des textes fondateurs de la science moderne.", dKid:"Dans son livre le plus connu, Darwin explique comment les espèces changent lentement grâce à la sélection naturelle."},
    {t:"L'extinction, phénomène naturel", d:"Darwin considérait l'extinction comme une composante naturelle de l'histoire de la vie. Il montrait que certaines espèces disparaissent lorsque les conditions changent ou lorsqu'elles sont moins adaptées que d'autres à leur environnement. L'extinction fait donc partie du processus général de transformation du vivant au cours du temps. Elle accompagne l'apparition de nouvelles formes de vie.", dKid:"Darwin a compris que certaines espèces disparaissent naturellement, tandis que d'autres apparaissent et leur succèdent."},
    {t:"Le HMS Beagle", d:"Le HMS Beagle est le navire à bord duquel Charles Darwin a voyagé de 1831 à 1836. Au cours de cette expédition, il a observé de nombreux paysages, fossiles, plantes et animaux, notamment en Amérique du Sud et dans les îles Galápagos. Ces observations ont profondément nourri sa réflexion et ont joué un rôle majeur dans l'élaboration de ses idées sur l'évolution.", dKid:"Darwin a voyagé cinq ans sur ce bateau autour du monde, observant plein d'animaux et de plantes différentes."},
    {t:"L'observation de la nature", d:"Darwin a consacré une grande partie de son travail à observer attentivement les animaux, les plantes et leurs variations. En comparant les espèces, leurs formes et leurs adaptations, il a peu à peu compris que le vivant change au fil du temps. Cette observation minutieuse de la nature a nourri sa réflexion et l'a conduit à élaborer la théorie de l'évolution par sélection naturelle.", dKid:"Darwin passait des heures à observer patiemment les animaux et les plantes pour comprendre comment ils vivent."},
  ]},
  { id:"galilee", name:"Galileo Galilei", emoji:"🔭", color:"#ff5e5e", tag:"Astronomie · Méthode expérimentale", bio:{birth:"15 février 1564 à Pise, Italie",death:"8 janvier 1642 à Arcetri, près de Florence, Italie",path:"Professeur de mathématiques à Pise puis Padoue, il perfectionne la lunette et fait des découvertes qui soutiennent l'héliocentrisme, ce qui lui vaut un procès de l'Inquisition en 1633.",vision:"Pionnier de la méthode scientifique, il pensait que la nature est écrite en langage mathématique et défendait la vérité par l'observation, malgré les dogmes de son époque."}, bioKid:{birth:"Né le 15 février 1564 en Italie.",death:"Mort le 8 janvier 1642 en Italie.",path:"Il a amélioré la lunette pour observer le ciel et a fait de grandes découvertes sur les étoiles et les planètes.",vision:"Il pensait qu'il fallait observer et faire des expériences pour comprendre le monde, même si ça dérangeait certaines personnes."}, tiles:GALILEE_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Les quatre lunes de Jupiter", d:"En 1610, Galilée découvrit les quatre plus grands satellites de Jupiter, aujourd'hui appelés lunes galiléennes : Io, Europe, Ganymède et Callisto. Cette observation fut capitale, car elle prouva que certains astres pouvaient tourner autour d'une autre planète que la Terre.", dKid:"Galilée a découvert quatre grandes lunes qui tournent autour de Jupiter, on les appelle aujourd'hui les lunes galiléennes !"},
    {t:"Le compas de Galilée", d:"Galilée conçut et améliora un compas géométrique et militaire, un instrument de calcul servant notamment à mesurer, tracer et effectuer diverses opérations utiles en mathématiques, en artillerie et en navigation. Il s'agissait d'un instrument mathématique polyvalent, et non d'une simple amélioration du compas de direction classique.", dKid:"Galilée a inventé un compas qui aide à faire des calculs mathématiques et militaires."},
    {t:"L'observation des anneaux de Saturne", d:"Galilée fut le premier à observer Saturne avec une lunette en 1610, mais son instrument ne lui permit pas de distinguer clairement ses anneaux. Il crut d'abord voir deux « compagnons » de part et d'autre de la planète. Plus tard, les astronomes comprirent qu'il s'agissait en réalité des anneaux de Saturne.", dKid:"Galilée a vu les premiers signes des anneaux de Saturne, sans comprendre exactement ce qu'il regardait."},
    {t:"La lunette de Galilée", d:"En 1609, Galilée améliora fortement la lunette astronomique, sans en être l'inventeur initial. Ses instruments, pouvant grossir jusqu'à environ 20 fois, lui permirent d'observer plus précisément la Lune, Jupiter et d'autres astres. Cette amélioration technique joua un rôle décisif dans ses grandes découvertes astronomiques.", dKid:"Galilée a amélioré la lunette pour observer le ciel de près, découvrant plein de choses jamais vues avant lui."},
    {t:"Le thermoscope", d:"Galilée est généralement associé à un thermoscope, un instrument du début du XVIIe siècle considéré comme un ancêtre du thermomètre. Cet appareil permettait de montrer des variations de température, mais sans fournir de mesure chiffrée précise comme un thermomètre moderne.", dKid:"Galilée a inventé un des premiers appareils pour mesurer les changements de température."},
    {t:"Le microscope de Galilée", d:"Galilée est aussi associé à un microscope primitif du début du XVIIe siècle. Cet instrument restait très simple comparé aux microscopes modernes, mais il a participé aux débuts de l'observation agrandie des petits objets. Il a donc conçu ou utilisé un microscope précoce, plutôt qu'un microscope moderne au sens actuel.", dKid:"Galilée a aussi bricolé un microscope pour observer des choses minuscules, invisibles à l'œil nu."},
    {t:"La chute des corps et l'accélération", d:"Galilée a profondément renouvelé l'étude du mouvement en montrant que les corps en chute libre subissent une accélération constante, si l'on néglige la résistance de l'air. Ses expériences et raisonnements, notamment avec des plans inclinés, ont contredit l'idée ancienne selon laquelle les objets les plus lourds tomberaient naturellement plus vite que les plus légers.", dKid:"Galilée a montré que tous les objets tombent à la même vitesse, qu'ils soient lourds ou légers !"},
    {t:"Les observations de la Lune", d:"Grâce à la lunette qu'il avait perfectionnée, Galilée observa la Lune avec une précision inédite au début du XVIIe siècle. Il montra que sa surface n'était pas lisse ni parfaite, mais marquée par des reliefs, des ombres et des cratères. Cette découverte remit en cause l'idée ancienne d'un ciel parfait et immuable, et marqua une étape majeure dans l'histoire de l'astronomie.", dKid:"Grâce à sa lunette, Galilée a vu que la Lune a des montagnes et des cratères, et n'est pas parfaitement lisse."},
  ]},
];

const CIVI = [
  { id:"rapanui", name:"Rapa Nui (Île de Pâques)", emoji:"🗿", color:"#ffffff", tag:"Statues moaï · Culture polynésienne",
    bio:{birth:"Vers le VIIIe-XIIe siècle, par des navigateurs polynésiens venus s'installer sur l'île la plus isolée du Pacifique.",
      death:"À partir du XVIIe siècle, la déforestation et l'épuisement des ressources provoquent un effondrement écologique et social, aggravé par les premiers contacts européens dès 1722.",
      path:"Cette société polynésienne isolée a sculpté près de 900 statues moaï géantes, taillées dans la roche volcanique et dressées face à l'intérieur des terres pour veiller sur les vivants.",
      vision:"Les Rapa Nui pensaient que le mana, une force spirituelle, habitait les moaï et protégeait leur communauté à travers les ancêtres qu'ils représentaient."}, bioKid:{birth:"Des gens venus d'autres îles du Pacifique sont arrivés il y a environ 1000 ans.",death:"Les habitants ont coupé trop d'arbres, ce qui a rendu la vie très difficile sur l'île.",path:"Ils ont sculpté presque 900 immenses statues en pierre appelées moaï, tournées vers l'intérieur de l'île.",vision:"Ils croyaient que les moaï avaient un pouvoir spécial appelé le mana, qui protégeait les habitants."},
    tiles:RAPANUI_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Reimiro", d:"Cet ornement en forme de croissant se portait autour du cou des hommes rapa nui de haut rang. Souvent taillé dans le bois, il symbolisait l'autorité ; sa forme courbe évoque une pirogue, tandis que les têtes à chaque extrémité relient au monde des ancêtres.", dKid:"Ce bijou en forme de croissant de lune se portait au cou. Il montrait qu'on était un chef important."},
    {t:"Manu Piri", d:"Ce symbole montre l'union de deux oiseaux, souvent lié à l'amour et à l'union de deux personnes. Il servait à marquer une amitié, et parfois, plus profondément, le lien entre deux âmes.", dKid:"Ce symbole montre deux oiseaux ensemble. Il représente l'amitié ou l'amour entre deux personnes."},
    {t:"Komari", d:"Symbole ancien de fertilité et de création, le Komari personnifie le vivant et relie aux ancêtres qui l'ont précédé. Passé et présent s'y trouvent liés, renforçant le lien ancestral du peuple rapa nui.", dKid:"Un très vieux symbole qui représente la vie et la famille, relié aux ancêtres."},
    {t:"Honu", d:"Inspirée de la tortue de mer et de sa grande présence spirituelle, elle symbolise la longévité et la guidance des ancêtres. Selon les mythes, elle offrirait un passage sûr à quiconque la voit, signe des gardiens ancestraux veillant sur leur peuple.", dKid:"La tortue de mer est un animal sacré. On pense qu'elle porte chance et protège les gens."},
    {t:"Arme cérémonielle (Ua et Paoa)", d:"Bien plus qu'un simple outil de combat, cette arme sacrée servait aussi de symbole de pouvoir et de rituel. Sa présence entre les mains des guerriers exprimait autorité et protection sur les terres du peuple.", dKid:"Cette arme en bois servait pour les fêtes et montrait que son propriétaire était puissant."},
    {t:"Mangai", d:"Artefact et symbole répandu à travers Rapa Nui, considéré comme l'objet le plus précieux de leur culture. Signe d'abondance et de prospérité, le Mangai aidait, croyait-on, à maîtriser la mer et à préserver le lien spirituel avec les divinités océaniques.", dKid:"Un hameçon très précieux. Les habitants pensaient qu'il aidait à bien pêcher et à protéger la mer."},
    {t:"Manutara", d:"Oiseau sacré des Rapa Nui, son nom signifie « oiseau de chance ». Son arrivée annonçait le renouveau de la vie et le passage des saisons : la nourriture revenait en abondance et le peuple pouvait perdurer.", dKid:"Un oiseau porte-bonheur ! Quand il arrivait sur l'île, ça voulait dire que la nourriture allait être abondante."},
    {t:"Make Make", d:"Cette figure est communément associée au dieu créateur Make Make. Selon la légende, il aurait créé la Terre puis, en fécondant l'argile rouge sous lui, donné naissance à l'homme puis à la femme, liant ainsi ce dieu à la création, à la fertilité et à l'autorité spirituelle.", dKid:"C'est le dieu créateur des Rapa Nui. On raconte qu'il a créé la Terre, puis les premiers hommes et femmes."}
  ]},
  { id:"maya", name:"Civilisation Maya", emoji:"🐆", color:"#ffd23f", tag:"Mésoamérique · Calendrier et cités-états",
    bio:{birth:"Vers 2000 av. J.-C., dans les forêts du Yucatán, du Guatemala et du Belize actuels.",
      death:"Le déclin des grandes cités du sud commence vers 800-900 apr. J.-C., pour des raisons encore débattues (sécheresses, guerres, épuisement des sols) ; le nord maya perdure jusqu'à la conquête espagnole du XVIe siècle.",
      path:"Les Mayas ont bâti des cités-États rivales ornées de pyramides et de stèles, développé une écriture hiéroglyphique complexe et un système de numération utilisant le zéro.",
      vision:"Ils voyaient le temps comme cyclique et sacré, rythmé par plusieurs calendriers entrelacés qui réglaient la vie religieuse, agricole et politique."}, bioKid:{birth:"Cette civilisation est née il y a environ 4000 ans, dans les forêts d'Amérique centrale.",death:"Beaucoup de grandes villes mayas ont été abandonnées vers l'an 900, peut-être à cause de sécheresses ou de guerres.",path:"Les Mayas ont construit d'immenses pyramides et inventé une écriture avec des dessins appelés glyphes.",vision:"Ils pensaient que le temps tournait en boucle, comme un cercle, et l'observaient grâce à plusieurs calendriers."},
    tiles:MAYA_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Le maïs", d:"Le maïs était au cœur de l'alimentation des Mayas et de toute la Mésoamérique. À l'époque préhispanique, son importance fut telle qu'on le considère comme l'un des facteurs du passage de sociétés nomades de chasseurs-cueilleurs à des sociétés agricoles sédentaires. Les mythes en témoignent : l'humanité maya aurait été façonnée à partir de pâte de maïs. Dans la cosmogonie maya, les cycles de vie, de mort et de renaissance du dieu du maïs servaient de modèle à la vie d'un ajaw (seigneur).", dKid:"Le maïs était la nourriture la plus importante des Mayas. Grâce à lui, ils ont pu arrêter de se déplacer pour chasser et construire des villages. Leurs légendes racontent même que les premiers humains ont été fabriqués avec de la pâte de maïs !"},
    {t:"Pyramide de Chichén Itzá", d:"Aussi appelée El Castillo. La plateforme au sommet de la pyramide servait aux cérémonies religieuses en l'honneur de Kukulkán, le dieu serpent maya. Chichén Itzá fut l'une des cités les plus importantes de la culture maya, probablement le centre d'une confédération de cités-États. Elle prospéra entre 750 et 1200 apr. J.-C.", dKid:"On l'appelle aussi El Castillo, « le château ». Tout en haut, les Mayas faisaient des cérémonies pour Kukulkán, leur dieu serpent. Chichén Itzá était l'une des plus grandes villes mayas, il y a environ 1000 ans."},
    {t:"Glyphes (écriture maya)", d:"Un glyphe est un signe graphique du système d'écriture de la civilisation maya, représentant une syllabe, un mot entier ou une idée. L'écriture associe des logogrammes (signes représentant une idée) et des syllabogrammes (signes représentant une syllabe) pour former des blocs d'écriture et des textes complexes. C'est un système mixte, dit logosyllabique, qui utilise à la fois des logogrammes et des signes phonétiques, dont des compléments phonétiques.", dKid:"Les glyphes sont les dessins de l'écriture maya. Un glyphe peut représenter un son, un mot entier ou une idée. En les assemblant, les Mayas écrivaient de vraies histoires gravées dans la pierre."},
    {t:"Tzolk'in", d:"Nom moderne désignant le cycle sacré de 260 jours de la culture maya, qui réglait la vie cérémonielle. Il suit un système vigésimal et combine un cycle de 13 nombres avec 20 noms de jours, formant des combinaisons uniques sur les 260 jours du cycle.", dKid:"C'est le calendrier sacré des Mayas. Il dure 260 jours et mélange 13 nombres avec 20 noms de jours. Il servait à choisir les dates des fêtes et des cérémonies."},
    {t:"Jaguar (Balam)", d:"Roi des félins de Mésoamérique, le jaguar s'inscrivait chez les Mayas dans une symbolique complexe liée au pouvoir des seigneurs (ajaw). Animal nocturne, il était aussi associé aux puissances de la nuit et de l'inframonde. Sa figure était étroitement liée aux rituels chamaniques, au cours desquels les prêtres se transformaient en animaux, manière symbolique d'acquérir des pouvoirs surnaturels.", dKid:"Le jaguar est le roi des félins d'Amérique. Pour les Mayas, il représentait la force des rois. Comme il chasse la nuit, on le reliait aussi au monde de la nuit et aux pouvoirs magiques des prêtres."},
    {t:"Kukulkán (serpent à plumes)", d:"Son nom vient de k'uk'ul (à plumes) et kan (serpent). Le dieu serpent à plumes apparaît sous différents noms dans toute la Mésoamérique : Quetzalcóatl pour les Toltèques et les Aztèques, Kukulkán pour les Mayas du Yucatán, Gucumatz pour les Mayas K'iche' du Guatemala. Les cultures mésoaméricaines le représentaient avant tout comme le dieu créateur, porteur du vent et de la pluie. Son temple se trouvait à Chichén Itzá. Sa forme associe l'oiseau quetzal et un serpent, dont la gueule ouverte représente l'entrée de l'inframonde.", dKid:"Kukulkán est le dieu serpent à plumes : un mélange de serpent et d'oiseau quetzal. Pour les Mayas, il avait créé le monde et apportait le vent et la pluie. Son temple se trouve à Chichén Itzá."},
    {t:"La guerre maya", d:"Longtemps, on n'a pas vu les Mayas comme un peuple guerrier (contrairement aux Aztèques) ; pourtant, les conflits étaient omniprésents dans leur culture. Les guerres entre cités-États mayas avaient des motifs économiques, cérémoniels et de prestige. Des indices montrent l'importance de la capture de nobles destinés au sacrifice humain. Les armes les plus courantes étaient les lances et les couteaux d'obsidienne pour le combat rapproché.", dKid:"Les villes mayas se faisaient souvent la guerre, pour devenir plus riches ou plus puissantes. Les guerriers se battaient avec des lances et des couteaux en obsidienne, une pierre noire très coupante."},
    {t:"Le jeu de balle", d:"Sport rituel aux connotations mystiques et militaires, populaire dans toute la Mésoamérique. Dans la culture maya, il opposait deux équipes représentant l'inframonde et le monde supérieur, en lutte perpétuelle. Un anneau de pierre fut ajouté à la période postclassique (tardive) maya et resta en usage dans la culture aztèque.", dKid:"C'était le grand sport des Mayas, mais aussi une cérémonie. Deux équipes s'affrontaient avec une balle : l'une représentait le monde d'en bas, l'autre le monde d'en haut. Plus tard, il fallait faire passer la balle dans un anneau de pierre."}
  ]},
  { id:"rome", name:"Rome Antique", emoji:"🦅", color:"#4ea8ff", tag:"Empire romain · Droit et légions",
    bio:{birth:"Selon la légende, en 753 av. J.-C. par Romulus ; la République est fondée en 509 av. J.-C., suivie de l'Empire en 27 av. J.-C.",
      death:"L'Empire romain d'Occident s'effondre en 476 apr. J.-C., tandis que sa partie orientale, byzantine, perdure encore près d'un millénaire.",
      path:"De cité italienne à empire méditerranéen, Rome a légué son droit, son ingénierie (routes, aqueducs), son armée organisée en légions et sa langue, le latin, à une grande partie de l'Europe.",
      vision:"Les Romains valorisaient la discipline civique, la loi et l'expansion, résumées dans la formule SPQR : le Sénat et le peuple romain gouvernant ensemble."}, bioKid:{birth:"Rome a été fondée, selon la légende, en 753 avant J.-C. par un homme nommé Romulus.",death:"L'Empire romain s'est effondré en 476 après J.-C., mais sa partie est a duré encore longtemps.",path:"Les Romains ont construit des routes, des aqueducs pour l'eau, et une armée très puissante appelée les légions.",vision:"Ils aimaient les règles, les lois et pensaient que le Sénat et le peuple devaient gouverner ensemble."},
    tiles:ROME_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Couronne de laurier", d:"Tressée de feuilles de laurier, cette couronne était un immense honneur. Offerte aux héros et chefs militaires, elle marquait leur haut rang et leur triomphe au service de l'État romain.", dKid:"Cette couronne de feuilles récompensait les soldats et chefs qui avaient gagné une grande bataille."},
    {t:"Bouclier romain (Scutum)", d:"Porté par les légionnaires, ce bouclier arborait des motifs variés selon les troupes et les époques. Il incarnait la discipline et la puissance des nombreuses armées de Rome au combat.", dKid:"Ce grand bouclier protégeait les soldats romains, appelés légionnaires, pendant les combats."},
    {t:"Foudre de Jupiter", d:"Arme du dieu Jupiter, ce symbole représentait son emprise sur le ciel. Reflet de son pouvoir absolu, la foudre l'aidait à régner sur les dieux comme sur les mortels.", dKid:"La foudre était l'arme du dieu Jupiter, le chef de tous les dieux romains."},
    {t:"Faisceau (Fasces)", d:"Symbole antique de l'autorité, ce faisceau était porté par les gardes protégeant les magistrats. Fait de bouleau ou d'orme, il liait des baguettes autour d'une hache, incarnant la force et le pouvoir romains.", dKid:"Ce paquet de bâtons attachés autour d'une hache montrait le pouvoir des chefs romains."},
    {t:"Casque Galea", d:"Casque standard des légionnaires romains, souvent forgé en bronze ou en fer. Symbole de la force de la légion, il incarnait pour ses porteurs l'esprit combatif qu'ils portaient en eux.", dKid:"Ce casque en métal protégeait la tête des soldats romains pendant la guerre."},
    {t:"Aigle romaine (Aquila)", d:"Utilisée comme principal étendard militaire, l'aigle incarnait la puissance, la force et le courage de Rome. Ce symbole inspira plus tard d'autres dirigeants, comme Napoléon Ier, qui l'adopta pour ses régiments impériaux.", dKid:"L'aigle était le symbole le plus sacré des armées romaines. Le perdre était une grande honte."},
    {t:"SPQR", d:"Symbole du double pouvoir de la civilisation romaine, SPQR signifie « Senatus Populusque Romanus », le Sénat et le peuple de Rome. Présent dans toute la société, il illustrait l'équilibre unique entre le Sénat et les citoyens romains.", dKid:"Ces quatre lettres veulent dire « le Sénat et le peuple romain ». Elles étaient partout à Rome !"},
    {t:"Amphore", d:"Vase emblématique de la Rome antique, l'amphore remplissait deux rôles essentiels. En terre cuite, elle stockait et transportait vin, huile et grain, souvent marquée de sceaux reflétant le quotidien et le commerce romains.", dKid:"Ce grand vase en terre servait à transporter du vin, de l'huile ou du blé."}
  ]},
  { id:"egypt", name:"Égypte Ancienne", emoji:"𓁿", color:"#ff9f43", tag:"Vallée du Nil · Pharaons et pyramides",
    bio:{birth:"Vers 3100 av. J.-C., avec l'unification de la Haute et de la Basse-Égypte sous un même pharaon.",
      death:"L'Égypte perd son indépendance en 30 av. J.-C., à la mort de Cléopâtre VII, dernière reine de la dynastie ptolémaïque, absorbée par Rome.",
      path:"Pendant près de trois mille ans, les Égyptiens ont bâti pyramides et temples le long du Nil, inventé une écriture hiéroglyphique et développé des savoirs avancés en médecine et en astronomie.",
      vision:"Ils croyaient en une vie après la mort où le cœur du défunt était pesé face à la déesse Maât, et momifiaient leurs morts pour préparer ce passage vers l'éternité."}, bioKid:{birth:"L'Égypte ancienne est née il y a environ 5000 ans, le long du fleuve Nil.",death:"La dernière reine d'Égypte, Cléopâtre, est morte en 30 avant J.-C., et l'Égypte est devenue romaine.",path:"Les Égyptiens ont construit d'énormes pyramides et inventé une écriture avec des dessins, les hiéroglyphes.",vision:"Ils croyaient à une vie après la mort, et momifiaient les corps pour les préparer à ce grand voyage."},
    tiles:EGYPT_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Bastet", d:"Cette divinité de l'Égypte ancienne était révérée comme déesse protectrice et de la fertilité. Bastet veillait sur les foyers, parfois censée descendre sur terre sous la forme d'un chat domestique.", dKid:"Bastet est la déesse chat. Elle protégeait les maisons et les familles."},
    {t:"Œil d'Horus", d:"Largement utilisé comme symbole de protection et de guérison, l'œil d'Horus est bien connu des vivants comme des morts. Le mythe raconte qu'il fut endommagé au combat puis restauré par les dieux, devenant une puissante amulette.", dKid:"Ce symbole protège contre le danger. Les Égyptiens pensaient qu'il portait chance et guérissait."},
    {t:"Rê-Horakhty", d:"Divinité la plus ancienne et la plus importante d'Égypte, ce dieu-faucon, fils d'Isis et d'Osiris, porte de nombreux symboles. Il incarne surtout la protection et le pouvoir royal, garantissant le retour de la lumière sur les ténèbres.", dKid:"Ce dieu-faucon représentait le soleil et protégeait les pharaons, les rois d'Égypte."},
    {t:"Fleur de lotus", d:"Éclose le long du Nil, la fleur de lotus reliait la société égyptienne au soleil et aux dieux, porteuse de création, de vie et de renaissance. On la retrouve peinte dans les tombes et les temples, rappel du renouveau de la vie.", dKid:"Cette fleur s'ouvre chaque matin avec le soleil. Elle symbolise une nouvelle vie qui commence."},
    {t:"Ankh", d:"Vu comme la clé de la vie, l'ankh est une croix égyptienne souvent portée par les dieux et offerte aux pharaons. Certains y voient la toute première croix, symbole d'existence éternelle et de vie après la mort.", dKid:"C'est la clé de la vie ! Les Égyptiens pensaient qu'elle donnait la vie éternelle."},
    {t:"Horus", d:"Avant de fusionner avec le dieu solaire Rê pour devenir Rê-Horakhty, Horus était perçu comme l'esprit vivant des pharaons. Il survolait le pays, veillant à défendre l'Égypte contre le chaos et l'injustice.", dKid:"Horus est un dieu-faucon qui protégeait l'Égypte et ses pharaons contre le danger."},
    {t:"Scarabée", d:"Le scarabée était associé au dieu Khépri, censé faire rouler le soleil dans le ciel chaque jour, comme l'insecte roule sa boule de bouse sur le sol. Chaque cycle symbolisait une chance de renaissance et de transformation.", dKid:"Ce petit insecte représentait le renouveau. Les Égyptiens pensaient qu'il aidait le soleil à se lever chaque jour."},
    {t:"Plume de Maât", d:"Objet essentiel de l'au-delà égyptien, la plume de Maât était placée sur une balance face au cœur du défunt, jugeant l'âme digne ou non de la vie éternelle. Ce symbole de vérité et d'équilibre occupait une place centrale dans la culture égyptienne.", dKid:"Après la mort, le cœur d'une personne était pesé avec cette plume pour savoir si elle avait été juste."}
  ]},
  { id:"meso", name:"Mésopotamie", emoji:"𒀭", color:"#3ddc84", tag:"Sumer, Babylone, Assyrie · Écriture cunéiforme",
    bio:{birth:"Vers 3500 av. J.-C. en Mésopotamie, dans l'actuel Irak, berceau des premières cités comme Uruk et Ur.",
      death:"La région perd son indépendance politique après la conquête perse achéménide en 539 av. J.-C., même si son influence culturelle perdure longtemps après.",
      path:"Les Sumériens, Babyloniens puis Assyriens ont inventé l'écriture cunéiforme, l'un des plus anciens systèmes d'écriture connus, ainsi que les premiers codes de lois écrits, comme celui d'Hammurabi.",
      vision:"Ils voyaient le monde gouverné par un vaste panthéon de dieux associés aux astres, et consignaient lois, mythes et observations astronomiques sur des tablettes d'argile."}, bioKid:{birth:"Cette civilisation est née il y a environ 5500 ans, dans l'actuel pays d'Irak.",death:"Elle a perdu son indépendance il y a environ 2500 ans, conquise par les Perses.",path:"Les habitants ont inventé une des toutes premières écritures du monde, et les premières lois écrites.",vision:"Ils pensaient que de nombreux dieux gouvernaient le monde, chacun lié à une étoile ou une planète."},
    tiles:MESO_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Dingir", d:"D'origine sumérienne plus que strictement mésopotamienne, ce signe cunéiforme stylisé désignait les dieux et déesses du ciel. Il évoque l'autorité céleste et la présence divine parmi les hommes.", dKid:"Ce signe très ancien servait à écrire le mot « dieu » ou tout ce qui vient du ciel."},
    {t:"Mušḫuššu", d:"Ce dragon-serpent hybride ornait notamment la porte d'Ishtar, à l'entrée de Babylone. Associé au pouvoir divin et à la protection, il incarne la victoire sur le chaos qui permet de régner sur le monde.", dKid:"Ce dragon imaginaire, mélange de plusieurs animaux, protégeait la ville de Babylone."},
    {t:"Cône de fondation", d:"Sa forme s'inspire des cônes de fondation que l'on enfouissait dans les bâtiments sacrés de Mésopotamie. Ils honoraient les dieux et affirmaient l'autorité des rois et des cités qui les faisaient ériger.", dKid:"Ces petits cônes en argile étaient enterrés sous les bâtiments pour porter chance."},
    {t:"Croissant de Sin", d:"Symbole clé du dieu-lune Sin, ce croissant est lié au passage du temps et à la guidance divine. Il reflète le rôle de la lune dans les calendriers et les rituels, ainsi que son lien profond avec la sagesse.", dKid:"Ce croissant représente le dieu de la lune. Il aidait à compter les jours et les mois."},
    {t:"Étoile de Shamash", d:"Proche du symbole solaire et astral associé à Shamash, dieu de la justice. Les pointes rayonnantes évoquent la lumière, la vérité et les points cardinaux, tandis que les vagues alentour rappellent le pouvoir du soleil de faire vivre toute chose sur terre.", dKid:"Cette étoile représente le dieu du soleil, qui voit tout et rend la justice."},
    {t:"Étoile à huit pointes d'Ishtar", d:"Cette étoile représente Inanna/Ishtar, déesse de l'amour, de la fertilité et de la guerre. Symbole influent en Mésopotamie, elle reflète l'emprise de la déesse sur la création comme sur la destruction.", dKid:"Cette étoile représente une déesse très puissante, à la fois déesse de l'amour et de la guerre."},
    {t:"Lamassu", d:"Souvent perçu comme une divinité protectrice, le lamassu gardait palais et cités contre le mal. Son corps de lion évoque la force, ses ailes d'aigle la rapidité, et sa tête humaine la sagesse capable d'arrêter le chaos.", dKid:"Cette immense statue, moitié taureau, moitié humain avec des ailes, protégeait les palais contre le danger."},
    {t:"Symbole de la Terre", d:"Ce signe fondamental désignait la terre elle-même. Il évoque la stabilité et le monde physique, ancrant la civilisation au sol sur lequel elle reposait.", dKid:"Ce symbole représentait simplement la terre elle-même, le sol sur lequel vivaient les gens."}
  ]},
  { id:"china", name:"Chine Impériale", emoji:"🐉", color:"#ff5e5e", tag:"Dynasties chinoises · Sagesse et invention",
    bio:{birth:"Vers 2070 av. J.-C. selon la tradition, avec la dynastie Xia, dont les origines exactes restent débattues par les historiens.",
      death:"Contrairement aux autres civilisations de cette galerie, la civilisation chinoise ne s'est jamais éteinte : elle s'est transformée à travers les dynasties jusqu'à aujourd'hui.",
      path:"Berceau de la soie, du papier, de la boussole et de l'imprimerie, la Chine impériale a aussi vu naître des philosophies durables comme le confucianisme et le taoïsme.",
      vision:"La pensée chinoise traditionnelle recherchait l'harmonie entre l'homme, la société et l'univers, incarnée par l'équilibre du Yin et du Yang."}, bioKid:{birth:"Selon la légende, la première dynastie chinoise est apparue il y a plus de 4000 ans.",death:"Contrairement aux autres civilisations, la Chine n'a jamais disparu : elle existe encore aujourd'hui !",path:"Les Chinois ont inventé la soie, le papier, la boussole et l'imprimerie.",vision:"Ils pensaient qu'il fallait garder l'équilibre entre les gens, la nature et l'univers."},
    tiles:CHINA_TILES, order:[0,1,2,3,-1,4,5,6,7], items:[
    {t:"Motif Leiwen (nuage et tonnerre)", d:"Connu comme le motif du nuage et du tonnerre, ce dessin évoque les orages qui traversent le ciel et la terre. Son mouvement sans fin symbolise le maintien de l'équilibre céleste.", dKid:"Ce dessin représente le tonnerre et les nuages qui bougent sans arrêt dans le ciel."},
    {t:"Grue", d:"Souvent symbole de haut rang, la grue ornait les insignes des puissants lettrés sous les dynasties Ming et Qing. Associée à une longue vie dans la culture chinoise, elle est aussi vue comme le véhicule permettant aux immortels de voyager entre ciel et terre.", dKid:"Cet oiseau élégant représente une longue vie. On pensait qu'il pouvait voyager jusqu'au ciel."},
    {t:"Xiangyun (nuage auspicieux)", d:"Ce nuage évoque la bonne fortune et l'heureux présage. Motif décoratif ancien dans l'architecture, les vêtements et les objets chinois, sa forme en volutes est censée porter bénédiction à qui l'utilise.", dKid:"Ce nuage tout en spirales porte chance et bonheur."},
    {t:"福 (Fú)", d:"Symbole de la culture chinoise souvent affiché lors du Nouvel An chinois, il apporte fortune et bonheur à qui le porte.", dKid:"Ce mot chinois veut dire « bonheur ». On l'affiche souvent pour le Nouvel An chinois."},
    {t:"Fenghuang", d:"Cet oiseau, vu comme le phénix chinois, parcourt le monde en apportant l'harmonie entre le ciel et la terre. En repoussant le chaos, il aspire à instaurer équilibre et paix.", dKid:"C'est le phénix chinois ! Il apporte l'harmonie et la paix partout où il vole."},
    {t:"Yin et Yang (Taijitu)", d:"Symbole important de dualité pour les Chinois, il montre comment des forces opposées peuvent se compléter et s'équilibrer. La courbe illustre un mouvement perpétuel, tandis que les points rappellent qu'une part de chaque force habite toujours l'autre.", dKid:"Ce symbole montre deux forces opposées qui s'équilibrent, comme le jour et la nuit."},
    {t:"Dragon chinois", d:"Symbole le plus puissant de la culture chinoise, le dragon en est l'emblème par excellence. Représentant force, sagesse et pouvoir impérial, il se dresse fièrement parmi son peuple.", dKid:"Le dragon est le symbole le plus puissant de Chine. Il représente la force et la sagesse."},
    {t:"Bagua", d:"Ce symbole représente l'équilibre et les huit forces fondamentales. Chacune joue un rôle dans la nature et la transformation, façonnant les schémas de la réalité et du destin.", dKid:"Ce symbole à huit côtés représente les forces de la nature et de l'univers."}
  ]},
];



/* ═══ ÉCRAN COFFRET DES SCIENTIFIQUES ══════════════════════════ */
/* ═══ COFFRETS « DÉCOUVERTE » (Scientifiques, Civilisations) ═══════════
   Une page commune : bannière + collection à compléter, fiches avec
   symboles découverts (✓), panneau de définition qui glisse du bas,
   et un quiz de 4 questions construit à partir des vraies fiches. */
const discLoad = key=>{ try{ return JSON.parse(localStorage.getItem(key)||"{}"); }catch(e){ return {}; } };
const discSave = (key,v)=>{ try{ localStorage.setItem(key,JSON.stringify(v)); }catch(e){} };
const shuffleArr = a=>{ const b=a.slice(); for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b; };
/* position (0-8) sur la face de chaque fiche (index 0-7) */
const discPos = s=>{ const p={}; for(let i=0;i<9;i++){ const ix = s.order ? s.order[i] : (i===4?-1:(i<4?i:i-1)); if(ix>=0) p[ix]=i; } return p; };
/* 4 questions : « quel symbole représente X ? » (3 images) ou « comment s'appelle ce symbole ? » (3 noms).
   La bonne réponse est toujours la fiche elle-même : image et nom viennent de la même entrée. */
/* symboles qui se ressemblent (image ou nom) : jamais proposés ensemble dans une même question */
const DISC_CONFUSE = { egypt:[[2,5]], galilee:[[3,5]], meso:[[4,5]], einstein:[[1,4]], tesla:[[1,3]] };
const discClash = (id,a,b)=>(DISC_CONFUSE[id]||[]).some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));
function discMakeQuiz(s){
  const n=s.items.length, picks=shuffleArr([...Array(n).keys()]).slice(0,4);
  return picks.map((idx,k)=>{
    const others=[];
    for(const j of shuffleArr([...Array(n).keys()].filter(j=>j!==idx))){
      if(others.length>=2) break;
      if(discClash(s.id,idx,j)||others.some(o=>discClash(s.id,o,j))) continue;
      others.push(j);
    }
    return { idx, type: (k%2===0 ? "img" : "name"), choices: shuffleArr([idx,...others]) };
  });
}

function DiscoverScreen({ kind, list, photo, title, sub, intro, icon, shopUrl, onBack, t, kids, toggleKids, onChrono, on3d, onNotice }){
  const wide = useWide();
  const W = wide?760:420;
  const KS = "rurucube_disc_seen_"+kind, KQ = "rurucube_disc_quiz_"+kind;
  const [sel,setSel] = useState(null);
  const [open,setOpen] = useState(null);          /* index de fiche ouverte, ou "bio" */
  const [seen,setSeen] = useState(()=>discLoad(KS));
  const [quizBest,setQuizBest] = useState(()=>discLoad(KQ));
  const [quiz,setQuiz] = useState(null);          /* {qs, i, picked, score, done} */
  useBackLayer(open!==null, ()=>setOpen(null));
  useBackLayer(quiz!==null, ()=>setQuiz(null));
  const s = list.find(x=>x.id===sel);
  useEffect(()=>{ window.scrollTo(0,0); setOpen(null); setQuiz(null); },[sel]);

  const markSeen = (id,idx)=>{ setSeen(prev=>{ const cur=prev[id]||[]; if(cur.includes(idx)) return prev; const nx={...prev,[id]:[...cur,idx]}; discSave(KS,nx); return nx; }); };
  const openItem = idx=>{ setOpen(idx); if(idx!=="bio"&&idx!=null&&s) markSeen(s.id,idx); };
  const totalSyms = list.reduce((a,x)=>a+x.items.length,0);
  const seenSyms = list.reduce((a,x)=>a+Math.min(x.items.length,(seen[x.id]||[]).length),0);
  const quizOk = list.filter(x=>(quizBest[x.id]||0)>=3).length;
  const lvl = (()=>{ const i = t.ageToggleHint.indexOf(":"); return i>0 ? t.ageToggleHint.slice(0,i) : t.ageToggleHint; })();
  const ink="#132a4d", dim="#4a6a96";

  /* bascule Ado & Adulte / Enfant (collée en haut) */
  const ageToggle = (dark)=>(
    <div style={{width:"100%",maxWidth:W,display:"flex",gap:8,position:"sticky",top:0,zIndex:6,padding:"8px 0",boxSizing:"border-box",
      background:dark?"#1a120bee":"#e8f2fcee",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",borderRadius:"0 0 16px 16px",marginBottom:10}}>
      {[{v:false,label:t.teenLabel},{v:true,label:t.kidsLabel}].map(o=>{ const on=kids===o.v; return (
        <button key={String(o.v)} onClick={()=>toggleKids(o.v)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:14,padding:"10px 6px",fontFamily:"inherit",
          background:on?"linear-gradient(180deg,#ffe27a,#f5bd1f)":(dark?"#2a1f14":"#ffffff"),color:on?ink:(dark?"#e8dcc8":ink),fontWeight:800,fontSize:14,
          boxShadow:on?`0 3px 0 #c98f0a, 0 0 0 2px ${ink}`:(dark?"0 0 0 1.5px #5a4530":`0 3px 0 #c4d6e8, 0 0 0 2px ${ink}`)}}>{o.label}</button>); })}
    </div>);

  /* ───────── page du coffret ───────── */
  if(!s) return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"18px 14px 110px",minHeight:"100vh",position:"relative",zIndex:1,boxSizing:"border-box",overflowX:"hidden"}}>
      <div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",background:"linear-gradient(180deg,#f4faff 0%,#e4f1fd 55%,#d9eafa 100%)"}}/>
      <Header onBack={onBack} t={t} tone="paper" color={ink} bg="#ffffff" border="#2a4570" shadow="#2a4570" maxWidth={W} mb={12}/>
      {onNotice&&<NoticeBtn t={t} color={kind==="civi"?"#e07a12":"#8a55f0"} onClick={onNotice} tone="paper" maxWidth={W} mt={0}/>}
      {onNotice&&<div style={{height:14}}/>}

      {/* bannière : photo + titre + collection */}
      <div style={{width:"100%",maxWidth:W,borderRadius:22,overflow:"hidden",position:"relative",marginBottom:4,
        boxShadow:"0 0 0 3px #ffcf3f, 0 6px 18px rgba(19,42,77,.25)"}}>
        <img src={photo} alt={title} draggable={false} style={{width:"100%",height:"auto",display:"block"}}/>
        <div style={{padding:"11px 14px 13px",color:"#fff",background:"linear-gradient(180deg,#1d3a66,#132a4d)"}}>
          <div style={{fontWeight:800,fontSize:22,lineHeight:1.1,color:"#ffcf3f",textShadow:"0 2px 6px rgba(0,0,0,.6)"}}>{icon} {title}</div>
          <div style={{fontSize:12,fontWeight:700,opacity:.9,marginTop:3}}>{sub}</div>
          <div style={{display:"flex",gap:8,marginTop:9,flexWrap:"wrap"}}>
            <span style={{fontSize:12.5,fontWeight:800,borderRadius:999,padding:"4px 10px",background:"#ffffffee",color:ink}}>🔎 {t.discTotal.replace("{n}",seenSyms).replace("{t}",totalSyms)}</span>
            <span style={{fontSize:12.5,fontWeight:800,borderRadius:999,padding:"4px 10px",background:"#ffcf3f",color:ink}}>⭐ {t.discQuizDone.replace("{n}",quizOk).replace("{t}",list.length)}</span>
          </div>
        </div>
      </div>
      <div style={{width:"100%",maxWidth:W,height:6,borderRadius:99,background:"#c4d6e8",overflow:"hidden",margin:"8px 0 4px"}}>
        <div style={{width:`${Math.round(seenSyms/totalSyms*100)}%`,height:"100%",background:"linear-gradient(90deg,#3ddc84,#1fb36b)",transition:"width .4s"}}/>
      </div>
      <div style={{width:"100%",maxWidth:W,fontSize:12.5,fontWeight:600,color:dim,lineHeight:1.45,margin:"6px 0 4px"}}>{intro}</div>

      <div style={{width:"100%",maxWidth:W,fontSize:12.5,fontWeight:800,letterSpacing:1.4,color:dim,margin:"8px 0 0"}}>🎓 {lvl.toUpperCase()}</div>
      {ageToggle(false)}

      {/* les 6 fiches */}
      <div className="stagger" style={{width:"100%",maxWidth:W,display:"grid",gridTemplateColumns:wide?"1fr 1fr 1fr":"1fr 1fr",gap:12}}>
        {list.map(sv=>{ const cc=sv.color, nS=Math.min(sv.items.length,(seen[sv.id]||[]).length), star=(quizBest[sv.id]||0)>=3; return (
          <button key={sv.id} onClick={()=>setSel(sv.id)} style={{border:"none",cursor:"pointer",padding:0,background:"transparent",display:"block",height:"100%",fontFamily:"inherit"}}>
            <div style={{position:"relative",overflow:"hidden",borderRadius:20,padding:"12px 10px 10px",height:"100%",boxSizing:"border-box",textAlign:"left",
              background:`linear-gradient(135deg,${shade(cc,22)},${shade(cc,-22)})`,
              boxShadow:`0 5px 0 ${shade(cc,-80)}, 0 0 0 2.5px ${ink}, 0 6px 16px rgba(19,42,77,.22)`}}>
              {star&&<span style={{position:"absolute",right:7,top:6,fontSize:18}}>⭐</span>}
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={{width:56,height:56,borderRadius:"50%",overflow:"hidden",flexShrink:0,boxShadow:`0 0 0 3px ${ink}`}}>
                  {sv.tiles?<img src={sv.tiles[4]} alt={sv.name} draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>:sv.emoji}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:800,fontSize:13.5,color:ink,lineHeight:1.15}}>{sv.name}</div>
                  <div style={{fontSize:12,color:"#2a4570",fontWeight:600,lineHeight:1.25,marginTop:3}}>{sv.tag}</div>
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6,marginTop:9}}>
                <div style={{flex:1,height:6,borderRadius:99,background:"#ffffff88",overflow:"hidden"}}>
                  <div style={{width:`${nS/sv.items.length*100}%`,height:"100%",background:nS===sv.items.length?"#1fb36b":ink}}/>
                </div>
                <span style={{fontSize:12,fontWeight:800,color:ink,fontVariantNumeric:"tabular-nums"}}>{nS}/{sv.items.length}</span>
              </div>
            </div>
          </button>); })}
      </div>

      {/* résoudre le cube */}
      <div style={{height:16}}/>
      <KnowSolveModes t={t} W={W} onChrono={onChrono} on3d={on3d}/>

      {/* boutique */}
      {shopUrl&&<a href={shopUrl} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none",width:"100%",maxWidth:W}}>
        <div style={{display:"flex",alignItems:"center",gap:12,background:"#ffffff",borderRadius:18,padding:10,boxShadow:`0 4px 0 #c4d6e8, 0 0 0 2.5px ${ink}`}}>
          <img src={photo} alt="" draggable={false} style={{width:62,height:62,borderRadius:12,objectFit:"contain",background:"#eef4fb",flexShrink:0}}/>
          <div style={{flex:1,minWidth:0,textAlign:"left"}}>
            <div style={{fontWeight:800,fontSize:14.5,color:ink}}>🎁 {t.discShopTitle}</div>
            <div style={{fontSize:12.5,fontWeight:600,color:dim,marginTop:2}}>{t.discShopSub}</div>
          </div>
          <span style={{flexShrink:0,fontSize:12,fontWeight:800,color:ink,background:"#ffcf3f",borderRadius:10,padding:"8px 10px"}}>{t.discShopBtn}</span>
        </div>
      </a>}
    </div>
  );

  /* ───────── fiche d'un savant / d'une civilisation ───────── */
  const pos = discPos(s), mySeen = seen[s.id]||[], col = s.color;
  const bio = (kids && s.bioKid) ? s.bioKid : s.bio;
  const defOf = i=> (kids && s.items[i].dKid) ? s.items[i].dKid : s.items[i].d;
  const order8 = [...Array(s.items.length).keys()];
  const stepOpen = d=>{ if(open==="bio"){ openItem(d>0?0:order8.length-1); return; } const k=(open+d+order8.length)%order8.length; openItem(k); };
  const faceW = Math.min(300, (typeof window!=="undefined"?window.innerWidth:390)-60);

  /* quiz */
  const startQuiz = ()=>{ setOpen(null); setQuiz({qs:discMakeQuiz(s), i:0, picked:null, score:0, done:false}); };
  const pick = c=>{ if(!quiz||quiz.picked!=null) return; const ok = c===quiz.qs[quiz.i].idx; setQuiz({...quiz,picked:c,score:quiz.score+(ok?1:0)}); };
  const nextQ = ()=>{ if(quiz.i+1>=quiz.qs.length){ const sc=quiz.score; setQuiz({...quiz,done:true});
      if(sc>(quizBest[s.id]||0)){ const nx={...quizBest,[s.id]:sc}; setQuizBest(nx); discSave(KQ,nx); } }
    else setQuiz({...quiz,i:quiz.i+1,picked:null}); };

  const card = {background:"#2a1f14",borderRadius:18,padding:"13px 14px",boxShadow:`0 0 0 2px ${col}66`,boxSizing:"border-box",width:"100%"};
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"18px 14px 120px",minHeight:"100vh",position:"relative",zIndex:1,boxSizing:"border-box",overflowX:"hidden"}}>
      <div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",background:"radial-gradient(circle at 50% -8%, #4a3520 0%, #241a10 50%, #120c07 100%)"}}/>
      <div style={{width:"100%",maxWidth:460}}>
        {/* en-tête */}
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
          <GhostBtn onClick={()=>setSel(null)} color={col}>←</GhostBtn>
          <div style={{width:46,height:46,borderRadius:"50%",overflow:"hidden",flexShrink:0,boxShadow:`0 0 0 2.5px ${col}`}}>
            {s.tiles?<img src={s.tiles[4]} alt={s.name} draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>:s.emoji}
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontWeight:800,fontSize:18,color:col,lineHeight:1.1}}>{s.name}</div>
            <div style={{fontSize:12.5,color:"#cbb89a",fontWeight:600,marginTop:2}}>{s.tag}</div>
          </div>
        </div>

        {/* mini-bio */}
        {bio&&<button onClick={()=>openItem(open==="bio"?null:"bio")} style={{...card,border:"none",cursor:"pointer",textAlign:"left",fontFamily:"inherit",display:"block",marginBottom:12}}>
          <div style={{fontSize:12.5,color:"#f3e7d3",fontWeight:600,lineHeight:1.45}}>🎂 {bio.birth}</div>
          {bio.death&&<div style={{fontSize:12.5,color:"#cbb89a",fontWeight:600,lineHeight:1.45,marginTop:4}}>🕊️ {bio.death}</div>}
          <div style={{fontSize:12,fontWeight:800,color:col,marginTop:7}}>📖 {t.discBioMore} ›</div>
        </button>}

        {ageToggle(true)}

        {!quiz&&<>
          {/* progression */}
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
            <div style={{flex:1,height:7,borderRadius:99,background:"#3a2c1d",overflow:"hidden"}}>
              <div style={{width:`${mySeen.length/s.items.length*100}%`,height:"100%",background:col,transition:"width .3s"}}/>
            </div>
            <span style={{fontSize:12,fontWeight:800,color:"#f3e7d3"}}>{t.discSeen.replace("{n}",Math.min(mySeen.length,s.items.length)).replace("{t}",s.items.length)}</span>
          </div>

          {/* la face : 8 symboles + le personnage au centre */}
          <div style={{width:faceW,margin:"0 auto 12px",background:"#171327",borderRadius:22,padding:6,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,boxShadow:"0 10px 30px rgba(0,0,0,.45)"}}>
            {Array.from({length:9},(_,i)=>{
              const idx = s.order ? s.order[i] : (i===4?-1:(i<4?i:i-1)); const tile = s.tiles?s.tiles[i]:null;
              const key = idx===-1?"bio":idx, on = open===key, vu = idx>=0 && mySeen.includes(idx);
              return (
                <button key={i} onClick={()=>openItem(on?null:key)} style={{border:"none",cursor:"pointer",padding:0,aspectRatio:"1",borderRadius:12,overflow:"hidden",position:"relative",
                  background:tile?"transparent":`${col}33`,boxShadow:on?`0 0 0 3px ${col} inset`:"none",transform:on?"scale(.94)":"none",transition:"transform .15s"}}>
                  {tile?<img src={tile} alt="" draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>:(idx===-1?s.emoji:i+1)}
                  {vu&&<span style={{position:"absolute",top:3,left:4,width:17,height:17,borderRadius:"50%",background:"#1fb36b",color:"#fff",fontSize:12.5,fontWeight:800,
                    display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 1px 3px rgba(0,0,0,.5)"}}>✓</span>}
                  <span style={{position:"absolute",bottom:3,right:4,width:17,height:17,borderRadius:5,background:on?col:"rgba(0,0,0,.6)",color:on?"#1a1228":"#fff",
                    fontSize:12.5,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{i+1}</span>
                </button>); })}
          </div>
          {open==null&&<div style={{...card,display:"flex",alignItems:"center",gap:10,padding:"11px 13px"}}>
            <span style={{fontSize:20}}>👆</span><span style={{fontSize:13.5,fontWeight:700,color:"#f3e7d3",lineHeight:1.4}}>{t.savantsTapHint}</span></div>}

          {/* actions */}
          <div style={{display:"flex",gap:10,marginTop:12}}>
            {s.tiles&&<button onClick={startQuiz} style={{flex:1,border:"none",cursor:"pointer",borderRadius:16,padding:"12px 8px",fontFamily:"inherit",
              background:`linear-gradient(180deg,${shade(col,25)},${col})`,color:"#1a1228",fontWeight:800,fontSize:14,boxShadow:`0 4px 0 ${shade(col,-60)}`}}>
              🧠 {t.discQuizBtn}{(quizBest[s.id]||0)>=3?" ⭐":""}<div style={{fontSize:12,fontWeight:700,opacity:.75,marginTop:2}}>{t.discQuizSub}</div></button>}
            <button onClick={on3d} style={{flex:1,border:"none",cursor:"pointer",borderRadius:16,padding:"12px 8px",fontFamily:"inherit",
              background:"#2a1f14",color:"#f3e7d3",fontWeight:800,fontSize:14,boxShadow:`0 0 0 2px ${col}88`}}>
              🧊 {t.disc3d}<div style={{fontSize:12,fontWeight:700,opacity:.7,marginTop:2}}>{t.cube3dSub}</div></button>
          </div>
        </>}

        {/* ── le quiz ── */}
        {quiz&&(()=>{ const q=quiz.qs[quiz.i];
          if(quiz.done) return (
            <div style={{...card,textAlign:"center",padding:"20px 16px"}}>
              <div style={{fontSize:44}}>{quiz.score>=3?"🏆":"💪"}</div>
              <div style={{fontWeight:800,fontSize:20,color:"#fff",marginTop:6}}>{t.discResult.replace("{n}",quiz.score)}</div>
              <div style={{fontSize:13.5,fontWeight:700,color:quiz.score>=3?"#ffcf3f":"#cbb89a",marginTop:6}}>{quiz.score>=3?t.discStar:t.discAlmost}</div>
              <div style={{display:"flex",gap:10,marginTop:16}}>
                <button onClick={startQuiz} style={{flex:1,border:"none",cursor:"pointer",borderRadius:14,padding:"11px 8px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:col,color:"#1a1228"}}>↺ {t.discRetry}</button>
                <button onClick={()=>setQuiz(null)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:14,padding:"11px 8px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:"#3a2c1d",color:"#f3e7d3"}}>{t.discBack}</button>
              </div>
            </div>);
          const ok = quiz.picked!=null && quiz.picked===q.idx;
          return (
            <div style={card}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <span style={{fontSize:12,fontWeight:800,color:col,letterSpacing:1}}>🧠 QUIZ · {quiz.i+1} / {quiz.qs.length}</span>
                <button onClick={()=>setQuiz(null)} style={{border:"none",background:"transparent",color:"#cbb89a",fontSize:18,cursor:"pointer"}}>✕</button>
              </div>
              {q.type==="img" ? <>
                <div style={{fontWeight:800,fontSize:16,color:"#fff",lineHeight:1.35,marginBottom:12}}>{t.discQImg.replace("{x}",s.items[q.idx].t)}</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                  {q.choices.map(c=>{ const isOk=c===q.idx, isPick=quiz.picked===c, show=quiz.picked!=null; return (
                    <button key={c} onClick={()=>pick(c)} style={{border:"none",padding:0,cursor:show?"default":"pointer",borderRadius:14,overflow:"hidden",aspectRatio:"1",position:"relative",
                      boxShadow:show&&isOk?"0 0 0 4px #1fb36b":(show&&isPick?"0 0 0 4px #ff5e5e":"0 0 0 2px #5a4530"),opacity:show&&!isOk&&!isPick?.5:1}}>
                      <img src={s.tiles[pos[c]]} alt="" draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                      {show&&(isOk||isPick)&&<span style={{position:"absolute",top:4,right:4,width:22,height:22,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                        fontSize:13,fontWeight:800,color:"#fff",background:isOk?"#1fb36b":"#ff5e5e"}}>{isOk?"✓":"✕"}</span>}
                    </button>); })}
                </div>
              </> : <>
                <div style={{fontWeight:800,fontSize:16,color:"#fff",lineHeight:1.35,marginBottom:10}}>{t.discQName}</div>
                <img src={s.tiles[pos[q.idx]]} alt="" draggable={false} style={{display:"block",width:130,height:130,objectFit:"cover",borderRadius:16,margin:"0 auto 12px",boxShadow:`0 0 0 3px ${col}`}}/>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {q.choices.map(c=>{ const isOk=c===q.idx, isPick=quiz.picked===c, show=quiz.picked!=null; return (
                    <button key={c} onClick={()=>pick(c)} style={{border:"none",cursor:show?"default":"pointer",borderRadius:12,padding:"11px 12px",fontFamily:"inherit",textAlign:"left",
                      fontWeight:800,fontSize:14,color:show&&(isOk||isPick)?"#fff":"#f3e7d3",
                      background:show&&isOk?"#1fb36b":(show&&isPick?"#d94848":"#3a2c1d"),opacity:show&&!isOk&&!isPick?.55:1}}>
                      {show&&isOk?"✓ ":(show&&isPick?"✕ ":"")}{s.items[c].t}</button>); })}
                </div>
              </>}
              {quiz.picked!=null&&<div style={{marginTop:12,borderRadius:12,padding:"10px 12px",background:ok?"#1fb36b22":"#d9484822"}}>
                <div style={{fontWeight:800,fontSize:14,color:ok?"#4be39a":"#ff8a8a"}}>{ok?t.discGood:t.discBad+" "+s.items[q.idx].t}</div>
                <div style={{fontSize:12.5,color:"#e8dcc8",fontWeight:500,lineHeight:1.5,marginTop:4}}>{defOf(q.idx)}</div>
                <button onClick={nextQ} style={{marginTop:10,width:"100%",border:"none",cursor:"pointer",borderRadius:12,padding:"10px",fontFamily:"inherit",fontWeight:800,fontSize:14,background:col,color:"#1a1228"}}>
                  {quiz.i+1>=quiz.qs.length?t.discSeeScore:t.discNext} ›</button>
              </div>}
            </div>); })()}
      </div>

      {/* panneau de définition qui monte du bas */}
      {open!=null&&!quiz&&(
        <div style={{position:"fixed",left:0,right:0,bottom:0,zIndex:40,display:"flex",justifyContent:"center",padding:"0 10px calc(env(safe-area-inset-bottom, 0px) + 74px)",pointerEvents:"none"}}>
          <div style={{width:"100%",maxWidth:460,maxHeight:"52vh",overflowY:"auto",background:"#1d1510",borderRadius:20,padding:"12px 14px 14px",pointerEvents:"auto",
            boxShadow:`0 -6px 30px rgba(0,0,0,.6), 0 0 0 2px ${col}`,animation:"pop .25s ease-out",boxSizing:"border-box"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              {s.tiles&&<img src={open==="bio"?s.tiles[4]:s.tiles[pos[open]]} alt="" draggable={false} style={{width:42,height:42,borderRadius:10,objectFit:"cover",flexShrink:0}}/>}
              <span style={{flex:1,minWidth:0,fontWeight:800,fontSize:16,color:"#fff",lineHeight:1.25}}>{open==="bio"?s.name:s.items[open].t}</span>
              <button onClick={()=>setOpen(null)} style={{border:"none",background:"#3a2c1d",color:"#f3e7d3",width:32,height:32,borderRadius:10,cursor:"pointer",fontSize:15,flexShrink:0}}>✕</button>
            </div>
            {open==="bio" ? (
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {[["🎂",t.bioBirth,bio.birth],["🕊️",t.bioDeath,bio.death],["🧭",t.bioPath,bio.path],["💡",t.bioVision,bio.vision]].filter(x=>x[2]).map(([ic,l,v])=>(
                  <div key={l}><div style={{fontSize:12.5,letterSpacing:1,fontWeight:800,color:col,textTransform:"uppercase",marginBottom:2}}>{ic} {l}</div>
                    <div style={{fontSize:14,color:"#f3e7d3",fontWeight:500,lineHeight:1.5}}>{v}</div></div>))}
              </div>
            ) : <div style={{fontSize:14.5,color:"#f3e7d3",fontWeight:500,lineHeight:1.6}}>{defOf(open)}</div>}
            <div style={{display:"flex",gap:8,marginTop:12}}>
              <button onClick={()=>stepOpen(-1)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"9px",fontFamily:"inherit",fontWeight:800,fontSize:13.5,background:"#3a2c1d",color:"#f3e7d3"}}>‹ {t.discPrev}</button>
              <button onClick={()=>stepOpen(1)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"9px",fontFamily:"inherit",fontWeight:800,fontSize:13.5,background:col,color:"#1a1228"}}>{t.discNextSym} ›</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function SavantsScreen(p){
  return <DiscoverScreen kind="savants" list={SAVANTS.map(x=>discLoc(x,LANG_OF(p.t)))} photo={SAVANTS_PHOTO} title={p.t.savants} sub={p.t.savantsSub} intro={p.t.savantsIntro} icon="🔬"
    shopUrl="https://rurucube.com/le-coffret-des-scientifiques" {...p}/>;
}

/* ═══ ACCUEIL — tout sur un écran ═══════════════════════════════ */
function LogoBtn({ img, alt, badge, onClick, trim }){
  const [press,setPress]=useState(false);
  // trim = [haut, bas] en % de la largeur : rogne le vide transparent des images
  // pour que l'espacement visuel entre les boutons soit vraiment celui du gap.
  const tTop = trim?trim[0]:0, tBot = trim?trim[1]:0;
  return (
    <button onClick={onClick} onPointerDown={()=>setPress(true)} onPointerUp={()=>setPress(false)} onPointerLeave={()=>setPress(false)}
      style={{border:"none",background:"none",padding:0,cursor:"pointer",position:"relative",width:"100%",
        transform:press?"scale(.94)":"scale(1)",transition:"transform .1s"}}>
      <div style={{overflow:"hidden",width:"100%",filter:"drop-shadow(0 8px 18px rgba(0,0,0,.45))"}}>
        <img src={img} alt={alt} draggable={false}
          style={{width:"100%",display:"block",marginTop:`-${tTop}%`,marginBottom:`-${tBot}%`}}/>
      </div>
      {badge&&<div style={{position:"absolute",left:"50%",bottom:8,transform:"translateX(-50%)",
        background:"rgba(13,11,26,.85)",borderRadius:10,padding:"3px 10px",fontSize:12.5,fontWeight:700,
        color:"#fff",whiteSpace:"nowrap"}}>{badge}</div>}
    </button>
  );
}
function ClassicEmblem({ small }){
  const s = small?15:19;
  return (
    <div style={{display:"flex",flexDirection:"column",gap:3,alignItems:"center"}}>
      {[["#e62b2b","#2bbf3f","#2b8cff"],["#ffd500","#ff8c1a","#f5f5f5"]].map((row,r)=>(
        <div key={r} style={{display:"flex",gap:3}}>
          {row.map((c,i)=><span key={i} style={{width:s,height:s,borderRadius:5,background:c,boxShadow:"inset 0 1px 2px rgba(255,255,255,.55), 0 2px 0 rgba(0,0,0,.25)"}}/>)}
        </div>
      ))}
    </div>
  );
}

/* ═══ ACCUEIL — choisir son jeu ═════════════════════════════════ */
/* Cadre d'un univers : bandeau titré + les jeux qu'il contient */
function UniversBlock({ icon, title, sub, color, children }){
  return (
    <div style={{width:"100%",maxWidth:380,borderRadius:26,padding:"14px 14px 18px",
      background:`linear-gradient(180deg, ${PAL.cardHi} 0%, ${PAL.card} 42%, ${PAL.dark} 100%)`,
      boxShadow:`0 0 0 2px ${color}, 0 14px 34px rgba(0,0,0,.62), inset 0 1px 0 ${color}55`}}>
      {/* Bandeau de l'univers */}
      <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:14,padding:"0 2px"}}>
        <span style={{width:42,height:42,flexShrink:0,borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:22,background:`linear-gradient(180deg,${shade(color,35)},${color} 55%)`,
          boxShadow:`0 4px 0 ${shade(color,-45)}, inset 0 2px 4px rgba(255,255,255,.4)`}}>{icon}</span>
        <div style={{textAlign:"left",flex:1,minWidth:0}}>
          <div style={{fontWeight:700,fontSize:15,color:PAL.text,letterSpacing:.4,lineHeight:1.2}}>{title}</div>
          <div style={{fontSize:12.5,color:PAL.textDim,fontWeight:600,marginTop:3,lineHeight:1.35}}>{sub}</div>
        </div>
      </div>
      {/* Trait de séparation */}
      <div style={{height:2,borderRadius:2,marginBottom:14,
        background:`linear-gradient(90deg, ${color}, ${color}22 70%, transparent)`}}/>
      <div style={{display:"flex",flexDirection:"column",gap:"0.4cm"}}>{children}</div>
    </div>
  );
}
/* ═══ ACCUEIL — vitrine : 3 cubes + tuiles de découverte ════════ */
function HomeLabel({ children }){
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,width:"100%",maxWidth:420,margin:"22px 0 14px"}}>
      <div style={{flex:1,height:1.5,background:`linear-gradient(90deg,transparent,${PAL.gold}77)`}}/>
      <div style={{fontWeight:800,fontSize:19,letterSpacing:2,color:PAL.gold,whiteSpace:"nowrap"}}>{children}</div>
      <div style={{flex:1,height:1.5,background:`linear-gradient(90deg,${PAL.gold}77,transparent)`}}/>
    </div>
  );
}

/* Grande carte verticale d'un cube : visuel + accroche + bouton JOUER */
/* ─── Petite face mélangée sous chaque logo de l'accueil ───────────
   Cubes à motifs : une vraie face du générateur de l'univers.
   Cubes à images (Chess, Sudocube Mono) et cubes du savoir : 9 cases tirées
   au hasard en respectant la nature des pièces (coin -> case de coin,
   arête -> case d'arête, centre -> case centrale). */
const MINI_SAVANTS = [[EINSTEIN_TILES_0,EINSTEIN_TILES_1,EINSTEIN_TILES_2,EINSTEIN_TILES_3,EINSTEIN_TILES_4,EINSTEIN_TILES_5,EINSTEIN_TILES_6,EINSTEIN_TILES_7,EINSTEIN_TILES_8],[CURIE_TILES_0,CURIE_TILES_1,CURIE_TILES_2,CURIE_TILES_3,CURIE_TILES_4,CURIE_TILES_5,CURIE_TILES_6,CURIE_TILES_7,CURIE_TILES_8],[TESLA_TILES_0,TESLA_TILES_1,TESLA_TILES_2,TESLA_TILES_3,TESLA_TILES_4,TESLA_TILES_5,TESLA_TILES_6,TESLA_TILES_7,TESLA_TILES_8],[NEWTON_TILES_0,NEWTON_TILES_1,NEWTON_TILES_2,NEWTON_TILES_3,NEWTON_TILES_4,NEWTON_TILES_5,NEWTON_TILES_6,NEWTON_TILES_7,NEWTON_TILES_8],[DARWIN_TILES_0,DARWIN_TILES_1,DARWIN_TILES_2,DARWIN_TILES_3,DARWIN_TILES_4,DARWIN_TILES_5,DARWIN_TILES_6,DARWIN_TILES_7,DARWIN_TILES_8],[GALILEE_TILES_0,GALILEE_TILES_1,GALILEE_TILES_2,GALILEE_TILES_3,GALILEE_TILES_4,GALILEE_TILES_5,GALILEE_TILES_6,GALILEE_TILES_7,GALILEE_TILES_8]];
const MINI_CIVI = [[RAPANUI_TILES_0,RAPANUI_TILES_1,RAPANUI_TILES_2,RAPANUI_TILES_3,RAPANUI_TILES_4,RAPANUI_TILES_5,RAPANUI_TILES_6,RAPANUI_TILES_7,RAPANUI_TILES_8],[MAYA_TILES_0,MAYA_TILES_1,MAYA_TILES_2,MAYA_TILES_3,MAYA_TILES_4,MAYA_TILES_5,MAYA_TILES_6,MAYA_TILES_7,MAYA_TILES_8],[ROME_TILES_0,ROME_TILES_1,ROME_TILES_2,ROME_TILES_3,ROME_TILES_4,ROME_TILES_5,ROME_TILES_6,ROME_TILES_7,ROME_TILES_8],[EGYPT_TILES_0,EGYPT_TILES_1,EGYPT_TILES_2,EGYPT_TILES_3,EGYPT_TILES_4,EGYPT_TILES_5,EGYPT_TILES_6,EGYPT_TILES_7,EGYPT_TILES_8],[MESO_TILES_0,MESO_TILES_1,MESO_TILES_2,MESO_TILES_3,MESO_TILES_4,MESO_TILES_5,MESO_TILES_6,MESO_TILES_7,MESO_TILES_8],[CHINA_TILES_0,CHINA_TILES_1,CHINA_TILES_2,CHINA_TILES_3,CHINA_TILES_4,CHINA_TILES_5,CHINA_TILES_6,CHINA_TILES_7,CHINA_TILES_8]];
function miniFaceCells(id){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const kind=i=>i===4?[4]:([0,2,6,8].includes(i)?[0,2,6,8]:[1,3,5,7]);
  if(["monstro","classic","sudoku","illusion"].includes(id)){
    const sp=SKINS[id].sprites(); return SKINS[id].gen().map((c,i)=>({img:sp[c.colorId]?.[c.typeId??i]}));
  }
  if(id==="chess3d"){   /* Chess Cube : une face entière, non mélangée (la dame) */
    return Array.from({length:9},(_,i)=>({ bg:{ backgroundImage:`url(${CHESS3D_IMG.F})`, backgroundSize:"300% 300%",
      backgroundPosition:`${(i%3)*50}% ${Math.floor(i/3)*50}%` } }));
  }
  if(id==="sudocolor"){   /* Sudocouleur : la face de devant, non mélangée */
    return Array.from({length:9},(_,i)=>({ bg:{ backgroundImage:`url(${SUDOCOLOR_IMG.F})`, backgroundSize:"300% 300%",
      backgroundPosition:`${(i%3)*50}% ${Math.floor(i/3)*50}%` } }));
  }
  if(id==="sudomono"){
    const faces=Object.values(SUDOMONO_IMG);
    return Array.from({length:9},(_,i)=>{ const cell=pick(kind(i));
      return { bg:{ backgroundImage:`url(${pick(faces)})`, backgroundSize:"300% 300%",
        backgroundPosition:`${(cell%3)*50}% ${Math.floor(cell/3)*50}%`, transform:`rotate(${pick([0,90,180,270])}deg)` } }; });
  }
  if(id==="savants"||id==="civi"){
    const S=id==="savants"?MINI_SAVANTS:MINI_CIVI;
    return Array.from({length:9},(_,i)=>({img:pick(S)[pick(kind(i))]}));
  }
  return null;
}
function HomeMiniFace({ id, color, pressed }){
  const [cells] = useState(()=>miniFaceCells(id));
  if(!cells) return null;
  return (
    <div style={{width:"50%",aspectRatio:"1",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:3,padding:4,boxSizing:"border-box",
      background:"#0d0d0f",borderRadius:11,margin:"0 auto 10px",transform:`rotate(-5deg) scale(${pressed?.94:1})`,transition:"transform .12s",
      boxShadow:`0 0 0 1.5px ${color}99, 0 6px 14px rgba(0,0,0,.5), 0 0 16px ${color}44`}}>
      {cells.map((c,i)=>(
        <div key={i} style={{borderRadius:4,overflow:"hidden",...(c.bg||{})}}>
          {c.img&&<img src={c.img} alt="" draggable={false} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>}
        </div>
      ))}
    </div>
  );
}

/* Logos des cartes d'accueil (fond transparent), par identifiant de carte */
/* Visuels carrés des cartes de l'accueil (logo + cube) */
const HOME_ART = { monstro:HA_MONSTRO, classic:HA_CLASSIC, sudoku:HA_SUDOKU, illusion:HA_ILLUSION, chess3d:HA_CHESS3D, sudocolor:HA_SUDOCOLOR, sudomono:HA_SUDOMONO, savants:HA_SAVANTS, civi:HA_CIVI };
const HOME_LOGOS = { monstro:LG_MONSTRO, classic:LG_CLASSIC, sudoku:LG_SUDOKU, illusion:LG_ILLUSION,
  chess3d:LG_CHESSCUBE, sudocolor:LG_SUDOCOLOR, sudomono:LG_SUDOMONO, savants:LG_SAVANTS, civi:LG_CIVI };
function CubeCard({ img, art, logo, faceId, emoji, title, sub, color, cta, onClick, framed, btnText, glow }){
  const [p,setP] = useState(false);
  /* Visuel qui a déjà son propre cadre néon : pas de contour ajouté,
     halo + bouton accordés à la couleur du cadre */
  if(framed) return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{flex:1,minWidth:0,border:"none",padding:0,cursor:"pointer",background:"transparent",
        display:"flex",flexDirection:"column",alignItems:"center",
        transform:p?"translateY(3px) scale(.985)":"none",transition:"transform .12s"}}>
      <img src={img} alt="" draggable={false} style={{width:"100%",display:"block",
        filter:"drop-shadow(0 8px 14px rgba(0,0,0,.5))"}}/>
      <div style={{fontSize:13,fontWeight:600,color:"#ffffff",lineHeight:1.3,textAlign:"center",minHeight:34,
        whiteSpace:"pre-line",margin:"6px 4px 8px"}}>{sub}</div>
      <div style={{marginTop:"auto",marginBottom:10,borderRadius:999,padding:"4px 12px",fontWeight:800,fontSize:13,letterSpacing:.5,
        color:shade(color,50),border:`1.5px solid ${color}99`}}>{cta} ›</div>
    </button>
  );
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{flex:1,minWidth:0,border:"none",padding:0,cursor:"pointer",background:"transparent",
        transform:p?"translateY(3px) scale(.985)":"none",transition:"transform .12s"}}>
      <div style={{borderRadius:18,overflow:"hidden",display:"flex",flexDirection:"column",background:PAL.dark,height:"100%",boxSizing:"border-box",
        boxShadow:`0 0 0 2.5px ${color}, 0 0 20px ${color}44, 0 10px 24px rgba(0,0,0,.55)`}}>
        {emoji
          ? <div style={{width:"100%",aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,
              background:`linear-gradient(160deg,${shade(color,20)},${shade(color,-30)})`}}>
              <span style={{fontSize:44}}>{emoji}</span>
              {title&&<span style={{fontSize:13,fontWeight:800,color:"#fff",textAlign:"center",padding:"0 10px",
                textShadow:"0 2px 4px rgba(0,0,0,.4)",lineHeight:1.25}}>{title}</span>}
            </div>
          : art
          ? <div style={{width:"100%",padding:"7px 7px 6px",boxSizing:"border-box",background:"#ffffff"}}>
              <img src={art} alt="" draggable={false} style={{width:"100%",aspectRatio:"1",objectFit:"cover",display:"block",
                filter:"drop-shadow(0 4px 6px rgba(0,0,0,.25))",
                transform:p?"scale(.95)":"scale(1)",transition:"transform .12s"}}/>
            </div>
          : logo
          ? <div style={{width:"100%",background:`radial-gradient(80% 60% at 50% 40%, ${color}40, ${color}10 55%, transparent 75%)`}}>
            <div style={{width:"100%",aspectRatio:"16 / 9",display:"flex",alignItems:"center",justifyContent:"center",
              padding:"8px 7px 4px",boxSizing:"border-box"}}>
              <img src={logo} alt="" draggable={false} style={{width:"100%",maxHeight:"100%",objectFit:"contain",display:"block",
                filter:`drop-shadow(0 5px 8px rgba(0,0,0,.55)) drop-shadow(0 0 12px ${color}66)`,
                transform:p?"scale(.93)":"scale(1)",transition:"transform .12s"}}/>
            </div>
            {faceId&&<HomeMiniFace id={faceId} color={color} pressed={p}/>}
            </div>
          : <img src={img} alt="" draggable={false} style={{width:"100%",display:"block"}}/>}
        <div style={{padding:"8px 7px 10px",display:"flex",flexDirection:"column",alignItems:"center",gap:7,flex:1,
          background:`linear-gradient(180deg,${color}66,${color}2e),${PAL.dark}`,
          borderTop:`1.5px solid ${color}aa`}}>
          <div style={{fontSize:13,fontWeight:600,color:"#ffffff",lineHeight:1.3,textAlign:"center",minHeight:34,whiteSpace:"pre-line"}}>{sub}</div>
          <div style={{marginTop:"auto",borderRadius:999,padding:"4px 12px",fontWeight:800,fontSize:13,letterSpacing:.5,
            color:shade(color,60),border:`1.5px solid ${color}aa`,background:"rgba(0,0,0,.25)"}}>{cta} ›</div>
        </div>
      </div>
    </button>
  );
}

/* Tuile compacte de la section « Découvrir » */
function DiscoverTile({ thumb, emoji, title, sub, color, onClick }){
  const [p,setP] = useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{border:"none",padding:0,cursor:"pointer",background:"transparent",width:"100%",
        transform:p?"translateY(3px) scale(.995)":"none",transition:"transform .12s"}}>
      <div style={{display:"flex",alignItems:"center",gap:14,borderRadius:20,padding:"11px 14px 11px 11px",
        background:`linear-gradient(100deg,${PAL.dark},${PAL.card})`,
        boxShadow:`0 0 0 2.5px ${color}, 0 0 18px ${color}33, 0 8px 20px rgba(0,0,0,.45)`}}>
        {emoji
          ? <div style={{width:78,height:78,borderRadius:16,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:34,background:`linear-gradient(180deg,${shade(color,30)},${color} 55%)`,
              boxShadow:`0 0 0 2px ${color}88`}}>{emoji}</div>
          : <img src={thumb} alt="" draggable={false}
              style={{width:78,height:78,borderRadius:16,objectFit:"cover",flexShrink:0,
                boxShadow:`0 0 0 2px ${color}88`}}/>}
        <div style={{textAlign:"left",flex:1,minWidth:0}}>
          <div style={{fontSize:16,fontWeight:800,color,letterSpacing:.3,lineHeight:1.15}}>{title}</div>
          <div style={{fontSize:12.5,fontWeight:600,color:"#ffffffe8",marginTop:5,lineHeight:1.35}}>{sub}</div>
        </div>
        <span style={{width:32,height:32,borderRadius:999,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
          border:`2px solid ${color}`,color,fontSize:18,fontWeight:800,lineHeight:1,paddingBottom:2}}>›</span>
      </div>
    </button>
  );
}

/* ═══ INSTALLER L'APPLI — protège la progression ═══════════════
   La progression est gardée dans le navigateur. Installée sur l'écran
   d'accueil, l'appli garde ses données (Safari peut sinon les effacer
   après quelques jours sans visite). Android : bouton « Installer ».
   iPhone : on explique Partager → « Sur l'écran d'accueil ». */
let deferredInstall = null;
if(typeof window!=="undefined"){
  window.addEventListener("beforeinstallprompt", e=>{ e.preventDefault(); deferredInstall=e; window.dispatchEvent(new Event("ruru-installable")); });
  if("serviceWorker" in navigator && location.protocol==="https:") navigator.serviceWorker.register("/sw.js").catch(()=>{});
  try{ navigator.storage && navigator.storage.persist && navigator.storage.persist(); }catch(e){}
}
function InstallBanner({ t }){
  const standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone===true;
  const ua = navigator.userAgent||"";
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  const android = /Android/.test(ua);
  const [canPrompt,setCanPrompt] = useState(!!deferredInstall);
  const [hidden,setHidden] = useState(()=>{ try{ const v=+localStorage.getItem("rurucube_install_hide")||0; return Date.now()<v; }catch(e){ return false; } });
  const [help,setHelp] = useState(false);
  useEffect(()=>{ const f=()=>setCanPrompt(true); window.addEventListener("ruru-installable",f); return ()=>window.removeEventListener("ruru-installable",f); },[]);
  if(standalone || hidden || !(ios||android||canPrompt)) return null;
  const later = ()=>{ setHidden(true); try{ localStorage.setItem("rurucube_install_hide", String(Date.now()+7*864e5)); }catch(e){} };
  const install = async()=>{
    if(deferredInstall){ deferredInstall.prompt(); try{ await deferredInstall.userChoice; }catch(e){} deferredInstall=null; setCanPrompt(false); later(); }
    else setHelp(h=>!h);
  };
  return (
    <div style={{width:"100%",maxWidth:420,margin:"14px 0 2px",borderRadius:18,padding:"13px 14px",
      background:`linear-gradient(135deg,${PAL.purple}44,${PAL.card})`,boxShadow:`0 0 0 2px ${PAL.purple}99, 0 6px 18px rgba(0,0,0,.35)`}}>
      <div style={{display:"flex",alignItems:"center",gap:11}}>
        <span style={{fontSize:28,flexShrink:0}}>📲</span>
        <div style={{flex:1,minWidth:0,textAlign:"left"}}>
          <div style={{fontWeight:800,fontSize:14.5,color:PAL.text,lineHeight:1.25}}>{t.instTitle}</div>
          <div style={{fontSize:12,color:PAL.textDim,fontWeight:600,marginTop:3,lineHeight:1.35}}>{t.instSub}</div>
        </div>
        <button onClick={later} aria-label="✕" style={{background:"transparent",border:"none",color:PAL.textFaint,fontSize:18,cursor:"pointer",padding:4,flexShrink:0}}>✕</button>
      </div>
      <button onClick={install} style={{width:"100%",marginTop:11,border:"none",cursor:"pointer",borderRadius:13,padding:"11px 8px",fontFamily:"inherit",
        fontWeight:800,fontSize:14,color:"#1a1228",background:`linear-gradient(180deg,${shade(PAL.purple,40)},${PAL.purple})`,boxShadow:`0 4px 0 ${shade(PAL.purple,-60)}`}}>
        {canPrompt ? t.instBtn : t.instHow}
      </button>
      {help&&!canPrompt&&(
        <div style={{marginTop:11,fontSize:13,color:PAL.text,fontWeight:600,lineHeight:1.6,textAlign:"left"}}>
          {(ios ? t.instIos : t.instAndroid).map((l,i)=><div key={i}>{l}</div>)}
        </div>
      )}
    </div>
  );
}

/* Choix de la langue : français, anglais, allemand, italien, espagnol */
const LANGS = [["fr","🇫🇷","FR","Français"],["en","🇬🇧","EN","English"],["de","🇩🇪","DE","Deutsch"],["it","🇮🇹","IT","Italiano"],["es","🇪🇸","ES","Español"]];
function LangPicker({ lang, setLang, big }){
  const [open,setOpen] = useState(false);
  const cur = LANGS.find(l=>l[0]===lang)||LANGS[0];
  return (
    <div style={{position:"relative",justifySelf:"start"}}>
      <button onClick={()=>setOpen(o=>!o)} aria-haspopup="true" aria-expanded={open}
        style={{display:"flex",alignItems:"center",gap:5,borderRadius:999,fontFamily:"inherit",padding:big?"9px 15px":"7px 12px",cursor:"pointer",
          background:PAL.card,border:`2px solid ${PAL.gold}`,color:PAL.gold,fontWeight:700,fontSize:14,boxShadow:`0 3px 0 ${PAL.bg2}`}}>
        <span>{cur[1]} {cur[2]}</span><span style={{fontSize:10}}>▾</span>
      </button>
      {open&&<>
        <div onClick={()=>setOpen(false)} style={{position:"fixed",inset:0,zIndex:60}}/>
        <div style={{position:"absolute",top:"calc(100% + 8px)",left:0,zIndex:61,minWidth:150,borderRadius:14,padding:6,background:PAL.card,
          boxShadow:`0 0 0 2px ${PAL.gold}, 0 12px 28px rgba(0,0,0,.6)`}}>
          {LANGS.map(l=><button key={l[0]} onClick={()=>{ setOpen(false); if(l[0]!==lang) setLang(l[0]); }}
            style={{display:"flex",alignItems:"center",gap:10,width:"100%",border:"none",cursor:"pointer",fontFamily:"inherit",borderRadius:10,padding:"10px 12px",
              background:l[0]===lang?`${PAL.gold}26`:"transparent",color:l[0]===lang?PAL.gold:PAL.text,fontWeight:700,fontSize:15,textAlign:"left"}}>
            <span style={{fontSize:18}}>{l[1]}</span><span>{l[3]}</span>{l[0]===lang&&<span style={{marginLeft:"auto"}}>✓</span>}
          </button>)}
        </div></>}
    </div>
  );
}
function HomeScreen({ t, setSkin, launch, openHelp, lang, toggleLang, profile, openProfiles }){
  const wide = useWide();
  const openUni = (id)=>{ setSkin(id); launch("univers"); };
  const cubes = [
    { id:"monstro", img:HC_MONSTRO, sub:t.hcMonstroSub, color:"#2fd46b", onClick:()=>openUni("monstro") },
    { id:"classic", img:HC_CLASSIC, sub:t.hcClassicSub, color:"#2f7bff", onClick:()=>openUni("classic") },
    { id:"sudoku",  img:HC_SUDOKU,  sub:t.hcSudoSub,    color:"#ff2b2b", onClick:()=>openUni("sudoku") },
    { id:"illusion",img:HC_ILLUSION,sub:t.hcIllusionSub, color:"#ffd60a", btnText:"#3a2c00", onClick:()=>openUni("illusion") },
    { id:"chess3d", img:HC_CHESS3D, sub:t.hcChess3dSub,  color:"#22c7e8", btnText:"#06222a", onClick:()=>openUni("chesscube") },
    { id:"sudomono",img:HC_SUDOMONO,sub:t.hcSudomonoSub, color:"#ff4fb0", onClick:()=>openUni("sudomono") },
    { id:"sudocolor",img:HC_SUDOCOLOR,sub:t.hcSudocolorSub, color:"#9b4dde", onClick:()=>openUni("sudocolor") },
  ];
  const savoirs = [
    { id:"savants", img:HC_SAVANTS, sub:t.hcSavantsSub, color:"#a066ff", onClick:()=>launch("savants") },
    { id:"civi",    img:HC_CIVI,    sub:t.hcCiviSub,    color:"#ff8a1a", onClick:()=>launch("civi") },
  ];
  const discover = [
    { id:"tuto",      thumb:IMG_INTL(HC_TH_TUTO,t),      sub:t.hcTutoSub,      color:"#ffcf2b", btnText:"#3a2c00", onClick:()=>launch("tuto") },
    { id:"chrono",    thumb:IMG_INTL(HC_TH_CHRONO,t),    sub:t.hcChronoSub,    color:"#ff5a2b", onClick:()=>launch("hchrono") },
    { id:"splitrace", thumb:IMG_INTL(HC_TH_SPLITRACE,t), sub:t.hcSplitRaceSub, color:"#8a5cff", onClick:()=>launch("splitrace") },
    { id:"drills",    thumb:IMG_INTL(HC_TH_DRILLS,t),    sub:t.hcDrillSub,     color:"#ff3fa0", onClick:()=>launch("drills") },
  ];

  /* « Reprendre » : le dernier cube / contenu ouvert depuis l'accueil */
  const all = [...cubes,...savoirs,...discover];
  all.forEach(c=>{ const o=c.onClick; c.onClick=()=>{ try{ localStorage.setItem("rurucube_last_home",c.id); }catch(e){} o(); }; });
  const lastId = (()=>{ try{ return localStorage.getItem("rurucube_last_home"); }catch(e){ return null; } })();
  const last = all.find(c=>c.id===lastId);
  const resumeCard = last ? (
    <button onClick={last.onClick} style={{width:"100%",maxWidth:420,border:"none",padding:0,cursor:"pointer",background:"transparent",fontFamily:"inherit",marginTop:12}}>
      <div style={{display:"flex",alignItems:"center",gap:12,borderRadius:18,padding:"10px 14px 10px 10px",textAlign:"left",
        background:`linear-gradient(100deg,${last.color}55,${PAL.card} 70%)`,boxShadow:`0 0 0 2px ${last.color}, 0 8px 20px rgba(0,0,0,.45)`}}>
        <div style={{width:74,height:56,flexShrink:0,borderRadius:12,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.35)"}}>
          <img src={HOME_LOGOS[last.id]||last.thumb||last.img} alt="" draggable={false} style={{width:"100%",height:"100%",objectFit:"contain"}}/>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:shade(last.color,60)}}>▶ {t.hcResume}</div>
          <div style={{fontSize:17,fontWeight:700,color:PAL.text,lineHeight:1.15,marginTop:2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{(t.hcNames||{})[last.id]||last.id}</div>
          <div style={{fontSize:13,fontWeight:600,color:PAL.textDim,marginTop:2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{(last.sub||"").replace(/\n/g," ")}</div>
        </div>
        <span style={{fontSize:26,fontWeight:800,color:shade(last.color,40),flexShrink:0}}>›</span>
      </div>
    </button>
  ) : null;
  /* téléphone : petit logo au centre, langue à gauche, joueur à droite */
  const rail = (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:"100%",maxWidth:420,flexShrink:0}}>
      <div style={{width:"100%",display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",gap:8}}>
        <LangPicker lang={lang} setLang={toggleLang}/>
        <img src={RURU_LOGO} alt="RUR'U' — Chaque geste compte"
          style={{width:150,display:"block",filter:"drop-shadow(0 6px 16px rgba(0,0,0,.55))"}}/>
        <button onClick={openProfiles}
          style={{justifySelf:"end",display:"flex",alignItems:"center",gap:6,border:"none",cursor:"pointer",fontFamily:"inherit",maxWidth:"100%",
            borderRadius:999,padding:"7px 11px 7px 8px",background:PAL.card,
            boxShadow:`0 3px 0 ${PAL.bg2}, 0 0 0 2px ${PAL.gold}`}}>
          <span style={{fontSize:17,lineHeight:1}}>{profile.emoji}</span>
          <span style={{fontWeight:800,fontSize:13,color:PAL.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",minWidth:0}}>{profile.name}</span>
          <span style={{fontSize:12.5,color:PAL.textDim}}>▾</span>
        </button>
      </div>
      <InstallBanner t={t}/>
      {resumeCard}
    </div>
  );

  /* Grande bannière Tutos, en tête de l'accueil (même taille que le solveur) */
  const tutoCard = all.find(c=>c.id==="tuto");
  const TUTO_COLS = ["#ffd500","#ff3b30","#2f7bff","#2fd46b","#ff8a00","#ffffff","#2f7bff","#ffd500","#ff3b30"];
  const tutoBig = (
    <button onClick={tutoCard.onClick} aria-label={t.hcTutoBigTitle+" — "+t.hcTutoBigSub}
      style={{width:"100%",maxWidth:wide?620:420,marginTop:wide?22:16,padding:0,border:"none",cursor:"pointer",fontFamily:"inherit",
        borderRadius:22,aspectRatio:"2 / 1",display:"flex",flexDirection:"column",textAlign:"left",
        background:"radial-gradient(120% 90% at 85% 10%,#3a2a00 0%,#1a1406 45%,#0d0b07 100%)",
        boxShadow:"0 0 0 2px #ffcf2b, 0 10px 30px rgba(255,190,40,.28)",transition:"transform .12s"}}
      onPointerDown={e=>e.currentTarget.style.transform="scale(.97)"} onPointerUp={e=>e.currentTarget.style.transform=""} onPointerLeave={e=>e.currentTarget.style.transform=""}>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:wide?26:16,padding:wide?"18px 30px 0":"12px 18px 0"}}>
        <div aria-hidden="true" style={{flexShrink:0,width:wide?120:84,height:wide?120:84,padding:wide?7:5,borderRadius:wide?16:12,background:"#111",
          display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:wide?6:4,transform:"rotate(-10deg)",boxShadow:"0 0 26px rgba(255,207,43,.45)"}}>
          {TUTO_COLS.map((c,i)=><div key={i} style={{background:c,borderRadius:wide?7:5}}/>)}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:wide?60:38,fontWeight:900,lineHeight:.95,letterSpacing:1,color:"#ffcf2b",textShadow:"0 3px 0 #7a5600"}}>{t.hcTutoBigTitle}</div>
          <div style={{fontSize:wide?21:16,fontWeight:800,lineHeight:1.2,color:"#fff",marginTop:6}}>{t.hcTutoBigSub}</div>
          <div style={{fontSize:wide?15:12.5,fontWeight:600,lineHeight:1.3,color:"#e8dcb8",marginTop:4}}>{t.hcTutoBigLine}</div>
        </div>
      </div>
      <div style={{margin:wide?"0 24px 20px":"0 14px 14px",borderRadius:999,padding:wide?"14px 0":"10px 0",textAlign:"center",
        background:"linear-gradient(180deg,#ffe066,#ffc400)",boxShadow:"0 4px 0 #9a7200"}}>
        <span style={{fontWeight:900,fontSize:wide?22:17,letterSpacing:1,color:"#3a2c00"}}>{t.hcTutoBigBtn} ›</span>
      </div>
    </button>
  );

  /* Bannière du solveur de cube (l'image contient déjà le bouton « Consulter ») */
  const solveurBtn = (
    <button onClick={()=>launch("solveur")} aria-label={t.solveurTitle}
      style={{width:"100%",maxWidth:wide?620:420,marginTop:22,padding:0,border:"none",background:"transparent",cursor:"pointer",
        borderRadius:22,overflow:"hidden",boxShadow:"0 0 0 2px #2fd0ff66, 0 10px 30px rgba(20,140,255,.28)",transition:"transform .12s"}}
      onPointerDown={e=>e.currentTarget.style.transform="scale(.97)"} onPointerUp={e=>e.currentTarget.style.transform=""} onPointerLeave={e=>e.currentTarget.style.transform=""}>
      <img src={IMG_INTL(HC_SOLVEUR,t)} alt={t.solveurTitle} style={{display:"block",width:"100%",height:"auto"}}/>
    </button>
  );

  /* Bannière du correcteur de coin tourné (même format que le solveur) */
  const CORR_COLS = ["#ffd500","#ff3b30","#2f7bff","#2fd46b","#ff8a00","#ffffff","#2f7bff","#ffd500","#ff3b30"];
  const correcteurBtn = (
    <button onClick={()=>launch("correcteur")} aria-label={t.corrTitle}
      style={{width:"100%",maxWidth:wide?620:420,marginTop:18,padding:0,border:"none",cursor:"pointer",fontFamily:"inherit",
        borderRadius:22,aspectRatio:"2 / 1",display:"flex",flexDirection:"column",textAlign:"left",
        background:"radial-gradient(120% 100% at 15% 0%,#5a1a6e 0%,#2a0e3c 45%,#14081f 100%)",
        boxShadow:"0 0 0 2px #ff5ad966, 0 10px 30px rgba(200,40,255,.28)",transition:"transform .12s"}}
      onPointerDown={e=>e.currentTarget.style.transform="scale(.97)"} onPointerUp={e=>e.currentTarget.style.transform=""} onPointerLeave={e=>e.currentTarget.style.transform=""}>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:wide?24:14,padding:wide?"18px 28px 0":"12px 16px 0"}}>
        <div aria-hidden="true" style={{position:"relative",flexShrink:0,width:wide?116:80,height:wide?116:80,padding:wide?7:5,borderRadius:wide?16:12,background:"#111",
          display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:wide?6:4,transform:"rotate(8deg)",boxShadow:"0 0 24px rgba(255,90,217,.45)"}}>
          {CORR_COLS.map((c,i)=><div key={i} style={{background:c,borderRadius:wide?7:5,outline:i===2?"3px solid #ff5ad9":"none",outlineOffset:2}}/>)}
          <span style={{position:"absolute",right:wide?-16:-12,top:wide?-20:-16,fontSize:wide?40:30,fontWeight:900,color:"#ff5ad9",textShadow:"0 2px 6px rgba(0,0,0,.6)"}}>↻</span>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:wide?40:26,fontWeight:900,lineHeight:1,letterSpacing:.5,color:"#fff",textShadow:"0 3px 0 #6a1a7e"}}>{t.corrBig1}</div>
          <div style={{fontSize:wide?30:19,fontWeight:900,lineHeight:1.05,letterSpacing:.5,color:"#ff8be8",textShadow:"0 3px 0 #6a1a7e",marginTop:2}}>{t.corrBig2}</div>
          <div style={{fontSize:wide?15:12,fontWeight:700,lineHeight:1.3,color:"#f1dcff",marginTop:6}}>{t.corrSub}</div>
        </div>
      </div>
      <div style={{margin:wide?"0 24px 20px":"0 14px 14px",borderRadius:999,padding:wide?"14px 0":"10px 0",textAlign:"center",
        background:"linear-gradient(180deg,#ff8be8,#e03cc4)",boxShadow:"0 4px 0 #8a1a78"}}>
        <span style={{fontWeight:900,fontSize:wide?22:17,letterSpacing:1,color:"#fff"}}>{t.corrBtn} ›</span>
      </div>
    </button>
  );

  const mainFooter = (<>
      {solveurBtn}
      {correcteurBtn}
      {/* Boutique */}
      <a href="https://rurucube.com" target="_blank" rel="noopener noreferrer"
        style={{textDecoration:"none",width:"100%",marginTop:18}}>
        <div style={{display:"flex",alignItems:"center",gap:11,borderRadius:18,padding:"13px 12px",
          background:`linear-gradient(100deg,${PAL.dark},${PAL.card})`,
          boxShadow:`0 0 0 2px ${PAL.gold}, 0 8px 22px rgba(0,0,0,.42)`}}>
          <span style={{fontSize:30,flexShrink:0}}>🛒</span>
          <div style={{flex:1,minWidth:0,textAlign:"left"}}>
            <div style={{fontWeight:700,fontSize:15,color:PAL.text,lineHeight:1.25}}>{t.shopCardTitle}</div>
            <div style={{fontSize:12.5,color:PAL.textDim,fontWeight:500,marginTop:3,lineHeight:1.35}}>{t.hcShopText}</div>
          </div>
          <div style={{flexShrink:0,maxWidth:118,borderRadius:14,padding:"9px 10px",textAlign:"center",
            background:`linear-gradient(180deg,${shade(PAL.gold,40)},${PAL.gold})`,
            boxShadow:`0 4px 0 ${shade(PAL.gold,-70)}`}}>
            <span style={{fontWeight:800,fontSize:12.5,color:"#3a2a00",lineHeight:1.25}}>{t.hcShopBtn}</span>
          </div>
        </div>
      </a>


      <div style={{marginTop:16,display:"flex",alignItems:"center",gap:10,width:"100%"}}>
        <div style={{flex:1,height:1,background:`linear-gradient(90deg,transparent,${PAL.gold}44)`}}/>
        <div style={{fontSize:12.5,letterSpacing:2.5,fontWeight:700,color:`${PAL.gold}cc`,whiteSpace:"nowrap"}}>{t.hcTagline}</div>
        <div style={{flex:1,height:1,background:`linear-gradient(90deg,${PAL.gold}44,transparent)`}}/>
      </div>
  </>);

  /* ordinateur : cartes toutes de la même largeur, rangées centrées (pas de carte orpheline à gauche) */
  const CW = 250, GAP = 16;
  const deskRow = (cards, perRow)=>(
    <div className="stagger" style={{width:"100%",maxWidth:perRow*CW+(perRow-1)*GAP,display:"flex",flexWrap:"wrap",justifyContent:"center",gap:GAP}}>
      {cards.map((card,i)=><div key={i} style={{width:CW,display:"flex"}}>{card}</div>)}
    </div>);
  const cubeCard = c=><CubeCard key={c.id} img={c.img} art={HOME_ART[c.id]} logo={HOME_LOGOS[c.id]} faceId={c.id} sub={c.sub} color={c.color} cta={t.hcPlay} onClick={c.onClick} framed={c.framed} btnText={c.btnText} glow={c.glow}/>;
  const savoirCard = c=><CubeCard key={c.id} img={c.img} art={HOME_ART[c.id]} logo={HOME_LOGOS[c.id]} faceId={c.id} sub={c.sub} color={c.color} cta={t.hcConsult} onClick={c.onClick} framed={c.framed} btnText={c.btnText} glow={c.glow}/>;
  const trainCard = d=><CubeCard key={d.id} img={d.thumb} sub={d.sub} color={d.color} cta={t.hcConsult} onClick={d.onClick} btnText={d.btnText}/>;
  if(wide) return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"26px 28px 48px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {/* en-tête : logo au centre, langue et joueur de part et d'autre */}
      <div style={{width:"100%",maxWidth:1048,display:"flex",alignItems:"center",justifyContent:"space-between",gap:20}}>
        <LangPicker lang={lang} setLang={toggleLang} big/>
        <img src={RURU_LOGO} alt="RUR'U' — Chaque geste compte"
          style={{width:270,animation:"floaty 6s ease-in-out infinite",filter:"drop-shadow(0 8px 22px rgba(0,0,0,.55))"}}/>
        <button onClick={openProfiles}
          style={{display:"flex",alignItems:"center",gap:9,border:"none",cursor:"pointer",borderRadius:999,padding:"9px 16px 9px 11px",
            background:PAL.card,boxShadow:`0 3px 0 ${PAL.bg2}, 0 0 0 2px ${PAL.gold}`}}>
          <span style={{fontSize:20,lineHeight:1}}>{profile.emoji}</span>
          <span style={{fontWeight:800,fontSize:14,color:PAL.text}}>{profile.name}</span>
          <span style={{fontSize:12.5,color:PAL.textDim,fontWeight:700}}>{t.changePlayer}</span>
        </button>
      </div>
      <InstallBanner t={t}/>
      {resumeCard}
      {tutoBig}
      <div style={{width:"100%",maxWidth:1048,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <HomeLabel>{t.hcChooseCube}</HomeLabel>
        {deskRow(cubes.map(cubeCard), 3)}
        <HomeLabel>{t.hcDiscover}</HomeLabel>
        {deskRow(savoirs.map(savoirCard), 2)}
        <HomeLabel>{t.hcTraining}</HomeLabel>
        {deskRow(discover.map(trainCard), 4)}
        <div style={{width:"100%",maxWidth:4*CW+3*GAP,display:"flex",flexDirection:"column",alignItems:"center"}}>{mainFooter}</div>
      </div>
    </div>
  );

  const main = (
    <div style={{width:"100%",maxWidth:wide?800:420,display:"flex",flexDirection:"column",alignItems:"center"}}>
      {tutoBig}
      {/* Les cubes */}
      <HomeLabel>{t.hcChooseCube}</HomeLabel>
      <div className="stagger" style={{width:"100%",display:"grid",
        gridTemplateColumns:wide?"1fr 1fr 1fr 1fr":(cubes.length>3?"1fr 1fr":"1fr 1fr 1fr"),gap:10,alignItems:"stretch"}}>
        {cubes.map((c,i)=>{
          const card = <CubeCard key={c.id} img={c.img} art={HOME_ART[c.id]} logo={HOME_LOGOS[c.id]} faceId={c.id} sub={c.sub} color={c.color} cta={t.hcPlay} onClick={c.onClick} framed={c.framed} btnText={c.btnText} glow={c.glow}/>;
          const cols = wide?4:2;
          const alone = i===cubes.length-1 && cubes.length%cols===1;   /* dernière carte seule : centrée */
          return alone
            ? <div key={c.id} style={{gridColumn:"1 / -1",display:"flex",justifyContent:"center"}}>
                <div style={{width:`calc((100% - ${(cols-1)*10}px) / ${cols})`,display:"flex"}}>{card}</div>
              </div>
            : card;
        })}
      </div>

      {/* Découvrir */}
      <HomeLabel>{t.hcDiscover}</HomeLabel>
      <div style={{width:"100%",display:"grid",gridTemplateColumns:wide?"repeat(2,calc((100% - 30px) / 4))":"1fr 1fr",justifyContent:"center",
        gap:10,alignItems:"stretch",marginBottom:12}}>
        {savoirs.map(c=>(
          <CubeCard key={c.id} img={c.img} art={HOME_ART[c.id]} logo={HOME_LOGOS[c.id]} faceId={c.id} sub={c.sub} color={c.color} cta={t.hcConsult} onClick={c.onClick} framed={c.framed} btnText={c.btnText} glow={c.glow}/>
        ))}
      </div>

      <HomeLabel>{t.hcTraining}</HomeLabel>
      <div style={{width:"100%",display:"grid",gridTemplateColumns:wide?"1fr 1fr 1fr 1fr":"1fr 1fr",
        gap:10,alignItems:"stretch"}}>
        {discover.map((d,i)=>{
          const card = <CubeCard key={d.id} img={d.thumb} sub={d.sub} color={d.color} cta={t.hcConsult} onClick={d.onClick} btnText={d.btnText}/>;
          const cols = wide?4:2;
          const alone = i===discover.length-1 && discover.length%cols===1;   /* dernière carte seule : centrée */
          return alone
            ? <div key={d.id} style={{gridColumn:"1 / -1",display:"flex",justifyContent:"center"}}>
                <div style={{width:`calc((100% - ${(cols-1)*10}px) / ${cols})`,display:"flex"}}>{card}</div>
              </div>
            : card;
        })}
      </div>

      {mainFooter}
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"18px 14px 40px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {rail}{main}
    </div>
  );
}

/* Solveur de cube 3×3 : page autonome public/solveur.html affichée dans l'appli */
function SolveurScreen({ onBack, t }){
  return (
    <div style={{position:"fixed",inset:0,zIndex:5,display:"flex",flexDirection:"column",background:"#1a1a1a"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"calc(env(safe-area-inset-top, 0px) + 8px) 12px 8px",background:"#000"}}>
        <button onClick={onBack}
          style={{border:"none",cursor:"pointer",borderRadius:999,padding:"8px 14px",fontWeight:800,fontSize:14,
            background:"linear-gradient(180deg,#5fe0ff,#1fb6ff)",color:"#04263a",boxShadow:"0 3px 0 #0b6f9e"}}>{t.menu}</button>
        <div style={{fontWeight:800,fontSize:16,color:"#7fe3ff",letterSpacing:.5}}>🧩 {t.solveurTitle}</div>
      </div>
      <iframe src={"solveur.html?lang="+LANG_OF(t)} title={t.solveurTitle} style={{flex:1,width:"100%",border:"none",display:"block"}}/>
    </div>
  );
}

/* Correcteur de coin tourné : page autonome public/correcteur.html */
function CorrecteurScreen({ onBack, t }){
  return (
    <div style={{position:"fixed",inset:0,zIndex:5,display:"flex",flexDirection:"column",background:"#1a1a1a"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"calc(env(safe-area-inset-top, 0px) + 8px) 12px 8px",background:"#000"}}>
        <button onClick={onBack}
          style={{border:"none",cursor:"pointer",borderRadius:999,padding:"8px 14px",fontWeight:800,fontSize:14,
            background:"linear-gradient(180deg,#ff8be8,#e03cc4)",color:"#fff",boxShadow:"0 3px 0 #8a1a78"}}>{t.menu}</button>
        <div style={{fontWeight:800,fontSize:16,color:"#ff8be8",letterSpacing:.5}}>↻ {t.corrTitle}</div>
      </div>
      <iframe src={"correcteur.html?lang="+LANG_OF(t)} title={t.corrTitle} allow="camera" style={{flex:1,width:"100%",border:"none",display:"block"}}/>
    </div>
  );
}

/* Tuile de mode « bois » — visuel + titre traduit + chevron (univers Classique) */
function WoodModeTile({ art, banner, title, sub, onClick, compact, badge }){
  const [p,setP] = useState(false);
  const ink   = shade(banner,-150);
  const frame = "#16365e";
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{width:"100%",border:"none",padding:0,cursor:"pointer",background:"transparent",
        transform:p?"translateY(3px)":"none",transition:"transform .12s"}}>
      <div style={{display:"flex",flexDirection:compact?"column":"row",alignItems:"stretch",borderRadius:20,overflow:"hidden",position:"relative",height:compact?"100%":undefined,
        background:`linear-gradient(180deg,${shade(banner,18)},${banner} 45%,${shade(banner,-22)})`,
        boxShadow:`0 0 0 3px ${frame}, 0 5px 0 ${shade(banner,-70)}, 0 9px 20px rgba(0,0,0,.35)`}}>
        {badge&&compact&&<UniBadge {...badge}/>}
        <img src={art} alt="" draggable={false}
          style={compact?{width:"100%",height:"auto",display:"block"}:{width:"37%",maxWidth:150,objectFit:"cover",display:"block",flexShrink:0}}/>

        {!compact&&<div style={{width:2,margin:"14px 0",background:`${ink}44`,borderRadius:2,flexShrink:0}}/>}

        <div style={{flex:1,minWidth:0,textAlign:"left",padding:compact?"9px 10px 11px":"10px 6px 10px 11px",
          display:"flex",flexDirection:"column",justifyContent:compact?"flex-start":"center"}}>
          <div style={{fontWeight:800,fontSize:compact?16:21,letterSpacing:.4,lineHeight:1.05,color:ink,
            textShadow:`0 1px 0 ${shade(banner,60)}99`}}>{title}</div>
          <div style={{fontWeight:600,fontSize:compact?12.5:13.5,lineHeight:1.25,marginTop:4,color:ink}}>{sub}</div>
          {badge&&!compact&&<UniBadge {...badge} inline/>}
        </div>

        {!compact&&<div style={{flexShrink:0,display:"flex",alignItems:"center",padding:"0 12px 0 4px"}}>
          <span style={{width:30,height:30,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",
            border:`3px solid ${frame}`,background:shade(banner,25),
            color:frame,fontSize:17,fontWeight:800,lineHeight:1,paddingBottom:2}}>›</span>
        </div>}
      </div>
    </button>
  );
}

/* Tuile de mode « Monstro » — visuel monstre + dégradé pastel + cadre marine */
/* petite pastille en coin de tuile : record du joueur, ou « Nouveau » */
function UniBadge({ text, gold, inline }){
  return <span style={{...(inline?{alignSelf:"flex-start",marginTop:6,display:"inline-block"}:{position:"absolute",top:7,right:7,zIndex:2}),fontSize:12,fontWeight:800,borderRadius:999,padding:"3px 8px",
    background:gold?"#ffd23f":"#ffffff",color:"#1a1228",boxShadow:"0 2px 6px rgba(0,0,0,.35)",whiteSpace:"nowrap"}}>{text}</span>;
}
function MonstroModeTile({ art, from, to, arrow, title, sub, onClick, compact, badge }){
  const [p,setP] = useState(false);
  const ink = "#132a4d";
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{width:"100%",border:"none",padding:0,cursor:"pointer",background:"transparent",
        transform:p?"translateY(3px)":"none",transition:"transform .12s"}}>
      <div style={{display:"flex",flexDirection:compact?"column":"row",alignItems:"stretch",borderRadius:22,overflow:"hidden",position:"relative",height:compact?"100%":undefined,
        background:`linear-gradient(${compact?180:90}deg,${from},${to})`,
        boxShadow:`0 0 0 3px ${ink}, 0 5px 0 #0d1e38, 0 8px 18px rgba(0,0,0,.22)`}}>
        {badge&&compact&&<UniBadge {...badge}/>}
        <img src={art} alt="" draggable={false}
          style={compact?{width:"100%",height:"auto",display:"block"}:{width:"33%",maxWidth:132,objectFit:"cover",display:"block",flexShrink:0}}/>

        <div style={{flex:1,minWidth:0,textAlign:"left",padding:compact?"9px 10px 11px":"12px 4px 12px 14px",
          display:"flex",flexDirection:"column",justifyContent:compact?"flex-start":"center"}}>
          <div style={{fontWeight:800,fontSize:compact?16:20,letterSpacing:.3,lineHeight:1.05,color:ink}}>{title}</div>
          <div style={{fontWeight:600,fontSize:compact?12.5:13.5,lineHeight:1.25,marginTop:4,color:"#1d3558"}}>{sub}</div>
          {badge&&!compact&&<UniBadge {...badge} inline/>}
        </div>

        {!compact&&<div style={{flexShrink:0,display:"flex",alignItems:"center",padding:"0 16px 0 6px",
          fontSize:26,fontWeight:800,color:arrow,lineHeight:1}}>›</div>}
      </div>
    </button>
  );
}

/* Carte « Comment jouer ? » de l'univers Monstro */
function MonstroHelpCard({ art, title, sub, onClick }){
  const [p,setP] = useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{width:"100%",maxWidth:380,border:"none",padding:0,cursor:"pointer",background:"transparent",
        marginBottom:4,transform:p?"translateY(3px)":"none",transition:"transform .12s"}}>
      <div style={{display:"flex",alignItems:"stretch",borderRadius:22,overflow:"hidden",
        background:"linear-gradient(90deg,#cfe8fd,#e2f2fe)",
        boxShadow:`0 0 0 3px #132a4d, 0 5px 0 #0d1e38, 0 8px 18px rgba(0,0,0,.2)`}}>
        <img src={art} alt="" draggable={false}
          style={{width:"33%",maxWidth:132,objectFit:"cover",display:"block",flexShrink:0}}/>
        <div style={{flex:1,minWidth:0,textAlign:"left",padding:"12px 4px 12px 14px",
          display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <div style={{fontWeight:800,fontSize:19,lineHeight:1.1,color:"#132a4d"}}>{title}</div>
          <div style={{fontWeight:600,fontSize:12.5,lineHeight:1.25,marginTop:4,color:"#2a4570"}}>{sub}</div>
        </div>
        <div style={{flexShrink:0,display:"flex",alignItems:"center",padding:"0 16px 0 6px",
          fontSize:26,fontWeight:800,color:"#1d5fbf",lineHeight:1}}>›</div>
      </div>
    </button>
  );
}

/* Tuile de mode « Sudocube » — visuel néon sur fond noir + halo coloré */
function SudoModeTile({ art, glow, title, sub, onClick, compact, badge }){
  const [p,setP] = useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{width:"100%",border:"none",padding:0,cursor:"pointer",background:"transparent",
        transform:p?"translateY(3px)":"none",transition:"transform .12s"}}>
      <div style={{display:"flex",flexDirection:compact?"column":"row",alignItems:"stretch",borderRadius:22,overflow:"hidden",position:"relative",height:compact?"100%":undefined,
        background:`linear-gradient(${compact?170:100}deg,${glow}40,#1c1745 52%,#161236)`,
        boxShadow:`0 0 0 2px ${glow}, 0 0 14px ${glow}88, 0 0 26px ${glow}44, inset 0 0 22px ${glow}22`}}>
        {badge&&compact&&<UniBadge {...badge}/>}
        <img src={art} alt="" draggable={false}
          style={compact?{width:"100%",height:"auto",display:"block"}:{width:"38%",maxWidth:152,objectFit:"cover",display:"block",flexShrink:0}}/>

        {!compact&&<div style={{width:2,margin:"16px 0",background:glow,borderRadius:2,flexShrink:0,
          boxShadow:`0 0 8px ${glow}`}}/>}

        <div style={{flex:1,minWidth:0,textAlign:"left",padding:compact?"9px 10px 11px":"12px 4px 12px 13px",
          display:"flex",flexDirection:"column",justifyContent:compact?"flex-start":"center"}}>
          <div style={{fontWeight:800,fontSize:compact?16:20,letterSpacing:.4,lineHeight:1.05,color:glow,
            textShadow:`0 0 10px ${glow}99, 0 2px 3px rgba(0,0,0,.9)`}}>{title}</div>
          <div style={{fontWeight:600,fontSize:compact?12.5:13.5,lineHeight:1.25,marginTop:5,color:"#ffffff"}}>{sub}</div>
          {badge&&!compact&&<UniBadge {...badge} inline/>}
        </div>

        {!compact&&<div style={{flexShrink:0,display:"flex",alignItems:"center",padding:"0 15px 0 6px",
          fontSize:26,fontWeight:800,color:glow,lineHeight:1,textShadow:`0 0 10px ${glow}`}}>›</div>}
      </div>
    </button>
  );
}

/* ═══ PROGRESSION — un tableau par univers ══════════════════════ */
function ProgressScreen({ t, skin, onBack, launch }){
  const wide = useWide();
  const W = wide?820:420;
  const [onglet,setOnglet] = useState("moi");
  const data = loadS();
  const sd = data[skin] || {};
  const profils = listProfiles();
  const moiId = currentProfile().id;
  const neon = skin==="sudoku", wood = skin==="classic", paper = skin==="monstro";
  const c = SKINS[skin].color;

  const theme = paper
    ? { bg:"linear-gradient(180deg,#f4faff 0%,#e4f1fd 55%,#d9eafa 100%)", card:"#ffffff",
        ring:"#132a4d", ink:"#132a4d", dim:"#4a6a96", ring2:"#c4d6e8" }
    : wood
    ? { bg:"linear-gradient(180deg,#fdf6e7 0%,#f5e4c3 100%)", card:"#fffaf0",
        ring:"#c69c6d", ink:"#4a3418", dim:"#8a6539", ring2:"#e6d3b0" }
    : neon
    ? { bg:SUDO_BG, card:"#1c1745",
        ring:SKINS.sudoku.color, ink:"#ffffff", dim:"#b3aee0", ring2:"#3a3380" }
    : { bg:`radial-gradient(120% 80% at 50% 0%,${PAL.bg2},${PAL.dark} 75%)`, card:PAL.card,
        ring:PAL.gold, ink:PAL.text, dim:PAL.textDim, ring2:PAL.cardHi };

  const uniLabel = { classic:t.speedFace, monstro:t.monstro, sudoku:t.sudo, illusion:t.illusion, sudomono:t.sudomono, chesscube:t.chesscube, sudocolor:t.sudocolor }[skin] || "";

  const modes = FULL_SOLVE.includes(skin) ? [
    { key:"chrono",    icon:"🧩", label:t.chrono,        color:PAL.purple, go:"chrono" },
    { key:"chronorev", icon:"⏳", label:t.revChronoTile, color:PAL.orange, go:"chronorev" },
    { key:"duelsolve", icon:"⚔️", label:t.duel,          color:PAL.green,  go:"duelsolve" },
    { key:"cube3d",    icon:"👆", label:t.cube3dTile,    color:SKINS[skin].color, go:skin==="chesscube"?"chess3d":skin==="sudocolor"?"scol3d":"sudo3d" },
  ] : [
    { key:"challenge", icon:"🎯", label:t.faceTile,    color:PAL.gold,   go:"face" },
    { key:"reverse",   icon:"⏳", label:t.reverseTile, color:PAL.orange, go:"reverse" },
    { key:"blind",     icon:"🙈", label:t.blind,       color:PAL.blue,   go:"blind" },
    { key:"chrono",    icon:"🧩", label:t.chrono,      color:PAL.purple, go:"chrono" },
    { key:"motifs",    icon:"🔤", label:t.motifs,      color:PAL.pink,   go:"motifs" },
    { key:"duel",      icon:"⚔️", label:t.duel,        color:PAL.green,  go:"duel" },
    { key:"duelsolve", icon:"🏆", label:t.duelSolveTile, color:"#14b8a6", go:"duelsolve" },
    { key:"cube3d",    icon:"👆", label:t.cube3dTile,  color:"#3cc4b4",  go:"cube3d" },
    { key:"daily",     icon:"🗓️", label:t.daily,       color:PAL.green,  go:"daily" },
  ];

  const rows = modes.map(m=>{
    const st = sd[m.key] || {};
    const sess = st.sessions || [];
    const last5 = sess.slice(-5);
    const avg = last5.length ? Math.round(last5.reduce((a,s)=>a+s.time,0)/last5.length) : null;
    return { ...m, best:st.best ?? null, games:st.games || 0, wins:st.wins ?? null, avg, sess };
  });

  const totalGames = rows.reduce((a,r)=>a+r.games,0);
  const played = rows.filter(r=>r.games>0).length;
  const bestAll = rows.reduce((a,r)=>(r.best!=null&&(a==null||r.best<a))?r.best:a, null);

  const Stat = ({ label, value, accent })=>(
    <div style={{flex:1,minWidth:0,background:theme.card,borderRadius:16,padding:"12px 8px",textAlign:"center",
      boxShadow:`0 0 0 2px ${theme.ring2}`}}>
      <div style={{fontSize:19,fontWeight:800,color:accent||theme.ink,lineHeight:1.1}}>{value}</div>
      <div style={{fontSize:12,fontWeight:600,color:theme.dim,marginTop:4}}>{label}</div>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"18px 14px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",background:theme.bg}}/>

      <Header onBack={onBack} t={t} tone={paper?"paper":(wood?"wood":(neon?"neon":undefined))} color={theme.ink} bg={paper?"#ffffff":(wood?"#fbeed8":undefined)}
        border={paper?"#2a4570":(wood?"#c69c6d":undefined)} shadow={paper?"#2a4570":(wood?"#8a6539":undefined)}
        title={t.progressTitle} sub={uniLabel} maxWidth={W} mb={16}/>

      {/* Résumé */}
      {onglet==="moi"&&(
      <div style={{width:"100%",maxWidth:W,display:"flex",gap:9,marginBottom:16}}>
        <Stat label={t.progGames}  value={totalGames}/>
        <Stat label={t.progModes}  value={`${played}/${rows.length}`}/>
        <Stat label={t.progBest}   value={fmt(bestAll)} accent={c}/>
      </div>
      )}

      {/* Onglets Moi / Famille */}
      {profils.length>1&&(
        <div style={{width:"100%",maxWidth:W,display:"flex",gap:8,marginBottom:14,
          background:theme.card,borderRadius:16,padding:5,boxShadow:`0 0 0 2px ${theme.ring2}`}}>
          {[{k:"moi",l:t.tabMe},{k:"famille",l:t.tabFamily}].map(o=>(
            <button key={o.k} onClick={()=>setOnglet(o.k)}
              style={{flex:1,border:"none",cursor:"pointer",borderRadius:12,padding:"10px 6px",
                fontWeight:800,fontSize:13.5,fontFamily:"inherit",
                background:onglet===o.k?c:"transparent",
                color:onglet===o.k?(neon?"#fff":"#ffffff"):theme.dim}}>{o.l}</button>
          ))}
        </div>
      )}

      {onglet==="famille"&&profils.length>1&&(
        <div className="stagger" style={{width:"100%",maxWidth:W,display:wide?"grid":"flex",gridTemplateColumns:wide?"1fr 1fr":undefined,flexDirection:wide?undefined:"column",gap:11}}>
          {rows.map(r=>{
            const classement = profils
              .map(p=>({ id:p.id, name:p.name, emoji:p.emoji,
                         best:((p.data||{})[skin]||{})[r.key]?.best ?? null }))
              .filter(x=>x.best!=null)
              .sort((a,b)=>a.best-b.best);
            return (
              <div key={r.key} style={{background:theme.card,borderRadius:18,padding:"13px 14px",
                boxShadow:`0 0 0 2px ${classement.length?r.color:theme.ring2}, 0 4px 12px rgba(0,0,0,.12)`}}>
                <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:classement.length?10:0}}>
                  <span style={{fontSize:17}}>{r.icon}</span>
                  <span style={{fontWeight:800,fontSize:14.5,color:theme.ink}}>{r.label}</span>
                </div>
                {classement.length===0
                  ? <div style={{fontSize:12,color:theme.dim,fontWeight:600}}>{t.famNobody}</div>
                  : <div style={{display:"flex",flexDirection:"column",gap:7}}>
                      {classement.map((x,i)=>(
                        <div key={x.id} style={{display:"flex",alignItems:"center",gap:9,
                          borderRadius:12,padding:"7px 9px",
                          background:x.id===moiId?`${r.color}1f`:"transparent",
                          boxShadow:x.id===moiId?`0 0 0 1.5px ${r.color}66`:"none"}}>
                          <span style={{fontSize:15,width:22,textAlign:"center",flexShrink:0}}>
                            {i===0?"👑":`${i+1}.`}
                          </span>
                          <span style={{fontSize:17,flexShrink:0}}>{x.emoji}</span>
                          <span style={{flex:1,minWidth:0,fontWeight:700,fontSize:13,color:theme.ink,
                            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.name}</span>
                          <span style={{fontWeight:800,fontSize:14,color:i===0?r.color:theme.ink,flexShrink:0}}>{fmt(x.best)}</span>
                        </div>
                      ))}
                    </div>}
              </div>
            );
          })}
        </div>
      )}

      {/* Une ligne par mode */}
      {onglet==="moi"&&(
      <div className="stagger" style={{width:"100%",maxWidth:W,display:wide?"grid":"flex",gridTemplateColumns:wide?"1fr 1fr":undefined,flexDirection:wide?undefined:"column",gap:11}}>
        {rows.map(r=>{
          const vide = r.games===0;
          return (
            <button key={r.key} onClick={()=>launch(r.go)}
              style={{border:"none",padding:0,cursor:"pointer",background:"transparent",width:"100%"}}>
              <div style={{background:theme.card,borderRadius:18,padding:"13px 14px",textAlign:"left",
                opacity:vide?.62:1,boxShadow:`0 0 0 2px ${vide?theme.ring2:r.color}, 0 4px 12px rgba(0,0,0,.14)`}}>

                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{width:38,height:38,flexShrink:0,borderRadius:12,display:"flex",
                    alignItems:"center",justifyContent:"center",fontSize:19,
                    background:`${r.color}22`,boxShadow:`0 0 0 1.5px ${r.color}66`}}>{r.icon}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:800,fontSize:14.5,color:theme.ink,lineHeight:1.15}}>{r.label}</div>
                    <div style={{fontSize:12.5,color:theme.dim,fontWeight:600,marginTop:2}}>
                      {vide
                        ? t.progNever
                        : `${r.games} ${r.games>1?t.progPlays:t.progPlay}${r.wins!=null?` · ${r.wins} ${r.wins>1?t.progWins:t.progWin}`:""}`}
                    </div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontSize:17,fontWeight:800,color:vide?theme.dim:r.color,lineHeight:1}}>{fmt(r.best)}</div>
                    <div style={{fontSize:12.5,color:theme.dim,fontWeight:600,marginTop:3}}>{t.record}</div>
                  </div>
                </div>

                {!vide&&(
                  <div style={{display:"flex",alignItems:"flex-end",gap:12,marginTop:11}}>
                    <div style={{fontSize:12.5,color:theme.dim,fontWeight:600,flexShrink:0}}>
                      {t.progAvg} <b style={{color:theme.ink,fontSize:12.5}}>{fmt(r.avg)}</b>
                    </div>
                    <Sparkline sess={r.sess} color={r.color} dim={theme.ring2}/>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
      )}

      <div style={{fontSize:12.5,color:theme.dim,fontWeight:600,marginTop:18,textAlign:"center",maxWidth:340,lineHeight:1.5}}>
        {onglet==="famille"?t.famFoot:t.progFoot}
      </div>
    </div>
  );
}

/* Mini-courbe des 10 dernières parties (plus c'est bas, plus c'est rapide) */
function Sparkline({ sess, color, dim }){
  const pts = (sess||[]).slice(-10).map(s=>s.time);
  if(pts.length<2) return <div style={{flex:1}}/>;
  const min=Math.min(...pts), max=Math.max(...pts), span=Math.max(1,max-min);
  const W=150, H=26;
  const d = pts.map((v,i)=>{
    const x = (i/(pts.length-1))*W;
    const y = H - ((max-v)/span)*(H-4) - 2;
    return `${i?"L":"M"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{flex:1,height:26,minWidth:0}}>
      <line x1="0" y1={H-2} x2={W} y2={H-2} stroke={dim} strokeWidth="1"/>
      <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

/* ═══ HABILLAGE DES PAGES DE JEU ════════════════════════════════
   Un même jeu de composants pour les trois univers ; seule la
   palette change. Les valeurs sont relevées sur les maquettes.
   ═══════════════════════════════════════════════════════════════ */
const OBJ_EMOJI = ["🐌","🚶","🏃","⚡"];

const SKIN_UI = {
  /* Classique — crème, or, brun */
  classic:{
    plaque1:"#fefae4", plaque2:"#fdf0b0",
    plaqueRing:"inset 0 2px 0 #fffdf2, 0 0 0 3px #fdf6cf, 0 6px 18px rgba(190,150,60,.28)",
    ink:"#3f2308", ink2:"#7a5a33", ink3:"#a98a5c",
    carte:"#fff6e0", carte2:"#f9ebcf", bord:"#f0d9a4",
    carteOmbre:"0 0 0 1.5px #f0d9a4, 0 3px 8px rgba(190,150,60,.16)",
    btnHaut:"#ffe270", btnMil:"#fccb2f", btnBas:"#f4a91d",
    btnBord:"#e3b95f", btnBordBas:"#c47f10", btnRelief:"#a8690a", btnInk:"#3f2308",
    accent:"#f4a91d",
    objOn1:"#ffe98d", objOn2:"#fccb2f", objRing:"#f4a91d",
    statCols:["#e08c17","#1e9e4a","#d93a2b"],
    panel1:"#2c2050", panel2:"#1b1338", panelRing:"#3e2a69",
    panelIco:"#ffffff", panelSub:"#b3a8cf", badge:"#181430", chart:"#fccb2f",
  },
  /* Monstro — blanc, bleu, marine */
  monstro:{
    plaque1:"#ffffff", plaque2:"#eaf3fd",
    plaqueRing:"inset 0 2px 0 #ffffff, 0 0 0 3px #132a4d, 0 6px 18px rgba(19,42,77,.22)",
    ink:"#132a4d", ink2:"#4a6a96", ink3:"#8aa2bd",
    carte:"#ffffff", carte2:"#eaf3fd", bord:"#c4d6e8",
    carteOmbre:"0 0 0 2px #132a4d, 0 3px 8px rgba(19,42,77,.14)",
    btnHaut:"#7cbaf5", btnMil:"#3b8fe8", btnBas:"#1f6fcf",
    btnBord:"#2a4570", btnBordBas:"#132a4d", btnRelief:"#0c1c36", btnInk:"#ffffff",
    accent:"#2f7fd8",
    objOn1:"#9fd6ff", objOn2:"#3b8fe8", objRing:"#132a4d",
    statCols:["#e08c17","#1e9e4a","#d93a2b"],
    panel1:"#1b2c5e", panel2:"#101c47", panelRing:"#2a4570",
    panelIco:"#ffffff", panelSub:"#a9bcdd", badge:"#0c1734", chart:"#ffcf3f",
  },
  /* Illusion — violet profond, halo mauve */
  illusion:{
    plaque1:"#ffffff", plaque2:"#e8e8ea",
    plaqueRing:"inset 0 2px 0 #ffffff, 0 0 0 3px #ffffff, 0 0 22px rgba(255,255,255,.25), 0 6px 18px rgba(0,0,0,.6)",
    ink:"#0d0d0d", ink2:"#5b6270", ink3:"#8a8a8f", pageInk:"#ffffff", pageInk2:"#b0b0b6",
    carte:"#ffffff", carte2:"#efeff1", bord:"#ffffff",
    carteOmbre:"0 0 0 2px #ffffff, 0 4px 12px rgba(0,0,0,.5)",
    btnHaut:"#ffffff", btnMil:"#ededf0", btnBas:"#d7d7dc",
    btnBord:"#ffffff", btnBordBas:"#9a9aa2", btnRelief:"#6a6a72", btnInk:"#0d0d0d",
    accent:"#ffffff",
    objOn1:"#ffffff", objOn2:"#d7d7dc", objRing:"#ffffff",
    statCols:["#0d0d0d","#0d0d0d","#0d0d0d"],
    panel1:"#1a1a1c", panel2:"#000000", panelRing:"#3a3a40",
    panelIco:"#ffffff", panelSub:"#b0b0b6", badge:"#000000", chart:"#ffffff",
  },
  /* Sudocube — indigo et couleurs vives */
  sudoku:{
    plaque1:"#221c52", plaque2:"#100c2c",
    plaqueRing:"inset 0 1px 0 #38b6ff33, 0 0 0 2px #38b6ff, 0 0 22px #38b6ff66, 0 6px 18px rgba(0,0,0,.6)",
    ink:"#ffffff", ink2:"#c9c4f2", ink3:"#8f89c4",
    carte:"#1c1745", carte2:"#251f58", bord:"#3a3380",
    carteOmbre:"0 0 0 1.5px #38b6ff, 0 0 12px #38b6ff44",
    btnHaut:"#ffe46b", btnMil:"#ffc61a", btnBas:"#f29a0c",
    btnBord:"#38b6ff", btnBordBas:"#1f5fa8", btnRelief:"#123a6b", btnInk:"#2a1c00",
    accent:"#38b6ff",
    objOn1:"#8fd3ff", objOn2:"#38b6ff", objRing:"#38b6ff",
    statCols:["#ffc63a","#3ddc84","#ff5e5e"],
    panel1:"#1c1745", panel2:"#0c0a24", panelRing:"#3a3380",
    panelIco:"#251f58", panelSub:"#b3aee0", badge:"#251f58", chart:"#ffc61a",
  },
};

/* Le chrono sur sa plaque */
function ClTimer({ th, valeur, sousTitre }){
  const [n, dec] = String(valeur).replace("s","").split(".");
  return (
    <div style={{width:"100%",maxWidth:400,display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
      <div style={{width:"100%",maxWidth:300,borderRadius:26,padding:"14px 10px 16px",textAlign:"center",
        background:`linear-gradient(180deg,${th.plaque1},${th.plaque2})`,
        boxShadow:th.plaqueRing}}>
        <div style={{fontWeight:700,fontSize:46,lineHeight:1,color:th.ink,
          fontVariantNumeric:"tabular-nums",letterSpacing:-1,whiteSpace:"nowrap"}}>
          {n}<span style={{opacity:.9}}>{dec!==undefined?`.${dec}`:""}</span>
          <span style={{fontSize:24,marginLeft:2,color:th.ink2}}>s</span>
        </div>
      </div>
      {sousTitre&&(
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:9,whiteSpace:"nowrap"}}>
          <span style={{color:th.accent,fontWeight:800,fontSize:15}}>»</span>
          <span style={{fontWeight:700,fontSize:15,color:th.pageInk2||th.ink2}}>{sousTitre}</span>
          <span style={{color:th.accent,fontWeight:800,fontSize:15}}>«</span>
        </div>
      )}
    </div>
  );
}

/* Gros bouton principal */
function ClBigBtn({ th, onClick, icon, children }){
  const [p,setP] = useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{width:"100%",maxWidth:360,border:"none",cursor:"pointer",borderRadius:999,
        padding:"5px",background:`linear-gradient(180deg,${th.btnBord},${th.btnBordBas})`,
        transform:p?"translateY(3px)":"none",transition:"transform .1s",
        boxShadow:p?`0 2px 0 ${th.btnRelief}`:`0 6px 0 ${th.btnRelief}, 0 10px 20px ${th.accent}44`}}>
      <span style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,
        borderRadius:999,padding:"16px 14px",
        background:`linear-gradient(180deg,${th.btnHaut},${th.btnMil} 55%,${th.btnBas})`,
        boxShadow:"inset 0 2px 0 rgba(255,255,255,.5)"}}>
        {icon&&<span style={{fontSize:27,lineHeight:1}}>{icon}</span>}
        <span style={{fontWeight:800,fontSize:22,letterSpacing:.5,color:th.btnInk}}>{children}</span>
      </span>
    </button>
  );
}

/* Les trois cartes de statistiques */
function ClStats({ th, t, stats }){
  const items = [
    { ico:"🏆", val:fmt(stats.best), lab:t.record },
    { ico:"📊", val:stats.games||0,  lab:t.games },
    { ico:"🔥", val:stats.streak||0, lab:t.streak },
  ];
  return (
    <div style={{width:"100%",maxWidth:400,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:20}}>
      {items.map((s,i)=>(
        <div key={i} style={{background:th.carte,borderRadius:18,padding:"11px 6px 12px",
          display:"flex",alignItems:"center",justifyContent:"center",gap:7,boxShadow:th.carteOmbre}}>
          <span style={{fontSize:24,lineHeight:1,flexShrink:0,color:th.statCols[i]}}>{s.ico}</span>
          <span style={{minWidth:0}}>
            <span style={{display:"block",fontWeight:800,fontSize:19,color:th.statCols[i],lineHeight:1.05,
              fontVariantNumeric:"tabular-nums"}}>{s.val}</span>
            <span style={{display:"block",fontSize:12.5,fontWeight:700,color:th.ink2,marginTop:2}}>{s.lab}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* Le chemin des objectifs */
function ClObjectifs({ th, t, stats }){
  const objTimes = [60000,45000,30000,15000];
  return (
    <div style={{width:"100%",maxWidth:400,marginTop:14,background:th.carte,borderRadius:22,
      padding:"14px 14px 16px",boxShadow:th.carteOmbre}}>
      <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:14,flexWrap:"wrap"}}>
        <span style={{fontSize:22,lineHeight:1}}>🎖️</span>
        <span style={{fontWeight:800,fontSize:17,color:th.ink}}>{t.objectives.replace("🎖️ ","")}</span>
        <span style={{marginLeft:"auto",background:th.carte2,borderRadius:999,padding:"6px 12px",
          fontSize:12.5,fontWeight:600,color:th.ink2}}>{t.objHint}</span>
      </div>
      <div style={{position:"relative",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div style={{position:"absolute",left:"12%",right:"12%",top:26,height:3,
          backgroundImage:`repeating-linear-gradient(90deg,${th.bord} 0 7px,transparent 7px 14px)`}}/>
        {(t.objShort||t.obj).map((o,i)=>{
          const ok = stats.best!=null && stats.best<=objTimes[i];
          return (
            <div key={i} style={{position:"relative",flex:1,textAlign:"center"}}>
              <div style={{width:52,height:52,margin:"0 auto",borderRadius:"50%",
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:25,
                background:ok?`linear-gradient(180deg,${th.objOn1},${th.objOn2})`:th.carte2,
                boxShadow:ok?`0 0 0 3px ${th.objRing}, 0 3px 8px rgba(0,0,0,.2)`:`0 0 0 2px ${th.bord}`,
                opacity:ok?1:.75,color:th.ink}}>{OBJ_EMOJI[i]}</div>
              <div style={{fontSize:13,fontWeight:800,color:ok?th.ink:th.ink3,marginTop:8}}>{o}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Panneau « Évolution des temps » */
function ClChartPanel({ th, t, stats }){
  const [ouvert,setOuvert] = useState(true);
  const sessions = stats.sessions||[];
  const best = stats.best;
  return (
    <div style={{width:"100%",maxWidth:400,marginTop:14,borderRadius:22,overflow:"hidden",
      background:`linear-gradient(180deg,${th.panel1},${th.panel2})`,
      boxShadow:`0 0 0 2px ${th.panelRing}, 0 8px 20px rgba(0,0,0,.25)`}}>
      <button onClick={()=>setOuvert(o=>!o)}
        style={{width:"100%",border:"none",background:"transparent",cursor:"pointer",
          padding:"14px 15px",display:"flex",alignItems:"center",gap:11}}>
        <span style={{width:34,height:34,borderRadius:10,flexShrink:0,background:th.panelIco,
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>📈</span>
        <span style={{flex:1,minWidth:0,textAlign:"left",fontWeight:800,fontSize:16,color:"#fff"}}>{t.timesEvol}</span>
        <span style={{fontSize:12.5,fontWeight:700,color:th.panelSub}}>{ouvert?t.seeLess:t.seeMore}</span>
        <span style={{fontSize:15,color:th.panelSub,transform:ouvert?"rotate(90deg)":"none",transition:"transform .2s"}}>›</span>
      </button>
      {ouvert&&(
        <div style={{padding:"0 14px 16px",position:"relative"}}>
          <ProgressChart sessions={sessions} color={th.chart} t={t}/>
          {best!=null&&(
            <div style={{position:"absolute",right:20,top:4,background:th.badge,borderRadius:14,
              padding:"8px 12px",textAlign:"center",boxShadow:`0 0 0 1.5px ${th.panelRing}`}}>
              <div style={{fontSize:12,fontWeight:700,color:th.panelSub}}>{t.bestTime}</div>
              <div style={{fontSize:19,fontWeight:800,color:th.chart,fontVariantNumeric:"tabular-nums"}}>{fmt(best)}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ═══ PARTAGE DU DÉFI DU JOUR ═══════════════════════════════════
   Fabrique une carte 1080×1350 sur un canvas, puis passe par le
   partage natif du téléphone : la feuille de partage propose
   Instagram, Facebook, Messages… Sur ordinateur, où ce partage
   n'existe pas, on retombe sur le téléchargement de l'image et la
   copie du texte.
   ═══════════════════════════════════════════════════════════════ */
const SHARE_URL = "https://ruru-cube.vercel.app";

function chargerImage(src){
  return new Promise(res=>{
    const i = new Image();
    i.onload = ()=>res(i);
    i.onerror = ()=>res(null);
    i.src = src;
  });
}

async function carteResultat({ skin, face, sprites, ms, t }){
  const W=1080, H=1350;
  const c = document.createElement("canvas");
  c.width=W; c.height=H;
  const g = c.getContext("2d");
  const th = SKIN_UI[skin] || SKIN_UI.classic;

  const fond = g.createLinearGradient(0,0,0,H);
  if(skin==="sudoku"){ fond.addColorStop(0,"#2a2370"); fond.addColorStop(1,"#100c2c"); }
  else if(skin==="monstro"){ fond.addColorStop(0,"#f4faff"); fond.addColorStop(1,"#d9eafa"); }
  else { fond.addColorStop(0,"#fefbe8"); fond.addColorStop(1,"#f3ddb8"); }
  g.fillStyle=fond; g.fillRect(0,0,W,H);

  const police = "Fredoka, system-ui, sans-serif";
  g.textAlign="center";

  g.fillStyle=th.accent; g.font=`800 44px ${police}`;
  g.fillText("RUR'U'", W/2, 118);
  g.fillStyle=th.ink; g.font=`800 62px ${police}`;
  g.fillText(t.daily.replace(/^[^A-Za-zÀ-ÿ]+/,"").toUpperCase(), W/2, 196);
  g.fillStyle=th.ink2; g.font=`600 34px ${police}`;
  g.fillText(new Date().toLocaleDateString(t&&t.dateLoc), W/2, 250);

  /* la face du jour */
  const taille=470, x0=(W-taille)/2, y0=280, gap=14, cell=(taille-gap*2-24)/3;
  g.fillStyle = skin==="sudoku" ? "#100c2c" : (skin==="monstro" ? "#ffffff" : "#fdf6ea");
  arrondi(g, x0, y0, taille, taille, 30); g.fill();
  if(face&&sprites){
    for(let i=0;i<9;i++){
      const cl=face[i];
      const src = sprites[cl.colorId]?.[cl.typeId??i];
      const img = src ? await chargerImage(src) : null;
      const cx = x0+12+(i%3)*(cell+gap), cy = y0+12+Math.floor(i/3)*(cell+gap);
      g.save(); arrondi(g,cx,cy,cell,cell,16); g.clip();
      if(img) g.drawImage(img,cx,cy,cell,cell);
      else { g.fillStyle=th.carte2; g.fillRect(cx,cy,cell,cell); }
      g.restore();
    }
  }

  /* le temps + le défi lancé aux amis : l'image se suffit à elle-même */
  g.fillStyle=th.ink2; g.font=`700 34px ${police}`;
  g.fillText(t.cardSolvedIn, W/2, y0+taille+70);
  g.fillStyle=th.ink; g.font=`800 128px ${police}`;
  g.fillText(fmt(ms), W/2, y0+taille+188);
  g.fillStyle=th.accent; g.font=`800 46px ${police}`;
  g.fillText(t.cardBeatMe, W/2, y0+taille+262);

  /* bandeau du bas : QR code + adresse de l'appli */
  const by=H-260, bh=220, bx=60, bw=W-120;
  g.fillStyle = skin==="sudoku" ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.85)";
  arrondi(g,bx,by,bw,bh,32); g.fill();
  const qr = await chargerImage(QR_APP);
  const qs=180, qx=bx+20, qy=by+20;
  g.fillStyle="#ffffff"; arrondi(g,qx,qy,qs,qs,16); g.fill();
  if(qr){ g.imageSmoothingEnabled=false; g.drawImage(qr,qx+8,qy+8,qs-16,qs-16); g.imageSmoothingEnabled=true; }
  g.textAlign="left";
  const tx=qx+qs+34;
  g.fillStyle=th.ink2; g.font=`700 34px ${police}`;
  g.fillText(t.cardScan, tx, by+82);
  g.fillStyle=th.accent; g.font=`800 50px ${police}`;
  g.fillText("ruru-cube.vercel.app", tx, by+148);
  g.fillStyle=th.ink3||th.ink2; g.font=`600 26px ${police}`;
  g.fillText(t.cardFree, tx, by+188);
  g.textAlign="center";

  return new Promise(res=>c.toBlob(res,"image/png",0.95));
}

function arrondi(g,x,y,w,h,r){
  g.beginPath();
  g.moveTo(x+r,y); g.lineTo(x+w-r,y); g.quadraticCurveTo(x+w,y,x+w,y+r);
  g.lineTo(x+w,y+h-r); g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  g.lineTo(x+r,y+h); g.quadraticCurveTo(x,y+h,x,y+h-r);
  g.lineTo(x,y+r); g.quadraticCurveTo(x,y,x+r,y); g.closePath();
}

function ShareDaily({ t, th, skin, face, sprites, ms }){
  const [etat,setEtat] = useState(null);   /* null | "attente" | "copie" | "copieImg" | "telecharge" */
  const texte = `${t.shareText.replace("{t}", fmt(ms))}\n${SHARE_URL}`;
  /* L'image est préparée DÈS l'affichage du résultat : sur iPhone, le partage
     doit partir tout de suite après le toucher, sinon Safari le bloque et
     seul le texte part (ou rien). */
  const blobP = useRef(null);
  const [pret,setPret] = useState(null);   /* { blob, fichier } quand l'image est prête */
  useEffect(()=>{
    let vivant=true;
    blobP.current = carteResultat({ skin, face, sprites, ms, t }).catch(()=>null);
    blobP.current.then(blob=>{ if(vivant&&blob) setPret({ blob, url:URL.createObjectURL(blob), fichier:new File([blob],"ruru-defi-du-jour.png",{type:"image/png"}) }); });
    return ()=>{ vivant=false; };
  },[skin, ms]);

  function telecharger(blob){
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob); a.download="ruru-defi-du-jour.png"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }

  async function partager(){
    const f = pret && pret.fichier;
    /* 1. partage de l'image (sans attendre quoi que ce soit avant) */
    if(f && navigator.canShare && navigator.canShare({ files:[f] })){
      try{ navigator.clipboard && navigator.clipboard.writeText(texte).catch(()=>{}); }catch(e){}
      try{ await navigator.share({ files:[f], title:"RUR'U'", text:texte }); }catch(e){}
      return;
    }
    /* 2. pas de partage de fichiers (ordinateur) : on enregistre l'image + on copie le texte */
    setEtat("attente");
    const blob = (pret&&pret.blob) || await blobP.current;
    try{ await navigator.clipboard.writeText(texte); }catch(e){}
    if(blob){ telecharger(blob); setEtat("telecharge"); return; }
    if(navigator.share){ try{ await navigator.share({ title:"RUR'U'", text:texte, url:SHARE_URL }); }catch(e){} }
    setEtat(null);
  }

  /* Copier : copie l'IMAGE du résultat (et le texte) pour la coller dans un message */
  async function copier(){
    try{
      if(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write){
        const imgP = (pret&&pret.blob) ? Promise.resolve(pret.blob) : blobP.current;
        /* image + texte + lien de l'appli dans la même copie */
        try{
          await navigator.clipboard.write([new ClipboardItem({
            "image/png": imgP.then(b=>b||Promise.reject()),
            "text/plain": Promise.resolve(new Blob([texte],{type:"text/plain"})) })]);
        }catch(e2){   /* certains navigateurs n'acceptent qu'un type à la fois : on garde l'image */
          await navigator.clipboard.write([new ClipboardItem({ "image/png": imgP.then(b=>b||Promise.reject()) })]);
        }
        setEtat("copieImg"); return;
      }
    }catch(e){}
    try{ await navigator.clipboard.writeText(texte); setEtat("copie"); }catch(e){}
  }

  return (
    <div style={{width:"100%",maxWidth:360,marginTop:16,display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
      <ClBigBtn th={th} onClick={partager} icon="📣">
        {etat==="attente" ? "…" : t.shareBtn}
      </ClBigBtn>

      <div style={{display:"flex",gap:9,width:"100%"}}>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`}
          target="_blank" rel="noopener noreferrer"
          style={{flex:1,textDecoration:"none",background:th.carte,borderRadius:14,padding:"11px 6px",
            textAlign:"center",fontWeight:800,fontSize:13,color:th.ink,boxShadow:th.carteOmbre}}>
          Facebook
        </a>
        <button onClick={copier}
          style={{flex:1,border:"none",cursor:"pointer",background:th.carte,borderRadius:14,padding:"11px 6px",
            fontWeight:800,fontSize:13,fontFamily:"inherit",color:th.ink,boxShadow:th.carteOmbre}}>
          {etat==="copie"||etat==="copieImg" ? t.shareCopied : t.shareCopy}
        </button>
        <button onClick={async()=>{ const b=(pret&&pret.blob)||await blobP.current; if(b){ telecharger(b); setEtat("telecharge"); } }}
          style={{flex:1,border:"none",cursor:"pointer",background:th.carte,borderRadius:14,padding:"11px 6px",
            fontWeight:800,fontSize:13,fontFamily:"inherit",color:th.ink,boxShadow:th.carteOmbre}}>
          {t.shareSaveImg}
        </button>
      </div>

      <button onClick={async()=>{ try{ await navigator.clipboard.writeText(texte); setEtat("copieTxt"); }catch(e){} }}
        style={{width:"100%",border:"none",cursor:"pointer",background:th.carte,borderRadius:14,padding:"11px 6px",
          fontWeight:800,fontSize:13,fontFamily:"inherit",color:th.ink,boxShadow:th.carteOmbre}}>
        {etat==="copieTxt" ? t.shareCopied : t.shareCopyTxt}
      </button>

      {pret&&<img src={pret.url} alt="" style={{width:120,borderRadius:12,boxShadow:th.carteOmbre}}/>}

      <div style={{fontSize:12.5,fontWeight:600,color:th.ink3,textAlign:"center",lineHeight:1.5,maxWidth:320}}>
        {etat==="telecharge" ? t.shareSaved : (etat==="copieImg" ? t.shareImgCopied : (etat==="copieTxt" ? t.shareTxtCopied : t.shareHint))}
      </div>
    </div>
  );
}

/* Tuile de mode « Illusion » — carte blanche, halo coloré, icône noire */
function IllusionModeTile({ icon, color, title, sub, onClick, compact, badge }){
  const [p,setP] = useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={()=>setP(true)} onPointerUp={()=>setP(false)} onPointerLeave={()=>setP(false)}
      style={{width:"100%",border:"none",padding:0,cursor:"pointer",background:"transparent",
        transform:p?"translateY(3px)":"none",transition:"transform .12s"}}>
      <div style={{display:"flex",flexDirection:compact?"column":"row",alignItems:compact?"flex-start":"center",gap:compact?8:14,borderRadius:22,padding:compact?"14px 12px":"14px 16px",
        background:"#ffffff",position:"relative",height:compact?"100%":undefined,boxSizing:"border-box",
        boxShadow:`0 0 0 3px ${color}, 0 0 16px ${color}88, 0 6px 16px rgba(0,0,0,.3)`}}>
        {badge&&compact&&<UniBadge {...badge}/>}
        <img src={icon} alt="" draggable={false}
          style={{width:46,height:46,flexShrink:0,objectFit:"contain"}}/>
        <div style={{flex:1,minWidth:0,textAlign:"left"}}>
          <div style={{fontWeight:800,fontSize:compact?16:20,letterSpacing:.3,lineHeight:1.05,color:"#0d0d0d"}}>{title}</div>
          <div style={{fontWeight:600,fontSize:compact?12.5:13.5,lineHeight:1.25,marginTop:4,color:"#5b6270"}}>{sub}</div>
          {badge&&!compact&&<UniBadge {...badge} inline/>}
        </div>
        {!compact&&<span style={{flexShrink:0,fontSize:26,fontWeight:800,color,lineHeight:1}}>›</span>}
      </div>
    </button>
  );
}



/* ═══ CUBE 3D AU DOIGT — RUR'U' Chess (faces illustrées) et Classique ══
   Moteur repris de l'artefact « Rubik's Cube Échecs » (three.js r128,
   chargé à la demande depuis le CDN : rien à ajouter dans package.json).
   Glisser sur le cube = tourner une couronne · glisser à côté = pivoter.
   Chrono : démarre au 1er coup après « Mélanger », s'arrête quand c'est résolu.
   ═══════════════════════════════════════════════════════════════ */
const CHESS3D_IMG = { U:CH3D_U, D:CH3D_D, F:CH3D_F, B:CH3D_B, R:CH3D_R, L:CH3D_L };
/* Classique : jaune en haut, vert devant (même orientation que la page Algos) */
/* vrai schéma de couleurs : jaune dessus, vert devant -> orange à droite, rouge à gauche */
const CLASSIC3D_COLORS = { U:"#ffd500", D:"#f5f5f5", F:"#2bbf3f", B:"#2b8cff", R:"#ff8c1a", L:"#e62b2b" };
let threePromise = null;
function loadThree(){
  if(window.THREE) return Promise.resolve(window.THREE);
  if(threePromise) return threePromise;
  const urls = ["https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
                "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"];
  threePromise = new Promise((ok, ko)=>{
    const tryUrl = i=>{
      if(i>=urls.length){ threePromise=null; ko(new Error("three")); return; }
      const s=document.createElement("script"); s.src=urls[i]; s.async=true;
      s.onload=()=> window.THREE ? ok(window.THREE) : tryUrl(i+1);
      s.onerror=()=>{ s.remove(); tryUrl(i+1); };
      document.head.appendChild(s);
    };
    tryUrl(0);
  });
  return threePromise;
}
function cube3dBest(k){ try{ return JSON.parse(localStorage.getItem(k)||"{}").best ?? null; }catch(e){ return null; } }
function cube3dSaveBest(k, ms){ try{ const v=JSON.parse(localStorage.getItem(k)||"{}"); v.best=ms; v.solves=(v.solves||0)+1; localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }

/* chaque résolution chronométrée au doigt compte aussi dans la page Progression de l'univers */
const cube3dProgress = skinKey => ms => { const d=loadS(); const sd=d[skinKey]||{}; const st=sd.cube3d||{ best:null, games:0, sessions:[] };
  if(st.best==null||ms<st.best) st.best=ms; st.games=(st.games||0)+1;
  st.sessions=[...(st.sessions||[]),{date:Date.now(),time:ms}].slice(-50); sd.cube3d=st; d[skinKey]=sd; saveS(d); };
function ChessCubeScreen({ onBack, t }){
  return <Cube3DScreen onBack={onBack} t={t} title="♞ RUR'U' CHESS" accent="#ffcc33" faces={CHESS3D_IMG} lsKey="rurucube_chess3d" onSolved={cube3dProgress("chesscube")}/>;
}
const SUDOCOLOR_IMG = { U:SC_U, D:SC_D, F:SC_F, B:SC_B, R:SC_R, L:SC_L };
function SudoColorCubeScreen({ onBack, t }){
  return <Cube3DScreen onBack={onBack} t={t} title={"🎨 "+t.sudocolor.toUpperCase()} accent="#9b4dde" faces={SUDOCOLOR_IMG} lsKey="rurucube_sudocolor3d" onSolved={cube3dProgress("sudocolor")}/>;
}
function ClassicCubeScreen({ onBack, t }){
  return <Cube3DScreen onBack={onBack} t={t} title={"🎨 "+t.cube3dTitle} accent="#3cc4b4" colors={CLASSIC3D_COLORS} lsKey="rurucube_classic3d"/>;
}

/* Cubes à cases : 9 images par face, dans l'ordre de lecture (haut-gauche -> bas-droite) */
function tiles3d(id){
  const col = S=>({ U:S.yellow, D:S.white, F:S.green, B:S.teal, R:S.orange, L:S.red });   /* même schéma que CUBE_COLOR */
  if(id==="monstro") return col(MONSTER_SPRITES);
  if(id==="sudoku")  return col(SUDOKUBE_SPRITES);
  if(id==="illusion")return col(ILLUSION_SPRITES);
  /* Même schéma de couleurs qu'un vrai cube : jaune en haut / blanc en bas, vert devant / bleu derrière,
     orange à droite / rouge à gauche (jaune ↔ blanc, vert ↔ bleu, orange ↔ rouge sont opposés) */
  if(id==="savants") return { U:EINSTEIN_TILES, D:CURIE_TILES, F:DARWIN_TILES, B:NEWTON_TILES, R:TESLA_TILES, L:GALILEE_TILES };
  if(id==="civi")    return { U:MAYA_TILES, D:RAPANUI_TILES, F:MESO_TILES, B:ROME_TILES, R:EGYPT_TILES, L:CHINA_TILES };
  return null;
}
function TilesCubeScreen({ onBack, t, id }){
  const info = { monstro:["👾 MONSTRO 3D","#2fd46b"], sudoku:["🔢 SUDOCUBE 3D","#38b6ff"], illusion:["🌀 ILLUSION 3D","#8b5cf6"],
    savants:["🔬 "+t.savants+" 3D","#a066ff"], civi:["🏛️ "+t.civi.toUpperCase()+" 3D","#ff8a1a"] }[id];
  return <Cube3DScreen onBack={onBack} t={t} title={info[0]} accent={info[1]} tiles={tiles3d(id)} uniform={id==="illusion"}
    lsKey={"rurucube_"+id+"3d"} onSolved={cube3dProgress(id)}/>;
}
const SUDOMONO_IMG = { U:SM_U, D:SM_D, F:SM_F, B:SM_B, R:SM_R, L:SM_L };
function SudoMonoCubeScreen({ onBack, t }){
  return <Cube3DScreen onBack={onBack} t={t} title={"🔢 "+t.sudo3dTitle} accent="#ff3b4e" faces={SUDOMONO_IMG} sameFaces lsKey="rurucube_sudomono3d" onSolved={cube3dProgress("sudomono")}/>;
}

/* faces = 6 images (une grande image par face) · colors = 6 couleurs unies */
function Cube3DScreen({ onBack, t, title, accent, faces, colors, tiles, uniform, lsKey, sameFaces, onSolved }){
  /* tiles = 9 images par face (case par case) · uniform = les 9 cases d'une face sont pareilles */
  const pictured = !!faces || (!!tiles && !uniform);
  const stageRef = useRef(null);
  const api = useRef({});                         /* fonctions exposées par le moteur 3D */
  const [status,setStatus] = useState("loading"); /* loading | ready | error */
  const [moves,setMoves] = useState(0);
  const [solved,setSolved] = useState(true);
  const [busy,setBusy] = useState(false);
  const [win,setWin] = useState(null);            /* {ms, moves, record} */
  const [ms,setMs] = useState(0);
  const [best,setBest] = useState(()=>cube3dBest(lsKey));
  const [seq,setSeq] = useState([]);
  const [viewMoved,setViewMoved] = useState(false);   /* la vue a été pivotée -> bouton « Recentrer » */              /* derniers coups joués, en notation */
  const chrono = useRef({ armed:false, start:0, running:false });

  /* affichage du chrono */
  useEffect(()=>{
    const id = setInterval(()=>{ const c=chrono.current; if(c.running) setMs(Date.now()-c.start); }, 47);
    return ()=>clearInterval(id);
  },[]);

  useEffect(()=>{
    let dead=false, raf=0; const cleanups=[];
    loadThree().then(THREE=>{
      if(dead) return;
      const stage = stageRef.current;
      const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      Object.assign(renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"});
      stage.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32,1,0.1,100);
      scene.add(new THREE.AmbientLight(0xffffff,.55));
      const dl = new THREE.DirectionalLight(0xffffff,.8); dl.position.set(4,6,5); scene.add(dl);

      /* repères de chaque face : n = normale, r = droite de l'image, u = haut de l'image */
      const V=(x,y,z)=>new THREE.Vector3(x,y,z);
      const FACES={
        F:{n:V(0,0,1),r:V(1,0,0),u:V(0,1,0)}, B:{n:V(0,0,-1),r:V(-1,0,0),u:V(0,1,0)},
        R:{n:V(1,0,0),r:V(0,0,-1),u:V(0,1,0)}, L:{n:V(-1,0,0),r:V(0,0,1),u:V(0,1,0)},
        U:{n:V(0,1,0),r:V(1,0,0),u:V(0,0,-1)}, D:{n:V(0,-1,0),r:V(1,0,0),u:V(0,0,1)}
      };
      const loader=new THREE.TextureLoader(), maxAniso=renderer.capabilities.getMaxAnisotropy();
      const MAT={}, disposables=[];
      const TMAT={};
      const tileMat=url=>{ if(!TMAT[url]){ const tx=loader.load(url); tx.encoding=THREE.sRGBEncoding; tx.anisotropy=maxAniso;
        TMAT[url]=new THREE.MeshBasicMaterial({map:tx}); disposables.push(tx,TMAT[url]); } return TMAT[url]; };
      for(const k in FACES){ if(tiles) continue;
        if(faces){ const tx=loader.load(faces[k]); tx.encoding=THREE.sRGBEncoding; tx.anisotropy=maxAniso;
          MAT[k]=new THREE.MeshBasicMaterial({map:tx}); disposables.push(tx); }
        else MAT[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(colors[k]).convertSRGBToLinear()});
        disposables.push(MAT[k]); }
      const bodyMat=new THREE.MeshStandardMaterial({color:0x0c0c0c,roughness:.45,metalness:.1});
      const bodyGeo=new THREE.BoxGeometry(.97,.97,.97); disposables.push(bodyMat,bodyGeo);

      /* autocollant aux coins arrondis */
      const S=.45,RAD=.08,shape=new THREE.Shape();
      shape.moveTo(-S+RAD,-S);shape.lineTo(S-RAD,-S);shape.quadraticCurveTo(S,-S,S,-S+RAD);
      shape.lineTo(S,S-RAD);shape.quadraticCurveTo(S,S,S-RAD,S);shape.lineTo(-S+RAD,S);
      shape.quadraticCurveTo(-S,S,-S,S-RAD);shape.lineTo(-S,-S+RAD);shape.quadraticCurveTo(-S,-S,-S+RAD,-S);
      const baseSticker=new THREE.ShapeGeometry(shape,6);

      const cubies=[],pickables=[],stickers=[];
      for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
        if(!x&&!y&&!z)continue;
        const c=new THREE.Group();c.position.set(x,y,z);c.userData.home=V(x,y,z);
        const body=new THREE.Mesh(bodyGeo,bodyMat);body.userData.cubie=c;c.add(body);pickables.push(body);
        for(const k in FACES){const f=FACES[k];if(c.position.dot(f.n)!==1)continue;
          const i=c.position.dot(f.r)+1,j=c.position.dot(f.u)+1;
          const g=baseSticker.clone(),pos=g.attributes.position,uv=g.attributes.uv;
          for(let q=0;q<pos.count;q++)uv.setXY(q, tiles?.5+pos.getX(q)/(2*S):(i+.5+pos.getX(q))/3, tiles?.5+pos.getY(q)/(2*S):(j+.5+pos.getY(q))/3);
          uv.needsUpdate=true; disposables.push(g);
          const m=new THREE.Mesh(g,tiles?tileMat(tiles[k][(2-j)*3+i]):MAT[k]); m.userData.src=tiles?k:(faces?faces[k]:colors[k]); m.userData.cell=[i,j]; stickers.push(m);
          m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.r,f.u,f.n));
          m.position.copy(f.n).multiplyScalar(.487);m.userData.cubie=c;c.add(m);pickables.push(m);}
        scene.add(c);cubies.push(c);
      }

      /* caméra en orbite */
      const THETA0=.65, PHI0=1.05;
      let theta=THETA0,phi=PHI0,dist=11.5, camAnim=null;
      const placeCam=()=>{camera.position.set(dist*Math.sin(phi)*Math.sin(theta),dist*Math.cos(phi),dist*Math.sin(phi)*Math.cos(theta));camera.lookAt(0,0,0)};
      const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight; if(!w||!h) return; renderer.setSize(w,h,false);camera.aspect=w/h;
        dist=w/h<1?11.5/(w/h)*.64+2:11.5;camera.updateProjectionMatrix();placeCam()};
      const ro=new ResizeObserver(resize); ro.observe(stage); resize(); cleanups.push(()=>ro.disconnect());

      /* mouvements */
      const AX=['x','y','z'],queue=[],history=[];let anim=null,nMoves=0,scrambling=false,wasSolved=true,seqArr=[];
      /* notation : face (couche ±1) ou tranche (couche 0 : M suit L, E suit D, S suit F) */
      /* Notation RELATIVE À TA VUE : F = la face qui te regarde, U = celle du haut à l'écran,
         R = celle de droite. Recalculé à chaque coup d'après la position de la caméra,
         donc si tu fais pivoter le cube, R reste toujours la face à ta droite. */
      const AXV=[V(1,0,0),V(0,1,0),V(0,0,1)];
      const nearestAxis=(v,skip=[])=>{ let best=null;
        for(let i=0;i<3;i++){ if(skip.includes(i)) continue; const d=v.getComponent(i);
          if(!best||Math.abs(d)>Math.abs(best.d)) best={i,d}; }
        return { i:best.i, s:best.d>=0?1:-1 }; };
      const viewFrame=()=>{
        camera.updateMatrixWorld(); const e=camera.matrixWorld.elements;
        const toCam=V(e[8],e[9],e[10]), up=V(e[4],e[5],e[6]);
        const F=nearestAxis(toCam), U=nearestAxis(up,[F.i]);
        const rv=AXV[U.i].clone().multiplyScalar(U.s).cross(AXV[F.i].clone().multiplyScalar(F.s));   /* R = U × F (repère direct) */
        const R=nearestAxis(rv);
        return { R, U, F };
      };
      /* face (R L U D F B) -> [axe, couche, sens] ; sens horaire vu de l'extérieur de la face */
      const faceToMove=(letter,prime)=>{
        const v=viewFrame(), base={R:v.R,L:v.R,U:v.U,D:v.U,F:v.F,B:v.F}[letter];
        const sg=("LDB".includes(letter)?-1:1)*base.s;          /* normale sortante = sg sur l'axe */
        return [AX[base.i], sg, prime?sg:-sg];
      };
      /* nom d'un coup fait en glissant, lui aussi relatif à la vue */
      const moveName=(axis,layer,dir)=>{
        const v=viewFrame(), i=AX.indexOf(axis);
        const k=["R","U","F"].find(n=>v[n].i===i), s=v[k].s;
        let face, sg;
        if(layer===0){ face={R:"M",U:"E",F:"S"}[k]; sg=(k==="F"?1:-1)*s; }   /* M suit L, E suit D, S suit F */
        else if(layer===s){ face=k; sg=s; }
        else { face={R:"L",U:"D",F:"B"}[k]; sg=-s; }
        return face+(dir===-sg?"":"'");
      };
      const pushSeq=n=>{ seqArr=[...seqArr,n].slice(-16); setSeq(seqArr); };
      const pivot=new THREE.Group();scene.add(pivot);
      const enqueue=(axis,layer,dir,opts={})=>queue.push({axis,layer,dir,dur:opts.dur||190,record:opts.record!==false,count:opts.count!==false,name:opts.name});
      const startNext=()=>{const mv=queue.shift();if(!mv)return;
        pivot.rotation.set(0,0,0);pivot.updateMatrixWorld();
        mv.items=mv.layer==='all'?cubies.slice():cubies.filter(c=>Math.round(c.position[mv.axis])===mv.layer);
        mv.items.forEach(c=>pivot.attach(c));mv.t0=performance.now();anim=mv;
        /* le chrono part au premier vrai coup après le mélange */
        const ch=chrono.current; if(mv.count && ch.armed && !ch.running){ ch.running=true; ch.start=Date.now(); }};
      const snap=c=>{c.position.set(Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z));
        const m=new THREE.Matrix4().makeRotationFromQuaternion(c.quaternion),e=m.elements;
        for(const i of [0,1,2,4,5,6,8,9,10])e[i]=Math.round(e[i]);c.quaternion.setFromRotationMatrix(m)};
      /* Résolu = ce que l'on VOIT est juste, face par face :
         · couleurs unies (Classique) : chaque face d'une seule couleur ;
         · images (Chess, Sudocube Mono) : chaque autocollant montre la bonne case de l'image,
           à l'endroit, et (si les 6 images diffèrent) la même image que le centre de sa face.
         sameFaces = les 6 faces portent le même motif -> seules les cases comptent. */
      const ex=V(1,0,0), ey=V(0,1,0), ez=V(0,0,1);
      /* les 24 orientations possibles du cube entier (matrices de permutation signées, déterminant +1) */
      const ORIENTS=(()=>{ const out=[], P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
        for(const p of P) for(let sx=-1;sx<=1;sx+=2) for(let sy=-1;sy<=1;sy+=2) for(let sz=-1;sz<=1;sz+=2){
          const M=[[0,0,0],[0,0,0],[0,0,0]], sg=[sx,sy,sz]; for(let i=0;i<3;i++) M[i][p[i]]=sg[i];
          const det=M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
          if(det===1) out.push(M); }
        return out; })();
      const mul=(M,v)=>V(M[0][0]*v.x+M[0][1]*v.y+M[0][2]*v.z, M[1][0]*v.x+M[1][1]*v.y+M[1][2]*v.z, M[2][0]*v.x+M[2][1]*v.y+M[2][2]*v.z);
      const tr=M=>[[M[0][0],M[1][0],M[2][0]],[M[0][1],M[1][1],M[2][1]],[M[0][2],M[1][2],M[2][2]]];
      const isSolved=()=>{
        scene.updateMatrixWorld(true);
        const groups={};
        for(const m of stickers){
          const q=new THREE.Quaternion(); m.getWorldQuaternion(q);
          const n=ez.clone().applyQuaternion(q), up=ey.clone().applyQuaternion(q), rt=ex.clone().applyQuaternion(q);
          const key=[Math.round(n.x),Math.round(n.y),Math.round(n.z)].join();
          const cp=new THREE.Vector3(); m.parent.getWorldPosition(cp);
          (groups[key]=groups[key]||[]).push({m,n,up,rt,cp:V(Math.round(cp.x),Math.round(cp.y),Math.round(cp.z))});
        }
        const centers={};
        for(const key in groups){
          const g=groups[key]; if(g.length!==9) return false;
          const N=V(...key.split(',').map(Number));
          const c=g.find(x=>x.cp.equals(N)); if(!c) return false; centers[key]={N,c};
          for(const x of g){
            if(!pictured){ if(x.m.userData.src!==c.m.userData.src) return false; continue; }
            if(!sameFaces && x.m.userData.src!==c.m.userData.src) return false;
            if(x.up.dot(c.up)<.99) return false;                 /* à l'endroit */
            const rel=x.cp.clone().sub(N), di=Math.round(rel.dot(c.rt)), dj=Math.round(rel.dot(c.up));
            const [ci,cj]=c.m.userData.cell, [i,j]=x.m.userData.cell;
            if(i!==ci+di || j!==cj+dj) return false;              /* la bonne case de l'image */
          }
        }
        if(!pictured) return true;
        /* images : les 6 faces doivent être à l'endroit dans UNE même orientation du cube
           (retourner tout le cube reste résolu ; un quart de tour d'une seule face non) */
        return ORIENTS.some(M=>{ const Mi=tr(M);
          return Object.values(centers).every(({N,c})=>{
            const n0=mul(Mi,N); const k=Object.keys(FACES).find(f=>FACES[f].n.distanceTo(n0)<.01);
            const upExp=mul(M,FACES[k].u);
            return c.up.dot(upExp)>.99 && (sameFaces || c.m.userData.src===(faces?faces[k]:k)); }); });
      };
      const updateUI=userMove=>{
        setMoves(nMoves); const s=isSolved(); setSolved(s);
        const ch=chrono.current;
        if(s && !wasSolved && userMove && nMoves>0){
          let rec=false, el=null;
          if(ch.running){ el=Date.now()-ch.start; ch.running=false; ch.armed=false; setMs(el);
            const b=cube3dBest(lsKey); if(b==null||el<b){ rec=true; setBest(el); } cube3dSaveBest(lsKey, rec?el:(b??el)); }
          setWin({ms:el, moves:nMoves, record:rec});
          if(el!=null && onSolved) onSolved(el, nMoves);
        }
        wasSolved=s;
      };
      const finish=mv=>{pivot.rotation[mv.axis]=mv.dir*Math.PI/2;pivot.updateMatrixWorld();
        mv.items.forEach(c=>{scene.attach(c);snap(c)});anim=null;
        if(mv.record)history.push(mv);
        if(mv.count){ nMoves++; pushSeq(mv.name||moveName(mv.axis,mv.layer,mv.dir)); }
        else if(mv.record && mv.name) pushSeq(mv.name);          /* rotation du cube entier : notée, pas comptée */
        if(!queue.length){ if(scrambling){ scrambling=false; nMoves=0; setBusy(false); chrono.current.armed=true; } updateUI(mv.count); }};
      const loop=now=>{
        if(camAnim){ const tt=Math.min(1,(now-camAnim.t0)/320), e=1-Math.pow(1-tt,3);
          theta=camAnim.th+(THETA0-camAnim.th)*e; phi=camAnim.ph+(PHI0-camAnim.ph)*e; placeCam(); if(tt>=1) camAnim=null; }
        if(!anim&&queue.length)startNext();
        if(anim){const tt=Math.min(1,(now-anim.t0)/anim.dur),e=tt<.5?2*tt*tt:1-Math.pow(-2*tt+2,2)/2;
          pivot.rotation[anim.axis]=anim.dir*Math.PI/2*e;if(tt>=1)finish(anim)}
        renderer.render(scene,camera); raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);

      /* doigt / souris : glisser un autocollant = tourner, glisser le fond = pivoter */
      const ray=new THREE.Raycaster();let drag=null;
      const cv=renderer.domElement;
      const ndc=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1,px:e.clientX-r.left,py:e.clientY-r.top}};
      const toScreen=v=>{const p=v.clone().project(camera),r=cv.getBoundingClientRect();return {x:(p.x+1)/2*r.width,y:(1-p.y)/2*r.height}};
      const onDown=e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){} const p=ndc(e);ray.setFromCamera(p,camera);
        const hit=ray.intersectObjects(pickables)[0];
        if(hit&&!scrambling){const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
          n.set(Math.round(n.x),Math.round(n.y),Math.round(n.z));
          drag={mode:'layer',x:p.px,y:p.py,point:hit.point.clone(),n,cubie:hit.object.userData.cubie,done:false}}
        else drag={mode:'orbit',x:p.px,y:p.py};cv.style.cursor='grabbing'};
      const onMove=e=>{if(!drag)return;const p=ndc(e),dx=p.px-drag.x,dy=p.py-drag.y;
        if(drag.mode==='orbit'){ camAnim=null; theta-=dx*.009; phi=Math.max(.3,Math.min(2.84,phi-dy*.009)); placeCam();
          drag.x=p.px; drag.y=p.py; setViewMoved(true); return; }
        if(drag.done||Math.hypot(dx,dy)<12)return;
        let bestT=null;const s0=toScreen(drag.point);
        for(const tv of [V(1,0,0),V(0,1,0),V(0,0,1)]){if(Math.abs(tv.dot(drag.n))>.5)continue;
          const s1=toScreen(drag.point.clone().add(tv));let vx=s1.x-s0.x,vy=s1.y-s0.y;const L=Math.hypot(vx,vy)||1;
          const d=(dx*vx+dy*vy)/L/Math.hypot(dx,dy);if(!bestT||Math.abs(d)>Math.abs(bestT.d))bestT={t:tv,d}}
        const tw=bestT.t.clone().multiplyScalar(Math.sign(bestT.d)),a=drag.n.clone().cross(tw);
        const i=Math.abs(a.x)>.5?0:Math.abs(a.y)>.5?1:2,axis=AX[i],sa=Math.sign(a.getComponent(i));
        enqueue(axis,Math.round(drag.cubie.position[axis]),sa);drag.done=true};
      const onUp=()=>{drag=null;cv.style.cursor='grab'};
      cv.style.cursor='grab'; cv.style.touchAction='none';
      cv.addEventListener('pointerdown',onDown); cv.addEventListener('pointermove',onMove); window.addEventListener('pointerup',onUp);
      /* clavier (ordinateur) : U D L R F B, Maj = sens inverse */
      /* tourner tout le cube d'un quart de tour (caméra fixe) :
         x = vers le haut (comme R), x' = vers le bas, y = vers la gauche (comme U), y' = vers la droite, x2 = retourner */
      const turnCube=k=>{ if(scrambling) return; const v=viewFrame();
        if(k==='x2'){ enqueue(AX[v.R.i],'all',2,{count:false,dur:420,name:"x2"}); return; }
        const b=k[0]==='x'?v.R:v.U, prime=k.endsWith("'");
        enqueue(AX[b.i],'all',prime?b.s:-b.s,{count:false,dur:260,name:k}); };
      const playFace=(letter,prime)=>{ if(scrambling) return; const [a,l,d]=faceToMove(letter,prime); enqueue(a,l,d,{name:letter+(prime?"'":"")}); };
      const onKey=e=>{const k=(e.key||"").toUpperCase(); if(!"RLUDFB".includes(k)||k.length!==1||e.metaKey||e.ctrlKey)return; playFace(k,e.shiftKey)};
      window.addEventListener('keydown',onKey);
      cleanups.push(()=>{ cv.removeEventListener('pointerdown',onDown); cv.removeEventListener('pointermove',onMove);
        window.removeEventListener('pointerup',onUp); window.removeEventListener('keydown',onKey); });

      api.current = {
        move(face,prime){ playFace(face,prime); },
        /* retourner le cube : demi-tour autour de l'axe gauche-droite de ta vue (x2) */
        flip(){ turnCube('x2'); },
        recenter(){ camAnim={t0:performance.now(),th:theta,ph:phi}; setViewMoved(false); },
        turn(k){ turnCube(k); },
        scramble(){ if(scrambling)return; scrambling=true; setBusy(true); setWin(null); history.length=0;
          const ch=chrono.current; ch.running=false; ch.armed=false; setMs(0); seqArr=[]; setSeq([]);
          let last=null;for(let n=0;n<25;n++){let a,l;do{a=AX[Math.random()*3|0];l=[-1,1][Math.random()*2|0]}while(last&&last[0]===a&&last[1]===l);
            last=[a,l];enqueue(a,l,Math.random()<.5?1:-1,{dur:85,record:false,count:false})} },
        undo(){ if(scrambling||anim||queue.length)return;const m=history.pop();
          if(m){enqueue(m.axis,m.layer,-m.dir,{record:false,count:false,dur:m.layer==='all'?420:190}); if(m.count){nMoves=Math.max(0,nMoves-1);setMoves(nMoves);}
            seqArr=seqArr.slice(0,-1); setSeq(seqArr)} },
        reset(){ if(scrambling||anim)return;queue.length=0;history.length=0;
          cubies.forEach(c=>{c.position.copy(c.userData.home);c.quaternion.identity()});nMoves=0;wasSolved=true;seqArr=[];setSeq([]);
          const ch=chrono.current; ch.running=false; ch.armed=false; setMs(0); setWin(null); updateUI(false) },
      };
      cleanups.push(()=>{ cancelAnimationFrame(raf); disposables.forEach(d=>d.dispose&&d.dispose()); baseSticker.dispose();
        renderer.dispose(); if(renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); });
      setStatus("ready");
    }).catch(()=>{ if(!dead) setStatus("error"); });
    return ()=>{ dead=true; cleanups.forEach(f=>f()); api.current={}; };
  },[]);

  const pill = (txt, bg, fg)=>(
    <span style={{background:bg||PAL.card,color:fg||PAL.text,borderRadius:999,padding:"7px 12px",fontWeight:800,fontSize:13,
      fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap",boxShadow:`0 0 0 1.5px ${PAL.cardHi}`}}>{txt}</span>
  );
  const btn = (label, onClick, primary)=>(
    <button onClick={onClick} disabled={busy||status!=="ready"} style={{flex:primary?1.3:1,minWidth:0,border:"none",cursor:"pointer",borderRadius:16,padding:"13px 4px",
      fontWeight:800,fontSize:13.5,whiteSpace:"nowrap",opacity:(busy||status!=="ready")?.5:1,
      background:primary?`linear-gradient(180deg,${shade(accent,30)},${accent} 55%)`:PAL.card,
      color:primary?"#2a1c00":PAL.text,
      boxShadow:primary?`0 4px 0 ${shade(accent,-90)}`:`0 4px 0 ${PAL.bg2}, 0 0 0 1.5px ${PAL.cardHi}`}}>{label}</button>
  );

  return (
    <div style={{height:"100dvh",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",padding:"16px 14px calc(14px + env(safe-area-inset-bottom))",
      boxSizing:"border-box",position:"relative",zIndex:1,overflow:"hidden",
      background:"radial-gradient(circle at 50% 42%, #2a2250 0%, #141026 55%, #0b0916 100%)"}}>
      <Header onBack={onBack} t={t} color={accent} border={accent} title={title} maxWidth={560} mb={0}/>

      <div style={{width:"100%",maxWidth:560,display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap",marginTop:12}}>
        {pill("⏱ "+(ms/1000).toFixed(2)+"s")}
        {pill(moves+" "+(moves>1?t.ch3Moves:t.ch3Move))}
        {pill(solved?t.ch3Solved:t.ch3Mixed, solved?PAL.green:"#e8461e", solved?"#0b2a15":"#fff")}
        {best!=null&&pill("🏆 "+(best/1000).toFixed(2)+"s")}
      </div>

      <div ref={stageRef} style={{flex:1,minHeight:0,width:"100%",maxWidth:620,position:"relative",touchAction:"none"}}>
        {status!=="ready"&&(
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",
            color:PAL.textDim,fontWeight:700,fontSize:14,padding:20,lineHeight:1.5}}>
            {status==="loading"?t.ch3Loading:t.ch3Error}
          </div>
        )}
        {viewMoved&&status==="ready"&&(
          <button onClick={()=>api.current.recenter&&api.current.recenter()} style={{position:"absolute",right:6,bottom:8,border:"none",cursor:"pointer",
            borderRadius:999,padding:"8px 13px",fontWeight:800,fontSize:12.5,color:"#1a1228",background:accent,
            boxShadow:`0 3px 0 ${shade(accent,-80)}, 0 6px 14px rgba(0,0,0,.35)`,animation:"pop .25s ease-out",touchAction:"manipulation"}}>⌖ {t.ch3Recenter}</button>
        )}
        {win&&(
          <div style={{position:"absolute",left:"50%",top:10,transform:"translateX(-50%)",background:PAL.green,color:"#0b2a15",
            fontWeight:800,padding:"9px 18px",borderRadius:999,whiteSpace:"nowrap",animation:"pop .3s ease-out",boxShadow:"0 6px 18px rgba(0,0,0,.4)"}}>
            {win.record?"🏆 ":"🎉 "}{t.ch3Win}{win.ms!=null?` · ${(win.ms/1000).toFixed(2)}s`:""}
          </div>
        )}
      </div>

      {/* derniers coups joués */}
      <div style={{minHeight:22,maxWidth:"100%",display:"flex",gap:4,justifyContent:"center",flexWrap:"nowrap",overflow:"hidden",margin:"2px 0 6px"}}>
        {seq.length===0
          ? <span style={{fontSize:12.5,color:PAL.textDim,fontWeight:600,textAlign:"center",lineHeight:1.4}}>{t.ch3Hint}</span>
          : seq.slice(-10).map((m,i,a)=>(
            <span key={seq.length-a.length+i} style={{fontFamily:"ui-monospace,Menlo,monospace",fontWeight:800,fontSize:13,padding:"3px 6px",borderRadius:7,
              background:i===a.length-1?accent:"#2a2343",color:i===a.length-1?"#1a1228":PAL.text,opacity:.35+.65*(i+1)/a.length}}>{m}</span>))}
      </div>
      {/* tourner tout le cube d'un quart de tour, ou le retourner */}
      <div style={{width:"100%",maxWidth:460,display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr 1.6fr",gap:6,marginBottom:6}}>
        {[["y","◀",t.ch3Left],["x","▲",t.ch3Up],["x'","▼",t.ch3Down],["y'","▶",t.ch3Right],["x2","🔃 "+t.ch3Flip,t.ch3Flip]].map(([k,lab,aria])=>(
          <button key={k} aria-label={aria} title={aria} onClick={()=>api.current.turn&&api.current.turn(k)} disabled={busy||status!=="ready"}
            style={{border:"none",cursor:"pointer",borderRadius:12,padding:"9px 2px",fontWeight:800,fontSize:k==="x2"?13.5:17,lineHeight:1.1,
              color:PAL.text,background:"#2a2343",opacity:(busy||status!=="ready")?.5:1,whiteSpace:"nowrap",
              boxShadow:`0 3px 0 ${PAL.bg2}, 0 0 0 1.5px ${accent}99`,touchAction:"manipulation"}}>{lab}</button>
        ))}
      </div>
      {/* pavé de notation : appuie sur R, U, F… pour tourner la face */}
      <div style={{width:"100%",maxWidth:460,display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6,marginBottom:8}}>
        {[false,true].map(prime=>["R","U","F","L","D","B"].map(f=>(
          <button key={f+prime} onClick={()=>api.current.move&&api.current.move(f,prime)} disabled={busy||status!=="ready"}
            style={{border:"none",cursor:"pointer",borderRadius:12,padding:"10px 0",fontFamily:"ui-monospace,Menlo,monospace",
              fontWeight:800,fontSize:17,lineHeight:1,color:prime?PAL.text:"#1a1228",opacity:(busy||status!=="ready")?.5:1,
              background:prime?"#2a2343":`linear-gradient(180deg,${shade(accent,35)},${shade(accent,5)})`,
              boxShadow:prime?`0 3px 0 ${PAL.bg2}, 0 0 0 1.5px ${accent}66`:`0 3px 0 ${shade(accent,-80)}`,
              touchAction:"manipulation"}}>{f}{prime?"'":""}</button>
        )))}
      </div>
      <div style={{width:"100%",maxWidth:460,display:"flex",gap:8}}>
        {btn("🔀 "+t.ch3Scramble, ()=>api.current.scramble&&api.current.scramble(), true)}
        {btn("↶ "+t.ch3Undo, ()=>api.current.undo&&api.current.undo())}
        {btn("⟲ "+t.ch3Reset, ()=>api.current.reset&&api.current.reset())}
      </div>
    </div>
  );
}

/* ═══ REVERSE CHRONO — résolution complète contre un compte à rebours ═══
   Le joueur choisit un temps limite, mélange son vrai cube, appuie sur GO
   et doit le résoudre en entier avant la fin. Statistiques : data[skin].chronorev
   (record = meilleur temps réussi ; les échecs comptent comme parties).
   ═══════════════════════════════════════════════════════════════ */
const REV_LIMITS = [60,120,180,300];
function ChronoRevScreen({ onBack, t, skin }){
  const wide = useWide();
  const C = PAL.orange;
  const [ph,setPh] = useState("ready");          // ready | count | playing | done
  const [limit,setLimit] = useState(()=>{ const s=(loadS()[skin]||{}).chronorev; return (s&&s.limit)||120; });
  const [ms,setMs] = useState(0);
  const [count,setCount] = useState(3);
  const [failed,setFailed] = useState(false);
  const [isRecord,setIsRecord] = useState(false);
  const timer = useRef(null);
  const startRef = useRef(0);
  const stats = (loadS()[skin]||{}).chronorev || { best:null, games:0, wins:0, sessions:[] };
  useEffect(()=>()=>clearInterval(timer.current),[]);

  function save(el, ok){
    const d=loadS(); const s2=d[skin]||{}; const st=s2.chronorev||{ best:null, games:0, wins:0, sessions:[] };
    let rec=false;
    if(ok){ st.wins=(st.wins||0)+1; if(st.best==null||el<st.best){ st.best=el; rec=true; } }
    st.games=(st.games||0)+1; st.limit=limit;
    st.sessions=[...(st.sessions||[]),{date:Date.now(),time:el,won:ok,limit:limit*1000}].slice(-50);
    s2.chronorev=st; d[skin]=s2; saveS(d); return rec;
  }
  function begin(){
    setIsRecord(false); setFailed(false); setMs(0); setCount(3); setPh("count");
    let c=3; clearInterval(timer.current);
    timer.current=setInterval(()=>{
      c-=1;
      if(c<=0){
        clearInterval(timer.current); setPh("playing"); startRef.current=Date.now();
        timer.current=setInterval(()=>{
          const el=Date.now()-startRef.current;
          if(el>=limit*1000){ clearInterval(timer.current); setMs(limit*1000); setFailed(true); save(limit*1000,false); setPh("done"); }
          else setMs(el);
        },47);
      } else setCount(c);
    },900);
  }
  function stop(){
    if(ph!=="playing") return;
    clearInterval(timer.current);
    const el=Date.now()-startRef.current; setMs(el);
    setIsRecord(save(el,true)); setPh("done");
  }
  useSpaceKey(()=>{ if(ph==="ready") begin(); else if(ph==="playing") stop(); else if(ph==="done") setPh("ready"); });

  const left = Math.max(0, limit*1000-ms);
  const danger = ph==="playing" && left<15000;
  const mmss = v=>{ const s=Math.ceil(v/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 44px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={C} title={`⏳ ${t.revChronoTile}`} sub={t.revChronoSub}/>
      <div style={{fontWeight:700,fontSize:62,lineHeight:1,margin:"8px 0 4px",fontVariantNumeric:"tabular-nums",
        color:danger?PAL.red:C,textShadow:`0 0 22px ${danger?PAL.red:C}44`,animation:danger?"wiggle .6s ease-in-out infinite":"none"}}>
        {ph==="done"&&!failed ? fmt(ms) : mmss(ph==="ready"?limit*1000:left)}
      </div>
      {ph==="playing"&&<div style={{fontSize:12.5,fontWeight:700,color:PAL.textDim,marginBottom:10}}>{t.revChronoLeft}</div>}

      {ph==="ready"&&(
        <>
          <div style={{marginTop:10,marginBottom:14,width:"100%",display:"flex",justifyContent:"center"}}>
            <Hint color={C} icon="⏳">{t.revChronoReady}</Hint>
          </div>
          <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:PAL.textDim,marginBottom:8}}>{t.revChronoPick.toUpperCase()}</div>
          <div style={{display:"flex",gap:8,width:"100%",maxWidth:340,marginBottom:16}}>
            {REV_LIMITS.map(v=>{ const on=limit===v; return (
              <button key={v} onClick={()=>setLimit(v)} style={{flex:1,border:"none",cursor:"pointer",borderRadius:14,padding:"12px 2px",
                fontWeight:800,fontSize:16,fontFamily:"inherit",color:on?"#1a1228":PAL.textDim,
                background:on?`linear-gradient(180deg,${shade(C,30)},${C} 50%)`:PAL.card,
                boxShadow:on?`0 4px 0 ${shade(C,-60)}`:`0 4px 0 ${PAL.bg2}, 0 0 0 2px ${C}55`}}>{mmss(v*1000)}</button>); })}
          </div>
          <div style={{width:"100%",maxWidth:300}}><CandyBtn onClick={begin} color={C}>{t.go}</CandyBtn></div>
          {isDesktop&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:PAL.textFaint}}>{t.spaceStart}</div>}
          <div style={{display:"flex",gap:10,marginTop:18}}>
            <StatChip label={t.record} value={fmt(stats.best)} color={C}/>
            <StatChip label={t.games} value={stats.games||0} color={PAL.green}/>
            <StatChip label={t.revChronoWins} value={stats.wins||0} color={PAL.gold}/>
          </div>
          <ProgressPanel t={t} stats={{...stats,sessions:(stats.sessions||[]).filter(s=>s.won)}} color={C}/>
        </>
      )}
      {ph==="count"&&(
        <div style={{fontWeight:700,fontSize:110,color:PAL.gold,animation:"pop .3s ease-out",textShadow:`0 0 40px ${PAL.gold}66`}}>{count}</div>
      )}
      {ph==="playing"&&(
        <>
          <TapStop onStop={stop}/>
          <SkinSpinCube skin={skin} size={Math.min(170,window.innerWidth*.42)} glow={C} onClick={stop}/>
          <div style={{marginTop:8,fontSize:18,color:"#ffffff",fontWeight:700}}>{t.cubePlay}</div>
          <div style={{fontSize:15,color:"#ffffff",fontWeight:600,marginTop:6,opacity:.9}}>
            {t.tapCube}{isDesktop&&<span style={{opacity:.8,fontSize:13}}> {t.spaceStop}</span>}
          </div>
        </>
      )}
      {ph==="done"&&(
        <div style={{textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center"}}>
          {isRecord&&<Confetti/>}
          <div style={{fontSize:64}}>{failed?"⌛":"🎉"}</div>
          <div style={{fontWeight:700,fontSize:19,color:failed?PAL.red:PAL.green,marginTop:6}}>{failed?t.revChronoFail:t.revChronoWin}</div>
          {isRecord&&<div style={{fontWeight:700,fontSize:17,color:PAL.gold,marginTop:8,animation:"wiggle .6s ease-in-out 3"}}>{t.newRecord}</div>}
          <div style={{marginTop:16,width:"100%",maxWidth:300}}><CandyBtn onClick={()=>setPh("ready")} color={C}>{t.replay}</CandyBtn></div>
        </div>
      )}
    </div>
  );
}

/* ═══ ÉCRAN UNIVERS — un cube, ses modes, bascule rapide ════════ */
/* ═══ NOTICE DE CHAQUE CUBE : le but du jeu (résoudre le cube en entier), la méthode, les jeux ═══ */
const NOTICE_UI = {
  fr:{ btn:"Notice du cube", btnSub:"Le but du jeu, la méthode et les jeux", title:"Notice", goal:"Le but du jeu", concept:"Le concept",
    how:"Comment y arriver", games:"Les jeux RUR'U'", gamesSub:"Pour t'entraîner et t'amuser en chemin. Touche un jeu pour le lancer.",
    gamesSubDisc:"Pour aller plus loin avec ton cube.", faces:"Les faces opposées", tip:"Attention aux centres", pre:"À savoir avant de commencer",
    s1:"Apprends la méthode", s1t:"Le tutoriel en 8 étapes, animé en 3D, coup par coup.", s1tPre:"Sur un cube Classique d'abord : le tutoriel en 8 étapes, animé en 3D.", s1b:"Ouvrir le tutoriel",
    s2:"Entraîne-toi", s2t:"Travaille une étape à la fois, puis enchaîne tout en 60 secondes.", s2b:"S'entraîner",
    s3:"Bloqué ?", s3t:"Le solveur te donne la solution de ton cube, coup par coup.", s3b:"Ouvrir le solveur" },
  en:{ btn:"Cube guide", btnSub:"The goal, the method and the games", title:"Guide", goal:"The goal", concept:"The idea",
    how:"How to get there", games:"RUR'U' games", gamesSub:"To practise and have fun along the way. Tap a game to start it.",
    gamesSubDisc:"To go further with your cube.", faces:"Opposite faces", tip:"Watch the centres", pre:"Before you start",
    s1:"Learn the method", s1t:"The 8-step tutorial, animated in 3D, move by move.", s1tPre:"On a Classic cube first: the 8-step tutorial, animated in 3D.", s1b:"Open the tutorial",
    s2:"Practise", s2t:"Work on one stage at a time, then chain them all in 60 seconds.", s2b:"Practise",
    s3:"Stuck?", s3t:"The solver gives you your cube's solution, move by move.", s3b:"Open the solver" },
  de:{ btn:"Würfel-Anleitung", btnSub:"Das Spielziel, die Methode und die Spiele", title:"Anleitung", goal:"Das Spielziel", concept:"Die Idee",
    how:"So schaffst du es", games:"Die RUR'U'-Spiele", gamesSub:"Zum Üben und Spaß haben unterwegs. Tippe auf ein Spiel, um es zu starten.",
    gamesSubDisc:"Um mit deinem Würfel weiterzugehen.", faces:"Gegenüberliegende Seiten", tip:"Achte auf die Mittelsteine", pre:"Bevor du anfängst",
    s1:"Lerne die Methode", s1t:"Das Tutorial in 8 Schritten, in 3D animiert, Zug für Zug.", s1tPre:"Zuerst mit einem Klassik-Würfel: das Tutorial in 8 Schritten, in 3D animiert.", s1b:"Tutorial öffnen",
    s2:"Trainiere", s2t:"Übe eine Etappe nach der anderen und verbinde dann alles in 60 Sekunden.", s2b:"Trainieren",
    s3:"Kommst du nicht weiter?", s3t:"Der Löser zeigt dir die Lösung deines Würfels, Zug für Zug.", s3b:"Löser öffnen" },
  it:{"btn": "Guida del cubo", "btnSub": "L'obiettivo, il metodo e i giochi", "title": "Guida", "goal": "L'obiettivo", "concept": "L'idea", "how": "Come arrivarci", "games": "I giochi RUR'U'", "gamesSub": "Per allenarti e divertirti strada facendo. Tocca un gioco per avviarlo.", "gamesSubDisc": "Per andare oltre con il tuo cubo.", "faces": "Facce opposte", "tip": "Attenzione ai centri", "pre": "Prima di iniziare", "s1": "Impara il metodo", "s1t": "Il tutorial in 8 tappe, animato in 3D, mossa dopo mossa.", "s1tPre": "Prima su un cubo Classico: il tutorial in 8 tappe, animato in 3D.", "s1b": "Apri il tutorial", "s2": "Allenati", "s2t": "Lavora una tappa alla volta, poi concatenale tutte in 60 secondi.", "s2b": "Allenati", "s3": "Bloccato?", "s3t": "Il risolutore ti dà la soluzione del tuo cubo, mossa dopo mossa.", "s3b": "Apri il risolutore"},
  es:{"btn": "Guía del cubo", "btnSub": "El objetivo, el método y los juegos", "title": "Guía", "goal": "El objetivo", "concept": "La idea", "how": "Cómo conseguirlo", "games": "Los juegos RUR'U'", "gamesSub": "Para practicar y divertirte por el camino. Toca un juego para empezarlo.", "gamesSubDisc": "Para ir más lejos con tu cubo.", "faces": "Caras opuestas", "tip": "Atención a los centros", "pre": "Antes de empezar", "s1": "Aprende el método", "s1t": "El tutorial en 8 etapas, animado en 3D, movimiento a movimiento.", "s1tPre": "Primero con un cubo Clásico: el tutorial en 8 etapas, animado en 3D.", "s1b": "Abrir el tutorial", "s2": "Practica", "s2t": "Trabaja una etapa cada vez y luego encadénalas todas en 60 segundos.", "s2b": "Practicar", "s3": "¿Atascado?", "s3t": "El solucionador te da la solución de tu cubo, movimiento a movimiento.", "s3b": "Abrir el solucionador"}
};
const NOTICE_MODES = {
  daily:    {ic:"🗓️", fr:["Défi du jour","La même face pour tous, un seul essai par jour."], en:["Daily challenge","The same face for everyone, one try a day."], de:["Tages-Challenge","Gleiche Seite für alle, ein Versuch pro Tag."]},
  face:     {ic:"🎯", fr:["Solo","Reproduis la face affichée le plus vite possible."], en:["Solo","Copy the face shown as fast as you can."], de:["Solo","Bilde die gezeigte Seite so schnell wie möglich nach."]},
  reverse:  {ic:"⏳", fr:["Reverse","Finis la face avant la fin du compte à rebours."], en:["Reverse","Finish the face before the countdown ends."], de:["Reverse","Werde mit der Seite fertig, bevor der Countdown abläuft."]},
  blind:    {ic:"🙈", fr:["Blind","Mémorise la face, puis refais-la de mémoire."], en:["Blind","Memorise the face, then make it from memory."], de:["Blind","Merk dir die Seite und bau sie aus dem Gedächtnis nach."]},
  motifs:   {ic:"🔤", fr:["Motifs","Dessine lettres et formes en deux couleurs."], en:["Patterns","Draw letters and shapes in two colours."], de:["Muster","Zeichne Buchstaben und Formen in zwei Farben."]},
  chrono:   {ic:"⏱️", fr:["Chrono Cube","Chronomètre ta résolution complète."], en:["Cube timer","Time your full solve."], de:["Würfel-Timer","Miss die Zeit für deine Komplettlösung."]},
  chronorev:{ic:"⏳", fr:["Reverse Chrono","Résous tout le cube avant la fin du temps."], en:["Reverse timer","Solve the whole cube before time runs out."], de:["Reverse-Timer","Löse den ganzen Würfel, bevor die Zeit abläuft."]},
  duel:     {ic:"⚔️", fr:["Duel","À deux, 5 manches, sur un seul téléphone."], en:["Duel","Two players, 5 rounds, one phone."], de:["Duell","Zu zweit, 5 Runden, auf einem Handy."]},
  duelsolve:{ic:"🏆", fr:["Duel résolution","Le premier qui résout tout son cube gagne."], en:["Solve duel","First to solve the whole cube wins."], de:["Löse-Duell","Wer zuerst den ganzen Würfel löst, gewinnt."]},
  cube3d:   {ic:"👆", fr:["Cube 3D","Un cube virtuel à résoudre au doigt."], en:["3D cube","A virtual cube to solve with your finger."], de:["3D-Würfel","Ein virtueller Würfel, mit dem Finger zu lösen."]},
  symbols:  {ic:"📖", fr:["Les 48 symboles","Touche un symbole pour savoir ce qu'il veut dire."], en:["The 48 symbols","Tap a symbol to learn what it means."], de:["Die 48 Symbole","Tippe auf ein Symbol, um zu erfahren, was es bedeutet."]},
  quiz:     {ic:"⭐", fr:["Quiz","4 questions par face, une étoile à gagner."], en:["Quiz","4 questions per face, a star to win."], de:["Quiz","4 Fragen pro Seite, ein Stern zu gewinnen."]},
};
const NOTICE = {
  monstro:{ color:"#2fd46b", logo:LG_MONSTRO, img:HC_MONSTRO, solver:true,
    modes:["chrono","duelsolve","cube3d","daily","face","reverse","blind","motifs","duel"],
    fr:{ lvl:"Débutant et confirmé", tag:"54 monstres, 6 couleurs, 1 cube à résoudre.",
      concept:"Un vrai cube 3×3 où chaque case est un monstre rigolo. Il se tourne comme un Rubik's Cube : chaque mouvement mélange les monstres.",
      goal:"Résoudre complètement le cube : chaque face retrouve une seule couleur, avec tous ses monstres réunis.",
      tip:"Chaque monstre du centre doit être bien droit. Une face n'est finie que si ses 9 monstres sont à l'endroit." },
    en:{ lvl:"Beginner & intermediate", tag:"54 monsters, 6 colours, 1 cube to solve.",
      concept:"A real 3×3 cube where every square is a funny monster. It turns like a Rubik's Cube: every move mixes up the monsters.",
      goal:"Solve the whole cube: every face gets back to a single colour, with all its monsters together.",
      tip:"Every centre monster must be upright. A face is only finished when its 9 monsters are the right way up." },
    de:{ lvl:"Anfänger und Fortgeschrittene",
      tag:"54 Monster, 6 Farben, 1 Würfel zum Lösen.",
      concept:"Ein echter 3×3-Würfel, bei dem jedes Feld ein lustiges Monster ist. Er dreht sich wie ein Zauberwürfel: Jeder Zug mischt die Monster.",
      goal:"Den Würfel komplett lösen: Jede Seite hat wieder nur eine Farbe, mit all ihren Monstern zusammen.",
      tip:"Jedes Monster in der Mitte muss aufrecht stehen. Eine Seite ist erst fertig, wenn ihre 9 Monster richtig herum sind." } },
  classic:{ color:"#c69c6d", logo:LG_CLASSIC, img:HC_CLASSIC, solver:true,
    modes:["chrono","duelsolve","cube3d","daily","face","reverse","blind","motifs","duel"],
    fr:{ lvl:"Débutant et expert", tag:"Le 3×3 pour aller toujours plus vite.",
      concept:"Le cube 3×3 aux six couleurs, réglé pour tourner vite et sans accroc. Idéal pour apprendre, s'entraîner et battre ses records.",
      goal:"Résoudre complètement le cube : remettre chaque face d'une seule couleur. Puis le refaire, de plus en plus vite." },
    en:{ lvl:"Beginner & expert", tag:"The 3×3 built for speed.",
      concept:"The six-colour 3×3, tuned to turn fast and smoothly. Perfect to learn, practise and beat your records.",
      goal:"Solve the whole cube: bring every face back to a single colour. Then do it again, faster and faster." },
    de:{ lvl:"Anfänger und Experten",
      tag:"Der 3×3 für immer mehr Tempo.",
      concept:"Der 3×3-Würfel mit sechs Farben, eingestellt für schnelles, ruckelfreies Drehen. Ideal zum Lernen, Üben und Rekorde brechen.",
      goal:"Den Würfel komplett lösen: Jede Seite wieder in einer einzigen Farbe. Dann nochmal, immer schneller." } },
  sudoku:{ color:"#38b6ff", logo:LG_SUDOKU, img:HC_SUDOKU, solver:true,
    modes:["chrono","duelsolve","cube3d","daily","face","reverse","blind","motifs","duel"],
    fr:{ lvl:"Débutant", tag:"Des chiffres, des couleurs, de la logique.",
      concept:"Un cube 3×3 où chaque case porte un chiffre de 1 à 9. Les couleurs ne suffisent plus : il faut aussi lire les chiffres.",
      goal:"Résoudre complètement le cube : chaque face d'une seule couleur, avec ses chiffres de 1 à 9.",
      tip:"Le chiffre du centre doit être à l'endroit, comme les 8 autres. Une face n'est finie que si tous ses chiffres sont droits." },
    en:{ lvl:"Beginner", tag:"Numbers, colours and logic.",
      concept:"A 3×3 cube where every square carries a number from 1 to 9. Colours are not enough: you also have to read the numbers.",
      goal:"Solve the whole cube: every face a single colour, with its numbers 1 to 9.",
      tip:"The centre number must be upright, like the other 8. A face is only finished when all its numbers are the right way up." },
    de:{ lvl:"Anfänger",
      tag:"Ziffern, Farben und Logik.",
      concept:"Ein 3×3-Würfel, bei dem jedes Feld eine Ziffer von 1 bis 9 trägt. Die Farben reichen nicht mehr: Du musst auch die Ziffern lesen.",
      goal:"Den Würfel komplett lösen: Jede Seite in einer einzigen Farbe, mit ihren Ziffern von 1 bis 9.",
      tip:"Die Ziffer in der Mitte muss aufrecht stehen, wie die 8 anderen. Eine Seite ist erst fertig, wenn alle ihre Ziffern richtig herum sind." } },
  illusion:{ color:"#8b5cf6", logo:LG_ILLUSION, img:HC_ILLUSION, solver:true,
    modes:["chrono","duelsolve","cube3d","daily","face","reverse","blind","motifs","duel"],
    fr:{ lvl:"Débutant", tag:"Des motifs qui trompent l'œil.",
      concept:"Chaque case porte un motif géométrique qui joue avec ton regard. Un cube de collection, aussi beau à regarder qu'à faire tourner.",
      goal:"Résoudre complètement le cube : chaque face retrouve une seule couleur. Attention, les motifs jouent des tours à ton œil !" },
    en:{ lvl:"Beginner", tag:"Patterns that fool the eye.",
      concept:"Every square carries a geometric pattern that plays with your eyes. A collector's cube, as nice to look at as it is to turn.",
      goal:"Solve the whole cube: every face gets back to a single colour. Careful, the patterns play tricks on your eyes!" },
    de:{ lvl:"Anfänger",
      tag:"Muster, die das Auge täuschen.",
      concept:"Jedes Feld trägt ein geometrisches Muster, das mit deinem Blick spielt. Ein Sammlerwürfel, so schön zum Anschauen wie zum Drehen.",
      goal:"Den Würfel komplett lösen: Jede Seite hat wieder nur eine Farbe. Vorsicht, die Muster spielen deinem Auge Streiche!" } },
  chesscube:{ color:"#ffcc33", logo:LG_CHESSCUBE, img:HC_CHESS3D, solver:false,
    modes:["chrono","chronorev","duelsolve","chess3d"],
    fr:{ lvl:"Confirmé", tag:"Une pièce d'échecs géante sur chaque face.",
      concept:"Chaque face cache une grande pièce d'échecs, découpée en 9 morceaux. Dès que tu tournes le cube, les pièces se mélangent comme un puzzle.",
      goal:"Résoudre complètement le cube : reconstituer les 6 pièces d'échecs, entières et bien droites.",
      tip:"Le centre de chaque face doit être bien droit : une pièce couchée n'est pas terminée.",
      pre:"Avant le Chess Cube, il faut savoir résoudre un cube Classique. Apprends la méthode avec lui, puis applique-la ici." },
    en:{ lvl:"Intermediate", tag:"A giant chess piece on every face.",
      concept:"Every face hides a big chess piece cut into 9 parts. As soon as you turn the cube, the pieces mix up like a puzzle.",
      goal:"Solve the whole cube: rebuild the 6 chess pieces, complete and upright.",
      tip:"The centre of every face must be upright: a piece lying on its side is not finished.",
      pre:"Before the Chess Cube, you need to know how to solve a Classic cube. Learn the method with it, then apply it here." },
    de:{ lvl:"Fortgeschritten",
      tag:"Eine riesige Schachfigur auf jeder Seite.",
      concept:"Jede Seite verbirgt eine große Schachfigur, in 9 Teile zerschnitten. Sobald du den Würfel drehst, mischen sich die Figuren wie ein Puzzle.",
      goal:"Den Würfel komplett lösen: die 6 Schachfiguren wieder zusammensetzen, vollständig und aufrecht.",
      tip:"Die Mitte jeder Seite muss aufrecht stehen: Eine liegende Figur ist nicht fertig.",
      pre:"Vor dem Chess Cube musst du einen Klassik-Würfel lösen können. Lerne die Methode mit ihm und wende sie dann hier an." } },
  sudocolor:{ color:"#9b4dde", logo:LG_SUDOCOLOR, img:HC_SUDOCOLOR, solver:false,
    modes:["chrono","chronorev","duelsolve","scol3d"],
    fr:{ lvl:"Expert", tag:"Un sudoku de couleurs sur chaque face.",
      concept:"Chaque pièce du cube est d'une seule couleur, avec son propre symbole. Il y a 9 couleurs : comme dans un sudoku, chaque face résolue les montre toutes les 9, une seule fois chacune.",
      goal:"Résoudre complètement le cube : remettre chaque pièce à sa place pour que les 6 faces retrouvent leurs 9 couleurs, exactement comme sur le cube neuf.",
      tip:"Les faces ne sont pas unies : ne cherche pas une couleur par face. Repère plutôt le centre de chaque face et la place de chaque couleur autour de lui. Le centre doit être bien droit.",
      pre:"Avant le Sudocouleur, il faut savoir résoudre un cube Classique. Apprends la méthode avec lui, puis applique-la ici." },
    en:{ lvl:"Expert", tag:"A colour sudoku on every face.",
      concept:"Every piece of the cube is a single colour, with its own symbol. There are 9 colours: like in a sudoku, every solved face shows all 9 of them, each one only once.",
      goal:"Solve the whole cube: put every piece back in place so all 6 faces get their 9 colours back, exactly like a brand-new cube.",
      tip:"The faces are not a single colour: don't look for one colour per face. Instead, find the centre of each face and where each colour sits around it. The centre must be upright.",
      pre:"Before the Sudocolour, you need to know how to solve a Classic cube. Learn the method with it, then apply it here." },
    de:{ lvl:"Experte",
      tag:"Ein Farben-Sudoku auf jeder Seite.",
      concept:"Jedes Teil des Würfels hat eine einzige Farbe, mit seinem eigenen Symbol. Es gibt 9 Farben: Wie bei einem Sudoku zeigt jede gelöste Seite alle 9, jede nur einmal.",
      goal:"Den Würfel komplett lösen: jedes Teil an seinen Platz bringen, damit alle 6 Seiten wieder ihre 9 Farben zeigen, genau wie bei einem neuen Würfel.",
      tip:"Die Seiten sind nicht einfarbig: Suche nicht eine Farbe pro Seite. Finde lieber die Mitte jeder Seite und den Platz jeder Farbe drumherum. Die Mitte muss aufrecht stehen.",
      pre:"Vor dem Sudofarbe-Würfel musst du einen Klassik-Würfel lösen können. Lerne die Methode mit ihm und wende sie dann hier an." } },
  sudomono:{ color:"#ff3b4e", logo:LG_SUDOMONO, img:HC_SUDOMONO, solver:false,
    modes:["chrono","chronorev","duelsolve","sudo3d"],
    fr:{ lvl:"Expert", tag:"Le même motif sur les 6 faces.",
      concept:"Les 6 faces portent le même motif, avec les chiffres de 1 à 9. Les couleurs ne t'aident plus : seuls les chiffres te guident.",
      goal:"Résoudre complètement le cube : remettre les chiffres de 1 à 9 à leur place sur les 6 faces, bien droits.",
      tip:"Le chiffre du centre doit être droit, comme les autres. Lis chaque chiffre dans le bon sens : à l'envers, un 6 ressemble à un 9.",
      pre:"C'est le défi expert de la collection : avant de t'y attaquer, il faut savoir résoudre un cube Classique." },
    en:{ lvl:"Expert", tag:"The same pattern on all 6 faces.",
      concept:"All 6 faces carry the same pattern, with the numbers 1 to 9. Colours no longer help: only the numbers guide you.",
      goal:"Solve the whole cube: put the numbers 1 to 9 back in place on all 6 faces, the right way up.",
      tip:"The centre number must be upright, like the others. Read every number the right way up: upside down, a 6 looks like a 9.",
      pre:"This is the expert challenge of the collection: before taking it on, you need to know how to solve a Classic cube." },
    de:{ lvl:"Experte",
      tag:"Das gleiche Muster auf allen 6 Seiten.",
      concept:"Alle 6 Seiten tragen das gleiche Muster, mit den Ziffern 1 bis 9. Die Farben helfen dir nicht mehr: Nur die Ziffern führen dich.",
      goal:"Den Würfel komplett lösen: die Ziffern 1 bis 9 auf allen 6 Seiten wieder an ihren Platz bringen, aufrecht.",
      tip:"Die Ziffer in der Mitte muss aufrecht stehen, wie die anderen. Lies jede Ziffer richtig herum: Auf dem Kopf sieht eine 6 aus wie eine 9.",
      pre:"Das ist die Experten-Herausforderung der Kollektion: Bevor du sie angehst, musst du einen Klassik-Würfel lösen können." } },
  savants:{ color:"#a066ff", logo:LG_SAVANTS, img:HC_SAVANTS, solver:false, disc:true,
    modes:["symbols","quiz","kchrono","k3d"],
    fr:{ lvl:"Débutant", tag:"6 génies, 48 symboles à découvrir.",
      concept:"Chaque face est consacrée à un grand savant : son portrait au centre, entouré de 8 symboles de ses découvertes.",
      goal:"Résoudre complètement le cube : réunir chaque savant avec ses 8 symboles. Puis découvrir ce que chaque symbole raconte.",
      tip:"Le portrait du savant doit être bien droit. Une face n'est finie que si le portrait et ses 8 symboles sont à l'endroit.",
      faces:[["Einstein","Curie"],["Darwin","Newton"],["Tesla","Galilée"]] },
    en:{ lvl:"Beginner", tag:"6 geniuses, 48 symbols to discover.",
      concept:"Every face is dedicated to a great scientist: their portrait in the centre, surrounded by 8 symbols of their discoveries.",
      goal:"Solve the whole cube: bring each scientist back together with their 8 symbols. Then discover what each symbol tells.",
      tip:"The scientist's portrait must be upright. A face is only finished when the portrait and its 8 symbols are the right way up.",
      faces:[["Einstein","Curie"],["Darwin","Newton"],["Tesla","Galileo"]] },
    de:{ lvl:"Anfänger",
      tag:"6 Genies, 48 Symbole zum Entdecken.",
      concept:"Jede Seite ist einem großen Wissenschaftler gewidmet: sein Porträt in der Mitte, umgeben von 8 Symbolen seiner Entdeckungen.",
      goal:"Den Würfel komplett lösen: jeden Wissenschaftler mit seinen 8 Symbolen vereinen. Dann entdecken, was jedes Symbol erzählt.",
      tip:"Das Porträt des Wissenschaftlers muss aufrecht stehen. Eine Seite ist erst fertig, wenn das Porträt und seine 8 Symbole richtig herum sind.",
      faces:[["Einstein", "Curie"], ["Darwin", "Newton"], ["Tesla", "Galilei"]] } },
  civi:{ color:"#ff8a1a", logo:LG_CIVI, img:HC_CIVI, solver:false, disc:true,
    modes:["symbols","quiz","kchrono","k3d"],
    fr:{ lvl:"Débutant", tag:"6 civilisations, 48 symboles gravés.",
      concept:"Chaque face raconte une civilisation : son emblème au centre, entouré de 8 symboles gravés dans la pierre.",
      goal:"Résoudre complètement le cube : réunir chaque civilisation avec ses 8 symboles. Puis découvrir ce que chaque symbole signifie.",
      tip:"L'emblème de la civilisation doit être bien droit. Une face n'est finie que si l'emblème et ses 8 symboles sont à l'endroit.",
      faces:[["Maya","Rapa Nui"],["Mésopotamie","Rome"],["Égypte","Chine"]] },
    en:{ lvl:"Beginner", tag:"6 civilisations, 48 carved symbols.",
      concept:"Every face tells the story of a civilisation: its emblem in the centre, surrounded by 8 symbols carved in stone.",
      goal:"Solve the whole cube: bring each civilisation back together with its 8 symbols. Then discover what each symbol means.",
      tip:"The civilisation's emblem must be upright. A face is only finished when the emblem and its 8 symbols are the right way up.",
      faces:[["Maya","Rapa Nui"],["Mesopotamia","Rome"],["Egypt","China"]] },
    de:{ lvl:"Anfänger",
      tag:"6 Zivilisationen, 48 gemeißelte Symbole.",
      concept:"Jede Seite erzählt von einer Zivilisation: ihr Emblem in der Mitte, umgeben von 8 in Stein gemeißelten Symbolen.",
      goal:"Den Würfel komplett lösen: jede Zivilisation mit ihren 8 Symbolen vereinen. Dann entdecken, was jedes Symbol bedeutet.",
      tip:"Das Emblem der Zivilisation muss aufrecht stehen. Eine Seite ist erst fertig, wenn das Emblem und seine 8 Symbole richtig herum sind.",
      faces:[["Maya", "Rapa Nui"], ["Mesopotamien", "Rom"], ["Ägypten", "China"]] } },
};
/* Italien / espagnol des notices */
const NOTICE_IT_ES = { it:{"modes": {"daily": ["Sfida del giorno", "La stessa faccia per tutti, un tentativo al giorno."], "face": ["Solo", "Rifai la faccia mostrata il più in fretta possibile."], "reverse": ["Reverse", "Finisci la faccia prima della fine del conto alla rovescia."], "blind": ["Alla cieca", "Memorizza la faccia, poi rifalla a memoria."], "motifs": ["Motivi", "Disegna lettere e forme in due colori."], "chrono": ["Crono cubo", "Cronometra la tua risoluzione completa."], "chronorev": ["Crono inverso", "Risolvi tutto il cubo prima che scada il tempo."], "duel": ["Duello", "In due, 5 manche, su un solo telefono."], "duelsolve": ["Duello risoluzione", "Vince il primo che risolve tutto il cubo."], "cube3d": ["Cubo 3D", "Un cubo virtuale da risolvere con il dito."], "symbols": ["I 48 simboli", "Tocca un simbolo per sapere cosa significa."], "quiz": ["Quiz", "4 domande per faccia, una stella da vincere."]}, "kinds": {"monstro": {"lvl": "Principiante e intermedio", "tag": "54 mostri, 6 colori, 1 cubo da risolvere.", "concept": "Un vero cubo 3×3 in cui ogni casella è un mostro buffo. Gira come un cubo classico: ogni mossa mescola i mostri.", "goal": "Risolvi tutto il cubo: ogni faccia torna di un solo colore, con tutti i suoi mostri riuniti.", "tip": "Ogni mostro centrale deve essere dritto. Una faccia è finita solo quando i suoi 9 mostri sono nel verso giusto."}, "classic": {"lvl": "Principiante ed esperto", "tag": "Il 3×3 pensato per la velocità.", "concept": "Il 3×3 a sei colori, regolato per girare veloce e fluido. Perfetto per imparare, allenarsi e battere i propri record.", "goal": "Risolvi tutto il cubo: riporta ogni faccia a un solo colore. Poi rifallo, sempre più veloce."}, "sudoku": {"lvl": "Principiante", "tag": "Numeri, colori e logica.", "concept": "Un cubo 3×3 in cui ogni casella porta un numero da 1 a 9. I colori non bastano: devi anche leggere i numeri.", "goal": "Risolvi tutto il cubo: ogni faccia di un solo colore, con i suoi numeri da 1 a 9.", "tip": "Il numero centrale deve essere dritto, come gli altri 8. Una faccia è finita solo quando tutti i suoi numeri sono nel verso giusto."}, "illusion": {"lvl": "Principiante", "tag": "Motivi che ingannano l'occhio.", "concept": "Ogni casella porta un motivo geometrico che gioca con i tuoi occhi. Un cubo da collezione, bello da guardare quanto da girare.", "goal": "Risolvi tutto il cubo: ogni faccia torna di un solo colore. Attenzione, i motivi ingannano l'occhio!"}, "chesscube": {"lvl": "Intermedio", "tag": "Un pezzo degli scacchi gigante su ogni faccia.", "concept": "Ogni faccia nasconde un grande pezzo degli scacchi diviso in 9 parti. Appena giri il cubo, i pezzi si mescolano come un puzzle.", "goal": "Risolvi tutto il cubo: ricomponi i 6 pezzi degli scacchi, completi e dritti.", "tip": "Il centro di ogni faccia deve essere dritto: un pezzo coricato non è finito.", "pre": "Prima del Chess Cube devi saper risolvere un cubo Classico. Impara il metodo con lui, poi applicalo qui."}, "sudocolor": {"lvl": "Esperto", "tag": "Un sudoku di colori su ogni faccia.", "concept": "Ogni pezzo del cubo è di un solo colore, con il suo simbolo. Ci sono 9 colori: come in un sudoku, ogni faccia risolta li mostra tutti e 9, ognuno una sola volta.", "goal": "Risolvi tutto il cubo: rimetti ogni pezzo al suo posto perché le 6 facce ritrovino i loro 9 colori, esattamente come un cubo nuovo.", "tip": "Le facce non sono di un solo colore: non cercare un colore per faccia. Trova invece il centro di ogni faccia e dove si trova ogni colore intorno. Il centro deve essere dritto.", "pre": "Prima del Sudocolore devi saper risolvere un cubo Classico. Impara il metodo con lui, poi applicalo qui."}, "sudomono": {"lvl": "Esperto", "tag": "Lo stesso motivo su tutte e 6 le facce.", "concept": "Tutte e 6 le facce portano lo stesso motivo, con i numeri da 1 a 9. I colori non aiutano più: ti guidano solo i numeri.", "goal": "Risolvi tutto il cubo: rimetti al loro posto i numeri da 1 a 9 su tutte e 6 le facce, nel verso giusto.", "tip": "Il numero centrale deve essere dritto, come gli altri. Leggi ogni numero nel verso giusto: capovolto, un 6 sembra un 9.", "pre": "È la sfida esperta della collezione: prima di affrontarla devi saper risolvere un cubo Classico."}, "savants": {"lvl": "Principiante", "tag": "6 geni, 48 simboli da scoprire.", "concept": "Ogni faccia è dedicata a un grande scienziato: il suo ritratto al centro, circondato da 8 simboli delle sue scoperte.", "goal": "Risolvi tutto il cubo: riunisci ogni scienziato con i suoi 8 simboli. Poi scopri cosa racconta ogni simbolo.", "tip": "Il ritratto dello scienziato deve essere dritto. Una faccia è finita solo quando il ritratto e i suoi 8 simboli sono nel verso giusto.", "faces": [["Einstein", "Curie"], ["Darwin", "Newton"], ["Tesla", "Galileo"]]}, "civi": {"lvl": "Principiante", "tag": "6 civiltà, 48 simboli scolpiti.", "concept": "Ogni faccia racconta una civiltà: il suo emblema al centro, circondato da 8 simboli scolpiti nella pietra.", "goal": "Risolvi tutto il cubo: riunisci ogni civiltà con i suoi 8 simboli. Poi scopri cosa significa ogni simbolo.", "tip": "L'emblema della civiltà deve essere dritto. Una faccia è finita solo quando l'emblema e i suoi 8 simboli sono nel verso giusto.", "faces": [["Maya", "Rapa Nui"], ["Mesopotamia", "Roma"], ["Egitto", "Cina"]]}}},
  es:{"modes": {"daily": ["Reto del día", "La misma cara para todos, un intento al día."], "face": ["Solo", "Reproduce la cara mostrada lo más rápido posible."], "reverse": ["Reverse", "Termina la cara antes de que acabe la cuenta atrás."], "blind": ["A ciegas", "Memoriza la cara y rehazla de memoria."], "motifs": ["Motivos", "Dibuja letras y formas en dos colores."], "chrono": ["Crono cubo", "Cronometra tu resolución completa."], "chronorev": ["Crono inverso", "Resuelve todo el cubo antes de que se acabe el tiempo."], "duel": ["Duelo", "Dos jugadores, 5 rondas, un solo móvil."], "duelsolve": ["Duelo de resolución", "Gana el primero que resuelve todo el cubo."], "cube3d": ["Cubo 3D", "Un cubo virtual para resolver con el dedo."], "symbols": ["Los 48 símbolos", "Toca un símbolo para saber qué significa."], "quiz": ["Quiz", "4 preguntas por cara, una estrella que ganar."]}, "kinds": {"monstro": {"lvl": "Principiante e intermedio", "tag": "54 monstruos, 6 colores, 1 cubo que resolver.", "concept": "Un cubo 3×3 de verdad en el que cada casilla es un monstruo divertido. Gira como un cubo clásico: cada movimiento mezcla los monstruos.", "goal": "Resuelve todo el cubo: cada cara vuelve a ser de un solo color, con todos sus monstruos juntos.", "tip": "Cada monstruo del centro debe estar derecho. Una cara solo está terminada cuando sus 9 monstruos están en el sentido correcto."}, "classic": {"lvl": "Principiante y experto", "tag": "El 3×3 pensado para la velocidad.", "concept": "El 3×3 de seis colores, ajustado para girar rápido y suave. Perfecto para aprender, practicar y batir tus récords.", "goal": "Resuelve todo el cubo: devuelve cada cara a un solo color. Y luego vuelve a hacerlo, cada vez más rápido."}, "sudoku": {"lvl": "Principiante", "tag": "Números, colores y lógica.", "concept": "Un cubo 3×3 en el que cada casilla lleva un número del 1 al 9. Los colores no bastan: también tienes que leer los números.", "goal": "Resuelve todo el cubo: cada cara de un solo color, con sus números del 1 al 9.", "tip": "El número del centro debe estar derecho, como los otros 8. Una cara solo está terminada cuando todos sus números están en el sentido correcto."}, "illusion": {"lvl": "Principiante", "tag": "Motivos que engañan al ojo.", "concept": "Cada casilla lleva un motivo geométrico que juega con tus ojos. Un cubo de colección, tan bonito de mirar como de girar.", "goal": "Resuelve todo el cubo: cada cara vuelve a ser de un solo color. ¡Cuidado, los motivos engañan a la vista!"}, "chesscube": {"lvl": "Intermedio", "tag": "Una pieza de ajedrez gigante en cada cara.", "concept": "Cada cara esconde una gran pieza de ajedrez cortada en 9 partes. En cuanto giras el cubo, las piezas se mezclan como un puzle.", "goal": "Resuelve todo el cubo: reconstruye las 6 piezas de ajedrez, completas y derechas.", "tip": "El centro de cada cara debe estar derecho: una pieza tumbada no está terminada.", "pre": "Antes del Chess Cube, tienes que saber resolver un cubo Clásico. Aprende el método con él y luego aplícalo aquí."}, "sudocolor": {"lvl": "Experto", "tag": "Un sudoku de colores en cada cara.", "concept": "Cada pieza del cubo es de un solo color, con su propio símbolo. Hay 9 colores: como en un sudoku, cada cara resuelta los muestra los 9, cada uno una sola vez.", "goal": "Resuelve todo el cubo: pon cada pieza en su sitio para que las 6 caras recuperen sus 9 colores, exactamente como un cubo nuevo.", "tip": "Las caras no son de un solo color: no busques un color por cara. Busca el centro de cada cara y dónde va cada color a su alrededor. El centro debe estar derecho.", "pre": "Antes del Sudocolor, tienes que saber resolver un cubo Clásico. Aprende el método con él y luego aplícalo aquí."}, "sudomono": {"lvl": "Experto", "tag": "El mismo motivo en las 6 caras.", "concept": "Las 6 caras llevan el mismo motivo, con los números del 1 al 9. Los colores ya no ayudan: solo te guían los números.", "goal": "Resuelve todo el cubo: vuelve a colocar los números del 1 al 9 en las 6 caras, en el sentido correcto.", "tip": "El número del centro debe estar derecho, como los demás. Lee cada número en el sentido correcto: al revés, un 6 parece un 9.", "pre": "Es el reto experto de la colección: antes de afrontarlo, tienes que saber resolver un cubo Clásico."}, "savants": {"lvl": "Principiante", "tag": "6 genios, 48 símbolos por descubrir.", "concept": "Cada cara está dedicada a un gran científico: su retrato en el centro, rodeado de 8 símbolos de sus descubrimientos.", "goal": "Resuelve todo el cubo: reúne a cada científico con sus 8 símbolos. Luego descubre lo que cuenta cada símbolo.", "tip": "El retrato del científico debe estar derecho. Una cara solo está terminada cuando el retrato y sus 8 símbolos están en el sentido correcto.", "faces": [["Einstein", "Curie"], ["Darwin", "Newton"], ["Tesla", "Galileo"]]}, "civi": {"lvl": "Principiante", "tag": "6 civilizaciones, 48 símbolos tallados.", "concept": "Cada cara cuenta una civilización: su emblema en el centro, rodeado de 8 símbolos tallados en piedra.", "goal": "Resuelve todo el cubo: reúne cada civilización con sus 8 símbolos. Luego descubre lo que significa cada símbolo.", "tip": "El emblema de la civilización debe estar derecho. Una cara solo está terminada cuando el emblema y sus 8 símbolos están en el sentido correcto.", "faces": [["Maya", "Rapa Nui"], ["Mesopotamia", "Roma"], ["Egipto", "China"]]}}} };
for(const L of ["it","es"]){ const s=NOTICE_IT_ES[L];
  for(const id in s.modes) if(NOTICE_MODES[id]) NOTICE_MODES[id][L]=s.modes[id];
  for(const k in s.kinds) if(NOTICE[k]) NOTICE[k][L]=s.kinds[k]; }
NOTICE_MODES.chess3d = NOTICE_MODES.cube3d; NOTICE_MODES.sudo3d = NOTICE_MODES.cube3d; NOTICE_MODES.scol3d = NOTICE_MODES.cube3d;
NOTICE_MODES.kchrono = NOTICE_MODES.chrono; NOTICE_MODES.k3d = NOTICE_MODES.cube3d;

/* bouton « Notice du cube », en tête des pages de cube */
function NoticeBtn({ t, color, onClick, tone, maxWidth=420, mt=14 }){
  const L = LANG_OF(t); const u = NOTICE_UI[L] || NOTICE_UI.en;
  const light = tone==="paper"||tone==="wood"||tone==="mono-light";
  const ink = tone==="paper"?"#132a4d":tone==="wood"?"#4a3418":"#ffffff";
  const bg  = tone==="paper"?"#ffffff":tone==="wood"?"#fbeed8":tone==="neon"?"#161236":tone==="mono"?"#ffffff":PAL.card;
  const ink2= tone==="mono"?"#0d0d0d":ink;
  const ring= tone==="paper"?"#2a4570":tone==="wood"?"#c69c6d":tone==="mono"?"#ffffff":color;
  const sh  = tone==="paper"?"#2a4570":tone==="wood"?"#8a6539":tone==="mono"?"#8a8a8f":PAL.bg2;
  return (
    <button onClick={onClick} style={{marginTop:mt,width:"100%",maxWidth,border:"none",cursor:"pointer",fontFamily:"inherit",borderRadius:18,padding:"12px 16px",
      display:"flex",alignItems:"center",gap:12,textAlign:"left",background:bg,boxShadow:`0 4px 0 ${sh}, 0 0 0 2px ${ring}`,boxSizing:"border-box"}}>
      <span style={{width:42,height:42,flexShrink:0,borderRadius:13,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,
        background:color,color:"#ffffff",boxShadow:`0 3px 0 ${shade(color,-45)}`}}>📖</span>
      <span style={{flex:1,minWidth:0}}>
        <span style={{display:"block",fontWeight:800,fontSize:16,color:ink2}}>{u.btn}</span>
        <span style={{display:"block",fontSize:13,fontWeight:600,color:ink2,opacity:.8,marginTop:2}}>{u.btnSub}</span>
      </span>
      <span style={{fontSize:20,color:ink2}}>→</span>
    </button>
  );
}

function NoticeScreen({ t, kind, onBack, onMode, onTuto, onDrills, onSolver }){
  const L = LANG_OF(t); const u = NOTICE_UI[L] || NOTICE_UI.en;
  const N = NOTICE[kind] || NOTICE.classic; const d = N[L] || N.en; const c = N.color;
  const W = 440;
  const sec = (txt)=><div style={{width:"100%",maxWidth:W,fontSize:13,fontWeight:800,letterSpacing:1.6,color:shade(c,40),margin:"22px 0 10px",textTransform:"uppercase"}}>{txt}</div>;
  const card = {width:"100%",maxWidth:W,boxSizing:"border-box",background:PAL.card,borderRadius:18,padding:"14px 16px"};
  const steps = [[u.s1,d.pre?u.s1tPre:u.s1t,u.s1b,onTuto,"🎓"],[u.s2,u.s2t,u.s2b,onDrills,"📈"]].concat(N.solver?[[u.s3,u.s3t,u.s3b,onSolver,"🔍"]]:[]);
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 60px",minHeight:"100vh",position:"relative",zIndex:1}}>
      <Header onBack={onBack} t={t} color={c} border={c} maxWidth={W} title={u.title}/>
      {/* présentation */}
      <div style={{...card,display:"flex",gap:14,alignItems:"center",boxShadow:`0 0 0 2px ${c}`}}>
        <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:9}}>
          <img src={N.logo} alt="" draggable={false} style={{width:"100%",maxWidth:320,height:"auto",display:"block",margin:"0 auto"}}/>
          <div style={{fontSize:15,fontWeight:700,color:PAL.text,lineHeight:1.3,textAlign:"center"}}>{d.tag}</div>
          <span style={{alignSelf:"center",fontSize:12.5,fontWeight:800,borderRadius:999,padding:"4px 11px",background:c,color:"#17171d"}}>{d.lvl}</span>
        </div>
      </div>
      {/* le but du jeu, en premier */}
      {sec(u.goal)}
      <div style={{...card,background:`linear-gradient(135deg,${shade(c,-55)},${PAL.card})`,boxShadow:`0 0 0 2px ${c}`,display:"flex",gap:12,alignItems:"flex-start"}}>
        <span style={{fontSize:26,color:c,flexShrink:0,lineHeight:1}}>🏆</span>
        <div style={{fontSize:16,fontWeight:700,color:"#ffffff",lineHeight:1.45}}>{d.goal}</div>
      </div>
      {d.pre&&<div style={{...card,marginTop:10,display:"flex",gap:12,alignItems:"flex-start",background:"#2a1d0a",boxShadow:`0 0 0 1.5px ${PAL.gold}`}}>
        <span style={{fontSize:22,color:PAL.gold,flexShrink:0,lineHeight:1}}>⚠️</span>
        <div><div style={{fontSize:14,fontWeight:800,color:PAL.gold}}>{u.pre}</div>
          <div style={{fontSize:14,color:"#ffffff",lineHeight:1.5,marginTop:3}}>{d.pre}</div></div>
      </div>}
      {sec(u.concept)}
      <div style={{...card,fontSize:14.5,fontWeight:500,color:PAL.text,lineHeight:1.55}}>{d.concept}</div>
      {d.faces&&<>
        {sec(u.faces)}
        <div style={{width:"100%",maxWidth:W,display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8}}>
          {d.faces.map((p,i)=><div key={i} style={{background:PAL.card,borderRadius:12,padding:"10px 6px",textAlign:"center",boxShadow:`0 0 0 1.5px ${c}66`}}>
            <div style={{fontSize:14,fontWeight:800,color:PAL.text}}>{p[0]}</div>
            <div style={{fontSize:12.5,color:c,fontWeight:800,margin:"2px 0"}}>↕</div>
            <div style={{fontSize:14,fontWeight:800,color:PAL.text}}>{p[1]}</div></div>)}
        </div></>}
      {d.tip&&<>
        {sec(u.tip)}
        <div style={{...card,display:"flex",gap:12,alignItems:"flex-start",boxShadow:`0 0 0 1.5px ${c}88`}}>
          <span style={{fontSize:22,color:c,flexShrink:0,lineHeight:1}}>💡</span>
          <div style={{fontSize:14.5,color:PAL.text,lineHeight:1.5}}>{d.tip}</div>
        </div></>}
      {/* la méthode */}
      {sec(u.how)}
      <div style={{width:"100%",maxWidth:W,display:"flex",flexDirection:"column",gap:10}}>
        {steps.map(([h,txt,b,fn,ic],i)=>(
          <div key={i} style={{...card,display:"flex",gap:12,alignItems:"center"}}>
            <span style={{width:34,height:34,flexShrink:0,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
              background:c,color:"#17171d",fontWeight:800,fontSize:16}}>{i+1}</span>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:15.5,fontWeight:800,color:PAL.text}}>{h}</div>
              <div style={{fontSize:13.5,color:PAL.textDim,lineHeight:1.4,marginTop:2}}>{txt}</div>
              <button onClick={fn} style={{marginTop:8,border:"none",cursor:"pointer",fontFamily:"inherit",borderRadius:999,padding:"7px 14px",
                fontSize:13.5,fontWeight:800,background:"transparent",color:c,boxShadow:`0 0 0 1.5px ${c}`}}>{ic} {b} ›</button>
            </div>
          </div>
        ))}
      </div>
      {/* les jeux */}
      {sec(u.games)}
      <div style={{width:"100%",maxWidth:W,fontSize:13.5,color:PAL.textDim,margin:"-4px 0 10px",lineHeight:1.4}}>{N.disc?u.gamesSubDisc:u.gamesSub}</div>
      <div style={{width:"100%",maxWidth:W,display:"flex",flexDirection:"column",gap:8}}>
        {N.modes.map(id=>{ const m=NOTICE_MODES[id]; const [nm,ds]=m[L]||m.en; const can = !!onMode && id!=="symbols" && id!=="quiz";
          const inner = <>
            <span style={{width:38,height:38,flexShrink:0,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,background:`${c}26`,color:c}}>{m.ic}</span>
            <span style={{flex:1,minWidth:0,textAlign:"left"}}>
              <span style={{display:"block",fontSize:15,fontWeight:800,color:PAL.text}}>{nm}</span>
              <span style={{display:"block",fontSize:13,color:PAL.textDim,lineHeight:1.35,marginTop:1}}>{ds}</span>
            </span>
            {can&&<span style={{fontSize:18,color:c}}>›</span>}</>;
          const st = {...card,padding:"10px 14px",display:"flex",gap:12,alignItems:"center",border:"none",fontFamily:"inherit"};
          return can ? <button key={id} onClick={()=>onMode(id)} style={{...st,cursor:"pointer"}}>{inner}</button> : <div key={id} style={st}>{inner}</div>;
        })}
      </div>
    </div>
  );
}

function UniversScreen({ t, skin, setSkin, launch, onBack, openHelp }){
  const wide = useWide();
  const W = wide?760:380;
  const data = loadS();
  const dailyDone = data[skin]?.daily?.days?.[todayKey()] ?? null;
  const sdU = data[skin] || {};
  /* stats du joueur pour ce cube */
  const STATK = { face:"challenge", reverse:"reverse", blind:"blind", chrono:"chrono", motifs:"motifs", duel:"duel", duelsolve:"duelsolve", cube3d:"cube3d",
    chronorev:"chronorev", sudo3d:"cube3d", chess3d:"cube3d", scol3d:"cube3d" };
  const allSt = Object.values(STATK).filter((v,i,a)=>a.indexOf(v)===i).map(k=>sdU[k]||{}).concat([sdU.daily||{}]);
  const uBest = allSt.reduce((a,st)=>(st.best!=null&&(a==null||st.best<a))?st.best:a, null);
  const uGames = allSt.reduce((a,st)=>a+(st.games||0),0);
  const uStreak = (()=>{ const days=(sdU.daily||{}).days||{}; let n=0; const d=new Date();
    const key=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
    if(days[key(d)]==null) d.setDate(d.getDate()-1);
    while(days[key(d)]!=null){ n++; d.setDate(d.getDate()-1); } return n; })();
  const [nowT,setNowT] = useState(Date.now());
  useEffect(()=>{ const iv=setInterval(()=>setNowT(Date.now()),30000); return ()=>clearInterval(iv); },[]);
  const toMidnight = (()=>{ const m=new Date(nowT); m.setHours(24,0,0,0); const ms=m-nowT; return {h:Math.floor(ms/3600000), m:Math.floor(ms%3600000/60000)}; })();
  const badgeFor = id=>{ const st=sdU[STATK[id]]||{}; if(st.best!=null) return {text:"🏆 "+fmt(st.best),gold:true}; if(!st.games) return {text:"✨ "+t.uNew}; return {text:"🎮 "+st.games}; };
  const defs = {
    classic:{ logo:CLASSIC_LOGO, label:t.speedFace, sub:t.speedFaceSub },
    monstro:{ logo:LOGO, label:t.monstro, sub:t.monstroSub },
    sudoku: { logo:LG_SUDOKU, label:t.sudo, sub:t.sudoSub },
    illusion:{ logo:ILLUSION_LOGO, label:t.illusion, sub:t.illusionSub },
    sudomono:{ logo:SUDOMONO_LOGO, label:t.sudomono, sub:t.sudomonoSub },
    chesscube:{ logo:CHESS_LOGO, label:t.chesscube, sub:t.chesscubeSub },
    sudocolor:{ logo:SUDOCOLOR_LOGO, label:t.sudocolor, sub:t.sudocolorSub },
  };
  const cur = defs[skin]; const c = SKINS[skin].color;
  const neon = skin==="sudoku";
  const wood = skin==="classic";
  const paper = skin==="monstro";
  const mono  = skin==="illusion";   /* noir et blanc, seules les cartes de mode sont colorées */
  const modes = [
    { id:"face",    icon:"🎯", title:t.faceTile,    sub:t.faceTileSub,    color:PAL.gold,   art:MD_FACE,    banner:"#fac750",
      mArt:MN_FACE,    mFrom:"#fdeea9", mTo:"#fdf4c8", mArrow:"#f0a318", sArt:SD_FACE,    sGlow:"#ffc61a", iIco:IL_FACE,    iCol:"#ffc61a" },
    { id:"reverse", icon:"⏳", title:t.reverseTile, sub:t.reverseTileSub, color:PAL.orange, art:MD_REVERSE, banner:"#ef8834",
      mArt:MN_REVERSE, mFrom:"#fdcd96", mTo:"#fde4c6", mArrow:"#e8621a", sArt:SD_REVERSE, sGlow:"#ff5a1e", iIco:IL_REVERSE, iCol:"#ff7a1e" },
    { id:"duel",    icon:"⚔️", title:t.duel,        sub:t.duelSub,        color:PAL.green,  art:MD_DUEL,    banner:"#6cb65e",
      mArt:MN_DUEL,    mFrom:"#bbf8c9", mTo:"#d8fbdf", mArrow:"#17a34a", sArt:SD_DUEL,    sGlow:"#3aee6b", iIco:IL_DUEL,    iCol:"#22e06a" },
    { id:"blind",   icon:"🙈", title:t.blind,       sub:t.blindSub,       color:PAL.blue,   art:MD_BLIND,   banner:"#4fa0e2",
      mArt:MN_BLIND,   mFrom:"#bde4fd", mTo:"#d8effe", mArrow:"#1d7fe0", sArt:SD_BLIND,   sGlow:"#43b0ff", iIco:IL_BLIND,   iCol:"#2f9bff" },
    { id:"motifs",  icon:"🔤", title:t.motifs,      sub:t.motifsSub,      color:PAL.pink,   art:MD_FACE,    banner:"#f7a8c4",
      mArt:MN_FACE,    mFrom:"#fdd3e6", mTo:"#fde8f2", mArrow:"#e0479a", sArt:SD_FACE,    sGlow:"#ff5ea8", iIco:IL_MOTIFS, iCol:"#ff3d9a" },
    { id:"chrono",  icon:"🧩", title:t.chrono,      sub:t.chronoSub,      color:PAL.purple, art:MD_CHRONO,  banner:"#b879e1",
      mArt:MN_CHRONO,  mFrom:"#e1bffd", mTo:"#eeddfe", mArrow:"#8b3fd4", sArt:SD_CHRONO,  sGlow:"#c65cff", iIco:IL_CHRONO,  iCol:"#a855f7" },
    { id:"duelsolve", icon:"🏆", title:t.duelSolveTile, sub:t.duelSolveSub, color:"#14b8a6", art:MD_DUEL,  banner:"#3fb5a0",
      mArt:MN_DUEL,    mFrom:"#b8f3ea", mTo:"#dcfaf5", mArrow:"#0f9d8f", sArt:SD_DUEL,    sGlow:"#2ee6cf", iIco:IL_DUEL,    iCol:"#14b8a6" },
    { id:"cube3d",  icon:"👆", title:t.cube3dTile,  sub:t.cube3dSub,      color:"#3cc4b4",  art:MD_CUBE3D,  banner:"#5fd3c4",
      mArt:MD_CUBE3D,  mFrom:"#c4f1ec", mTo:"#e0f8f5", mArrow:"#0f9d8f", sArt:MD_CUBE3D,  sGlow:"#3ce0cf", iIco:IL_CUBE3D,  iCol:"#3cc4b4" },
  ];
  /* Sudocube Mono : seulement de la résolution complète */
  if(FULL_SOLVE.includes(skin)){ const ch=modes.find(m=>m.id==="chrono"); modes.splice(0,modes.length,
    ch,
    { id:"chronorev", icon:"⏳", title:t.revChronoTile, sub:t.revChronoSub, color:PAL.orange },
    { id:"duelsolve", icon:"⚔️", title:t.duel,          sub:t.duelSolveSub, color:PAL.green },
    { id:skin==="chesscube"?"chess3d":skin==="sudocolor"?"scol3d":"sudo3d", icon:"👆", title:t.cube3dTile, sub:t.cube3dSub, color:SKINS[skin].color }); }
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 48px",minHeight:"100vh",position:"relative",zIndex:1}}>
      {neon&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:SUDO_BG}}/>}
      {wood&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #fffdf8 0%, #fbeed8 55%, #f3ddb8 100%)"}}/>}
      {paper&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #ffffff 0%, #eef1f4 55%, #dfe3e8 100%)"}}/>}
      {mono&&<div style={{position:"fixed",inset:0,zIndex:-1,pointerEvents:"none",
        background:"radial-gradient(circle at 50% -10%, #1c1c1e 0%, #0d0d0f 55%, #000000 100%)"}}/>}
      {paper ? (
        <Header onBack={onBack} t={t} tone="paper" color="#132a4d" bg="#ffffff" border="#2a4570" shadow="#2a4570" maxWidth={W} mb={6}/>
      ) : (
      <Header onBack={onBack} t={t} tone={mono?"mono":(wood?"wood":(neon?"neon":undefined))} color={mono?"#0d0d0d":(wood?"#4a3418":c)} bg={mono?"#ffffff":(wood?"#fbeed8":undefined)} border={mono?"#ffffff":(wood?"#c69c6d":undefined)} shadow={mono?"#8a8a8f":(wood?"#8a6539":undefined)} maxWidth={W} mb={6}/>
      )}

      {/* Logo du cube courant */}
      {<div key={skin} style={{width:"100%",maxWidth:W,display:"flex",alignItems:"center",justifyContent:"center",minHeight:140,padding:"4px 0",animation:"pop .3s ease-out"}}>
        {cur.logo
          ? <img src={cur.logo} alt={cur.label} draggable={false} style={{width:"100%",maxWidth:280,maxHeight:180,objectFit:"contain",filter:paper?"drop-shadow(0 8px 18px rgba(19,42,77,.3))":`drop-shadow(0 10px 26px rgba(0,0,0,.5)) drop-shadow(0 0 18px ${c}33)`}}/>
          : <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
              <ClassicEmblem/>
              <div style={{fontWeight:700,fontSize:24,color:PAL.text,letterSpacing:1.5,textShadow:`0 3px 0 ${PAL.cardHi}`}}>{t.speedFace}</div>
              <div style={{fontSize:12,color:PAL.textDim,fontWeight:600}}>{cur.sub}</div>
            </div>}
      </div>}

      {/* mes stats sur ce cube (un appui ouvre la progression) */}
      <button onClick={()=>launch("progress")} style={{width:"100%",maxWidth:W,border:"none",cursor:"pointer",padding:0,background:"transparent",marginBottom:4,fontFamily:"inherit"}}>
        <div style={{display:"flex",gap:8}}>
          {[["🏆",uBest!=null?fmt(uBest):"—",t.uBest],["🎮",uGames,t.uGames],["🔥",uStreak,t.uStreak]].map(([ic,v,l],i)=>(
            <div key={i} style={{flex:1,minWidth:0,borderRadius:16,padding:"9px 6px",textAlign:"center",
              background:paper?"#ffffff":wood?"#fffaf0":mono?"#ffffff":neon?"#1c1745":PAL.card,
              boxShadow:paper?"0 0 0 2.5px #132a4d, 0 4px 0 #2a4570":wood?"0 0 0 2.5px #c69c6d, 0 4px 0 #8a6539":mono?"0 0 0 2.5px #ffffff":neon?`0 0 0 2px ${c}, 0 0 12px ${c}55`:`0 0 0 2px ${PAL.cardHi}`}}>
              <div style={{fontSize:17,fontWeight:800,color:paper?"#132a4d":wood?"#4a3418":mono?"#0d0d0d":PAL.text,lineHeight:1.1,fontVariantNumeric:"tabular-nums"}}>{ic} {v}</div>
              <div style={{fontSize:12,fontWeight:700,marginTop:3,color:paper?"#4a6a96":wood?"#8a6539":mono?"#5b6270":PAL.textDim}}>{l}</div>
            </div>))}
        </div>
        <div style={{fontSize:12,fontWeight:800,marginTop:8,textAlign:"right",color:paper?"#1d5fbf":wood?"#8a6539":mono?"#ffffff":neon?c:PAL.gold}}>📊 {t.uSeeProgress} ›</div>
      </button>

      {/* Bascule rapide entre les 3 cubes */}
      <SectionLabel wood={wood} paper={paper}>{t.switchCube}</SectionLabel>
      <div style={{display:"flex",gap:6,width:"100%",maxWidth:W,justifyContent:"center",flexWrap:"wrap",position:"sticky",top:0,zIndex:5,padding:"8px 0 10px",
        background:paper?"#eef1f4ee":wood?"#fbeed8ee":neon?"#120e30ee":mono?"#0d0d0fee":`${PAL.dark}ee`,backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",borderRadius:"0 0 16px 16px"}}>
        {["monstro","classic","sudoku","illusion"].map(id=>{
          const active = skin===id; const cc = SKINS[id].color;
          const label = id==="classic"?t.classic:(id==="monstro"?t.monstro:(id==="sudoku"?t.sudo:t.illusion));
          return (
            <button key={id} onClick={()=>setSkin(id)} style={{flex:1,minWidth:84,maxWidth:100,border:"none",cursor:"pointer",borderRadius:14,padding:"11px 4px",
              background:mono?(active?"#ffffff":"#1a1a1c"):active?`linear-gradient(180deg,${shade(cc,30)},${cc} 45%)`:(neon?"#161236":(wood?"#fbeed8":(paper?"#ffffff":PAL.card))),
              color:mono?(active?"#0d0d0d":"#c9c9cf"):active?"#1a1228":(wood?"#4a3418":(paper?"#132a4d":PAL.textDim)),fontWeight:700,fontSize:12,
              boxShadow:mono?(active?"0 4px 0 #8a8a8f":"0 0 0 2px #3a3a40"):active?`0 4px 0 ${shade(cc,-40)}, inset 0 2px 4px rgba(255,255,255,.4)`:(wood?`0 4px 0 #8a6539, 0 0 0 2px #c69c6d`:(paper?`0 4px 0 #2a4570, 0 0 0 2px #2a4570`:`0 4px 0 ${PAL.bg2}, 0 0 0 2px ${neon?c:PAL.gold}`)),
              transition:"all .12s"}}><span style={{opacity:.9,marginRight:5}}>{SKINS[id].emoji}</span>{label}</button>
          );
        })}
      </div>

      {/* Notice du cube : en premier */}
      <NoticeBtn t={t} color={c} onClick={()=>launch("notice")} maxWidth={W} mt={18}
        tone={paper?"paper":(wood?"wood":(neon?"neon":(mono?"mono":undefined)))}/>

      {/* Défi du jour (pas pour le Sudocube Mono : il repose sur une face à reproduire) */}
      {!FULL_SOLVE.includes(skin)&&<button onClick={()=>launch("daily")} style={{marginTop:18,width:"100%",maxWidth:W,border:"none",cursor:"pointer",
        background:neon?`linear-gradient(135deg,${c},#120e30)`:(wood?`linear-gradient(135deg,#c69c6d,#8a6539)`:(paper?`linear-gradient(135deg,#3a5a8c,#132a4d)`:`linear-gradient(135deg,${PAL.purple},${shade(PAL.purple,-40)})`)),borderRadius:18,padding:"13px 16px",
        display:"flex",alignItems:"center",gap:12,boxShadow:neon?`0 5px 0 #120e30, 0 8px 22px ${c}66, 0 0 0 2px ${c}`:(wood?`0 5px 0 #5c451f, 0 8px 20px #8a653966, 0 0 0 2px #fbeed8`:(paper?`0 5px 0 #0a1a30, 0 8px 20px #13284d66, 0 0 0 2px #ffffff`:`0 5px 0 ${shade(PAL.purple,-60)}, 0 8px 22px ${PAL.purple}44, 0 0 0 2px ${PAL.gold}`))}}>
        <span style={{fontSize:24}}>{dailyDone!=null?"🔒":"🗓️"}</span>
        <div style={{textAlign:"left",flex:1}}>
          <div style={{fontWeight:700,fontSize:15,color:"#fff"}}>{t.daily}</div>
          <div style={{fontSize:12.5,color:"#ffffffe8",fontWeight:600}}>
            {dailyDone!=null?`${t.dailyDone} ${fmt(dailyDone)} ✓`:t.dailyTodo}
          </div>
          <div style={{display:"inline-block",marginTop:5,fontSize:12,fontWeight:800,borderRadius:999,padding:"3px 9px",
            background:dailyDone!=null?"#ffffff33":"#ffd23f",color:dailyDone!=null?"#ffffff":"#1a1228"}}>
            {dailyDone!=null ? "⏳ "+t.uNextDaily.replace("{h}",toMidnight.h).replace("{m}",toMidnight.m) : "⚡ "+t.uDailyTodo}</div>
        </div>
        <span style={{fontSize:20,color:"#fff",opacity:dailyDone!=null?.6:1}}>→</span>
      </button>}

      {/* Modes, rangés par famille, en 2 colonnes */}
      {[["solo",t.uGroupSolo,["face","reverse","blind","motifs","chrono","chronorev"]],
        ["duo",t.uGroupDuo,["duel","duelsolve"]],
        ["disc",t.uGroupDisc,["cube3d","sudo3d","chess3d","scol3d"]]].map(([gid,glabel,ids])=>{
        const gm = modes.filter(m=>ids.includes(m.id));
        if(!gm.length) return null;
        return (
          <React.Fragment key={gid}>
            <SectionLabel wood={wood} paper={paper}>{glabel}</SectionLabel>
            <div className="stagger" style={{width:"100%",maxWidth:W,display:"grid",gridTemplateColumns:wide?"repeat(2,minmax(0,1fr))":"minmax(0,1fr)",gap:12,alignItems:"stretch"}}>
              {gm.map(m=>{ const bd=badgeFor(m.id); return (
                wood
                  ? <WoodModeTile key={m.id} badge={bd} art={m.art} banner={m.banner} title={m.title} sub={m.sub} onClick={()=>launch(m.id)}/>
                  : paper
                    ? <MonstroModeTile key={m.id} badge={bd} art={m.mArt} from={m.mFrom} to={m.mTo} arrow={m.mArrow} title={m.title} sub={m.sub} onClick={()=>launch(m.id)}/>
                    : neon
                      ? <SudoModeTile key={m.id} badge={bd} art={m.sArt} glow={m.sGlow} title={m.title} sub={m.sub} onClick={()=>launch(m.id)}/>
                      : mono
                        ? <IllusionModeTile key={m.id} badge={bd} icon={m.iIco} color={m.iCol} title={m.title} sub={m.sub} onClick={()=>launch(m.id)}/>
                        : <ModeTile key={m.id} m={m} badge={bd} onClick={()=>launch(m.id)} neon={neon} wood={wood} paper={paper}/>
              ); })}
            </div>
          </React.Fragment>);
      })}

      {paper&&(
        <img src={MONSTRO_PHOTO} alt={t.monstro} style={{width:"100%",maxWidth:280,borderRadius:18,marginTop:22,
          boxShadow:`0 4px 0 #2a4570, 0 0 0 3px #ffffff, 0 8px 18px rgba(0,0,0,.35)`}}/>
      )}
      {neon&&(
        <img src={SUDO_PHOTO} alt={t.sudo} style={{width:"100%",maxWidth:280,borderRadius:18,marginTop:22,
          boxShadow:`0 4px 0 #2a2370, 0 0 0 3px ${SKINS.sudoku.color}, 0 8px 20px ${SKINS.sudoku.color}55`}}/>
      )}
    </div>
  );
}
function ModeTile({ m, onClick, neon, wood, paper, mono, badge }){
  const [press,setPress]=useState(false);
  const ring = mono ? "#111111" : (neon ? SKINS.sudoku.color : (wood ? "#c69c6d" : (paper ? "#2a4570" : PAL.gold)));
  return (
    <button onClick={onClick} onPointerDown={()=>setPress(true)} onPointerUp={()=>setPress(false)} onPointerLeave={()=>setPress(false)}
      style={{width:"100%",border:"none",cursor:"pointer",background:mono?`linear-gradient(135deg,${m.color}55,#ffffff)`:neon?`linear-gradient(135deg,${m.color}33,#161236)`:(wood?`linear-gradient(135deg,${m.color}33,#fffaf0)`:(paper?`linear-gradient(135deg,${m.color}4d,#f3f6fa)`:`linear-gradient(135deg,${m.color}1f,${PAL.card})`)),
        borderRadius:20,padding:"16px 18px",display:"flex",alignItems:"center",gap:14,textAlign:"left",position:"relative",boxSizing:"border-box",minWidth:0,
        boxShadow:press?`0 2px 0 ${mono?"#111111":wood?"#8a6539":(paper?"#2a4570":PAL.bg2)}, 0 0 0 ${paper?3:2}px ${ring}`:`0 6px 0 ${mono?"#111111":wood?"#8a6539":(paper?"#2a4570":PAL.bg2)}, 0 0 0 ${paper||mono?3:2}px ${ring}${neon?", 0 0 16px "+ring+"66":""}`,
        transform:press?"translateY(4px)":"none",transition:"all .1s"}}>
      <div style={{width:54,height:54,borderRadius:16,background:`linear-gradient(180deg,${shade(m.color,30)},${m.color} 50%)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:27,color:"#ffffff",flexShrink:0,boxShadow:`0 4px 0 ${shade(m.color,-40)}, inset 0 2px 3px rgba(255,255,255,.5)`,transform:press?"scale(.93)":"scale(1)",transition:"transform .1s"}}>{m.icon}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontWeight:700,fontSize:19,lineHeight:1.1,color:mono?"#111111":wood?"#4a3418":(paper?"#132a4d":PAL.text),letterSpacing:.4,overflowWrap:"anywhere"}}>{m.title}</div>
        <div style={{fontSize:12,color:mono?"#555555":wood?"#8a6539":(paper?"#2a4570":PAL.textDim),fontWeight:500,marginTop:2}}>{m.sub}</div>
          {badge&&<UniBadge {...badge} inline/>}
      </div>
            <span style={{fontSize:20,color:m.color,flexShrink:0}}>→</span>
    </button>
  );
}


/* ═══ ÉCRAN CIVILISATION ANCIENNE ═══════════════════════════════ */
function CiviScreen(p){
  return <DiscoverScreen kind="civi" list={CIVI.map(x=>discLoc(x,LANG_OF(p.t)))} photo={CIVI_PHOTO} title={p.t.civi} sub={p.t.civiSub} intro={(p.t.civiIntro||"").replace("🌍 ","")} icon="🏛️"
    shopUrl="https://rurucube.com" {...p}/>;
}

/* Boutons « Résous le cube » des pages Scientifiques et Civilisations */
function KnowSolveModes({ t, W, onChrono, on3d }){
  const tile = (icon, title, sub, color, onClick)=>(
    <button onClick={onClick} style={{flex:1,minWidth:0,border:"none",cursor:"pointer",borderRadius:18,padding:"13px 10px",
      display:"flex",flexDirection:"column",alignItems:"center",gap:5,textAlign:"center",
      background:`linear-gradient(180deg,#ffffff,${color}2e)`,
      boxShadow:`0 4px 0 ${shade(color,-40)}, 0 0 0 2.5px ${color}`}}>
      <span style={{width:46,height:46,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,
        background:`linear-gradient(180deg,${shade(color,30)},${color} 55%)`,boxShadow:`0 3px 0 ${shade(color,-45)}`}}>{icon}</span>
      <span style={{fontWeight:800,fontSize:15.5,color:"#132a4d",letterSpacing:.3,lineHeight:1.1}}>{title}</span>
      <span style={{fontWeight:600,fontSize:12.5,color:"#4a6a96",lineHeight:1.3}}>{sub}</span>
    </button>);
  return (
    <div style={{width:"100%",maxWidth:W,marginBottom:14}}>
      <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:"#4a6a96",margin:"2px 0 9px",textAlign:"left"}}>{t.knowSolveTitle.toUpperCase()}</div>
      <div style={{display:"flex",gap:10}}>
        {tile("🧩", t.chrono, t.knowChronoSub, "#8a5cff", onChrono)}
        {tile("👆", t.cube3dTile, t.cube3dSub, "#14b8a6", on3d)}
      </div>
    </div>
  );
}

/* ═══ APP ═══════════════════════════════════════════════════════ */
export default function App(){
  const [screen,setScreen] = useState(()=>{ if(!isOnboarded()) finishOnboarding("", ""); return "home"; });   // home | univers | challenge | duel | chrono …
  navInit(setScreen);
  const go = navGo;
  const [skin,setSkinRaw] = useState(()=>{
    const s = loadS().skin;
    return SKINS[s] ? s : "classic";   // ancien skin supprimé (ex. sudocouleur) -> repli
  });
  const [lang,setLang] = useState(()=>loadS().lang||"fr");
  const [kids,setKids] = useState(()=>loadS().kids||false);
  function toggleKids(k){ setKids(k); const d=loadS(); d.kids=k; saveS(d); }
  Object.assign(PAL, SPORT_SCREENS.includes(screen) ? THEMES.sport : THEMES.dark);
  const [showHelp,setShowHelp] = useState(false);
  const [showProfiles,setShowProfiles] = useState(false);
  useBackLayer(showHelp, ()=>setShowHelp(false));
  useBackLayer(showProfiles, ()=>setShowProfiles(false));
  const [profTick,setProfTick] = useState(0);
  const [drillIdx,setDrillIdx] = useState(0);
  const [tutoStart,setTutoStart] = useState(null);   /* étape du tutoriel à ouvrir directement (depuis l'Entraînement) */
  const [kSkin,setKSkin] = useState("savants");
  const [noticeKind,setNoticeKind] = useState("classic");   /* page Savoir d'où l'on vient (chrono / cube 3D) */
  const t = TR[lang] || TR.fr;

  useEffect(()=>{
    const l=document.createElement("link");
    l.href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap";
    l.rel="stylesheet"; document.head.appendChild(l);
  },[]);

  // ─── Remonte tout en haut à chaque changement d'écran ───────────
  useEffect(()=>{ window.scrollTo(0,0); },[screen]);

  // ─── Anti-veille : garde l'écran allumé en permanence (Wake Lock API) ───
  const wakeRef = useRef(null);
  const wakeBusy = useRef(false);
  useEffect(()=>{
    let alive = true;
    async function acquire(){
      if(!("wakeLock" in navigator)) return;
      if(wakeRef.current || wakeBusy.current) return;          // déjà pris / en cours
      if(document.visibilityState!=="visible") return;         // refusé si l'onglet est caché
      wakeBusy.current = true;
      try{
        const lock = await navigator.wakeLock.request("screen");
        if(!alive){ try{ lock.release(); }catch(e){} return; }
        wakeRef.current = lock;
        // Le navigateur peut relâcher le verrou tout seul : on le note pour pouvoir le reprendre
        lock.addEventListener("release", ()=>{ wakeRef.current = null; });
      }catch(e){ /* non supporté, HTTP, ou refusé : on ignore silencieusement */ }
      finally{ wakeBusy.current = false; }
    }
    function onVis(){ if(document.visibilityState==="visible") acquire(); }
    function onInteract(){ acquire(); }   // certains navigateurs exigent un geste utilisateur

    acquire();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", onVis);
    window.addEventListener("pointerdown", onInteract);
    window.addEventListener("touchstart", onInteract, {passive:true});

    return ()=>{
      alive = false;
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", onVis);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("touchstart", onInteract);
      try{ if(wakeRef.current){ wakeRef.current.release(); wakeRef.current=null; } }catch(e){}
    };
  },[]);

  function setSkin(s){ setSkinRaw(s); const d=loadS(); d.skin=s; saveS(d); }
  function toggleLang(nl){ if(!TR[nl]) nl = lang==="fr"?"en":"fr"; setLang(nl); const d=loadS(); d.lang=nl; saveS(d); }
  function onWelcomeFinish(name, emoji){
    finishOnboarding(name, emoji);
    setProfTick(x=>x+1);
    go("home");
  }
  const back = ()=>go("home");
  const toUnivers = ()=>go("univers");

  return (
    <div style={{minHeight:"100vh",background:PAL.bg,color:PAL.text,fontFamily:"'Fredoka',sans-serif",position:"relative"}}>
      <GlobalStyles/>
      <Bg light={SPORT_SCREENS.includes(screen)}/>
      {showProfiles&&<ProfileModal t={t} onClose={()=>setShowProfiles(false)} onChange={()=>setProfTick(x=>x+1)}/>}
      <div key={profTick} style={{paddingBottom:NAV_SCREENS.includes(screen)?66:0}}>
       <div key={screen} className="scr" style={{animation:`${NAVH.dir==="back"?"scrBack":"scrIn"} .26s ease-out`}}>
        {screen==="home"&&<HomeScreen t={t} setSkin={setSkin} launch={go} openHelp={()=>setShowHelp(true)} lang={lang} toggleLang={toggleLang} profile={currentProfile()} openProfiles={()=>setShowProfiles(true)}/>}
        {screen==="univers"&&<UniversScreen t={t} skin={skin} setSkin={setSkin} launch={id=>{ if(id==="notice") setNoticeKind(skin); go(id); }} onBack={()=>go("home")} openHelp={()=>setShowHelp(true)}/>}
        {screen==="notice"&&<NoticeScreen t={t} kind={noticeKind} onBack={navBack} onTuto={()=>go("tuto")} onDrills={()=>go("drills")} onSolver={()=>go("solveur")}
          onMode={id=>{ if(id==="kchrono"||id==="k3d"){ setKSkin(noticeKind); go(id); } else { setSkin(noticeKind); go(id); } }}/>}
        {screen==="face"&&<ChallengeScreen onBack={toUnivers} t={t} skin={skin} forceMode="normal"/>}
        {screen==="reverse"&&<ChallengeScreen onBack={toUnivers} t={t} skin={skin} forceMode="reverse"/>}
        {screen==="daily"&&<ChallengeScreen onBack={toUnivers} t={t} skin={skin} daily/>}
        {screen==="duel"&&<DuelScreen onBack={toUnivers} t={t} skin={skin}/>}
        {screen==="blind"&&<ChallengeScreen onBack={toUnivers} t={t} skin={skin} forceMode="blind"/>}
        {screen==="motifs"&&<ChallengeScreen onBack={toUnivers} t={t} skin={skin} forceMode="motifs"/>}
        {screen==="civi"&&<CiviScreen onBack={()=>go("home")} t={t} kids={kids} toggleKids={toggleKids} onNotice={()=>{ setNoticeKind("civi"); go("notice"); }}
          onChrono={()=>{ setKSkin("civi"); go("kchrono"); }} on3d={()=>{ setKSkin("civi"); go("k3d"); }}/>}
        {screen==="chrono"&&<ChronoScreen onBack={FULL_SOLVE.includes(skin)?toUnivers:back} t={t} skin={skin}/>}
        {screen==="hchrono"&&<ChronoScreen onBack={back} t={t} skin={skin} pick/>}
        {screen==="splitrace"&&<SplitRaceScreen onBack={back} t={t} onDrill={(i)=>{ setDrillIdx(i); go("drill"); }}/>}
        {screen==="chess3d"&&<ChessCubeScreen onBack={toUnivers} t={t}/>}
        {screen==="scol3d"&&<SudoColorCubeScreen onBack={toUnivers} t={t}/>}
        {screen==="cube3d"&&(skin==="classic" ? <ClassicCubeScreen onBack={toUnivers} t={t}/> : <TilesCubeScreen key={skin} onBack={toUnivers} t={t} id={skin}/>)}
        {screen==="chronorev"&&<ChronoRevScreen onBack={toUnivers} t={t} skin={skin}/>}
        {screen==="duelsolve"&&<DuelScreen onBack={toUnivers} t={t} skin={skin} full/>}
        {screen==="sudo3d"&&<SudoMonoCubeScreen onBack={toUnivers} t={t}/>}
        {screen==="drills"&&<StageDrillPicker onBack={back} t={t} openDrill={(i)=>{ setDrillIdx(i); go("drill"); }} openProgress={()=>go("drillProgress")}
          openTuto={(k)=>{ setTutoStart(k); go("tuto"); }}/>}
        {screen==="drillProgress"&&<DrillProgressScreen onBack={()=>go("drills")} t={t}/>}
        {screen==="drill"&&<StageDrillScreen onBack={()=>go("drills")} t={t} targetIdx={drillIdx}/>}
        {screen==="savants"&&<SavantsScreen onBack={back} t={t} kids={kids} toggleKids={toggleKids} onNotice={()=>{ setNoticeKind("savants"); go("notice"); }}
          onChrono={()=>{ setKSkin("savants"); go("kchrono"); }} on3d={()=>{ setKSkin("savants"); go("k3d"); }}/>}
        {screen==="kchrono"&&<ChronoScreen onBack={()=>go(kSkin)} t={t} skin={kSkin}/>}
        {screen==="k3d"&&<TilesCubeScreen onBack={()=>go(kSkin)} t={t} id={kSkin}/>}
        {screen==="tuto"&&<TutoScreen key={"tuto"+tutoStart} onBack={()=>{ const from=tutoStart; setTutoStart(null); if(from!=null) go("drills"); else back(); }} t={t} onSolveur={()=>go("solveur")} startStep={tutoStart}/>}
        {screen==="solveur"&&<SolveurScreen onBack={()=>go("home")} t={t}/>}
        {screen==="correcteur"&&<CorrecteurScreen onBack={()=>go("home")} t={t}/>}
        {screen==="progress"&&<ProgressScreen t={t} skin={skin} onBack={navBack} launch={go}/>}
       </div>
      </div>

      {/* Barre de navigation — uniquement sur les écrans principaux */}
      {NAV_SCREENS.includes(screen)&&(
        <div style={{position:"fixed",left:0,right:0,bottom:0,zIndex:60,display:"flex",
          background:PAL.card,boxShadow:`0 -4px 20px rgba(0,0,0,.4), 0 0 0 2px ${PAL.gold}`,
          paddingBottom:"env(safe-area-inset-bottom, 0px)"}}>
          {[
            {id:"home",icon:"🏠",label:t.navHome,onClick:()=>go("home")},
            {id:"tuto",icon:"🎓",label:t.tuto,onClick:()=>go("tuto")},
            {id:"progress",icon:"📊",label:t.navProgress,onClick:()=>go("progress")},
          ].map(item=>{
            const active = screen===item.id;
            return (
              <button key={item.id} onClick={item.onClick} style={{flex:1,border:"none",cursor:"pointer",background:"transparent",
                padding:"10px 4px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                <span style={{fontSize:23,lineHeight:1,color:active?PAL.gold:PAL.textDim,filter:active?`drop-shadow(0 0 8px ${PAL.gold}aa)`:"none"}}>{item.icon}</span>
                <span style={{fontSize:12.5,fontWeight:700,color:active?PAL.gold:PAL.textDim}}>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
