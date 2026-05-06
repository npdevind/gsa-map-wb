// test-kalimpong.mjs
import { geoMercator, geoPath } from 'd3-geo';
import { district as rawGeoJSON } from './west_bengal_geo_json.js';

function strip3D(coords) {
  if (!Array.isArray(coords)) return coords;
  if (typeof coords[0] === 'number') return [coords[0], coords[1]];
  return coords.map(strip3D);
}

// Known WB bounding box as a Feature for fitSize
const WB_BBOX = {
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [85.82, 21.76], [89.88, 21.76], [89.88, 27.22],
      [85.82, 27.22], [85.82, 21.76],
    ]],
  },
  properties: {},
};

const projection = geoMercator().fitSize([600, 680], WB_BBOX);
const pathGen = geoPath(projection);

console.log('Projection scale:', projection.scale());
console.log('Projection translate:', projection.translate());

// Test KALIMPONG specifically
const kalimpong = rawGeoJSON.features.find(f => f.properties.name === 'KALIMPONG');
const cleaned = { ...kalimpong, geometry: { ...kalimpong.geometry, coordinates: strip3D(kalimpong.geometry.coordinates) } };

const d = pathGen(cleaned);
console.log('KALIMPONG path length:', d?.length);
console.log('KALIMPONG path first 200 chars:', d?.substring(0, 200));

const centroid = pathGen.centroid(cleaned);
console.log('KALIMPONG centroid:', centroid);

// Also check KOLKATA (should be a small polygon)
const kolkata = rawGeoJSON.features.find(f => f.properties.name === 'KOLKATA');
const cleanedK = { ...kolkata, geometry: { ...kolkata.geometry, coordinates: strip3D(kolkata.geometry.coordinates) } };
const dK = pathGen(cleanedK);
console.log('\nKOLKATA path length:', dK?.length);
const cK = pathGen.centroid(cleanedK);
console.log('KOLKATA centroid:', cK);
