import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../services/apiConfig";
import { formatCount, formatDecimal } from "../../utils/numberFormat";
import {
  DEFAULT_PORTAL_CONFIG,
  PORTAL_CONFIG_UPDATED_EVENT,
  computeLoginTotalCapacityMw,
  computeOffGridTotals,
  getPortalConfig,
} from "../../utils/portalConfig";

import heroLogo from "../../assets/logo.png";
import ashokaLogo from "../../assets/emb.png";
import bgImage from "../../assets/bg_meda3.png";
import {
  Sun,
  Wind,
  Sprout,
  Droplets,
  Waves,
  Flame,
  Recycle,
  Zap
} from "lucide-react";

/* =====================================================================
   meda · Superadmin Login
   LOGIC: Django auth code — unchanged.
   UI:    Video Background + 4-5s Delayed Data Population.
===================================================================== */

const LoginStyles = () => (
  <style>{`
    .nx-root {
      --accent:#1e2e66; --accent-2:#31478f; --accent-rgb:30,46,102;
      font-family:"Noto Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
    }
    .mono { font-family:"Noto Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif; font-variant-numeric:tabular-nums; }
    .preserve-3d { transform-style: preserve-3d; }
    .glass {
      background: linear-gradient(150deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65) 45%, rgba(255,255,255,0.80));
      backdrop-filter: blur(26px) saturate(180%);
      -webkit-backdrop-filter: blur(26px) saturate(180%);
      border: 1px solid rgba(255,255,255,0.9);
      box-shadow: 0 12px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,1);
    }
    @keyframes livePulse { 0%{box-shadow:0 0 0 0 rgba(30,46,102,.6)} 70%{box-shadow:0 0 0 9px rgba(30,46,102,0)} 100%{box-shadow:0 0 0 0 rgba(30,46,102,0)} }
    .live-dot { animation:livePulse 2s infinite; }
    @keyframes scanLine { 0%{transform:translateY(-100%);opacity:0} 15%{opacity:.9} 85%{opacity:.9} 100%{transform:translateY(1200%);opacity:0} }
    .scan-line { animation:scanLine 7s linear infinite; }
    @keyframes tickerScroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
    .ticker-track { display:inline-flex; animation:tickerScroll 40s linear infinite; }
    .ticker-track:hover { animation-play-state:paused; }
    @keyframes borderSweep { to{transform:rotate(360deg)} }
    .sweep-border {
      position:absolute; inset:-140%;
      background:conic-gradient(from 0deg, transparent 0deg, rgba(var(--accent-rgb),0.9) 40deg, transparent 110deg, transparent 250deg, rgba(59,130,246,0.7) 300deg, transparent 340deg);
      animation:borderSweep 7s linear infinite;
      pointer-events: none;
    }
    @keyframes chargeFill { from{width:0%} }
    .charge { animation:chargeFill 1.4s ease-out; }
    @keyframes popIn { from{opacity:0;transform:translateY(18px) scale(.96)} to{opacity:1;transform:translateY(0) scale(1)} }
    .pop-in { animation:popIn .8s cubic-bezier(.22,1,.36,1) both; }
    @keyframes spinFast { to{transform:rotate(360deg)} }
    .spin-fast { animation:spinFast .8s linear infinite; }

    /* Fast smooth entrance animation */
    .fade-delay-enter {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }

    /* Remove browser autofill blue/yellow tint inside login inputs */
    .nx-root input:-webkit-autofill,
    .nx-root input:-webkit-autofill:hover,
    .nx-root input:-webkit-autofill:focus,
    .nx-root input:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
      box-shadow: 0 0 0 1000px #ffffff inset !important;
      -webkit-text-fill-color: #0f172a !important;
      caret-color: #0f172a !important;
      background-color: #ffffff !important;
      transition: background-color 999999s ease-in-out 0s;
    }
    .nx-root input:autofill {
      box-shadow: 0 0 0 1000px #ffffff inset !important;
      background-color: #ffffff !important;
      color: #0f172a !important;
    }

    @media (prefers-reduced-motion: reduce) { .nx-root * { animation-duration:.001ms !important; animation-iteration-count:1 !important; } }
  `}</style>
);

