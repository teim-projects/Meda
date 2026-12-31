import React, { useState, useEffect, useRef } from 'react';
import { Download, FileText, ChevronDown } from 'lucide-react';
import './OfficialPrintReport.css';

export const triggerOfficialPdfPrint = (docTitle) => {
  const originalTitle = document.title;
  document.title = docTitle || 'Maharashtra_RENEWABLE_ENERGY_COMMISSIONING_Status';
  window.print();
  setTimeout(() => {
    document.title = originalTitle;
  }, 1000);
};

const escapeHtml = (val) =>
  String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const triggerOfficialWordExport = (reportData = {}) => {
  const {
    docTitle = 'Maharashtra_RENEWABLE_ENERGY_COMMISSIONING_Status',
    kpiTitle = 'TOTAL RE COMMISSIONED CAPACITY',
    kpiSubtitle = '',
    kpiValue = '',
    kpiUnit = '',
    kpiSecondary = null,
    colTechHeader = 'ENERGY SOURCE / TECHNOLOGY',
    colExtraHeader = null,
    colCapHeader = 'INSTALLED CAPACITY (MW)',
    rows = [],
    totalLabel = 'TOTAL',
    totalExtraValue = null,
    totalValue = '',
  } = reportData;

  const formattedDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const hasExtraCol = Boolean(colExtraHeader);

  const tableRowsHtml = rows
    .map((row) => {
      const isSub = Boolean(row.isSubRow);
      const rowBg = isSub ? '#f8fafc' : '#ffffff';
      const srStyle = isSub
        ? 'text-align:center;font-size:9pt;color:#94a3b8;padding:6pt 10pt;border-right:1pt solid #e2e8f0;border-bottom:1pt solid #e2e8f0;'
        : 'text-align:center;font-size:10.5pt;font-weight:bold;color:#475569;padding:8pt 10pt;border-right:1pt solid #e2e8f0;border-bottom:1pt solid #e2e8f0;';
      const techStyle = isSub
        ? 'text-align:left;font-size:9.5pt;font-weight:600;color:#475569;padding:6pt 12pt 6pt 26pt;border-right:1pt solid #e2e8f0;border-bottom:1pt solid #e2e8f0;'
        : 'text-align:left;font-size:10.5pt;font-weight:bold;color:#0f172a;padding:8pt 12pt 8pt 14pt;border-right:1pt solid #e2e8f0;border-bottom:1pt solid #e2e8f0;';
      const extraStyle = isSub
        ? 'text-align:right;font-size:9.5pt;font-weight:600;color:#475569;padding:6pt 10pt;border-right:1pt solid #e2e8f0;border-bottom:1pt solid #e2e8f0;'
        : 'text-align:right;font-size:10pt;font-weight:bold;color:#1e293b;padding:8pt 10pt;border-right:1pt solid #e2e8f0;border-bottom:1pt solid #e2e8f0;';
      const capStyle = isSub
        ? 'text-align:right;font-size:10pt;font-weight:bold;color:#334155;padding:6pt 12pt;border-bottom:1pt solid #e2e8f0;'
        : 'text-align:right;font-size:11pt;font-weight:bold;color:#0f172a;padding:8pt 12pt;border-bottom:1pt solid #e2e8f0;';

      return `<tr style="background-color:${rowBg};">
        <td style="${srStyle}">${escapeHtml(row.sr)}</td>
        <td style="${techStyle}">${escapeHtml(row.label)}</td>
        ${hasExtraCol ? `<td style="${extraStyle}">${escapeHtml(row.extraValue)}</td>` : ''}
        <td style="${capStyle}">${escapeHtml(row.value)}</td>
      </tr>`;
    })
    .join('\n');

  const wordHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(docTitle)}</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page WordSection1 {
      size: 595.3pt 841.9pt;
      margin: 34pt 38pt 34pt 38pt;
    }
    div.WordSection1 {
      page: WordSection1;
      font-family: "Noto Sans", "Segoe UI", Calibri, Arial, sans-serif;
      color: #0f172a;
    }
  </style>
