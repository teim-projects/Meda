import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{$ as t,D as n,I as r,K as i,M as a,N as o,P as s,Q as c,St as l,Tt as u,W as d,a as f,d as p,dt as ee,et as m,ft as te,gt as h,k as g,n as _,nt as v,p as y,r as b,t as x,ut as ne,vt as re,w as ie,wt as ae,x as oe,xt as S,y as C,z as w}from"./icons-CxADnvFk.js";import{c as se,n as T,o as E,s as D}from"./react-vendor--0-S6WWY.js";import{L as O}from"./mui-vendor-_6qj4b4I.js";import{n as k}from"./index-ByTDVzwN.js";var A=e(u(),1),j=`/assets/logo_MH-C7Sgoxb-.png`,M=O(),N=null,P=[{id:`summary`,name:`Summary`,desc:`Full RE capacity & state grid overview`,tabId:`summary`,icon:r,iconBg:`#eef2fb`,iconColor:`#1e2e66`,keywords:[`summary`,`overview`,`total`,`all schemes`,`re capacity`,`commissioned`,`solar`,`wind`]},{id:`solar-grid-conn`,name:`Grid Connected Solar`,desc:`Commissioned grid connected solar schemes`,tabId:`solar-grid-conn`,icon:y,iconBg:`#ffedd5`,iconColor:`#ea580c`,keywords:[`grid connected`,`grid`,`solar grid conn`,`schemes`,`solar projects`]},{id:`solar-offgrid-sum`,name:`Off Grid Solar`,desc:`Agricultural solar pumps & off-grid systems`,tabId:`solar-offgrid-sum`,icon:y,iconBg:`#fef9c3`,iconColor:`#ca8a04`,keywords:[`off grid`,`solar pumps`,`pumps`,`agriculture`,`irrigation`]},{id:`kusum-ac`,name:`KUSUM Scheme`,desc:`PM-KUSUM component A & C solar installations`,tabId:`kusum-ac`,icon:x,iconBg:`#fef3c7`,iconColor:`#d97706`,keywords:[`kusum`,`pm kusum`,`kusum a`,`kusum c`,`solar kusum`,`farmers`]},{id:`mskvy`,name:`MSKVY`,desc:`Mukhyamantri Saur Krushi Vahini Yojana`,tabId:`mskvy`,icon:v,iconBg:`#e0f2fe`,iconColor:`#0284c7`,keywords:[`mskvy`,`mukhyamantri saur krushi vahini`,`feeder`,`mskvy 1.0`,`mskvy 2.0`,`solar feeder`]},{id:`solar-rooftop`,name:`Rooftop Solar`,desc:`Grid connected rooftop solar generation`,tabId:`solar-rooftop`,icon:w,iconBg:`#eef2fb`,iconColor:`#1e2e66`,keywords:[`rooftop`,`solar rooftop`,`residential`,`consumer rooftop`,`commercial rooftop`]},{id:`solar-grid`,name:`Solar Grid (RE Policy)`,desc:`Utility scale grid connected solar plants`,tabId:`solar-grid`,icon:y,iconBg:`#fef08a`,iconColor:`#ca8a04`,keywords:[`solar grid`,`utility scale`,`re policy`,`solar power`,`grid solar`]},{id:`govt-building-solar`,name:`Government Building Solar`,desc:`Govt buildings rooftop solarization`,tabId:`govt-building-solar`,icon:h,iconBg:`#e0e7ff`,iconColor:`#4f46e5`,keywords:[`govt building`,`government`,`rooftop solarization`,`public buildings`,`govt solar`]},{id:`wind`,name:`Wind Power`,desc:`Wind turbine generating stations & districts`,tabId:`wind`,icon:b,iconBg:`#cff4fc`,iconColor:`#0891b2`,keywords:[`wind`,`wind power`,`turbines`,`wind farms`,`generators`,`aerogenerators`]},{id:`bagasse`,name:`Bagasse Co-gen`,desc:`Sugar factory co-generation power stations`,tabId:`bagasse`,icon:s,iconBg:`#dbeafe`,iconColor:`#2563eb`,keywords:[`bagasse`,`co-generation`,`sugar mill`,`co gen`,`crushing`,`sugar`]},{id:`biomass`,name:`Biomass Power`,desc:`Agricultural residue biomass power plants`,tabId:`biomass`,icon:d,iconBg:`#fce7f3`,iconColor:`#db2777`,keywords:[`biomass`,`bio power`,`agricultural residue`,`briquettes`,`waste biomass`]},{id:`small-hydro`,name:`Small Hydro Projects`,desc:`Small run-of-river hydro power generators`,tabId:`small-hydro`,icon:c,iconBg:`#e0f2fe`,iconColor:`#0284c7`,keywords:[`small hydro`,`shp`,`water power`,`run of river`,`hydro`,`dams`]},{id:`municipal-waste`,name:`Municipal Solid Waste (MSW)`,desc:`Urban solid waste to energy power stations`,tabId:`municipal-waste`,icon:p,iconBg:`#f3e8ff`,iconColor:`#7c3aed`,keywords:[`msw`,`waste to energy`,`municipal solid waste`,`waste`,`refuse`]},{id:`nav-dashboard`,name:`Dashboard Overview`,desc:`Main energy dashboard page`,path:`/dashboard`,icon:r,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`dashboard`,`home`,`main page`]},{id:`nav-accounts`,name:`Accounts & Users`,desc:`User management & superadmin roles`,path:`/accounts`,icon:f,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`accounts`,`users`,`superadmin`,`roles`,`credentials`]},{id:`nav-templates`,name:`Energy Templates`,desc:`Excel upload & template management`,path:`/energy-templates`,icon:i,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`energy templates`,`upload excel`,`templates`,`import data`,`spreadsheet`]},{id:`nav-show-data`,name:`Show Data Database`,desc:`Raw and formatted database table views`,path:`/show-data`,icon:m,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`show data`,`records`,`tables`,`database view`,`table view`]},{id:`nav-settings`,name:`Settings`,desc:`Platform configuration & preferences`,path:`/settings`,icon:C,iconBg:`#f1f5f9`,iconColor:`#475569`,keywords:[`settings`,`preferences`,`configuration`,`config`]}],F=({children:e,currentUser:s,onLogout:c,isMedaConnected:u})=>{let[d,p]=(0,A.useState)(!1),[h,v]=(0,A.useState)(!1),[y,b]=(0,A.useState)(()=>localStorage.getItem(`sidebar_collapsed`)===`true`),[x,w]=(0,A.useState)(u||!1),O=D(),F=E(),I=se(),L=typeof window.history.state?.idx==`number`?window.history.state.idx:null,R=L===null?0:I===`PUSH`?L:Math.max(N??L,L);(0,A.useEffect)(()=>{L!==null&&(N=R)},[F.key,L,R]);let z=L===null?window.history.length>1:L>0,B=L!==null&&L<R,[V,H]=(0,A.useState)(``),[U,W]=(0,A.useState)(!1),[G,K]=(0,A.useState)(0),q=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=e=>{q.current&&!q.current.contains(e.target)&&W(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]);let J=V.trim()===``?[]:P.filter(e=>{let t=V.toLowerCase();return e.name.toLowerCase().includes(t)||e.desc.toLowerCase().includes(t)||e.keywords&&e.keywords.some(e=>e.toLowerCase().includes(t))}).slice(0,8),Y=e=>{e.tabId?O(`/dashboard?tab=${e.tabId}`):e.path&&O(e.path),H(``),W(!1)},ce=e=>{if(!U||J.length===0){if(e.key===`Enter`&&V.trim()){let e=P.find(e=>e.name.toLowerCase().includes(V.toLowerCase())||e.keywords.some(e=>e.toLowerCase().includes(V.toLowerCase())));e&&Y(e)}return}e.key===`ArrowDown`?(e.preventDefault(),K(e=>(e+1)%J.length)):e.key===`ArrowUp`?(e.preventDefault(),K(e=>(e-1+J.length)%J.length)):e.key===`Enter`?(e.preventDefault(),J[G]&&Y(J[G])):e.key===`Escape`&&W(!1)},le=e=>{H(e.target.value),K(0),W(e.target.value.trim().length>0)};(0,A.useEffect)(()=>{u===void 0?Promise.allSettled([k.getStatus(),k.getKusumStatus()]).then(([e,t])=>w(!!(e.value?.is_connected||t.value?.is_connected))).catch(()=>w(!1)):w(u)},[u]);let ue=()=>{let e=!y;b(e),localStorage.setItem(`sidebar_collapsed`,String(e))},X=e=>{e&&(e.preventDefault(),e.stopPropagation()),p(!1),v(!1),N=null,localStorage.clear(),c&&c(),O(`/login`,{replace:!0})},Z=s?.username||localStorage.getItem(`username`)||`meda User`,Q=[{name:`Dashboard`,path:`/dashboard`,icon:r},{name:`Accounts`,path:`/accounts`,icon:f},{name:`Energy Templates`,path:`/energy-templates`,icon:i},{name:`Show Data`,path:`/show-data`,icon:m},{name:`Settings`,path:`/settings`,icon:C}],$=[{name:`API Connect`,path:`/meda/login`,icon:n,requiresAuth:!1},{name:`Fetch Data`,path:`/meda/fetch`,icon:t,requiresAuth:!0},{name:`Sync History`,path:`/meda/sync-history`,icon:ie,requiresAuth:!0},{name:`Raw Data`,path:`/meda/raw-data`,icon:m,requiresAuth:!0},{name:`Structured Data`,path:`/meda/structured-data`,icon:i,requiresAuth:!0},{name:`API Logs`,path:`/meda/api-logs`,icon:ae,requiresAuth:!0}];return(0,M.jsxs)(`div`,{className:`app-shell`,children:[(0,M.jsxs)(`header`,{className:`navbar-container`,children:[(0,M.jsxs)(`div`,{className:`brand-section`,children:[(0,M.jsx)(`button`,{className:`mobile-toggle-btn`,onClick:()=>v(!h),"aria-label":`Toggle Navigation`,children:h?(0,M.jsx)(_,{size:22}):(0,M.jsx)(g,{size:22})}),(0,M.jsx)(`div`,{className:`logo-icon-wrap`,children:(0,M.jsx)(`img`,{src:j,alt:`MEDA logo`,className:`logo-img-scaled`})}),(0,M.jsx)(`div`,{className:`brand-text-wrap`,children:(0,M.jsx)(`span`,{className:`brand-name`,children:`MEDA`})}),(0,M.jsxs)(`div`,{className:`browser-nav-controls`,role:`group`,"aria-label":`History Navigation`,children:[(0,M.jsx)(`button`,{type:`button`,className:`browser-nav-btn`,onClick:()=>O(-1),disabled:!z,title:`Back`,"aria-label":`Go Back`,children:(0,M.jsx)(l,{size:15})}),(0,M.jsx)(`button`,{type:`button`,className:`browser-nav-btn`,onClick:()=>O(1),disabled:!B,title:`Forward`,"aria-label":`Go Forward`,children:(0,M.jsx)(S,{size:15})})]})]}),(0,M.jsxs)(`div`,{className:`search-box-wrap`,ref:q,children:[(0,M.jsxs)(`div`,{className:`search-box`,children:[(0,M.jsx)(oe,{size:17,className:`search-icon`}),(0,M.jsx)(`input`,{type:`text`,value:V,onChange:le,onFocus:()=>{V.trim().length>0&&W(!0)},onKeyDown:ce,placeholder:`Search dashboard headers (e.g. MSKVY, Solar, Wind)...`,className:`search-input`}),V&&(0,M.jsx)(`button`,{type:`button`,onClick:()=>{H(``),W(!1)},className:`search-clear-btn`,title:`Clear Search`,children:(0,M.jsx)(_,{size:14})})]}),U&&(0,M.jsx)(`div`,{className:`search-dropdown-menu animate-fade-in`,children:J.length>0?(0,M.jsxs)(`div`,{className:`search-dropdown-group`,children:[(0,M.jsxs)(`div`,{className:`search-dropdown-header`,children:[(0,M.jsx)(`span`,{children:`MATCHING DASHBOARD HEADERS`}),(0,M.jsxs)(`span`,{className:`search-count-pill`,children:[J.length,` found`]})]}),(0,M.jsx)(`ul`,{className:`search-results-list`,children:J.map((e,t)=>{let n=e.icon||r;return(0,M.jsx)(`li`,{children:(0,M.jsxs)(`button`,{type:`button`,onClick:()=>Y(e),onMouseEnter:()=>K(t),className:`search-result-item ${t===G?`selected`:``}`,children:[(0,M.jsx)(`div`,{className:`sri-icon-box`,style:{background:e.iconBg||`rgba(30, 46, 102, 0.1)`,color:e.iconColor||`#1e2e66`},children:(0,M.jsx)(n,{size:16})}),(0,M.jsxs)(`div`,{className:`sri-text-col`,children:[(0,M.jsx)(`span`,{className:`sri-name`,children:e.name}),(0,M.jsx)(`span`,{className:`sri-desc`,children:e.desc})]}),(0,M.jsxs)(`span`,{className:`sri-tag`,children:[e.tabId?`Open Header`:`Navigate`,(0,M.jsx)(S,{size:11,className:`sri-arrow`})]})]})},e.id)})})]}):(0,M.jsxs)(`div`,{className:`search-no-results`,children:[(0,M.jsx)(`p`,{className:`snr-title`,children:`No matching dashboard headers`}),(0,M.jsxs)(`p`,{className:`snr-sub`,children:[`Try searching for `,(0,M.jsx)(`strong`,{children:`MSKVY`}),`, `,(0,M.jsx)(`strong`,{children:`Solar`}),`, `,(0,M.jsx)(`strong`,{children:`KUSUM`}),`, or `,(0,M.jsx)(`strong`,{children:`Wind`})]})]})})]}),(0,M.jsxs)(`div`,{className:`nav-controls`,children:[(0,M.jsxs)(`button`,{className:`nav-icon-btn`,title:`Notifications`,children:[(0,M.jsx)(re,{size:18}),(0,M.jsx)(`span`,{className:`notification-dot`})]}),(0,M.jsxs)(`div`,{className:`user-profile-rel`,children:[(0,M.jsxs)(`button`,{className:`user-profile-btn`,onClick:()=>p(!d),children:[(0,M.jsx)(`div`,{className:`avatar-circle`,children:Z.charAt(0).toUpperCase()}),(0,M.jsxs)(`div`,{className:`user-info-text`,children:[(0,M.jsx)(`span`,{className:`user-name`,children:Z}),(0,M.jsx)(`span`,{className:`user-role`,children:`Superadmin`})]}),(0,M.jsx)(te,{size:16,className:`chevron ${d?`open`:``}`})]}),d&&(0,M.jsxs)(`div`,{className:`user-dropdown-menu animate-fade-in`,children:[(0,M.jsxs)(`div`,{className:`dropdown-header`,children:[(0,M.jsx)(`p`,{className:`dh-name`,children:Z}),(0,M.jsx)(`p`,{className:`dh-email`,children:s?.email||`admin@meda.io`})]}),(0,M.jsx)(`div`,{className:`dropdown-divider`}),(0,M.jsxs)(`button`,{type:`button`,onClick:X,className:`dropdown-item danger`,children:[(0,M.jsx)(a,{size:16}),` Log Out`]})]})]})]})]}),(0,M.jsxs)(`div`,{className:`layout-body`,children:[(0,M.jsxs)(`aside`,{className:`sidebar-dark-pane desktop-sidebar ${y?`collapsed`:``}`,children:[(0,M.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:20,overflowY:`auto`},children:[(0,M.jsxs)(`div`,{className:`nav-group`,children:[(0,M.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:y?`center`:`space-between`,marginBottom:8,paddingRight:y?0:4},children:[!y&&(0,M.jsx)(`p`,{className:`nav-group-title`,style:{marginBottom:0},children:`MAIN NAVIGATION`}),(0,M.jsx)(`button`,{type:`button`,className:`sidebar-collapse-btn`,onClick:ue,title:y?`Expand Sidebar`:`Collapse Sidebar`,"aria-label":`Toggle Sidebar Collapse`,children:y?(0,M.jsx)(ne,{size:14}):(0,M.jsx)(ee,{size:14})})]}),(0,M.jsx)(`ul`,{className:`nav-list`,children:Q.map(e=>{let t=e.icon;return(0,M.jsx)(`li`,{children:(0,M.jsxs)(T,{to:e.path,title:y?e.name:void 0,className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,M.jsx)(t,{size:18,className:`link-icon`}),!y&&(0,M.jsx)(`span`,{children:e.name})]})},e.name)})})]}),(0,M.jsxs)(`div`,{className:`nav-group`,children:[(0,M.jsxs)(`div`,{style:{display:`flex`,itemsCenter:`center`,justifyContent:y?`center`:`space-between`,paddingRight:y?0:8},children:[!y&&(0,M.jsx)(`p`,{className:`nav-group-title`,style:{marginBottom:0},children:`MEDA INTEGRATION`}),(0,M.jsx)(`span`,{style:{fontSize:y?`0.55rem`:`0.6rem`,fontWeight:700,color:x?`#93c5fd`:`#fca5a5`,background:x?`rgba(59, 130, 246, 0.2)`:`rgba(239, 68, 68, 0.18)`,padding:y?`2px 4px`:`2px 6px`,borderRadius:`4px`},children:y?`•`:x?`ONLINE`:`OFFLINE`})]}),(0,M.jsx)(`ul`,{className:`nav-list`,style:{marginTop:8},children:$.map(e=>{let t=e.icon;return e.requiresAuth&&!x?(0,M.jsx)(`li`,{children:(0,M.jsxs)(`div`,{className:`dark-nav-link disabled`,title:y?`${e.name} (Requires active MEDA login)`:`Requires active MEDA login`,style:{opacity:.5,cursor:`not-allowed`},children:[(0,M.jsx)(t,{size:18,className:`link-icon`}),!y&&(0,M.jsx)(`span`,{children:e.name}),!y&&(0,M.jsx)(o,{size:12,style:{marginLeft:`auto`,color:`#64748b`}})]})},e.name):(0,M.jsx)(`li`,{children:(0,M.jsxs)(T,{to:e.path,title:y?e.name:void 0,className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,M.jsx)(t,{size:18,className:`link-icon`}),!y&&(0,M.jsx)(`span`,{children:e.name})]})},e.name)})})]})]}),(0,M.jsx)(`div`,{style:{paddingTop:12,borderTop:`1px solid #263876`},children:(0,M.jsxs)(`button`,{onClick:X,className:`logout-btn`,title:y?`Sign Out`:void 0,children:[(0,M.jsx)(a,{size:16}),!y&&(0,M.jsx)(`span`,{children:`Sign Out`})]})})]}),h&&(0,M.jsx)(`div`,{className:`mobile-backdrop`,onClick:()=>v(!1)}),(0,M.jsxs)(`aside`,{className:`sidebar-dark-pane mobile-drawer ${h?`open`:``}`,children:[(0,M.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:20,overflowY:`auto`},children:[(0,M.jsxs)(`div`,{className:`nav-group`,children:[(0,M.jsx)(`p`,{className:`nav-group-title`,children:`MAIN NAVIGATION`}),(0,M.jsx)(`ul`,{className:`nav-list`,children:Q.map(e=>{let t=e.icon;return(0,M.jsx)(`li`,{children:(0,M.jsxs)(T,{to:e.path,onClick:()=>v(!1),className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,M.jsx)(t,{size:18,className:`link-icon`}),(0,M.jsx)(`span`,{children:e.name})]})},e.name)})})]}),(0,M.jsxs)(`div`,{className:`nav-group`,children:[(0,M.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,paddingRight:8},children:[(0,M.jsx)(`p`,{className:`nav-group-title`,style:{marginBottom:0},children:`MEDA INTEGRATION`}),(0,M.jsx)(`span`,{style:{fontSize:`0.6rem`,fontWeight:700,color:x?`#93c5fd`:`#fca5a5`,background:x?`rgba(59, 130, 246, 0.2)`:`rgba(239, 68, 68, 0.18)`,padding:`2px 6px`,borderRadius:`4px`},children:x?`ONLINE`:`OFFLINE`})]}),(0,M.jsx)(`ul`,{className:`nav-list`,style:{marginTop:8},children:$.map(e=>{let t=e.icon;return e.requiresAuth&&!x?(0,M.jsx)(`li`,{children:(0,M.jsxs)(`div`,{className:`dark-nav-link disabled`,style:{opacity:.5,cursor:`not-allowed`},children:[(0,M.jsx)(t,{size:18,className:`link-icon`}),(0,M.jsx)(`span`,{children:e.name}),(0,M.jsx)(o,{size:12,style:{marginLeft:`auto`,color:`#64748b`}})]})},e.name):(0,M.jsx)(`li`,{children:(0,M.jsxs)(T,{to:e.path,onClick:()=>v(!1),className:({isActive:e})=>`dark-nav-link ${e?`active`:``}`,children:[(0,M.jsx)(t,{size:18,className:`link-icon`}),(0,M.jsx)(`span`,{children:e.name})]})},e.name)})})]})]}),(0,M.jsx)(`div`,{style:{paddingTop:12,borderTop:`1px solid #263876`},children:(0,M.jsxs)(`button`,{onClick:X,className:`logout-btn`,children:[(0,M.jsx)(a,{size:16}),(0,M.jsx)(`span`,{children:`Sign Out`})]})})]}),(0,M.jsx)(`main`,{className:`content-white-pane`,children:e})]}),(0,M.jsx)(`style`,{children:`
        :root {
          --navbar-height: 56px;
          --sidebar-width: 215px;
        }

        .app-shell {
          display: flex;
          flex-direction: column;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background: #f8fafc;
          font-family: 'Noto Sans', system-ui, -apple-system, sans-serif;
        }

        /* Top Navbar */
        .navbar-container {
          height: var(--navbar-height);
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 18px;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
          z-index: 50;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 10px;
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
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: linear-gradient(135deg, rgba(30, 46, 102, 0.1) 0%, rgba(59, 130, 246, 0.12) 100%);
          border: 1px solid rgba(30, 46, 102, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          box-shadow: 0 4px 14px rgba(30, 46, 102, 0.14);
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .logo-icon-wrap:hover {
          transform: translateY(-1px) scale(1.03);
          box-shadow: 0 6px 18px rgba(30, 46, 102, 0.22);
        }

        .logo-img-scaled {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 4px;
          transition: transform 0.3s ease;
        }

        .brand-text-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .brand-name {
          font-size: 1.3rem;
          font-weight: 900;
          background: linear-gradient(135deg, #0f172a 0%, #1e2e66 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.5px;
        }

        .brand-badge {
          font-size: 0.7rem;
          font-weight: 800;
          background: linear-gradient(135deg, #1e2e66 0%, #31478f 100%);
          color: #ffffff;
          padding: 3px 8px;
          border-radius: 7px;
          box-shadow: 0 3px 8px rgba(30, 46, 102, 0.28);
          letter-spacing: 0.5px;
        }

        .browser-nav-controls {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          padding: 3px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          margin-left: 4px;
        }

        .browser-nav-btn {
          width: 28px;
          height: 28px;
          border-radius: 7px;
          border: none;
          background: transparent;
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.15s ease, color 0.15s ease, transform 0.12s ease;
        }

        .browser-nav-btn:hover:not(:disabled) {
          background: #ffffff;
          color: #1e2e66;
          box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
        }

        .browser-nav-btn:active:not(:disabled) {
          transform: scale(0.94);
        }

        .browser-nav-btn:disabled {
          color: #94a3b8;
          opacity: 0.45;
          cursor: not-allowed;
        }

        .search-box-wrap {
          position: relative;
          width: 310px;
        }

        .search-box {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 11px;
          color: #94a3b8;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 6px 30px 6px 34px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          font-size: 0.82rem;
          color: #0f172a;
          outline: none;
          transition: all 0.2s ease;
        }

        .search-input:focus {
          background: #ffffff;
          border-color: #1e2e66;
          box-shadow: 0 0 0 3px rgba(30, 46, 102, 0.14);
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
          background: #eef2fb;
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
          color: #1e2e66;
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
          color: #1e2e66;
          background: #dbe4f6;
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
          background: #1e2e66;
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
          background: linear-gradient(180deg, #16224d 0%, #10193b 100%);
          border-right: 1px solid #263876;
          padding: 12px 10px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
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
          color: #93a8df;
          margin-bottom: 6px;
          padding-left: 8px;
        }

        .sidebar-collapse-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #dbe3f4;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }

        .sidebar-collapse-btn:hover {
          background: #273b7e;
          border-color: #40569b;
          color: #ffffff;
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
          gap: 8px;
          padding: 7px 10px;
          border-radius: 7px;
          color: #c7d3ef;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .dark-nav-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.09);
        }

        .dark-nav-link.active {
          color: #ffffff;
          background: linear-gradient(135deg, #273b7e 0%, #31478f 100%);
          border: 1px solid #4862b4;
          font-weight: 700;
          box-shadow: 0 3px 10px rgba(8, 13, 34, 0.3);
        }

        .dark-nav-link.active .link-icon {
          color: #93c5fd;
        }

        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.14);
          border: 1px solid rgba(248, 113, 113, 0.32);
          color: #fca5a5;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.24);
          border-color: rgba(248, 113, 113, 0.5);
        }

        /* Content Pane */
        .content-white-pane {
          flex: 1;
          background: #f8fafc;
          padding: 12px;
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
      `})]})};export{F as default};