/* ---------------------------------------------------------------
   DATA
----------------------------------------------------------------*/
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

const ENERGY_TYPES = [
  { key: "solar", label: "Solar Projects", hi: "सौर ऊर्जा", accent: "#f59e0b", accent2: "#ea580c", rgb: "245, 158, 11" },
  { key: "wind", label: "Wind Energy", hi: "पवन ऊर्जा", accent: "#0ea5e9", accent2: "#3b82f6", rgb: "14, 165, 233" },
  { key: "hybrid", label: "Hybrid Projects", hi: "हाइब्रिड ऊर्जा", accent: "#8b5cf6", accent2: "#6366f1", rgb: "139, 92, 246" },
  { key: "biomass", label: "Biomass/Biogas", hi: "जैव ऊर्जा", accent: "#1e2e66", accent2: "#3b82f6", rgb: "30, 46, 102" },
  { key: "waste", label: "Waste-to-Energy", hi: "अपशिष्ट ऊर्जा", accent: "#f43f5e", accent2: "#f97316", rgb: "244, 63, 94" },
  { key: "hydrogen", label: "Green Hydrogen", hi: "हरित हाइड्रोजन", accent: "#0284c7", accent2: "#38bdf8", rgb: "2, 132, 199" },
  { key: "bess", label: "BESS", hi: "बैटरी स्टोरेज", accent: "#6366f1", accent2: "#3b82f6", rgb: "99, 102, 241" },
  { key: "psp", label: "Pumped Storage", hi: "पंप भण्डारण", accent: "#0284c7", accent2: "#0369a1", rgb: "2, 132, 199" },
  { key: "ev", label: "EV Charging", hi: "ईवी चार्जिंग", accent: "#1e2e66", accent2: "#2563eb", rgb: "30, 46, 102" },
];

const TICKER_ITEMS = [
  "⚡ Thar Solar Park · 2,410 MW · nominal",
  "🌬 Jaisalmer Wind Cluster · 1,182 MW · gusting 38 km/h",
  "💧 Tehri Pumped Storage · 1,000 MW · reservoir 82%",
  "🌿 Punjab Biogas Line-7 · 96 MW · feedstock ok",
  "🏭 Pune Waste-to-Energy · 24 MW · incinerator 3 active",
  "🧪 Kandla H₂ Electrolyser · 88% efficiency",
  "🔋 Grid BESS reserve · 6.4 GWh · charging",
  "🚗 NH-48 EV corridor · 312 chargers online",
  "🛰 Satellite irradiance sync · complete",
];

