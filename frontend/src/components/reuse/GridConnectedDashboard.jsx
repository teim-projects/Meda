import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sun,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Zap,
  Building2,
  Cpu,
  Home,
  Layers
} from 'lucide-react';
import { energyApi } from '../../services/energyApi';
import OfficialPrintReport, {
  buildGridConnectedReportData,
  ReportExportMenu,
} from './OfficialPrintReport';
import {
  DEFAULT_PORTAL_CONFIG,
  PORTAL_CONFIG_UPDATED_EVENT,
  computeRooftopTotalMw,
  getPortalConfig,
} from '../../utils/portalConfig';

// Helper to format capacity removing trailing .00
const formatCapacityMw = (val) => {
  if (val === undefined || val === null || isNaN(val) || Number(val) === 0) return '0';
  const num = Number(val);
  return num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '');
};

export const GridConnectedDashboard = ({
  isEmbedded = false,
  onNavigateTab = null,
  onReportDataChange = null,
}) => {
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Dynamic state loaded from respective pages/APIs
  const [rePolicyMw, setRePolicyMw] = useState(6589.22);
  const [kusumMw, setKusumMw] = useState(114.00);
  const [mskvyMw, setMskvyMw] = useState(0);
  const [govtBuildingMw, setGovtBuildingMw] = useState(61.00);

  // Configurable values loaded from Settings -> Portal Values
  const [rooftopMw, setRooftopMw] = useState(computeRooftopTotalMw(DEFAULT_PORTAL_CONFIG));
  const [amrutMw, setAmrutMw] = useState(DEFAULT_PORTAL_CONFIG.summary_and_grid.amrut_mw);
  const [liftIrrigationMw, setLiftIrrigationMw] = useState(DEFAULT_PORTAL_CONFIG.summary_and_grid.lift_irrigation_mw);
  const [textileSchemeMw, setTextileSchemeMw] = useState(DEFAULT_PORTAL_CONFIG.summary_and_grid.textile_scheme_mw);

  const applyPortalConfig = (cfg) => {
    if (!cfg) return;
    setRooftopMw(computeRooftopTotalMw(cfg));
    if (cfg.summary_and_grid) {
      setAmrutMw(Number(cfg.summary_and_grid.amrut_mw) || 0);
      setLiftIrrigationMw(Number(cfg.summary_and_grid.lift_irrigation_mw) || 0);
      setTextileSchemeMw(Number(cfg.summary_and_grid.textile_scheme_mw) || 0);
    }
  };

  // Load live data from respective APIs + Portal Config
  const loadDynamicData = (force = false) => {
    setIsRefreshing(true);
    Promise.allSettled([
      energyApi.getAnalytics('solar-grid', { force }),
      energyApi.getAnalytics('solar-kusum', { force }),
      energyApi.getAnalytics('govt-solarization', { force }),
      energyApi.getAnalytics('mskvy', { force }),
      getPortalConfig({ force }),
    ]).then(([solarRes, kusumRes, govtRes, mskvyRes, cfgRes]) => {
      if (solarRes.status === 'fulfilled' && solarRes.value?.success && solarRes.value.total_capacity_mw) {
        setRePolicyMw(Number(solarRes.value.total_capacity_mw));
      }
      if (kusumRes.status === 'fulfilled' && kusumRes.value?.success && kusumRes.value.total_capacity_mw) {
        setKusumMw(Number(kusumRes.value.total_capacity_mw));
      }
      if (govtRes.status === 'fulfilled' && govtRes.value?.success && govtRes.value.total_capacity_mw) {
        setGovtBuildingMw(Number(govtRes.value.total_capacity_mw));
      }
      if (mskvyRes.status === 'fulfilled' && mskvyRes.value?.success) {
        setMskvyMw(Number(mskvyRes.value.total_capacity_mw || 0));
      }
      if (cfgRes.status === 'fulfilled' && cfgRes.value) {
        applyPortalConfig(cfgRes.value);
      }
    }).finally(() => {
      setIsRefreshing(false);
    });
  };

  useEffect(() => {
    loadDynamicData(false);
    const handleUpdate = (e) => applyPortalConfig(e.detail);
    window.addEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
  }, []);

  // Total Grid Connected Solar Projects sum (exact sum of all 8 schemes)
  const totalGridCapacityMw =
    rePolicyMw +
    kusumMw +
    mskvyMw +
    rooftopMw +
    govtBuildingMw +
    amrutMw +
    liftIrrigationMw +
    textileSchemeMw;

  // Navigation handler to redirect to respective page/tab
  const handleRedirect = (scheme) => {
    if (scheme.directUrl) {
      navigate(scheme.directUrl);
      return;
    }
    if (scheme.tabId) {
      if (onNavigateTab) {
        onNavigateTab(scheme.tabId);
      } else {
        navigate(`/dashboard?tab=${scheme.tabId}`);
      }
    }
  };

  const ACTIVE_NAVY_THEME = {
    bg: 'linear-gradient(145deg, #dce5f7 0%, #c7d3ef 100%)',
    borderColor: '#8aa0d8',
    valueColor: 'text-slate-900',
    unitColor: 'text-slate-800',
    titleColor: 'text-slate-900',
    badgeBg: 'bg-[#1e2e66] text-white border-[#16224d]',
    shadow: '0 4px 12px -3px rgba(30, 46, 102, 0.16)',
  };

  const INACTIVE_GREY_THEME = {
    bg: '#f4f6f8',
    borderColor: '#e2e8f0',
    valueColor: 'text-slate-400',
    unitColor: 'text-slate-400',
    titleColor: 'text-slate-400',
    badgeBg: 'bg-slate-200/75 text-slate-600 border-slate-300/70',
    shadow: 'none',
  };

  // 8 Schemes Config Using Uniform Solar Projects Under RE Policy Navy Shade for Active Cards
  const schemes = [
    {
      id: 'solar-grid',
      name: 'Solar Projects Under RE Policy',
      tag: 'Solar Grid',
      capacity: rePolicyMw,
      isHardcoded: false,
      tabId: 'solar-grid',
      directUrl: null,
      ...(Number(rePolicyMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'kusum',
      name: 'Solar Project Under KUSUM Scheme',
      tag: 'KUSUM',
      capacity: kusumMw,
      isHardcoded: false,
      tabId: 'kusum-ac',
      directUrl: null,
      ...(Number(kusumMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'mskvy',
      name: 'Solar Project Under MSKVY',
      tag: 'MSKVY',
      capacity: mskvyMw,
      isHardcoded: false,
      tabId: 'mskvy',
      directUrl: null,
      ...(Number(mskvyMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'rooftop',
      name: 'Solar Project under Rooftop Scheme',
      tag: 'Rooftop',
      capacity: rooftopMw,
      isHardcoded: false,
      tabId: 'solar-rooftop',
      directUrl: null,
      ...(Number(rooftopMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'govt-building',
      name: 'Solar Projects On Govt Building',
      tag: 'Govt. Building Solar',
      capacity: govtBuildingMw,
      isHardcoded: false,
      tabId: 'govt-building-solar',
      directUrl: null,
      ...(Number(govtBuildingMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'amrut',
      name: 'Solar Project Under AMRUT Scheme',
      tag: 'AMRUT Scheme',
      capacity: amrutMw,
      isHardcoded: true,
      tabId: null,
      directUrl: null,
      ...(Number(amrutMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'lift-irrigation',
      name: 'Solar Project - Lift Irrigation System',
      tag: 'Lift Irrigation',
      capacity: liftIrrigationMw,
      isHardcoded: true,
      tabId: null,
      directUrl: null,
      ...(Number(liftIrrigationMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    },
    {
      id: 'textile',
      name: 'Solar Project Under Textile Scheme',
      tag: 'Textile Scheme',
      capacity: textileSchemeMw,
      isHardcoded: true,
      tabId: null,
      directUrl: null,
      ...(Number(textileSchemeMw) > 0 ? ACTIVE_NAVY_THEME : INACTIVE_GREY_THEME),
    }
  ];

  const reportData = buildGridConnectedReportData(schemes, totalGridCapacityMw, formatCapacityMw);

  useEffect(() => {
    if (onReportDataChange) {
      onReportDataChange(reportData);
    }
  }, [rePolicyMw, kusumMw, mskvyMw, rooftopMw, govtBuildingMw, amrutMw, liftIrrigationMw, textileSchemeMw]);

  return (
    <div className="w-full font-sans antialiased text-slate-800 relative select-none">
      {!isEmbedded && <OfficialPrintReport {...reportData} />}
      <div className="no-print">
        {/* 1. STANDALONE DASHBOARD HEADER (Only displayed on standalone /grid-connected page) */}
        {!isEmbedded && (
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1e2e66] tracking-wider uppercase mb-1">
                <Sun size={13} className="text-[#1e2e66]" />
                <span>Renewable Energy • Grid Connected Commissioning</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                Commissioned Grid Connected Solar Projects
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#eef2fb] text-[#1e2e66] border border-[#c7d3ef] font-bold">
                  {formatCapacityMw(totalGridCapacityMw)} MW
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Comprehensive overview of all commissioned grid connected solar projects across Maharashtra.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <ReportExportMenu
                reportData={reportData}
                iconSize={12}
                buttonClassName="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 shadow-2xs transition-all active:scale-95 cursor-pointer"
              />
              <button
                onClick={() => loadDynamicData(true)}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 shadow-2xs transition-all active:scale-95 cursor-pointer"
              >
                <RefreshCw size={12} className={isRefreshing ? 'animate-spin text-[#1e2e66]' : ''} />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        )}

        {/* 2. MAIN MINIMAL CARDS CONTAINER */}
        <div
          className="relative bg-white rounded-2xl px-4 sm:px-5 pb-7 border border-slate-200/90 shadow-xs space-y-5"
          style={{ paddingTop: '78px' }}
        >

          {/* TOP HERO CARD (Total Grid Connected Solar Projects) - MNRE NAVY BLUE */}
          <div className="max-w-[330px] mx-auto">
            <div
              className="rounded-xl py-3 px-5 border border-[#16224d] text-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #1e2e66 0%, #16224d 100%)',
                boxShadow: '0 7px 18px -6px rgba(30, 46, 102, 0.34)'
              }}
            >
              <div className="text-[1.7rem] sm:text-[2rem] font-black text-white tracking-tight leading-none tabular-nums">
                {formatCapacityMw(totalGridCapacityMw)}{' '}
                <span className="text-sm sm:text-base font-extrabold text-blue-100/90">MW</span>
              </div>
              <div className="text-xs font-semibold text-blue-100/85 mt-1.5 tracking-tight">
                Total Grid Connected Solar Projects
              </div>
            </div>
          </div>

          {/* 8 SCHEME CARDS GRID (Row 1: 3, Row 2: 3, Row 3: 2) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 max-w-[1100px] mx-auto">
            {schemes.map((scheme) => {
              const hasLink = Boolean(scheme.tabId || scheme.directUrl);
              return (
                <div
                  key={scheme.id}
                  onClick={() => hasLink && handleRedirect(scheme)}
                  className={`rounded-xl p-3.5 sm:p-4 border relative transition-all duration-200 ${hasLink ? 'hover:shadow-md hover:-translate-y-0.5 cursor-pointer group' : ''
                    }`}
                  style={{
                    background: scheme.bg,
                    borderColor: scheme.borderColor,
                    boxShadow: scheme.shadow
                  }}
                >
                  {/* Top Row: Bold Capacity + Teal/Grey Scheme Tag */}
                  <div className="flex items-start justify-between gap-2">
                    <div className={`text-xl sm:text-[1.35rem] font-black tracking-tight leading-none tabular-nums ${scheme.valueColor}`}>
                      {formatCapacityMw(scheme.capacity)}{' '}
                      {Number(scheme.capacity) > 0 && (
                        <span className={`text-xs sm:text-[13px] font-extrabold ${scheme.unitColor}`}>MW</span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <span
                        className={`font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md border shrink-0 transition-all ${scheme.badgeBg
                          } ${hasLink ? 'group-hover:shadow-2xs' : ''}`}
                      >
                        {scheme.tag}
                      </span>
                      {hasLink && (
                        <ChevronRight size={13} className="text-[#1e2e66]/70 group-hover:text-[#1e2e66] group-hover:translate-x-0.5 transition-all" />
                      )}
                    </div>
                  </div>

                  {/* Bottom Row: Scheme Name */}
                  <div className={`text-xs sm:text-[12.5px] font-bold mt-2.5 tracking-tight ${scheme.titleColor}`}>
                    {scheme.name}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};

export default GridConnectedDashboard;
