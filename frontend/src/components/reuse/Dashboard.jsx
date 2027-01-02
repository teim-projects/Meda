import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import OfficialPrintReport, {
  ReportExportMenu,
} from './OfficialPrintReport';
import { energyApi } from '../../services/energyApi';
import { formatCount } from '../../utils/numberFormat';
import {
  DEFAULT_PORTAL_CONFIG,
  PORTAL_CONFIG_UPDATED_EVENT,
  computeOffGridTotals,
  computeRooftopTotalMw,
  getPortalConfig,
  invalidatePortalConfigCache,
} from '../../utils/portalConfig';

const GovtSolarDashboard = lazy(() => import('./GovtSolarDashboard'));
const BagasseDashboard = lazy(() => import('./BagasseDashboard'));
const BiomassDashboard = lazy(() => import('./BiomassDashboard'));
const SolarGridDashboard = lazy(() => import('./SolarGridDashboard'));
const MswDashboard = lazy(() => import('./MswDashboard'));
const SmallHydroDashboard = lazy(() => import('./SmallHydroDashboard'));
const SolarKusumDashboard = lazy(() => import('./SolarKusumDashboard'));
const WindDashboard = lazy(() => import('./WindDashboard'));
const OffGridDashboard = lazy(() => import('./OffGridDashboard'));
const RooftopDashboard = lazy(() => import('./RooftopDashboard'));
const GridConnectedDashboard = lazy(() => import('./GridConnectedDashboard'));
const MskvyDashboard = lazy(() => import('./MskvyDashboard'));
const SummaryMaharashtraMap = lazy(() => import('./SummaryMaharashtraMap'));
import {
  Folder,
  Zap,
  FileText,
  CheckCircle,
  Activity,
  Network,
  Wifi,
  TrendingUp,
  Download,
  RefreshCw,
  Filter,
  Search,
  Eye,
  Edit,
  ChevronDown,
  Sun,
  Wind,
  Droplets,
  Flame,
  Cpu,
  Check,
  RotateCcw,
  LayoutGrid,
  Award,
  Building2,
  Leaf,
  Trash2,
  Home,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Compass,
  Navigation,
  Layers,
  Info,
  ArrowUpRight
} from 'lucide-react';
import axios from 'axios';
import { medaApi } from '../../services/medaApi';
import { API_BASE_URL } from '../../services/apiConfig';
import logoImg from '../../assets/logo.png';