/* ---------------------------------------------------------------
   HOOKS
----------------------------------------------------------------*/
function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/* ---------------------------------------------------------------
   BACKGROUND IMAGE
----------------------------------------------------------------*/
function BackgroundImage() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-slate-950 pointer-events-none">
      <img
        src={bgImage}
        alt="MEDA Background"
        className="h-full w-full object-cover object-center opacity-100 brightness-[1.02] contrast-[1.02] transition-all duration-700 pointer-events-none"
      />
      {/* Subtle light vignette to keep image crisp and content readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />
    </div>
  );
}

/* ---------------------------------------------------------------
   CHROME: Official Top Navbar Header
----------------------------------------------------------------*/
const fmt = (n, d = 0) => n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

function BrandBar() {
  return (
    <header className="relative z-30 w-full bg-white shadow-md">
      <div className="mx-auto flex w-full max-w-[1600px] flex-nowrap items-center justify-between gap-2 px-2.5 py-2 sm:gap-4 sm:px-6 md:px-8">

        {/* Left Section: Satyameva Jayate Emblem */}
        <div className="flex shrink-0 items-center">
          <img
            src={ashokaLogo}
            alt="National Emblem of India Satyameva Jayate"
            className="h-9 w-auto sm:h-12 md:h-14 object-contain"
          />
        </div>

        {/* Center Section: Official Marathi Title */}
        <div className="min-w-0 flex-1 flex flex-col items-center text-center px-1">
          <h1 className="text-[13px] font-bold tracking-tight text-[#1b2559] sm:text-[21px] md:text-[24px] leading-snug">
            महाराष्ट्र ऊर्जा विकास अभिकरण (महाऊर्जा)
          </h1>
          <p className="mt-0.5 text-[10.5px] font-semibold text-[#3b4874] sm:text-[14px] md:text-[15px] leading-tight">
            (महाराष्ट्र शासन संस्था)
          </p>
        </div>

        {/* Right Section: MEDA Emblem Logo */}
        <div className="flex shrink-0 items-center">
          <img
            src={heroLogo}
            alt="MEDA Mahaurja Logo"
            className="h-9 w-auto sm:h-12 md:h-14 object-contain"
          />
        </div>

      </div>
    </header>
  );
}

function Ticker({ active }) {
  const now = useClock();
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative z-30 flex w-full items-center justify-between border-t border-white/20 bg-slate-900/65 py-2.5 px-4 backdrop-blur-lg">
      <div className="ticker-track flex-1 overflow-hidden">
        {items.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-2 px-6 text-[11.5px] font-semibold whitespace-nowrap text-white/90">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: active.accent, boxShadow: `0 0 8px ${active.accent}90`, transition: "all .8s" }} />
            {t}
          </span>
        ))}
      </div>
      <span className="mono shrink-0 ml-4 rounded-lg border border-white/30 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-white tabular-nums shadow-lg backdrop-blur-md">
        {now.toLocaleTimeString("en-GB")} IST
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------
   LEFT HUD
----------------------------------------------------------------*/
const MINT_CARD_GRADIENT = "linear-gradient(135deg, #f4f7fc 0%, #e6edf9 50%, #d4e0f5 100%)";

const CATEGORY_CAPACITY_BLOCK = {
  id: "category-capacity",
  val: "33,292.29",
  unit: "MW",
  title: "Total Capacity",
  icon: Zap,
  iconColor: "#0284c7",
  iconBg: "rgba(2, 132, 199, 0.2)",
  iconBorder: "rgba(2, 132, 199, 0.4)",
  bgGradient: "linear-gradient(to right, #f0f9ff 0%, #e0f2fe 50%, #bae6fd 100%)"
};

const ENERGY_CAPACITY_BLOCKS = [
  {
    id: "solar",
    val: "20,477.42",
    unit: "MW",
    title: "Solar Power Projects",
    icon: Sun,
    iconColor: "#d97706",
    iconBg: "rgba(245, 158, 11, 0.18)",
    iconBorder: "rgba(245, 158, 11, 0.35)",
    colSpan: "sm:col-span-2",
    subItems: [
      {
        label: "GRID CONNECTED",
        value: "20,477.82 MW",
        icon: Zap,
        iconColor: "#e11d48",
        iconBg: "rgba(244, 63, 94, 0.12)",
      },
      {
        label: "OFF GRID SOLAR",
        value: "10,03,077 Pumps",
        icon: Sun,
        iconColor: "#d97706",
        iconBg: "rgba(245, 158, 11, 0.15)",
      },
    ],
  },
  {
    id: "wind",
    val: "6,371.81",
    unit: "MW",
    title: "Wind Power Projects",
    icon: Wind,
    iconColor: "#0284c7",
    iconBg: "rgba(2, 132, 199, 0.18)",
    iconBorder: "rgba(2, 132, 199, 0.35)"
  },
  {
    id: "large-hydro",
    val: "3,061",
    unit: "MW",
    title: "Large Hydro Power Projects",
    icon: Waves,
    iconColor: "#2563eb",
    iconBg: "rgba(37, 99, 235, 0.18)",
    iconBorder: "rgba(37, 99, 235, 0.35)"
  },
  {
    id: "bagasse",
    val: "2,732.80",
    unit: "MW",
    title: "Bagasse Based Co-gen Power",
    icon: Sprout,
    iconColor: "#1e2e66",
    iconBg: "rgba(30, 46, 102, 0.16)",
    iconBorder: "rgba(30, 46, 102, 0.32)"
  },
  {
    id: "small-hydro",
    val: "374.08",
    unit: "MW",
    title: "Small Hydro Power Projects",
    icon: Droplets,
    iconColor: "#0ea5e9",
    iconBg: "rgba(14, 165, 233, 0.18)",
    iconBorder: "rgba(14, 165, 233, 0.35)"
  },
  {
    id: "biomass",
    val: "215.00",
    unit: "MW",
    title: "Biomass Based Power Projects",
    icon: Flame,
    iconColor: "#ea580c",
    iconBg: "rgba(234, 88, 12, 0.18)",
    iconBorder: "rgba(234, 88, 12, 0.35)"
  },
  {
    id: "solid-waste",
    val: "59.79",
    unit: "MW",
    title: "Municipal Solid Waste Projects",
    icon: Recycle,
    iconColor: "#4f46e5",
    iconBg: "rgba(79, 70, 229, 0.16)",
    iconBorder: "rgba(79, 70, 229, 0.32)"
  },
];

