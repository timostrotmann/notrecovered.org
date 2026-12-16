// Render static artwork offline. Only the small WebP files ship to browsers.
import { geoEquirectangular, geoOrthographic, geoPath, geoDistance, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const atlas = createRequire(import.meta.url)('world-atlas/land-50m.json');
const land = feature(atlas, atlas.objects.land);
const flat = geoEquirectangular().scale(1800 / Math.PI).translate([1800, 900]);
const svg = (w, h, content, scale = 1) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}">${content}</svg>`
);
const mask = await sharp(svg(3600, 1800, `<path d="${geoPath(flat)(land)}"/>`)).extractChannel('alpha').raw().toBuffer();
function onLand(lon, lat) {
  return mask[Math.floor(900 - lat * 10) * 3600 + Math.floor(1800 + lon * 10)] > 100;
}

let map = '';
for (let y = 2; y < 480; y += 4) {
  for (let x = 2; x < 1080; x += 4) {
    if (onLand(x / 3 - 180, 90 - y / 3)) map += `<circle cx="${x}" cy="${y}" r="1.55"/>`;
  }
}
await sharp(svg(1080, 480, `<g fill="#909090">${map}</g>`, 2)).webp({lossless:true}).toFile('public/world.webp');

const center = [-16, 25];
const globe = geoOrthographic().rotate([16, -25, -12]).scale(400).translate([540, 540]);
let seed = 12;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
let art = `
<defs>
  <radialGradient id="aura">
    <stop offset=".74" stop-color="#636363" stop-opacity=".33"/>
    <stop offset=".77" stop-color="#636363" stop-opacity=".15"/>
    <stop offset="1" stop-color="#636363" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sea" cx=".35" cy=".35" r=".67">
    <stop stop-color="#161616"/>
    <stop offset=".61" stop-color="#0e0e0e"/>
    <stop offset="1" stop-color="#060606"/>
  </radialGradient>
  <radialGradient id="edge">
    <stop offset=".86" stop-color="#777777" stop-opacity="0"/>
    <stop offset=".97" stop-color="#777777" stop-opacity=".18"/>
    <stop offset=".995" stop-color="#9d9d9d" stop-opacity=".48"/>
    <stop offset="1" stop-color="#dfdfdf" stop-opacity=".95"/>
  </radialGradient>
  <radialGradient id="glow">
    <stop stop-color="#fff"/>
    <stop offset=".13" stop-color="#f5f5f5"/>
    <stop offset=".4" stop-color="#bcbcbc" stop-opacity=".68"/>
    <stop offset="1" stop-color="#808080" stop-opacity="0"/>
  </radialGradient>
</defs>
<circle cx="540" cy="540" r="540" fill="url(#aura)"/>
<circle cx="540" cy="540" r="400" fill="url(#sea)"/>
<path d="${geoPath(globe)(geoGraticule10())}" fill="none" stroke="#737373" stroke-width=".55" stroke-opacity=".37"/>`;

for (let i = 0; i < 1700; i++) {
  art += `<circle cx="${random()*1080}" cy="${random()*1080}" r="${random()*.95}" fill="#dedede" fill-opacity="${random()*.8}"/>`;
}
// Evenly spaced latitude rings with foreshortening at the horizon.
for (let lat = -89; lat < 90; lat += .66) {
  const count = Math.round(545 * Math.cos(lat * Math.PI / 180));
  for (let i = 0; i < count; i++) {
    const lon = 360 * i / count - 180;
    const z = Math.cos(geoDistance([lon,lat], center));
    if (z <= 0 || !onLand(lon, lat)) continue;
    const [x,y] = globe([lon,lat]);
    const r = 1.65 * (.6 + .4 * Math.sqrt(z));
    const level = Math.round(153 + random()*55 + (540-y)*.06);
    art += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r.toFixed(2)}" fill="rgb(${level},${level},${level})" fill-opacity="${.68 + random()*.32}"/>`;
  }
}
art += '<circle cx="540" cy="540" r="400" fill="url(#edge)"/>';
const cities = [
  [-74,41],[-46,-23],[2,49],[13,52],[-.1,51],[-3,40],[31,30],[3,6],
  [28,-26],[-99,19],[-79,9],[-64,46],[-22,64],[37,56],[39,9],[55,25],
  [-88,48],[-70,-34],[-17,15],[18,60],[73,19]
].map(globe);
const links = [
  [0,2,6,-170],[0,1,-75,-12],[0,10,-55,-22],[0,5,0,-60],[1,7,10,-85],
  [1,8,35,-66],[1,5,118,-30],[3,6,36,-16],[2,7,-50,0],[3,13,16,-60],
  [4,12,5,-58],[4,15,48,-110],[6,14,30,0],[6,8,72,0],[7,14,0,-38],
  [8,14,36,25],[10,1,55,-50],[9,0,-36,-78],[11,4,0,-235],[16,12,-50,-115],
  [16,9,-75,-25],[17,1,0,-44],[18,7,0,-43],[18,11,45,-60],[5,18,-48,-12],
  [19,20,110,-115],[15,8,84,66],[12,19,10,-120],[3,8,137,-10],[2,19,-22,-12],
  [7,10,-35,-42],[0,17,-145,60],[6,20,15,-70],[13,15,56,-35]
];
for (const [a,b,dx,dy] of links) {
  const [x,y] = cities[a], [u,v] = cities[b];
  const d = `M${x},${y} Q${(x+u)/2+dx*2},${(y+v)/2+dy*2} ${u},${v}`;
  art += `<path d="${d}" fill="none" stroke="#8c8c8c" stroke-width="4" stroke-opacity=".15"/>
          <path d="${d}" fill="none" stroke="#f1f1f1" stroke-width="1.35" stroke-opacity="${.48+random()*.5}"/>`;
}
for (const [x,y] of cities) {
  const r = 15 + random()*13;
  art += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)"/>
    <circle cx="${x}" cy="${y}" r="${r*.196}" fill="white"/>`;
}
const rendered = await sharp(svg(1080,1080,art,2)).flatten({background:'#080808'}).png().toBuffer();
for (const width of [960,1920]) {
  await sharp(rendered).resize(width).webp({quality:90,smartSubsample:true}).toFile(`public/globe-${width}.webp`);
}
