import React, { useMemo, useRef, useState } from 'react';
import { Zap, FolderKanban, LayoutGrid, X, MapPin } from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  MAHARASHTRA_OUTER_BORDER,
  MAHARASHTRA_VIEWBOX,
} from '../../data/maharashtraDistricts';
import { normalizeDistrictKey } from './MaharashtraGisMap';

const SHORT_MAP_LABELS = {
  'chhatrapati-sambhajinagar': 'Sambhajinagar',
  mumbai_suburban: 'Mum. Sub.',
  mumbai: 'Mumbai',
  sindhudurg: 'Sindhudurg',
  garhchiroli: 'Gadchiroli',
  ahilyanagar: 'Ahilyanagar',
};

const LABEL_OFFSETS = {
  mumbai: { dx: -20, dy: 4, anchor: 'end' },
  mumbai_suburban: { dx: -18, dy: -6, anchor: 'end' },
  palghar: { dx: 0, dy: 2 },
  thane: { dx: 4, dy: 2 },
  raigarh: { dx: 2, dy: 2 },
  nandurbar: { dx: 2, dy: 4 },
};

const CHOROPLETH_TIERS = [
  { minRatio: 0, label: 'Very Low', fill: '#eef2fb', hover: '#e0e7f7', text: '#1e293b' },
  { minRatio: 0.38, label: 'Low', fill: '#c7d3ef', hover: '#aebfe8', text: '#0f172a' },
  { minRatio: 0.56, label: 'Medium', fill: '#8aa0d8', hover: '#718bce', text: '#0f172a' },
  { minRatio: 0.74, label: 'High', fill: '#40569b', hover: '#304382', text: '#ffffff' },
  { minRatio: 0.88, label: 'Very High', fill: '#1e2e66', hover: '#16224d', text: '#ffffff' },
];

const HUB_META = {
  solar: { bg: '#f59e0b', ring: '#fef3c7' },
  wind: { bg: '#2563eb', ring: '#dbeafe' },
  hydro: { bg: '#0284c7', ring: '#e0f2fe' },
  bio: { bg: '#7c3aed', ring: '#ede9fe' },
};

const METRIC_MODES = [
  { id: 'all', label: 'All', Icon: LayoutGrid },
  { id: 'mw', label: 'MW Capacity', Icon: Zap },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
];

const formatMw = (val) => {
  const num = Number(val) || 0;
  if (num === 0) return '0';
  return num
    .toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .replace(/\.00$/, '');
};

