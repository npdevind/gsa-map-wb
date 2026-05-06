/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useCallback, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { district as rawGeoJSON } from "../../west_bengal_geo_json.js";

// ── Pre-process GeoJSON ────────────────────────────────────────────────────

function processRing(ring) {
  const pts2d = ring.map((pt) => [pt[0], pt[1]]);
  return pts2d.reverse(); // flip winding for correct Mercator fill
}

function processCoords(geometry) {
  if (geometry.type === "Polygon") {
    return { ...geometry, coordinates: geometry.coordinates.map(processRing) };
  }
  if (geometry.type === "MultiPolygon") {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map((poly) => poly.map(processRing)),
    };
  }
  return geometry;
}

function normaliseGeometry(geometry) {
  if (!geometry) return null;
  if (geometry.type === "GeometryCollection") {
    const rings = [];
    (geometry.geometries || []).forEach((g) => {
      if (!g || !g.coordinates) return;
      if (g.type === "Polygon") rings.push(g.coordinates);
      if (g.type === "MultiPolygon") rings.push(...g.coordinates);
    });
    if (rings.length === 0) return null;
    return { type: "MultiPolygon", coordinates: rings };
  }
  return geometry;
}

const cleanFeatures = rawGeoJSON.features
  .map((f) => {
    const geom = normaliseGeometry(f.geometry);
    if (!geom || !geom.coordinates) return null;
    return { ...f, geometry: processCoords(geom) };
  })
  .filter(Boolean);

// West Bengal known geographic bounds
const WB_CENTER_LON = (85.82 + 89.88) / 2;
const WB_CENTER_LAT = (21.76 + 27.22) / 2;
const WB_LON_SPAN = 89.88 - 85.82;

// ── Component ──────────────────────────────────────────────────────────────

const WestBengalMap = ({
  onDistrictClick,   // called with districtId when user clicks
  selectedDistrict,  // currently selected (clicked) district id
  width = 620,
  height = 700,
}) => {
  const [paths, setPaths] = useState([]);
  const [hoveredId, setHoveredId] = useState(null); // local hover for visual feedback only

  const buildPaths = useCallback(
    (w, h) => {
      const padding = 20;
      const iw = w - padding * 2;
      const ih = h - padding * 2;

      const toMercY = (lat) =>
        Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
      const latSpanMerc = toMercY(27.22) - toMercY(21.76);
      const lonSpanRad = WB_LON_SPAN * (Math.PI / 180);
      const scale = Math.min(iw / lonSpanRad, ih / latSpanMerc) * 0.95;

      const projection = geoMercator()
        .scale(scale)
        .center([WB_CENTER_LON, WB_CENTER_LAT])
        .translate([w / 2, h / 2]);

      const pathGen = geoPath(projection);

      return cleanFeatures
        .map((feature) => {
          const id = feature.properties.name || "UNKNOWN";
          const label =
            feature.properties.District || feature.properties.name || "Unknown";
          const d = pathGen(feature);
          if (!d) return null;
          const [cx, cy] = pathGen.centroid(feature);
          return { id, label, d, cx, cy };
        })
        .filter(Boolean);
    },
    []
  );

  useEffect(() => {
    setPaths(buildPaths(width, height));
  }, [width, height, buildPaths]);

  const getDistrictFill = (id) => {
    if (id === selectedDistrict) return "#ea580c";  // orange-600  — selected (clicked)
    if (id === hoveredId)        return "#fed7aa";  // orange-200  — hover only
    return "#fb923c";                               // orange-400  — default
  };

  return (
    <div
      className="relative bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl overflow-hidden select-none"
      style={{ width, height }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0"
      >
        <defs>
          <filter id="dist-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="4"
              floodColor="#92400e"
              floodOpacity="0.3"
            />
          </filter>
          <clipPath id="map-clip">
            <rect x="0" y="0" width={width} height={height} />
          </clipPath>
        </defs>

        <g clipPath="url(#map-clip)">
          {paths.map(({ id, label, d, cx, cy }) => {
            const isSelected = selectedDistrict === id;
            const isHovered = hoveredId === id;
            const validCentroid =
              isFinite(cx) && isFinite(cy) && !isNaN(cx) && !isNaN(cy);
            const maxLen = 13;
            const shortLabel =
              label.length <= maxLen ? label : label.slice(0, 12) + "\u2026";

            return (
              <g key={id}>
                <path
                  d={d}
                  fill={getDistrictFill(id)}
                  stroke={isSelected ? "#9a3412" : "#ffffff"}
                  strokeWidth={isSelected ? 2 : isHovered ? 1.2 : 0.7}
                  filter={isSelected ? "url(#dist-shadow)" : undefined}
                  style={{
                    cursor: "pointer",
                    transition: "fill 150ms ease, stroke-width 150ms ease",
                  }}
                  onMouseEnter={() => setHoveredId(id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onDistrictClick(id)}
                />
                {validCentroid && (
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={isSelected ? 8.5 : 7.5}
                    fontWeight={isSelected ? "700" : "500"}
                    fill={isSelected ? "#ffffff" : isHovered ? "#431407" : "#7c2d12"}
                    style={{
                      pointerEvents: "none",
                      userSelect: "none",
                      transition: "all 150ms ease",
                    }}
                  >
                    {shortLabel}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Click hint — shown when nothing is selected */}
      {!selectedDistrict && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full pointer-events-none">
          Click a district to explore
        </div>
      )}
    </div>
  );
};

export default WestBengalMap;
