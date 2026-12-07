import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Chip,
  Alert,
  CircularProgress,
  Snackbar,
  Paper,
  Stack,
  InputAdornment,
  Tabs,
  Tab
} from '@mui/material';
import { 
  ShieldCheck, 
  Plug, 
  Unplug, 
  Clock, 
  Key, 
  User, 
  Lock, 
  ExternalLink,
  Sparkles,
  Activity,
  Check,
  Zap,
  Cpu,
  SunMedium,
  Layers
} from 'lucide-react';
import { medaApi } from '../../services/medaApi';

const MedaLogin = ({ onConnectionChange }) => {
  const navigate = useNavigate();

  // Active Tab: 'MEDA' or 'KUSUM'
  const [selectedApi, setSelectedApi] = useState('MEDA');

  // MEDA Credentials & Status
  const [medaFormData, setMedaFormData] = useState({
    static_token: '',
    user_id: '',
    password: '',
  });

  const [medaStatus, setMedaStatus] = useState({
    is_connected: false,
    user_id: '',
    last_login_time: null,
    token_status: 'Disconnected',
    token_expiry: null,
  });

  // KUSUM Credentials & Status
  const [kusumFormData, setKusumFormData] = useState({
    username: '',
    password: '',
  });

  const [kusumStatus, setKusumStatus] = useState({
    is_connected: false,
    username: '',
    last_login_time: null,
    token_status: 'Disconnected',
    token_expiry: null,
  });

  const [loading, setLoading] = useState(false);
  const [disconnectLoading, setDisconnectLoading] = useState(false);
  const [fetchingStatus, setFetchingStatus] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const fetchAllStatuses = async () => {
    setFetchingStatus(true);
    try {
      const [medaRes, kusumRes] = await Promise.allSettled([
        medaApi.getStatus(),
        medaApi.getKusumStatus()
      ]);

      if (medaRes.status === 'fulfilled') {
        setMedaStatus(medaRes.value);
      }
      if (kusumRes.status === 'fulfilled') {
        setKusumStatus(kusumRes.value);
      }

      const anyConnected = (medaRes.value?.is_connected || kusumRes.value?.is_connected);
      if (onConnectionChange) {
        onConnectionChange(anyConnected);
      }
    } catch (err) {
      console.error('Error fetching API session statuses:', err);
    } finally {
      setFetchingStatus(false);
    }
  };

  useEffect(() => {
    fetchAllStatuses();
  }, []);

  const handleMedaChange = (e) => {
    setMedaFormData({ ...medaFormData, [e.target.name]: e.target.value });
  };

  const handleKusumChange = (e) => {
    setKusumFormData({ ...kusumFormData, [e.target.name]: e.target.value });
  };

  // Connect Handler
  const handleConnect = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (selectedApi === 'MEDA') {
      if (!medaFormData.static_token || !medaFormData.user_id || !medaFormData.password) {
        setSnackbar({
          open: true,
          message: 'Please fill in Static Token, User ID, and Password for MEDA API.',
          severity: 'warning',
        });
        setLoading(false);
        return;
      }

      try {
        const res = await medaApi.connect(medaFormData);
        if (res.success) {
          setSnackbar({
            open: true,
            message: 'Connected to MEDA API successfully!',
            severity: 'success',
          });
          setMedaStatus(res.status);
          if (onConnectionChange) onConnectionChange(true);
        } else {
          setSnackbar({
            open: true,
            message: res.message || 'Connection failed.',
            severity: 'error',
          });
        }
      } catch (err) {
        const errMsg = err.response?.data?.message || err.message || 'MEDA Connection failed.';
        setSnackbar({ open: true, message: errMsg, severity: 'error' });
      } finally {
        setLoading(false);
      }

    } else {
      // KUSUM Connect
      if (!kusumFormData.username || !kusumFormData.password) {
        setSnackbar({
          open: true,
          message: 'Please fill in Username and Password for KUSUM API.',
          severity: 'warning',
        });
        setLoading(false);
        return;
      }

      try {
        const res = await medaApi.connectKusum(kusumFormData);
        if (res.success) {
          setSnackbar({
            open: true,
            message: 'Connected to KUSUM API successfully! Bearer token stored.',
            severity: 'success',
          });
          setKusumStatus(res.status);
          if (onConnectionChange) onConnectionChange(true);
        } else {
          setSnackbar({
            open: true,
            message: res.message || 'KUSUM Connection failed.',
            severity: 'error',
          });
        }
      } catch (err) {
        const errMsg = err.response?.data?.message || err.message || 'KUSUM Connection failed.';
        setSnackbar({ open: true, message: errMsg, severity: 'error' });
      } finally {
        setLoading(false);
      }
    }
  };

  // Disconnect Handler
  const handleDisconnect = async () => {
    setDisconnectLoading(true);
    try {
      if (selectedApi === 'MEDA') {
        const res = await medaApi.disconnect();
        if (res.success) {
          setSnackbar({
            open: true,
            message: 'Disconnected from MEDA API.',
            severity: 'info',
          });
          setMedaStatus(res.status);
          if (onConnectionChange) onConnectionChange(kusumStatus.is_connected);
        }
      } else {
        const res = await medaApi.disconnectKusum();
        if (res.success) {
          setSnackbar({
            open: true,
            message: 'Disconnected from KUSUM API.',
            severity: 'info',
          });
          setKusumStatus(res.status);
          if (onConnectionChange) onConnectionChange(medaStatus.is_connected);
        }
      }
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Error disconnecting.',
        severity: 'error',
      });
    } finally {
      setDisconnectLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      return new Date(dateStr).toLocaleString();
    } catch {
      return dateStr;
    }
  };

  const activeStatus = selectedApi === 'MEDA' ? medaStatus : kusumStatus;
  const isCurrentConnected = activeStatus.is_connected;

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
                {selectedApi === 'MEDA' ? <Plug size={20} /> : <SunMedium size={20} />}
              </Box>
              <Chip 
                icon={<Sparkles size={13} style={{ color: selectedApi === 'MEDA' ? '#34d399' : '#fbbf24' }} />}
                label={selectedApi === 'MEDA' ? 'MEDA AUTH ENGINE' : 'KUSUM AUTH ENGINE'} 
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
              {selectedApi === 'MEDA' ? 'MEDA API Gateway (Mahadiscom)' : 'KUSUM API Gateway (Mahaurja)'}
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ color: '#e2e8f0 !important', lineHeight: 1.5, fontSize: { xs: '0.82rem', sm: '0.9rem' }, opacity: 0.9 }}
            >
              {selectedApi === 'MEDA'
                ? 'Connect Django backend securely to Mahadiscom MEDA API. Requires Static Token, User ID, and Password.'
                : 'Connect Django backend securely to Mahaurja KUSUM API. Generates and auto-renews Bearer token with Username and Password only.'}
            </Typography>
          </Box>

          <Stack 
            direction="row" 
            spacing={1.5} 
            alignItems="center" 
            sx={{ zIndex: 1, ml: { md: 'auto' }, flexShrink: 0, width: { xs: '100%', sm: 'auto' } }}
          >
            {isCurrentConnected ? (
              <Chip
                icon={<ShieldCheck size={16} color="#34d399" />}
                label="CONNECTED & ACTIVE"
                sx={{ 
                  bgcolor: 'rgba(16, 185, 129, 0.25)', 
                  color: '#34d399 !important', 
                  border: '1px solid rgba(52, 211, 153, 0.5)',
                  fontWeight: 800,
                  fontSize: { xs: '0.72rem', sm: '0.78rem' },
                  py: { xs: 1.6, sm: 2 },
                  px: 1,
                  borderRadius: 3,
                }}
              />
            ) : (
              <Chip
                icon={<Unplug size={16} color="#f87171" />}
                label="DISCONNECTED"
                sx={{ 
                  bgcolor: 'rgba(239, 68, 68, 0.25)', 
                  color: '#f87171 !important', 
                  border: '1px solid rgba(248, 113, 113, 0.5)',
                  fontWeight: 800,
                  fontSize: { xs: '0.72rem', sm: '0.78rem' },
                  py: { xs: 1.6, sm: 2 },
                  px: 1,
                  borderRadius: 3
                }}
              />
            )}
          </Stack>
        </Stack>
      </Paper>

      {/* 🧭 API SELECTOR SWITCHER (RESPONSIVE TAB BAR) */}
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
          onClick={() => setSelectedApi('MEDA')}
          sx={{
            py: { xs: 1.25, sm: 1.4 },
            px: { xs: 1.5, sm: 2 },
            borderRadius: 2.5,
            fontWeight: 800,
            fontSize: { xs: '0.84rem', sm: '0.92rem' },
            textTransform: 'none',
            justifyContent: { xs: 'space-between', sm: 'center' },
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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, textAlign: 'left' }}>
            <Plug size={17} style={{ flexShrink: 0 }} />
            <Box component="span" sx={{ lineHeight: 1.25 }}>
              1. MEDA API <Box component="span" sx={{ fontWeight: 600, opacity: 0.85 }}>(Credit Notes)</Box>
            </Box>
          </Box>
          <Chip 
            size="small" 
            label={medaStatus.is_connected ? "Connected" : "Disconnected"} 
            sx={{ 
              ml: { sm: 1 },
              height: 22,
              flexShrink: 0,
              fontSize: '0.68rem', 
              fontWeight: 800,
              bgcolor: medaStatus.is_connected ? '#dcfce7' : '#fee2e2',
              color: medaStatus.is_connected ? '#166534' : '#991b1b'
            }} 
          />
        </Button>

        <Button
          fullWidth
          onClick={() => setSelectedApi('KUSUM')}
          sx={{
            py: { xs: 1.25, sm: 1.4 },
            px: { xs: 1.5, sm: 2 },
            borderRadius: 2.5,
            fontWeight: 800,
            fontSize: { xs: '0.84rem', sm: '0.92rem' },
            textTransform: 'none',
            justifyContent: { xs: 'space-between', sm: 'center' },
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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, textAlign: 'left' }}>
            <SunMedium size={17} style={{ flexShrink: 0 }} />
            <Box component="span" sx={{ lineHeight: 1.25 }}>
              2. KUSUM API <Box component="span" sx={{ fontWeight: 600, opacity: 0.85 }}>(District Pumps)</Box>
            </Box>
          </Box>
          <Chip 
            size="small" 
            label={kusumStatus.is_connected ? "Connected" : "Disconnected"} 
            sx={{ 
              ml: { sm: 1 },
              height: 22,
              flexShrink: 0,
              fontSize: '0.68rem', 
              fontWeight: 800,
              bgcolor: kusumStatus.is_connected ? '#dcfce7' : '#fee2e2',
              color: kusumStatus.is_connected ? '#166534' : '#991b1b'
            }} 
          />
        </Button>
      </Paper>

      {/* 🚀 MAIN CONTENT GRID (Responsive 1-col Mobile / 2-col Desktop Deck) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '7fr 5fr' },
          gap: { xs: 2.5, md: 3.5 },
          width: '100%',
          alignItems: 'stretch',
        }}
      >
        {/* LEFT COLUMN: Credentials Form Card */}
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
              flexDirection: 'column'
            }}
          >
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
                <Key size={20} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ fontSize: { xs: '1.02rem', sm: '1.15rem' } }}>
                  {selectedApi === 'MEDA' ? 'MEDA API Credentials' : 'KUSUM API Credentials'}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'block', lineHeight: 1.35 }}>
                  {selectedApi === 'MEDA'
                    ? 'Static token + Mahadiscom credentials to initialize session'
                    : 'Username + Password only (generates Bearer token)'}
                </Typography>
              </Box>
            </Stack>

            {/* Info Notice Banner */}
            <Alert 
              severity="info" 
              icon={<Zap size={18} color={selectedApi === 'MEDA' ? "#059669" : "#d97706"} />}
              sx={{ 
                mb: 2.5, 
                borderRadius: 3, 
                bgcolor: selectedApi === 'MEDA' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 158, 11, 0.08)', 
                color: selectedApi === 'MEDA' ? '#065f46' : '#92400e',
                border: selectedApi === 'MEDA' ? '1px solid rgba(16, 185, 129, 0.25)' : '1px solid rgba(245, 158, 11, 0.25)',
                fontWeight: 600,
                fontSize: { xs: '0.78rem', sm: '0.84rem' },
                '& .MuiAlert-message': {
                  overflowWrap: 'anywhere',
                  wordBreak: 'break-word',
                  minWidth: 0,
                }
              }}
            >
              {selectedApi === 'MEDA'
                ? 'Enter your MEDA static API token and credentials. The JWT token will be acquired and stored securely on the Django backend.'
                : 'Enter your KUSUM portal username and password. The Bearer token will be generated from https://kusum.mahaurja.com/cm_dashboard_api/login and managed automatically.'}
            </Alert>

            <form onSubmit={handleConnect} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <Stack spacing={2.25}>
                
                {/* MEDA ONLY: Static Token Field */}
                {selectedApi === 'MEDA' && (
                  <Box>
                    <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                      Static Token (X-API-TOKEN) *
                    </Typography>
                    <TextField
                      name="static_token"
                      value={medaFormData.static_token}
                      onChange={handleMedaChange}
                      fullWidth
                      required
                      placeholder="e.g. meda_static_token_884920..."
                      variant="outlined"
                      size="small"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Key size={18} color="#94a3b8" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          bgcolor: '#f8fafc',
                          '&:hover': { bgcolor: '#ffffff' },
                          '&.Mui-focused': { bgcolor: '#ffffff' }
                        }
                      }}
                    />
                  </Box>
                )}

                {/* Username / User ID Field */}
                <Box>
                  <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                    {selectedApi === 'MEDA' ? 'User ID / Username *' : 'KUSUM Username *'}
                  </Typography>
                  <TextField
                    name={selectedApi === 'MEDA' ? 'user_id' : 'username'}
                    value={selectedApi === 'MEDA' ? medaFormData.user_id : kusumFormData.username}
                    onChange={selectedApi === 'MEDA' ? handleMedaChange : handleKusumChange}
                    fullWidth
                    required
                    placeholder={selectedApi === 'MEDA' ? "e.g. meda_admin" : "e.g. kusum_user"}
                    variant="outlined"
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <User size={18} color="#94a3b8" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2.5,
                        bgcolor: '#f8fafc',
                        '&:hover': { bgcolor: '#ffffff' },
                        '&.Mui-focused': { bgcolor: '#ffffff' }
                      }
                    }}
                  />
                </Box>

                {/* Password Field */}
                <Box>
                  <Typography variant="caption" fontWeight={700} color="#475569" sx={{ mb: 0.8, display: 'block' }}>
                    Password *
                  </Typography>
                  <TextField
                    name="password"
                    type="password"
                    value={selectedApi === 'MEDA' ? medaFormData.password : kusumFormData.password}
                    onChange={selectedApi === 'MEDA' ? handleMedaChange : handleKusumChange}
                    fullWidth
                    required
                    placeholder="••••••••••••"
                    variant="outlined"
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock size={18} color="#94a3b8" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2.5,
                        bgcolor: '#f8fafc',
                        '&:hover': { bgcolor: '#ffffff' },
                        '&.Mui-focused': { bgcolor: '#ffffff' }
                      }
                    }}
                  />
                </Box>

                {/* Action Buttons */}
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading || disconnectLoading}
                    startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Plug size={18} />}
                    sx={{ 
                      flex: { sm: 1 },
                      width: { xs: '100%', sm: 'auto' },
                      minHeight: 46,
                      py: 1.3, 
                      borderRadius: 3, 
                      fontWeight: 800,
                      fontSize: { xs: '0.88rem', sm: '0.92rem' },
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
                    {loading ? 'Authenticating...' : `Connect ${selectedApi} API`}
                  </Button>

                  {isCurrentConnected && (
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={handleDisconnect}
                      disabled={loading || disconnectLoading}
                      startIcon={disconnectLoading ? <CircularProgress size={18} color="inherit" /> : <Unplug size={18} />}
                      sx={{ 
                        width: { xs: '100%', sm: 'auto' },
                        minHeight: 46,
                        py: 1.3, 
                        px: 3, 
                        borderRadius: 3, 
                        fontWeight: 700,
                        textTransform: 'none',
                        borderWidth: '1.5px',
                        '&:hover': { borderWidth: '1.5px' }
                      }}
                    >
                      Disconnect
                    </Button>
                  )}
                </Stack>
              </Stack>
            </form>
          </Paper>
        </Box>

        {/* RIGHT COLUMN: Session Status Deck */}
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
                    {selectedApi} Live Status
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500} sx={{ display: 'block', lineHeight: 1.35 }}>
                    Active session token and server synchronization state
                  </Typography>
                </Box>
              </Stack>

              {fetchingStatus ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                  <CircularProgress size={36} sx={{ color: '#0284c7' }} />
                </Box>
              ) : (
                <Stack spacing={1.75}>
                  {/* Item 1: Connection Status */}
                  <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                    <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ letterSpacing: '0.5px' }}>
                      GATEWAY STATE
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                      <Box 
                        sx={{ 
                          width: 10, 
                          height: 10, 
                          borderRadius: '50%', 
                          flexShrink: 0,
                          bgcolor: isCurrentConnected ? '#10b981' : '#ef4444',
                          boxShadow: isCurrentConnected ? '0 0 8px #10b981' : 'none'
                        }} 
                      />
                      <Typography variant="subtitle2" fontWeight={800} color={isCurrentConnected ? '#059669' : '#dc2626'}>
                        {isCurrentConnected ? 'Connected & Authenticated' : 'Disconnected'}
                      </Typography>
                    </Stack>
                  </Paper>

                  {/* Item 2: User Identity */}
                  <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                    <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ letterSpacing: '0.5px' }}>
                      AUTHENTICATED ACCOUNT
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      fontWeight={800}
                      color="#0f172a"
                      sx={{ mt: 0.5, fontSize: '0.95rem', overflowWrap: 'anywhere' }}
                    >
                      {(selectedApi === 'MEDA' ? medaStatus.user_id : kusumStatus.username) || 'No active session'}
                    </Typography>
                  </Paper>

                  {/* Item 3: Last Login Time */}
                  <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                    <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ letterSpacing: '0.5px' }}>
                      LAST AUTHENTICATION TIMESTAMP
                    </Typography>
                    <Typography variant="body2" fontWeight={600} color="#334155" sx={{ mt: 0.5, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Clock size={15} color="#0284c7" style={{ flexShrink: 0 }} /> {formatDate(activeStatus.last_login_time)}
                    </Typography>
                  </Paper>

                  {/* Item 4: Token Status & Expiry */}
                  <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                    <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ letterSpacing: '0.5px' }}>
                      TOKEN LIFECYCLE
                    </Typography>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      spacing={1}
                      sx={{ mt: 0.8 }}
                    >
                      <Chip
                        label={activeStatus.token_status || 'Inactive'}
                        size="small"
                        sx={{
                          bgcolor: activeStatus.token_status === 'Valid' || activeStatus.token_status === 'Active' ? '#dcfce7' : '#f1f5f9',
                          color: activeStatus.token_status === 'Valid' || activeStatus.token_status === 'Active' ? '#15803d' : '#64748b',
                          fontWeight: 800,
                          fontSize: '0.72rem'
                        }}
                      />
                      <Typography variant="caption" color="#64748b" fontWeight={600} sx={{ overflowWrap: 'anywhere' }}>
                        Exp: {formatDate(activeStatus.token_expiry)}
                      </Typography>
                    </Stack>
                  </Paper>
                </Stack>
              )}
            </Box>

            {/* Quick Action Footer Button */}
            {isCurrentConnected && (
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate('/meda/fetch')}
                sx={{ 
                  mt: 3, 
                  minHeight: 46,
                  py: 1.3,
                  borderRadius: 3, 
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  textTransform: 'none',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)'
                }}
                endIcon={<ExternalLink size={16} />}
              >
                Go to Fetch Data Page
              </Button>
            )}
          </Paper>
        </Box>
      </Box>

      {/* Snackbar Notification Alert */}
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

export default MedaLogin;