export const SummaryMaharashtraMap = ({ sectorDistricts = {} }) => {
  const [metricMode, setMetricMode] = useState('all'); // 'all' | 'mw' | 'projects'
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);
  const [cardPos, setCardPos] = useState({ left: 16, top: 48 });
  const mapCanvasRef = useRef(null);

  const updateCardPosition = (clientX, clientY) => {
    const el = mapCanvasRef.current;
    if (!el || clientX === undefined || clientY === undefined) return;
    const rect = el.getBoundingClientRect();
    const cardW = 300;
    const cardH = 205;
    const pad = 8;
    const gap = 14;
    const relX = clientX - rect.left;
    const relY = clientY - rect.top;

    const placeLeft = relX > rect.width * 0.56;
    const placeAbove = relY > rect.height * 0.58;

    const rawLeft = placeLeft ? relX - cardW - gap : relX + gap;
    const rawTop = placeAbove ? relY - cardH - gap : relY + gap;

    const maxLeft = Math.max(pad, rect.width - cardW - pad);
    const maxTop = Math.max(pad, rect.height - cardH - pad);

    setCardPos({
      left: Math.round(Math.min(Math.max(pad, rawLeft), maxLeft)),
      top: Math.round(Math.min(Math.max(pad, rawTop), maxTop)),
    });
  };

  const mapDistricts = useMemo(() => {
    const acc = new Map();

    const ensureEntry = (id) => {
      if (!acc.has(id)) {
        acc.set(id, {
          solar: { mw: 0, count: 0 },
          wind: { mw: 0, count: 0 },
          bagasse: { mw: 0, count: 0 },
          biomass: { mw: 0, count: 0 },
          hydro: { mw: 0, count: 0 },
          msw: { mw: 0, count: 0 },
        });
      }
      return acc.get(id);
    };

    const addBucket = (rows, sectorKey) => {
      if (!Array.isArray(rows)) return;
      rows.forEach((row) => {
        const id = normalizeDistrictKey(row.district);
        if (!id) return;
        const entry = ensureEntry(id);
        entry[sectorKey].mw += Number(row.capacity_mw) || 0;
        entry[sectorKey].count += Number(row.count) || 0;
      });
    };

    addBucket(sectorDistricts.solarGrid, 'solar');
    addBucket(sectorDistricts.kusum, 'solar');
    addBucket(sectorDistricts.mskvy, 'solar');
    addBucket(sectorDistricts.govtSolar, 'solar');
    addBucket(sectorDistricts.wind, 'wind');
    addBucket(sectorDistricts.bagasse, 'bagasse');
    addBucket(sectorDistricts.biomass, 'biomass');
    addBucket(sectorDistricts.smallHydro, 'hydro');
    addBucket(sectorDistricts.msw, 'msw');

    return MAHARASHTRA_DISTRICTS.map((shape) => {
      const s = acc.get(shape.id) || {
        solar: { mw: 0, count: 0 },
        wind: { mw: 0, count: 0 },
        bagasse: { mw: 0, count: 0 },
        biomass: { mw: 0, count: 0 },
        hydro: { mw: 0, count: 0 },
        msw: { mw: 0, count: 0 },
      };

      const bioMw = s.bagasse.mw + s.biomass.mw + s.msw.mw;
      const bioCount = s.bagasse.count + s.biomass.count + s.msw.count;
      const allMw = s.solar.mw + s.wind.mw + bioMw + s.hydro.mw;
      const allCount = s.solar.count + s.wind.count + bioCount + s.hydro.count;

      const byMw = [
        { type: 'solar', mw: s.solar.mw, count: s.solar.count },
        { type: 'wind', mw: s.wind.mw, count: s.wind.count },
        { type: 'bio', mw: bioMw, count: bioCount },
        { type: 'hydro', mw: s.hydro.mw, count: s.hydro.count },
      ];
      const topByMw = [...byMw].sort((a, b) => b.mw - a.mw)[0];
      const topByCount = [...byMw].sort((a, b) => b.count - a.count)[0];

      return {
        ...shape,
        displayName: shape.name,
        solar: s.solar,
        wind: s.wind,
        bagasse: s.bagasse,
        biomass: s.biomass,
        hydro: s.hydro,
        msw: s.msw,
        bioMw,
        bioCount,
        all: { mw: allMw, count: allCount },
        dominantByMw: topByMw.mw > 0 ? topByMw.type : null,
        dominantByCount: topByCount.count > 0 ? topByCount.type : null,
      };
    });
  }, [sectorDistricts]);

  const getMetricValue = (d) => (metricMode === 'projects' ? d.all.count : d.all.mw);

  const { maxMetricValue, activeDistrictCount, topHubIds } = useMemo(() => {
    let maxVal = 0;
    let activeCount = 0;

    const scored = mapDistricts.map((d) => {
      const val = metricMode === 'projects' ? d.all.count : d.all.mw;
      if (val > maxVal) maxVal = val;
      if (d.all.mw > 0 || d.all.count > 0) activeCount += 1;
      return { id: d.id, val };
    });

    const hubs = new Set(
      scored
        .filter((x) => x.val > 0)
        .sort((a, b) => b.val - a.val)
        .slice(0, 14)
        .map((x) => x.id)
    );

    return {
      maxMetricValue: Math.max(maxVal, 1),
      activeDistrictCount: activeCount,
      topHubIds: hubs,
    };
  }, [mapDistricts, metricMode]);

  const activeDistrict = useMemo(() => {
    const targetId = hoveredId || pinnedId;
    if (!targetId) return null;
    return mapDistricts.find((d) => d.id === targetId) || null;
  }, [hoveredId, pinnedId, mapDistricts]);

  const getPolygonFill = (d, isActive) => {
    const val = getMetricValue(d);
    if (val <= 0 && d.all.mw <= 0 && d.all.count <= 0) {
      return isActive ? '#f1f5f9' : '#f8fafc';
    }
    if (val <= 0) {
      return isActive ? CHOROPLETH_TIERS[0].hover : CHOROPLETH_TIERS[0].fill;
    }
    const ratio = Math.log10(val + 1) / Math.log10(maxMetricValue + 1);
    let tier = CHOROPLETH_TIERS[0];
    for (let i = CHOROPLETH_TIERS.length - 1; i >= 0; i -= 1) {
      if (ratio >= CHOROPLETH_TIERS[i].minRatio) {
        tier = CHOROPLETH_TIERS[i];
        break;
      }
    }
    return isActive ? tier.hover : tier.fill;
  };

  const getLabelColor = (d, isActive) => {
    const val = getMetricValue(d);
    if (val <= 0) return '#334155';
    const ratio = Math.log10(val + 1) / Math.log10(maxMetricValue + 1);
    return ratio >= 0.74 && !isActive ? '#ffffff' : '#0f172a';
  };

  return (
    <div className="flex flex-col h-full">
      {/* Interactive Map Canvas */}
      <div
        ref={mapCanvasRef}
        onMouseMove={(e) => {
          if (hoveredId) {
            updateCardPosition(e.clientX, e.clientY);
          }
        }}
        className="relative flex-1 rounded-xl border border-slate-200/90 overflow-hidden p-2.5 sm:p-3 flex flex-col justify-between min-h-[360px]"
        style={{
          background: 'linear-gradient(155deg, #f4f7fc 0%, #f8faff 55%, #eef2fb 100%)',
        }}
      >
        {/* MW Capacity & Projects Header Switcher Inside Map Boundary */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 z-10">
          <div className="inline-flex items-center gap-1 bg-slate-100/95 backdrop-blur-xs border border-slate-200/90 rounded-lg p-0.5 text-[11px] font-semibold shadow-2xs">
            {METRIC_MODES.map((mode) => {
              const ModeIcon = mode.Icon;
              const isActive = metricMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setMetricMode(mode.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80 font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ModeIcon size={12} className={isActive ? 'text-[#1e2e66]' : 'text-slate-400'} />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          <span className="text-[10.5px] font-bold text-slate-600 bg-white/90 border border-slate-200/90 px-2 py-1 rounded-md shrink-0">
            {activeDistrictCount} / 36 Districts
          </span>
        </div>

        <div className="relative w-full flex-1 flex items-center justify-center">
          <svg
            viewBox={MAHARASHTRA_VIEWBOX}
            className="w-full h-auto max-h-[410px] select-none overflow-visible"
            role="img"
            aria-label="Source Wise Renewable Energy Geographical Details Map"
          >
            {/* 36 District Polygons */}
            {mapDistricts.map((d) => {
              const isActive = hoveredId === d.id || pinnedId === d.id;
              const fill = getPolygonFill(d, isActive);
              return (
                <path
                  key={d.id}
                  d={d.path}
                  fill={fill}
                  stroke="#dbe3f4"
                  strokeWidth={0.85}
                  strokeLinejoin="round"
                  className="cursor-pointer transition-colors duration-150"
                  onMouseEnter={(e) => {
                    setHoveredId(d.id);
                    updateCardPosition(e.clientX, e.clientY);
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={(e) => {
                    updateCardPosition(e.clientX, e.clientY);
                    setPinnedId((prev) => (prev === d.id ? null : d.id));
                  }}
                />
              );
            })}

            {/* Exact Dark Outer Border of Maharashtra */}
            <path
              d={MAHARASHTRA_OUTER_BORDER}
              fill="none"
              stroke="#111b3d"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              className="pointer-events-none"
            />

            {/* Highlighted / Pinned District Outline */}
            {mapDistricts
              .filter((d) => hoveredId === d.id || pinnedId === d.id || activeDistrict?.id === d.id)
              .map((d) => {
                const isDirect = hoveredId === d.id || pinnedId === d.id;
                return (
                  <path
                    key={`hl-${d.id}`}
                    d={d.path}
                    fill="none"
                    stroke={isDirect ? '#f59e0b' : '#1e2e66'}
                    strokeWidth={isDirect ? 2.2 : 1.5}
                    strokeLinejoin="round"
                    className="pointer-events-none"
                    style={
                      isDirect
                        ? { filter: 'drop-shadow(0 2px 5px rgba(15, 23, 42, 0.25))' }
                        : undefined
                    }
                  />
                );
              })}

            {/* District Labels */}
            {mapDistricts.map((d) => {
              const isActive = hoveredId === d.id || pinnedId === d.id;
              const val = getMetricValue(d);
              const offset = LABEL_OFFSETS[d.id] || { dx: 0, dy: 0, anchor: 'middle' };
              const labelText = SHORT_MAP_LABELS[d.id] || d.displayName;
              const lx = d.cx + (offset.dx || 0);
              const ly = d.cy + (offset.dy || 0);
              const textFill = offset.anchor === 'end' ? '#0f172a' : getLabelColor(d, isActive);

              return (
                <g key={`lbl-${d.id}`} className="pointer-events-none select-none">
                  <text
                    x={lx}
                    y={ly + 2}
                    textAnchor={offset.anchor || 'middle'}
                    fontSize={d.id === 'mumbai' || d.id === 'mumbai_suburban' ? '6' : '6.9'}
                    fontWeight={val > 0 || isActive ? '700' : '500'}
                    fill={textFill}
                    style={{
                      paintOrder: 'stroke',
                      stroke:
                        textFill === '#ffffff'
                          ? 'rgba(15,23,42,0.45)'
                          : 'rgba(255,255,255,0.85)',
                      strokeWidth: '1.7px',
                    }}
                  >
                    {labelText}
                  </text>
                </g>
              );
            })}

            {/* Top Hub Pins */}
            {mapDistricts
              .filter((d) => topHubIds.has(d.id))
              .map((d) => {
                const domType = metricMode === 'projects' ? d.dominantByCount : d.dominantByMw;
                const pinStyle = (domType && HUB_META[domType]) || HUB_META.solar;
                const isActive = hoveredId === d.id || pinnedId === d.id;
                const r = isActive ? 6.5 : 4.8;
                return (
                  <g
                    key={`pin-${d.id}`}
                    transform={`translate(${d.cx}, ${d.cy - 9})`}
                    className="cursor-pointer"
                    onMouseEnter={(e) => {
                      setHoveredId(d.id);
                      updateCardPosition(e.clientX, e.clientY);
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={(e) => {
                      updateCardPosition(e.clientX, e.clientY);
                      setPinnedId((prev) => (prev === d.id ? null : d.id));
                    }}
                  >
                    <circle
                      r={r + 1.8}
                      fill={pinStyle.ring}
                      opacity={isActive ? 0.95 : 0.72}
                    />
                    <circle
                      r={r}
                      fill={pinStyle.bg}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                    <circle r={1.6} fill="#ffffff" />
                  </g>
                );
              })}
          </svg>
        </div>

        {/* Floating District Breakdown Card (appears on hover/pin and follows hovered location) */}
        {activeDistrict && (
          <div
            style={{ left: `${cardPos.left}px`, top: `${cardPos.top}px` }}
            className={`absolute bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl px-3.5 py-2.5 shadow-lg min-w-[240px] w-max max-w-[300px] z-20 transition-[left,top] duration-75 ease-out ${
              hoveredId ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="flex items-start justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-100">
              <div className="flex items-start gap-1.5 min-w-0">
                <MapPin size={13} className="text-[#1e2e66] shrink-0 mt-0.5" />
                <span className="text-xs font-extrabold text-slate-900 leading-snug break-words">
                  {activeDistrict.displayName} District
                </span>
              </div>
              {pinnedId === activeDistrict.id && !hoveredId ? (
                <button
                  type="button"
                  onClick={() => setPinnedId(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer shrink-0 mt-0.5"
                  title="Unpin district"
                >
                  <X size={12} />
                </button>
              ) : (
                <span className="text-[9.5px] font-semibold text-[#1e2e66] bg-[#eef2fb] px-1.5 py-0.5 rounded border border-[#c7d3ef] shrink-0">
                  Inspecting
                </span>
              )}
            </div>

            {metricMode === 'all' ? (
              <div className="space-y-1 text-[11px]">
                {[
                  { label: 'Solar', mw: activeDistrict.solar.mw, count: activeDistrict.solar.count },
                  { label: 'Wind', mw: activeDistrict.wind.mw, count: activeDistrict.wind.count },
                  { label: 'Bio & Bagasse', mw: activeDistrict.bioMw, count: activeDistrict.bioCount },
                  { label: 'Small Hydro', mw: activeDistrict.hydro.mw, count: activeDistrict.hydro.count },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-2.5">
                    <span className="text-slate-500">{row.label}:</span>
                    <span className="font-bold text-slate-800 tabular-nums text-right">
                      {formatMw(row.mw)} <strong className="font-extrabold">MW</strong>{' '}
                      <span className="text-[10px] font-semibold text-slate-400">
                        ({row.count.toLocaleString('en-IN')})
                      </span>
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-3 pt-1.5 mt-1 border-t border-slate-100">
                  <span className="font-bold text-slate-900">Total Capacity:</span>
                  <span className="font-extrabold text-[#1e2e66] tabular-nums">
                    {formatMw(activeDistrict.all.mw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-[10.5px]">
                  <span className="font-semibold text-slate-600">Total Projects:</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {activeDistrict.all.count.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ) : metricMode === 'projects' ? (
              <div className="space-y-1 text-[11px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Solar Projects:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {activeDistrict.solar.count.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Wind Projects:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {activeDistrict.wind.count.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Bio &amp; Bagasse:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {activeDistrict.bioCount.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Small Hydro:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {activeDistrict.hydro.count.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-1.5 mt-1 border-t border-slate-100">
                  <span className="font-bold text-slate-900">Total Projects:</span>
                  <span className="font-extrabold text-[#1e2e66] tabular-nums">
                    {activeDistrict.all.count.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-[10.5px] text-slate-500">
                  <span>Installed Capacity:</span>
                  <span className="font-bold text-slate-700 tabular-nums">
                    {formatMw(activeDistrict.all.mw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-1 text-[11px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Solar Capacity:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatMw(activeDistrict.solar.mw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Wind Power:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatMw(activeDistrict.wind.mw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Bio &amp; Bagasse:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatMw(activeDistrict.bioMw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Small Hydro:</span>
                  <span className="font-bold text-slate-800 tabular-nums">
                    {formatMw(activeDistrict.hydro.mw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-1.5 mt-1 border-t border-slate-100">
                  <span className="font-bold text-slate-900">Total Capacity:</span>
                  <span className="font-extrabold text-[#1e2e66] tabular-nums">
                    {formatMw(activeDistrict.all.mw)} <strong className="font-extrabold">MW</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-[10.5px] text-slate-500">
                  <span>Total Projects:</span>
                  <span className="font-bold text-slate-700 tabular-nums">
                    {activeDistrict.all.count.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Non-Overlapping Legend Footer Bar Below SVG */}
        <div className="mt-2 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-[10.5px] font-bold text-slate-700 whitespace-nowrap">
              {metricMode === 'projects' ? 'Project density (Nos.):' : 'Capacity density (MW):'}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[9.5px] font-semibold text-slate-500 tabular-nums">0</span>
              <div
                className="h-2 w-28 sm:w-36 rounded-full border border-slate-200/80"
                style={{
                  background: 'linear-gradient(90deg, #f8fafc 0%, #eef2fb 20%, #c7d3ef 40%, #8aa0d8 62%, #40569b 82%, #1e2e66 100%)',
                }}
              />
              <span className="text-[9.5px] font-semibold text-slate-500 tabular-nums">
                {metricMode === 'projects'
                  ? `${Math.round(maxMetricValue).toLocaleString('en-IN')}`
                  : <>{formatMw(maxMetricValue)} <strong className="font-extrabold">MW</strong></>}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap text-[10px] font-semibold text-slate-600">
            <span className="text-[10.5px] font-bold text-slate-700 whitespace-nowrap">
              Top Source:
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500 inline-block shrink-0" />
              Solar
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600 inline-block shrink-0" />
              Wind
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-600 inline-block shrink-0" />
              Hydro
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-600 inline-block shrink-0" />
              Bio Energy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryMaharashtraMap;
