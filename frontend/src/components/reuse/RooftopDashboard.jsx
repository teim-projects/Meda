import React, { useEffect, useState } from 'react';
import {
  Home,
  Zap,
  Download,
  RefreshCw,
  Building2,
  Layers,
  Sun
} from 'lucide-react';
import { formatDecimal } from '../../utils/numberFormat';
import {
  DEFAULT_PORTAL_CONFIG,
  PORTAL_CONFIG_UPDATED_EVENT,
  getPortalConfig,
} from '../../utils/portalConfig';

export const RooftopDashboard = ({ isEmbedded = false }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rooftopConfig, setRooftopConfig] = useState(DEFAULT_PORTAL_CONFIG.rooftop);

  const loadConfig = (force = false) => {
    setIsRefreshing(true);
    return getPortalConfig({ force })
      .then((cfg) => {
        if (cfg?.rooftop) setRooftopConfig(cfg.rooftop);
      })
      .finally(() => setIsRefreshing(false));
  };

  useEffect(() => {
    loadConfig(false);
    const handleUpdate = (e) => {
      if (e.detail?.rooftop) setRooftopConfig(e.detail.rooftop);
    };
    window.addEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
  }, []);

  const UNIFORM_NAVY_CARD_THEME = {
    bg: 'linear-gradient(145deg, #dce5f7 0%, #c7d3ef 100%)',
    borderColor: '#8aa0d8',
    textColor: 'text-slate-900',
    badgeBg: 'bg-[#1e2e66] text-white border-[#16224d]',
    shadow: '0 4px 12px -3px rgba(30, 46, 102, 0.16)',
  };

  const networks = [
    {
      id: 'msedcl',
      name: 'MSEDCL Network',
      badge: 'MSEDCL',
      capacityMw: Number(rooftopConfig.msedcl_mw) || 0,
      ...UNIFORM_NAVY_CARD_THEME,
    },
    {
      id: 'adani',
      name: 'ADANI - DISCOM Network',
      badge: 'ADANI',
      capacityMw: Number(rooftopConfig.adani_mw) || 0,
      ...UNIFORM_NAVY_CARD_THEME,
    },
    {
      id: 'tata',
      name: 'TATA - DISCOM Network',
      badge: 'TATA',
      capacityMw: Number(rooftopConfig.tata_mw) || 0,
      ...UNIFORM_NAVY_CARD_THEME,
    },
    {
      id: 'best',
      name: 'BEST - DISCOM Network',
      badge: 'BEST',
      capacityMw: Number(rooftopConfig.best_mw) || 0,
      ...UNIFORM_NAVY_CARD_THEME,
    }
  ];

  const totalCapacityMw = networks.reduce((sum, net) => sum + Number(net.capacityMw || 0), 0);

  const handleRefresh = () => {
    loadConfig(true);
  };

  const handleExport = () => {
    window.print();
  };

  return (
    <div className="w-full font-sans antialiased text-slate-800 relative select-none">
      {/* 1. STANDALONE DASHBOARD HEADER (Only displayed on standalone /rooftop page) */}
      {!isEmbedded && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1e2e66] tracking-wider uppercase mb-1">
              <Sun size={13} className="text-[#1e2e66]" />
              <span>Renewable Energy • Rooftop Solar</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Rooftop Solar Projects
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#eef2fb] text-[#1e2e66] border border-[#c7d3ef] font-bold">
                {formatDecimal(totalCapacityMw, 2)} <strong>MW</strong> Total
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Comprehensive monitoring of grid connected rooftop solar projects across Maharashtra.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 shadow-2xs transition-all active:scale-95 cursor-pointer"
            >
              <RefreshCw size={12} className={isRefreshing ? 'animate-spin text-[#1e2e66]' : ''} />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. MAIN COMPACT DASHBOARD CONTENT AREA */}
      <div
        className="relative bg-white rounded-2xl px-4 sm:px-5 pb-8 border border-slate-200/90 shadow-xs space-y-5"
        style={{ paddingTop: '116px' }}
      >

        {/* TOP HERO CARD (Solar Projects Under Rooftop Scheme) - Matching Total Grid Connected Dark Navy */}
        <div className="max-w-[330px] mx-auto">
          <div
            className="rounded-xl py-3 px-5 border border-[#16224d] text-center transition-all duration-200 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1e2e66 0%, #16224d 100%)',
              boxShadow: '0 7px 18px -6px rgba(30, 46, 102, 0.34)'
            }}
          >
            <div className="text-[1.7rem] sm:text-[2rem] font-black text-white tracking-tight leading-none tabular-nums">
              {formatDecimal(totalCapacityMw, 2)}{' '}
              <strong className="text-sm sm:text-base font-extrabold text-blue-100/90">MW</strong>
            </div>
            <div className="text-xs font-semibold text-blue-100/85 mt-1.5 tracking-tight">
              Solar Projects Under Rooftop Scheme
            </div>
          </div>
        </div>

        {/* 4-COLUMN GRID: DISCOM NETWORKS MATCHING SOLAR PROJECTS UNDER RE POLICY SHADE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-[1140px] mx-auto">
          {networks.map((net) => (
            <div
              key={net.id}
              className="rounded-xl p-3.5 sm:p-4 border relative transition-all duration-200"
              style={{
                background: net.bg,
                borderColor: net.borderColor,
                boxShadow: net.shadow
              }}
            >
              {/* Top Row: Bold Capacity + MNRE Navy Badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="text-xl sm:text-[1.35rem] font-black text-slate-900 tracking-tight leading-none tabular-nums">
                  {formatDecimal(net.capacityMw, 2)}{' '}
                  <strong className="text-xs sm:text-[13px] font-extrabold text-slate-700">MW</strong>
                </div>
                <span className={`font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md border shrink-0 ${net.badgeBg}`}>
                  {net.badge}
                </span>
              </div>

              {/* Bottom Row: Full DISCOM Network Name */}
              <div className={`text-xs sm:text-[12.5px] font-bold mt-2.5 tracking-tight ${net.textColor}`}>
                {net.name}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default RooftopDashboard;
