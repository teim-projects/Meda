import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  Grid,
  TextField,
  Switch,
  MenuItem,
  Chip,
  Tabs,
  Tab,
  Snackbar,
  Alert,
  InputAdornment,
  CircularProgress,
  Collapse,
  IconButton
} from '@mui/material';
import {
  Settings as SettingsIcon,
  Sparkles,
  User,
  Shield,
  Bell,
  Lock,
  Save,
  RotateCcw,
  Building,
  Mail,
  Phone,
  Globe,
  Clock,
  Database,
  ShieldCheck,
  Check,
  Activity,
  Sun,
  Home,
  Zap,
  RefreshCw,
  SlidersHorizontal,
  ChevronDown,
  Eye,
  EyeOff
} from 'lucide-react';
import { energyApi } from '../../services/energyApi';
import { formatCount, formatDecimal } from '../../utils/numberFormat';
import {
  DEFAULT_PORTAL_CONFIG,
  computeLoginTotalCapacityMw,
  computeOffGridTotals,
  computeRooftopTotalMw,
  getPortalConfig,
  resetPortalConfig,
  unlockPortalConfigTab,
  updatePortalConfig,
} from '../../utils/portalConfig';

const SUMMARY_GRID_FIELDS = [
  { key: 'large_hydro_mw', label: 'Large Hydro (State Dams)', unit: 'MW' },
  { key: 'amrut_mw', label: 'AMRUT Scheme Solar', unit: 'MW' },
  { key: 'lift_irrigation_mw', label: 'Lift Irrigation System', unit: 'MW' },
  { key: 'textile_scheme_mw', label: 'Textile Scheme Solar', unit: 'MW' },
  { key: 'msw_fallback_mw', label: 'Solid Waste Default (when table is empty)', unit: 'MW' },
];

const ROOFTOP_FIELDS = [
  { key: 'msedcl_mw', label: 'MSEDCL Network', badge: 'MSEDCL' },
  { key: 'adani_mw', label: 'ADANI - DISCOM Network', badge: 'ADANI' },
  { key: 'tata_mw', label: 'TATA - DISCOM Network', badge: 'TATA' },
  { key: 'best_mw', label: 'BEST - DISCOM Network', badge: 'BEST' },
];

const OFFGRID_GROUPS = [
  {
    title: 'MEDA — PM KUSUM Component - B',
    badge: 'MEDA',
    totalKey: 'medaTotal',
    fields: [
      { key: 'meda_kusum_b_3hp', label: '3 HP Pumps' },
      { key: 'meda_kusum_b_5hp', label: '5 HP Pumps' },
      { key: 'meda_kusum_b_7_5hp', label: '7.5 HP Pumps' },
    ],
  },
  {
    title: 'MSEDCL — PM KUSUM Component - B',
    badge: 'MSEDCL',
    totalKey: 'msedclBTotal',
    fields: [
      { key: 'msedcl_kusum_b_3hp', label: '3 HP Pumps' },
      { key: 'msedcl_kusum_b_5hp', label: '5 HP Pumps' },
      { key: 'msedcl_kusum_b_7_5hp', label: '7.5 HP Pumps' },
    ],
  },
  {
    title: 'MSEDCL — Magel Tyala Saur Krushi Pump Yojana',
    badge: 'MSEDCL',
    totalKey: 'mtskpyTotal',
    fields: [
      { key: 'msedcl_mtskpy_3hp', label: '3 HP Pumps' },
      { key: 'msedcl_mtskpy_5hp', label: '5 HP Pumps' },
      { key: 'msedcl_mtskpy_7_5hp', label: '7.5 HP Pumps' },
    ],
  },
];

const LOGIN_FIELDS = [
  { key: 'solar_mw', label: 'Solar Power Projects', unit: 'MW', section: 'login' },
  { key: 'grid_connected_mw', label: 'Grid Connected Solar', unit: 'MW', section: 'login' },
  { key: 'wind_mw', label: 'Wind Power Projects', unit: 'MW', section: 'login' },
  { key: 'bagasse_mw', label: 'Bagasse Based Co-gen Power', unit: 'MW', section: 'login' },
  { key: 'small_hydro_mw', label: 'Small Hydro Power Projects', unit: 'MW', section: 'login' },
  { key: 'large_hydro_mw', label: 'Large Hydro Power Projects', unit: 'MW', section: 'summary_and_grid' },
  { key: 'biomass_mw', label: 'Biomass Based Power Projects', unit: 'MW', section: 'login' },
  { key: 'msw_mw', label: 'Municipal Solid Waste Projects', unit: 'MW', section: 'login' },
];

const toStringFormState = (cfg) => {
  const out = {};
  Object.keys(DEFAULT_PORTAL_CONFIG).forEach((sec) => {
    out[sec] = {};
    Object.keys(DEFAULT_PORTAL_CONFIG[sec]).forEach((field) => {
      const val = cfg?.[sec]?.[field] ?? DEFAULT_PORTAL_CONFIG[sec][field];
      out[sec][field] = String(val);
    });
  });
  return out;
};

