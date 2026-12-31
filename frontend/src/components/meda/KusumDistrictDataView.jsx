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
import { formatCount, formatIndianPaginationRows } from '../../utils/numberFormat';
import { 
  SunMedium, 
  Search, 
  RefreshCw, 
  Sparkles, 
  Layers, 
  Activity,
  Zap,
  CheckCircle2,
  Users,
  ShieldCheck
} from 'lucide-react';
import { medaApi } from '../../services/medaApi';

const KusumDistrictDataView = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await medaApi.getKusumDistrictData({
        page: page + 1,
        page_size: rowsPerPage,
        search: search.trim() || undefined
      });
      setData(res.results || []);
      setTotalCount(res.count || 0);
    } catch (err) {
      console.error('Error fetching KUSUM district data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, rowsPerPage]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchData();
  };

  // Aggregated totals for current page
  const totalPaid = data.reduce((acc, row) => acc + (row.beneficiaries_paid || 0), 0);
  const totalSelected = data.reduce((acc, row) => acc + (row.beneficiaries_selected_by_suppliers || 0), 0);
  const totalPumps = data.reduce((acc, row) => acc + (row.number_of_established_pumps || 0), 0);

  return (
    <Box sx={{ width: '100%', p: { xs: 1, md: 1.5 }, pb: 8 }}>
      
      {/* 🌟 COMPACT EXECUTIVE HERO HEADER */}
      <Paper
        elevation={0}
        sx={{
          py: { xs: 1.5, sm: 1.75 },
          px: { xs: 2, sm: 3 },
          mb: 2.5,
          borderRadius: '16px',
          background: 'linear-gradient(125deg, #0f172a 0%, #1e293b 55%, #b45309 100%)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(15, 23, 42, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.35)'
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={1.5}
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
                color: '#fbbf24',
                flexShrink: 0,
              }}
            >
              <SunMedium size={16} />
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
                KUSUM District-wise Live Statistics
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'rgba(219, 227, 244, 0.78) !important', fontWeight: 500, lineHeight: 1.4, fontSize: '0.6875rem', mt: 0.25 }}
              >
                Normalized table view populated directly from https://kusum.mahaurja.com/cm_dashboard_api/getDistrictWiseData.
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ zIndex: 1 }}>
            <Button
              variant="contained"
              onClick={fetchData}
              startIcon={<RefreshCw size={14} />}
              sx={{
                py: 0.7,
                px: 1.75,
                bgcolor: 'rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.75rem',
                borderRadius: '10px',
                textTransform: 'none',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                boxShadow: 'none',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.22)' }
              }}
            >
              Refresh Table
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* 🚀 KPI SUMMARY METRICS DECK */}
      <Box 
        sx={{ 
          width: '100%',
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
          gap: 2.5,
          mb: 3.5
        }}
      >
        <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff' }}>
          <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
            TOTAL DISTRICTS STORED
          </Typography>
          <Typography variant="h5" fontWeight={800} color="#0f172a">
            {totalCount} Districts
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff' }}>
          <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
            PAGE BENEFICIARIES PAID
          </Typography>
          <Typography variant="h5" fontWeight={800} color="#0284c7">
            {formatCount(totalPaid)}
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff' }}>
          <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
            SELECTED BY SUPPLIERS
          </Typography>
          <Typography variant="h5" fontWeight={800} color="#7c3aed">
            {formatCount(totalSelected)}
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, border: '1.5px solid #e2e8f0', bgcolor: '#ffffff' }}>
          <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', display: 'block', mb: 0.5 }}>
            ESTABLISHED PUMPS
          </Typography>
          <Typography variant="h5" fontWeight={800} color="#1e2e66">
            {formatCount(totalPumps)}
          </Typography>
        </Paper>
      </Box>

      {/* 🚀 SEARCH & DATA TABLE */}
      <Paper 
        elevation={0} 
        sx={{ 
          border: '1.5px solid #e2e8f0', 
          borderRadius: 4, 
          overflow: 'hidden',
          bgcolor: '#ffffff',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
        }}
      >
        {/* Table Top Controls & Search Bar */}
        <Box sx={{ p: 2, px: 3, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <TextField
              size="small"
              placeholder="Search district, division..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} color="#94a3b8" />
                  </InputAdornment>
                ),
              }}
              sx={{ width: { xs: 220, sm: 280 } }}
            />
            <Button type="submit" variant="outlined" size="small" sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}>
              Search
            </Button>
          </form>

          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Showing {formatCount(data.length)} of {formatCount(totalCount)} records
          </Typography>
        </Box>

        <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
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
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <CircularProgress size={26} color="warning" />
                  </TableCell>
                </TableRow>
              ) : data.length === 0 ? (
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
                data.map((row) => (
                  <TableRow key={row.id} sx={{ bgcolor: '#ffffff', '&:hover': { bgcolor: 'rgba(245, 158, 11, 0.05)' } }}>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{row.district}</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#475569' }}>{row.division || '-'}</TableCell>
                    <TableCell>
                      <Chip label={row.scheme_type} size="small" sx={{ fontWeight: 800, fontSize: '0.7rem', bgcolor: '#fef3c7', color: '#b45309' }} />
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: '#0284c7' }}>
                      {formatCount(row.beneficiaries_paid)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: '#7c3aed' }}>
                      {formatCount(row.beneficiaries_selected_by_suppliers)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, color: '#1e2e66', fontSize: '0.95rem' }}>
                      {formatCount(row.number_of_established_pumps)}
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
          count={totalCount}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          labelDisplayedRows={formatIndianPaginationRows}
        />
      </Paper>
    </Box>
  );
};

export default KusumDistrictDataView;
