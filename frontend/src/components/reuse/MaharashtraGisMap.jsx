import React, { useMemo, useState } from 'react';
import { MapPin, Layers, Search, ArrowUp, ArrowDown } from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  MAHARASHTRA_OUTER_BORDER,
  MAHARASHTRA_VIEWBOX,
} from '../../data/maharashtraDistricts';
import { formatCount, formatDecimal } from '../../utils/numberFormat';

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

export const normalizeDistrictKey = (rawName) => {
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
  const [sortBy, setSortBy] = useState(primaryMetric === 'count' ? 'count' : 'capacity');
  const [sortOrder, setSortOrder] = useState('desc');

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

  // Unified MNRE Navy Blue shade scale (#1e2e66) applied consistently across all GIS maps
  const NAVY_SHADES_SCHEME = {
    badgeClass: 'text-[#1e2e66] bg-[#eef2fb] border-[#c7d3ef]',
    accentClass: 'text-[#1e2e66]',
    activeDotColor: '#1e2e66',
    empty: { fill: '#f8fafc', hover: '#f1f5f9', text: '#94a3b8' },
    tiers: [
      { minRatio: 0, label: 'Low', fill: '#eef2fb', hover: '#e0e7f7', text: '#1e293b' },
      { minRatio: 0.38, label: 'Moderate', fill: '#c7d3ef', hover: '#aebfe8', text: '#0f172a' },
      { minRatio: 0.56, label: 'High', fill: '#8aa0d8', hover: '#718bce', text: '#0f172a' },
      { minRatio: 0.74, label: 'Major Cluster', fill: '#40569b', hover: '#304382', text: '#ffffff' },
      { minRatio: 0.88, label: 'Leading Hub', fill: '#1e2e66', hover: '#16224d', text: '#ffffff' },
    ],
    innerStroke: '#dbe3f4',
    outerStroke: '#111b3d',
    highlightStroke: '#d97706',
    dotFill: '#ffffff',
    dotActiveFill: '#fef3c7',
    dotStroke: '#111b3d',
    tooltipBg: '#1e2e66',
    tooltipBorder: '#93a8df',
  };

  const COLOR_SCHEMES = {
    subtle: NAVY_SHADES_SCHEME,
    bagasse: NAVY_SHADES_SCHEME,
    biomass: NAVY_SHADES_SCHEME,
    windPastel: NAVY_SHADES_SCHEME,
    smallHydro: NAVY_SHADES_SCHEME,
    default: NAVY_SHADES_SCHEME,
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
    const source = showZeroDistricts ? [...mapDistricts] : [...matchedApiRows];
    const dir = sortOrder === 'asc' ? 1 : -1;

    const sorted = source.sort((a, b) => {
      const primaryA = sortBy === 'count' ? Number(a.count) || 0 : Number(a.capacity_mw) || 0;
      const primaryB = sortBy === 'count' ? Number(b.count) || 0 : Number(b.capacity_mw) || 0;
      if (primaryA !== primaryB) return (primaryA - primaryB) * dir;

      const secondaryA = sortBy === 'count' ? Number(a.capacity_mw) || 0 : Number(a.count) || 0;
      const secondaryB = sortBy === 'count' ? Number(b.capacity_mw) || 0 : Number(b.count) || 0;
      if (secondaryA !== secondaryB) return (secondaryA - secondaryB) * dir;

      return a.displayName.localeCompare(b.displayName);
    });

    const q = searchTerm.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (r) =>
        r.displayName.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q)
    );
  }, [showZeroDistricts, mapDistricts, matchedApiRows, searchTerm, sortBy, sortOrder]);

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
                {activeDistrict?.rank ? `#${activeDistrict.rank}` : <>0 <strong>MW</strong></>}
              </span>
            </div>
            <div className="text-[11px] text-slate-600 flex items-center justify-between gap-3 mt-0.5">
              <span>
                <strong>{formatCount(activeDistrict?.count || 0)}</strong> {countLabel}
              </span>
              <span>
                <strong>{formatDecimal(activeDistrict?.capacity_mw || 0, mwDecimals)} MW</strong>
              </span>
              <span className="text-[#1e2e66] font-semibold">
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
                      {formatCount(hoveredShape.count)} {countLabel} • {formatDecimal(hoveredShape.capacity_mw, mwDecimals)} <tspan fontWeight="800">MW</tspan>
                    </text>
                    <text x={tx + 10} y={ty + 47} fontSize="8" fontWeight="600" fill="#cbd5e1">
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
                {primaryMetric === 'count' ? '0' : <>0 <strong>MW</strong></>}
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

          {/* Sort Controls: By Capacity / By Projects + Ascending/Descending Arrow */}
          <div className="flex items-center justify-between gap-1.5 mb-2">
            <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg p-0.5 flex-1">
              <button
                type="button"
                onClick={() => setSortBy('capacity')}
                className={`flex-1 text-[10.5px] font-bold py-1 px-2 rounded-md transition cursor-pointer ${
                  sortBy === 'capacity'
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Capacity (MW)
              </button>
              <button
                type="button"
                onClick={() => setSortBy('count')}
                className={`flex-1 text-[10.5px] font-bold py-1 px-2 rounded-md transition cursor-pointer ${
                  sortBy === 'count'
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Projects
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSortOrder((o) => (o === 'desc' ? 'asc' : 'desc'))}
              title={
                sortOrder === 'desc'
                  ? `Descending (${sortBy === 'count' ? 'Most Projects' : 'Highest MW'} first) — Click for Ascending`
                  : `Ascending (${sortBy === 'count' ? 'Fewest Projects' : 'Lowest MW'} first) — Click for Descending`
              }
              aria-label={`Sort ${sortOrder === 'desc' ? 'descending' : 'ascending'}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10.5px] font-bold bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-100 text-slate-700 rounded-lg transition cursor-pointer shrink-0"
            >
              {sortOrder === 'desc' ? <ArrowDown size={13} /> : <ArrowUp size={13} />}
              <span>{sortOrder === 'desc' ? 'Desc' : 'Asc'}</span>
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
              listRows.map((d, idx) => {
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
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="min-w-[22px] h-[22px] px-1 rounded-md bg-slate-100 border border-slate-200 text-[10.5px] font-extrabold text-slate-700 flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {d.displayName}
                        </div>
                        <div className="text-[10.5px] text-slate-500">
                          <strong className="text-slate-700">{Number(d.count).toLocaleString('en-IN')}</strong> {countLabel}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-extrabold text-slate-900 tabular-nums leading-tight">
                        {formatDecimal(d.capacity_mw, mwDecimals)} <strong className="font-extrabold">MW</strong>
                      </div>
                      <div className="text-[10.5px] font-semibold text-[#1e2e66] tabular-nums leading-tight mt-0.5">
                        {d.percentage}%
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