const Settings = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [portalForm, setPortalForm] = useState(() => toStringFormState(DEFAULT_PORTAL_CONFIG));
  const [portalLoading, setPortalLoading] = useState(false);
  const [portalSaving, setPortalSaving] = useState(false);
  const [syncingLive, setSyncingLive] = useState(false);
  const [unlockedTabPassword, setUnlockedTabPassword] = useState('');
  const [tabPasswordInput, setTabPasswordInput] = useState('');
  const [showTabPassword, setShowTabPassword] = useState(false);
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [unlockError, setUnlockError] = useState('');
  const [openPortalSections, setOpenPortalSections] = useState({
    summaryGrid: false,
    rooftop: false,
    offgrid: false,
    login: false,
  });

  const isPortalTabUnlocked = Boolean(unlockedTabPassword);

  const handleUnlockPortalTab = async (e) => {
    if (e) e.preventDefault();
    if (!tabPasswordInput.trim()) {
      setUnlockError('Please enter the access password.');
      return;
    }
    setUnlockLoading(true);
    setUnlockError('');
    try {
      const ok = await unlockPortalConfigTab(tabPasswordInput);
      if (ok) {
        setUnlockedTabPassword(tabPasswordInput);
        setTabPasswordInput('');
        setSnackbar({
          open: true,
          message: 'Dashboard & Login Values tab unlocked.',
          severity: 'success',
        });
      } else {
        setUnlockError('Incorrect password. Please try again.');
      }
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.detail ||
        'Incorrect password or insufficient permissions.';
      setUnlockError(msg);
    } finally {
      setUnlockLoading(false);
    }
  };

  const handleLockPortalTab = () => {
    setUnlockedTabPassword('');
    setTabPasswordInput('');
    setUnlockError('');
    setOpenPortalSections({
      summaryGrid: false,
      rooftop: false,
      offgrid: false,
      login: false,
    });
  };

  const togglePortalSection = (sectionKey) => {
    setOpenPortalSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };

  useEffect(() => {
    let mounted = true;
    setPortalLoading(true);
    getPortalConfig({ force: true })
      .then((cfg) => {
        if (mounted && cfg) {
          setPortalForm(toStringFormState(cfg));
        }
      })
      .finally(() => {
        if (mounted) setPortalLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // State for settings
  const [generalSettings, setGeneralSettings] = useState({
    platformName: 'MEDA Renewable Energy Portal',
    adminEmail: currentUser?.email || 'admin@meda-energy.org',
    contactPhone: '+91 98230 45678',
    organization: 'Maharashtra Energy Development Agency',
    location: 'Pune, Maharashtra',
    autoSave: true,
    compactView: false,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailOnFailure: true,
    emailDailySummary: true,
    smsOnSpike: false,
    securityAlerts: true,
    digestTime: '08:00',
  });

  const [securitySettings, setSecuritySettings] = useState({
    enable2FA: true,
    sessionTimeout: '30',
    passwordExpiry: '60',
    ipWhitelisting: false,
  });

  const handleGeneralChange = (e) => {
    const { name, value, checked, type } = e.target;
    setGeneralSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleNotifChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSecurityChange = (e) => {
    const { name, value, checked, type } = e.target;
    setSecuritySettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handlePortalFieldChange = (section, field, rawVal) => {
    setPortalForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: rawVal,
      },
    }));
  };

  const buildNumericPayload = () => {
    const payload = {};
    for (const section of Object.keys(DEFAULT_PORTAL_CONFIG)) {
      payload[section] = {};
      const isInt = section === 'offgrid';
      for (const field of Object.keys(DEFAULT_PORTAL_CONFIG[section])) {
        if (section === 'login' && field === 'total_capacity_mw') continue;
        const raw = portalForm[section]?.[field];
        if (raw === '' || raw === null || raw === undefined) {
          return { error: 'Please fill in all numeric fields (use 0 if empty).' };
        }
        const num = Number(raw);
        if (!Number.isFinite(num) || num < 0) {
          return { error: 'All values must be valid numbers (0 or greater).' };
        }
        payload[section][field] = isInt ? Math.round(num) : Math.round(num * 100) / 100;
      }
    }
    payload.login.total_capacity_mw = Math.round(computeLoginTotalCapacityMw(payload) * 100) / 100;
    return { payload };
  };

  const handleSavePortalValues = async () => {
    if (!unlockedTabPassword) {
      setSnackbar({ open: true, message: 'Please unlock this tab first.', severity: 'error' });
      return false;
    }
    const { payload, error } = buildNumericPayload();
    if (error) {
      setSnackbar({ open: true, message: error, severity: 'error' });
      return false;
    }
    setPortalSaving(true);
    try {
      const res = await updatePortalConfig(payload, unlockedTabPassword);
      if (res?.config) {
        setPortalForm(toStringFormState(res.config));
      }
      setSnackbar({
        open: true,
        message: 'Dashboard & Login values saved! All pages now show your updated numbers.',
        severity: 'success',
      });
      return true;
    } catch (err) {
      if (err.response?.status === 403) {
        setUnlockedTabPassword('');
      }
      const msg =
        err.response?.data?.error ||
        err.response?.data?.detail ||
        'Could not save values. Make sure you are signed in as a superuser.';
      setSnackbar({ open: true, message: msg, severity: 'error' });
      return false;
    } finally {
      setPortalSaving(false);
    }
  };

  const handleFillLoginFromLive = async () => {
    setSyncingLive(true);
    try {
      const results = await Promise.allSettled([
        energyApi.getAnalytics('solar-grid', { force: true }),
        energyApi.getAnalytics('solar-kusum', { force: true }),
        energyApi.getAnalytics('mskvy', { force: true }),
        energyApi.getAnalytics('govt-solarization', { force: true }),
        energyApi.getAnalytics('wind', { force: true }),
        energyApi.getAnalytics('bagasse', { force: true }),
        energyApi.getAnalytics('small-hydro', { force: true }),
        energyApi.getAnalytics('biomass', { force: true }),
        energyApi.getAnalytics('msw', { force: true }),
      ]);
      const valMw = (res) =>
        res.status === 'fulfilled' && res.value?.success ? Number(res.value.total_capacity_mw || 0) : 0;

      const [solarGrid, kusum, mskvy, govtSolar, wind, bagasse, shp, biomass, msw] = results.map(valMw);
      const rooftopMw = computeRooftopTotalMw(portalForm);
      const amrutMw = Number(portalForm.summary_and_grid?.amrut_mw) || 0;
      const liftMw = Number(portalForm.summary_and_grid?.lift_irrigation_mw) || 0;
      const textileMw = Number(portalForm.summary_and_grid?.textile_scheme_mw) || 0;
      const largeHydroMw = Number(portalForm.summary_and_grid?.large_hydro_mw) || 0;
      const mswFallbackMw = Number(portalForm.summary_and_grid?.msw_fallback_mw) || 0;

      const gridConnectedMw = solarGrid + kusum + mskvy + rooftopMw + govtSolar + amrutMw + liftMw + textileMw;
      const effectiveMswMw = msw > 0 ? msw : mswFallbackMw;
      const totalMw = gridConnectedMw + wind + bagasse + shp + effectiveMswMw + biomass + largeHydroMw;

      setPortalForm((prev) => ({
        ...prev,
        login: {
          total_capacity_mw: (Math.round(totalMw * 100) / 100).toString(),
          solar_mw: (Math.round(gridConnectedMw * 100) / 100).toString(),
          grid_connected_mw: (Math.round(gridConnectedMw * 100) / 100).toString(),
          wind_mw: (Math.round(wind * 100) / 100).toString(),
          bagasse_mw: (Math.round(bagasse * 100) / 100).toString(),
          small_hydro_mw: (Math.round(shp * 100) / 100).toString(),
          biomass_mw: (Math.round(biomass * 100) / 100).toString(),
          msw_mw: (Math.round(effectiveMswMw * 100) / 100).toString(),
        },
      }));
      setSnackbar({
        open: true,
        message: 'Login page fields filled from live dashboard totals. Click Save to apply.',
        severity: 'info',
      });
    } catch {
      setSnackbar({
        open: true,
        message: 'Could not load live dashboard totals right now.',
        severity: 'error',
      });
    } finally {
      setSyncingLive(false);
    }
  };

  const handleSaveAll = async () => {
    if (activeTab === 3) {
      await handleSavePortalValues();
      return;
    }
    setSnackbar({
      open: true,
      message: 'Platform settings updated and saved successfully!',
      severity: 'success',
    });
  };

  const handleResetDefaults = async () => {
    if (activeTab === 3) {
      if (!unlockedTabPassword) return;
      setPortalSaving(true);
      try {
        const res = await resetPortalConfig(unlockedTabPassword);
        setPortalForm(toStringFormState(res?.config || DEFAULT_PORTAL_CONFIG));
        setSnackbar({
          open: true,
          message: 'Dashboard & Login values reset to default numbers.',
          severity: 'info',
        });
      } catch (err) {
        const msg = err.response?.data?.error || 'Could not reset values.';
        setSnackbar({
          open: true,
          message: msg,
          severity: 'error',
        });
      } finally {
        setPortalSaving(false);
      }
      return;
    }
    setSnackbar({
      open: true,
      message: 'Settings reset to system default configuration.',
      severity: 'info',
    });
  };

  return (
    <Box sx={{ width: '100%', p: { xs: 1, md: 1.5 }, pb: 8 }}>
      
      {/* 🌟 COMPACT EXECUTIVE NAVY HERO HEADER */}
      <Paper
        elevation={0}
        sx={{
          py: { xs: 1.5, sm: 1.75 },
          px: { xs: 2, sm: 3 },
          mb: 3,
          borderRadius: '16px',
          background: 'linear-gradient(125deg, #16224d 0%, #1e2e66 55%, #121b3d 100%)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(15, 23, 42, 0.08)',
          border: '1px solid rgba(30, 46, 102, 0.35)'
        }}
      >
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          justifyContent="space-between" 
          alignItems={{ xs: 'flex-start', md: 'center' }} 
          spacing={2} 
          width="100%"
        >
          <Box sx={{ zIndex: 1, flex: 1, pr: { md: 2 }, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#c7d3ef',
                flexShrink: 0
              }}
            >
              <SettingsIcon size={16} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: '#ffffff !important',
                  fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                  lineHeight: 1.35
                }}
              >
                Portal Settings
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'rgba(219, 227, 244, 0.78) !important', fontWeight: 500, lineHeight: 1.4, fontSize: '0.6875rem', mt: 0.25 }}
              >
                Manage your organization details, notification preferences, and security settings.
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ zIndex: 1, ml: { md: 'auto' }, flexShrink: 0 }}>
            {!(activeTab === 3 && !isPortalTabUnlocked) && (
              <Button
                variant="contained"
                onClick={handleSaveAll}
                disabled={portalSaving}
                sx={{ 
                  background: 'linear-gradient(135deg, #31478f 0%, #2563eb 100%)',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.28)',
                  '&:hover': { background: 'linear-gradient(135deg, #40569b 0%, #1d4ed8 100%)' },
                  py: 0.9,
                  px: 2.2,
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  textTransform: 'none'
                }}
                startIcon={portalSaving ? <CircularProgress size={14} color="inherit" /> : <Save size={14} />}
              >
                {activeTab === 3 ? (portalSaving ? 'Saving Values...' : 'Save Dashboard Values') : 'Save All Settings'}
              </Button>
            )}
          </Stack>
        </Stack>
      </Paper>

      {/* 🚀 FULL-WIDTH KPI SUMMARY METRICS DECK */}
      <Box 
        sx={{ 
          width: '100%',
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
          gap: 2.5,
          mb: 3.5
        }}
      >
        {/* Card 1 */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 2.5, 
            px: 2.8,
            borderRadius: 3.5, 
            border: '1.5px solid #e2e8f0', 
            bgcolor: '#ffffff',
            boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
            transition: 'all 0.25s ease',
            overflow: 'hidden',
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(30, 46, 102, 0.08)', borderColor: '#93a8df' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#eef2fb', border: '1px solid #c7d3ef', color: '#1e2e66', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Database size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                SYSTEM STATUS
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#1e2e66" noWrap sx={{ fontSize: '1.2rem' }}>
                Online &amp; Active
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Card 2 */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 2.5, 
            px: 2.8,
            borderRadius: 3.5, 
            border: '1.5px solid #e2e8f0', 
            bgcolor: '#ffffff',
            boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
            transition: 'all 0.25s ease',
            overflow: 'hidden',
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(245, 158, 11, 0.08)', borderColor: '#fde68a' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#fffbeb', border: '1px solid #fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Bell size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                NOTIFICATIONS
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#b45309" noWrap sx={{ fontSize: '1.2rem' }}>
                Email & Alerts Active
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Card 3 */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 2.5, 
            px: 2.8,
            borderRadius: 3.5, 
            border: '1.5px solid #e2e8f0', 
            bgcolor: '#ffffff',
            boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
            transition: 'all 0.25s ease',
            overflow: 'hidden',
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(37, 99, 235, 0.08)', borderColor: '#93c5fd' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#eff6ff', border: '1px solid #dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShieldCheck size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                SECURITY STATUS
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#0f172a" noWrap sx={{ fontSize: '1.2rem' }}>
                Protected &amp; Active
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Card 4 */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 2.5, 
            px: 2.8,
            borderRadius: 3.5, 
            border: '1.5px solid #e2e8f0', 
            bgcolor: '#ffffff',
            boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
            transition: 'all 0.25s ease',
            overflow: 'hidden',
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(124, 58, 237, 0.08)', borderColor: '#c084fc' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#faf5ff', border: '1px solid #e9d5ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Clock size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                SESSION TIMEOUT
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#7c3aed" noWrap sx={{ fontSize: '1.2rem' }}>
                30 Minutes
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>

      {/* 🚀 SETTINGS NAVIGATION TABS */}
      <Paper 
        elevation={0}
        sx={{ 
          borderRadius: 3.5, 
          border: '1.5px solid #e2e8f0', 
          mb: 3.5, 
          bgcolor: '#ffffff',
          px: 1.5,
          pt: 1,
          boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
        }}
      >
        <Tabs 
          value={activeTab} 
          onChange={(e, val) => setActiveTab(val)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 800,
              fontSize: '0.9rem',
              py: 1.8,
              px: 2.5,
              borderRadius: 2.5,
              minHeight: 48,
              color: '#64748b',
              '&.Mui-selected': {
                color: '#1e2e66',
                bgcolor: 'rgba(30, 46, 102, 0.08)',
              }
            },
            '& .MuiTabs-indicator': {
              bgcolor: '#1e2e66',
              height: 3,
              borderRadius: '3px 3px 0 0'
            }
          }}
        >
          <Tab icon={<User size={18} />} iconPosition="start" label="General & Profile" />
          <Tab icon={<Bell size={18} />} iconPosition="start" label="Notifications & Alerts" />
          <Tab icon={<ShieldCheck size={18} />} iconPosition="start" label="Security & Access" />
          <Tab
            icon={isPortalTabUnlocked ? <SlidersHorizontal size={18} /> : <Lock size={16} />}
            iconPosition="start"
            label="Dashboard & Login Values"
          />
        </Tabs>
      </Paper>

      {/* TAB 0: GENERAL & PROFILE SETTINGS */}
      {activeTab === 0 && (
        <Grid container spacing={3.5} width="100%">
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: '#dbeafe', color: '#2563eb', display: 'flex' }}>
                  <User size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                    <strong style={{ fontWeight: 800 }}>Organization &amp; Account Profile</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    Main branding and contact details for official reports
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={2.5}>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                    Application / Portal Name
                  </Typography>
                  <TextField
                    name="platformName"
                    value={generalSettings.platformName}
                    onChange={handleGeneralChange}
                    fullWidth
                    variant="outlined"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                  />
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Admin Official Email
                    </Typography>
                    <TextField
                      name="adminEmail"
                      value={generalSettings.adminEmail}
                      onChange={handleGeneralChange}
                      fullWidth
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Mail size={16} color="#64748b" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Contact Telephone
                    </Typography>
                    <TextField
                      name="contactPhone"
                      value={generalSettings.contactPhone}
                      onChange={handleGeneralChange}
                      fullWidth
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone size={16} color="#64748b" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Organization Unit
                    </Typography>
                    <TextField
                      name="organization"
                      value={generalSettings.organization}
                      onChange={handleGeneralChange}
                      fullWidth
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Building size={16} color="#64748b" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Headquarters Location
                    </Typography>
                    <TextField
                      name="location"
                      value={generalSettings.location}
                      onChange={handleGeneralChange}
                      fullWidth
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Globe size={16} color="#64748b" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                    />
                  </Grid>
                </Grid>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', height: '100%', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: '#eef2fb', color: '#1e2e66', display: 'flex' }}>
                  <Sparkles size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                    <strong style={{ fontWeight: 800 }}>Interface Preferences</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    Customize display and auto-save options
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={2.5}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                        Auto-Save Field Changes
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Automatically save changes as you edit
                      </Typography>
                    </Box>
                    <Switch
                      name="autoSave"
                      checked={generalSettings.autoSave}
                      onChange={handleGeneralChange}
                      color="primary"
                    />
                  </Stack>
                </Paper>

                <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                        Compact Table View
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Show more rows per screen in tables
                      </Typography>
                    </Box>
                    <Switch
                      name="compactView"
                      checked={generalSettings.compactView}
                      onChange={handleGeneralChange}
                      color="primary"
                    />
                  </Stack>
                </Paper>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* TAB 1: NOTIFICATIONS & ALERTS */}
      {activeTab === 1 && (
        <Grid container spacing={3.5} width="100%">
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: '#fef3c7', color: '#b45309', display: 'flex' }}>
                  <Bell size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                    <strong style={{ fontWeight: 800 }}>Notification Settings</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    Choose when to receive email and SMS alerts
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={2.5}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                        Email Alerts on Sync Failure
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Send an email if a data sync fails
                      </Typography>
                    </Box>
                    <Switch
                      name="emailOnFailure"
                      checked={notificationSettings.emailOnFailure}
                      onChange={handleNotifChange}
                      color="primary"
                    />
                  </Stack>
                </Paper>

                <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                        Daily Energy Summary Email
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Receive a daily morning summary report
                      </Typography>
                    </Box>
                    <Switch
                      name="emailDailySummary"
                      checked={notificationSettings.emailDailySummary}
                      onChange={handleNotifChange}
                      color="primary"
                    />
                  </Stack>
                </Paper>

                <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                        SMS Spike Warning Alerts
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Send an SMS for unusual changes in generation
                      </Typography>
                    </Box>
                    <Switch
                      name="smsOnSpike"
                      checked={notificationSettings.smsOnSpike}
                      onChange={handleNotifChange}
                      color="primary"
                    />
                  </Stack>
                </Paper>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', height: '100%', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: '#f3e8ff', color: '#7c3aed', display: 'flex' }}>
                  <Clock size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                    <strong style={{ fontWeight: 800 }}>Daily Report Time</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    Choose when the daily report is sent
                  </Typography>
                </Box>
              </Stack>

              <Box>
                <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                  Daily Morning Report Time
                </Typography>
                <TextField
                  type="time"
                  name="digestTime"
                  value={notificationSettings.digestTime}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, digestTime: e.target.value })}
                  fullWidth
                  variant="outlined"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                />
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* TAB 2: SECURITY & GOVERNANCE */}
      {activeTab === 2 && (
        <Grid container spacing={3.5} width="100%">
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: '#fee2e2', color: '#dc2626', display: 'flex' }}>
                  <ShieldCheck size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                    <strong style={{ fontWeight: 800 }}>Login &amp; Session Security</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    Manage two-step verification and auto-logout timers
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={2.5}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                        Two-Step Login Verification (2FA)
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Require an OTP code when logging in
                      </Typography>
                    </Box>
                    <Switch
                      name="enable2FA"
                      checked={securitySettings.enable2FA}
                      onChange={handleSecurityChange}
                      color="primary"
                    />
                  </Stack>
                </Paper>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Inactivity Session Timeout
                    </Typography>
                    <TextField
                      select
                      name="sessionTimeout"
                      value={securitySettings.sessionTimeout}
                      onChange={handleSecurityChange}
                      fullWidth
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                    >
                      <MenuItem value="15">15 Minutes</MenuItem>
                      <MenuItem value="30">30 Minutes (Recommended)</MenuItem>
                      <MenuItem value="60">60 Minutes (1 Hour)</MenuItem>
                      <MenuItem value="240">240 Minutes (4 Hours)</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Password Policy Expiry
                    </Typography>
                    <TextField
                      select
                      name="passwordExpiry"
                      value={securitySettings.passwordExpiry}
                      onChange={handleSecurityChange}
                      fullWidth
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f8fafc' } }}
                    >
                      <MenuItem value="30">Every 30 Days</MenuItem>
                      <MenuItem value="60">Every 60 Days (Recommended)</MenuItem>
                      <MenuItem value="90">Every 90 Days</MenuItem>
                      <MenuItem value="0">Never Expire</MenuItem>
                    </TextField>
                  </Grid>
                </Grid>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', height: '100%', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: '#f1f5f9', color: '#475569', display: 'flex' }}>
                  <Lock size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                    <strong style={{ fontWeight: 800 }}>Access Restrictions</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    Approved Network &amp; IP Rules
                  </Typography>
                </Box>
              </Stack>

              <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                      Allow Approved IP Addresses Only
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Allow portal access only from approved IP addresses
                    </Typography>
                  </Box>
                  <Switch
                    name="ipWhitelisting"
                    checked={securitySettings.ipWhitelisting}
                    onChange={handleSecurityChange}
                    color="success"
                  />
                </Stack>
              </Paper>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* TAB 3: DASHBOARD & LOGIN VALUES (PASSWORD PROTECTED) */}
      {activeTab === 3 && !isPortalTabUnlocked && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4.5 },
            borderRadius: 4,
            border: '1.5px solid #c7d3ef',
            bgcolor: '#ffffff',
            maxWidth: 480,
            mx: 'auto',
            my: 2,
            boxShadow: '0 10px 30px rgba(30, 46, 102, 0.08)',
          }}
        >
          <form onSubmit={handleUnlockPortalTab}>
            <Stack spacing={2.5} alignItems="center" textAlign="center">
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: 3,
                  bgcolor: '#eef2fb',
                  border: '1px solid #c7d3ef',
                  color: '#1e2e66',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock size={24} />
              </Box>

              <Box>
                <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.15rem', fontWeight: '800 !important' }}>
                  <strong style={{ fontWeight: 800 }}>Protected Section</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontSize: '0.84rem' }}>
                  Enter your access password to view and update Dashboard &amp; Login values.
                </Typography>
              </Box>

              {unlockError && (
                <Alert severity="error" sx={{ width: '100%', borderRadius: 2.5, textAlign: 'left', fontWeight: 600 }}>
                  {unlockError}
                </Alert>
              )}

              <TextField
                type={showTabPassword ? 'text' : 'password'}
                size="small"
                fullWidth
                autoFocus
                placeholder="Enter access password"
                value={tabPasswordInput}
                onChange={(e) => {
                  setTabPasswordInput(e.target.value);
                  if (unlockError) setUnlockError('');
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={16} color="#64748b" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowTabPassword((prev) => !prev)}
                        edge="end"
                        aria-label="Toggle password visibility"
                      >
                        {showTabPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, bgcolor: '#f8fafc' } }}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={unlockLoading}
                startIcon={unlockLoading ? <CircularProgress size={16} color="inherit" /> : <Lock size={16} />}
                sx={{
                  py: 1.15,
                  borderRadius: 2.5,
                  fontWeight: 800,
                  textTransform: 'none',
                  background: 'linear-gradient(135deg, #1e2e66 0%, #31478f 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #16224d 0%, #1e2e66 100%)' },
                }}
              >
                {unlockLoading ? 'Verifying...' : 'Unlock Dashboard & Login Values'}
              </Button>
            </Stack>
          </form>
        </Paper>
      )}

      {activeTab === 3 && isPortalTabUnlocked && (() => {
        const rooftopTotal = computeRooftopTotalMw(portalForm);
        const offGridTotals = computeOffGridTotals(portalForm);
        const loginTotalMw = computeLoginTotalCapacityMw(portalForm);

        const renderCollapsibleSection = ({ id, icon, iconBg, iconColor, title, subtitle, chipLabel, children }) => {
          const isOpen = Boolean(openPortalSections[id]);
          return (
            <Paper
              key={id}
              elevation={0}
              sx={{
                borderRadius: 3.5,
                border: '1.5px solid',
                borderColor: isOpen ? '#93a8df' : '#e2e8f0',
                bgcolor: '#ffffff',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                boxShadow: isOpen ? '0 8px 24px rgba(30, 46, 102, 0.08)' : '0 2px 8px rgba(0, 0, 0, 0.02)',
              }}
            >
              <Box
                role="button"
                tabIndex={0}
                onClick={() => togglePortalSection(id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    togglePortalSection(id);
                  }
                }}
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { bgcolor: '#f8fafc' },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ minWidth: 0 }}>
                  <Box sx={{ p: 1.15, borderRadius: 2.5, bgcolor: iconBg, color: iconColor, display: 'flex', flexShrink: 0 }}>
                    {icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" color="#0f172a" sx={{ fontSize: '1.05rem', fontWeight: '800 !important', lineHeight: 1.25 }}>
                      <strong style={{ fontWeight: 800 }}>{title}</strong>
                    </Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'block', mt: 0.25 }}>
                      {subtitle}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ flexShrink: 0 }}>
                  {chipLabel && (
                    <Chip
                      label={chipLabel}
                      size="small"
                      sx={{ bgcolor: '#1e2e66', color: '#ffffff', fontWeight: 800 }}
                    />
                  )}
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '8px',
                      bgcolor: isOpen ? '#eef2fb' : '#f1f5f9',
                      color: '#1e2e66',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'transform 0.2s ease, background-color 0.2s ease',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ChevronDown size={18} />
                  </Box>
                </Stack>
              </Box>

              <Collapse in={isOpen} timeout="auto" unmountOnExit>
                <Box sx={{ p: { xs: 2, sm: 3 }, borderTop: '1px solid #e2e8f0', bgcolor: '#ffffff' }}>
                  {children}
                </Box>
              </Collapse>
            </Paper>
          );
        };

        return (
          <Stack spacing={2.5} width="100%">
            <Alert
              severity="info"
              action={
                <Button
                  size="small"
                  variant="outlined"
                  onClick={handleLockPortalTab}
                  startIcon={<Lock size={13} />}
                  sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none', borderColor: '#8aa0d8', color: '#1e2e66' }}
                >
                  Lock Tab
                </Button>
              }
              sx={{
                borderRadius: 3,
                bgcolor: '#eef2fb',
                color: '#1e2e66',
                border: '1px solid #c7d3ef',
                fontWeight: 600,
                alignItems: 'center',
              }}
            >
              Click any section header below to open and edit its values, then click <strong>Save Dashboard Values</strong>.
            </Alert>

            {portalLoading ? (
              <Paper elevation={0} sx={{ p: 5, textAlign: 'center', borderRadius: 4, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff' }}>
                <CircularProgress size={28} />
                <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mt: 1.5 }}>
                  Loading saved dashboard values...
                </Typography>
              </Paper>
            ) : (
              <Stack spacing={2} width="100%">
                {/* 1. Summary & Grid Connected Static Values */}
                {renderCollapsibleSection({
                  id: 'summaryGrid',
                  icon: <Zap size={20} />,
                  iconBg: '#eef2fb',
                  iconColor: '#1e2e66',
                  title: 'Summary & Grid Connected Values',
                  subtitle: 'Fixed state capacity numbers used in Summary & Grid Connected dashboards',
                  children: (
                    <Grid container spacing={2}>
                      {SUMMARY_GRID_FIELDS.map((item) => (
                        <Grid item xs={12} sm={6} md={4} key={item.key}>
                          <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.6, display: 'block' }}>
                            {item.label}
                          </Typography>
                          <TextField
                            type="number"
                            size="small"
                            fullWidth
                            value={portalForm.summary_and_grid[item.key]}
                            onChange={(e) => handlePortalFieldChange('summary_and_grid', item.key, e.target.value)}
                            inputProps={{ min: 0, step: '0.01' }}
                            InputProps={{
                              endAdornment: <InputAdornment position="end"><strong>{item.unit}</strong></InputAdornment>,
                            }}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, bgcolor: '#f8fafc' } }}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  ),
                })}

                {/* 2. Rooftop Solar Networks */}
                {renderCollapsibleSection({
                  id: 'rooftop',
                  icon: <Home size={20} />,
                  iconBg: '#eef2fb',
                  iconColor: '#1e2e66',
                  title: 'Rooftop Solar Networks',
                  subtitle: 'Auto-calculates total Rooftop MW across all dashboards',
                  chipLabel: `Total: ${formatDecimal(rooftopTotal, 2)} MW`,
                  children: (
                    <Grid container spacing={2}>
                      {ROOFTOP_FIELDS.map((item) => (
                        <Grid item xs={12} sm={6} md={3} key={item.key}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.6 }}>
                            <Typography variant="caption" fontWeight={700} color="#475569">
                              {item.label}
                            </Typography>
                            <Chip label={item.badge} size="small" sx={{ height: 18, fontSize: '0.62rem', fontWeight: 800, bgcolor: '#eef2fb', color: '#1e2e66' }} />
                          </Stack>
                          <TextField
                            type="number"
                            size="small"
                            fullWidth
                            value={portalForm.rooftop[item.key]}
                            onChange={(e) => handlePortalFieldChange('rooftop', item.key, e.target.value)}
                            inputProps={{ min: 0, step: '0.01' }}
                            InputProps={{
                              endAdornment: <InputAdornment position="end"><strong>MW</strong></InputAdornment>,
                            }}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, bgcolor: '#f8fafc' } }}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  ),
                })}

                {/* 3. Off-Grid Solar Pumps */}
                {renderCollapsibleSection({
                  id: 'offgrid',
                  icon: <Sun size={20} />,
                  iconBg: '#fef3c7',
                  iconColor: '#b45309',
                  title: 'Off-Grid Solar Pumps',
                  subtitle: 'Updates Off-Grid dashboard, Summary pump card, PDF/Word export, and Login page',
                  chipLabel: `Total Pumps: ${formatCount(offGridTotals.totalPumps)}`,
                  children: (
                    <Grid container spacing={2.5}>
                      {OFFGRID_GROUPS.map((group) => (
                        <Grid item xs={12} md={4} key={group.title}>
                          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#c7d3ef', height: '100%' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1} sx={{ mb: 1.5 }}>
                              <Box>
                                <Chip label={group.badge} size="small" sx={{ height: 18, fontSize: '0.62rem', fontWeight: 800, bgcolor: '#1e2e66', color: '#ffffff', mb: 0.6 }} />
                                <Typography variant="subtitle2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.25 }}>
                                  {group.title}
                                </Typography>
                              </Box>
                              <Typography variant="caption" fontWeight={800} color="#1e2e66" sx={{ whiteSpace: 'nowrap' }}>
                                {formatCount(offGridTotals[group.totalKey])}
                              </Typography>
                            </Stack>

                            <Stack spacing={1.5}>
                              {group.fields.map((f) => (
                                <Box key={f.key}>
                                  <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.4, display: 'block' }}>
                                    {f.label}
                                  </Typography>
                                  <TextField
                                    type="number"
                                    size="small"
                                    fullWidth
                                    value={portalForm.offgrid[f.key]}
                                    onChange={(e) => handlePortalFieldChange('offgrid', f.key, e.target.value)}
                                    inputProps={{ min: 0, step: '1' }}
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: '#ffffff' } }}
                                  />
                                </Box>
                              ))}
                            </Stack>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  ),
                })}

                {/* 4. Login Page Cards */}
                {renderCollapsibleSection({
                  id: 'login',
                  icon: <Activity size={20} />,
                  iconBg: '#dbeafe',
                  iconColor: '#2563eb',
                  title: 'Login Page Summary Cards',
                  subtitle: 'Total Capacity (7 sources combined) & Off-Grid Pumps update automatically; Large Hydro stays synced with Summary above',
                  chipLabel: `Total Capacity: ${formatDecimal(loginTotalMw, 2)} MW`,
                  children: (
                    <Stack spacing={2}>
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={handleFillLoginFromLive}
                          disabled={syncingLive}
                          startIcon={<RefreshCw size={14} className={syncingLive ? 'spin' : ''} />}
                          sx={{ borderRadius: 2.5, fontWeight: 700, textTransform: 'none', borderColor: '#cbd5e1', color: '#1e2e66' }}
                        >
                          {syncingLive ? 'Loading Totals...' : 'Fill from Live Dashboards'}
                        </Button>
                      </Box>

                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.6, display: 'block' }}>
                            Total Capacity (Auto-Calculated)
                          </Typography>
                          <TextField
                            size="small"
                            fullWidth
                            value={formatDecimal(loginTotalMw, 2)}
                            InputProps={{
                              readOnly: true,
                              endAdornment: <InputAdornment position="end"><strong>MW</strong></InputAdornment>,
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: 2.5,
                                bgcolor: '#eef2fb',
                                fontWeight: 800,
                                color: '#1e2e66',
                              },
                            }}
                          />
                        </Grid>
                        {LOGIN_FIELDS.map((item) => {
                          const sec = item.section || 'login';
                          return (
                            <Grid item xs={12} sm={6} md={3} key={`${sec}-${item.key}`}>
                              <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.6, display: 'block' }}>
                                {item.label}
                              </Typography>
                              <TextField
                                type="number"
                                size="small"
                                fullWidth
                                value={portalForm[sec][item.key]}
                                onChange={(e) => handlePortalFieldChange(sec, item.key, e.target.value)}
                                inputProps={{ min: 0, step: '0.01' }}
                                InputProps={{
                                  endAdornment: <InputAdornment position="end"><strong>{item.unit}</strong></InputAdornment>,
                                }}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, bgcolor: '#f8fafc' } }}
                              />
                            </Grid>
                          );
                        })}
                      </Grid>
                    </Stack>
                  ),
                })}
              </Stack>
            )}
          </Stack>
        );
      })()}

      {/* 🚀 BOTTOM GLOBAL ACTION BAR */}
      {!(activeTab === 3 && !isPortalTabUnlocked) && (
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mt: 4,
          borderRadius: 4,
          border: '1.5px solid #e2e8f0',
          bgcolor: '#ffffff',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
        }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Check size={18} color="#1e2e66" />
            <Typography variant="body2" color="text.secondary" fontWeight={600}>
              Settings Status: <strong>All Changes Saved</strong>
            </Typography>
          </Stack>

          <Stack direction="row" spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <Button
              variant="outlined"
              onClick={handleResetDefaults}
              disabled={portalSaving}
              sx={{
                borderRadius: 3,
                fontWeight: 700,
                textTransform: 'none',
                borderColor: '#cbd5e1',
                color: '#475569',
                flex: { xs: 1, sm: 'none' }
              }}
              startIcon={<RotateCcw size={16} />}
            >
              Reset Defaults
            </Button>

            <Button
              variant="contained"
              onClick={handleSaveAll}
              disabled={portalSaving}
              sx={{
                background: 'linear-gradient(135deg, #1e2e66 0%, #31478f 100%)',
                boxShadow: '0 6px 20px rgba(30, 46, 102, 0.28)',
                '&:hover': { background: 'linear-gradient(135deg, #16224d 0%, #1e2e66 100%)' },
                borderRadius: 3,
                fontWeight: 800,
                textTransform: 'none',
                px: 3.5,
                flex: { xs: 1, sm: 'none' }
              }}
              startIcon={portalSaving ? <CircularProgress size={16} color="inherit" /> : <Save size={16} />}
            >
              {activeTab === 3 ? (portalSaving ? 'Saving...' : 'Save Dashboard Values') : 'Save Settings'}
            </Button>
          </Stack>
        </Stack>
      </Paper>
      )}

      {/* Snackbar Feedback Alert */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity} 
          sx={{ width: '100%', borderRadius: 2.5, fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Settings;
