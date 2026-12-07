import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  TablePagination,
  CircularProgress,
  Stack,
  TextField,
  InputAdornment
} from '@mui/material';
import { 
  Database, 
  Search, 
  RefreshCw, 
  Sparkles, 
  Layers, 
  Activity, 
  SunMedium, 
  Zap, 
  CheckCircle2, 
  Calendar,
  Building2,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { medaApi } from '../../services/medaApi';

const MedaStructuredData = () => {
  // Selected API Source: 'MEDA' or 'KUSUM'
  const [selectedApi, setSelectedApi] = useState('MEDA');

  // MEDA State
  const [medaData, setMedaData] = useState([]);
  const [medaLoading, setMedaLoading] = useState(true);
  const [medaPage, setMedaPage] = useState(0);
  const [medaRowsPerPage, setMedaRowsPerPage] = useState(10);
  const [medaTotalCount, setMedaTotalCount] = useState(0);
  const [medaSearch, setMedaSearch] = useState('');

  // KUSUM State
  const [kusumData, setKusumData] = useState([]);
  const [kusumLoading, setKusumLoading] = useState(true);
  const [kusumPage, setKusumPage] = useState(0);
  const [kusumRowsPerPage, setKusumRowsPerPage] = useState(10);
  const [kusumTotalCount, setKusumTotalCount] = useState(0);
  const [kusumSearch, setKusumSearch] = useState('');

  // Fetch MEDA Credit Notes
  const fetchMedaData = async () => {
    setMedaLoading(true);
    try {
      const res = await medaApi.getCreditNotes({
        page: medaPage + 1,
        page_size: medaRowsPerPage,
        search: medaSearch.trim() || undefined
      });
      setMedaData(res.results || []);
      setMedaTotalCount(res.count || 0);
    } catch (err) {
      console.error('Error fetching MEDA credit notes:', err);
    } finally {
      setMedaLoading(false);
    }
  };

  // Fetch KUSUM District Data
  const fetchKusumData = async () => {
    setKusumLoading(true);
    try {
      const res = await medaApi.getKusumDistrictData({
        page: kusumPage + 1,
        page_size: kusumRowsPerPage,
        search: kusumSearch.trim() || undefined
      });
      setKusumData(res.results || []);
      setKusumTotalCount(res.count || 0);
    } catch (err) {
      console.error('Error fetching KUSUM district data:', err);
    } finally {
      setKusumLoading(false);
    }
  };

  useEffect(() => {
    if (selectedApi === 'MEDA') {
      fetchMedaData();
    } else {
      fetchKusumData();
    }
  }, [selectedApi, medaPage, medaRowsPerPage, kusumPage, kusumRowsPerPage]);

  const handleMedaSearchSubmit = (e) => {
    e.preventDefault();
    setMedaPage(0);
    fetchMedaData();
  };

  const handleKusumSearchSubmit = (e) => {
    e.preventDefault();
    setKusumPage(0);
    fetchKusumData();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString();
    } catch {
      return dateStr;
    }
  };

  // MEDA Aggregated Metrics
  const medaTotalKwh = medaData.reduce((acc, row) => acc + (parseFloat(row.kwh_unit) || 0), 0);
  const medaTotalCharges = medaData.reduce((acc, row) => acc + (parseFloat(row.kwh_charges) || 0), 0);

  // KUSUM Aggregated Metrics
  const kusumTotalPaid = kusumData.reduce((acc, row) => acc + (row.beneficiaries_paid || 0), 0);
  const kusumTotalSelected = kusumData.reduce((acc, row) => acc + (row.beneficiaries_selected_by_suppliers || 0), 0);
  const kusumTotalPumps = kusumData.reduce((acc, row) => acc + (row.number_of_established_pumps || 0), 0);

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
                {selectedApi === 'MEDA' ? <Zap size={20} /> : <SunMedium size={20} />}
              </Box>
              <Chip 
                icon={<Sparkles size={13} style={{ color: selectedApi === 'MEDA' ? '#34d399' : '#fbbf24' }} />}
                label="STRUCTURED REPOSITORY" 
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
              {selectedApi === 'MEDA' ? 'MEDA Structured Energy Credit Notes' : 'KUSUM Structured District-wise Live Data'}
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ color: '#e2e8f0 !important', lineHeight: 1.5, fontSize: { xs: '0.82rem', sm: '0.9rem' }, opacity: 0.9 }}
            >
              {selectedApi === 'MEDA'
                ? 'Parsed row-and-column data from official Mahadiscom Credit Notes. Directly queryable and optimized for analytics.'
                : 'Parsed row-and-column data from official Mahaurja KUSUM feed. Tracks district-wise solar pumps & beneficiaries.'}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ zIndex: 1, width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}>
            <Button
              variant="contained"
              onClick={selectedApi === 'MEDA' ? fetchMedaData : fetchKusumData}
              startIcon={<RefreshCw size={16} />}
              sx={{
                width: { xs: '100%', sm: 'auto' },
                minHeight: 42,
                px: 2.2,
                bgcolor: 'rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                fontWeight: 800,
                borderRadius: 2.5,
                textTransform: 'none',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.25)' }
              }}
            >
              Refresh Table
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* 🧭 API SOURCE SWITCHER (RESPONSIVE TAB BAR) */}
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
            <Zap size={17} style={{ flexShrink: 0 }} />
            <Box component="span" sx={{ lineHeight: 1.25 }}>
              1. MEDA API <Box component="span" sx={{ fontWeight: 600, opacity: 0.85 }}>(Credit Notes)</Box>
            </Box>
          </Box>
          <Chip 
            size="small" 
            label={`${medaTotalCount} Records`} 
            sx={{ 
              ml: { sm: 1 },
              height: 22,
              flexShrink: 0,
              fontSize: '0.68rem', 
              fontWeight: 800,
              bgcolor: selectedApi === 'MEDA' ? 'rgba(16, 185, 129, 0.25)' : '#f1f5f9',
              color: selectedApi === 'MEDA' ? '#34d399' : '#64748b'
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
            label={`${kusumTotalCount} Districts`} 
            sx={{ 
              ml: { sm: 1 },
              height: 22,
              flexShrink: 0,
              fontSize: '0.68rem', 
              fontWeight: 800,
              bgcolor: selectedApi === 'KUSUM' ? 'rgba(251, 191, 36, 0.25)' : '#f1f5f9',
              color: selectedApi === 'KUSUM' ? '#fbbf24' : '#64748b'
            }} 
          />
        </Button>
      </Paper>

      {/* 🚀 KPI METRIC CARDS */}
      {selectedApi === 'MEDA' ? (
        <Box 
          sx={{ 
            width: '100%',
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, 
            gap: { xs: 1.5, sm: 2.25 },
            mb: { xs: 2.5, md: 3.5 }
          }}
        >
          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              TOTAL CREDIT NOTES
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#0f172a" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              {medaTotalCount} Notes
            </Typography>
          </Paper>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              PAGE TOTAL UNITS (kWh)
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#0284c7" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              {medaTotalKwh.toLocaleString(undefined, { maximumFractionDigits: 1 })}
            </Typography>
          </Paper>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              PAGE CHARGES AMOUNT (₹)
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#16a34a" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              ₹{medaTotalCharges.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </Typography>
          </Paper>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              DATA STRUCTURE
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#7c3aed" sx={{ fontSize: { xs: '1.15rem', sm: '1.35rem' } }}>
              Power BI Normalized
            </Typography>
          </Paper>
        </Box>
      ) : (
        <Box 
          sx={{ 
            width: '100%',
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, 
            gap: { xs: 1.5, sm: 2.25 },
            mb: { xs: 2.5, md: 3.5 }
          }}
        >
          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              TOTAL DISTRICTS
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#0f172a" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              {kusumTotalCount} Districts
            </Typography>
          </Paper>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              PAGE BENEFICIARIES PAID
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#0284c7" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              {kusumTotalPaid.toLocaleString()}
            </Typography>
          </Paper>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              SELECTED BY SUPPLIERS
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#7c3aed" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              {kusumTotalSelected.toLocaleString()}
            </Typography>
          </Paper>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff', minWidth: 0 }}>
            <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
              ESTABLISHED PUMPS
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#16a34a" sx={{ fontSize: { xs: '1.25rem', sm: '1.45rem' } }}>
              {kusumTotalPumps.toLocaleString()}
            </Typography>
          </Paper>
        </Box>
      )}

      {/* 🚀 TABLE CONTAINER */}
      <Paper 
        elevation={0} 
        sx={{ 
          border: '1.5px solid #e2e8f0', 
          borderRadius: { xs: 3, md: 4 }, 
          overflow: 'hidden',
          bgcolor: '#ffffff',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
        }}
      >
        {/* Table Top Header & Search Bar */}
        <Box
          sx={{
            p: { xs: 1.5, sm: 2 },
            px: { xs: 1.75, sm: 3 },
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', md: 'center' },
            gap: 1.5
          }}
        >
          {selectedApi === 'MEDA' ? (
            <Box
              component="form"
              onSubmit={handleMedaSearchSubmit}
              sx={{ display: 'flex', gap: 1, alignItems: 'center', width: { xs: '100%', md: 420 } }}
            >
              <TextField
                size="small"
                fullWidth
                placeholder="Search agreement, generator, circle..."
                value={medaSearch}
                onChange={(e) => setMedaSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={17} color="#94a3b8" />
                    </InputAdornment>
                  ),
                }}
                sx={{ flex: 1, minWidth: 0 }}
              />
              <Button type="submit" variant="outlined" size="small" sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none', minHeight: 40, px: 2, flexShrink: 0 }}>
                Search
              </Button>
            </Box>
          ) : (
            <Box
              component="form"
              onSubmit={handleKusumSearchSubmit}
              sx={{ display: 'flex', gap: 1, alignItems: 'center', width: { xs: '100%', md: 420 } }}
            >
              <TextField
                size="small"
                fullWidth
                placeholder="Search district, division..."
                value={kusumSearch}
                onChange={(e) => setKusumSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={17} color="#94a3b8" />
                    </InputAdornment>
                  ),
                }}
                sx={{ flex: 1, minWidth: 0 }}
              />
              <Button type="submit" variant="outlined" size="small" sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none', minHeight: 40, px: 2, flexShrink: 0 }}>
                Search
              </Button>
            </Box>
          )}

          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
            Showing {selectedApi === 'MEDA' ? medaData.length : kusumData.length} of {selectedApi === 'MEDA' ? medaTotalCount : kusumTotalCount} structured rows
          </Typography>
        </Box>

        {/* ==================== MEDA CREDIT NOTES DATA ==================== */}
        {selectedApi === 'MEDA' && (
          <>
            {/* Mobile Card List (< md) */}
            <Box sx={{ display: { xs: 'block', md: 'none' }, p: 1.5 }}>
              {medaLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                  <CircularProgress size={26} color="success" />
                </Box>
              ) : medaData.length === 0 ? (
                <Stack alignItems="center" spacing={1} sx={{ py: 5, px: 2, textAlign: 'center', color: '#64748b' }}>
                  <Database size={32} color="#94a3b8" />
                  <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                    No MEDA Credit Notes Found
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Run a MEDA sync job from the &quot;Fetch Data&quot; page to populate records.
                  </Typography>
                </Stack>
              ) : (
                <Stack spacing={1.5}>
                  {medaData.map((row) => (
                    <Paper
                      key={row.id}
                      variant="outlined"
                      sx={{ p: 1.75, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1} sx={{ mb: 1 }}>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="caption" color="#64748b" fontWeight={700}>
                            AGREEMENT ID
                          </Typography>
                          <Typography variant="subtitle2" fontWeight={800} color="#0f172a" sx={{ overflowWrap: 'anywhere' }}>
                            {row.agreement_id}
                          </Typography>
                        </Box>
                        <Chip
                          label={row.source || row.credit_note_type || 'RE'}
                          size="small"
                          sx={{ fontWeight: 800, fontSize: '0.68rem', bgcolor: '#ecfdf5', color: '#047857', flexShrink: 0 }}
                        />
                      </Stack>

                      <Typography variant="body2" fontWeight={700} color="#334155" sx={{ mb: 1, overflowWrap: 'anywhere' }}>
                        {row.generator_name || '-'}
                      </Typography>

                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 1 }}>
                        <Box sx={{ bgcolor: '#ffffff', p: 1, borderRadius: 2, border: '1px solid #e2e8f0' }}>
                          <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.65rem', display: 'block' }}>
                            kWh UNIT
                          </Typography>
                          <Typography variant="body2" fontWeight={800} color="#0284c7">
                            {parseFloat(row.kwh_unit || 0).toLocaleString()}
                          </Typography>
                        </Box>
                        <Box sx={{ bgcolor: '#ffffff', p: 1, borderRadius: 2, border: '1px solid #e2e8f0' }}>
                          <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.65rem', display: 'block' }}>
                            CHARGES (₹)
                          </Typography>
                          <Typography variant="body2" fontWeight={800} color="#16a34a">
                            ₹{parseFloat(row.kwh_charges || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </Typography>
                        </Box>
                      </Box>

                      <Stack direction="row" justifyContent="space-between" flexWrap="wrap" gap={0.75} sx={{ fontSize: '0.75rem', color: '#64748b' }}>
                        <span>{formatDate(row.credit_note_from_date)} &rarr; {formatDate(row.credit_note_to_date)}</span>
                        <span>Rate: ₹{parseFloat(row.kwh_rate || 0).toFixed(4)}</span>
                      </Stack>
                      <Typography variant="caption" color="#64748b" sx={{ display: 'block', mt: 0.5 }}>
                        Circle/Zone: {row.circle_name || row.zone_name || '-'}
                      </Typography>
                    </Paper>
                  ))}
                </Stack>
              )}
            </Box>

            {/* Desktop Table (>= md) */}
            <TableContainer sx={{ display: { xs: 'none', md: 'block' }, maxWidth: '100%', overflowX: 'auto' }}>
              <Table sx={{ minWidth: 950 }}>
                <TableHead>
                  <TableRow sx={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)', borderBottom: '2px solid #cbd5e1' }}>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Agreement ID</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Generator / Developer</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Source / Type</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Period (From - To)</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }} align="right">kWh Unit</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }} align="right">Rate (₹)</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }} align="right">Charges (₹)</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Circle / Zone</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {medaLoading ? (
                    <TableRow>
                      <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                        <CircularProgress size={26} color="success" />
                      </TableCell>
                    </TableRow>
                  ) : medaData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} align="center" sx={{ py: 6, color: '#64748b' }}>
                        <Stack alignItems="center" spacing={1}>
                          <Database size={32} color="#94a3b8" />
                          <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                            No MEDA Credit Notes Found
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Run a MEDA sync job from the "Fetch Data" page to populate records.
                          </Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ) : (
                    medaData.map((row) => (
                      <TableRow key={row.id} sx={{ bgcolor: '#ffffff', '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.05)' } }}>
                        <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{row.agreement_id}</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#334155' }}>{row.generator_name || '-'}</TableCell>
                        <TableCell>
                          <Chip label={row.source || row.credit_note_type || 'RE'} size="small" sx={{ fontWeight: 800, fontSize: '0.7rem', bgcolor: '#ecfdf5', color: '#047857' }} />
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.82rem', color: '#475569' }}>
                          {formatDate(row.credit_note_from_date)} &rarr; {formatDate(row.credit_note_to_date)}
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700, color: '#0284c7' }}>
                          {parseFloat(row.kwh_unit || 0).toLocaleString()}
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600, color: '#475569' }}>
                          {parseFloat(row.kwh_rate || 0).toFixed(4)}
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, color: '#16a34a' }}>
                          ₹{parseFloat(row.kwh_charges || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.82rem', color: '#64748b' }}>
                          {row.circle_name || row.zone_name || '-'}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[10, 25, 50]}
              component="div"
              count={medaTotalCount}
              rowsPerPage={medaRowsPerPage}
              page={medaPage}
              onPageChange={(_, newPage) => setMedaPage(newPage)}
              onRowsPerPageChange={(e) => {
                setMedaRowsPerPage(parseInt(e.target.value, 10));
                setMedaPage(0);
              }}
              sx={{
                '.MuiTablePagination-toolbar': {
                  flexWrap: 'wrap',
                  justifyContent: { xs: 'center', sm: 'flex-end' },
                  px: { xs: 1, sm: 2 },
                  gap: 0.5,
                },
                '.MuiTablePagination-spacer': {
                  display: { xs: 'none', sm: 'block' },
                },
              }}
            />
          </>
        )}

        {/* ==================== KUSUM DISTRICT DATA ==================== */}
        {selectedApi === 'KUSUM' && (
          <>
            {/* Mobile Card List (< md) */}
            <Box sx={{ display: { xs: 'block', md: 'none' }, p: 1.5 }}>
              {kusumLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                  <CircularProgress size={26} color="warning" />
                </Box>
              ) : kusumData.length === 0 ? (
                <Stack alignItems="center" spacing={1} sx={{ py: 5, px: 2, textAlign: 'center', color: '#64748b' }}>
                  <SunMedium size={32} color="#94a3b8" />
                  <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                    No KUSUM District Data Found
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Run a KUSUM sync job from the &quot;Fetch Data&quot; page to populate live records.
                  </Typography>
                </Stack>
              ) : (
                <Stack spacing={1.5}>
                  {kusumData.map((row) => (
                    <Paper
                      key={row.id}
                      variant="outlined"
                      sx={{ p: 1.75, borderRadius: 3, bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1} sx={{ mb: 1 }}>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
                            {row.district}
                          </Typography>
                          <Typography variant="caption" color="#64748b" fontWeight={600}>
                            Division: {row.division || '-'}
                          </Typography>
                        </Box>
                        <Chip
                          label={row.scheme_type}
                          size="small"
                          sx={{ fontWeight: 800, fontSize: '0.68rem', bgcolor: '#fef3c7', color: '#b45309', flexShrink: 0 }}
                        />
                      </Stack>

                      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                        <Box sx={{ bgcolor: '#ffffff', p: 1, borderRadius: 2, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                          <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.62rem', display: 'block' }}>
                            PAID
                          </Typography>
                          <Typography variant="body2" fontWeight={800} color="#0284c7">
                            {Number(row.beneficiaries_paid).toLocaleString()}
                          </Typography>
                        </Box>
                        <Box sx={{ bgcolor: '#ffffff', p: 1, borderRadius: 2, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                          <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.62rem', display: 'block' }}>
                            SELECTED
                          </Typography>
                          <Typography variant="body2" fontWeight={800} color="#7c3aed">
                            {Number(row.beneficiaries_selected_by_suppliers).toLocaleString()}
                          </Typography>
                        </Box>
                        <Box sx={{ bgcolor: '#ffffff', p: 1, borderRadius: 2, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                          <Typography variant="caption" color="#64748b" fontWeight={700} sx={{ fontSize: '0.62rem', display: 'block' }}>
                            PUMPS
                          </Typography>
                          <Typography variant="body2" fontWeight={800} color="#16a34a">
                            {Number(row.number_of_established_pumps).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  ))}
                </Stack>
              )}
            </Box>

            {/* Desktop Table (>= md) */}
            <TableContainer sx={{ display: { xs: 'none', md: 'block' }, maxWidth: '100%', overflowX: 'auto' }}>
              <Table sx={{ minWidth: 850 }}>
                <TableHead>
                  <TableRow sx={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)', borderBottom: '2px solid #cbd5e1' }}>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>District</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Division</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }}>Scheme Type</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }} align="right">Beneficiaries Paid</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }} align="right">Selected By Suppliers</TableCell>
                    <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase', py: 1.8 }} align="right">Established Pumps</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {kusumLoading ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                        <CircularProgress size={26} color="warning" />
                      </TableCell>
                    </TableRow>
                  ) : kusumData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 6, color: '#64748b' }}>
                        <Stack alignItems="center" spacing={1}>
                          <SunMedium size={32} color="#94a3b8" />
                          <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                            No KUSUM District Data Found
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Run a KUSUM sync job from the "Fetch Data" page to populate live records.
                          </Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ) : (
                    kusumData.map((row) => (
                      <TableRow key={row.id} sx={{ bgcolor: '#ffffff', '&:hover': { bgcolor: 'rgba(245, 158, 11, 0.05)' } }}>
                        <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{row.district}</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>{row.division || '-'}</TableCell>
                        <TableCell>
                          <Chip label={row.scheme_type} size="small" sx={{ fontWeight: 800, fontSize: '0.7rem', bgcolor: '#fef3c7', color: '#b45309' }} />
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700, color: '#0284c7' }}>
                          {Number(row.beneficiaries_paid).toLocaleString()}
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700, color: '#7c3aed' }}>
                          {Number(row.beneficiaries_selected_by_suppliers).toLocaleString()}
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, color: '#16a34a', fontSize: '0.95rem' }}>
                          {Number(row.number_of_established_pumps).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[10, 25, 50]}
              component="div"
              count={kusumTotalCount}
              rowsPerPage={kusumRowsPerPage}
              page={kusumPage}
              onPageChange={(_, newPage) => setKusumPage(newPage)}
              onRowsPerPageChange={(e) => {
                setKusumRowsPerPage(parseInt(e.target.value, 10));
                setKusumPage(0);
              }}
              sx={{
                '.MuiTablePagination-toolbar': {
                  flexWrap: 'wrap',
                  justifyContent: { xs: 'center', sm: 'flex-end' },
                  px: { xs: 1, sm: 2 },
                  gap: 0.5,
                },
                '.MuiTablePagination-spacer': {
                  display: { xs: 'none', sm: 'block' },
                },
              }}
            />
          </>
        )}
      </Paper>
    </Box>
  );
};

export default MedaStructuredData;
