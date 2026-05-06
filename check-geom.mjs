// check-geom.mjs
import { district } from './west_bengal_geo_json.js';

district.features.forEach(f => {
  const name = f.properties.name;
  const type = f.geometry?.type;
  const len = f.geometry?.coordinates?.length;

  // Manually compute bounding box
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  const walk = (val) => {
    if (!Array.isArray(val)) return;
    if (typeof val[0] === 'number') {
      if (val[0] < minLon) minLon = val[0];
      if (val[0] > maxLon) maxLon = val[0];
      if (val[1] < minLat) minLat = val[1];
      if (val[1] > maxLat) maxLat = val[1];
      return;
    }
    val.forEach(walk);
  };
  walk(f.geometry?.coordinates);
  console.log(`${name} | ${type} | lon: ${minLon.toFixed(2)}-${maxLon.toFixed(2)} | lat: ${minLat.toFixed(2)}-${maxLat.toFixed(2)}`);
});