</head>
<body>
  <div class="WordSection1">
    <div style="text-align:center;margin-bottom:14pt;">
      <h1 style="margin:0 0 6pt 0;font-size:17pt;font-weight:800;color:#1e2e66;">
        Maharashtra RENEWABLE ENERGY COMMISSIONING Status
      </h1>
      <div style="font-size:10pt;color:#475569;margin-bottom:10pt;">
        Report Date: <strong style="color:#0f172a;">${escapeHtml(formattedDate)}</strong>
      </div>
      <div style="border-bottom:3pt solid #1e2e66;width:100%;height:1pt;"></div>
    </div>

    <table style="width:100%;border-collapse:collapse;border:1.5pt solid #93a8df;background-color:#eef2fb;margin:14pt 0 18pt 0;">
      <tr>
        <td colspan="2" style="background-color:#1e2e66;height:4pt;padding:0;font-size:1pt;line-height:4pt;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding:12pt 16pt;vertical-align:middle;width:65%;">
          <div style="font-size:10.5pt;font-weight:800;color:#1e2e66;text-transform:uppercase;letter-spacing:0.4pt;">
            ${escapeHtml(kpiTitle)}
          </div>
          <div style="font-size:9.5pt;font-weight:600;color:#334155;margin-top:3pt;">
            ${escapeHtml(kpiSubtitle)}
          </div>
          ${
            kpiSecondary
              ? `<div style="display:inline-block;margin-top:6pt;padding:3pt 8pt;background-color:#dbe4f6;border:1pt solid #93a8df;font-size:9pt;font-weight:bold;color:#1e2e66;">${escapeHtml(kpiSecondary)}</div>`
              : ''
          }
        </td>
        <td style="padding:12pt 16pt;vertical-align:middle;text-align:right;width:35%;white-space:nowrap;">
          <span style="font-size:22pt;font-weight:800;color:#16224d;">${escapeHtml(kpiValue)}</span>
          ${kpiUnit ? `<span style="font-size:13pt;font-weight:800;color:#1e2e66;"> ${escapeHtml(kpiUnit)}</span>` : ''}
        </td>
      </tr>
    </table>

    <table style="width:100%;border-collapse:collapse;border:1pt solid #cbd5e1;">
      <thead>
        <tr style="background-color:#1e2e66;">
          <th style="width:10%;padding:9pt 10pt;text-align:center;font-size:9pt;font-weight:800;color:#ffffff;text-transform:uppercase;border-right:1pt solid #31478f;">SR. NO.</th>
          <th style="width:${hasExtraCol ? '48%' : '62%'};padding:9pt 14pt;text-align:left;font-size:9pt;font-weight:800;color:#ffffff;text-transform:uppercase;border-right:1pt solid #31478f;">${escapeHtml(colTechHeader)}</th>
          ${
            hasExtraCol
              ? `<th style="width:22%;padding:9pt 10pt;text-align:right;font-size:9pt;font-weight:800;color:#ffffff;text-transform:uppercase;border-right:1pt solid #31478f;">${escapeHtml(colExtraHeader)}</th>`
              : ''
          }
          <th style="width:${hasExtraCol ? '20%' : '28%'};padding:9pt 12pt;text-align:right;font-size:9pt;font-weight:800;color:#ffffff;text-transform:uppercase;">${escapeHtml(colCapHeader)}</th>
        </tr>
      </thead>
      <tbody>
        ${tableRowsHtml}
      </tbody>
      <tfoot>
        <tr style="background-color:#eef2fb;border-top:2pt solid #1e2e66;">
          <td style="padding:10pt 10pt;text-align:center;font-size:11pt;font-weight:800;color:#1e2e66;border-right:1pt solid #c7d3ef;">&#10003;</td>
          <td style="padding:10pt 14pt;text-align:left;font-size:10pt;font-weight:800;color:#1e2e66;text-transform:uppercase;border-right:1pt solid #c7d3ef;">${escapeHtml(totalLabel)}</td>
          ${
            hasExtraCol
              ? `<td style="padding:10pt 10pt;text-align:right;font-size:10pt;font-weight:800;color:#1e2e66;border-right:1pt solid #c7d3ef;">${escapeHtml(totalExtraValue)}</td>`
              : ''
          }
          <td style="padding:10pt 12pt;text-align:right;font-size:11.5pt;font-weight:800;color:#16224d;">${escapeHtml(totalValue)}</td>
        </tr>
      </tfoot>
    </table>
  </div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', wordHtml], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${docTitle}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const ReportExportMenu = ({
  reportData,
  buttonClassName = 'btn-export-outlined',
  iconSize = 14,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handlePdf = () => {
    setOpen(false);
    triggerOfficialPdfPrint(reportData?.docTitle);
  };

  const handleWord = () => {
    setOpen(false);
    triggerOfficialWordExport(reportData);
  };

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={buttonClassName}
        title="Export Commissioning Report (PDF or Word)"
      >
        <Download size={iconSize} />
        <span>Export</span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-1.5 w-48 rounded-xl bg-white border border-slate-300 shadow-lg p-1.5 space-y-1.5 z-50 text-left"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handlePdf}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 hover:border-slate-300 flex items-center justify-start gap-2.5 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <Download size={14} className="text-rose-600 shrink-0" />
            <div className="min-w-0 text-left">
              <div className="leading-tight">PDF</div>
              <div className="text-[10px] font-medium text-slate-400">Print / Save as .pdf</div>
            </div>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleWord}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 hover:border-slate-300 flex items-center justify-start gap-2.5 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <FileText size={14} className="text-blue-600 shrink-0" />
            <div className="min-w-0 text-left">
              <div className="leading-tight">Word</div>
              <div className="text-[10px] font-medium text-slate-400">Download .doc file</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export const buildGridConnectedReportData = (schemes, totalGridCapacityMw, formatCapacityMw) => ({
  docTitle: 'Maharashtra_GRID_CONNECTED_SOLAR_Status',
  kpiTitle: 'TOTAL GRID CONNECTED SOLAR CAPACITY',
  kpiSubtitle: 'Total Commissioned Grid Connected Solar Energy Capacity Synchronized with State Grid',
  kpiValue: formatCapacityMw(totalGridCapacityMw),
  kpiUnit: 'MW',
  colTechHeader: 'SCHEME / PROJECT CATEGORY',
  colCapHeader: 'INSTALLED CAPACITY (MW)',
  compact: false,
  rows: schemes.map((scheme, idx) => ({
    sr: String(idx + 1),
    label: scheme.name,
    value: `${formatCapacityMw(scheme.capacity)} MW`,
    isSubRow: false,
  })),
  totalLabel: 'TOTAL GRID CONNECTED SOLAR CAPACITY',
  totalValue: `${formatCapacityMw(totalGridCapacityMw)} MW`,
});

