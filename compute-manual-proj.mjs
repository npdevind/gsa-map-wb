// compute-manual-proj.mjs
// Compute the correct manual scale & translate for geoMercator
// to show WB bounds (lon: 85.82-89.88, lat: 21.76-27.22) in a 620x700 SVG

import { geoMercator } from 'd3-geo';

const W = 620, H = 700;
const PADDING = 30;

// Center of WB
const centerLon = (85.82 + 89.88) / 2; // 87.85
const centerLat = (21.76 + 27.22) / 2; // 24.49

// Mercator y values for lat extent (using natural log formula)
const toMercatorY = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));

const yTop = toMercatorY(27.22);
const yBot = toMercatorY(21.76);
const yCenter = toMercatorY(24.49);

// Longitude extent in radians
const lonSpanRad = (89.88 - 85.82) * Math.PI / 180;
// Latitude extent in Mercator units
const latSpanMerc = yTop - yBot;

// Scale: fit the larger of the two dimensions
const scaleByWidth = (W - PADDING * 2) / lonSpanRad;
const scaleByHeight = (H - PADDING * 2) / latSpanMerc;
const scale = Math.min(scaleByWidth, scaleByHeight);

console.log('Computed scale:', scale.toFixed(2));
console.log('Center:', centerLon, centerLat);

// Verify: translate such that center maps to (W/2, H/2)
const proj = geoMercator().scale(scale).center([centerLon, centerLat]).translate([W/2, H/2]);
const ptTopLeft = proj([85.82, 27.22]);
const ptBotRight = proj([89.88, 21.76]);
console.log('Top-left corner maps to:', ptTopLeft);
console.log('Bot-right corner maps to:', ptBotRight);
console.log('Width in SVG px:', (ptBotRight[0] - ptTopLeft[0]).toFixed(1));
console.log('Height in SVG px:', (ptBotRight[1] - ptTopLeft[1]).toFixed(1));
