import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  LinearProgress,
  Alert,
  CircularProgress,
  Snackbar,
  MenuItem,
  TextField,
  Chip,
  Stack
} from '@mui/material';
import { 
  DownloadCloud, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Database, 
  Calendar, 
  Filter, 
  Sparkles, 
  Check, 
  Layers, 
  ArrowRight, 
  RefreshCw, 
  Zap, 
  Activity, 
  ShieldCheck,
  SunMedium,
  ExternalLink,
  Table
} from 'lucide-react';
import { medaApi } from '../../services/medaApi';

const MONTHS = [
  { val: '01', label: 'Jan (01)' },
  { val: '02', label: 'Feb (02)' },
  { val: '03', label: 'Mar (03)' },
  { val: '04', label: 'Apr (04)' },
  { val: '05', label: 'May (05)' },
  { val: '06', label: 'Jun (06)' },
  { val: '07', label: 'Jul (07)' },
  { val: '08', label: 'Aug (08)' },
  { val: '09', label: 'Sep (09)' },
  { val: '10', label: 'Oct (10)' },
  { val: '11', label: 'Nov (11)' },
  { val: '12', label: 'Dec (12)' },
];

const currentYearNum = new Date().getFullYear();
const YEARS = Array.from({ length: 2030 - 2015 + 1 }, (_, i) => String(2015 + i));