const HP_TO_MW = 0.0007457;

const formatMwValue = (mw) =>
  Number(mw || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const formatHpValue = (hp) =>
  Number(hp || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  });

export const buildOffGridReportData = ({
  schemes,
  selectedAgency,
  selectedHp,
  currentDisplayTotal,
  formatNum,
}) => {
  const rows = [];
  const filteredSchemes = schemes.filter(
    (scheme) => selectedAgency === 'All' || scheme.agency === selectedAgency
  );

  let totalHp = 0;

  filteredSchemes.forEach((scheme, idx) => {
    const visibleRatings = scheme.ratings.filter(
      (r) => selectedHp === 'All' || r.hp === selectedHp
    );
    const schemeTotal =
      selectedHp === 'All'
        ? scheme.total
        : visibleRatings.reduce((acc, r) => acc + r.count, 0);
    const schemeHp = visibleRatings.reduce(
      (acc, r) => acc + r.count * (r.numericHp || parseFloat(r.hp) || 0),
      0
    );
    const schemeMw = schemeHp * HP_TO_MW;
    totalHp += schemeHp;

    rows.push({
      sr: String(idx + 1),
      label: `${scheme.name} (${scheme.agency})`,
      extraValue: formatNum(schemeTotal),
      value: formatMwValue(schemeMw),
      isSubRow: false,
    });

    visibleRatings.forEach((rating) => {
      const ratingHp = rating.count * (rating.numericHp || parseFloat(rating.hp) || 0);
      const ratingMw = ratingHp * HP_TO_MW;
      rows.push({
        sr: '•',
        label: `${rating.hp}`,
        extraValue: formatNum(rating.count),
        value: formatMwValue(ratingMw),
        isSubRow: true,
      });
    });
  });

  const totalMw = totalHp * HP_TO_MW;
  const totalLakhHp = (totalHp / 100000).toFixed(2);

  const filterNote =
    selectedAgency !== 'All' || selectedHp !== 'All'
      ? ` (Filtered: ${[selectedAgency !== 'All' ? selectedAgency : null, selectedHp !== 'All' ? selectedHp : null]
        .filter(Boolean)
        .join(' • ')})`
      : '';

  return {
    docTitle: 'Maharashtra_OFF_GRID_SOLAR_Status',
    kpiTitle: 'TOTAL OFF-GRID SOLAR PUMPS INSTALLED',
    kpiSubtitle: `Total Solar Agricultural Pumps Installed Under MEDA & MSEDCL Schemes${filterNote}`,
    kpiValue: formatMwValue(totalMw),
    kpiUnit: 'MW',
    kpiSecondary: `${formatNum(currentDisplayTotal)} Pumps • ${formatHpValue(totalHp)} HP (${totalLakhHp} Lakh HP)`,
    colTechHeader: 'SCHEME / AGENCY & PUMP CAPACITY',
    colExtraHeader: 'INSTALLED PUMPS (NOS.)',
    colCapHeader: 'CAPACITY (MW)',
    compact: true,
    rows,
    totalLabel: 'TOTAL OFF-GRID SOLAR PUMPS INSTALLED',
    totalExtraValue: formatNum(currentDisplayTotal),
    totalValue: formatMwValue(totalMw),
  };
};

