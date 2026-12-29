import React, { useMemo, useState } from 'react';
import { MapPin, Layers, Search } from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  MAHARASHTRA_OUTER_BORDER,
  MAHARASHTRA_VIEWBOX,
} from '../../data/maharashtraDistricts';

const DISTRICT_ALIAS_MAP = {
  ahilyanagar: 'ahilyanagar',
  ahmednagar: 'ahilyanagar',
  ahemadnagar: 'ahilyanagar',
  ahmadnagar: 'ahilyanagar',
  ahilyadevinagar: 'ahilyanagar',
  akola: 'akola',
  amravati: 'amravati',
  amaravati: 'amravati',
  aurangabad: 'chhatrapati-sambhajinagar',
  sambhajinagar: 'chhatrapati-sambhajinagar',
  chhatrapatisambhajinagar: 'chhatrapati-sambhajinagar',
  beed: 'beed',
  bid: 'beed',
  bhandara: 'bhandara',
  buldana: 'buldana',
  buldhana: 'buldana',
  chandrapur: 'chandrapur',
  dharashiv: 'dharashiv',
  osmanabad: 'dharashiv',
  usmanabad: 'dharashiv',
  dhule: 'dhule',
  gadchiroli: 'garhchiroli',
  garhchiroli: 'garhchiroli',
  gondia: 'gondiya',
  gondiya: 'gondiya',
  hingoli: 'hingoli',
  jalgaon: 'jalgaon',
  jalna: 'jalna',
  kolhapur: 'kolhapur',
  latur: 'latur',
  mumbai: 'mumbai',
  mumbaicity: 'mumbai',
  mumbaisuburban: 'mumbai_suburban',
  mumbaisub: 'mumbai_suburban',
  nagpur: 'nagpur',
  nanded: 'nanded',
  nandurbar: 'nandurbar',
  nadurbar: 'nandurbar',
  nashik: 'nashik',
  nasik: 'nashik',
  palghar: 'palghar',
  parbhani: 'parbhani',
  pune: 'pune',
  poona: 'pune',
  raigad: 'raigarh',
  raigarh: 'raigarh',
  ratnagiri: 'ratnagiri',
  ratanagiri: 'ratnagiri',
  sangli: 'sangli',
  sangali: 'sangli',
  satara: 'satara',
  sindhudurg: 'sindhudurg',
  sindhudurga: 'sindhudurg',
  solapur: 'solapur',
  sholapur: 'solapur',
  thane: 'thane',
  wardha: 'wardha',
  washim: 'washim',
  wasim: 'washim',
  yavatmal: 'yavatmal',
  yeotmal: 'yavatmal',
};

const SHORT_MAP_LABELS = {
  'chhatrapati-sambhajinagar': 'Sambhajinagar',
  mumbai_suburban: 'Mum. Sub.',
  mumbai: 'Mumbai',
  sindhudurg: 'Sindhudurg',
};

const LABEL_OFFSETS = {
  mumbai: { dx: -22, dy: 4, anchor: 'end' },
  mumbai_suburban: { dx: -20, dy: -6, anchor: 'end' },
  palghar: { dx: 0, dy: 2 },
  thane: { dx: 4, dy: 2 },
  raigarh: { dx: 2, dy: 2 },
  nandurbar: { dx: 2, dy: 4 },
};

const normalizeDistrictKey = (rawName) => {
  if (!rawName) return '';
  const cleaned = String(rawName)
    .toLowerCase()
    .replace(/\bdistrict\b|\bdist\.?\b/g, '')
    .replace(/[^a-z0-9]/g, '');
  if (DISTRICT_ALIAS_MAP[cleaned]) return DISTRICT_ALIAS_MAP[cleaned];
  for (const [alias, id] of Object.entries(DISTRICT_ALIAS_MAP)) {
    if (cleaned.includes(alias)) return id;
  }
  return cleaned;
};

