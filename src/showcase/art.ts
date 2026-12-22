// Vector scenes for the showcase, drawn in greys because MosaicPlate prints them in its own inks.
const url = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;
const grad = (id: string, stops: [number, string][], dir = 'x1="0" y1="0" x2="0" y2="1"') =>
  `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;

const side = 'x1="0" y1="0" x2="1" y2="0"';

/** A relay mast over a flooded plain. */
export const relay = url(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs>
${grad("sky", [[0, "#1c1c1c"], [0.5, "#5a5a5a"], [0.72, "#cfcfcf"]])}${grad("far", [[0, "#666"], [1, "#bbb"]])}${grad("mid", [[0, "#333"], [1, "#777"]])}
${grad("cyl", [[0, "#111"], [0.35, "#e8e8e8"], [0.6, "#777"], [1, "#080808"]], side)}${grad("cyl2", [[0, "#050505"], [0.3, "#999"], [1, "#050505"]], side)}${grad("sea", [[0, "#ddd"], [0.25, "#666"], [1, "#0c0c0c"]])}
<radialGradient id="moon" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#aaa"/><stop offset="1" stop-color="#444"/></radialGradient></defs>
<rect width="1600" height="900" fill="url(#sky)"/><circle cx="1180" cy="270" r="190" fill="url(#moon)"/><ellipse cx="1180" cy="280" rx="330" ry="26" fill="none" stroke="#ddd" stroke-width="9" transform="rotate(-14 1180 280)"/>
<path d="M0 560l130-150h90l60 90 120-190h70l90 170 160-60 110 140z" fill="url(#far)"/><path d="M900 590l130-90 90 20 120-120h110l80 90 170-60v170z" fill="url(#far)"/>
<path d="M0 620l210-120 40 60 120-20 120 90z" fill="url(#mid)"/><rect y="610" width="1600" height="290" fill="url(#sea)"/>
<g><rect x="600" y="40" width="96" height="650" fill="url(#cyl)"/><rect x="620" y="-20" width="56" height="70" fill="url(#cyl2)"/>
${[110, 250, 390].map((y, i) => `<rect x="${545 - i * 14}" y="${y}" width="${206 + i * 28}" height="44" fill="url(#cyl)"/><rect x="${545 - i * 14}" y="${y + 44}" width="${206 + i * 28}" height="10" fill="#050505"/>`).join("")}
<path d="M560 690l40-160h96l40 160z" fill="url(#cyl2)"/><rect x="480" y="680" width="336" height="60" fill="url(#cyl)"/><rect x="480" y="740" width="336" height="90" fill="#0a0a0a" opacity=".7"/></g>
<g fill="#0b0b0b"><path d="M0 900V760h220v-50h90v50h150v140zM1010 900v-80h140v-90h60v90h390v80z"/><path d="M1240 730h18v-170h-18zM1300 730h12v-230h-12zM150 710h10V560h-10z"/></g>
<g stroke="#0b0b0b" stroke-width="5" fill="none"><path d="M155 565Q380 640 600 200M1249 565Q1000 560 696 120M1306 505Q1000 520 696 90"/></g></svg>`);

type Crew = { helmet: string; visor: string; extra: string };
const portrait = ({ helmet, visor, extra }: Crew) => url(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760"><defs>
${grad("bg", [[0, "#080808"], [1, "#4a4a4a"]])}${grad("h", [[0, "#f6f6f6"], [0.45, "#b5b5b5"], [1, "#1d1d1d"]], 'x1="0" y1="0" x2="1" y2=".7"')}${grad("v", [[0, "#000"], [0.45, "#1a1a1a"], [0.5, "#8a8a8a"], [0.62, "#111"], [1, "#000"]], 'x1="0" y1="0" x2="1" y2=".5"')}
${grad("b", [[0, "#cfcfcf"], [0.5, "#555"], [1, "#0a0a0a"]], 'x1="0" y1="0" x2="1" y2=".6"')}</defs>
<rect width="600" height="760" fill="url(#bg)"/>
<path d="M30 760V640l110-90 90-30h140l90 30 110 90v120z" fill="url(#b)"/><path d="M225 470h150v90l-75 50-75-50z" fill="#0c0c0c"/><path d="M225 500h150M225 525h150M228 550h144" stroke="#888" stroke-width="6"/>
<path d="M90 640h110v90H90zM400 640h110v90H400z" fill="#111"/><path d="M104 654h82v62h-82z" fill="none" stroke="#ddd" stroke-width="5"/><path d="M415 655h22v60h-22zM447 655h10v60h-10zM467 655h28v60h-28z" fill="#eee"/>
<g fill="url(#h)">${helmet}</g><g fill="url(#v)">${visor}</g>${extra}</svg>`);

export const crew = {
  ferryman: portrait({
    helmet: `<path d="M150 150l70-60h160l70 60 20 150-50 180H180l-50-180z"/>`,
    visor: `<path d="M170 215h260l16 78-60 62H214l-60-62z"/>`,
    extra: `<path d="M255 100h20v100h-20zM325 100h20v100h-20z" fill="#222"/><path d="M225 390h150v70H225z" fill="#161616"/><path d="M240 405h120M240 425h120M240 445h120" stroke="#ccc" stroke-width="7"/><path d="M110 230h36v110h-36zM454 230h36v110h-36z" fill="#777"/><path d="M196 232l80 0-40 40z" fill="#fff"/>`,
  }),
  magpie: portrait({
    helmet: `<path d="M190 120Q300 40 410 120l40 150-60 190-90 60-90-60-60-190z"/>`,
    visor: `<path d="M180 240l96 30v62l-70-14zM420 240l-96 30v62l70-14z"/>`,
    extra: `<path d="M400 120L560 10l-90 170zM385 105L470-10l-20 150z" fill="#e8e8e8"/><path d="M285 330h30l24 130-39 50-39-50z" fill="#1a1a1a"/><path d="M280 90h40v140h-40z" fill="#111"/><circle cx="236" cy="293" r="11" fill="#fff"/><circle cx="364" cy="293" r="11" fill="#fff"/>`,
  }),
  lamplighter: portrait({
    helmet: `<rect x="150" y="100" width="300" height="370" rx="40"/>`,
    visor: `<circle cx="300" cy="265" r="112"/>`,
    extra: `<circle cx="300" cy="265" r="70" fill="#444"/><circle cx="300" cy="265" r="44" fill="#fff"/><circle cx="300" cy="265" r="124" fill="none" stroke="#111" stroke-width="12"/><path d="M180 410h240v36H180z" fill="#111"/><path d="M195 420h40v16h-40zM250 420h40v16h-40zM305 420h40v16h-40z" fill="#eee"/><path d="M290 30h20v70h-20zM230 60h20v40h-20z" fill="#999"/><path d="M110 200h40v130h-40zM450 200h40v130h-40z" fill="#555"/>`,
  }),
  widow: portrait({
    helmet: `<path d="M110 560Q90 60 300 50t190 510l-90-40-20-120H220l-20 120z"/><path d="M200 190q100-70 200 0l-14 200-86 100-86-100z"/>`,
    visor: `<path d="M206 262h188l-8 44H214z"/>`,
    extra: `<path d="M300 50v130" stroke="#111" stroke-width="8"/><path d="M225 276h30v14h-30zM270 276h12v14h-12zM318 276h12v14h-12zM345 276h30v14h-30z" fill="#fff"/><path d="M282 330h36v100l-18 30-18-30z" fill="#222"/><path d="M150 300Q150 120 300 80" stroke="#fff" stroke-width="5" fill="none"/>`,
  }),
};
