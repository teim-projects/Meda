import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Stack,
  Grid,
  Tooltip
} from '@mui/material';
import { formatCount } from '../../utils/numberFormat';
import { 
  Database, 
  FileText, 
  RefreshCw, 
  Code2, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Copy, 
  Check 
} from 'lucide-react';
import { medaApi } from '../../services/medaApi';

const MedaRawData = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [apiSourceFilter, setApiSourceFilter] = useState('ALL'); // 'ALL' | 'MEDA' | 'KUSUM'

  const [selectedJson, setSelectedJson] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchRawRecords = async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        page_size: rowsPerPage,
      };
      if (apiSourceFilter !== 'ALL') {
        params.api_source = apiSourceFilter;
      }
      const data = await medaApi.getRawRecords(params);
      setRecords(data.results || []);
      setTotalCount(data.count || 0);
    } catch (err) {
      console.error('Error fetching raw records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRawRecords();
  }, [page, rowsPerPage, apiSourceFilter]);

  const handleOpenJson = (rawRecord) => {
    setSelectedJson(rawRecord);
    setModalOpen(true);
    setCopied(false);
  };

  const handleCopyJson = () => {
    if (selectedJson?.raw_json) {
      navigator.clipboard.writeText(JSON.stringify(selectedJson.raw_json, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleString();
    } catch {
      return dateStr;
    }
  };

  // KPI Metrics Calculation
  const processedCount = records.filter(r => r.processed).length;
  const totalParsedRecords = records.reduce((acc, r) => acc + (r.records_count || 0), 0);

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
                color: '#c7d3ef',
                flexShrink: 0
              }}
            >
              <Database size={16} />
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
                Raw MEDA API Data Storage
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'rgba(219, 227, 244, 0.78) !important', fontWeight: 500, lineHeight: 1.4, fontSize: '0.6875rem', mt: 0.25 }}
              >
                Verbatim, un-modified raw JSON API payloads received directly from Mahadiscom MEDA REST API servers.
              </Typography>
            </Box>
          </Box>

          <Stack
            direction="row"
            spacing={1.25}
            alignItems="center"
            sx={{ zIndex: 1, ml: { md: 'auto' }, flexShrink: 0 }}
          >
            <Button
              variant="contained"
              onClick={fetchRawRecords}
              disabled={loading}
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.22)' },
                py: 0.7,
                px: 1.75,
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.75rem',
                textTransform: 'none',
                boxShadow: 'none'
              }}
              startIcon={<RefreshCw size={14} className={loading ? 'spin' : ''} />}
            >
              Refresh Repository
            </Button>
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
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(37, 99, 235, 0.08)', borderColor: '#93c5fd' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#eff6ff', border: '1px solid #dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Database size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                RAW PAYLOADS STORED
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#0f172a" noWrap sx={{ fontSize: '1.25rem' }}>
                {formatCount(totalCount)} Payloads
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
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(30, 46, 102, 0.08)', borderColor: '#93a8df' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#eef2fb', border: '1px solid #c7d3ef', color: '#1e2e66', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <CheckCircle2 size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                PROCESSED ITEMS
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#1e2e66" noWrap sx={{ fontSize: '1.25rem' }}>
                {formatCount(processedCount)} Processed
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
            '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 8px 25px rgba(2, 132, 199, 0.08)', borderColor: '#7dd3fc' }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.8, bgcolor: '#e0f2fe', border: '1px solid #bae6fd', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <FileText size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                PARSED JSON RECORDS
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#0f172a" noWrap sx={{ fontSize: '1.25rem' }}>
                {formatCount(totalParsedRecords)} Records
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
              <ShieldCheck size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                AUDIT INTEGRITY
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#7c3aed" noWrap sx={{ fontSize: '1.25rem' }}>
                100% Verbatim
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>

      {/* 🚀 FILTER BAR & DATA TABLE */}
      <Paper 
        elevation={0} 
        sx={{ 
          border: '1.5px solid #e2e8f0', 
          borderRadius: 4, 
          overflow: 'hidden',
          bgcolor: '#ffffff',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          mb: 3
        }}
      >
        {/* Table Top Controls & Filter Bar */}
        <Box sx={{ p: 2, px: 3, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Database size={18} color="#0284c7" />
            <Typography variant="subtitle2" fontWeight={800} color="#0f172a">
              Raw Payload Ledger
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1}>
            {['ALL', 'MEDA', 'KUSUM'].map((src) => (
              <Chip
                key={src}
                label={src === 'ALL' ? 'All Sources' : (src === 'MEDA' ? 'MEDA API' : 'KUSUM API')}
                clickable
                onClick={() => setApiSourceFilter(src)}
                sx={{
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  bgcolor: apiSourceFilter === src
                    ? (src === 'KUSUM' ? '#d97706' : (src === 'MEDA' ? '#1e2e66' : '#0f172a'))
                    : '#f1f5f9',
                  color: apiSourceFilter === src ? '#ffffff' : '#475569',
                  '&:hover': {
                    bgcolor: apiSourceFilter === src
                      ? (src === 'KUSUM' ? '#b45309' : (src === 'MEDA' ? '#16224d' : '#1e293b'))
                      : '#e2e8f0'
                  }
                }}
              />
            ))}
          </Stack>
        </Box>

        <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
          <Table sx={{ minWidth: 800 }}>
            <TableHead>
              <TableRow 
                sx={{ 
                  background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderBottom: '2px solid #cbd5e1'
                }}
              >
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>Record ID</TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>API Source</TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>Parameter / Tag</TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>Fetched Timestamp</TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>Records Count</TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>Status</TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="center">
                      <CircularProgress size={24} color="primary" />
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        Loading raw API payload records...
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : records.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6, color: '#64748b' }}>
                    <Stack alignItems="center" spacing={1}>
                      <Database size={32} color="#94a3b8" />
                      <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                        No Raw JSON Records Found {apiSourceFilter !== 'ALL' ? `for ${apiSourceFilter}` : ''}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Click "Fetch Data" to run a synchronization job and store raw payloads.
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : (
                records.map((rec, idx) => (
                  <TableRow 
                    key={rec.id} 
                    sx={{ 
                      bgcolor: '#ffffff',
                      '&:hover': { bgcolor: 'rgba(30, 46, 102, 0.04)' }
                    }}
                  >
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>#{rec.id}</TableCell>
                    <TableCell>
                      <Chip
                        label={rec.api_source || 'MEDA'}
                        size="small"
                        sx={{
                          fontWeight: 800,
                          fontSize: '0.68rem',
                          bgcolor: rec.api_source === 'KUSUM' ? '#fef3c7' : '#eef2fb',
                          color: rec.api_source === 'KUSUM' ? '#b45309' : '#1e2e66',
                          border: rec.api_source === 'KUSUM' ? '1px solid #fde68a' : '1px solid #c7d3ef'
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0284c7' }}>{rec.month || 'LIVE'}</TableCell>
                    <TableCell sx={{ fontSize: '0.84rem', color: '#475569' }}>{formatDate(rec.created_at)}</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{rec.records_count}</TableCell>
                    <TableCell>
                      {rec.processed ? (
                        <Chip 
                          label="Processed" 
                          size="small"
                          sx={{ bgcolor: '#eef2fb', color: '#1e2e66', fontWeight: 800, fontSize: '0.72rem' }} 
                        />
                      ) : (
                        <Chip 
                          label="Pending" 
                          size="small"
                          sx={{ bgcolor: '#fef3c7', color: '#b45309', fontWeight: 800, fontSize: '0.72rem' }} 
                        />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleOpenJson(rec)}
                        startIcon={<Code2 size={14} />}
                        sx={{ 
                          textTransform: 'none', 
                          borderRadius: 2,
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          borderColor: '#cbd5e1',
                          color: '#0f172a',
                          '&:hover': { bgcolor: '#f1f5f9', borderColor: '#1e2e66' }
                        }}
                      >
                        View JSON
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={totalCount}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          sx={{ borderTop: '1px solid #e2e8f0', bgcolor: '#ffffff' }}
        />
      </Paper>

      {/* JSON Viewer Console Modal */}
      <Dialog 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, overflow: 'hidden' }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, bgcolor: '#0f172a', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2.5 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd', display: 'flex' }}>
              <Code2 size={20} />
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={800} color="#ffffff">
                Original MEDA JSON Response (Record #{selectedJson?.id})
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Un-modified API payload captured on {formatDate(selectedJson?.created_at)}
              </Typography>
            </Box>
          </Stack>

          <Button
            size="small"
            onClick={handleCopyJson}
            startIcon={copied ? <Check size={14} color="#93c5fd" /> : <Copy size={14} />}
            sx={{ 
              color: copied ? '#93c5fd' : '#e2e8f0', 
              border: '1px solid rgba(255,255,255,0.2)',
              textTransform: 'none',
              borderRadius: 2,
              px: 2
            }}
          >
            {copied ? 'Copied!' : 'Copy JSON'}
          </Button>
        </DialogTitle>
        
        <DialogContent sx={{ p: 0, bgcolor: '#0f172a' }}>
          <Box
            component="pre"
            sx={{
              p: 3,
              m: 0,
              bgcolor: '#0f172a',
              color: '#93c5fd',
              fontSize: '0.85rem',
              fontFamily: 'Consolas, Monaco, "Andale Mono", monospace',
              maxHeight: 480,
              overflowY: 'auto',
              lineHeight: 1.6
            }}
          >
            {selectedJson?.raw_json ? JSON.stringify(selectedJson.raw_json, null, 2) : 'No JSON data available.'}
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: 2, bgcolor: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button 
            onClick={() => setModalOpen(false)} 
            variant="contained"
            sx={{ bgcolor: '#1e2e66', '&:hover': { bgcolor: '#31478f' }, textTransform: 'none', borderRadius: 2, fontWeight: 700 }}
          >
            Close Terminal
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MedaRawData;