const OfficialPrintReport = ({
  kpiTitle,
  kpiSubtitle,
  kpiValue,
  kpiUnit,
  kpiSecondary = null,
  colTechHeader = 'ENERGY SOURCE / TECHNOLOGY',
  colExtraHeader = null,
  colCapHeader = 'INSTALLED CAPACITY (MW)',
  rows = [],
  totalLabel,
  totalExtraValue = null,
  totalValue,
  compact = false,
}) => {
  const formattedDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const hasExtraCol = Boolean(colExtraHeader);

  return (
    <div id="official-commissioning-report" className="official-print-report font-sans">
      {/* 1. Centered Header: Maharashtra RENEWABLE ENERGY COMMISSIONING Status */}
      <div className="report-header-section">
        <h1 className="report-main-header">
          Maharashtra RENEWABLE ENERGY COMMISSIONING Status
        </h1>
        <div className="report-date">
          <span>Report Date:</span> <strong>{formattedDate}</strong>
        </div>
        <div className="report-navy-divider"></div>
      </div>

      {/* 2. Highlight Green KPI Box */}
      <div className="report-kpi-card">
        <div className="rkc-accent-bar"></div>
        <div className="rkc-body">
          <div className="rkc-info">
            <div className="rkc-title">{kpiTitle}</div>
            <div className="rkc-sub">{kpiSubtitle}</div>
            {kpiSecondary && <div className="rkc-secondary">{kpiSecondary}</div>}
          </div>
          <div className="rkc-metric">
            <span className="rkc-number">{kpiValue}</span>{' '}
            {kpiUnit && <span className="rkc-unit">{kpiUnit}</span>}
          </div>
        </div>
      </div>

      {/* 3. Commissioning Data Table */}
      <div className="report-table-wrapper">
        <table
          className={`report-table${compact ? ' report-table-compact' : ''}${
            hasExtraCol ? ' report-table-4col' : ''
          }`}
        >
          <thead>
            <tr>
              <th className="th-sr">SR. NO.</th>
              <th className="th-tech">{colTechHeader}</th>
              {hasExtraCol && <th className="th-extra">{colExtraHeader}</th>}
              <th className="th-cap">{colCapHeader}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className={row.isSubRow ? 'report-sub-row' : undefined}>
                <td className="td-sr">{row.sr}</td>
                <td className="td-tech">{row.label}</td>
                {hasExtraCol && <td className="td-extra">{row.extraValue}</td>}
                <td className="td-cap">{row.value}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="tfoot-total-row">
              <td className="td-sr total-check">✓</td>
              <td className="td-tech total-title">{totalLabel}</td>
              {hasExtraCol && <td className="td-extra total-extra">{totalExtraValue}</td>}
              <td className="td-cap total-cap">{totalValue}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default OfficialPrintReport;