const MedaFetch = () => {
  const navigate = useNavigate();

  // API Selection: 'MEDA' or 'KUSUM'
  const [selectedApi, setSelectedApi] = useState('MEDA');

  // MEDA Date Range State
  const [fromMonth, setFromMonth] = useState('01');
  const [fromYear, setFromYear] = useState('2024');
  const [toMonth, setToMonth] = useState('12');
  const [toYear, setToYear] = useState('2024');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  // Quick Presets Helper for MEDA
  const handlePreset = (presetType) => {
    switch (presetType) {
      case '2023':
        setFromMonth('01'); setFromYear('2023');
        setToMonth('12'); setToYear('2023');
        break;
      case '2024':
        setFromMonth('01'); setFromYear('2024');
        setToMonth('12'); setToYear('2024');
        break;
      case '2025':
        setFromMonth('01'); setFromYear('2025');
        setToMonth('12'); setToYear('2025');
        break;
      case '2026':
        setFromMonth('01'); setFromYear('2026');
        setToMonth('12'); setToYear('2026');
        break;
      case 'last12': {
        const now = new Date();
        const prev = new Date();
        prev.setMonth(now.getMonth() - 11);
        const fM = String(prev.getMonth() + 1).padStart(2, '0');
        const fY = String(prev.getFullYear());
        const tM = String(now.getMonth() + 1).padStart(2, '0');
        const tY = String(now.getFullYear());
        setFromMonth(fM); setFromYear(fY);
        setToMonth(tM); setToYear(tY);
        break;
      }
      default:
        break;
    }
  };

  // Fetch / Sync Handler
  const handleFetch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    if (selectedApi === 'MEDA') {
      const fromStr = `${fromMonth}-${fromYear}`;
      const toStr = `${toMonth}-${toYear}`;

      const fromVal = parseInt(fromYear) * 12 + parseInt(fromMonth);
      const toVal = parseInt(toYear) * 12 + parseInt(toMonth);

      if (fromVal > toVal) {
        setSnackbar({
          open: true,
          message: 'From Month/Year cannot be after To Month/Year.',
          severity: 'warning',
        });
        setLoading(false);
        return;
      }

      try {
        const data = await medaApi.fetchData({
          from_month: fromStr,
          to_month: toStr,
        });

        if (data.success) {
          setResult(data.sync_job);
          setSnackbar({
            open: true,
            message: `MEDA data fetched successfully for ${fromStr} to ${toStr}!`,
            severity: 'success',
          });
        } else {
          setSnackbar({
            open: true,
            message: data.message || 'MEDA fetch failed.',
            severity: 'error',
          });
        }
      } catch (err) {
        const errMsg = err.response?.data?.message || err.message || 'Failed to fetch MEDA data.';
        setSnackbar({ open: true, message: errMsg, severity: 'error' });
      } finally {
        setLoading(false);
      }

    } else {
      // KUSUM Live Fetch
      try {
        const data = await medaApi.fetchKusumData();

        if (data.success) {
          setResult(data.sync_job);
          setSnackbar({
            open: true,
            message: `KUSUM district data synchronized successfully (${data.sync_job?.success_count || 0} districts updated)!`,
            severity: 'success',
          });
        } else {
          setSnackbar({
            open: true,
            message: data.message || 'KUSUM fetch failed.',
            severity: 'error',
          });
        }
      } catch (err) {
        const errMsg = err.response?.data?.message || err.message || 'Failed to fetch KUSUM data.';
        setSnackbar({ open: true, message: errMsg, severity: 'error' });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', overflowX: 'hidden', p: { xs: 1, sm: 1.5, md: 2 }, pb: { xs: 6, md: 8 } }}>
      
      {/* 🌟 ULTRA-ATTRACTIVE HERO HEADER */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3, md: 3.5 },
          mb: { xs: 2.5, md: 3.5 },
          borderRadius: { xs: 3, md: 4 },
          background: selectedApi === 'MEDA'
            ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #047857 100%)'
            : 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #d97706 100%)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(15, 23, 42, 0.18)',
          border: selectedApi === 'MEDA'
            ? '1px solid rgba(16, 185, 129, 0.3)'
            : '1px solid rgba(245, 158, 11, 0.3)',
          transition: 'all 0.4s ease'
        }}
      >
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          justifyContent="space-between" 
          alignItems={{ xs: 'flex-start', md: 'center' }} 
          spacing={{ xs: 2, md: 2.5 }} 
          width="100%"
        >
          <Box sx={{ zIndex: 1, flex: 1, minWidth: 0, pr: { md: 3 } }}>
            <Stack direction="row" alignItems="center" spacing={1.25} flexWrap="wrap" useFlexGap sx={{ mb: 1.2 }}>
              <Box 
                sx={{
                  p: { xs: 0.85, sm: 1 },
                  borderRadius: 2,
                  background: selectedApi === 'MEDA' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.25)',
                  border: selectedApi === 'MEDA' ? '1px solid rgba(16, 185, 129, 0.45)' : '1px solid rgba(245, 158, 11, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: selectedApi === 'MEDA' ? '#34d399' : '#fbbf24',
                  flexShrink: 0,
                }}
              >
                {selectedApi === 'MEDA' ? <DownloadCloud size={20} /> : <SunMedium size={20} />}
              </Box>
              <Chip 
                icon={<Sparkles size={13} style={{ color: selectedApi === 'MEDA' ? '#34d399' : '#fbbf24' }} />}
                label={selectedApi === 'MEDA' ? 'MEDA DATA FETCH ENGINE' : 'KUSUM DATA FETCH ENGINE'} 
                size="small" 
                sx={{ 
                  bgcolor: selectedApi === 'MEDA' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)', 
                  color: selectedApi === 'MEDA' ? '#34d399 !important' : '#fbbf24 !important', 
                  border: selectedApi === 'MEDA' ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(251, 191, 36, 0.4)',
                  fontWeight: 800,
                  fontSize: { xs: '0.68rem', sm: '0.72rem' },
                  letterSpacing: '0.5px'
                }} 
              />
            </Stack>

            <Typography 
              variant="h4" 
              fontWeight={800} 
              sx={{ 
                letterSpacing: '-0.5px', 
                color: '#ffffff !important', 
                mb: 0.8, 
                fontSize: { xs: '1.25rem', sm: '1.6rem', md: '1.85rem' },
                lineHeight: 1.25,
              }}
            >
              {selectedApi === 'MEDA'
                ? 'Fetch Renewable Energy Credit Notes'
                : 'Fetch Live KUSUM District-wise Pumps Data'}
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ color: '#e2e8f0 !important', lineHeight: 1.5, fontSize: { xs: '0.82rem', sm: '0.9rem' }, opacity: 0.9 }}
            >
              {selectedApi === 'MEDA'
                ? 'Select any month & year range (e.g. 2015 to 2030) to download and sync official MEDA Energy Credit Notes directly into the database.'
                : 'Pulls live Maharashtra district statistics (Beneficiaries Paid, Selected by Suppliers, Established Pumps) from Mahaurja KUSUM API.'}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ zIndex: 1, ml: { md: 'auto' }, width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.1,
                px: { xs: 1.5, sm: 2.2 },
                py: { xs: 1, sm: 1.2 },
                borderRadius: 3,
                bgcolor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                maxWidth: '100%',
              }}
            >
              <Activity size={17} color="#38bdf8" style={{ flexShrink: 0 }} />
              <Typography variant="caption" sx={{ color: '#e2e8f0', fontWeight: 600, overflowWrap: 'anywhere' }}>
                Target: {selectedApi === 'MEDA' ? 'MedaSession #1 (JWT)' : 'KusumSession #1 (Bearer)'}
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Paper>

      {/* 🧭 API SOURCE SELECTOR (RESPONSIVE TAB / BUTTON BAR) */}
      <Paper
        elevation={0}
        sx={{
          mb: { xs: 2.5, md: 3.5 },
          p: { xs: 0.75, sm: 0.9 },
          borderRadius: { xs: 3, md: 3.5 },
          border: '1.5px solid #e2e8f0',
          bgcolor: '#ffffff',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1, sm: 1.5 }
        }}
      >
        <Button
          fullWidth
          onClick={() => { setSelectedApi('MEDA'); setResult(null); }}
          sx={{
            py: { xs: 1.25, sm: 1.4 },
            px: { xs: 1.5, sm: 2 },
            borderRadius: 2.5,
            fontWeight: 800,
            fontSize: { xs: '0.84rem', sm: '0.92rem' },
            textTransform: 'none',
            justifyContent: { xs: 'flex-start', sm: 'center' },
            textAlign: 'left',
            background: selectedApi === 'MEDA'
              ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
              : 'transparent',
            color: selectedApi === 'MEDA' ? '#ffffff' : '#64748b',
            boxShadow: selectedApi === 'MEDA' ? '0 4px 14px rgba(15, 23, 42, 0.15)' : 'none',
            '&:hover': {
              background: selectedApi === 'MEDA' ? '#0f172a' : '#f8fafc',
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.1, minWidth: 0 }}>
            <DownloadCloud size={17} style={{ flexShrink: 0 }} />
            <Box component="span" sx={{ lineHeight: 1.3 }}>
              1. MEDA API <Box component="span" sx={{ fontWeight: 600, opacity: 0.85 }}>(Credit Notes - By Month Range)</Box>
            </Box>
          </Box>
        </Button>

        <Button
          fullWidth
          onClick={() => { setSelectedApi('KUSUM'); setResult(null); }}
          sx={{
            py: { xs: 1.25, sm: 1.4 },
            px: { xs: 1.5, sm: 2 },
            borderRadius: 2.5,
            fontWeight: 800,
            fontSize: { xs: '0.84rem', sm: '0.92rem' },
            textTransform: 'none',
            justifyContent: { xs: 'flex-start', sm: 'center' },
            textAlign: 'left',
            background: selectedApi === 'KUSUM'
              ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)'
              : 'transparent',
            color: selectedApi === 'KUSUM' ? '#ffffff' : '#64748b',
            boxShadow: selectedApi === 'KUSUM' ? '0 4px 14px rgba(217, 119, 6, 0.25)' : 'none',
            '&:hover': {
              background: selectedApi === 'KUSUM' ? '#d97706' : '#f8fafc',
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.1, minWidth: 0 }}>
            <SunMedium size={17} style={{ flexShrink: 0 }} />
            <Box component="span" sx={{ lineHeight: 1.3 }}>
              2. KUSUM API <Box component="span" sx={{ fontWeight: 600, opacity: 0.85 }}>(District-wise Pumps - Live Snapshot)</Box>
            </Box>
          </Box>
        </Button>
      </Paper>

      {/* 🚀 MAIN CONTENT GRID (1-col Mobile / 2-col Desktop) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '7fr 5fr' },
          gap: { xs: 2.5, md: 3.5 },
          width: '100%',
          alignItems: 'stretch',
        }}
      >
        {/* LEFT COLUMN: Parameters / Fetch Trigger Card */}
        <Box sx={{ minWidth: 0 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3, md: 3.5 },
              borderRadius: { xs: 3, md: 4 },
              border: '1.5px solid #e2e8f0',
              bgcolor: '#ffffff',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
                <Box 
                  sx={{ 
                    p: { xs: 1, sm: 1.2 }, 
                    borderRadius: 2.5, 
                    bgcolor: selectedApi === 'MEDA' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(245, 158, 11, 0.12)', 
                    color: selectedApi === 'MEDA' ? '#10b981' : '#f59e0b',
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Calendar size={20} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ fontSize: { xs: '1.02rem', sm: '1.15rem' } }}>
                    {selectedApi === 'MEDA' ? 'Select Month & Year Range' : 'KUSUM District Data Synchronization'}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    fontWeight={500}
                    sx={{ display: 'block', lineHeight: 1.35, overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                  >
                    {selectedApi === 'MEDA'
                      ? 'Specify the start and end month to fetch from Mahadiscom'
                      : 'Sync all 36 Maharashtra districts via https://kusum.mahaurja.com/cm_dashboard_api/getDistrictWiseData'}
                  </Typography>
                </Box>
              </Stack>

              {/* MEDA CONTROLS */}
              {selectedApi === 'MEDA' && (
                <>
                  {/* Quick Presets Bar */}
                  <Box sx={{ mb: 2.5 }}>
                    <Typography variant="caption" fontWeight={700} color="#64748b" sx={{ mb: 1, display: 'block' }}>
                      QUICK PRESETS
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {['2023', '2024', '2025', '2026', 'last12'].map((preset) => (
                        <Chip
                          key={preset}
                          label={preset === 'last12' ? 'Last 12 Months' : `Full Year ${preset}`}
                          clickable
                          onClick={() => handlePreset(preset)}
                          sx={{
                            fontWeight: 700,
                            fontSize: { xs: '0.74rem', sm: '0.78rem' },
                            bgcolor: '#f1f5f9',
                            color: '#334155',
                            border: '1px solid #e2e8f0',
                            '&:hover': { bgcolor: '#e2e8f0' }
                          }}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* From / To Date Pickers */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                      gap: { xs: 2, sm: 2.5 },
                      mb: 3,
                    }}
                  >
                    {/* FROM MONTH / YEAR */}
                    <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0', minWidth: 0 }}>
                      <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 1.2, display: 'block' }}>
                        FROM MONTH & YEAR
                      </Typography>
                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.25 }}>
                        <TextField
                          select
                          fullWidth
                          size="small"
                          label="Month"
                          value={fromMonth}
                          onChange={(e) => setFromMonth(e.target.value)}
                          sx={{ bgcolor: '#ffffff', borderRadius: 2 }}
                        >
                          {MONTHS.map((m) => (
                            <MenuItem key={m.val} value={m.val}>{m.label}</MenuItem>
                          ))}
                        </TextField>
                        <TextField
                          select
                          fullWidth
                          size="small"
                          label="Year"
                          value={fromYear}
                          onChange={(e) => setFromYear(e.target.value)}
                          sx={{ bgcolor: '#ffffff', borderRadius: 2 }}
                        >
                          {YEARS.map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </TextField>
                      </Box>
                    </Paper>

                    {/* TO MONTH / YEAR */}
                    <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0', minWidth: 0 }}>
                      <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 1.2, display: 'block' }}>
                        TO MONTH & YEAR
                      </Typography>
                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.25 }}>
                        <TextField
                          select
                          fullWidth
                          size="small"
                          label="Month"
                          value={toMonth}
                          onChange={(e) => setToMonth(e.target.value)}
                          sx={{ bgcolor: '#ffffff', borderRadius: 2 }}
                        >
                          {MONTHS.map((m) => (
                            <MenuItem key={m.val} value={m.val}>{m.label}</MenuItem>
                          ))}
                        </TextField>
                        <TextField
                          select
                          fullWidth
                          size="small"
                          label="Year"
                          value={toYear}
                          onChange={(e) => setToYear(e.target.value)}
                          sx={{ bgcolor: '#ffffff', borderRadius: 2 }}
                        >
                          {YEARS.map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </TextField>
                      </Box>
                    </Paper>
                  </Box>
                </>
              )}

              {/* KUSUM CONTROLS & INFO BOX */}
              {selectedApi === 'KUSUM' && (
                <Box sx={{ mb: 2.5 }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: { xs: 1.75, sm: 2.5 },
                      borderRadius: 3,
                      bgcolor: 'rgba(245, 158, 11, 0.05)',
                      borderColor: 'rgba(245, 158, 11, 0.25)',
                      mb: 2
                    }}
                  >
                    <Stack spacing={1.5}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <SunMedium size={18} color="#d97706" style={{ flexShrink: 0 }} />
                        <Typography variant="subtitle2" fontWeight={800} color="#92400e">
                          MAHAURJA KUSUM District-wise Live Feed
                        </Typography>
                      </Stack>
                      <Typography variant="body2" color="#78350f" sx={{ fontSize: { xs: '0.8rem', sm: '0.85rem' } }}>
                        This action will connect to the official KUSUM dashboard API and retrieve up-to-the-minute metrics across all districts in Maharashtra:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, pt: 0.5 }}>
                        <Chip size="small" label="📍 District" sx={{ bgcolor: '#ffffff', border: '1px solid #fcd34d', fontWeight: 700 }} />
                        <Chip size="small" label="⚡ Scheme Type" sx={{ bgcolor: '#ffffff', border: '1px solid #fcd34d', fontWeight: 700 }} />
                        <Chip size="small" label="🏢 Division" sx={{ bgcolor: '#ffffff', border: '1px solid #fcd34d', fontWeight: 700 }} />
                        <Chip size="small" label="💰 Beneficiaries Paid" sx={{ bgcolor: '#ffffff', border: '1px solid #fcd34d', fontWeight: 700 }} />
                        <Chip size="small" label="🚚 Selected by Suppliers" sx={{ bgcolor: '#ffffff', border: '1px solid #fcd34d', fontWeight: 700 }} />
                        <Chip size="small" label="☀️ Established Pumps" sx={{ bgcolor: '#ffffff', border: '1px solid #fcd34d', fontWeight: 700 }} />
                      </Box>
                    </Stack>
                  </Paper>

                  <Alert severity="info" sx={{ borderRadius: 2.5, fontSize: { xs: '0.78rem', sm: '0.82rem' }, fontWeight: 600 }}>
                    Both <b>Raw JSON Records</b> and <b>Normalized Structured Tables</b> are saved automatically upon synchronization.
                  </Alert>
                </Box>
              )}
            </Box>

            {/* Submit Action Button */}
            <Box sx={{ pt: 1 }}>
              <Button
                fullWidth
                variant="contained"
                disabled={loading}
                onClick={handleFetch}
                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <DownloadCloud size={18} />}
                sx={{
                  minHeight: 48,
                  py: 1.4,
                  borderRadius: 3,
                  fontWeight: 800,
                  fontSize: { xs: '0.88rem', sm: '0.95rem' },
                  textTransform: 'none',
                  background: selectedApi === 'MEDA'
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                  boxShadow: selectedApi === 'MEDA'
                    ? '0 4px 14px rgba(16, 185, 129, 0.3)'
                    : '0 4px 14px rgba(217, 119, 6, 0.3)',
                  '&:hover': {
                    background: selectedApi === 'MEDA' ? '#059669' : '#b45309',
                  }
                }}
              >
                {loading ? 'Executing Synchronization...' : `Fetch & Synchronize ${selectedApi} Data`}
              </Button>
            </Box>
          </Paper>
        </Box>

        {/* RIGHT COLUMN: Execution & Result Summary Card */}
        <Box sx={{ minWidth: 0 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3, md: 3.5 },
              borderRadius: { xs: 3, md: 4 },
              border: '1.5px solid #e2e8f0',
              bgcolor: '#ffffff',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <Box>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
                <Box 
                  sx={{ 
                    p: { xs: 1, sm: 1.2 }, 
                    borderRadius: 2.5, 
                    bgcolor: 'rgba(2, 132, 199, 0.1)', 
                    color: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Activity size={20} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ fontSize: { xs: '1.02rem', sm: '1.15rem' } }}>
                    Sync Execution Result
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'block', lineHeight: 1.35 }}>
                    Real-time status of the current fetch job
                  </Typography>
                </Box>
              </Stack>

              {loading && (
                <Box sx={{ py: { xs: 4, sm: 6 }, textAlign: 'center' }}>
                  <CircularProgress size={42} sx={{ color: selectedApi === 'MEDA' ? '#10b981' : '#d97706', mb: 2 }} />
                  <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                    Calling {selectedApi} API Endpoints...
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                    Receiving payloads, writing raw logs, and parsing into SQL tables
                  </Typography>
                  <LinearProgress sx={{ mt: 3, borderRadius: 2, height: 6 }} />
                </Box>
              )}

              {!loading && !result && (
                <Box sx={{ py: { xs: 4, sm: 6 }, px: 1, textAlign: 'center', color: '#94a3b8' }}>
                  <Layers size={44} style={{ opacity: 0.35, marginBottom: 12, display: 'inline-block' }} />
                  <Typography variant="subtitle2" fontWeight={700} color="#64748b">
                    No active job execution
                  </Typography>
                  <Typography variant="caption" color="#94a3b8" sx={{ display: 'block', mt: 0.5 }}>
                    Select your parameters and click &quot;Fetch &amp; Synchronize&quot; to start.
                  </Typography>
                </Box>
              )}

              {!loading && result && (
                <Stack spacing={2}>
                  {/* Job Status Banner */}
                  <Paper
                    variant="outlined"
                    sx={{
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 3,
                      bgcolor: result.status === 'COMPLETED' ? '#f0fdf4' : (result.status === 'PARTIAL' ? '#fffbeb' : '#fef2f2'),
                      borderColor: result.status === 'COMPLETED' ? '#bbf7d0' : (result.status === 'PARTIAL' ? '#fde68a' : '#fecaca'),
                    }}
                  >
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      spacing={1.25}
                    >
                      <Stack direction="row" alignItems="center" spacing={1.2}>
                        {result.status === 'COMPLETED' ? (
                          <CheckCircle2 size={20} color="#16a34a" style={{ flexShrink: 0 }} />
                        ) : (
                          <XCircle size={20} color="#dc2626" style={{ flexShrink: 0 }} />
                        )}
                        <Box>
                          <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                            Sync Job #{result.id} [{result.api_source || selectedApi}]
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Status: <b>{result.status}</b>
                          </Typography>
                        </Box>
                      </Stack>
                      <Chip
                        label={result.status}
                        size="small"
                        sx={{
                          fontWeight: 800,
                          bgcolor: result.status === 'COMPLETED' ? '#dcfce7' : '#fee2e2',
                          color: result.status === 'COMPLETED' ? '#166534' : '#991b1b',
                          fontSize: '0.72rem'
                        }}
                      />
                    </Stack>
                  </Paper>

                  {/* Summary Metric Counters */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 1.5,
                    }}
                  >
                    <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 1.8 }, borderRadius: 2.5, bgcolor: '#f8fafc', borderColor: '#e2e8f0', minWidth: 0 }}>
                      <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.68rem', display: 'block' }}>
                        TOTAL RECORDS
                      </Typography>
                      <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                        {result.total_records || 0}
                      </Typography>
                    </Paper>
                    <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 1.8 }, borderRadius: 2.5, bgcolor: '#f8fafc', borderColor: '#e2e8f0', minWidth: 0 }}>
                      <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.68rem', display: 'block' }}>
                        PARSED & STORED
                      </Typography>
                      <Typography variant="h6" fontWeight={800} color="#16a34a" sx={{ fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                        {result.success_count || 0}
                      </Typography>
                    </Paper>
                    <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 1.8 }, borderRadius: 2.5, bgcolor: '#f8fafc', borderColor: '#e2e8f0', minWidth: 0 }}>
                      <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.68rem', display: 'block' }}>
                        FAILED COUNT
                      </Typography>
                      <Typography variant="h6" fontWeight={800} color={result.failed_count > 0 ? "#dc2626" : "#64748b"} sx={{ fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                        {result.failed_count || 0}
                      </Typography>
                    </Paper>
                    <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 1.8 }, borderRadius: 2.5, bgcolor: '#f8fafc', borderColor: '#e2e8f0', minWidth: 0 }}>
                      <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.68rem', display: 'block' }}>
                        TOTAL DURATION
                      </Typography>
                      <Typography variant="h6" fontWeight={800} color="#0284c7" sx={{ fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                        {result.duration || '0s'}
                      </Typography>
                    </Paper>
                  </Box>
                </Stack>
              )}
            </Box>

            {/* Quick Navigation Links */}
            <Stack spacing={1.25} sx={{ pt: 3 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate('/meda/structured-data')}
                endIcon={<ArrowRight size={16} />}
                sx={{
                  minHeight: 44,
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 800,
                  textTransform: 'none',
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
                  '&:hover': { background: '#0284c7' }
                }}
              >
                View Structured Tables
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/meda/raw-data')}
                endIcon={<ArrowRight size={16} />}
                sx={{
                  minHeight: 44,
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 700,
                  textTransform: 'none',
                  borderColor: '#cbd5e1',
                  color: '#334155',
                  '&:hover': { bgcolor: '#f8fafc', borderColor: '#94a3b8' }
                }}
              >
                Inspect Raw Records
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/meda/sync-history')}
                endIcon={<ArrowRight size={16} />}
                sx={{
                  minHeight: 44,
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 700,
                  textTransform: 'none',
                  borderColor: '#cbd5e1',
                  color: '#334155',
                  '&:hover': { bgcolor: '#f8fafc', borderColor: '#94a3b8' }
                }}
              >
                View Sync History Logs
              </Button>
            </Stack>
          </Paper>
        </Box>
      </Box>

      {/* Snackbar Alerts */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4500}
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

export default MedaFetch;
