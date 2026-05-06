// verify-strip.mjs - verifies the strip3D output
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

const firstFeature = rawGeoJSON.features[0];
const geom = normaliseGeometry(firstFeature.geometry);
const stripped = strip3D(geom.coordinates);

// Check first point
const firstRing = stripped[0];
const firstPt = firstRing[0];
console.log('Original first point:', firstFeature.geometry.coordinates[0][0]);
console.log('Stripped first point:', firstPt);
console.log('Point length:', firstPt.length);

// Also check: does strip3D produce [lon, lat] (len=2)?
console.log('All good:', firstPt.length === 2 ? 'YES - 2D coords' : 'NO - STILL 3D');
