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
  Grid
} from '@mui/material';
import { formatCount } from '../../utils/numberFormat';
import { 
  Activity, 
  RefreshCw, 
  Eye, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Copy, 
  Check, 
  Send, 
  Terminal 
} from 'lucide-react';
import { medaApi } from '../../services/medaApi';

const MedaApiLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  const [modalType, setModalType] = useState(null); // 'request' or 'response'
  const [selectedLog, setSelectedLog] = useState(null);
  const [copied, setCopied] = useState(false);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await medaApi.getRequestLogs({
        page: page + 1,
        page_size: rowsPerPage,
      });
      setLogs(data.results || []);
      setTotalCount(data.count || 0);
    } catch (err) {
      console.error('Error fetching API logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, rowsPerPage]);

  const handleOpenModal = (log, type) => {
    setSelectedLog(log);
    setModalType(type);
    setCopied(false);
  };

  const getModalContent = () => {
    if (!selectedLog) return null;
    if (modalType === 'request') {
      return {
        method: selectedLog.request_method || 'GET',
        url: selectedLog.request_url || selectedLog.endpoint,
        headers: selectedLog.request_headers || { 'Content-Type': 'application/json' },
        body: selectedLog.request_body || null,
      };
    }
    return {
      status: selectedLog.response_status || 200,
      response_time: `${selectedLog.response_time || 0}s`,
      records_received: selectedLog.records_received || 0,
      error_message: selectedLog.error_message || null,
    };
  };

  const handleCopyJson = () => {
    const content = getModalContent();
    if (content) {
      navigator.clipboard.writeText(JSON.stringify(content, null, 2));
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

  const getStatusChip = (statusCode) => {
    if (!statusCode) return <Chip label="Failed" color="error" size="small" sx={{ fontWeight: 800 }} />;
    if (statusCode >= 200 && statusCode < 300) {
      return (
        <Chip 
          label={`${statusCode} OK`} 
          size="small" 
          sx={{ bgcolor: '#eef2fb', color: '#1e2e66', fontWeight: 800, fontSize: '0.72rem' }} 
        />
      );
    }
    return (
      <Chip 
        label={`${statusCode}`} 
        size="small" 
        sx={{ bgcolor: '#fef2f2', color: '#b91c1c', fontWeight: 800, fontSize: '0.72rem' }} 
      />
    );
  };

  // KPI Computations
  const successLogsCount = logs.filter(l => (l.response_status >= 200 && l.response_status < 300) || !l.error_message).length;
  const avgResponseTime = logs.length > 0 ? (logs.reduce((a, b) => a + (parseFloat(b.response_time) || 0), 0) / logs.length).toFixed(2) : '0.00';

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
              <Activity size={16} />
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
                API Request Logs & Audit Trail
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'rgba(219, 227, 244, 0.78) !important', fontWeight: 500, lineHeight: 1.4, fontSize: '0.6875rem', mt: 0.25 }}
              >
                Complete HTTP audit trail of all outbound REST API calls to Mahadiscom MEDA endpoints.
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
              onClick={fetchLogs}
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
              Refresh Logs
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
              <Send size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                TOTAL HTTP CALLS
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#0f172a" noWrap sx={{ fontSize: '1.25rem' }}>
                {formatCount(totalCount)} Requests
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
                200 OK RESPONSES
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#1e2e66" noWrap sx={{ fontSize: '1.25rem' }}>
                {formatCount(successLogsCount)} Passed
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
              <Clock size={22} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="#64748b" fontWeight={800} sx={{ letterSpacing: '0.5px', fontSize: '0.68rem', display: 'block', mb: 0.2 }}>
                AVG LATENCY
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#0f172a" noWrap sx={{ fontSize: '1.25rem' }}>
                {avgResponseTime}s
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
                AUDIT ENGINE
              </Typography>
              <Typography variant="h5" fontWeight={800} color="#7c3aed" noWrap sx={{ fontSize: '1.25rem' }}>
                100% Monitored
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>

      {/* 🚀 FULL-WIDTH HIGH-END DATA TABLE */}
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
        <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
          <Table sx={{ minWidth: 950 }}>
            <TableHead>
              <TableRow 
                sx={{ 
                  background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderBottom: '2px solid #cbd5e1'
                }}
              >
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  <Stack direction="row" alignItems="center" spacing={0.8}>
                    <Clock size={13} color="#64748b" />
                    <span>Request Time</span>
                  </Stack>
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  <Stack direction="row" alignItems="center" spacing={0.8}>
                    <Terminal size={13} color="#64748b" />
                    <span>API Endpoint</span>
                  </Stack>
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  Month Parameter
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  HTTP Status
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  Response Time
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  Records
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }}>
                  Status
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }} align="center">
                  View Request
                </TableCell>
                <TableCell sx={{ color: '#1e293b', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', py: 1.8 }} align="center">
                  View Response
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="center">
                      <CircularProgress size={24} color="success" />
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        Loading API request audit trail logs...
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : logs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 6, color: '#64748b' }}>
                    <Stack alignItems="center" spacing={1}>
                      <Activity size={32} color="#94a3b8" />
                      <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                        No API Logs Found
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Click "Fetch Data" in the navigation drawer to issue HTTP requests.
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log, idx) => (
                  <TableRow 
                    key={log.id} 
                    sx={{ 
                      bgcolor: '#ffffff',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.05)' }
                    }}
                  >
                    <TableCell sx={{ fontSize: '0.84rem', color: '#475569' }}>{formatDate(log.created_at)}</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{log.endpoint}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0284c7' }}>{log.month || '-'}</TableCell>
                    <TableCell>{getStatusChip(log.response_status)}</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>{log.response_time}s</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{log.records_received || 0}</TableCell>
                    <TableCell>
                      {log.error_message ? (
                        <Chip label="Error" size="small" sx={{ bgcolor: '#fef2f2', color: '#b91c1c', fontWeight: 800, fontSize: '0.72rem' }} />
                      ) : (
                        <Chip label="Success" size="small" sx={{ bgcolor: '#eef2fb', color: '#1e2e66', fontWeight: 800, fontSize: '0.72rem' }} />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleOpenModal(log, 'request')}
                        startIcon={<Send size={13} />}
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
                        Request
                      </Button>
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleOpenModal(log, 'response')}
                        startIcon={<Terminal size={13} />}
                        sx={{ 
                          textTransform: 'none', 
                          borderRadius: 2,
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          borderColor: '#cbd5e1',
                          color: '#0284c7',
                          '&:hover': { bgcolor: '#f0f9ff', borderColor: '#0284c7' }
                        }}
                      >
                        Response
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

      {/* Terminal Inspection Modal */}
      <Dialog 
        open={!!modalType} 
        onClose={() => setModalType(null)} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, overflow: 'hidden' }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, bgcolor: '#0f172a', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2.5 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: modalType === 'request' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(59, 130, 246, 0.2)', color: modalType === 'request' ? '#38bdf8' : '#93c5fd', display: 'flex' }}>
              {modalType === 'request' ? <Send size={20} /> : <Terminal size={20} />}
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={800} color="#ffffff">
                {modalType === 'request' ? 'HTTP Request Audit Payload' : 'HTTP Response Payload'} (Log #{selectedLog?.id})
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Captured on {formatDate(selectedLog?.created_at)}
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
              color: modalType === 'request' ? '#38bdf8' : (selectedLog?.error_message ? '#f87171' : '#93c5fd'),
              fontSize: '0.85rem',
              fontFamily: 'Consolas, Monaco, "Andale Mono", monospace',
              maxHeight: 480,
              overflowY: 'auto',
              lineHeight: 1.6
            }}
          >
            {JSON.stringify(getModalContent(), null, 2)}
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button 
            onClick={() => setModalType(null)} 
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

export default MedaApiLogs;
