import { useState } from "react";
import WestBengalMap from "./WestBengalMap";
import { getDistrictData } from "../data/mockData";
import {
  MapPin,
  ArrowRight,
  Building2,
  TrendingUp,
  Loader2,
  X,
} from "lucide-react";

// ── Helpers ──────────────────────────────────────────────────────────────────

const toTitleCase = (str) =>
  str.replace(
    /\w\S*/g,
    (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
  );

// ── Dashboard ─────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [isLoading, setIsLoading]               = useState(false);

  // ── When a district is clicked ────────────────────────────────────────────
  // Replace this function body with your API call when ready.
  // e.g.:  const res = await fetch(`/api/districts/${districtId}`);
  //        setData(await res.json());
  const handleDistrictClick = (districtId) => {
    if (districtId === selectedDistrict) {
      // Clicking the same district deselects it
      setSelectedDistrict(null);
      return;
    }

    setIsLoading(true);
    setSelectedDistrict(districtId);

    // Simulate async API latency (remove when using real API)
    setTimeout(() => setIsLoading(false), 500);
  };

  const displayKey  = selectedDistrict || "West Bengal";
  const displayName = selectedDistrict ? toTitleCase(selectedDistrict) : "West Bengal";
  const data        = getDistrictData(displayKey);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/30 to-amber-50/20 flex items-center justify-center p-6 lg:p-10">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* ── Left Panel ── */}
        <div className="flex flex-col gap-6">

          {/* Header */}
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 font-semibold text-xs rounded-full mb-4 tracking-wide uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Live Data
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              State Approvals
            </h1>
          </div>

          {/* District badge */}
          <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm border border-orange-100">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
              {isLoading ? (
                <Loader2 size={22} className="animate-spin" />
              ) : (
                <MapPin size={22} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mb-0.5">
                {selectedDistrict ? "Selected District" : "State Overview"}
              </p>
              <h2 className="text-xl font-bold text-slate-800 leading-tight truncate">
                {displayName}
              </h2>
              {isLoading ? (
                <div className="h-4 w-28 bg-slate-100 rounded-full animate-pulse mt-1" />
              ) : (
                <p className="text-sm text-slate-500 mt-0.5">
                  <span className="text-orange-500 font-bold text-base">
                    {data.approvals.toLocaleString()}
                  </span>{" "}
                  total approvals
                </p>
              )}
            </div>
            {/* Deselect button */}
            {selectedDistrict && !isLoading && (
              <button
                onClick={() => setSelectedDistrict(null)}
                className="shrink-0 w-7 h-7 rounded-full bg-slate-100 hover:bg-orange-100 text-slate-400 hover:text-orange-500 flex items-center justify-center transition-colors"
                title="Clear selection"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Approvals grid — skeleton while loading */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3"
                  >
                    <div className="h-3 w-3/4 bg-slate-100 rounded-full animate-pulse" />
                    <div className="h-1.5 w-full bg-slate-100 rounded-full animate-pulse" />
                  </div>
                ))
              : data.categories.map((cat, idx) => {
                  const maxCount = Math.max(
                    ...data.categories.map((c) => c.count)
                  );
                  const pct = Math.round((cat.count / maxCount) * 100);
                  return (
                    <div
                      key={idx}
                      className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div className="flex items-start gap-2 mb-3">
                        <Building2
                          size={14}
                          className="text-orange-400 mt-0.5 shrink-0"
                        />
                        <h3 className="font-semibold text-slate-700 text-xs leading-snug">
                          {cat.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-orange-400 to-amber-400 rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-slate-500 text-xs font-semibold tabular-nums shrink-0">
                          {cat.count}
                        </span>
                      </div>
                    </div>
                  );
                })}
          </div>

          {/* CTA */}
          <button className="self-start flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm py-3 px-7 rounded-xl shadow-lg shadow-orange-400/40 transition-all duration-200 group">
            <TrendingUp size={16} />
            <span>VIEW ALL APPROVALS</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>
        </div>

        {/* ── Right Panel: Map ── */}
        <div className="relative w-full">
          <WestBengalMap
            onDistrictClick={handleDistrictClick}
            selectedDistrict={selectedDistrict}
            width={620}
            height={700}
          />

          {/* Selected district pill — floats above map */}
          {selectedDistrict && !isLoading && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-lg border border-orange-100 pointer-events-none">
              <span className="font-bold text-sm text-orange-600">
                {displayName}
              </span>
              <span className="text-slate-400 text-sm">
                — {data.approvals.toLocaleString()} approvals
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
