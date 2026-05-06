// check-winding.mjs
import { district as rawGeoJSON } from './west_bengal_geo_json.js';

// Calculate signed area (positive = counter-clockwise, negative = clockwise in screen coords)
// In geographic coords: positive = counter-clockwise = exterior ring (correct GeoJSON)
// negative = clockwise = hole ring
function signedArea(ring) {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[i + 1];
    area += (x1 * y2) - (x2 * y1);
  }
  return area / 2;
}

rawGeoJSON.features.forEach(f => {
  const name = f.properties.name;
  const geom = f.geometry;
  if (geom.type === 'Polygon') {
    const area = signedArea(geom.coordinates[0]);
    // In GeoJSON: positive area = counter-clockwise (CORRECT for exterior)
    // negative area = clockwise (WRONG for exterior, would fill outside)
    console.log(`${name} | area sign: ${area > 0 ? 'CCW (correct)' : 'CW (WRONG - fills outside!)'} | area: ${area.toFixed(4)}`);
  } else {
    console.log(`${name} | type: ${geom.type} (skipping)`);
  }
});
