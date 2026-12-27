// Bilderna på processdokument.html: samma dokument i sex former. Används av products/0-dokument.js.
// Ritade utan text, så att de fungerar på båda språken.
const bar = (x, y, w, c = "#d5e0e1", h = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
// En liten skärmbild med det klickade fältet markerat.
const shot = (x, y, w, h, mx, my) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="3" fill="#fff" stroke="#b9cdcf"/><path d="M0 ${h * .2}V3a3 3 0 0 1 3-3h${w - 6}a3 3 0 0 1 3 3v${h * .2 - 3}z" fill="#00404f"/>${bar(w * .1, h * .36, w * .34, "#d5e0e1", h * .08)}${bar(w * .1, h * .56, w * .28, "#d5e0e1", h * .08)}${bar(w * .1, h * .76, w * .34, "#d5e0e1", h * .08)}<rect x="${w * mx}" y="${h * my}" width="${w * .4}" height="${h * .2}" rx="2" fill="#fdecee" stroke="#e8434f" stroke-width="1.8"/></g>`;
const num = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#00838a"/>`;
const sheet = (x, y, w, h, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fff" ${extra}/>`;
const svg = body => `<svg viewBox="0 0 340 220" aria-hidden="true">${body}</svg>`;
const shade = 'style="filter:drop-shadow(0 8px 12px rgba(6,59,64,.22))"';

module.exports = {
  word: svg(`<g ${shade} transform="rotate(7 230 120)">${sheet(170, 28, 126, 172)}${bar(184, 46, 60, "#c4314b", 9)}${bar(184, 66, 96)}${bar(184, 78, 84)}${shot(184, 94, 96, 58, .52, .4)}${bar(184, 164, 90)}${bar(184, 176, 70)}</g>
    <g ${shade} transform="rotate(-5 120 120)">${sheet(52, 24, 134, 178)}<rect x="66" y="38" width="16" height="16" rx="4" fill="#00a6a6"/>${bar(90, 42, 74, "#0e2326", 8)}<rect x="66" y="62" width="106" height="3" fill="#00838a"/>${[78, 116, 154].map((y, i) => num(73, y + 8) + bar(86, y + 2, 32) + bar(86, y + 12, 24) + shot(124, y, 48, 30, .5, [.3, .5, .68][i])).join("")}</g>`),
  link: svg(`<g ${shade}><rect x="34" y="34" width="272" height="164" rx="10" fill="#fff"/><path d="M34 62V44a10 10 0 0 1 10-10h252a10 10 0 0 1 10 10v18z" fill="#063b40"/></g>
    <circle cx="49" cy="48" r="3.500" fill="#8dd6d6"/><circle cx="60" cy="48" r="3.500" fill="#8dd6d6"/><rect x="76" y="40" width="196" height="16" rx="8" fill="#fff"/>
    <g fill="none" stroke="#00838a" stroke-width="2" stroke-linecap="round"><path d="M89 48h7"/><path d="M90 44.500h-1.500a3.500 3.500 0 0 0 0 7H90M95 44.500h1.500a3.500 3.500 0 0 1 0 7H95"/></g>${bar(108, 45.5, 120, "#8fb4b7")}
    ${bar(58, 80, 110, "#0e2326", 9)}<rect x="58" y="98" width="224" height="3" fill="#00838a"/>${num(66, 120)}${bar(82, 113, 62)}${bar(82, 124, 48)}${num(66, 160)}${bar(82, 153, 54)}${bar(82, 164, 64)}${shot(168, 112, 114, 72, .52, .42)}`),
  guide: svg(`<g ${shade}>${shot(48, 26, 244, 150, .5, .42)}</g><path d="M222 104l0 34 8.500-7.500 6 13 7-3.200-6-12.800 11.500-1z" fill="#fff" stroke="#0e2326" stroke-width="2.500" stroke-linejoin="round"/>
    <g ${shade}><circle cx="282" cy="44" r="22" fill="#107c41"/></g><path d="M272 45l7 7 13-15" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>
    <g>${[0, 1, 2, 3].map(i => `<rect x="${118 + i * 28}" y="192" width="22" height="7" rx="3.500" fill="${i < 2 ? "#00838a" : "#a9cfd1"}"/>`).join("")}</g>`),
  card: svg(`<g ${shade}>${sheet(44, 20, 252, 180)}</g>${bar(58, 32, 100, "#0e2326", 8)}${[0, 1, 2, 3, 4, 5].map(i => { const x = 58 + (i % 3) * 78, y = 50 + Math.floor(i / 3) * 74; return shot(x, y, 68, 44, [.5, .1, .5][i % 3], [.32, .52, .68][(i * 2) % 3]) + num(x + 3, y + 3, 8) + bar(x, y + 50, 60) + bar(x, y + 59, 42); }).join("")}`),
  book: svg(`<g ${shade}><path d="M170 44c-26-18-70-20-122-14v150c52-6 96-4 122 14 26-18 70-20 122-14V30c-52-6-96-4-122 14z" fill="#fff"/></g><path d="M170 44v150" stroke="#b9cdcf" stroke-width="2"/>
    ${bar(66, 50, 62, "#0e2326", 8)}${[74, 94, 114, 134, 154].map((y, i) => bar(66, y, [58, 48, 64, 42, 54][i]) + bar(146, y, 10, "#00838a")).join("")}
    ${bar(188, 50, 72, "#00838a", 8)}${bar(188, 70, 84)}${bar(188, 82, 70)}${shot(188, 98, 88, 54, .5, .42)}${bar(188, 162, 76)}
    <path d="M262 26v30l7-6 7 6V27z" fill="#f2a900"/>`),
  // Guidningen: fältet ringas in i Business Central och steget står i panelen bredvid.
  lead: svg(`<g ${shade}><rect x="24" y="24" width="292" height="172" rx="9" fill="#fff"/></g><path d="M214 48h102v139a9 9 0 0 1-9 9h-93z" fill="#eef1f2"/><path d="M214 48v148" stroke="#c9d1d3"/><path d="M24 48V33a9 9 0 0 1 9-9h274a9 9 0 0 1 9 9v15z" fill="#00404f"/>
    ${bar(40, 62, 84, "#0e2326", 9)}${[92, 122, 152].map(y => bar(40, y, 42) + `<rect x="100" y="${y - 6}" width="92" height="16" rx="3" fill="#fff" stroke="#c4d4d6"/>`).join("")}
    <rect x="93" y="109" width="106" height="30" rx="7" fill="none" stroke="#e8590c" stroke-width="4"/>
    ${bar(226, 62, 58, "#0e2326", 7)}<rect x="226" y="78" width="78" height="6" rx="3" fill="#d3dadc"/><rect x="226" y="78" width="40" height="6" rx="3" fill="#008489"/>
    <rect x="224" y="96" width="82" height="58" rx="6" fill="#fff" stroke="#c9d1d3"/>${num(238, 111, 8)}${bar(252, 105, 44, "#5b6473")}${bar(252, 116, 32, "#a9b8ba")}${bar(234, 132, 60, "#d5e0e1")}
    <rect x="224" y="164" width="46" height="18" rx="4" fill="#008489"/>${bar(233, 170.500, 28, "#fff")}`)
};
