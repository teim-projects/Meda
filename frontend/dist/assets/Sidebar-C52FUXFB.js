import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{$ as t,A as n,B as r,Ct as i,F as a,K as o,L as s,N as c,O as l,P as u,Q as d,S as ee,St as f,T as p,W as m,_t as h,a as g,b as _,d as v,dt as y,et as b,ft as x,n as S,nt as C,p as w,r as T,t as E,ut as D,wt as O,yt as k}from"./icons-TG8NBjb6.js";import{n as A,o as j}from"./react-vendor-B46accph.js";import{F as M}from"./mui-vendor-CkLHQjzy.js";import{n as N,r as P}from"./index-DFXGMM4r.js";var F=e(O(),1),I=M(),L=[{id:`summary`,name:`Summary`,desc:`Full RE capacity & state grid overview`,tabId:`summary`,icon:s,iconBg:`#ecfdf5`,iconColor:`#059669`,keywords:[`summary`,`overview`,`total`,`all schemes`,`re capacity`,`commissioned`,`solar`,`wind`]},{id:`solar-grid-conn`,name:`Grid Connected Solar`,desc:`Commissioned grid connected solar schemes`,tabId:`solar-grid-conn`,icon:w,iconBg:`#ffedd5`,iconColor:`#ea580c`,keywords:[`grid connected`,`grid`,`solar grid conn`,`schemes`,`solar projects`]},{id:`solar-offgrid-sum`,name:`Off Grid Solar`,desc:`Agricultural solar pumps & off-grid systems`,tabId:`solar-offgrid-sum`,icon:w,iconBg:`#fef9c3`,iconColor:`#ca8a04`,keywords:[`off grid`,`solar pumps`,`pumps`,`agriculture`,`irrigation`]},{id:`kusum-ac`,name:`KUSUM Scheme`,desc:`PM-KUSUM component A & C solar installations`,tabId:`kusum-ac`,icon:E,iconBg:`#fef3c7`,iconColor:`#d97706`,keywords:[`kusum`,`pm kusum`,`kusum a`,`kusum c`,`solar kusum`,`farmers`]},{id:`mskvy`,name:`MSKVY`,desc:`Mukhyamantri Saur Krushi Vahini Yojana`,tabId:`mskvy`,icon:C,iconBg:`#e0f2fe`,iconColor:`#0284c7`,keywords:[`mskvy`,`mukhyamantri saur krushi vahini`,`feeder`,`mskvy 1.0`,`mskvy 2.0`,`solar feeder`]},{id:`solar-rooftop`,name:`Rooftop Solar`,desc:`Grid connected rooftop solar generation`,tabId:`solar-rooftop`,icon:r,iconBg:`#ecfdf5`,iconColor:`#059669`,keywords:[`rooftop`,`solar rooftop`,`residential`,`consumer rooftop`,`commercial rooftop`]},{id:`solar-grid`,name:`Solar Grid (RE Policy)`,desc:`Utility scale grid connected solar plants`,tabId:`solar-grid`,icon:w,iconBg:`#fef08a`,iconColor:`#ca8a04`,keywords:[`solar grid`,`utility scale`,`re policy`,`solar power`,`grid solar`]},{id:`govt-building-solar`,name:`Government Building Solar`,desc:`Govt buildings rooftop solarization`,tabId:`govt-building-solar`,icon:h,iconBg:`#e0e7ff`,iconColor:`#4f46e5`,keywords:[`govt building`,`government`,`rooftop solarization`,`public buildings`,`govt solar`]},{id:`wind`,name:`Wind Power`,desc:`Wind turbine generating stations & districts`,tabId:`wind`,icon:T,iconBg:`#cff4fc`,iconColor:`#0891b2`,keywords:[`wind`,`wind power`,`turbines`,`wind farms`,`generators`,`aerogenerators`]},{id:`bagasse`,name:`Bagasse Co-gen`,desc:`Sugar factory co-generation power stations`,tabId:`bagasse`,icon:a,iconBg:`#dcfce7`,iconColor:`#16a34a`,keywords:[`bagasse`,`co-generation`,`sugar mill`,`co gen`,`crushing`,`sugar`]},{id:`biomass`,name:`Biomass Power`,desc:`Agricultural residue biomass power plants`,tabId:`biomass`,icon:m,iconBg:`#d1fae5`,iconColor:`#059669`,keywords:[`biomass`,`bio power`,`agricultural residue`,`briquettes`,`waste biomass`]},{id:`small-hydro`,name:`Small Hydro Projects`,desc:`Small run-of-river hydro power generators`,tabId:`small-hydro`,icon:d,iconBg:`#e0f2fe`,iconColor:`#0284c7`,keywords:[`small hydro`,`shp`,`water power`,`run of river`,`hydro`,`dams`]},{id:`municipal-waste`,name:`Municipal Solid Waste (MSW)`,desc:`Urban solid waste to energy power stations`,tabId:`municipal-waste`,icon:v,iconBg:`#f3e8ff`,iconColor:`#7c3aed`,keywords:[`msw`,`waste to energy`,`municipal solid waste`,`waste`,`refuse`]},{id:`nav-dashboard`,name:`Dashboard Overview`,desc:`Main energy dashboard page`,path:`/dashboard`,icon:s,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`dashboard`,`home`,`main page`]},{id:`nav-accounts`,name:`Accounts & Users`,desc:`User management & superadmin roles`,path:`/accounts`,icon:g,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`accounts`,`users`,`superadmin`,`roles`,`credentials`]},{id:`nav-templates`,name:`Energy Templates`,desc:`Excel upload & template management`,path:`/energy-templates`,icon:o,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`energy templates`,`upload excel`,`templates`,`import data`,`spreadsheet`]},{id:`nav-show-data`,name:`Show Data Database`,desc:`Raw and formatted database table views`,path:`/show-data`,icon:b,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`show data`,`records`,`tables`,`database view`,`table view`]},{id:`nav-settings`,name:`Settings`,desc:`Platform configuration & preferences`,path:`/settings`,icon:_,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`settings`,`preferences`,`configuration`,`config`]}],R=({children:e,currentUser:r,onLogout:a,isMedaConnected:d})=>{let[m,h]=(0,F.useState)(!1),[v,C]=(0,F.useState)(!1),[w,T]=(0,F.useState)(()=>localStorage.getItem(`sidebar_collapsed`)===`true`),[E,O]=(0,F.useState)(d||!1),M=j(),[R,z]=(0,F.useState)(``),[B,V]=(0,F.useState)(!1),[H,U]=(0,F.useState)(0),W=(0,F.useRef)(null);(0,F.useEffect)(()=>{let e=e=>{W.current&&!W.current.contains(e.target)&&V(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]);let G=R.trim()===``?[]:L.filter(e=>{let t=R.toLowerCase();return e.name.toLowerCase().includes(t)||e.desc.toLowerCase().includes(t)||e.keywords&&e.keywords.some(e=>e.toLowerCase().includes(t))}).slice(0,8),K=e=>{e.tabId?M(`/dashboard?tab=${e.tabId}`):e.path&&M(e.path),z(``),V(!1)},q=e=>{if(!B||G.length===0){if(e.key===`Enter`&&R.trim()){let e=L.find(e=>e.name.toLowerCase().includes(R.toLowerCase())||e.keywords.some(e=>e.toLowerCase().includes(R.toLowerCase())));e&&K(e)}return}e.key===`ArrowDown`?(e.preventDefault(),U(e=>(e+1)%G.length)):e.key===`ArrowUp`?(e.preventDefault(),U(e=>(e-1+G.length)%G.length)):e.key===`Enter`?(e.preventDefault(),G[H]&&K(G[H])):e.key===`Escape`&&V(!1)},J=e=>{z(e.target.value),U(0),V(e.target.value.trim().length>0)};(0,F.useEffect)(()=>{d===void 0?Promise.allSettled([N.getStatus(),N.getKusumStatus()]).then(([e,t])=>O(!!(e.value?.is_connected||t.value?.is_connected))).catch(()=>O(!1)):O(d)},[d]);let Y=()=>{let e=!w;T(e),localStorage.setItem(`sidebar_collapsed`,String(e))},X=e=>{e&&(e.preventDefault(),e.stopPropagation()),h(!1),C(!1),localStorage.clear(),a&&a(),M(`/login`,{replace:!0})},Z=r?.username||localStorage.getItem(`username`)||`meda User`,Q=[{name:`Dashboard`,path:`/dashboard`,icon:s},{name:`Accounts`,path:`/accounts`,icon:g},{name:`Energy Templates`,path:`/energy-templates`,icon:o},{name:`Show Data`,path:`/show-data`,icon:b},{name:`Settings`,path:`/settings`,icon:_}],$=[{name:`API Connect`,path:`/meda/login`,icon:l,requiresAuth:!1},{name:`Fetch Data`,path:`/meda/fetch`,icon:t,requiresAuth:!0},{name:`Sync History`,path:`/meda/sync-history`,icon:p,requiresAuth:!0},{name:`Raw Data`,path:`/meda/raw-data`,icon:b,requiresAuth:!0},{name:`Structured Data`,path:`/meda/structured-data`,icon:o,requiresAuth:!0},{name:`API Logs`,path:`/meda/api-logs`,icon:i,requiresAuth:!0}];return(0,I.jsxs)(`div`,{className:`app-shell`,children:[(0,I.jsxs)(`header`,{className:`navbar-container`,children:[(0,I.jsxs)(`div`,{className:`brand-section`,children:[(0,I.jsx)(`button`,{className:`mobile-toggle-btn`,onClick:()=>C(!v),"aria-label":`Toggle Navigation`,children:v?(0,I.jsx)(S,{size:22}):(0,I.jsx)(n,{size:22})}),(0,I.jsx)(`button`,{type:`button`,className:`desktop-sidebar-toggle-btn`,onClick:Y,title:w?`Expand Sidebar`:`Collapse Sidebar`,"aria-label":`Toggle Sidebar Collapse`,children:w?(0,I.jsx)(D,{size:20}):(0,I.jsx)(y,{size:20})}),(0,I.jsx)(`div`,{className:`logo-icon-wrap`,children:(0,I.jsx)(`img`,{src:P,alt:`meda logo`,className:`logo-img-scaled`})}),(0,I.jsx)(`div`,{className:`brand-text-wrap`,children:(0,I.jsx)(`span`,{className:`brand-name`,children:`meda`})})]}),(0,I.jsxs)(`div`,{className:`search-box-wrap`,ref:W,children:[(0,I.jsxs)(`div`,{className:`search-box`,children:[(0,I.jsx)(ee,{size:17,className:`search-icon`}),(0,I.jsx)(`input`,{type:`text`,value:R,onChange:J,onFocus:()=>{R.trim().length>0&&V(!0)},onKeyDown:q,placeholder:`Search dashboard headers (e.g. MSKVY, Solar, Wind)...`,className:`search-input`}),R&&(0,I.jsx)(`button`,{type:`button`,onClick:()=>{z(``),V(!1)},className:`search-clear-btn`,title:`Clear Search`,children:(0,I.jsx)(S,{size:14})})]}),B&&(0,I.jsx)(`div`,{className:`search-dropdown-menu animate-fade-in`,children:G.length>0?(0,I.jsxs)(`div`,{className:`search-dropdown-group`,children:[(0,I.jsxs)(`div`,{className:`search-dropdown-header`,children:[(0,I.jsx)(`span`,{children:`MATCHING DASHBOARD HEADERS`}),(0,I.jsxs)(`span`,{className:`search-count-pill`,children:[G.length,` found`]})]}),(0,I.jsx)(`ul`,{className:`search-results-list`,children:G.map((e,t)=>{let n=e.icon||s;return(0,I.jsx)(`li`,{children:(0,I.jsxs)(`button`,{type:`button`,onClick:()=>K(e),onMouseEnter:()=>U(t),className:`search-result-item ${t===H?`selected`:``}`,children:[(0,I.jsx)(`div`,{className:`sri-icon-box`,style:{background:e.iconBg||`rgba(16, 185, 129, 0.1)`,color:e.iconColor||`#059669`},children:(0,I.jsx)(n,{size:16})}),(0,I.jsxs)(`div`,{className:`sri-text-col`,children:[(0,I.jsx)(`span`,{className:`sri-name`,children:e.name}),(0,I.jsx)(`span`,{className:`sri-desc`,children:e.desc})]}),(0,I.jsxs)(`span`,{className:`sri-tag`,children:[e.tabId?`Open Header`:`Navigate`,(0,I.jsx)(f,{size:11,className:`sri-arrow`})]})]})},e.id)})})]}):(0,I.jsxs)(`div`,{className:`search-no-results`,children:[(0,I.jsx)(`p`,{className:`snr-title`,children:`No matching dashboard headers`}),(0,I.jsxs)(`p`,{className:`snr-sub`,children:[`Try searching for `,(0,I.jsx)(`strong`,{children:`MSKVY`}),`, `,(0,I.jsx)(`strong`,{children:`Solar`}),`, `,(0,I.jsx)(`strong`,{children:`KUSUM`}),`, or `,(0,I.jsx)(`strong`,{children:`Wind`})]})]})})]}),(0,I.jsxs)(`div`,{className:`nav-controls`,children:[(0,I.jsxs)(`button`,{className:`nav-icon-btn`,title:`Notifications`,children:[(0,I.jsx)(k,{size:18}),(0,I.jsx)(`span`,{className:`notification-dot`})]}),(0,I.jsxs)(`div`,{className:`user-profile-rel`,children:[(0,I.jsxs)(`button`,{className:`user-profile-btn`,onClick:()=>h(!m),children:[(0,I.jsx)(`div`,{className:`avatar-circle`,children:Z.charAt(0).toUpperCase()}),(0,I.jsxs)(`div`,{className:`user-info-text`,children:[(0,I.jsx)(`span`,{className:`user-name`,children:Z}),(0,I.jsx)(`span`,{className:`user-role`,children:`Superadmin`})]}),(0,I.jsx)(x,{size:16,className:`chevron ${m?`open`:``}`})]}),m&&(0,I.jsxs)(`div`,{className:`user-dropdown-menu animate-fade-in`,children:[(0,I.jsxs)(`div`,{className:`dropdown-header`,children:[(0,I.jsx)(`p`,{className:`dh-name`,children:Z}),(0,I.jsx)(`p`,{className:`dh-email`,children:r?.email||`admin@meda.io`})]}),(0,I.jsx)(`div`,{className:`dropdown-divider`}),(0,I.jsxs)(`button`,{type:`button`,onClick:X,className:`dropdown-item danger`,children:[(0,I.jsx)(c,{size:16}),` Log Out`]})]})]})]})]}),(0,I.jsxs)(`div`,{className:`layout-body`,children:[(0,I.jsxs)(`aside`,{className:`sidebar-dark-pane desktop-sidebar ${w?`collapsed`:``}`,children:[(0,I.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:20,overflowY:`auto`},children:[(0,I.jsxs)(`div`,{className:`nav-group`,children:[!w&&(0,I.jsx)(`p`,{className:`nav-group-title`,children:`MAIN NAVIGATION`}),(0,I.jsx)(`ul`,{className:`nav-list`,children:Q.map(e=>{let t=e.icon;return(0,I.jsx)(`li`,{children:(0,I.jsxs)(A,{to:e.path,title:w?e.name:void 0,className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,I.jsx)(t,{size:18,className:`link-icon`}),!w&&(0,I.jsx)(`span`,{children:e.name})]})},e.name)})})]}),(0,I.jsxs)(`div`,{className:`nav-group`,children:[(0,I.jsxs)(`div`,{style:{display:`flex`,itemsCenter:`center`,justifyContent:w?`center`:`space-between`,paddingRight:w?0:8},children:[!w&&(0,I.jsx)(`p`,{className:`nav-group-title`,style:{marginBottom:0},children:`MEDA INTEGRATION`}),(0,I.jsx)(`span`,{style:{fontSize:w?`0.55rem`:`0.6rem`,fontWeight:700,color:E?`#10b981`:`#ef4444`,background:E?`rgba(16, 185, 129, 0.15)`:`rgba(239, 68, 68, 0.15)`,padding:w?`2px 4px`:`2px 6px`,borderRadius:`4px`},children:w?`•`:E?`ONLINE`:`OFFLINE`})]}),(0,I.jsx)(`ul`,{className:`nav-list`,style:{marginTop:8},children:$.map(e=>{let t=e.icon;return e.requiresAuth&&!E?(0,I.jsx)(`li`,{children:(0,I.jsxs)(`div`,{className:`dark-nav-link disabled`,title:w?`${e.name} (Requires active MEDA login)`:`Requires active MEDA login`,style:{opacity:.5,cursor:`not-allowed`},children:[(0,I.jsx)(t,{size:18,className:`link-icon`}),!w&&(0,I.jsx)(`span`,{children:e.name}),!w&&(0,I.jsx)(u,{size:12,style:{marginLeft:`auto`,color:`#64748b`}})]})},e.name):(0,I.jsx)(`li`,{children:(0,I.jsxs)(A,{to:e.path,title:w?e.name:void 0,className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,I.jsx)(t,{size:18,className:`link-icon`}),!w&&(0,I.jsx)(`span`,{children:e.name})]})},e.name)})})]})]}),(0,I.jsx)(`div`,{style:{paddingTop:12,borderTop:`1px solid #114250`},children:(0,I.jsxs)(`button`,{onClick:X,className:`logout-btn`,title:w?`Sign Out`:void 0,children:[(0,I.jsx)(c,{size:16}),!w&&(0,I.jsx)(`span`,{children:`Sign Out`})]})})]}),v&&(0,I.jsx)(`div`,{className:`mobile-backdrop`,onClick:()=>C(!1)}),(0,I.jsxs)(`aside`,{className:`sidebar-dark-pane mobile-drawer ${v?`open`:``}`,children:[(0,I.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:20,overflowY:`auto`},children:[(0,I.jsxs)(`div`,{className:`nav-group`,children:[(0,I.jsx)(`p`,{className:`nav-group-title`,children:`MAIN NAVIGATION`}),(0,I.jsx)(`ul`,{className:`nav-list`,children:Q.map(e=>{let t=e.icon;return(0,I.jsx)(`li`,{children:(0,I.jsxs)(A,{to:e.path,onClick:()=>C(!1),className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,I.jsx)(t,{size:18,className:`link-icon`}),(0,I.jsx)(`span`,{children:e.name})]})},e.name)})})]}),(0,I.jsxs)(`div`,{className:`nav-group`,children:[(0,I.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,paddingRight:8},children:[(0,I.jsx)(`p`,{className:`nav-group-title`,style:{marginBottom:0},children:`MEDA INTEGRATION`}),(0,I.jsx)(`span`,{style:{fontSize:`0.6rem`,fontWeight:700,color:E?`#10b981`:`#ef4444`,background:E?`rgba(16, 185, 129, 0.15)`:`rgba(239, 68, 68, 0.15)`,padding:`2px 6px`,borderRadius:`4px`},children:E?`ONLINE`:`OFFLINE`})]}),(0,I.jsx)(`ul`,{className:`nav-list`,style:{marginTop:8},children:$.map(e=>{let t=e.icon;return e.requiresAuth&&!E?(0,I.jsx)(`li`,{children:(0,I.jsxs)(`div`,{className:`dark-nav-link disabled`,style:{opacity:.5,cursor:`not-allowed`},children:[(0,I.jsx)(t,{size:18,className:`link-icon`}),(0,I.jsx)(`span`,{children:e.name}),(0,I.jsx)(u,{size:12,style:{marginLeft:`auto`,color:`#64748b`}})]})},e.name):(0,I.jsx)(`li`,{children:(0,I.jsxs)(A,{to:e.path,onClick:()=>C(!1),className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,I.jsx)(t,{size:18,className:`link-icon`}),(0,I.jsx)(`span`,{children:e.name})]})},e.name)})})]})]}),(0,I.jsx)(`div`,{style:{paddingTop:12,borderTop:`1px solid #114250`},children:(0,I.jsxs)(`button`,{onClick:X,className:`logout-btn`,children:[(0,I.jsx)(c,{size:16}),(0,I.jsx)(`span`,{children:`Sign Out`})]})})]}),(0,I.jsx)(`main`,{className:`content-white-pane`,children:e})]}),(0,I.jsx)(`style`,{children:`
        :root {
          --navbar-height: 72px;
          --sidebar-width: 240px;
        }

        .app-shell {
          display: flex;
          flex-direction: column;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background: #f8fafc;
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        }

        /* Top Navbar */
        .navbar-container {
          height: var(--navbar-height);
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
          z-index: 50;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .mobile-toggle-btn {
          display: none;
          background: transparent;
          border: none;
          color: #0f172a;
          cursor: pointer;
          padding: 4px;
          border-radius: 6px;
        }

        .mobile-toggle-btn:hover {
          background: #f1f5f9;
        }

        .logo-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%);
          border: 1px solid rgba(16, 185, 129, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.15);
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .logo-icon-wrap:hover {
          transform: translateY(-1px) scale(1.03);
          box-shadow: 0 6px 18px rgba(16, 185, 129, 0.25);
        }

        .logo-img-scaled {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transform: scale(2.2);
          transition: transform 0.3s ease;
        }

        .brand-text-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .brand-name {
          font-size: 1.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, #0f172a 0%, #059669 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.6px;
        }

        .brand-badge {
          font-size: 0.75rem;
          font-weight: 800;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: #ffffff;
          padding: 4px 10px;
          border-radius: 8px;
          box-shadow: 0 3px 8px rgba(16, 185, 129, 0.3);
          letter-spacing: 0.5px;
        }

        .search-box-wrap {
          position: relative;
          width: 380px;
        }

        .search-box {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 13px;
          color: #94a3b8;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 8px 34px 8px 38px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          font-size: 0.82rem;
          color: #0f172a;
          outline: none;
          transition: all 0.2s ease;
        }

        .search-input:focus {
          background: #ffffff;
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
        }

        .search-clear-btn {
          position: absolute;
          right: 10px;
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3px;
          border-radius: 50%;
          transition: all 0.15s ease;
        }

        .search-clear-btn:hover {
          color: #0f172a;
          background: #e2e8f0;
        }

        /* Search Dropdown */
        .search-dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          width: 400px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          box-shadow: 0 16px 36px -4px rgba(15, 23, 42, 0.18), 0 4px 12px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          z-index: 100;
        }

        .search-dropdown-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 14px;
          background: #f8fafc;
          border-bottom: 1px solid #f1f5f9;
          font-size: 0.68rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.5px;
        }

        .search-count-pill {
          background: #e2e8f0;
          color: #334155;
          font-size: 0.65rem;
          padding: 2px 7px;
          border-radius: 6px;
          font-weight: 700;
        }

        .search-results-list {
          list-style: none;
          margin: 0;
          padding: 6px;
          max-height: 380px;
          overflow-y: auto;
        }

        .search-result-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 8px 10px;
          border-radius: 10px;
          border: none;
          background: transparent;
          cursor: pointer;
          text-align: left;
          transition: all 0.15s ease;
        }

        .search-result-item:hover,
        .search-result-item.selected {
          background: #f0fdf4;
        }

        .sri-icon-box {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sri-text-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .sri-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #0f172a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .search-result-item.selected .sri-name,
        .search-result-item:hover .sri-name {
          color: #059669;
        }

        .sri-desc {
          font-size: 0.7rem;
          color: #64748b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sri-tag {
          font-size: 0.68rem;
          font-weight: 700;
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 3px;
          flex-shrink: 0;
          padding: 3px 6px;
          border-radius: 6px;
          background: #f1f5f9;
        }

        .search-result-item:hover .sri-tag,
        .search-result-item.selected .sri-tag {
          color: #059669;
          background: #dcfce7;
        }

        .search-result-item:hover .sri-arrow,
        .search-result-item.selected .sri-arrow {
          transform: translateX(2px);
          transition: transform 0.15s ease;
        }

        .search-no-results {
          padding: 24px 16px;
          text-align: center;
        }

        .snr-title {
          font-size: 0.82rem;
          font-weight: 700;
          color: #334155;
          margin: 0;
        }

        .snr-sub {
          font-size: 0.74rem;
          color: #64748b;
          margin-top: 4px;
          margin-bottom: 0;
        }

        .nav-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-icon-btn {
          position: relative;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .user-profile-rel {
          position: relative;
        }

        .user-profile-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 8px;
          border-radius: 20px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          cursor: pointer;
        }

        .avatar-circle {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #10b981;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-info-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .user-name {
          font-size: 0.8rem;
          font-weight: 700;
          color: #0f172a;
        }

        .user-role {
          font-size: 0.65rem;
          color: #64748b;
        }

        .user-dropdown-menu {
          position: absolute;
          right: 0;
          top: calc(100% + 6px);
          width: 200px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
          z-index: 100;
        }

        .dropdown-header {
          padding: 6px 10px;
        }

        .dh-name {
          font-weight: 700;
          font-size: 0.85rem;
          color: #0f172a;
        }

        .dh-email {
          font-size: 0.72rem;
          color: #64748b;
        }

        .dropdown-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 6px 0;
        }

        .dropdown-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          background: transparent;
          border: none;
          border-radius: 8px;
          color: #64748b;
          font-size: 0.82rem;
          cursor: pointer;
        }

        .dropdown-item.danger {
          color: #ef4444;
        }

        .dropdown-item.danger:hover {
          background: #fef2f2;
        }

        /* Layout Body */
        .layout-body {
          display: flex;
          flex: 1;
          height: calc(100vh - var(--navbar-height));
          overflow: hidden;
          position: relative;
        }

        /* Desktop Sidebar Pane */
        .sidebar-dark-pane {
          width: var(--sidebar-width);
          min-width: var(--sidebar-width);
          background: #082d38;
          border-right: 1px solid #114250;
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
          height: 100%;
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1), min-width 0.3s cubic-bezier(0.16, 1, 0.3, 1), padding 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .desktop-sidebar.collapsed {
          width: var(--sidebar-collapsed-width);
          min-width: var(--sidebar-collapsed-width);
          padding: 16px 6px;
          align-items: center;
        }

        .desktop-sidebar.collapsed .dark-nav-link {
          justify-content: center;
          padding: 10px 0;
          width: 44px;
          height: 44px;
          border-radius: 10px;
        }

        .desktop-sidebar.collapsed .logout-btn {
          justify-content: center;
          padding: 10px 0;
          width: 44px;
          height: 44px;
          border-radius: 10px;
        }

        .desktop-sidebar.collapsed .nav-list {
          align-items: center;
        }

        .nav-group-title {
          font-size: 0.6rem;
          font-weight: 800;
          letter-spacing: 0.8px;
          color: #648d9f;
          margin-bottom: 6px;
          padding-left: 8px;
        }

        .nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .dark-nav-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          border-radius: 8px;
          color: #829ab1;
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .dark-nav-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.08);
        }

        .dark-nav-link.active {
          color: #ffffff;
          background: #114250;
          border: 1px solid #1c5b6e;
          font-weight: 700;
        }

        .dark-nav-link.active .link-icon {
          color: #10b981;
        }

        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.22);
        }

        /* Content Pane */
        .content-white-pane {
          flex: 1;
          background: #f8fafc;
          padding: 16px;
          overflow-y: auto;
          height: 100%;
          width: 100%;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Mobile Backdrop & Drawer */
        .mobile-backdrop {
          display: none;
          position: fixed;
          top: var(--navbar-height);
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          z-index: 90;
        }

        .mobile-drawer {
          display: none;
          position: fixed;
          top: var(--navbar-height);
          left: 0;
          bottom: 0;
          z-index: 95;
          transform: translateX(-100%);
          transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 10px 0 30px rgba(0, 0, 0, 0.2);
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        /* Responsive Breakpoints */
        @media (max-width: 900px) {
          .desktop-sidebar {
            display: none !important;
          }

          .mobile-toggle-btn {
            display: flex;
          }

          .mobile-backdrop {
            display: block;
          }

          .mobile-drawer {
            display: flex;
          }
        }

        @media (max-width: 600px) {
          .search-box {
            display: none;
          }

          .user-info-text {
            display: none;
          }

          .content-white-pane {
            padding: 10px;
          }
        }
      `})]})};export{R as default};