import React, { useState, useEffect } from 'react';
import {
  Sun,
  RefreshCw,
} from 'lucide-react';
import OfficialPrintReport, {
  buildOffGridReportData,
  ReportExportMenu,
} from './OfficialPrintReport';
import {
  DEFAULT_PORTAL_CONFIG,
  PORTAL_CONFIG_UPDATED_EVENT,
  computeOffGridTotals,
  getPortalConfig,
} from '../../utils/portalConfig';

export const OffGridDashboard = ({ isEmbedded = false, onReportDataChange = null }) => {
  const [numberFormat, setNumberFormat] = useState('indian'); // 'indian' (10,03,077) or 'standard' (1003077)
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [portalConfig, setPortalConfig] = useState(DEFAULT_PORTAL_CONFIG);

  const loadConfig = (force = false) => {
    setIsRefreshing(true);
    return getPortalConfig({ force })
      .then((cfg) => {
        if (cfg) setPortalConfig(cfg);
      })
      .finally(() => setIsRefreshing(false));
  };

  useEffect(() => {
    loadConfig(false);
    const handleUpdate = (e) => {
      if (e.detail) setPortalConfig(e.detail);
    };
    window.addEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
  }, []);

  const OFFGRID_NAVY_THEME = {
    bg: 'linear-gradient(145deg, #dce5f7 0%, #c7d3ef 100%)',
    borderColor: '#8aa0d8',
    badgeBg: 'bg-[#1e2e66] text-white border-[#16224d]',
    textColor: 'text-slate-900',
    subcardBg: 'linear-gradient(180deg, #f4f7fc 0%, #e4ecfa 100%)',
    subcardBorder: '#b0c2ea',
    subcardShadow: '0 2px 6px rgba(30, 46, 102, 0.1)',
    cardShadow: '0 4px 12px -3px rgba(30, 46, 102, 0.16)',
  };

  const offGridTotals = computeOffGridTotals(portalConfig);

  const rawData = {
    totalPumps: offGridTotals.totalPumps,
    schemes: [
      {
        id: 'meda-kusum-b',
        name: 'PM KUSUM Component - B',
        agency: 'MEDA',
        total: offGridTotals.medaTotal,
        ...OFFGRID_NAVY_THEME,
        ratings: offGridTotals.ratings.meda,
      },
      {
        id: 'msedcl-kusum-b',
        name: 'PM KUSUM Component - B',
        agency: 'MSEDCL',
        total: offGridTotals.msedclBTotal,
        ...OFFGRID_NAVY_THEME,
        ratings: offGridTotals.ratings.msedclB,
      },
      {
        id: 'msedcl-mtskpy',
        name: 'Magel Tyala Saur Krushi Pump Yojana',
        agency: 'MSEDCL',
        total: offGridTotals.mtskpyTotal,
        ...OFFGRID_NAVY_THEME,
        ratings: offGridTotals.ratings.mtskpy,
      }
    ]
  };

  const handleRefresh = () => {
    loadConfig(true);
  };

  const formatNum = (num) => {
    if (numberFormat === 'indian') {
      return Number(num).toLocaleString('en-IN');
    }
    return String(num);
  };

  const currentDisplayTotal = rawData.totalPumps;

  const reportData = buildOffGridReportData({
    schemes: rawData.schemes,
    selectedAgency: 'All',
    selectedHp: 'All',
    currentDisplayTotal,
    formatNum,
  });

  useEffect(() => {
    if (onReportDataChange) {
      onReportDataChange(reportData);
    }
  }, [numberFormat, portalConfig]);

  return (
    <div className="w-full font-sans antialiased text-slate-800 relative select-none">
      {!isEmbedded && <OfficialPrintReport {...reportData} />}
      <div className="no-print">
        {/* 1. STANDALONE DASHBOARD HEADER (Only shown on standalone /off-grid page) */}
        {!isEmbedded && (
          <div className="bg-white border border-slate-200/80 rounded-xl p-3 sm:p-4 mb-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1e2e66] tracking-wider uppercase mb-0.5">
                <Sun size={13} className="text-[#1e2e66]" />
                <span>Renewable Energy • Agricultural Solarization</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                Off Grid Solar Projects
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#eef2fb] text-[#1e2e66] border border-[#c7d3ef] font-bold">
                  10.03 Lakh Pumps
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Number format toggle */}
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-semibold text-slate-600">
                <button
                  type="button"
                  onClick={() => setNumberFormat('indian')}
                  className={`px-2 py-0.5 rounded-md transition-all ${numberFormat === 'indian' ? 'bg-white shadow-2xs text-slate-900 font-bold' : 'hover:text-slate-900'}`}
                  title="Formatted with commas"
                >
                  10,03,077
                </button>
                <button
                  type="button"
                  onClick={() => setNumberFormat('standard')}
                  className={`px-2 py-0.5 rounded-md transition-all ${numberFormat === 'standard' ? 'bg-white shadow-2xs text-slate-900 font-bold' : 'hover:text-slate-900'}`}
                  title="Exact numbers without commas"
                >
                  1003077
                </button>
              </div>

              <ReportExportMenu
                reportData={reportData}
                iconSize={12}
                buttonClassName="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-2xs transition-all active:scale-95 cursor-pointer"
              />

              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-2xs transition-all active:scale-95 cursor-pointer"
              >
                <RefreshCw size={12} className={isRefreshing ? 'animate-spin text-[#1e2e66]' : ''} />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        )}

        {/* 2. MAIN COMPACT DASHBOARD CONTENT AREA */}
        <div
          className="relative bg-white rounded-2xl px-4 sm:px-5 pb-7 border border-slate-200/90 shadow-xs space-y-5"
          style={{ paddingTop: '60px' }}
        >

          {/* TOP HERO HIGHLIGHT CARD (Total No. Of Solar Pump Installed) - MNRE NAVY BLUE */}
          <div className="max-w-[330px] mx-auto">
            <div
              className="rounded-xl py-3 px-5 border border-[#16224d] text-center transition-all duration-200 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #1e2e66 0%, #16224d 100%)',
                boxShadow: '0 7px 18px -6px rgba(30, 46, 102, 0.34)'
              }}
            >
              <div className="text-[1.7rem] sm:text-[2rem] font-black text-white tracking-tight leading-none tabular-nums">
                {formatNum(currentDisplayTotal)}
              </div>
              <div className="text-xs font-semibold text-blue-100/85 mt-1.5 tracking-tight">
                Total No. Of Solar Pump Installed
              </div>
            </div>
          </div>

          {/* TWO COLUMNS: MEDA (LEFT) & MSEDCL PM KUSUM B (RIGHT) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5 max-w-[1100px] mx-auto">

            {/* ================= LEFT SECTION: MEDA PM KUSUM COMPONENT - B ================= */}
            <div className="flex flex-col gap-2.5">
              {/* Main Scheme Card */}
              <div
                className="rounded-xl p-3.5 sm:p-4 border relative transition-all duration-200"
                style={{
                  background: rawData.schemes[0].bg,
                  borderColor: rawData.schemes[0].borderColor,
                  boxShadow: rawData.schemes[0].cardShadow
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="text-xl sm:text-[1.35rem] font-black text-slate-900 tracking-tight leading-none tabular-nums">
                    {formatNum(rawData.schemes[0].total)}
                  </div>
                  <span className={`font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md border ${rawData.schemes[0].badgeBg}`}>
                    MEDA
                  </span>
                </div>
                <div className={`text-xs sm:text-[12.5px] font-bold mt-2.5 tracking-tight ${rawData.schemes[0].textColor}`}>
                  PM KUSUM Component - B
                </div>
              </div>

              {/* 3 Subcards (3 HP, 5 HP, 7.5 HP) */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {rawData.schemes[0].ratings.map((r, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg p-2 sm:p-2.5 text-center border transition-all duration-150"
                    style={{
                      background: rawData.schemes[0].subcardBg,
                      borderColor: rawData.schemes[0].subcardBorder,
                      boxShadow: rawData.schemes[0].subcardShadow
                    }}
                  >
                    <div className="text-sm sm:text-base font-black text-slate-900 leading-tight tabular-nums">
                      {formatNum(r.count)}
                    </div>
                    <div className="text-[11px] font-bold text-[#1e2e66] mt-0.5 tracking-tight">
                      {r.hp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= RIGHT SECTION: MSEDCL PM KUSUM COMPONENT B ================= */}
            <div className="flex flex-col gap-2.5">
              {/* Main Scheme Card */}
              <div
                className="rounded-xl p-3.5 sm:p-4 border relative transition-all duration-200"
                style={{
                  background: rawData.schemes[1].bg,
                  borderColor: rawData.schemes[1].borderColor,
                  boxShadow: rawData.schemes[1].cardShadow
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="text-xl sm:text-[1.35rem] font-black text-slate-900 tracking-tight leading-none tabular-nums">
                    {formatNum(rawData.schemes[1].total)}
                  </div>
                  <span className={`font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md border ${rawData.schemes[1].badgeBg}`}>
                    MSEDCL
                  </span>
                </div>
                <div className={`text-xs sm:text-[12.5px] font-bold mt-2.5 tracking-tight ${rawData.schemes[1].textColor}`}>
                  PM KUSUM Component - B
                </div>
              </div>

              {/* 3 Subcards (3 HP, 5 HP, 7.5 HP) */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {rawData.schemes[1].ratings.map((r, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg p-2 sm:p-2.5 text-center border transition-all duration-150"
                    style={{
                      background: rawData.schemes[1].subcardBg,
                      borderColor: rawData.schemes[1].subcardBorder,
                      boxShadow: rawData.schemes[1].subcardShadow
                    }}
                  >
                    <div className="text-sm sm:text-base font-black text-slate-900 leading-tight tabular-nums">
                      {formatNum(r.count)}
                    </div>
                    <div className="text-[11px] font-bold text-[#1e2e66] mt-0.5 tracking-tight">
                      {r.hp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* BOTTOM CENTERED SECTION: MSEDCL MAGEL TYALA SAUR KRUSHI PUMP YOJANA */}
          <div className="max-w-[540px] mx-auto flex flex-col gap-2.5 pt-1">
            {/* Main Scheme Card */}
            <div
              className="rounded-xl p-3.5 sm:p-4 border relative transition-all duration-200"
              style={{
                background: rawData.schemes[2].bg,
                borderColor: rawData.schemes[2].borderColor,
                boxShadow: rawData.schemes[2].cardShadow
              }}
            >
              <div className="flex items-start justify-between">
                <div className="text-xl sm:text-[1.35rem] font-black text-slate-900 tracking-tight leading-none tabular-nums">
                  {formatNum(rawData.schemes[2].total)}
                </div>
                <span className={`font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md border ${rawData.schemes[2].badgeBg}`}>
                  MSEDCL
                </span>
              </div>
              <div className={`text-xs sm:text-[12.5px] font-bold mt-2.5 tracking-tight ${rawData.schemes[2].textColor}`}>
                Magel Tyala Saur Krushi Pump Yojana
              </div>
            </div>

            {/* 3 Subcards (3 HP, 5 HP, 7.5 HP) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              {rawData.schemes[2].ratings.map((r, idx) => (
                <div
                  key={idx}
                  className="rounded-lg p-2 sm:p-2.5 text-center border transition-all duration-150"
                  style={{
                    background: rawData.schemes[2].subcardBg,
                    borderColor: rawData.schemes[2].subcardBorder,
                    boxShadow: rawData.schemes[2].subcardShadow
                  }}
                >
                  <div className="text-sm sm:text-base font-black text-slate-900 leading-tight tabular-nums">
                    {formatNum(r.count)}
                  </div>
                  <div className="text-[11px] font-bold text-[#1e2e66] mt-0.5 tracking-tight">
                    {r.hp}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OffGridDashboard;