function EnergyCard({ block, index }) {
  const Icon = block.icon;
  const hasSubItems = Array.isArray(block.subItems) && block.subItems.length > 0;
  return (
    <div
      className={`pop-in group relative flex min-h-[96px] h-full w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-white/90 bg-white p-0.5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${block.colSpan || ""}`}
      style={{ animationDelay: `${0.1 + index * 0.04}s` }}
    >
      <div
        className="flex h-full w-full flex-col justify-between rounded-lg p-3 transition-all duration-300 relative"
        style={{ background: block.bgGradient || MINT_CARD_GRADIENT }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="mono text-[19px] font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-[21px]">
              {block.val}
            </span>
            <span className="text-[13px] font-bold text-slate-900 sm:text-[14px]">
              {block.unit}
            </span>
            {hasSubItems && (
              <span className="ml-1 text-[12px] font-medium text-slate-700 sm:text-[12.5px]">
                · {block.title}
              </span>
            )}
          </div>
          {Icon && (
            <div
              className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg shadow-2xs border transition-transform duration-200 group-hover:scale-110 shrink-0"
              style={{
                background: block.iconBg || 'rgba(255, 255, 255, 0.75)',
                borderColor: block.iconBorder || 'rgba(255, 255, 255, 0.9)',
                color: block.iconColor || '#1e2e66'
              }}
            >
              <Icon size={14} className="sm:size-[15px]" strokeWidth={2.4} />
            </div>
          )}
        </div>

        {hasSubItems ? (
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {block.subItems.map((sub) => {
              const SubIcon = sub.icon;
              return (
                <div
                  key={sub.label}
                  className="flex items-center gap-2 rounded-lg border border-white/90 bg-white/80 px-2.5 py-1.5 shadow-2xs"
                >
                  {SubIcon && (
                    <div
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                      style={{ background: sub.iconBg, color: sub.iconColor }}
                    >
                      <SubIcon size={12} strokeWidth={2.4} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 leading-none">
                      {sub.label}
                    </div>
                    <div className="mono mt-0.5 truncate text-[11.5px] font-extrabold text-slate-900 leading-tight">
                      {sub.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <h3 className="text-[12px] font-normal leading-snug text-slate-800 line-clamp-2 sm:text-[12.5px]">
            {block.title}
          </h3>
        )}
      </div>
    </div>
  );
}

function LiveHud({ active, portalConfig }) {
  const cfg = portalConfig || DEFAULT_PORTAL_CONFIG;
  const loginVals = cfg.login || DEFAULT_PORTAL_CONFIG.login;
  const largeHydroMw = cfg.summary_and_grid?.large_hydro_mw ?? DEFAULT_PORTAL_CONFIG.summary_and_grid.large_hydro_mw;
  const offGridTotalPumps = computeOffGridTotals(cfg).totalPumps;
  const totalCapacityMw = computeLoginTotalCapacityMw(cfg);

  const totalCapacityBlock = {
    ...CATEGORY_CAPACITY_BLOCK,
    val: formatDecimal(totalCapacityMw, 2),
  };

  const energyBlocks = [
    {
      ...ENERGY_CAPACITY_BLOCKS[0],
      numericVal: Number(loginVals.solar_mw) || 0,
      val: formatDecimal(loginVals.solar_mw, 2),
      subItems: [
        {
          ...ENERGY_CAPACITY_BLOCKS[0].subItems[0],
          value: `${formatDecimal(loginVals.grid_connected_mw, 2)} MW`,
        },
        {
          ...ENERGY_CAPACITY_BLOCKS[0].subItems[1],
          value: `${formatCount(offGridTotalPumps)} Pumps`,
        },
      ],
    },
    {
      ...ENERGY_CAPACITY_BLOCKS[1],
      numericVal: Number(loginVals.wind_mw) || 0,
      val: formatDecimal(loginVals.wind_mw, 2),
    },
    {
      ...ENERGY_CAPACITY_BLOCKS[2],
      numericVal: Number(largeHydroMw) || 0,
      val: formatDecimal(largeHydroMw, 2, true),
    },
    {
      ...ENERGY_CAPACITY_BLOCKS[3],
      numericVal: Number(loginVals.bagasse_mw) || 0,
      val: formatDecimal(loginVals.bagasse_mw, 2),
    },
    {
      ...ENERGY_CAPACITY_BLOCKS[4],
      numericVal: Number(loginVals.small_hydro_mw) || 0,
      val: formatDecimal(loginVals.small_hydro_mw, 2),
    },
    {
      ...ENERGY_CAPACITY_BLOCKS[5],
      numericVal: Number(loginVals.biomass_mw) || 0,
      val: formatDecimal(loginVals.biomass_mw, 2),
    },
    {
      ...ENERGY_CAPACITY_BLOCKS[6],
      numericVal: Number(loginVals.msw_mw) || 0,
      val: formatDecimal(loginVals.msw_mw, 2),
    },
  ].sort((a, b) => b.numericVal - a.numericVal);

  return (
    <div className="relative z-20 w-full max-w-[860px]">
      <div className="pop-in" style={{ animationDelay: "0.08s" }}>
        <h1 className="flex flex-col items-start text-[23px] font-bold tracking-tight leading-snug sm:text-[27px] lg:text-[29px]">
          <span className="inline-block rounded-lg rounded-bl-none bg-white/70 px-3 pt-1 pb-0.5 text-slate-900 backdrop-blur-md">
            Maharashtra Renewable Energy Projects
          </span>
          <span className="inline-block rounded-b-lg bg-white/70 px-3 pt-0 pb-1 text-[15px] font-semibold text-[#1e2e66] backdrop-blur-md sm:text-[18px] lg:text-[20px]">
            – Commissioning Status Dashboard
          </span>
        </h1>

        {/* Total Capacity Card in exact grid alignment with Column 1 */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <EnergyCard block={totalCapacityBlock} index={0} />
        </div>
      </div>

      {/* Grid of original 7 energy capacity blocks */}
      <div className="mt-3.5 grid grid-flow-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {energyBlocks.map((block, i) => (
          <EnergyCard key={block.id} block={block} index={i + 1} />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   LOGIN CARD — screenshot UI + original Django logic
----------------------------------------------------------------*/
function pwStrength(pw) {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { label: "Weak", color: "#fb7185" }, { label: "Weak", color: "#fb7185" },
    { label: "Fair", color: "#fbbf24" }, { label: "Strong", color: "#3b82f6" }, { label: "Fortress", color: "#1e2e66" },
  ];
  return { score: s, ...map[s] };
}

function Field({ id, label, value, onChange, type = "text", placeholder, accent, icon, trailing }) {
  const [focus, setFocus] = useState(false);
  const inputRef = useRef(null);

  return (
    <div className="block select-text">
      <label htmlFor={id} className="mb-1.5 block text-[11px] font-bold tracking-[0.12em] text-slate-500 uppercase cursor-pointer">
        {label}
      </label>
      <div
        onClick={() => inputRef.current?.focus()}
        className="flex items-center gap-2.5 rounded-xl border bg-white px-3 overflow-hidden transition-all duration-200 cursor-text"
        style={{
          borderColor: focus ? `${accent}90` : "rgba(15,23,42,0.18)",
          boxShadow: focus ? `0 0 0 3px ${accent}22, 0 4px 16px -4px ${accent}40` : "inset 0 2px 4px rgba(15,23,42,0.02)"
        }}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 transition-colors duration-300 pointer-events-none" fill="none" stroke={focus ? accent : "rgba(15,23,42,0.3)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
        <input
          ref={inputRef}
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          type={type}
          placeholder={placeholder}
          autoComplete={type === "password" ? "current-password" : "username"}
          className="h-11 w-full bg-transparent text-[14px] font-medium text-slate-900 placeholder-slate-400 outline-none select-text cursor-text pointer-events-auto"
        />
        {trailing}
      </div>
    </div>
  );
}

function LoginCard({ active, onLoginSuccess }) {
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);

  /* ===== Django logic states ===== */
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captchaId, setCaptchaId] = useState("");
  const [captchaImage, setCaptchaImage] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const strength = pwStrength(password);

  const fetchCaptcha = async () => {
    setCaptchaLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/api/accounts/captcha/`);
      if (res.data?.captcha_id && res.data?.image) {
        setCaptchaId(res.data.captcha_id);
        setCaptchaImage(res.data.image);
        setCaptchaCode("");
      }
    } catch {
      setCaptchaId("");
      setCaptchaImage("");
    } finally {
      setCaptchaLoading(false);
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  /* ===== ORIGINAL Django login + Alphanumeric CAPTCHA ===== */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    if (!captchaId) {
      setError("Security CAPTCHA could not be loaded. Please refresh it and try again.");
      fetchCaptcha();
      return;
    }

    if (!captchaCode.trim()) {
      setError("Please enter the alphanumeric CAPTCHA code.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/accounts/login/`, {
        username,
        password,
        captcha_id: captchaId,
        captcha_code: captchaCode.trim(),
      });

      const { access, refresh, user } = response.data;

      localStorage.setItem("token", access);
      localStorage.setItem("refresh", refresh);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("username", user.username);

      if (onLoginSuccess) {
        onLoginSuccess(user);
      }

      setSuccess("Superadmin authenticated! Opening meda dashboard...");

      setTimeout(() => {
        navigate("/dashboard", { replace: true });
      }, 700);

    } catch (err) {
      fetchCaptcha();
      if (err.response && err.response.data) {
        const errorData = err.response.data;
        let errorMsg = "Invalid username or password.";

        if (typeof errorData === "string") {
          errorMsg = "Backend routing error: Please verify server configuration.";
        } else if (errorData.captcha_code) {
          errorMsg = Array.isArray(errorData.captcha_code) ? errorData.captcha_code[0] : errorData.captcha_code;
        } else if (errorData.non_field_errors) {
          errorMsg = errorData.non_field_errors[0];
        } else if (errorData.detail) {
          errorMsg = errorData.detail;
        } else if (errorData.username) {
          errorMsg = errorData.username[0];
        } else if (errorData.password) {
          errorMsg = errorData.password[0];
        }

        setError(errorMsg);
      } else {
        setError(`Cannot connect to backend server. Please verify Django backend is running at ${API_BASE_URL}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[440px] relative z-20">
      <div className="relative transition-all duration-300 ease-out">
        <div
          className="absolute -inset-6 -z-10 rounded-[38px] blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(60% 60% at 50% 45%, rgba(var(--accent-rgb),0.35), transparent 72%)" }}
        />
        <div className="relative overflow-hidden rounded-[28px] p-[1.5px] shadow-2xl">
          <div className="sweep-border opacity-70 pointer-events-none" />
          <div className="glass relative overflow-hidden rounded-[26.5px] bg-white/85 px-6 py-7 sm:px-8 select-text pointer-events-auto">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/60 to-transparent" />

            <div className="relative">
              <h1 className="pop-in mt-2 text-[27px] leading-[1.15] font-bold tracking-tight text-slate-900">
                Welcome{' '}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${active.accent}, ${active.accent2})` }}>User</span>
              </h1>
              <p className="pop-in mt-2 text-[13px] font-medium text-slate-600">View and track all renewable energy projects in one place.</p>
            </div>

            {error && (
              <p className="pop-in mt-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] font-medium text-rose-600">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.4h.01" strokeLinecap="round" /></svg>
                {error}
              </p>
            )}
            {success && (
              <p className="pop-in mt-4 flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-[12px] font-medium text-[#1e2e66]">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {success}
              </p>
            )}

            <form onSubmit={handleLogin} className="relative mt-5 space-y-3.5 pointer-events-auto">
              <Field
                id="login-username"
                label="Operator e-mail or username"
                value={username}
                onChange={setUsername}
                type="text"
                placeholder="admin@meda.gov.in or username"
                accent={active.accent}
                icon={<><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m3.5 7 8.5 6 8.5-6" /></>}
              />
              <div>
                <Field
                  id="login-password"
                  label="Passkey"
                  value={password}
                  onChange={setPassword}
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••••"
                  accent={active.accent}
                  icon={<><rect x="4" y="10" width="16" height="10.5" rx="2.6" /><path d="M8 10V7.4a4 4 0 0 1 8 0V10" /></>}
                  trailing={
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      className="rounded-md px-1.5 py-1 text-[10.5px] font-bold tracking-wide text-slate-400 uppercase transition hover:text-slate-700 cursor-pointer pointer-events-auto"
                    >
                      {showPw ? "Hide" : "Show"}
                    </button>
                  }
                />
                {password.length > 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex h-1 flex-1 gap-1">
                      {[0, 1, 2, 3].map((i) => (
                        <span key={i} className="h-full flex-1 rounded-full transition-all duration-500" style={{ background: i < strength.score ? strength.color : "rgba(15,23,42,0.1)" }} />
                      ))}
                    </div>
                    <span className="text-[10.5px] font-bold" style={{ color: strength.color }}>{strength.label}</span>
                  </div>
                )}
              </div>

              {/* Alphanumeric Security CAPTCHA */}
              <div className="select-text">
                <label htmlFor="login-captcha" className="mb-1.5 block text-[11px] font-bold tracking-[0.12em] text-slate-500 uppercase cursor-pointer">
                  Security CAPTCHA
                </label>
                <div className="flex items-stretch gap-2">
                  <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50 px-1.5 py-1 shrink-0">
                    {captchaImage ? (
                      <img
                        src={captchaImage}
                        alt="Alphanumeric Security CAPTCHA"
                        className="h-9 w-[142px] rounded-lg object-contain select-none pointer-events-none"
                      />
                    ) : (
                      <div className="flex h-9 w-[142px] items-center justify-center text-[11px] font-semibold text-slate-400">
                        {captchaLoading ? "Loading..." : "Unavailable"}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={fetchCaptcha}
                      disabled={captchaLoading}
                      title="Refresh CAPTCHA"
                      aria-label="Refresh CAPTCHA"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50 cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className={`h-3.5 w-3.5 ${captchaLoading ? "animate-spin" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                        <path d="M16 16h5v5" />
                      </svg>
                    </button>
                  </div>

                  <input
                    id="login-captcha"
                    name="login-captcha"
                    type="text"
                    value={captchaCode}
                    onChange={(e) => setCaptchaCode(e.target.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase())}
                    maxLength={8}
                    placeholder="Enter code"
                    autoComplete="off"
                    spellCheck={false}
                    className="h-11 min-w-0 flex-1 rounded-xl border border-slate-300/80 bg-white px-3 text-center text-[14px] font-extrabold tracking-[0.18em] text-slate-900 uppercase placeholder:text-[12px] placeholder:font-medium placeholder:tracking-normal placeholder:normal-case placeholder:text-slate-400 outline-none transition focus:border-slate-500 tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <button
                  type="button"
                  onClick={() => setRemember((v) => !v)}
                  className="group flex items-center gap-2 text-[12px] font-medium text-slate-500 transition hover:text-slate-800 cursor-pointer"
                >
                  <span className="relative flex h-4 w-7 items-center rounded-full border transition-colors duration-300" style={{ borderColor: remember ? `${active.accent}aa` : "rgba(15,23,42,0.2)", background: remember ? `${active.accent}20` : "rgba(15,23,42,0.05)" }}>
                    <span className="absolute h-2.5 w-2.5 rounded-full shadow-sm transition-all duration-300" style={{ left: remember ? 14 : 3, background: remember ? active.accent : "rgba(15,23,42,0.4)" }} />
                  </span>
                  Keep me signed in
                </button>
                <a href="#reset" className="text-[12px] font-bold transition hover:opacity-80" style={{ color: active.accent }}>Forgot passkey?</a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative mt-1 flex h-12 w-full items-center justify-center overflow-hidden rounded-xl text-[14px] font-bold text-white transition-transform duration-200 active:scale-[0.985] disabled:cursor-wait cursor-pointer pointer-events-auto"
                style={{ background: `linear-gradient(120deg, ${active.accent}, ${active.accent2})`, boxShadow: `0 8px 24px -6px ${active.accent}90, inset 0 1px 0 rgba(255,255,255,0.4)` }}
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full pointer-events-none" />
                {loading ? (
                  <span className="relative flex items-center gap-2.5">
                    <svg viewBox="0 0 24 24" className="spin-fast h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M21 12a9 9 0 1 1-6.2-8.6" strokeLinecap="round" /></svg>
                    Authenticating Credentials...
                  </span>
                ) : (
                  <span className="relative flex items-center gap-2">
                    Login
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5.5 18.5 12 12 18.5" /></svg>
                  </span>
                )}
              </button>

              {loading && (
                <div className="h-1 overflow-hidden rounded-full bg-slate-200">
                  <div className="charge h-full rounded-full" style={{ width: "100%", background: `linear-gradient(90deg, ${active.accent}, ${active.accent2})` }} />
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ROOT — accent auto-cycles through all nine sources
----------------------------------------------------------------*/
export default function Login({ onLoginSuccess }) {
  const [idx, setIdx] = useState(4);
  const [portalConfig, setPortalConfig] = useState(DEFAULT_PORTAL_CONFIG);

  useEffect(() => {
    const id = window.setInterval(() => setIdx((i) => (i + 1) % ENERGY_TYPES.length), 5200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let mounted = true;
    getPortalConfig().then((cfg) => {
      if (mounted && cfg) setPortalConfig(cfg);
    });
    const handleConfigUpdate = (e) => {
      if (e.detail) setPortalConfig(e.detail);
    };
    window.addEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleConfigUpdate);
    return () => {
      mounted = false;
      window.removeEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleConfigUpdate);
    };
  }, []);

  const active = ENERGY_TYPES[idx];

  return (
    <div
      className="nx-root relative flex min-h-screen w-full max-w-[100vw] flex-col justify-between overflow-x-hidden overflow-y-auto bg-slate-950 text-slate-900"
      style={{ "--accent": active.accent, "--accent-2": active.accent2, "--accent-rgb": active.rgb }}
    >
      <LoginStyles />
      <BackgroundImage />

      <div className="relative z-10 flex min-h-screen w-full flex-col justify-between">
        <div>
          <BrandBar />
        </div>

        <main className="relative z-20 mx-auto flex w-full max-w-[1540px] flex-1 flex-col items-center justify-start gap-6 px-4 py-5 lg:flex-row lg:items-center xl:items-end lg:justify-between lg:gap-8 lg:py-4 xl:gap-12 xl:px-8 xl:pb-10">
          <div className="w-full max-w-[880px] lg:flex-1">
            <LiveHud active={active} portalConfig={portalConfig} />
          </div>
          <div className="flex w-full justify-center lg:w-auto lg:justify-end shrink-0">
            <LoginCard active={active} onLoginSuccess={onLoginSuccess} />
          </div>
        </main>
      </div>
    </div>
  );
}

