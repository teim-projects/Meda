import React from 'react';
import './OfficialPrintReport.css';

export const triggerOfficialPdfPrint = (docTitle) => {
  const originalTitle = document.title;
  document.title = docTitle || 'Maharashtra_RENEWABLE_ENERGY_COMMISSIONING_Status';
  window.print();
  setTimeout(() => {
    document.title = originalTitle;
  }, 1000);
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

  filteredSchemes.forEach((scheme, idx) => {
    const visibleRatings = scheme.ratings.filter(
      (r) => selectedHp === 'All' || r.hp === selectedHp
    );
    const schemeTotal =
      selectedHp === 'All'
        ? scheme.total
        : visibleRatings.reduce((acc, r) => acc + r.count, 0);

    rows.push({
      sr: String(idx + 1),
      label: `${scheme.name} (${scheme.agency})`,
      value: `${formatNum(schemeTotal)} Pumps`,
      isSubRow: false,
    });

    visibleRatings.forEach((rating) => {
      rows.push({
        sr: '•',
        label: `Rating: ${rating.hp}`,
        value: `${formatNum(rating.count)} Pumps`,
        isSubRow: true,
      });
    });
  });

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
    kpiValue: formatNum(currentDisplayTotal),
    kpiUnit: 'Pumps',
    colTechHeader: 'SCHEME / AGENCY & PUMP RATING',
    colCapHeader: 'INSTALLED PUMPS (NOS.)',
    compact: true,
    rows,
    totalLabel: 'TOTAL OFF-GRID SOLAR PUMPS INSTALLED',
    totalValue: `${formatNum(currentDisplayTotal)} Pumps`,
  };
};

const OfficialPrintReport = ({
  kpiTitle,
  kpiSubtitle,
  kpiValue,
  kpiUnit,
  colTechHeader = 'ENERGY SOURCE / TECHNOLOGY',
  colCapHeader = 'INSTALLED CAPACITY (MW)',
  rows = [],
  totalLabel,
  totalValue,
  compact = false,
}) => {
  const formattedDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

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
          </div>
          <div className="rkc-metric">
            <span className="rkc-number">{kpiValue}</span>{' '}
            {kpiUnit && <span className="rkc-unit">{kpiUnit}</span>}
          </div>
        </div>
      </div>

      {/* 3. Commissioning Data Table */}
      <div className="report-table-wrapper">
        <table className={`report-table${compact ? ' report-table-compact' : ''}`}>
          <thead>
            <tr>
              <th className="th-sr">SR. NO.</th>
              <th className="th-tech">{colTechHeader}</th>
              <th className="th-cap">{colCapHeader}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className={row.isSubRow ? 'report-sub-row' : undefined}>
                <td className="td-sr">{row.sr}</td>
                <td className="td-tech">{row.label}</td>
                <td className="td-cap">{row.value}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="tfoot-total-row">
              <td className="td-sr total-check">✓</td>
              <td className="td-tech total-title">{totalLabel}</td>
              <td className="td-cap total-cap">{totalValue}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default OfficialPrintReport;