export const MaharashtraGisMap = ({
  districts = [],
  totalProjects = 0,
  totalCapacityMw = 0,
  selectedDistrictName = null,
  onSelectDistrict = null,
  title = 'Maharashtra GIS Map — District-wise Solar Grid Distribution',
  subtitlePrefix = 'Exact Maharashtra district boundaries dynamically populated from database',
  countLabel = 'projects',
  mwDecimals = 1,
  primaryMetric = 'mw', // 'mw' | 'count'
  colorScheme = 'default', // 'default' | 'subtle' | 'bagasse' | 'biomass' | 'smallHydro'
}) => {
  const [hoveredId, setHoveredId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showZeroDistricts, setShowZeroDistricts] = useState(false);

  // Map dynamic API districts onto the 36 Maharashtra SVG polygons
  const { mapDistricts, matchedApiRows, maxMetric } = useMemo(() => {
    const byMapId = new Map();
    const unmatched = [];

    districts.forEach((d, idx) => {
      const mapId = normalizeDistrictKey(d.district);
      const entry = {
        ...d,
        rank: d.rank || idx + 1,
        capacity_mw: Number(d.capacity_mw) || 0,
        count: Number(d.count) || 0,
        percentage: Number(d.percentage) || 0,
      };
      if (byMapId.has(mapId)) {
        const existing = byMapId.get(mapId);
        existing.count += entry.count;
        existing.capacity_mw = Number((existing.capacity_mw + entry.capacity_mw).toFixed(3));
        existing.percentage = Number((existing.percentage + entry.percentage).toFixed(2));
      } else {
        byMapId.set(mapId, { ...entry });
      }
    });

    const combined = MAHARASHTRA_DISTRICTS.map((shape) => {
      const stats = byMapId.get(shape.id);
      return {
        ...shape,
        displayName: stats?.district || shape.name,
        count: stats ? stats.count : 0,
        capacity_mw: stats ? stats.capacity_mw : 0,
        percentage: stats ? stats.percentage : 0,
        rank: stats ? stats.rank : null,
        color: stats?.color || '#64748b',
        hasData: Boolean(stats && (stats.count > 0 || stats.capacity_mw > 0)),
      };
    });

    const knownIds = new Set(MAHARASHTRA_DISTRICTS.map((s) => s.id));
    districts.forEach((d, idx) => {
      const mapId = normalizeDistrictKey(d.district);
      if (!knownIds.has(mapId)) {
        unmatched.push({
          id: `extra-${idx}`,
          name: d.district,
          displayName: d.district,
          count: Number(d.count) || 0,
          capacity_mw: Number(d.capacity_mw) || 0,
          percentage: Number(d.percentage) || 0,
          rank: d.rank || idx + 1,
          color: d.color || '#2563eb',
          hasData: true,
        });
      }
    });

    const highestMetric = Math.max(
      ...combined.map((d) => (primaryMetric === 'count' ? d.count : d.capacity_mw)),
      1
    );

    const apiRows = combined
      .filter((d) => d.hasData)
      .sort((a, b) => (a.rank || 999) - (b.rank || 999))
      .concat(unmatched);

    return { mapDistricts: combined, matchedApiRows: apiRows, maxMetric: highestMetric };
  }, [districts, primaryMetric]);

  const selectedMapId = useMemo(
    () => (selectedDistrictName ? normalizeDistrictKey(selectedDistrictName) : null),
    [selectedDistrictName]
  );

  const activeDistrict = useMemo(() => {
    if (hoveredId) {
      return mapDistricts.find((d) => d.id === hoveredId) || null;
    }
    if (selectedMapId) {
      const found = mapDistricts.find((d) => d.id === selectedMapId);
      if (found) return found;
    }
    return matchedApiRows[0] || mapDistricts[0];
  }, [hoveredId, selectedMapId, mapDistricts, matchedApiRows]);

  const hoveredShape = useMemo(
    () => (hoveredId ? mapDistricts.find((d) => d.id === hoveredId) || null : null),
    [hoveredId, mapDistricts]
  );

  // Logarithmic choropleth color schemes mapped uniformly by scheme key
  const MULTI_COLOR_SCHEME = {
    badgeClass: 'text-indigo-900 bg-indigo-50 border-indigo-200',
    accentClass: 'text-indigo-700',
    activeDotColor: '#3730a3',
    empty: { fill: '#f8fafc', hover: '#f1f5f9', text: '#94a3b8' },
    tiers: [
      { minRatio: 0, label: 'Low', fill: '#fef3c7', hover: '#fde68a', text: '#334155' },
      { minRatio: 0.38, label: 'Moderate', fill: '#a7f3d0', hover: '#6ee7b7', text: '#1e293b' },
      { minRatio: 0.56, label: 'High', fill: '#60a5fa', hover: '#3b82f6', text: '#0f172a' },
      { minRatio: 0.74, label: 'Major Cluster', fill: '#be185d', hover: '#9d174d', text: '#ffffff' },
      { minRatio: 0.88, label: 'Leading Hub', fill: '#1e1b4b', hover: '#312e81', text: '#ffffff' },
    ],
    innerStroke: '#cbd5e1',
    outerStroke: '#0f172a',
    highlightStroke: '#f59e0b',
    dotFill: '#fbbf24',
    dotActiveFill: '#f59e0b',
    dotStroke: '#0f172a',
    tooltipBg: '#1e1b4b',
    tooltipBorder: '#a5b4fc',
  };

  const COLOR_SCHEMES = {
    subtle: {
      badgeClass: 'text-emerald-800 bg-emerald-50 border-emerald-200',
      accentClass: 'text-emerald-700',
      activeDotColor: '#059669',
      empty: { fill: '#f8fafc', hover: '#f1f5f9', text: '#94a3b8' },
      tiers: [
        { minRatio: 0, label: 'Low', fill: '#e6f4ea', hover: '#cfead6', text: '#1e293b' },
        { minRatio: 0.34, label: 'Moderate', fill: '#a7dfc0', hover: '#8fd3ad', text: '#0f172a' },
        { minRatio: 0.58, label: 'High', fill: '#49a87d', hover: '#38946b', text: '#ffffff' },
        { minRatio: 0.82, label: 'Leading Hub', fill: '#1b6b4c', hover: '#14553c', text: '#ffffff' },
      ],
      innerStroke: '#dce5df',
      outerStroke: '#0f2e22',
      highlightStroke: '#d97706',
      dotFill: '#ffffff',
      dotActiveFill: '#fef3c7',
      dotStroke: '#0f2e22',
      tooltipBg: '#064e3b',
      tooltipBorder: '#6ee7b7',
    },
    bagasse: {
      badgeClass: 'text-stone-800 bg-stone-100 border-stone-300',
      accentClass: 'text-amber-800',
      activeDotColor: '#a67546',
      empty: { fill: '#f8fafc', hover: '#f1f5f9', text: '#94a3b8' },
      tiers: [
        { minRatio: 0, label: 'Low', fill: '#f6efe5', hover: '#ede2d2', text: '#334155' },
        { minRatio: 0.45, label: 'Moderate', fill: '#e8d5b9', hover: '#dec5a1', text: '#1e293b' },
        { minRatio: 0.62, label: 'High', fill: '#cfa978', hover: '#c29861', text: '#0f172a' },
        { minRatio: 0.78, label: 'Major Cluster', fill: '#a67546', hover: '#926336', text: '#ffffff' },
        { minRatio: 0.91, label: 'Leading Hub', fill: '#6b4526', hover: '#56361c', text: '#ffffff' },
      ],
      innerStroke: '#e5ddd3',
      outerStroke: '#3f2a1d',
      highlightStroke: '#0369a1',
      dotFill: '#ffffff',
      dotActiveFill: '#f6efe5',
      dotStroke: '#3f2a1d',
      tooltipBg: '#3f2a1d',
      tooltipBorder: '#d6b88d',
    },
    biomass: {
      badgeClass: 'text-teal-900 bg-teal-50 border-teal-200',
      accentClass: 'text-teal-700',
      activeDotColor: '#5ea39b',
      empty: { fill: '#f8fafc', hover: '#f1f5f9', text: '#94a3b8' },
      tiers: [
        { minRatio: 0, label: 'Low', fill: '#edf7f6', hover: '#dff1ef', text: '#334155' },
        { minRatio: 0.42, label: 'Moderate', fill: '#cde8e4', hover: '#baded9', text: '#1e293b' },
        { minRatio: 0.60, label: 'High', fill: '#9ad0c9', hover: '#85c4bc', text: '#0f172a' },
        { minRatio: 0.77, label: 'Major Cluster', fill: '#5ea39b', hover: '#4d928a', text: '#ffffff' },
        { minRatio: 0.90, label: 'Leading Hub', fill: '#2e6b65', hover: '#245752', text: '#ffffff' },
      ],
      innerStroke: '#d9e7e5',
      outerStroke: '#143835',
      highlightStroke: '#d97706',
      dotFill: '#ffffff',
      dotActiveFill: '#edf7f6',
      dotStroke: '#143835',
      tooltipBg: '#143835',
      tooltipBorder: '#9ad0c9',
    },
    smallHydro: MULTI_COLOR_SCHEME,
    default: MULTI_COLOR_SCHEME,
  };

  const CHOROPLETH = COLOR_SCHEMES[colorScheme] || COLOR_SCHEMES.default;

  const getDistrictStyle = (d, isHovered, isSelected) => {
    const metricVal = primaryMetric === 'count' ? d.count : d.capacity_mw;
    if (!d.hasData || metricVal <= 0) {
      return {
        fill: isHovered ? CHOROPLETH.empty.hover : CHOROPLETH.empty.fill,
        textColor: CHOROPLETH.empty.text,
      };
    }
    const ratio = Math.log10(metricVal + 1) / Math.log10(maxMetric + 1);
    let tier = CHOROPLETH.tiers[0];
    for (let i = CHOROPLETH.tiers.length - 1; i >= 0; i -= 1) {
      if (ratio >= CHOROPLETH.tiers[i].minRatio) {
        tier = CHOROPLETH.tiers[i];
        break;
      }
    }
    return {
      fill: isHovered || isSelected ? tier.hover : tier.fill,
      textColor: tier.text,
    };
  };

  const listRows = useMemo(() => {
    const base = showZeroDistricts
      ? [...mapDistricts].sort((a, b) => {
          if (a.hasData && !b.hasData) return -1;
          if (!a.hasData && b.hasData) return 1;
          if (a.rank && b.rank) return a.rank - b.rank;
          return a.displayName.localeCompare(b.displayName);
        })
      : matchedApiRows;

    const q = searchTerm.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (r) =>
        r.displayName.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q)
    );
  }, [showZeroDistricts, mapDistricts, matchedApiRows, searchTerm]);

  const handleDistrictTrigger = (d) => {
    if (!onSelectDistrict) return;
    onSelectDistrict({
      district: d.displayName,
      count: d.count,
      capacity_mw: d.capacity_mw,
      percentage: d.percentage,
      rank: d.rank || '-',
      color: d.color || '#2563eb',
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-700/80 p-5 shadow-sm flex flex-col gap-4">
      {/* Header + Stationary In-Place Breakdown Inspection Box (matches bar chart screenshot) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              <MapPin size={15} className={CHOROPLETH.accentClass} />
              <span>{title}</span>
            </h2>
            <span
              className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full border ${CHOROPLETH.badgeClass}`}
            >
              {matchedApiRows.length} / 36 Districts Active
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {subtitlePrefix} • Total{' '}
            <strong className="text-slate-700">{Number(totalProjects).toLocaleString('en-IN')}</strong> {countLabel} (
            <strong className="text-slate-700">
              {Number(totalCapacityMw).toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              MW
            </strong>
            )
          </p>
        </div>

        {/* Stationary Inspection Box (identical format to screenshot) */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl px-3.5 py-2 min-w-[235px] shadow-sm flex items-center gap-3 self-start md:self-auto">
          <div
            className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
            style={{ backgroundColor: activeDistrict?.color || '#2563eb' }}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 text-xs truncate max-w-[130px]">
                {activeDistrict?.displayName || 'No Data'}
              </span>
              <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                {activeDistrict?.rank ? `#${activeDistrict.rank}` : '0 MW'}
              </span>
            </div>
            <div className="text-[11px] text-slate-600 flex items-center justify-between gap-3 mt-0.5">
              <span>
                <strong>{Number(activeDistrict?.count || 0).toLocaleString('en-IN')}</strong> {countLabel}
              </span>
              <span>
                <strong>{Number(activeDistrict?.capacity_mw || 0).toFixed(mwDecimals)}</strong> MW
              </span>
              <span className="text-emerald-700 font-semibold">
                {activeDistrict?.percentage || 0}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Exact Maharashtra Map (8 cols) + All Districts Table/List (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: SVG Maharashtra GIS Map */}
        <div className="lg:col-span-8 bg-slate-50/70 rounded-xl border border-slate-200/90 p-3 sm:p-4 flex flex-col justify-between relative">
          <div className="relative w-full">
            <svg
              viewBox={MAHARASHTRA_VIEWBOX}
              className="w-full h-auto max-h-[450px] select-none overflow-visible"
              role="img"
              aria-label="Maharashtra Solar Grid GIS District Map"
            >
              {/* District Polygons (subtle internal borders) */}
              {mapDistricts.map((d) => {
                const isHovered = hoveredId === d.id;
                const isSelected = selectedMapId === d.id;
                const { fill } = getDistrictStyle(d, isHovered, isSelected);

                return (
                  <path
                    key={d.id}
                    d={d.path}
                    fill={fill}
                    stroke={CHOROPLETH.innerStroke}
                    strokeWidth={0.85}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-all duration-150"
                    onMouseEnter={() => {
                      setHoveredId(d.id);
                      if (d.hasData) handleDistrictTrigger(d);
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleDistrictTrigger(d)}
                  />
                );
              })}

              {/* Exact Dark Outer Border of Maharashtra State Only */}
              <path
                d={MAHARASHTRA_OUTER_BORDER}
                fill="none"
                stroke={CHOROPLETH.outerStroke}
                strokeWidth={2.2}
                strokeLinejoin="round"
                strokeLinecap="round"
                className="pointer-events-none"
              />

              {/* Highlighted / Selected District Border */}
              {mapDistricts
                .filter((d) => hoveredId === d.id || selectedMapId === d.id)
                .map((d) => (
                  <path
                    key={`hl-${d.id}`}
                    d={d.path}
                    fill="none"
                    stroke={CHOROPLETH.highlightStroke}
                    strokeWidth={2.2}
                    strokeLinejoin="round"
                    className="pointer-events-none"
                    style={{
                      filter: 'drop-shadow(0 2px 5px rgba(15, 23, 42, 0.25))',
                    }}
                  />
                ))}

              {/* District Labels & Active Data Dots */}
              {mapDistricts.map((d) => {
                const isHovered = hoveredId === d.id;
                const isSelected = selectedMapId === d.id;
                const { textColor } = getDistrictStyle(d, isHovered, isSelected);
                const offset = LABEL_OFFSETS[d.id] || { dx: 0, dy: 0, anchor: 'middle' };
                const labelText = SHORT_MAP_LABELS[d.id] || d.displayName;
                const lx = d.cx + (offset.dx || 0);
                const ly = d.cy + (offset.dy || 0);

                return (
                  <g
                    key={`lbl-${d.id}`}
                    className="pointer-events-none select-none"
                  >
                    {d.hasData && (
                      <circle
                        cx={d.cx}
                        cy={d.cy - 5}
                        r={isHovered || isSelected ? 3.4 : 2.3}
                        fill={isHovered || isSelected ? CHOROPLETH.dotActiveFill : CHOROPLETH.dotFill}
                        stroke={CHOROPLETH.dotStroke}
                        strokeWidth="0.6"
                      />
                    )}
                    <text
                      x={lx}
                      y={ly + (d.hasData ? 4 : 1)}
                      textAnchor={offset.anchor || 'middle'}
                      fontSize={d.id === 'mumbai' || d.id === 'mumbai_suburban' ? '6.2' : '7.2'}
                      fontWeight={d.hasData || isHovered || isSelected ? '700' : '500'}
                      fill={
                        offset.anchor === 'end'
                          ? '#0f172a'
                          : textColor
                      }
                      style={{
                        paintOrder: 'stroke',
                        stroke:
                          textColor === '#ffffff' && offset.anchor !== 'end'
                            ? 'rgba(15,23,42,0.45)'
                            : 'rgba(255,255,255,0.75)',
                        strokeWidth: '1.6px',
                      }}
                    >
                      {labelText}
                    </text>
                  </g>
                );
              })}

              {/* Interactive Floating Map Tooltip on Hover */}
              {hoveredShape && (() => {
                const tipW = 165;
                const tipH = 56;
                const flipLeft = hoveredShape.cx > 610;
                const flipDown = hoveredShape.cy < 85;
                const tx = flipLeft ? hoveredShape.cx - tipW - 10 : hoveredShape.cx + 10;
                const ty = flipDown ? hoveredShape.cy + 10 : hoveredShape.cy - tipH - 8;

                return (
                  <g className="pointer-events-none">
                    <rect
                      x={tx}
                      y={ty}
                      width={tipW}
                      height={tipH}
                      rx="8"
                      fill={CHOROPLETH.tooltipBg}
                      stroke={CHOROPLETH.tooltipBorder}
                      strokeWidth="1"
                      opacity="0.96"
                    />
                    <text x={tx + 10} y={ty + 17} fontSize="9.5" fontWeight="800" fill="#ffffff">
                      {hoveredShape.displayName}{' '}
                      {hoveredShape.rank ? `(#${hoveredShape.rank})` : ''}
                    </text>
                    <text x={tx + 10} y={ty + 33} fontSize="8.5" fontWeight="600" fill="#93c5fd">
                      {Number(hoveredShape.count).toLocaleString('en-IN')} {countLabel} • {Number(hoveredShape.capacity_mw).toFixed(mwDecimals)} MW
                    </text>
                    <text x={tx + 10} y={ty + 47} fontSize="8" fontWeight="600" fill="#34d399">
                      Share: {hoveredShape.percentage}%
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Map Legend Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-2 border-t border-slate-200/80 text-[11px] text-slate-600">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-semibold text-slate-700 flex items-center gap-1">
                <Layers size={12} className={CHOROPLETH.accentClass} />
                {primaryMetric === 'count' ? 'Project Scale:' : 'Capacity Scale:'}
              </span>
              {[...CHOROPLETH.tiers].reverse().map((t) => (
                <span key={t.label} className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded-xs border border-slate-300/60" style={{ backgroundColor: t.fill }} />
                  {t.label}
                </span>
              ))}
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs border border-slate-300" style={{ backgroundColor: CHOROPLETH.empty.fill }} />
                {primaryMetric === 'count' ? '0' : '0 MW'}
              </span>
            </div>
            <span className="text-[10.5px] text-slate-500">
              Hover or click any district to inspect
            </span>
          </div>
        </div>

        {/* RIGHT: All Districts List (Projects & MW) */}
        <div className="lg:col-span-4 bg-slate-50/70 rounded-xl border border-slate-200/90 p-3 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-slate-800">
              All Districts ({listRows.length})
            </span>
            <button
              type="button"
              onClick={() => setShowZeroDistricts((v) => !v)}
              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border transition cursor-pointer ${
                showZeroDistricts
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {showZeroDistricts ? 'Showing All 36' : 'Show All 36'}
            </button>
          </div>

          {/* Search input */}
          <div className="relative mb-2">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search district..."
              className="w-full pl-7 pr-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex-1 overflow-y-auto max-h-[380px] space-y-1.5 pr-1">
            {listRows.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400 italic">
                No matching districts found.
              </div>
            ) : (
              listRows.map((d) => {
                const isSelected =
                  hoveredId === d.id || selectedMapId === d.id;
                return (
                  <div
                    key={d.id}
                    onMouseEnter={() => setHoveredId(d.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleDistrictTrigger(d)}
                    className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-blue-50 border-blue-400 shadow-xs'
                        : 'bg-white border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: d.hasData ? d.color : '#cbd5e1' }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {d.displayName}
                          </span>
                          {d.rank && (
                            <span className="text-[9.5px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded shrink-0">
                              #{d.rank}
                            </span>
                          )}
                        </div>
                        <div className="text-[10.5px] text-slate-500">
                          <strong className="text-slate-700">{Number(d.count).toLocaleString('en-IN')}</strong> {countLabel} •{' '}
                          <span className="text-emerald-700 font-semibold">{d.percentage}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-extrabold text-slate-900 font-mono">
                        {Number(d.capacity_mw).toFixed(mwDecimals)} MW
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaharashtraGisMap;
