// test-projection.mjs
import { geoMercator, geoPath, geoBounds } from 'd3-geo';
import { district as rawGeoJSON } from './west_bengal_geo_json.js';

function strip3D(coords) {
  if (!Array.isArray(coords)) return coords;
  if (typeof coords[0] === 'number') return [coords[0], coords[1]];
  return coords.map(strip3D);
}

function normaliseGeometry(geometry) {
  if (!geometry) return null;
  if (geometry.type === 'GeometryCollection') {
    const rings = [];
    (geometry.geometries || []).forEach((g) => {
      if (!g) return;
      if (g.type === 'Polygon') rings.push(g.coordinates);
      if (g.type === 'MultiPolygon') rings.push(...g.coordinates);
    });
    if (rings.length === 0) return null;
    return { type: 'MultiPolygon', coordinates: rings };
  }
  return geometry;
}

const cleanFeatures = rawGeoJSON.features
  .map((f) => {
    const geom = normaliseGeometry(f.geometry);
    if (!geom) return null;
    return { ...f, geometry: { ...geom, coordinates: strip3D(geom.coordinates) } };
  })
  .filter(Boolean);

const fc = { type: 'FeatureCollection', features: cleanFeatures };

// Compute bounds
const bounds = geoBounds(fc);
console.log('geoBounds:', bounds);

const projection = geoMercator().fitSize([620, 700], fc);
console.log('Scale after fitSize:', projection.scale());
console.log('Translate after fitSize:', projection.translate());
console.log('Center after fitSize:', projection.center());

// Test project a known point (e.g. lon=87.8, lat=24.2 - approx center of WB)
const pt = projection([87.8, 24.2]);
console.log('Projected center of WB [87.8, 24.2]:', pt);