const Dashboard = ({ currentUser }) => {
  const navigate = useNavigate();

  // Active Category Tab & Scroller State
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTabState] = useState(tabFromUrl || 'summary');
  const formatCapacityMw = (val) => {
    if (val === undefined || val === null || isNaN(val)) return '0';
    const num = Number(val);
    if (num === 0) return '0';
    return num.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).replace(/\.00$/, '');
  };

  const [govtSolarSummary, setGovtSolarSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [solarGridSummary, setSolarGridSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [bagasseSummary, setBagasseSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [biomassSummary, setBiomassSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [mswSummary, setMswSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [shpSummary, setShpSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [kusumSummary, setKusumSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [windSummary, setWindSummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [mskvySummary, setMskvySummary] = useState({ count: '0', capacity: '0 MW', rawCount: 0, rawMw: 0 });
  const [portalConfig, setPortalConfig] = useState(DEFAULT_PORTAL_CONFIG);
  const [sectorDistricts, setSectorDistricts] = useState({
    solarGrid: [],
    kusum: [],
    mskvy: [],
    govtSolar: [],
    wind: [],
    bagasse: [],
    biomass: [],
    msw: [],
    smallHydro: [],
  });

  const setActiveTab = (tabId) => {
    setActiveTabState(tabId);
    setSearchParams({ tab: tabId });
  };

  useEffect(() => {
    const targetTab = tabFromUrl || 'summary';
    if (targetTab !== activeTab) {
      setActiveTabState(targetTab);
    }
  }, [tabFromUrl]);

  const fetchAnalytics = async (force = false) => {
    const forceRefresh = force === true;
    try {
      const opts = { force: forceRefresh };
      const results = await Promise.allSettled([
        energyApi.getAnalytics('govt-solarization', opts),
        energyApi.getAnalytics('solar-grid', opts),
        energyApi.getAnalytics('bagasse', opts),
        energyApi.getAnalytics('biomass', opts),
        energyApi.getAnalytics('msw', opts),
        energyApi.getAnalytics('small-hydro', opts),
        energyApi.getAnalytics('solar-kusum', opts),
        energyApi.getAnalytics('wind', opts),
        energyApi.getAnalytics('mskvy', opts),
        getPortalConfig({ force: forceRefresh }),
      ]);

      const [govt, solar, bagasse, biomass, msw, shp, kusum, wind, mskvy, cfgRes] = results;
      if (cfgRes && cfgRes.status === 'fulfilled' && cfgRes.value) {
        setPortalConfig(cfgRes.value);
      }

      if (govt.status === 'fulfilled' && govt.value?.success) {
        const count = Number(govt.value.total_projects || 0);
        const mw = Number(govt.value.total_capacity_mw || 0);
        setGovtSolarSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (solar.status === 'fulfilled' && solar.value?.success) {
        const count = Number(solar.value.total_projects || 0);
        const mw = Number(solar.value.total_capacity_mw || 0);
        setSolarGridSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (bagasse.status === 'fulfilled' && bagasse.value?.success) {
        const count = Number(bagasse.value.total_projects || 0);
        const mw = Number(bagasse.value.total_capacity_mw || 0);
        setBagasseSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (biomass.status === 'fulfilled' && biomass.value?.success) {
        const count = Number(biomass.value.total_projects || 0);
        const mw = Number(biomass.value.total_capacity_mw || 0);
        setBiomassSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (msw.status === 'fulfilled' && msw.value?.success) {
        const count = Number(msw.value.total_projects || 0);
        const mw = Number(msw.value.total_capacity_mw || 0);
        setMswSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (shp.status === 'fulfilled' && shp.value?.success) {
        const count = Number(shp.value.total_projects || 0);
        const mw = Number(shp.value.total_capacity_mw || 0);
        setShpSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (kusum.status === 'fulfilled' && kusum.value?.success) {
        const count = Number(kusum.value.total_projects || 0);
        const mw = Number(kusum.value.total_capacity_mw || 0);
        setKusumSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (wind.status === 'fulfilled' && wind.value?.success) {
        const count = Number(wind.value.total_projects || 0);
        const mw = Number(wind.value.total_capacity_mw || 0);
        setWindSummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }
      if (mskvy && mskvy.status === 'fulfilled' && mskvy.value?.success) {
        const count = Number(mskvy.value.total_projects || 0);
        const mw = Number(mskvy.value.total_capacity_mw || 0);
        setMskvySummary({
          count: count.toLocaleString('en-IN'),
          capacity: `${formatCapacityMw(mw)} MW`,
          rawCount: count,
          rawMw: mw
        });
      }

      setSectorDistricts({
        govtSolar: govt.status === 'fulfilled' && Array.isArray(govt.value?.districts) ? govt.value.districts : [],
        solarGrid: solar.status === 'fulfilled' && Array.isArray(solar.value?.districts) ? solar.value.districts : [],
        bagasse: bagasse.status === 'fulfilled' && Array.isArray(bagasse.value?.districts) ? bagasse.value.districts : [],
        biomass: biomass.status === 'fulfilled' && Array.isArray(biomass.value?.districts) ? biomass.value.districts : [],
        msw: msw.status === 'fulfilled' && Array.isArray(msw.value?.districts) ? msw.value.districts : [],
        smallHydro: shp.status === 'fulfilled' && Array.isArray(shp.value?.districts) ? shp.value.districts : [],
        kusum: kusum.status === 'fulfilled' && Array.isArray(kusum.value?.districts) ? kusum.value.districts : [],
        wind: wind.status === 'fulfilled' && Array.isArray(wind.value?.districts) ? wind.value.districts : [],
        mskvy: mskvy && mskvy.status === 'fulfilled' && Array.isArray(mskvy.value?.districts) ? mskvy.value.districts : [],
      });
    } catch (err) {
      console.warn('Error fetching analytics:', err);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    const handleUpdate = (e) => {
      if (e.detail) setPortalConfig(e.detail);
    };
    window.addEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(PORTAL_CONFIG_UPDATED_EVENT, handleUpdate);
  }, []);

  const scrollRef = useRef(null);

  // Maharashtra Wind Geographical Map State
  const [selectedWindDistrict, setSelectedWindDistrict] = useState('satara');
  const [hoveredWindDistrict, setHoveredWindDistrict] = useState(null);
  const [mapTooltip, setMapTooltip] = useState({ visible: false, district: null, x: 0, y: 0 });

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Editable Portal Config derived values
  const rooftopTotalMw = computeRooftopTotalMw(portalConfig);
  const amrutMw = Number(portalConfig.summary_and_grid?.amrut_mw) || 0;
  const liftIrrigationMw = Number(portalConfig.summary_and_grid?.lift_irrigation_mw) || 0;
  const textileSchemeMw = Number(portalConfig.summary_and_grid?.textile_scheme_mw) || 0;
  const largeHydroMw = Number(portalConfig.summary_and_grid?.large_hydro_mw) || 0;
  const mswFallbackMw = Number(portalConfig.summary_and_grid?.msw_fallback_mw) || 0;
  const offGridTotalPumps = computeOffGridTotals(portalConfig).totalPumps;
  const effectiveMswMw = (mswSummary.rawMw || 0) > 0 ? mswSummary.rawMw : mswFallbackMw;

  // Dynamic Grid Connected Solar Capacity Sum:
  const dynamicGridConnectedMw =
    (solarGridSummary.rawMw || 0) +
    (kusumSummary.rawMw || 0) +
    (mskvySummary.rawMw || 0) + // MSKVY
    rooftopTotalMw + // Rooftop
    (govtSolarSummary.rawMw || 0) +
    amrutMw +
    liftIrrigationMw +
    textileSchemeMw;

  // Dynamic Total Installed Capacity Sum:
  const dynamicTotalCapacityMw =
    dynamicGridConnectedMw +
    (windSummary.rawMw || 0) +
    (bagasseSummary.rawMw || 0) +
    (shpSummary.rawMw || 0) +
    effectiveMswMw +
    (biomassSummary.rawMw || 0) +
    largeHydroMw; // Large Hydro

  // Dynamic Total Projects Count across database models:
  const dynamicTotalProjectsCount =
    (solarGridSummary.rawCount || 0) +
    (windSummary.rawCount || 0) +
    (bagasseSummary.rawCount || 0) +
    (biomassSummary.rawCount || 0) +
    (mswSummary.rawCount || 0) +
    (shpSummary.rawCount || 0) +
    (govtSolarSummary.rawCount || 0) +
    (kusumSummary.rawCount || 0) +
    (mskvySummary.rawCount || 0);

  const scrollerCardRef = useRef(null);
  const solarBtnRef = useRef(null);
  const [solarMenuOpen, setSolarMenuOpen] = useState(false);
  const [solarMenuPos, setSolarMenuPos] = useState({ left: 120 });

  useEffect(() => {
    if (!solarMenuOpen) return;
    const handleOutside = (e) => {
      if (
        solarBtnRef.current?.contains(e.target) ||
        e.target.closest?.('.solar-dropdown-menu')
      ) {
        return;
      }
      setSolarMenuOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setSolarMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [solarMenuOpen]);

  const toggleSolarMenu = () => {
    if (!solarMenuOpen && scrollerCardRef.current && solarBtnRef.current) {
      const cardRect = scrollerCardRef.current.getBoundingClientRect();
      const btnRect = solarBtnRef.current.getBoundingClientRect();
      const menuWidth = Math.min(315, Math.max(220, cardRect.width - 16));
      const maxLeft = Math.max(8, cardRect.width - menuWidth - 8);
      setSolarMenuPos({
        left: Math.min(Math.max(8, btnRect.left - cardRect.left), maxLeft),
      });
    }
    setSolarMenuOpen((prev) => !prev);
  };

  const CATEGORIES = [
    { id: 'summary', label: 'Summary', icon: LayoutGrid, count: '', capacity: `${formatCapacityMw(dynamicTotalCapacityMw)} MW`, color: '#1e2e66', bg: '#eef2fb' },
    { id: 'solar-grid-conn', label: 'Grid Connected', icon: Sun, count: '', capacity: `${formatCapacityMw(dynamicGridConnectedMw)} MW`, color: '#ea580c', bg: '#ffedd5' },
    { id: 'solar-offgrid-sum', label: 'Off Grid', icon: Sun, count: '', capacity: '', color: '#ca8a04', bg: '#fef9c3' },
    { id: 'kusum-ac', label: 'KUSUM', icon: Zap, count: kusumSummary.count, capacity: kusumSummary.capacity, color: '#d97706', bg: '#fef3c7' },
    { id: 'mskvy', label: 'MSKVY', icon: Cpu, count: mskvySummary.count, capacity: mskvySummary.capacity, color: '#0284c7', bg: '#e0f2fe' },
    { id: 'solar-rooftop', label: 'Rooftop', bannerTitle: 'Solar Projects Under Rooftop Scheme', icon: Home, count: '', capacity: '', color: '#1e2e66', bg: '#eef2fb' },
    { id: 'solar-grid', label: 'Solar Grid', icon: Sun, count: solarGridSummary.count, capacity: solarGridSummary.capacity, color: '#eab308', bg: '#fef08a' },
    { id: 'govt-building-solar', label: 'Government Building Solar', icon: Building2, count: govtSolarSummary.count, capacity: govtSolarSummary.capacity, color: '#4f46e5', bg: '#e0e7ff' },
    { id: 'wind', label: 'Wind', icon: Wind, count: windSummary.count, capacity: windSummary.capacity, color: '#0891b2', bg: '#cff4fc' },
    { id: 'bagasse', label: 'Bagasse', icon: Leaf, count: bagasseSummary.count, capacity: bagasseSummary.capacity, color: '#2563eb', bg: '#dbeafe' },
    { id: 'biomass', label: 'Biomass', icon: Flame, count: biomassSummary.count, capacity: biomassSummary.capacity, color: '#7c3aed', bg: '#f3e8ff' },
    { id: 'small-hydro', label: 'Small Hydro Projects', icon: Droplets, count: shpSummary.count, capacity: shpSummary.capacity, color: '#0284c7', bg: '#e0f2fe' },
    { id: 'municipal-waste', label: 'Municipal Solid Waste', icon: Trash2, count: mswSummary.count, capacity: mswSummary.capacity, color: '#4f46e5', bg: '#e0e7ff' }
  ];

  const TAB_ALIAS_MAP = {
    'solar-grid-conn-summary': 'solar-grid-conn',
    'pm-kusum': 'kusum-ac',
    'solar-kusum': 'kusum-ac',
    'mskvy-2': 'mskvy',
    'solar-mskvy-sum': 'mskvy',
    'rooftop': 'solar-rooftop',
    'shp': 'small-hydro',
    'msw': 'municipal-waste',
  };

  const GRID_CONNECTED_SUB_TABS = new Set([
    'kusum-ac', 'pm-kusum', 'solar-kusum',
    'mskvy', 'mskvy-2', 'solar-mskvy-sum',
    'solar-rooftop', 'rooftop',
    'solar-grid',
    'govt-building-solar',
  ]);
  const SOLAR_TAB_IDS = new Set([
    'solar-grid-conn',
    'solar-grid-conn-summary',
    'solar-offgrid-sum',
    ...GRID_CONNECTED_SUB_TABS,
  ]);

  const isSolarActive = SOLAR_TAB_IDS.has(activeTab);
  const isGridSubPage = GRID_CONNECTED_SUB_TABS.has(activeTab);
  const isGridOptionActive =
    activeTab === 'solar-grid-conn' ||
    activeTab === 'solar-grid-conn-summary' ||
    isGridSubPage;
  const isOffGridOptionActive = activeTab === 'solar-offgrid-sum';

  const summaryCategory = CATEGORIES[0];
  const nonSolarScrollerCategories = CATEGORIES.filter((cat) =>
    ['wind', 'bagasse', 'biomass', 'small-hydro', 'municipal-waste'].includes(cat.id)
  );

  const resolvedCategoryId = TAB_ALIAS_MAP[activeTab] || activeTab;
  const currentCategory = CATEGORIES.find(c => c.id === resolvedCategoryId) || CATEGORIES[0];
  const CurrentIcon = currentCategory.icon;

  // Filters State
  const [energySourceFilter, setEnergySourceFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('All');
  const [zoneFilter, setZoneFilter] = useState('All');
  const [circleFilter, setCircleFilter] = useState('All');
  const [substationFilter, setSubstationFilter] = useState('All');
  const [agreementTypeFilter, setAgreementTypeFilter] = useState('All');
  const [vendorFilter, setVendorFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [loadingDb, setLoadingDb] = useState(false);
  const [activeTooltipBar, setActiveTooltipBar] = useState(null);

  const checkBackendStatus = async () => {
    setLoadingDb(true);
    energyApi.invalidateAnalyticsCache();
    invalidatePortalConfigCache();
    await fetchAnalytics(true);
    setLoadingDb(false);
  };

  const username = currentUser?.username || localStorage.getItem('username') || 'MEDA Admin';

  const resetFilters = () => {
    setEnergySourceFilter('All');
    setDateRangeFilter('All');
    setZoneFilter('All');
    setCircleFilter('All');
    setSubstationFilter('All');
    setAgreementTypeFilter('All');
    setVendorFilter('All');
    setSearchQuery('');
  };

  // Top 8 KPI Cards Data (Matching Screenshot 1)
  const kpiMetrics = [
    { title: 'TOTAL PROJECTS', value: dynamicTotalProjectsCount.toLocaleString('en-IN'), sub: '+12.4% vs last year', color: '#1e2e66', icon: Folder, badgeColor: '#eef2fb' },
    { title: 'INSTALLED CAPACITY', value: `${formatCapacityMw(dynamicTotalCapacityMw)} MW`, sub: 'Target: 35,000 MW', color: '#2563eb', icon: Zap, badgeColor: '#dbeafe' },
    { title: 'AGREEMENT CAPACITY', value: `${formatCapacityMw(dynamicTotalCapacityMw * 0.789)} MW`, sub: '78.9% of installed', color: '#d97706', icon: FileText, badgeColor: '#fef3c7' },
    { title: 'COMMISSIONED', value: Math.round(dynamicTotalProjectsCount * 0.92).toLocaleString('en-IN'), sub: '92.0% commission rate', color: '#4f46e5', icon: CheckCircle, badgeColor: '#e0e7ff', isCheck: true },
    { title: 'TOTAL GENERATORS', value: ((windSummary.rawCount || 0) + (solarGridSummary.rawCount || 0)).toLocaleString('en-IN'), sub: 'Across active sources', color: '#0284c7', icon: Activity, badgeColor: '#e0f2fe' },
    { title: 'TOTAL SUBSTATIONS', value: '342', sub: 'In 24 zones', color: '#7c3aed', icon: Network, badgeColor: '#f3e8ff' },
    { title: 'TOTAL FEEDERS', value: '1,876', sub: 'Grid connected', color: '#ea580c', icon: Wifi, badgeColor: '#ffedd5' },
    { title: 'AVERAGE TARIFF', value: '₹ 4.12 / unit', sub: 'FY 2024-25', color: '#db2777', icon: TrendingUp, badgeColor: '#fce7f3' }
  ];

  // Donut 1 Energy Source Breakdown
  const energySourcesList = [
    { name: 'Solar', color: '#1e2e66' },
    { name: 'Wind', color: '#2563eb' },
    { name: 'Hydro', color: '#d97706' },
    { name: 'Hybrid', color: '#0284c7' },
    { name: 'Biogas', color: '#7c3aed' },
    { name: 'Biomass', color: '#db2777' },
    { name: 'Waste', color: '#ea580c' },
    { name: 'Battery', color: '#4f46e5' }
  ];

  // Bar Chart Zone Data (Capacity by Zone MW)
  const zoneCapacityData = [
    { name: 'Pune', mw: 3400 },
    { name: 'Nashik', mw: 2650 },
    { name: 'Konkan', mw: 1950 },
    { name: 'Chhatrapati Sambhajinagar', mw: 1720 },
    { name: 'Amravati', mw: 1480 },
    { name: 'Nagpur', mw: 1350 }
  ];

  // Top Vendors Data (Horizontal Bar)
  const topVendors = [
    { name: 'Adani Green', mw: '3,850 MW', widthPct: 95 },
    { name: 'Tata Power', mw: '2,920 MW', widthPct: 78 },
    { name: 'ReNew Power', mw: '2,410 MW', widthPct: 65 },
    { name: 'Greenko', mw: '1,850 MW', widthPct: 50 },
    { name: 'Azure Power', mw: '1,420 MW', widthPct: 40 }
  ];

  // Master Table Demo Dataset (Matching Screenshot 2)
  const initialMasterProjects = [
    { id: 1, generator: 'Solapur Solar Park I', vendor: 'Adani Green', source: 'Solar', capacity: '200 MW', zone: 'Pune', circle: 'Solapur', agreement: 'PPA', date: '2021-03-15', status: 'Active' },
    { id: 2, generator: 'Satara Wind Farm II', vendor: 'ReNew Power', source: 'Wind', capacity: '180 MW', zone: 'Pune', circle: 'Satara', agreement: 'FIT', date: '2020-09-22', status: 'Active' },
    { id: 3, generator: 'Nashik Solar Hybrid', vendor: 'Tata Power', source: 'Hybrid', capacity: '90 MW', zone: 'Nashik', circle: 'Nashik', agreement: 'BOOT', date: '2022-06-10', status: 'Active' },
    { id: 4, generator: 'Pune Biogas Plant', vendor: 'Greenko', source: 'Biogas', capacity: '30 MW', zone: 'Pune', circle: 'Pune', agreement: 'REC', date: '2023-01-08', status: 'Active' },
    { id: 5, generator: 'Nagpur Wind Farm Unit 1', vendor: 'Azure Power', source: 'Wind', capacity: '150 MW', zone: 'Nagpur', circle: 'Nagpur', agreement: 'PPA', date: '2019-11-30', status: 'Active' },
    { id: 6, generator: 'Chhatrapati Sambhajinagar Solar Hub', vendor: 'Adani Green', source: 'Solar', capacity: '240 MW', zone: 'Chhatrapati Sambhajinagar', circle: 'Chhatrapati Sambhajinagar', agreement: 'PPA', date: '2022-04-18', status: 'Active' },
    { id: 7, generator: 'Koyna Hydro Project', vendor: 'MahaGenco', source: 'Hydro', capacity: '120 MW', zone: 'Konkan', circle: 'Ratnagiri', agreement: 'FIT', date: '2018-08-14', status: 'Active' }
  ];

  // Filter Master Projects dynamically
  const filteredProjects = initialMasterProjects.filter(item => {
    const matchesSearch = searchQuery === '' ||
      item.generator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.circle.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSource = energySourceFilter === 'All' || item.source === energySourceFilter;
    const matchesZone = zoneFilter === 'All' || item.zone === zoneFilter;
    const matchesAgreement = agreementTypeFilter === 'All' || item.agreement === agreementTypeFilter;

    return matchesSearch && matchesSource && matchesZone && matchesAgreement;
  });

  const [gridPrintReport, setGridPrintReport] = useState(null);
  const [offGridPrintReport, setOffGridPrintReport] = useState(null);

  const summaryPrintReport = {
    docTitle: 'Maharashtra_RENEWABLE_ENERGY_COMMISSIONING_Status',
    kpiTitle: 'TOTAL RE COMMISSIONED CAPACITY',
    kpiSubtitle: 'Total Commissioned Clean Energy Capacity Connected to State Grid',
    kpiValue: formatCapacityMw(dynamicTotalCapacityMw),
    kpiUnit: 'MW',
    colTechHeader: 'ENERGY SOURCE / TECHNOLOGY',
    colCapHeader: 'INSTALLED CAPACITY (MW)',
    compact: false,
    rows: [
      { sr: '1', label: 'Solar Power Projects', value: `${formatCapacityMw(dynamicGridConnectedMw)} MW` },
      { sr: '2', label: 'Wind Power Projects', value: `${formatCapacityMw(windSummary.rawMw)} MW` },
      { sr: '3', label: 'Large Hydro Power Projects', value: `${formatCapacityMw(largeHydroMw)} MW` },
      { sr: '4', label: 'Co-generation (Bagasse) Power', value: `${formatCapacityMw(bagasseSummary.rawMw)} MW` },
      { sr: '5', label: 'Small Hydro Projects', value: `${formatCapacityMw(shpSummary.rawMw)} MW` },
      { sr: '6', label: 'Biomass Power Projects', value: `${formatCapacityMw(biomassSummary.rawMw)} MW` },
      { sr: '7', label: 'Municipal Solid Waste (MSW)', value: `${formatCapacityMw(effectiveMswMw)} MW` },
    ],
    totalLabel: 'TOTAL STATE RE CAPACITY',
    totalValue: `${formatCapacityMw(dynamicTotalCapacityMw)} MW`,
  };

  const isGridConnectedTab = activeTab === 'solar-grid-conn' || activeTab === 'solar-grid-conn-summary';
  const isOffGridTab = activeTab === 'solar-offgrid-sum';
  const canExportPdf = activeTab === 'summary' || isGridConnectedTab || isOffGridTab;

  const activePrintReport = isGridConnectedTab
    ? (gridPrintReport || summaryPrintReport)
    : isOffGridTab
      ? (offGridPrintReport || summaryPrintReport)
      : summaryPrintReport;

  return (
    <div className="meda-dashboard-wrap animate-fade-in">
      {/* ========================================================================= */}
      {/* PRINT-ONLY OFFICIAL RENEWABLE ENERGY COMMISSIONING REPORT                 */}
      {/* Hidden on screen (display: none), Visible only when printing / saving PDF */}
      {/* ========================================================================= */}
      <OfficialPrintReport {...activePrintReport} />

      {/* 1. TOP HEADER OVERVIEW BAR */}
      <div className="dashboard-top-header">
        <div className="flex items-stretch gap-2.5">
          <span
            className="w-[3.5px] rounded-full shrink-0"
            style={{ background: 'linear-gradient(180deg, #16224d 0%, #10193b 100%)' }}
            aria-hidden="true"
          />
          <div className="dth-left py-0.5">
            <h1 className="dth-title leading-tight">Dashboard Overview</h1>
            <p className="dth-sub">{CATEGORIES.length} Dashboards available</p>
          </div>
        </div>

        <div className="dth-right-actions">
          {canExportPdf && (
            <ReportExportMenu reportData={activePrintReport} />
          )}

          <button className="btn-refresh-filled" onClick={checkBackendStatus} disabled={loadingDb}>
            <RefreshCw size={14} className={loadingDb ? 'spin' : ''} />
            <span>{loadingDb ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* 2. HORIZONTAL SCROLLABLE CATEGORY TABS BAR */}
      <div ref={scrollerCardRef} className="category-scroller-card light-card">
        <button
          type="button"
          onClick={() => handleScroll('left')}
          className="tab-scroll-btn btn-left"
          title="Scroll Left"
        >
          <ChevronLeft size={16} />
        </button>

        <div
          ref={scrollRef}
          className="category-tabs-track"
          onScroll={() => solarMenuOpen && setSolarMenuOpen(false)}
        >
          {/* 1. Summary Pill */}
          <button
            type="button"
            onClick={() => {
              setActiveTab(summaryCategory.id);
              setSolarMenuOpen(false);
            }}
            className={`cat-tab-pill ${activeTab === summaryCategory.id ? 'active' : ''}`}
          >
            <LayoutGrid size={14} className="cat-icon" />
            <span className="cat-label">{summaryCategory.label}</span>
          </button>

          {/* 2. Solar Dropdown Pill (Grid Connected & Off Grid) */}
          <button
            ref={solarBtnRef}
            type="button"
            onClick={toggleSolarMenu}
            aria-expanded={solarMenuOpen}
            aria-haspopup="menu"
            className={`cat-tab-pill ${isSolarActive ? 'active' : ''}`}
          >
            <Sun size={14} className="cat-icon" />
            <span className="cat-label">Solar</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${solarMenuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* 3. Remaining Energy Category Pills */}
          {nonSolarScrollerCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveTab(cat.id);
                  setSolarMenuOpen(false);
                }}
                className={`cat-tab-pill ${isActive ? 'active' : ''}`}
              >
                <Icon size={14} className="cat-icon" />
                <span className="cat-label">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Floating Solar Dropdown Menu (Rendered outside overflow-x track so it never clips) */}
        {solarMenuOpen && (
          <div
            role="menu"
            className="solar-dropdown-menu"
            style={{ left: `${solarMenuPos.left}px` }}
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setActiveTab('solar-grid-conn');
                setSolarMenuOpen(false);
              }}
              className={`solar-dropdown-item ${isGridOptionActive ? 'active' : ''}`}
            >
              <div className="sdi-left">
                <div className="sdi-icon grid-icon">
                  <Zap size={15} />
                </div>
                <span className="sdi-title">Grid Connected Solar</span>
              </div>
              <span className="sdi-badge">{formatCapacityMw(dynamicGridConnectedMw)} MW</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setActiveTab('solar-offgrid-sum');
                setSolarMenuOpen(false);
              }}
              className={`solar-dropdown-item ${isOffGridOptionActive ? 'active' : ''}`}
            >
              <div className="sdi-left">
                <div className="sdi-icon offgrid-icon">
                  <Sun size={15} />
                </div>
                <span className="sdi-title">Off Grid Solar</span>
              </div>
              <span className="sdi-badge">{formatCount(offGridTotalPumps)} Pumps</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => handleScroll('right')}
          className="tab-scroll-btn btn-right"
          title="Scroll Right"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Category Tab Notice Header (Executive Dark Forest Hero on Summary, Light Banner on Sector Tabs) */}
      {activeTab === 'summary' ? (
        <div
          className="print-hide rounded-2xl px-4 py-3 sm:px-6 sm:py-3.5 relative overflow-hidden shadow-sm border border-[#16224d]/40 text-white"
          style={{
            background: 'linear-gradient(125deg, #16224d 0%, #1e2e66 55%, #121b3d 100%)',
          }}
        >
          {/* Decorative Right Ascending Trend Graphic */}
          <svg
            viewBox="0 0 420 150"
            className="pointer-events-none select-none absolute right-0 top-0 h-full w-auto opacity-65 hidden sm:block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="medaHeroArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#93a8df" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#93a8df" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="medaHeroLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#c7d3ef" stopOpacity="0.15" />
                <stop offset="60%" stopColor="#dbe3f4" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.75" />
              </linearGradient>
            </defs>
            <path
              d="M 40 130 L 125 96 L 195 112 L 285 48 L 355 72 L 420 22 L 420 150 L 40 150 Z"
              fill="url(#medaHeroArea)"
            />
            <path
              d="M 30 134 L 125 96 L 195 112 L 285 48 L 355 72 L 420 22"
              fill="none"
              stroke="url(#medaHeroLine)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 75 138 L 155 114 L 235 84 L 315 96 L 420 42"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-6">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-8 w-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-blue-200 shrink-0">
                <LayoutGrid size={16} />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-white leading-snug truncate">
                  RENEWABLE ENERGY INSTALLED CAPACITY OVERVIEW
                </h3>
              </div>
            </div>

            <div className="sm:text-right shrink-0 pl-11 sm:pl-0">
              <div className="text-[9.5px] font-bold tracking-[0.12em] uppercase text-blue-200/85 leading-none mb-1">
                TOTAL CAPACITY
              </div>
              <div className="text-2xl sm:text-[1.75rem] font-black tracking-tight text-white leading-none tabular-nums">
                {formatCapacityMw(dynamicTotalCapacityMw)}
                <span className="text-sm sm:text-base font-bold text-blue-200/90 ml-1">MW</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="category-active-notice light-card">
          <div className="can-left">
            <div className="can-icon-box" style={{ background: currentCategory.bg, color: currentCategory.color }}>
              <CurrentIcon size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="can-title">{currentCategory.bannerTitle || `${currentCategory.label} Dashboard View`}</h3>
                {isGridSubPage && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('solar-grid-conn')}
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={12} />
                    <span>Back to Grid Connected</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {(currentCategory.capacity || currentCategory.count) && (
            <div className="can-right">
              {currentCategory.capacity ? (
                <div className="can-stat-pill">
                  <span className="csp-lbl">TOTAL CAPACITY</span>
                  <span className="csp-val" style={{ color: currentCategory.color }}>{currentCategory.capacity}</span>
                </div>
              ) : null}
              {currentCategory.count ? (
                <>
                  {currentCategory.capacity ? <div className="can-divider" /> : null}
                  <div className="can-stat-pill">
                    <span className="csp-lbl">TOTAL NO. OF PROJECTS</span>
                    <span className="csp-val">{currentCategory.count}</span>
                  </div>
                </>
              ) : null}
            </div>
          )}
        </div>
      )}

      {/* CONDITIONAL DASHBOARD VIEWS BASED ON ACTIVE TAB */}
      <Suspense fallback={<div className="py-16 text-center text-sm font-semibold text-slate-500">Loading dashboard view...</div>}>
        {activeTab === 'summary' ? (
          /* SUMMARY VIEW - Geographic Distribution Map + Statewide Installed Capacity Cards */
          (() => {
            const mswDisplayMw = formatCapacityMw(effectiveMswMw);
            const secondarySectorCards = [
              {
                id: 'wind',
                tab: 'wind',
                title: 'Wind Power',
                subtitle: 'Wind Power Project',
                displayMw: formatCapacityMw(windSummary.rawMw),
              },
              {
                id: 'large-hydro',
                tab: null,
                title: 'Large Hydro',
                subtitle: 'Large Hydro Projects',
                displayMw: formatCapacityMw(largeHydroMw),
              },
              {
                id: 'bagasse',
                tab: 'bagasse',
                title: 'Bagasse Co-Gen',
                subtitle: 'Bagasse Power Project',
                displayMw: formatCapacityMw(bagasseSummary.rawMw),
              },
              {
                id: 'small-hydro',
                tab: 'small-hydro',
                title: 'Small Hydro',
                subtitle: 'Small Hydro Projects',
                displayMw: formatCapacityMw(shpSummary.rawMw),
              },
              {
                id: 'biomass',
                tab: 'biomass',
                title: 'Biomass Power',
                subtitle: 'Biomass Power Project',
                displayMw: formatCapacityMw(biomassSummary.rawMw),
              },
              {
                id: 'municipal-waste',
                tab: 'municipal-waste',
                title: 'Solid Waste',
                subtitle: 'Municipal Solid Waste',
                displayMw: mswDisplayMw,
              },
            ];

            return (
              <div className="category-view-container summary-view-wrapper animate-fade-in">
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                  {/* Section Title Header */}
                  <div className="px-4 py-2.5 sm:px-5 sm:py-3 border-b border-slate-100 flex items-center justify-between gap-3">
                    <h2 className="text-[15px] sm:text-base font-extrabold text-slate-900 tracking-tight">
                      Source Wise Renewable Energy Geographical Details
                    </h2>
                  </div>

                  {/* Two-Column Split: Left GIS Map (7 cols) + Right Statewide Installed Capacity (5 cols) */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 divide-y xl:divide-y-0 xl:divide-x divide-slate-100">
                    {/* LEFT: Interactive Maharashtra State Capacity Map */}
                    <div className="xl:col-span-7 p-3.5 sm:p-4 flex flex-col">
                      <SummaryMaharashtraMap sectorDistricts={sectorDistricts} />
                    </div>

                    {/* RIGHT: Statewide Installed Capacity */}
                    <div className="xl:col-span-5 p-3.5 sm:p-4 flex flex-col justify-between bg-white">
                      <div
                        className="rounded-xl border border-slate-200/90 p-3.5 sm:p-4 relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(150deg, #f8fafc 0%, #eef2fb 52%, #e6edf9 100%)',
                        }}
                      >
                        {/* Soft ambient color washes behind glass cards */}
                        <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-blue-200/35 blur-2xl" />
                        <div className="pointer-events-none absolute bottom-6 -left-10 h-40 w-40 rounded-full bg-sky-200/35 blur-2xl" />
                        <div className="pointer-events-none absolute -bottom-10 right-6 h-36 w-36 rounded-full bg-indigo-200/35 blur-2xl" />

                        <div className="relative z-10 mb-3.5">
                          <h3 className="text-[15px] font-extrabold text-slate-900 tracking-tight">
                            Commissioned Power in Maharashtra
                          </h3>
                          <p className="text-[11.5px] text-slate-500 mt-0.5">
                            Combined power from all sources across the state
                          </p>
                        </div>

                        {/* Featured Solar Energy Portfolio Card - MNRE Navy Shade */}
                        <div
                          className="relative z-10 rounded-xl border border-[#8aa0d8] p-3.5 overflow-hidden backdrop-blur-md"
                          style={{
                            background: 'linear-gradient(145deg, rgba(220, 229, 247, 0.92) 0%, rgba(199, 211, 239, 0.86) 100%)',
                            boxShadow: '0 6px 20px -6px rgba(30, 46, 102, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
                          }}
                        >
                          {/* Left MNRE Navy Accent Strip */}
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1e2e66]" />

                          <div className="pl-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12.5px] font-bold text-slate-900">
                                Solar Energy Portfolio
                              </span>
                            </div>

                            <div className="text-2xl font-black text-slate-900 tabular-nums tracking-tight leading-tight mt-1">
                              {formatCapacityMw(dynamicGridConnectedMw)}{' '}
                              <strong className="text-sm font-black text-slate-900">MW</strong>
                            </div>

                            {/* Grid Connected & Off-Grid Navy Glass Sub-Boxes */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                              <button
                                type="button"
                                onClick={() => setActiveTab('solar-grid-conn')}
                                className="text-left rounded-lg bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 hover:border-[#8aa0d8] px-3 py-2 transition-all cursor-pointer group shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_-2px_rgba(30,46,102,0.08)]"
                              >
                                <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#1e2e66]">
                                  GRID CONNECTED
                                </div>
                                <div className="text-[13px] font-black text-slate-900 group-hover:text-[#16224d] tabular-nums mt-0.5">
                                  {formatCapacityMw(dynamicGridConnectedMw)} <strong>MW</strong>
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() => setActiveTab('solar-offgrid-sum')}
                                className="text-left rounded-lg bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 hover:border-[#8aa0d8] px-3 py-2 transition-all cursor-pointer group shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_-2px_rgba(30,46,102,0.08)]"
                              >
                                <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#1e2e66]">
                                  OFF-GRID SOLAR
                                </div>
                                <div className="text-[13px] font-black text-slate-900 group-hover:text-[#16224d] mt-0.5">
                                  {formatCount(offGridTotalPumps)} Pumps
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 2x3 Sector Navy Glass Cards Grid */}
                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                          {secondarySectorCards.map((sector) => {
                            const isClickable = Boolean(sector.tab);
                            return (
                              <div
                                key={sector.id}
                                role={isClickable ? 'button' : undefined}
                                tabIndex={isClickable ? 0 : undefined}
                                onClick={isClickable ? () => setActiveTab(sector.tab) : undefined}
                                onKeyDown={
                                  isClickable
                                    ? (e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setActiveTab(sector.tab);
                                      }
                                    }
                                    : undefined
                                }
                                title={isClickable ? `Open ${sector.title}` : sector.title}
                                style={{
                                  background: 'linear-gradient(145deg, rgba(243, 246, 253, 0.92) 0%, rgba(231, 238, 251, 0.88) 100%)',
                                }}
                                className={`rounded-xl backdrop-blur-md border border-[#c7d3ef] px-3.5 py-3 flex flex-col justify-between transition-all duration-200 shadow-[0_4px_14px_-4px_rgba(30,46,102,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] ${isClickable
                                  ? 'hover:border-[#8aa0d8] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_rgba(30,46,102,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] cursor-pointer group'
                                  : ''
                                  }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[12.5px] font-bold text-slate-900 truncate group-hover:text-[#16224d]">
                                    {sector.title}
                                  </span>
                                  {isClickable && (
                                    <ArrowUpRight
                                      size={13}
                                      className="text-[#40569b] group-hover:text-[#16224d] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                                    />
                                  )}
                                </div>

                                <div className="text-[17px] font-black text-slate-900 tabular-nums tracking-tight leading-tight mt-1">
                                  {sector.displayMw}{' '}
                                  <strong className="text-xs font-black text-slate-900">MW</strong>
                                </div>

                                <div className="text-[10.5px] text-slate-600 mt-1 truncate">
                                  {sector.subtitle}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()
        ) : (activeTab === 'solar-grid-conn' || activeTab === 'solar-grid-conn-summary') ? (
          <div className="category-view-container animate-fade-in">
            <GridConnectedDashboard
              isEmbedded={true}
              onNavigateTab={setActiveTab}
              onReportDataChange={setGridPrintReport}
            />
          </div>
        ) : activeTab === 'solar-offgrid-sum' ? (
          <div className="category-view-container animate-fade-in">
            <OffGridDashboard
              isEmbedded={true}
              onReportDataChange={setOffGridPrintReport}
            />
          </div>
        ) : (activeTab === 'kusum-ac' || activeTab === 'pm-kusum' || activeTab === 'solar-kusum') ? (
          <div className="category-view-container animate-fade-in">
            <SolarKusumDashboard />
          </div>
        ) : activeTab === 'solar-grid' ? (
          <div className="category-view-container animate-fade-in">
            <SolarGridDashboard />
          </div>
        ) : (activeTab === 'mskvy-2' || activeTab === 'mskvy' || activeTab === 'solar-mskvy-sum') ? (
          <MskvyDashboard />
        ) : (activeTab === 'solar-rooftop' || activeTab === 'rooftop') ? (
          <div className="category-view-container animate-fade-in">
            <RooftopDashboard isEmbedded={true} />
          </div>
        ) : activeTab === 'pm-kusum' ? (
          /* PM KUSUM COMPONENT B SCHEME DASHBOARD VIEW */
          <div className="category-view-container animate-fade-in space-y-6">
            {/* Executive Hero Card */}
            <div className="executive-hero-card">
              <div className="ehc-badge-pill">PM KUSUM COMPONENT-B</div>
              <div className="pink-card-val">2,65,083</div>
              <div className="pink-card-lbl">Total No. Of Solar Agriculture Pumps Installed</div>
            </div>

            {/* 3 Sub-Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="dashboard-data-card text-center">
                <div className="ddc-accent-bar bg-pink-500" />
                <div>
                  <div className="ddc-title">3 HP Pumps Installed</div>
                  <div className="ddc-val">1,49,461</div>
                </div>
              </div>

              <div className="dashboard-data-card text-center">
                <div className="ddc-accent-bar bg-blue-500" />
                <div>
                  <div className="ddc-title">5 HP Pumps Installed</div>
                  <div className="ddc-val">88,989</div>
                </div>
              </div>

              <div className="dashboard-data-card text-center">
                <div className="ddc-accent-bar bg-amber-500" />
                <div>
                  <div className="ddc-title">7.5 HP Pumps Installed</div>
                  <div className="ddc-val">26,633</div>
                </div>
              </div>
            </div>

            {/* 2 Charts Split Grid: Stacked HP Bar Chart (2 Cols) + Donut Chart (1 Col) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chart 1: District Wise Solar Pumps Installed By HP */}
              <div className="lg:col-span-2 chart-box-card light-card p-5">
                <h3 className="chart-box-title">DISTRICT WISE SOLAR PUMPS INSTALLED BY HP</h3>
                <div className="space-y-2.5 mt-4 max-h-[300px] overflow-y-auto pr-2">
                  {[
                    { d: 'Nashik', p3: 13.5, p5: 8.9, p7: 2.1 },
                    { d: 'Ahilyanagar', p3: 11.2, p5: 7.6, p7: 1.8 },
                    { d: 'Jalna', p3: 13.2, p5: 4.1, p7: 1.2 },
                    { d: 'Beed', p3: 11.5, p5: 3.8, p7: 1.1 },
                    { d: 'Ch. Sambhajinagar', p3: 9.2, p5: 6.0, p7: 1.2 },
                    { d: 'Nandurbar', p3: 5.6, p5: 6.4, p7: 3.4 },
                    { d: 'Jalgaon', p3: 7.6, p5: 5.9, p7: 1.5 },
                    { d: 'Pune', p3: 7.8, p5: 4.6, p7: 1.1 },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span>{item.d}</span>
                        <span className="text-[10px] text-slate-500 font-semibold">{item.p3 + item.p5 + item.p7}k pumps</span>
                      </div>
                      <div className="flex h-3.5 rounded-full overflow-hidden bg-slate-100 gap-0.5 shadow-inner">
                        <div className="bg-pink-500 h-full rounded-l-full transition-all duration-500 hover:opacity-90 cursor-pointer" style={{ width: `${item.p3 * 4}%` }} title={`3 HP: ${item.p3}k`} />
                        <div className="bg-blue-500 h-full transition-all duration-500 hover:opacity-90 cursor-pointer" style={{ width: `${item.p5 * 4}%` }} title={`5 HP: ${item.p5}k`} />
                        <div className="bg-amber-500 h-full rounded-r-full transition-all duration-500 hover:opacity-90 cursor-pointer" style={{ width: `${item.p7 * 4}%` }} title={`7.5 HP: ${item.p7}k`} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-4 pt-2 border-t border-slate-100 text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-pink-500" /> 3 HP</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-500" /> 5 HP</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-500" /> 7.5 HP</span>
                </div>
              </div>

              {/* Chart 2: District HP Capacity % Distribution Donut */}
              <div className="chart-box-card light-card p-5">
                <h3 className="chart-box-title">DISTRICT HP CAPACITY % DISTRIBUTION</h3>
                <div className="donut-center-wrap my-2 flex justify-center">
                  <svg viewBox="0 0 160 160" className="w-[140px] h-[140px]">
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#2563eb" strokeWidth="22" strokeDasharray="31 339" strokeDashoffset="0" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#1e3a8a" strokeWidth="22" strokeDasharray="26 339" strokeDashoffset="-33" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#ea580c" strokeWidth="22" strokeDasharray="23 339" strokeDashoffset="-61" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#7c3aed" strokeWidth="22" strokeDasharray="21 339" strokeDashoffset="-86" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#db2777" strokeWidth="22" strokeDasharray="238 339" strokeDashoffset="-109" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs mt-1">
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Nashik</span> <span className="font-bold">23.95K (9.0%)</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-blue-900" /> Ahilyanagar</span> <span className="font-bold">20.18K (7.6%)</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-orange-600" /> Jalna</span> <span className="font-bold">18.41K (6.9%)</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> Beed</span> <span className="font-bold">16.65K (6.3%)</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-pink-600" /> Ch. Sambhajinagar</span> <span className="font-bold">16.35K (6.2%)</span></div>
                </div>
              </div>
            </div>

            {/* Bottom Card: PM KUSUM Annual Pump Installation Trendline */}
            <div className="trendline-card-compact light-card p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h3 className="chart-box-title font-extrabold text-slate-900">PM KUSUM ANNUAL PUMP INSTALLATIONS & TREND (2020–2026)</h3>
              <div className="svg-trendline-wrap-compact w-full h-[150px] mt-2">
                <svg viewBox="0 0 350 150" className="w-full h-full">
                  <line x1="30" y1="20" x2="330" y2="20" stroke="#f1f5f9" />
                  <line x1="30" y1="68" x2="330" y2="68" stroke="#f1f5f9" />
                  <line x1="30" y1="120" x2="330" y2="120" stroke="#e2e8f0" />

                  <text x="22" y="24" fontSize="9" fill="#94a3b8" textAnchor="end">300K</text>
                  <text x="22" y="124" fontSize="9" fill="#94a3b8" textAnchor="end">0K</text>

                  <path d="M 43,115 L 103,100 L 163,75 L 223,50 L 283,24" fill="none" stroke="#be185d" strokeWidth="2.5" />
                  <circle cx="43" cy="115" r="3.5" fill="#be185d" />
                  <circle cx="103" cy="100" r="3.5" fill="#be185d" />
                  <circle cx="163" cy="75" r="3.5" fill="#be185d" />
                  <circle cx="223" cy="50" r="3.5" fill="#be185d" />
                  <circle cx="283" cy="24" r="5" fill="#ec4899" stroke="#ffffff" strokeWidth="2" />

                  <text x="43" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2020</text>
                  <text x="103" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2022</text>
                  <text x="163" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2024</text>
                  <text x="223" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2025</text>
                  <text x="283" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2026</text>
                </svg>
              </div>
            </div>
          </div>
        ) : activeTab === 'govt-building-solar' ? (
          /* 4. GOVERNMENT BUILDING SOLARIZATION VIEW (Exact Match to Screenshot - Dynamic from Database) */
          <div className="category-view-container animate-fade-in">
            <GovtSolarDashboard />
          </div>
        ) : activeTab === 'wind' ? (
          <div className="category-view-container animate-fade-in">
            <WindDashboard />
          </div>
        ) : activeTab === 'bagasse' ? (
          <div className="category-view-container animate-fade-in">
            <BagasseDashboard />
          </div>
        ) : activeTab === 'biomass' ? (
          <div className="category-view-container animate-fade-in">
            <BiomassDashboard />
          </div>
        ) : (activeTab === 'small-hydro' || activeTab === 'shp') ? (
          <div className="category-view-container animate-fade-in">
            <SmallHydroDashboard />
          </div>
        ) : (activeTab === 'municipal-waste' || activeTab === 'msw') ? (
          <div className="category-view-container animate-fade-in">
            <MswDashboard />
          </div>
        ) : (
          /* DEFAULT VIEW FOR OTHER CATEGORIES */
          <div className="category-view-container animate-fade-in space-y-6">
            <div className="executive-hero-card">
              <div className="ehc-badge-pill">{currentCategory.label.toUpperCase()}</div>
              <div className="pink-card-val">{currentCategory.capacity}</div>
              <div className="pink-card-lbl">Total Commissioned Capacity for {currentCategory.label}</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="dashboard-data-card text-center">
                <div className="ddc-accent-bar bg-[#1e2e66]" />
                <div>
                  <div className="ddc-title">Active Projects</div>
                  <div className="ddc-val">{currentCategory.count}</div>
                </div>
              </div>
              <div className="dashboard-data-card text-center">
                <div className="ddc-accent-bar bg-blue-500" />
                <div>
                  <div className="ddc-title">Grid Efficiency</div>
                  <div className="ddc-val">96.4%</div>
                </div>
              </div>
              <div className="dashboard-data-card text-center">
                <div className="ddc-accent-bar bg-indigo-500" />
                <div>
                  <div className="ddc-title">PPA Agreement Capacity</div>
                  <div className="ddc-val">{currentCategory.capacity}</div>
                </div>
              </div>
            </div>

            {/* District Bar Chart & Donut Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 chart-box-card light-card">
                <h3 className="chart-box-title">DISTRICT WISE INSTALLED CAPACITY ({currentCategory.label.toUpperCase()})</h3>
                <div className="h-[260px] flex items-end gap-2 pt-6 pb-2 px-2 overflow-x-auto">
                  {[
                    { d: 'Kolhapur', pct: 100, val: '124 MW' },
                    { d: 'Sangli', pct: 82, val: '102 MW' },
                    { d: 'Satara', pct: 75, val: '93 MW' },
                    { d: 'Pune', pct: 60, val: '74 MW' },
                    { d: 'Ahilyanagar', pct: 54, val: '67 MW' },
                    { d: 'Solapur', pct: 45, val: '56 MW' },
                    { d: 'Nashik', pct: 38, val: '47 MW' },
                    { d: 'Nanded', pct: 30, val: '37 MW' },
                    { d: 'Latur', pct: 24, val: '30 MW' },
                    { d: 'Amravati', pct: 18, val: '22 MW' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center justify-end min-w-[36px] h-full group">
                      <span className="text-[9px] font-bold text-slate-600 mb-1 transition-all group-hover:scale-110 group-hover:text-[#1e2e66]">{item.val}</span>
                      <div className="w-full h-[170px] flex items-end justify-center bg-slate-100/70 rounded-t-md p-[2px]">
                        <div
                          className="w-full bg-gradient-to-t from-[#1e2e66] to-blue-400 rounded-t-sm group-hover:from-[#16224d] group-hover:to-blue-300 transition-all shadow-sm"
                          style={{ height: `${Math.max(item.pct, 8)}%` }}
                        />
                      </div>
                      <div className="h-[45px] w-full flex items-start justify-center pt-2">
                        <span className="text-[9px] font-bold text-slate-600 truncate w-full text-center rotate-[-45deg] origin-top-left">{item.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-box-card light-card">
                <h3 className="chart-box-title">CAPACITY % DISTRIBUTION</h3>
                <div className="donut-center-wrap my-2">
                  <svg viewBox="0 0 160 160" className="donut-sources-svg">
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#1e2e66" strokeWidth="22" strokeDasharray="85 339" strokeDashoffset="0" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#40569b" strokeWidth="22" strokeDasharray="70 339" strokeDashoffset="-87" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#2563eb" strokeWidth="22" strokeDasharray="54 339" strokeDashoffset="-159" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#7c3aed" strokeWidth="22" strokeDasharray="42 339" strokeDashoffset="-215" />
                    <circle cx="80" cy="80" r="54" fill="none" stroke="#ea580c" strokeWidth="22" strokeDasharray="88 339" strokeDashoffset="-259" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs mt-1">
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-[#1e2e66]" /> Kolhapur</span> <span className="font-bold">25.1%</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-[#40569b]" /> Sangli</span> <span className="font-bold">20.6%</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Satara</span> <span className="font-bold">15.9%</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> Pune</span> <span className="font-bold">12.4%</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-orange-600" /> Others</span> <span className="font-bold">26.0%</span></div>
                </div>
              </div>
            </div>

            {/* Yearly Trend Balanced Pure Line Chart */}
            <div className="trendline-card-compact light-card">
              <h3 className="chart-box-title">CAPACITY INSTALLED (MW) OVER YEARS</h3>
              <div className="svg-trendline-wrap-compact">
                <svg viewBox="0 0 350 150" className="trendline-svg-compact">
                  <line x1="30" y1="20" x2="330" y2="20" stroke="#f1f5f9" />
                  <line x1="30" y1="68" x2="330" y2="68" stroke="#f1f5f9" />
                  <line x1="30" y1="120" x2="330" y2="120" stroke="#e2e8f0" />

                  <text x="22" y="24" fontSize="9" fill="#94a3b8" textAnchor="end">100%</text>
                  <text x="22" y="124" fontSize="9" fill="#94a3b8" textAnchor="end">0%</text>

                  <path d="M 44,118 L 114,100 L 184,76 L 254,48 L 324,22" fill="none" stroke="#0d9488" strokeWidth="2.5" />
                  <circle cx="44" cy="118" r="3.5" fill="#0d9488" />
                  <circle cx="114" cy="100" r="3.5" fill="#0d9488" />
                  <circle cx="184" cy="76" r="3.5" fill="#0d9488" />
                  <circle cx="254" cy="48" r="3.5" fill="#0d9488" />
                  <circle cx="324" cy="22" r="5" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />

                  <text x="44" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2018</text>
                  <text x="114" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2020</text>
                  <text x="184" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2022</text>
                  <text x="254" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2024</text>
                  <text x="324" y="138" fontSize="9" fill="#64748b" textAnchor="middle">2026</text>
                </svg>
              </div>
            </div>
          </div>
        )}
      </Suspense>
      <style>{`
        /* Modern Pure White Executive Summary Dashboard Grid */
        .summary-view-wrapper {
          display: flex;
          flex-direction: column;
        }

        .summary-full-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 16px;
          width: 100%;
        }

        @media (min-width: 768px) {
          .summary-full-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .summary-full-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .summary-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 20px 22px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-width: 1px;
          border-style: solid;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.22s ease;
          box-sizing: border-box;
          user-select: none;
          min-height: 176px;
        }

        .summary-card.cursor-pointer:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 26px -8px rgba(15, 23, 42, 0.12) !important;
        }

        /* Backwards-compatibility for reference cards if reused */
        .navo-ref-card {
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          padding: 16px 20px;
          min-height: 104px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          box-sizing: border-box;
          user-select: none;
        }

        .navo-ref-card.cursor-pointer:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.14), 0 3px 8px rgba(0, 0, 0, 0.06);
        }

        .navo-ref-mw {
          font-size: 1.6rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.1;
          letter-spacing: -0.3px;
        }

        .navo-ref-unit {
          font-size: 1.15rem;
          font-weight: 900;
          color: #0f172a;
          margin-left: 5px;
        }

        .navo-ref-label {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0f172a;
          margin-top: 14px;
          letter-spacing: -0.1px;
        }

        .navo-ref-links {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 14px;
        }

        .navo-ref-link-text {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0f172a;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: color 0.15s ease, text-decoration 0.15s ease;
          text-align: left;
        }

        .navo-ref-link-text:hover {
          color: #0369a1;
          text-decoration: underline;
        }

        /* Light Pastel Cards */
        .navo-gradient-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          position: relative;
          min-height: 135px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .navo-gradient-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }

        .navo-subcard {
          background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
          border: 1px solid #fde68a;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .navo-subcard:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
        }

        .navo-card-inner {
          padding: 16px 20px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .card-pink-magenta {
          background: linear-gradient(135deg, #ffe4e6 0%, #fecdd3 50%, #fda4af 100%) !important;
          border: 1px solid #f43f5e !important;
          border-left: 5px solid #e11d48 !important;
        }

        .card-green {
          background: linear-gradient(135deg, #eef2fb 0%, #c7d3ef 50%, #93a8df 100%) !important;
          border: 1px solid #40569b !important;
          border-left: 5px solid #1e2e66 !important;
        }

        .card-peach-orange {
          background: linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fdba74 100%) !important;
          border: 1px solid #fb923c !important;
          border-left: 5px solid #ea580c !important;
        }

        .card-cyan-blue {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%) !important;
          border: 1px solid #38bdf8 !important;
          border-left: 5px solid #0284c7 !important;
        }

        .card-lavender-purple {
          background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 50%, #d8b4fe 100%) !important;
          border: 1px solid #c084fc !important;
          border-left: 5px solid #9333ea !important;
        }

        .card-gold-yellow {
          background: linear-gradient(135deg, #fef9c3 0%, #fef08a 50%, #fde047 100%) !important;
          border: 1px solid #facc15 !important;
          border-left: 5px solid #ca8a04 !important;
        }

        .card-teal-ocean {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%) !important;
          border: 1px solid #38bdf8 !important;
          border-left: 5px solid #0284c7 !important;
        }

        .card-warm-gold {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fcd34d 100%) !important;
          border: 1px solid #fbbf24 !important;
          border-left: 5px solid #d97706 !important;
        }

        .navo-tag-link {
          font-size: 0.8rem;
          font-weight: 900;
          color: #0f172a;
          text-decoration: underline;
          cursor: pointer;
          letter-spacing: 0.3px;
          background: transparent;
          border: none;
          padding: 0;
          transition: color 0.2s ease;
        }

        .navo-tag-link:hover {
          color: #1e2e66;
        }

        .navo-card-mw {
          font-size: 1.85rem;
          font-weight: 900;
          color: #0f172a;
          letter-spacing: -0.4px;
          line-height: 1.1;
        }

        .navo-card-unit {
          font-size: 1.1rem;
          font-weight: 900;
          margin-left: 4px;
        }

        .navo-card-footer {
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navo-card-label {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0f172a;
        }

        .navo-link-btn {
          font-size: 0.78rem;
          font-weight: 900;
          color: #0f172a;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          padding: 4px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.95);
          cursor: pointer;
          transition: all 0.2s ease;
          user-select: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
        }

        .navo-link-btn:hover {
          background: #0f172a;
          color: #ffffff;
          border-color: #0f172a;
          transform: translateY(-1px);
        }

        .meda-dashboard-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
          min-height: 100%;
        }

        /* 1. Header Overview Bar */
        .dashboard-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0px 2px;
        }

        .dth-title {
          font-size: 1.1rem;
          font-weight: 800;
          color: #10193b;
          letter-spacing: -0.25px;
        }

        .dth-sub {
          font-size: 0.7rem;
          font-weight: 500;
          color: #64748b;
          margin-top: 1px;
        }

        .dth-right-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-export-outlined {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #334155;
          font-weight: 600;
          font-size: 0.75rem;
          padding: 6px 14px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-export-outlined:hover {
          background: #f8fafc;
          border-color: #1e2e66;
          color: #1e2e66;
          transform: translateY(-1px);
        }

        .btn-refresh-filled {
          background: #1e2e66;
          border: none;
          color: #ffffff;
          font-weight: 600;
          font-size: 0.75rem;
          padding: 6px 16px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(30, 46, 102, 0.25);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-refresh-filled:hover {
          background: #16224d;
          transform: translateY(-1px);
          box-shadow: 0 5px 15px rgba(30, 46, 102, 0.35);
        }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        /* 2. Category Tabs Scroller Card */
        .category-scroller-card {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 3px 10px;
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 13px;
          box-shadow: 0 4px 18px rgba(0,0,0,0.02);
          position: relative;
        }

        .tab-scroll-btn {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #475569;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .tab-scroll-btn:hover {
          background: #1e2e66;
          border-color: #1e2e66;
          color: #ffffff;
          box-shadow: 0 3px 10px rgba(30, 46, 102, 0.3);
          transform: scale(1.05);
        }

        .category-tabs-track {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding: 6px 6px;
          flex: 1;
          scrollbar-width: none;
        }

        .category-tabs-track::-webkit-scrollbar {
          display: none;
        }

        .cat-tab-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 5px 11px;
          border-radius: 10px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-size: 0.78rem;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          user-select: none;
        }

        .cat-tab-pill:hover {
          background: #ffffff;
          border-color: #cbd5e1;
          color: #0f172a;
          transform: translateY(-1px);
        }

        .cat-tab-pill.active {
          background: linear-gradient(135deg, #1e2e66 0%, #31478f 100%);
          border-color: #16224d;
          color: #ffffff;
          font-weight: 700;
          box-shadow: 0 2px 8px rgba(30, 46, 102, 0.22);
          transform: none;
        }

        .cat-count-badge {
          font-size: 0.7rem;
          font-weight: 800;
          padding: 1px 7px;
          border-radius: 12px;
          background: #e2e8f0;
          color: #475569;
        }

        .cat-tab-pill.active .cat-count-badge {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        /* Solar Dropdown Menu */
        .solar-dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          width: min(315px, calc(100% - 16px));
          background: #ffffff;
          border: 1.5px solid #cbd5e1;
          border-radius: 14px;
          padding: 6px;
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.14), 0 4px 10px rgba(0, 0, 0, 0.05);
          z-index: 60;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .solar-dropdown-item {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          cursor: pointer;
          text-align: left;
          transition: all 0.15s ease;
        }

        .solar-dropdown-item:hover {
          background: #f8fafc;
          border-color: #e2e8f0;
        }

        .solar-dropdown-item.active {
          background: #eef2fb;
          border-color: #c7d3ef;
        }

        .sdi-left {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .sdi-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sdi-icon.grid-icon {
          background: #ffedd5;
          color: #ea580c;
        }

        .sdi-icon.offgrid-icon {
          background: #fef9c3;
          color: #ca8a04;
        }

        .sdi-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .sdi-title {
          font-size: 0.82rem;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.2;
        }

        .sdi-sub {
          font-size: 0.68rem;
          color: #64748b;
          line-height: 1.25;
          margin-top: 2px;
        }

        .sdi-badge {
          font-size: 0.7rem;
          font-weight: 800;
          color: #1e2e66;
          background: #dbe4f6;
          padding: 2px 7px;
          border-radius: 8px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* Category Active Notice Banner */
        .category-active-notice,
        .category-active-notice.light-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 7px 14px;
          border-radius: 11px;
          border: 1.5px solid #c7d3ef;
          background: linear-gradient(135deg, #f4f7fc 0%, #eaeffa 52%, #dfe7f7 100%);
          box-shadow: none;
          margin-bottom: 0px;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .category-active-notice.light-card:hover {
          border-color: #93a8df;
          box-shadow: none;
        }

        .can-left {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .can-icon-box {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.8);
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.09);
          flex-shrink: 0;
        }

        .can-title {
          font-size: 0.94rem;
          font-weight: 800;
          color: #0f172a;
        }

        .can-sub {
          font-size: 0.78rem;
          font-weight: 500;
          color: #334155;
        }

        .can-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .can-stat-pill {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .csp-lbl {
          font-size: 0.65rem;
          font-weight: 800;
          color: #475569;
          letter-spacing: 0.5px;
        }

        .csp-val {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0f172a;
        }

        .can-divider {
          width: 1px;
          height: 28px;
          background: rgba(15, 23, 42, 0.18);
        }

        /* Executive Dark Glass Hero Card */
        .executive-hero-card {
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #1e2e66 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          padding: 14px 24px;
          text-align: center;
          box-shadow: 0 8px 25px rgba(15, 23, 42, 0.18);
          position: relative;
          overflow: hidden;
        }

        .executive-hero-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #1e2e66, #4f46e5, #0284c7);
        }

        .ehc-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.65rem;
          font-weight: 800;
          color: #93c5fd;
          background: rgba(59, 130, 246, 0.14);
          border: 1px solid rgba(147, 197, 253, 0.3);
          padding: 2px 10px;
          border-radius: 20px;
          letter-spacing: 0.8px;
          margin-bottom: 4px;
        }

        .ehc-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #60a5fa;
          box-shadow: 0 0 8px #60a5fa;
        }

        .pink-card-val {
          font-size: 1.95rem;
          font-weight: 900;
          color: #ffffff;
          line-height: 1;
          letter-spacing: -0.5px;
        }

        .pink-card-unit {
          font-size: 1.05rem;
          font-weight: 800;
          margin-left: 4px;
          color: #93c5fd;
        }

        .pink-card-lbl {
          font-size: 0.78rem;
          font-weight: 600;
          color: #cbd5e1;
          margin-top: 4px;
        }

        .dashboard-data-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          padding: 14px 18px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.02);
          position: relative;
          overflow: hidden;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 125px;
          box-sizing: border-box;
        }

        .dashboard-data-card:hover {
          transform: translateY(-2px);
          border-color: #1e2e66;
          box-shadow: 0 6px 18px rgba(30, 46, 102, 0.1);
        }

        .ddc-accent-bar {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: 4px;
          border-radius: 4px 0 0 4px;
        }

        .ddc-title {
          font-size: 0.68rem;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          line-height: 1.2;
          margin-bottom: 6px;
        }

        .ddc-val {
          font-size: 1.3rem;
          font-weight: 900;
          color: #0f172a;
          line-height: 1;
          letter-spacing: -0.3px;
        }

        .ddc-unit {
          font-size: 0.78rem;
          font-weight: 800;
          margin-left: 3px;
          color: #1e2e66;
        }

        /* Compact Card Bottom Action Footer */
        .card-bottom-action {
          margin-top: 6px;
          padding-top: 4px;
          border-top: 1px solid #f1f5f9;
          display: flex;
          justify-content: flex-end;
        }

        .card-redirect-btn {
          font-size: 0.62rem;
          font-weight: 800;
          color: #1e2e66;
          background: #eef2fb;
          padding: 2px 8px;
          border-radius: 12px;
          border: 1px solid #c7d3ef;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          user-select: none;
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .card-redirect-btn:hover {
          background: #1e2e66;
          color: #ffffff;
          border-color: #1e2e66;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(30, 46, 102, 0.22);
        }

        .pumps-group-card {
          padding: 20px;
          border-radius: 18px;
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          transition: all 0.3s ease;
        }

        .pumps-group-card:hover {
          border-color: #cbd5e1;
          box-shadow: 0 8px 24px rgba(0,0,0,0.05);
        }

        .filter-dropdown-select {
          position: relative;
        }

        .filter-dropdown-select select {
          appearance: none;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 6px 26px 6px 12px;
          font-size: 0.72rem;
          color: #475569;
          font-weight: 600;
          outline: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-dropdown-select select:hover {
          border-color: #1e2e66;
          background: #ffffff;
        }

        .dd-arrow {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .btn-apply-filter {
          background: #1e2e66;
          color: #ffffff;
          border: none;
          border-radius: 16px;
          padding: 6px 14px;
          font-size: 0.72rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-apply-filter:hover {
          background: #16224d;
          transform: translateY(-1px);
        }

        .btn-reset-link {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-size: 0.72rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-reset-link:hover { color: #0f172a; }

        /* 3. TOP 8 KPI CARDS GRID */
        .kpi-eight-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
        }

        .kpi-mini-card {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          min-height: 82px;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
        }

        .kpi-mini-card:hover {
          transform: translateY(-3px) scale(1.008);
          box-shadow: 0 8px 20px rgba(18, 28, 66, 0.06), 0 0 0 1px rgba(30, 46, 102, 0.25);
          border-color: #1e2e66;
        }

        .kmc-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 4px;
        }

        .kmc-title {
          font-size: 0.62rem;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: 0.3px;
          line-height: 1.2;
        }

        .kmc-icon-box {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .kmc-main { margin-top: 6px; }

        .kmc-val {
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: -0.3px;
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .kmc-sub {
          font-size: 0.62rem;
          font-weight: 600;
          margin-top: 1px;
        }

        /* 4. CHARTS THREE ROW GRID (UNIFORM EQUAL HEIGHT CARDS - ENLARGED) */
        .charts-three-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          align-items: stretch;
        }

        @media (max-width: 1024px) {
          .charts-three-row { grid-template-columns: 1fr; }
        }

        .chart-box-card {
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          min-height: 350px;
          height: 100%;
          box-sizing: border-box;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
        }

        .chart-box-card:hover {
          transform: translateY(-3px) scale(1.005);
          box-shadow: 0 12px 28px rgba(18, 28, 66, 0.08), 0 0 0 1px rgba(30, 46, 102, 0.25);
          border-color: #1e2e66;
        }

        .chart-box-title {
          font-size: 0.72rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.4px;
          text-transform: uppercase;
        }

        .donut-center-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 135px;
          margin: 4px 0;
        }

        .donut-sources-svg, .sunburst-svg {
          width: 130px;
          height: 130px;
          transition: transform 0.3s ease;
        }

        .donut-sources-svg:hover, .sunburst-svg:hover {
          transform: scale(1.06);
        }

        .energy-legend-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 12px;
          margin-top: 6px;
        }

        .es-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          color: #475569;
          font-weight: 600;
        }

        .es-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .svg-vbar-container {
          position: relative;
          width: 100%;
          height: 215px;
          flex: 1;
        }

        .vbar-svg, .trendline-svg, .stacked-svg {
          width: 100%;
          height: 100%;
        }

        .trendline-card-compact {
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          height: 245px;
          min-height: 245px;
          box-sizing: border-box;
          overflow: hidden;
          transition: all 0.25s ease;
        }

        .trendline-card-compact:hover {
          border-color: #1e2e66;
          box-shadow: 0 6px 20px rgba(0,0,0,0.05);
        }

        .svg-trendline-wrap-compact {
          width: 100%;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .trendline-svg-compact {
          width: 100%;
          height: 100%;
        }

        .screenshot-tooltip-box {
          position: absolute;
          top: 75px;
          left: 145px;
          background: #ffffff;
          border: 1px solid #1e2e66;
          box-shadow: 0 4px 15px rgba(30, 46, 102, 0.15);
          border-radius: 6px;
          padding: 4px 9px;
          z-index: 10;
        }

        .stb-city { font-size: 0.72rem; font-weight: 700; color: #0f172a; }
        .stb-cap { font-size: 0.68rem; color: #1e2e66; font-weight: 700; }

        .svg-trendline-wrap {
          width: 100%;
          height: 215px;
          flex: 1;
        }

        .line-legend-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          font-size: 0.72rem;
          color: #64748b;
          font-weight: 600;
          margin-top: 6px;
        }

        .lg-item { display: flex; align-items: center; gap: 5px; }
        .lg-dot { width: 7px; height: 7px; border-radius: 50%; }
        .lg-dot.green { background: #1e2e66; }
        .lg-dot.blue { background: #2563eb; }
        .lg-dot.orange { background: #d97706; }
        .lg-dot.cyan { background: #06b6d4; }

        /* Horizontal Bars Vendor Card */
        .hbar-list-container {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-top: 6px;
          flex: 1;
          justify-content: center;
        }

        .hbar-item-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .hbr-name {
          font-size: 0.72rem;
          font-weight: 600;
          color: #475569;
        }

        .hbr-bar-track {
          height: 18px;
          background: #f1f5f9;
          border-radius: 4px;
          overflow: hidden;
        }

        .hbr-bar-fill {
          height: 100%;
          background: #2563eb;
          border-radius: 4px;
          transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Treemap Tiles Card */
        .treemap-grid-box {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          grid-template-rows: 100px 100px;
          gap: 4px;
          margin-top: 6px;
          border-radius: 8px;
          overflow: hidden;
          flex: 1;
        }

        .tm-tile {
          color: #ffffff;
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          font-size: 0.72rem;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .tm-tile:hover {
          opacity: 0.92;
          transform: scale(1.02);
        }

        .tile-pune { background: #1e2e66; grid-row: 1 / 3; }
        .tile-solapur { background: #d97706; }
        .tile-aurangabad { background: #ea580c; }
        .tile-kolhapur { background: #0284c7; }
        .tile-satara { background: #4f46e5; }

        .stacked-bar-wrap {
          width: 100%;
          height: 215px;
          flex: 1;
        }

        /* Project Master Table Card */
        .project-master-table-card {
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-master-table-card:hover {
          box-shadow: 0 8px 24px rgba(8, 45, 56, 0.05);
        }

        .pmt-header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pmt-title {
          font-size: 0.8rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.4px;
        }

        .pmt-controls-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pmt-search-box {
          position: relative;
          width: 170px;
        }

        .pmt-search-icon {
          position: absolute;
          left: 8px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .pmt-search-input {
          width: 100%;
          padding: 5px 10px 5px 28px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          font-size: 0.72rem;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .pmt-search-input:focus {
          border-color: #1e2e66;
          background: #ffffff;
        }

        .master-project-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .master-project-table th {
          padding: 9px 10px;
          font-size: 0.65rem;
          font-weight: 800;
          color: #94a3b8;
          border-bottom: 1px solid #e2e8f0;
          text-transform: uppercase;
        }

        .master-project-table td {
          padding: 10px 10px;
          font-size: 0.76rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .table-row-hover {
          transition: background 0.15s ease;
        }

        .table-row-hover:hover {
          background: #f8fafc;
        }

        .proj-name-bold { color: #0f172a; }
        .vendor-text { color: #475569; }

        .source-pill {
          padding: 2px 6px;
          border-radius: 10px;
          font-size: 0.65rem;
          font-weight: 700;
        }

        .source-pill.solar { background: #dbeafe; color: #1e2e66; }
        .source-pill.wind { background: #dbeafe; color: #1e40af; }
        .source-pill.hybrid { background: #cff4fc; color: #0e7490; }
        .source-pill.biogas { background: #f3e8ff; color: #6b21a8; }

        .cap-bold { color: #0f172a; }

        .agreement-blue-pill {
          background: #dbeafe;
          color: #2563eb;
          font-weight: 700;
          font-size: 0.65rem;
          padding: 1px 6px;
          border-radius: 4px;
        }

        .status-green-pill {
          background: #eef2fb;
          color: #1e2e66;
          font-weight: 700;
          font-size: 0.65rem;
          padding: 1px 6px;
          border-radius: 10px;
        }

        .icon-act-btn:hover { color: #0f172a; }

        /* Slow spin animation for map compass */
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 12s linear infinite;
        }

        /* Mobile View Alignments & Responsive Controls */
        @media (max-width: 768px) {
          .dashboard-header-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .dh-actions {
            width: 100%;
            display: flex;
            justify-content: space-between;
            gap: 8px;
          }

          .filters-row {
            flex-wrap: wrap;
            gap: 8px;
          }

          .filter-dropdown-select {
            flex: 1 1 calc(50% - 6px);
            min-width: 130px;
          }

          .filter-dropdown-select select {
            width: 100%;
          }

          .btn-apply-filter, .btn-reset-link {
            flex: 1 1 auto;
            justify-content: center;
          }

          .kpi-eight-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
          }

          .charts-three-row {
            grid-template-columns: 1fr;
          }
        }

        /* Smooth Entrance Animation for Dashboard Pages */
        @keyframes dashboardPageFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: dashboardPageFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* 3D Gradient Cards Smooth Hover */
        .navo-gradient-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease !important;
        }

        .navo-gradient-card:hover {
          transform: translateY(-3px) scale(1.015) !important;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.22) !important;
        }

        /* Chart Cards Smooth Hover */
        .chart-box-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease !important;
        }

        .chart-box-card:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.07) !important;
        }

        /* Interactive Bar Chart Hover Effect with proper transform-box */
        svg rect {
          transform-box: fill-box;
          transform-origin: bottom;
          transition: opacity 0.2s ease, fill 0.2s ease, transform 0.2s ease !important;
        }

        svg rect:hover {
          opacity: 0.95;
          fill: #2563eb !important;
          transform: scaleY(1.04) !important;
          cursor: pointer;
        }

        /* Interactive Pie / Donut Slice Hover with proper transform-box */
        svg path {
          transform-box: fill-box;
          transform-origin: center;
          transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease !important;
        }

        svg path:hover {
          opacity: 0.92;
          transform: scale(1.03);
          filter: drop-shadow(0 4px 10px rgba(0,0,0,0.25));
          cursor: pointer;
        }

        /* Interactive Circle Data Points */
        svg circle {
          transform-box: fill-box;
          transform-origin: center;
          transition: transform 0.2s ease, fill 0.2s ease !important;
        }

        svg circle:hover {
          transform: scale(1.35);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
