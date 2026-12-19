// Gera src/assets/mapa-brasil.svg (mapa de presença).
// Uso:
//   curl -L -o scripts/brazil-states.geojson https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/brazil-states.geojson
//   npx mapshaper scripts/brazil-states.geojson -simplify 4% keep-shapes -clean -o format=geojson precision=0.001 scripts/estados-simp.json
//   npm i --no-save d3-geo && node scripts/gerar-mapa.mjs
import fs from 'fs';
import { geoMercator, geoPath } from 'd3-geo';

const d = JSON.parse(fs.readFileSync(new URL('./estados-simp.json', import.meta.url)));
// mapshaper grava anel externo anti-horário (RFC 7946); o d3 espera horário
for (const f of d.features) { const g = f.geometry; const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; polys.forEach((p) => p.forEach((r) => r.reverse())); }
const W = 600, H = 600;
const proj = geoMercator().fitExtent([[8, 8], [W - 8, H - 8]], d);
const path = geoPath(proj).digits(1);
const st = {};
for (const f of d.features) st[f.properties.sigla] = { name: f.properties.name, d: path(f), pc: path.centroid(f).map((v) => +v.toFixed(1)) };
const sede = proj([-38.5267, -3.7319]).map((v) => +v.toFixed(1)); // Fortaleza
const order = ['CE','SP','PE','ES','AM','MA','GO','MG'];
// ajustes finos de posição dos marcadores (centróide cai na borda em alguns estados)
const nudge = { CE: [0, 4], ES: [3, 2], PE: [6, -1] };
const pos = (s) => { const [x,y] = st[s].pc; const [dx,dy] = nudge[s]||[0,0]; return [+(x+dx).toFixed(1), +(y+dy).toFixed(1)]; };
let o = `<svg class="mapa__svg" viewBox="18 4 564 592" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">\n`;
o += `<g class="mapa__ufs">\n`;
for (const [s, v] of Object.entries(st)) {
  const on = order.includes(s);
  o += `<path d="${v.d}"/>\n`;
}
o += `</g>\n<g class="mapa__ativos">\n`;
for (const s of order) o += `<path data-uf="${s}" d="${st[s].d}"/>\n`;
o += `</g>\n<g class="mapa__rotas">\n`;
for (const s of order.slice(1)) {
  const [x,y] = pos(s);
  const mx = (sede[0]+x)/2, my = (sede[1]+y)/2;
  const dx = x - sede[0], dy = y - sede[1];
  const len = Math.hypot(dx,dy);
  // curva para o lado de fora (perpendicular), proporcional à distância
  const k = 0.18;
  const cx = +(mx - dy/len*len*k).toFixed(1), cy = +(my + dx/len*len*k).toFixed(1);
  o += `<path data-uf="${s}" d="M${sede[0]} ${sede[1]}Q${cx} ${cy} ${x} ${y}"/>\n`;
}
o += `</g>\n<g class="mapa__pins">\n`;
order.forEach((s, i) => {
  const [x,y] = pos(s);
  o += `<g class="pin" data-uf="${s}" transform="translate(${x} ${y})"><g class="pin__in"><circle r="13"/><text dy=".35em">${String(i+1).padStart(2,'0')}</text></g></g>\n`;
});
o += `</g>\n<g class="mapa__sede" transform="translate(${sede[0]} ${sede[1]})"><circle class="mapa__pulso" r="5"/><circle r="3.2"/></g>\n</svg>\n`;
fs.writeFileSync(new URL('../src/assets/mapa-brasil.svg', import.meta.url), o);
console.log('mapa-brasil.svg', o.length, 'bytes');
