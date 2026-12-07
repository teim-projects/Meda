const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GovtSolarDashboard-CqThecyA.js","assets/rolldown-runtime-QTnfLwEv.js","assets/icons-TG8NBjb6.js","assets/mui-vendor-CkLHQjzy.js","assets/index-DFXGMM4r.js","assets/react-vendor-B46accph.js","assets/http-vendor-Bg15uOi9.js","assets/apiConfig-Ca67iNnx.js","assets/index-BV8PgEmO.css","assets/MaharashtraGisMap-De-o3kP0.js","assets/maharashtra-gis-C6PGnKBd.js","assets/BagasseDashboard-DFL3bAtd.js","assets/BiomassDashboard-D7UmLpOd.js","assets/SolarGridDashboard-RPz5Di7t.js","assets/MswDashboard-Dj2H9GOM.js","assets/SmallHydroDashboard-B86D6Uk_.js","assets/SolarKusumDashboard-Dn-BihJn.js","assets/WindDashboard-9R81QmCU.js","assets/OffGridDashboard-yuOxR0EL.js","assets/OfficialPrintReport-B1ELHTzp.js","assets/OfficialPrintReport-D4DbS1Ed.css","assets/RooftopDashboard-Btx_sRcI.js","assets/GridConnectedDashboard-CTjo9W5L.js","assets/MskvyDashboard-BYJpvPaH.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{$ as t,B as n,E as r,F as i,I as a,Q as o,R as s,W as c,_t as l,d as u,dt as ee,nt as te,p as d,r as f,t as p,ut as m,wt as h,xt as g}from"./icons-TG8NBjb6.js";import{c as _,o as ne,s as re}from"./react-vendor-B46accph.js";import{F as v}from"./mui-vendor-CkLHQjzy.js";import"./apiConfig-Ca67iNnx.js";import{t as y}from"./index-DFXGMM4r.js";import{i as ie,t as ae}from"./OfficialPrintReport-B1ELHTzp.js";var b=e(h(),1),x=v(),oe=(0,b.lazy)(()=>_(()=>import(`./GovtSolarDashboard-CqThecyA.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]))),se=(0,b.lazy)(()=>_(()=>import(`./BagasseDashboard-DFL3bAtd.js`),__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,10]))),ce=(0,b.lazy)(()=>_(()=>import(`./BiomassDashboard-D7UmLpOd.js`),__vite__mapDeps([12,1,2,3,4,5,6,7,8,9,10]))),le=(0,b.lazy)(()=>_(()=>import(`./SolarGridDashboard-RPz5Di7t.js`),__vite__mapDeps([13,1,2,3,4,5,6,7,8,9,10]))),ue=(0,b.lazy)(()=>_(()=>import(`./MswDashboard-Dj2H9GOM.js`),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10]))),de=(0,b.lazy)(()=>_(()=>import(`./SmallHydroDashboard-B86D6Uk_.js`),__vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10]))),fe=(0,b.lazy)(()=>_(()=>import(`./SolarKusumDashboard-Dn-BihJn.js`),__vite__mapDeps([16,1,2,3,4,5,6,7,8,9,10]))),pe=(0,b.lazy)(()=>_(()=>import(`./WindDashboard-9R81QmCU.js`),__vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10]))),me=(0,b.lazy)(()=>_(()=>import(`./OffGridDashboard-yuOxR0EL.js`),__vite__mapDeps([18,1,2,3,19,20]))),he=(0,b.lazy)(()=>_(()=>import(`./RooftopDashboard-Btx_sRcI.js`),__vite__mapDeps([21,1,2,3]))),ge=(0,b.lazy)(()=>_(()=>import(`./GridConnectedDashboard-CTjo9W5L.js`),__vite__mapDeps([22,1,2,5,3,4,6,7,8,19,20]))),_e=(0,b.lazy)(()=>_(()=>import(`./MskvyDashboard-BYJpvPaH.js`),__vite__mapDeps([23,1,2,3,4,5,6,7,8,9,10]))),S=({currentUser:e})=>{ne();let[h,_]=re(),v=h.get(`tab`),[S,C]=(0,b.useState)(v||`summary`),w=e=>{if(e==null||isNaN(e))return`0`;let t=Number(e);return t===0?`0`:t.toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\.00$/,``)},[T,ve]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[E,ye]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[D,be]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[O,xe]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[k,Se]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[A,Ce]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[j,we]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[M,Te]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),[N,Ee]=(0,b.useState)({count:`0`,capacity:`0 MW`,rawCount:0,rawMw:0}),P=e=>{C(e),_({tab:e})};(0,b.useEffect)(()=>{v&&v!==S&&C(v)},[v]);let F=async(e=!1)=>{let t=e===!0;try{let e={force:t},[n,r,i,a,o,s,c,l,u]=await Promise.allSettled([y.getAnalytics(`govt-solarization`,e),y.getAnalytics(`solar-grid`,e),y.getAnalytics(`bagasse`,e),y.getAnalytics(`biomass`,e),y.getAnalytics(`msw`,e),y.getAnalytics(`small-hydro`,e),y.getAnalytics(`solar-kusum`,e),y.getAnalytics(`wind`,e),y.getAnalytics(`mskvy`,e)]);if(n.status===`fulfilled`&&n.value?.success){let e=Number(n.value.total_projects||0),t=Number(n.value.total_capacity_mw||0);ve({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(r.status===`fulfilled`&&r.value?.success){let e=Number(r.value.total_projects||0),t=Number(r.value.total_capacity_mw||0);ye({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(i.status===`fulfilled`&&i.value?.success){let e=Number(i.value.total_projects||0),t=Number(i.value.total_capacity_mw||0);be({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(a.status===`fulfilled`&&a.value?.success){let e=Number(a.value.total_projects||0),t=Number(a.value.total_capacity_mw||0);xe({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(o.status===`fulfilled`&&o.value?.success){let e=Number(o.value.total_projects||0),t=Number(o.value.total_capacity_mw||0);Se({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(s.status===`fulfilled`&&s.value?.success){let e=Number(s.value.total_projects||0),t=Number(s.value.total_capacity_mw||0);Ce({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(c.status===`fulfilled`&&c.value?.success){let e=Number(c.value.total_projects||0),t=Number(c.value.total_capacity_mw||0);we({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(l.status===`fulfilled`&&l.value?.success){let e=Number(l.value.total_projects||0),t=Number(l.value.total_capacity_mw||0);Te({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}if(u&&u.status===`fulfilled`&&u.value?.success){let e=Number(u.value.total_projects||0),t=Number(u.value.total_capacity_mw||0);Ee({count:e.toLocaleString(`en-IN`),capacity:`${w(t)} MW`,rawCount:e,rawMw:t})}}catch(e){console.warn(`Error fetching analytics:`,e)}};(0,b.useEffect)(()=>{F()},[]);let I=(0,b.useRef)(null),[De,Oe]=(0,b.useState)(`satara`),[ke,Ae]=(0,b.useState)(null),[je,Me]=(0,b.useState)({visible:!1,district:null,x:0,y:0}),L=e=>{if(I.current){let t=e===`left`?-300:300;I.current.scrollBy({left:t,behavior:`smooth`})}},R=(E.rawMw||0)+(j.rawMw||0)+(N.rawMw||0)+8000.04+(T.rawMw||0)+15.81,z=R+(M.rawMw||0)+(D.rawMw||0)+(A.rawMw||0)+(k.rawMw||0)+(O.rawMw||0)+3061,B=(E.rawCount||0)+(M.rawCount||0)+(D.rawCount||0)+(O.rawCount||0)+(k.rawCount||0)+(A.rawCount||0)+(T.rawCount||0)+(j.rawCount||0)+(N.rawCount||0),V=[{id:`summary`,label:`Summary`,icon:a,count:B.toLocaleString(`en-IN`),capacity:`${w(z)} MW`,color:`#059669`,bg:`#dcfce7`},{id:`solar-grid-conn`,label:`Grid Connected`,icon:d,count:``,capacity:`${w(R)} MW`,color:`#ea580c`,bg:`#ffedd5`},{id:`solar-offgrid-sum`,label:`Off Grid`,icon:d,count:`10,03,077`,capacity:`43.42 Lakh HP`,color:`#ca8a04`,bg:`#fef9c3`},{id:`kusum-ac`,label:`KUSUM`,icon:p,count:j.count,capacity:j.capacity,color:`#d97706`,bg:`#fef3c7`},{id:`mskvy`,label:`MSKVY`,icon:te,count:N.count,capacity:N.capacity,color:`#0284c7`,bg:`#e0f2fe`},{id:`solar-rooftop`,label:`Rooftop`,icon:n,count:`2,410`,capacity:`8,000.04 MW`,color:`#059669`,bg:`#ecfdf5`},{id:`solar-grid`,label:`Solar Grid`,icon:d,count:E.count,capacity:E.capacity,color:`#eab308`,bg:`#fef08a`},{id:`govt-building-solar`,label:`Government Building Solar`,icon:l,count:T.count,capacity:T.capacity,color:`#4f46e5`,bg:`#e0e7ff`},{id:`wind`,label:`Wind`,icon:f,count:M.count,capacity:M.capacity,color:`#0891b2`,bg:`#cff4fc`},{id:`bagasse`,label:`Bagasse`,icon:i,count:D.count,capacity:D.capacity,color:`#16a34a`,bg:`#dcfce7`},{id:`biomass`,label:`Biomass`,icon:c,count:O.count,capacity:O.capacity,color:`#059669`,bg:`#d1fae5`},{id:`small-hydro`,label:`Small Hydro Projects`,icon:o,count:A.count,capacity:A.capacity,color:`#0284c7`,bg:`#e0f2fe`},{id:`municipal-waste`,label:`Municipal Solid Waste`,icon:u,count:k.count,capacity:k.capacity,color:`#7c3aed`,bg:`#f3e8ff`}],H=V.find(e=>e.id===S)||V[0],Ne=H.icon,[U,Pe]=(0,b.useState)(`All`),[Fe,Ie]=(0,b.useState)(`All`),[W,Le]=(0,b.useState)(`All`),[Re,ze]=(0,b.useState)(`All`),[Be,Ve]=(0,b.useState)(`All`),[G,He]=(0,b.useState)(`All`),[Ue,We]=(0,b.useState)(`All`),[K,Ge]=(0,b.useState)(``),[q,J]=(0,b.useState)(!1),[Ke,qe]=(0,b.useState)(null),Je=async()=>{J(!0),y.invalidateAnalyticsCache(),await F(!0),J(!1)};e?.username||localStorage.getItem(`username`),B.toLocaleString(`en-IN`),`${w(z)}`,`${w(z*.789)}`,Math.round(B*.92).toLocaleString(`en-IN`),((M.rawCount||0)+(E.rawCount||0)).toLocaleString(`en-IN`),[{id:1,generator:`Solapur Solar Park I`,vendor:`Adani Green`,source:`Solar`,capacity:`200 MW`,zone:`Pune`,circle:`Solapur`,agreement:`PPA`,date:`2021-03-15`,status:`Active`},{id:2,generator:`Satara Wind Farm II`,vendor:`ReNew Power`,source:`Wind`,capacity:`180 MW`,zone:`Pune`,circle:`Satara`,agreement:`FIT`,date:`2020-09-22`,status:`Active`},{id:3,generator:`Nashik Solar Hybrid`,vendor:`Tata Power`,source:`Hybrid`,capacity:`90 MW`,zone:`Nashik`,circle:`Nashik`,agreement:`BOOT`,date:`2022-06-10`,status:`Active`},{id:4,generator:`Pune Biogas Plant`,vendor:`Greenko`,source:`Biogas`,capacity:`30 MW`,zone:`Pune`,circle:`Pune`,agreement:`REC`,date:`2023-01-08`,status:`Active`},{id:5,generator:`Nagpur Wind Farm Unit 1`,vendor:`Azure Power`,source:`Wind`,capacity:`150 MW`,zone:`Nagpur`,circle:`Nagpur`,agreement:`PPA`,date:`2019-11-30`,status:`Active`},{id:6,generator:`Chhatrapati Sambhajinagar Solar Hub`,vendor:`Adani Green`,source:`Solar`,capacity:`240 MW`,zone:`Chhatrapati Sambhajinagar`,circle:`Chhatrapati Sambhajinagar`,agreement:`PPA`,date:`2022-04-18`,status:`Active`},{id:7,generator:`Koyna Hydro Project`,vendor:`MahaGenco`,source:`Hydro`,capacity:`120 MW`,zone:`Konkan`,circle:`Ratnagiri`,agreement:`FIT`,date:`2018-08-14`,status:`Active`}].filter(e=>{let t=K===``||e.generator.toLowerCase().includes(K.toLowerCase())||e.vendor.toLowerCase().includes(K.toLowerCase())||e.circle.toLowerCase().includes(K.toLowerCase()),n=U===`All`||e.source===U,r=W===`All`||e.zone===W,i=G===`All`||e.agreement===G;return t&&n&&r&&i});let[Y,Ye]=(0,b.useState)(null),[Xe,Ze]=(0,b.useState)(null),X={docTitle:`Maharashtra_RENEWABLE_ENERGY_COMMISSIONING_Status`,kpiTitle:`TOTAL RE COMMISSIONED CAPACITY`,kpiSubtitle:`Total Commissioned Clean Energy Generating Capacity Synchronized with State Grid`,kpiValue:`33,283.925`,kpiUnit:`MW`,colTechHeader:`ENERGY SOURCE / TECHNOLOGY`,colCapHeader:`INSTALLED CAPACITY (MW)`,compact:!1,rows:[{sr:`1`,label:`Solar Power Projects`,value:`20,477.420 MW`},{sr:`2`,label:`Wind Power Projects`,value:`6,371.810 MW`},{sr:`3`,label:`Large Hydro Power Projects`,value:`3,061.000 MW`},{sr:`4`,label:`Co-generation (Bagasse) Power`,value:`2,732.800 MW`},{sr:`5`,label:`Small Hydro Projects`,value:`374.080 MW`},{sr:`6`,label:`Biomass Power Projects`,value:`215.000 MW`},{sr:`7`,label:`Municipal Solid Waste (MSW)`,value:`59.790 MW`}],totalLabel:`TOTAL STATE RE CAPACITY`,totalValue:`33,283.925 MW`},Z=S===`solar-grid-conn`||S===`solar-grid-conn-summary`,Q=S===`solar-offgrid-sum`,Qe=S===`summary`||Z||Q,$=Z?Y||X:Q&&Xe||X,$e=()=>{ie($.docTitle)};return(0,x.jsxs)(`div`,{className:`meda-dashboard-wrap animate-fade-in`,children:[(0,x.jsx)(ae,{...$}),(0,x.jsxs)(`div`,{className:`dashboard-top-header`,children:[(0,x.jsxs)(`div`,{className:`dth-left`,children:[(0,x.jsx)(`h1`,{className:`dth-title`,children:`Dashboard Overview`}),(0,x.jsx)(`p`,{className:`dth-sub`,children:`Monitor renewable energy projects and infrastructure across all energy sources.`})]}),(0,x.jsxs)(`div`,{className:`dth-right-actions`,children:[Qe&&(0,x.jsxs)(`button`,{className:`btn-export-outlined`,onClick:$e,title:`Export PDF Commissioning Report`,children:[(0,x.jsx)(t,{size:14}),(0,x.jsx)(`span`,{children:`Export PDF`})]}),(0,x.jsxs)(`button`,{className:`btn-refresh-filled`,onClick:Je,disabled:q,children:[(0,x.jsx)(r,{size:14,className:q?`spin`:``}),(0,x.jsx)(`span`,{children:q?`Refreshing...`:`Refresh`})]})]})]}),(0,x.jsxs)(`div`,{className:`category-scroller-card light-card`,children:[(0,x.jsx)(`button`,{type:`button`,onClick:()=>L(`left`),className:`tab-scroll-btn btn-left`,title:`Scroll Left`,children:(0,x.jsx)(ee,{size:16})}),(0,x.jsx)(`div`,{ref:I,className:`category-tabs-track`,children:V.map(e=>{let t=e.icon,n=S===e.id;return(0,x.jsxs)(`button`,{type:`button`,onClick:()=>P(e.id),className:`cat-tab-pill ${n?`active`:``}`,children:[(0,x.jsx)(t,{size:14,className:`cat-icon`}),(0,x.jsx)(`span`,{className:`cat-label`,children:e.label}),e.count?(0,x.jsx)(`span`,{className:`cat-count-badge ${n?`active-badge`:``}`,children:e.count}):null]},e.id)})}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>L(`right`),className:`tab-scroll-btn btn-right`,title:`Scroll Right`,children:(0,x.jsx)(m,{size:16})})]}),(0,x.jsxs)(`div`,{className:`category-active-notice light-card`,children:[(0,x.jsxs)(`div`,{className:`can-left`,children:[(0,x.jsx)(`div`,{className:`can-icon-box`,style:{background:H.bg,color:H.color},children:(0,x.jsx)(Ne,{size:20})}),(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`h3`,{className:`can-title`,children:[H.label,` Dashboard View`]}),(0,x.jsxs)(`p`,{className:`can-sub`,children:[`Monitoring infrastructure, feeders, and commissioning metrics for `,H.label,`.`]})]})]}),(0,x.jsxs)(`div`,{className:`can-right`,children:[(0,x.jsxs)(`div`,{className:`can-stat-pill`,children:[(0,x.jsx)(`span`,{className:`csp-lbl`,children:`CATEGORY CAPACITY`}),(0,x.jsx)(`span`,{className:`csp-val`,style:{color:H.color},children:H.capacity})]}),H.count?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`div`,{className:`can-divider`}),(0,x.jsxs)(`div`,{className:`can-stat-pill`,children:[(0,x.jsx)(`span`,{className:`csp-lbl`,children:`TOTAL PROJECTS`}),(0,x.jsx)(`span`,{className:`csp-val`,children:H.count})]})]}):null]})]}),(0,x.jsx)(b.Suspense,{fallback:(0,x.jsx)(`div`,{className:`py-16 text-center text-sm font-semibold text-slate-500`,children:`Loading dashboard view...`}),children:S===`summary`?(0,x.jsx)(`div`,{className:`category-view-container summary-view-wrapper animate-fade-in`,children:(0,x.jsxs)(`div`,{className:`summary-full-grid`,children:[(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-solar col-span-1 md:col-span-2 rounded-2xl p-5 border relative overflow-hidden transition-all duration-300 hover:shadow-lg`,style:{background:`linear-gradient(135deg, #fff5f5 0%, #ffe4e6 50%, #fecdd3 100%)`,borderColor:`#fda4af`,boxShadow:`0 4px 16px -2px rgba(253, 164, 175, 0.35)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-3 mb-2.5`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`flex items-center gap-1.5 mb-1`,children:[(0,x.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse`}),(0,x.jsx)(`span`,{className:`text-[11px] font-black tracking-wider uppercase text-rose-800`,children:`Solar Energy Portfolio`})]}),(0,x.jsxs)(`div`,{className:`text-3xl sm:text-4xl font-black text-rose-950 tracking-tight leading-none font-mono`,children:[w(R),` `,(0,x.jsx)(`span`,{className:`text-base sm:text-lg font-bold text-rose-700`,children:`MW`})]})]}),(0,x.jsx)(`div`,{className:`h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-white/90 border border-rose-200/90 shadow-2xs flex items-center justify-center shrink-0 text-rose-600`,children:(0,x.jsx)(d,{size:24,strokeWidth:2.3})})]}),(0,x.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2.5`,children:[(0,x.jsxs)(`button`,{type:`button`,onClick:()=>P(`solar-grid-conn`),className:`group bg-white/90 hover:bg-white border border-rose-200/90 hover:border-rose-300 rounded-xl p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer flex items-center justify-between`,title:`Navigate to Grid Connected Dashboard`,children:[(0,x.jsxs)(`div`,{className:`flex items-center gap-3 min-w-0`,children:[(0,x.jsx)(`div`,{className:`h-8.5 w-8.5 rounded-lg bg-rose-50 border border-rose-200/80 flex items-center justify-center text-rose-600 shrink-0 group-hover:scale-105 transition-transform`,children:(0,x.jsx)(p,{size:18})}),(0,x.jsxs)(`div`,{className:`min-w-0`,children:[(0,x.jsx)(`div`,{className:`text-[10.5px] font-bold text-slate-500 uppercase tracking-wider`,children:`Grid Connected`}),(0,x.jsxs)(`div`,{className:`text-[15px] font-black text-slate-900 group-hover:text-rose-700 transition-colors font-mono truncate`,children:[w(R),` MW`]})]})]}),(0,x.jsx)(`div`,{className:`h-7.5 w-7.5 rounded-lg bg-rose-50 group-hover:bg-rose-600 text-rose-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0 ml-2 shadow-2xs`,children:(0,x.jsx)(g,{size:15,className:`group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`})})]}),(0,x.jsxs)(`button`,{type:`button`,onClick:()=>P(`solar-offgrid-sum`),className:`group bg-white/90 hover:bg-white border border-rose-200/90 hover:border-rose-300 rounded-xl p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer flex items-center justify-between`,title:`Navigate to Off Grid Dashboard`,children:[(0,x.jsxs)(`div`,{className:`flex items-center gap-3 min-w-0`,children:[(0,x.jsx)(`div`,{className:`h-8.5 w-8.5 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-600 shrink-0 group-hover:scale-105 transition-transform`,children:(0,x.jsx)(d,{size:18})}),(0,x.jsxs)(`div`,{className:`min-w-0`,children:[(0,x.jsx)(`div`,{className:`text-[10.5px] font-bold text-slate-500 uppercase tracking-wider`,children:`Off Grid Solar`}),(0,x.jsx)(`div`,{className:`text-[13.5px] font-black text-slate-900 group-hover:text-amber-700 transition-colors truncate`,children:`10,03,077 Pumps • 43.42 L HP`})]})]}),(0,x.jsx)(`div`,{className:`h-7.5 w-7.5 rounded-lg bg-amber-50 group-hover:bg-amber-600 text-amber-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0 ml-2 shadow-2xs`,children:(0,x.jsx)(g,{size:15,className:`group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`})})]})]})]}),(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-wind cursor-pointer group rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between`,onClick:()=>P(`wind`),role:`button`,tabIndex:0,title:`Navigate to Wind Power Project`,style:{background:`linear-gradient(135deg, #f8fafc 0%, #f0f9ff 50%, #e0f2fe 100%)`,borderColor:`#bae6fd`,boxShadow:`0 3px 12px -2px rgba(186, 230, 253, 0.4)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-2 mb-2`,children:[(0,x.jsxs)(`span`,{className:`font-black text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-lg border shrink-0 bg-sky-100 text-sky-900 border-sky-300/80 flex items-center gap-1.5 shadow-2xs`,children:[(0,x.jsx)(f,{size:13,className:`text-sky-600`}),(0,x.jsx)(`span`,{children:`WIND POWER`})]}),(0,x.jsx)(`div`,{className:`h-9.5 w-9.5 rounded-xl bg-white/85 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform shadow-2xs`,children:(0,x.jsx)(f,{size:18})})]}),(0,x.jsx)(`div`,{className:`my-2`,children:(0,x.jsxs)(`div`,{className:`text-2xl sm:text-3xl font-black text-sky-950 tracking-tight leading-none font-mono`,children:[w(M.rawMw),` `,(0,x.jsx)(`span`,{className:`text-sm font-bold text-sky-700`,children:`MW`})]})}),(0,x.jsxs)(`div`,{className:`text-xs font-black tracking-tight text-sky-950 flex items-center justify-between pt-2 border-t border-sky-200/60 mt-2`,children:[(0,x.jsx)(`span`,{children:`Wind Power Project`}),(0,x.jsxs)(`span`,{className:`text-[10.5px] font-bold text-sky-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5`,children:[`Explore `,(0,x.jsx)(m,{size:14})]})]})]}),(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-bagasse cursor-pointer group rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between`,onClick:()=>P(`bagasse`),role:`button`,tabIndex:0,title:`Navigate to Bagasse Power Project`,style:{background:`linear-gradient(135deg, #fbfdfc 0%, #f0fdf4 50%, #dcfce7 100%)`,borderColor:`#bbf7d0`,boxShadow:`0 3px 12px -2px rgba(187, 247, 208, 0.4)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-2 mb-2`,children:[(0,x.jsxs)(`span`,{className:`font-black text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-lg border shrink-0 bg-emerald-100 text-emerald-900 border-emerald-300/80 flex items-center gap-1.5 shadow-2xs`,children:[(0,x.jsx)(i,{size:13,className:`text-emerald-600`}),(0,x.jsx)(`span`,{children:`BAGASSE CO-GEN`})]}),(0,x.jsx)(`div`,{className:`h-9.5 w-9.5 rounded-xl bg-white/85 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform shadow-2xs`,children:(0,x.jsx)(i,{size:18})})]}),(0,x.jsx)(`div`,{className:`my-2`,children:(0,x.jsxs)(`div`,{className:`text-2xl sm:text-3xl font-black text-emerald-950 tracking-tight leading-none font-mono`,children:[w(D.rawMw),` `,(0,x.jsx)(`span`,{className:`text-sm font-bold text-emerald-700`,children:`MW`})]})}),(0,x.jsxs)(`div`,{className:`text-xs font-black tracking-tight text-emerald-950 flex items-center justify-between pt-2 border-t border-emerald-200/60 mt-2`,children:[(0,x.jsx)(`span`,{children:`Bagasse Power Project`}),(0,x.jsxs)(`span`,{className:`text-[10.5px] font-bold text-emerald-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5`,children:[`Explore `,(0,x.jsx)(m,{size:14})]})]})]}),(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-largehydro rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between`,title:`Large Hydro Power Projects`,style:{background:`linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #fed7aa 100%)`,borderColor:`#fed7aa`,boxShadow:`0 3px 12px -2px rgba(254, 215, 170, 0.4)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-2 mb-2`,children:[(0,x.jsxs)(`span`,{className:`font-black text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-lg border shrink-0 bg-orange-100 text-orange-900 border-orange-300/80 flex items-center gap-1.5 shadow-2xs`,children:[(0,x.jsx)(s,{size:13,className:`text-orange-600`}),(0,x.jsx)(`span`,{children:`LARGE HYDRO`})]}),(0,x.jsx)(`div`,{className:`h-9.5 w-9.5 rounded-xl bg-white/85 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs`,children:(0,x.jsx)(s,{size:18})})]}),(0,x.jsx)(`div`,{className:`my-2`,children:(0,x.jsxs)(`div`,{className:`text-2xl sm:text-3xl font-black text-orange-950 tracking-tight leading-none font-mono`,children:[`3,061`,` `,(0,x.jsx)(`span`,{className:`text-sm font-bold text-orange-700`,children:`MW`})]})}),(0,x.jsxs)(`div`,{className:`text-xs font-black tracking-tight text-orange-950 flex items-center justify-between pt-2 border-t border-orange-200/60 mt-2`,children:[(0,x.jsx)(`span`,{children:`Large Hydro Power Projects`}),(0,x.jsx)(`span`,{className:`text-[10.5px] font-bold text-orange-700 bg-orange-100/90 px-2 py-0.5 rounded-md border border-orange-200`,children:`State Dams`})]})]}),(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-hydro cursor-pointer group rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between`,onClick:()=>P(`small-hydro`),role:`button`,tabIndex:0,title:`Navigate to Small Hydro Projects`,style:{background:`linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 50%, #99f6e4 100%)`,borderColor:`#99f6e4`,boxShadow:`0 3px 12px -2px rgba(153, 246, 228, 0.4)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-2 mb-2`,children:[(0,x.jsxs)(`span`,{className:`font-black text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-lg border shrink-0 bg-teal-100 text-teal-900 border-teal-300/80 flex items-center gap-1.5 shadow-2xs`,children:[(0,x.jsx)(o,{size:13,className:`text-teal-600`}),(0,x.jsx)(`span`,{children:`HYDRO POWER`})]}),(0,x.jsx)(`div`,{className:`h-9.5 w-9.5 rounded-xl bg-white/85 border border-teal-200 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform shadow-2xs`,children:(0,x.jsx)(o,{size:18})})]}),(0,x.jsx)(`div`,{className:`my-2`,children:(0,x.jsxs)(`div`,{className:`text-2xl sm:text-3xl font-black text-teal-950 tracking-tight leading-none font-mono`,children:[w(A.rawMw),` `,(0,x.jsx)(`span`,{className:`text-sm font-bold text-teal-700`,children:`MW`})]})}),(0,x.jsxs)(`div`,{className:`text-xs font-black tracking-tight text-teal-950 flex items-center justify-between pt-2 border-t border-teal-200/60 mt-2`,children:[(0,x.jsx)(`span`,{children:`Small Hydro Projects`}),(0,x.jsxs)(`span`,{className:`text-[10.5px] font-bold text-teal-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5`,children:[`Explore `,(0,x.jsx)(m,{size:14})]})]})]}),(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-msw cursor-pointer group rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between`,onClick:()=>P(`municipal-waste`),role:`button`,tabIndex:0,title:`Navigate to Municipal Solid Waste`,style:{background:`linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #e9d5ff 100%)`,borderColor:`#d8b4fe`,boxShadow:`0 3px 12px -2px rgba(216, 180, 254, 0.4)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-2 mb-2`,children:[(0,x.jsxs)(`span`,{className:`font-black text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-lg border shrink-0 bg-purple-100 text-purple-900 border-purple-300/80 flex items-center gap-1.5 shadow-2xs`,children:[(0,x.jsx)(u,{size:13,className:`text-purple-600`}),(0,x.jsx)(`span`,{children:`SOLID WASTE`})]}),(0,x.jsx)(`div`,{className:`h-9.5 w-9.5 rounded-xl bg-white/85 border border-purple-200 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform shadow-2xs`,children:(0,x.jsx)(u,{size:18})})]}),(0,x.jsx)(`div`,{className:`my-2`,children:(0,x.jsxs)(`div`,{className:`text-2xl sm:text-3xl font-black text-purple-950 tracking-tight leading-none font-mono`,children:[k.rawMw>0?w(k.rawMw):`59.79`,` `,(0,x.jsx)(`span`,{className:`text-sm font-bold text-purple-700`,children:`MW`})]})}),(0,x.jsxs)(`div`,{className:`text-xs font-black tracking-tight text-purple-950 flex items-center justify-between pt-2 border-t border-purple-200/60 mt-2`,children:[(0,x.jsx)(`span`,{children:`Municipal Solid Waste`}),(0,x.jsxs)(`span`,{className:`text-[10.5px] font-bold text-purple-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5`,children:[`Explore `,(0,x.jsx)(m,{size:14})]})]})]}),(0,x.jsxs)(`div`,{className:`summary-card card-gridconn-biomass cursor-pointer group rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between`,onClick:()=>P(`biomass`),role:`button`,tabIndex:0,title:`Navigate to Biomass Power Project`,style:{background:`linear-gradient(135deg, #fffdf0 0%, #fef9c3 50%, #fef08a 100%)`,borderColor:`#fde047`,boxShadow:`0 3px 12px -2px rgba(254, 240, 138, 0.4)`},children:[(0,x.jsx)(`div`,{className:`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-2 mb-2`,children:[(0,x.jsxs)(`span`,{className:`font-black text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-lg border shrink-0 bg-amber-100 text-amber-900 border-amber-300/80 flex items-center gap-1.5 shadow-2xs`,children:[(0,x.jsx)(c,{size:13,className:`text-amber-600`}),(0,x.jsx)(`span`,{children:`BIOMASS POWER`})]}),(0,x.jsx)(`div`,{className:`h-9.5 w-9.5 rounded-xl bg-white/85 border border-amber-200 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform shadow-2xs`,children:(0,x.jsx)(c,{size:18})})]}),(0,x.jsx)(`div`,{className:`my-2`,children:(0,x.jsxs)(`div`,{className:`text-2xl sm:text-3xl font-black text-amber-950 tracking-tight leading-none font-mono`,children:[w(O.rawMw),` `,(0,x.jsx)(`span`,{className:`text-sm font-bold text-amber-700`,children:`MW`})]})}),(0,x.jsxs)(`div`,{className:`text-xs font-black tracking-tight text-amber-950 flex items-center justify-between pt-2 border-t border-amber-200/60 mt-2`,children:[(0,x.jsx)(`span`,{children:`Biomass Power Project`}),(0,x.jsxs)(`span`,{className:`text-[10.5px] font-bold text-amber-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5`,children:[`Explore `,(0,x.jsx)(m,{size:14})]})]})]})]})}):S===`solar-grid-conn`||S===`solar-grid-conn-summary`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(ge,{isEmbedded:!0,onNavigateTab:P,onReportDataChange:Ye})}):S===`solar-offgrid-sum`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(me,{isEmbedded:!0,onReportDataChange:Ze})}):S===`kusum-ac`||S===`pm-kusum`||S===`solar-kusum`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(fe,{})}):S===`solar-grid`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(le,{})}):S===`mskvy-2`||S===`mskvy`||S===`solar-mskvy-sum`?(0,x.jsx)(_e,{}):S===`solar-rooftop`||S===`rooftop`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(he,{isEmbedded:!0})}):S===`pm-kusum`?(0,x.jsxs)(`div`,{className:`category-view-container animate-fade-in space-y-6`,children:[(0,x.jsxs)(`div`,{className:`executive-hero-card`,children:[(0,x.jsx)(`div`,{className:`ehc-badge-pill`,children:`PM KUSUM COMPONENT-B`}),(0,x.jsx)(`div`,{className:`pink-card-val`,children:`265,083`}),(0,x.jsx)(`div`,{className:`pink-card-lbl`,children:`Total No. Of Solar Agriculture Pumps Installed`})]}),(0,x.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-5`,children:[(0,x.jsxs)(`div`,{className:`dashboard-data-card text-center`,children:[(0,x.jsx)(`div`,{className:`ddc-accent-bar bg-pink-500`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{className:`ddc-title`,children:`3 HP Pumps Installed`}),(0,x.jsx)(`div`,{className:`ddc-val`,children:`149,461`})]})]}),(0,x.jsxs)(`div`,{className:`dashboard-data-card text-center`,children:[(0,x.jsx)(`div`,{className:`ddc-accent-bar bg-blue-500`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{className:`ddc-title`,children:`5 HP Pumps Installed`}),(0,x.jsx)(`div`,{className:`ddc-val`,children:`88,989`})]})]}),(0,x.jsxs)(`div`,{className:`dashboard-data-card text-center`,children:[(0,x.jsx)(`div`,{className:`ddc-accent-bar bg-amber-500`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{className:`ddc-title`,children:`7.5 HP Pumps Installed`}),(0,x.jsx)(`div`,{className:`ddc-val`,children:`26,633`})]})]})]}),(0,x.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-3 gap-6`,children:[(0,x.jsxs)(`div`,{className:`lg:col-span-2 chart-box-card light-card p-5`,children:[(0,x.jsx)(`h3`,{className:`chart-box-title`,children:`DISTRICT WISE SOLAR PUMPS INSTALLED BY HP`}),(0,x.jsx)(`div`,{className:`space-y-2.5 mt-4 max-h-[300px] overflow-y-auto pr-2`,children:[{d:`Nashik`,p3:13.5,p5:8.9,p7:2.1},{d:`Ahilyanagar`,p3:11.2,p5:7.6,p7:1.8},{d:`Jalna`,p3:13.2,p5:4.1,p7:1.2},{d:`Beed`,p3:11.5,p5:3.8,p7:1.1},{d:`Ch. Sambhajinagar`,p3:9.2,p5:6,p7:1.2},{d:`Nandurbar`,p3:5.6,p5:6.4,p7:3.4},{d:`Jalgaon`,p3:7.6,p5:5.9,p7:1.5},{d:`Pune`,p3:7.8,p5:4.6,p7:1.1}].map((e,t)=>(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsxs)(`div`,{className:`flex justify-between items-center text-xs font-bold text-slate-700`,children:[(0,x.jsx)(`span`,{children:e.d}),(0,x.jsxs)(`span`,{className:`text-[10px] text-slate-500 font-semibold`,children:[e.p3+e.p5+e.p7,`k pumps`]})]}),(0,x.jsxs)(`div`,{className:`flex h-3.5 rounded-full overflow-hidden bg-slate-100 gap-0.5 shadow-inner`,children:[(0,x.jsx)(`div`,{className:`bg-pink-500 h-full rounded-l-full transition-all duration-500 hover:opacity-90 cursor-pointer`,style:{width:`${e.p3*4}%`},title:`3 HP: ${e.p3}k`}),(0,x.jsx)(`div`,{className:`bg-blue-500 h-full transition-all duration-500 hover:opacity-90 cursor-pointer`,style:{width:`${e.p5*4}%`},title:`5 HP: ${e.p5}k`}),(0,x.jsx)(`div`,{className:`bg-amber-500 h-full rounded-r-full transition-all duration-500 hover:opacity-90 cursor-pointer`,style:{width:`${e.p7*4}%`},title:`7.5 HP: ${e.p7}k`})]})]},t))}),(0,x.jsxs)(`div`,{className:`flex items-center gap-4 mt-4 pt-2 border-t border-slate-100 text-xs font-semibold`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,x.jsx)(`span`,{className:`w-3 h-3 rounded-sm bg-pink-500`}),` 3 HP`]}),(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,x.jsx)(`span`,{className:`w-3 h-3 rounded-sm bg-blue-500`}),` 5 HP`]}),(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,x.jsx)(`span`,{className:`w-3 h-3 rounded-sm bg-amber-500`}),` 7.5 HP`]})]})]}),(0,x.jsxs)(`div`,{className:`chart-box-card light-card p-5`,children:[(0,x.jsx)(`h3`,{className:`chart-box-title`,children:`DISTRICT HP CAPACITY % DISTRIBUTION`}),(0,x.jsx)(`div`,{className:`donut-center-wrap my-2 flex justify-center`,children:(0,x.jsxs)(`svg`,{viewBox:`0 0 160 160`,className:`w-[140px] h-[140px]`,children:[(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#2563eb`,strokeWidth:`22`,strokeDasharray:`31 339`,strokeDashoffset:`0`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#1e3a8a`,strokeWidth:`22`,strokeDasharray:`26 339`,strokeDashoffset:`-33`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#ea580c`,strokeWidth:`22`,strokeDasharray:`23 339`,strokeDashoffset:`-61`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#7c3aed`,strokeWidth:`22`,strokeDasharray:`21 339`,strokeDashoffset:`-86`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#db2777`,strokeWidth:`22`,strokeDasharray:`238 339`,strokeDashoffset:`-109`})]})}),(0,x.jsxs)(`div`,{className:`space-y-1 text-xs mt-1`,children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-blue-600`}),` Nashik`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`23.95K (9.0%)`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-blue-900`}),` Ahilyanagar`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`20.18K (7.6%)`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-orange-600`}),` Jalna`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`18.41K (6.9%)`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-purple-600`}),` Beed`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`16.65K (6.3%)`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-pink-600`}),` Ch. Sambhajinagar`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`16.35K (6.2%)`})]})]})]})]}),(0,x.jsxs)(`div`,{className:`trendline-card-compact light-card p-5 bg-white border border-slate-200 rounded-2xl shadow-sm`,children:[(0,x.jsx)(`h3`,{className:`chart-box-title font-extrabold text-slate-900`,children:`PM KUSUM ANNUAL PUMP INSTALLATIONS & TRAJECTORY (2020–2026)`}),(0,x.jsx)(`div`,{className:`svg-trendline-wrap-compact w-full h-[150px] mt-2`,children:(0,x.jsxs)(`svg`,{viewBox:`0 0 350 150`,className:`w-full h-full`,children:[(0,x.jsx)(`line`,{x1:`30`,y1:`20`,x2:`330`,y2:`20`,stroke:`#f1f5f9`}),(0,x.jsx)(`line`,{x1:`30`,y1:`68`,x2:`330`,y2:`68`,stroke:`#f1f5f9`}),(0,x.jsx)(`line`,{x1:`30`,y1:`120`,x2:`330`,y2:`120`,stroke:`#e2e8f0`}),(0,x.jsx)(`text`,{x:`22`,y:`24`,fontSize:`9`,fill:`#94a3b8`,textAnchor:`end`,children:`300K`}),(0,x.jsx)(`text`,{x:`22`,y:`124`,fontSize:`9`,fill:`#94a3b8`,textAnchor:`end`,children:`0K`}),(0,x.jsx)(`path`,{d:`M 43,115 L 103,100 L 163,75 L 223,50 L 283,24`,fill:`none`,stroke:`#be185d`,strokeWidth:`2.5`}),(0,x.jsx)(`circle`,{cx:`43`,cy:`115`,r:`3.5`,fill:`#be185d`}),(0,x.jsx)(`circle`,{cx:`103`,cy:`100`,r:`3.5`,fill:`#be185d`}),(0,x.jsx)(`circle`,{cx:`163`,cy:`75`,r:`3.5`,fill:`#be185d`}),(0,x.jsx)(`circle`,{cx:`223`,cy:`50`,r:`3.5`,fill:`#be185d`}),(0,x.jsx)(`circle`,{cx:`283`,cy:`24`,r:`5`,fill:`#ec4899`,stroke:`#ffffff`,strokeWidth:`2`}),(0,x.jsx)(`text`,{x:`43`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2020`}),(0,x.jsx)(`text`,{x:`103`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2022`}),(0,x.jsx)(`text`,{x:`163`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2024`}),(0,x.jsx)(`text`,{x:`223`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2025`}),(0,x.jsx)(`text`,{x:`283`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2026`})]})})]})]}):S===`govt-building-solar`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(oe,{})}):S===`wind`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(pe,{})}):S===`bagasse`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(se,{})}):S===`biomass`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(ce,{})}):S===`small-hydro`||S===`shp`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(de,{})}):S===`municipal-waste`||S===`msw`?(0,x.jsx)(`div`,{className:`category-view-container animate-fade-in`,children:(0,x.jsx)(ue,{})}):(0,x.jsxs)(`div`,{className:`category-view-container animate-fade-in space-y-6`,children:[(0,x.jsxs)(`div`,{className:`executive-hero-card`,children:[(0,x.jsx)(`div`,{className:`ehc-badge-pill`,children:H.label.toUpperCase()}),(0,x.jsx)(`div`,{className:`pink-card-val`,children:H.capacity}),(0,x.jsxs)(`div`,{className:`pink-card-lbl`,children:[`Total Commissioned Capacity for `,H.label]})]}),(0,x.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-5`,children:[(0,x.jsxs)(`div`,{className:`dashboard-data-card text-center`,children:[(0,x.jsx)(`div`,{className:`ddc-accent-bar bg-emerald-500`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{className:`ddc-title`,children:`Active Projects`}),(0,x.jsx)(`div`,{className:`ddc-val`,children:H.count})]})]}),(0,x.jsxs)(`div`,{className:`dashboard-data-card text-center`,children:[(0,x.jsx)(`div`,{className:`ddc-accent-bar bg-blue-500`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{className:`ddc-title`,children:`Grid Efficiency`}),(0,x.jsx)(`div`,{className:`ddc-val`,children:`96.4%`})]})]}),(0,x.jsxs)(`div`,{className:`dashboard-data-card text-center`,children:[(0,x.jsx)(`div`,{className:`ddc-accent-bar bg-teal-500`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{className:`ddc-title`,children:`PPA Agreement Capacity`}),(0,x.jsx)(`div`,{className:`ddc-val`,children:H.capacity})]})]})]}),(0,x.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-3 gap-6`,children:[(0,x.jsxs)(`div`,{className:`lg:col-span-2 chart-box-card light-card`,children:[(0,x.jsxs)(`h3`,{className:`chart-box-title`,children:[`DISTRICT WISE INSTALLED CAPACITY (`,H.label.toUpperCase(),`)`]}),(0,x.jsx)(`div`,{className:`h-[260px] flex items-end gap-2 pt-6 pb-2 px-2 overflow-x-auto`,children:[{d:`Kolhapur`,pct:100,val:`124 MW`},{d:`Sangli`,pct:82,val:`102 MW`},{d:`Satara`,pct:75,val:`93 MW`},{d:`Pune`,pct:60,val:`74 MW`},{d:`Ahilyanagar`,pct:54,val:`67 MW`},{d:`Solapur`,pct:45,val:`56 MW`},{d:`Nashik`,pct:38,val:`47 MW`},{d:`Nanded`,pct:30,val:`37 MW`},{d:`Latur`,pct:24,val:`30 MW`},{d:`Amravati`,pct:18,val:`22 MW`}].map((e,t)=>(0,x.jsxs)(`div`,{className:`flex-1 flex flex-col items-center justify-end min-w-[36px] h-full group`,children:[(0,x.jsx)(`span`,{className:`text-[9px] font-bold text-slate-600 mb-1 transition-all group-hover:scale-110 group-hover:text-teal-600`,children:e.val}),(0,x.jsx)(`div`,{className:`w-full h-[170px] flex items-end justify-center bg-slate-100/70 rounded-t-md p-[2px]`,children:(0,x.jsx)(`div`,{className:`w-full bg-gradient-to-t from-teal-600 to-emerald-400 rounded-t-sm group-hover:from-teal-500 group-hover:to-emerald-300 transition-all shadow-sm`,style:{height:`${Math.max(e.pct,8)}%`}})}),(0,x.jsx)(`div`,{className:`h-[45px] w-full flex items-start justify-center pt-2`,children:(0,x.jsx)(`span`,{className:`text-[9px] font-bold text-slate-600 truncate w-full text-center rotate-[-45deg] origin-top-left`,children:e.d})})]},t))})]}),(0,x.jsxs)(`div`,{className:`chart-box-card light-card`,children:[(0,x.jsx)(`h3`,{className:`chart-box-title`,children:`CAPACITY % DISTRIBUTION`}),(0,x.jsx)(`div`,{className:`donut-center-wrap my-2`,children:(0,x.jsxs)(`svg`,{viewBox:`0 0 160 160`,className:`donut-sources-svg`,children:[(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#0d9488`,strokeWidth:`22`,strokeDasharray:`85 339`,strokeDashoffset:`0`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#059669`,strokeWidth:`22`,strokeDasharray:`70 339`,strokeDashoffset:`-87`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#2563eb`,strokeWidth:`22`,strokeDasharray:`54 339`,strokeDashoffset:`-159`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#7c3aed`,strokeWidth:`22`,strokeDasharray:`42 339`,strokeDashoffset:`-215`}),(0,x.jsx)(`circle`,{cx:`80`,cy:`80`,r:`54`,fill:`none`,stroke:`#ea580c`,strokeWidth:`22`,strokeDasharray:`88 339`,strokeDashoffset:`-259`})]})}),(0,x.jsxs)(`div`,{className:`space-y-1 text-xs mt-1`,children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-teal-600`}),` Kolhapur`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`25.1%`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-emerald-600`}),` Sangli`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`20.6%`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-blue-600`}),` Satara`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`15.9%`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-purple-600`}),` Pune`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`12.4%`})]}),(0,x.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,x.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,x.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-orange-600`}),` Others`]}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:`26.0%`})]})]})]})]}),(0,x.jsxs)(`div`,{className:`trendline-card-compact light-card`,children:[(0,x.jsx)(`h3`,{className:`chart-box-title`,children:`CAPACITY INSTALLED (MW) OVER YEARS`}),(0,x.jsx)(`div`,{className:`svg-trendline-wrap-compact`,children:(0,x.jsxs)(`svg`,{viewBox:`0 0 350 150`,className:`trendline-svg-compact`,children:[(0,x.jsx)(`line`,{x1:`30`,y1:`20`,x2:`330`,y2:`20`,stroke:`#f1f5f9`}),(0,x.jsx)(`line`,{x1:`30`,y1:`68`,x2:`330`,y2:`68`,stroke:`#f1f5f9`}),(0,x.jsx)(`line`,{x1:`30`,y1:`120`,x2:`330`,y2:`120`,stroke:`#e2e8f0`}),(0,x.jsx)(`text`,{x:`22`,y:`24`,fontSize:`9`,fill:`#94a3b8`,textAnchor:`end`,children:`100%`}),(0,x.jsx)(`text`,{x:`22`,y:`124`,fontSize:`9`,fill:`#94a3b8`,textAnchor:`end`,children:`0%`}),(0,x.jsx)(`path`,{d:`M 44,118 L 114,100 L 184,76 L 254,48 L 324,22`,fill:`none`,stroke:`#0d9488`,strokeWidth:`2.5`}),(0,x.jsx)(`circle`,{cx:`44`,cy:`118`,r:`3.5`,fill:`#0d9488`}),(0,x.jsx)(`circle`,{cx:`114`,cy:`100`,r:`3.5`,fill:`#0d9488`}),(0,x.jsx)(`circle`,{cx:`184`,cy:`76`,r:`3.5`,fill:`#0d9488`}),(0,x.jsx)(`circle`,{cx:`254`,cy:`48`,r:`3.5`,fill:`#0d9488`}),(0,x.jsx)(`circle`,{cx:`324`,cy:`22`,r:`5`,fill:`#0d9488`,stroke:`#ffffff`,strokeWidth:`2`}),(0,x.jsx)(`text`,{x:`44`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2018`}),(0,x.jsx)(`text`,{x:`114`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2020`}),(0,x.jsx)(`text`,{x:`184`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2022`}),(0,x.jsx)(`text`,{x:`254`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2024`}),(0,x.jsx)(`text`,{x:`324`,y:`138`,fontSize:`9`,fill:`#64748b`,textAnchor:`middle`,children:`2026`})]})})]})]})}),(0,x.jsx)(`style`,{children:`
        /* Modern Large Summary Dashboard Grid with Grid Connected Pastel Palette */
        .summary-view-wrapper {
          display: flex;
          flex-direction: column;
        }

        .summary-full-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 16px;
          width: 100%;
        }

        @media (min-width: 768px) {
          .summary-full-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .summary-full-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .summary-card {
          border-radius: 18px;
          padding: 20px 22px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-width: 1px;
          border-style: solid;
          transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          box-sizing: border-box;
          user-select: none;
          min-height: 190px;
        }

        .summary-card.cursor-pointer:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 18px -3px rgba(15, 23, 42, 0.12) !important;
        }

        /* Backwards-compatibility for reference cards if reused */
        .navo-ref-card {
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          padding: 16px 20px;
          min-height: 104px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          box-sizing: border-box;
          user-select: none;
        }

        .navo-ref-card.cursor-pointer:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.14), 0 3px 8px rgba(0, 0, 0, 0.06);
        }

        .navo-ref-mw {
          font-size: 1.6rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.1;
          letter-spacing: -0.3px;
        }

        .navo-ref-unit {
          font-size: 1.15rem;
          font-weight: 900;
          color: #0f172a;
          margin-left: 5px;
        }

        .navo-ref-label {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0f172a;
          margin-top: 14px;
          letter-spacing: -0.1px;
        }

        .navo-ref-links {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 14px;
        }

        .navo-ref-link-text {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0f172a;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: color 0.15s ease, text-decoration 0.15s ease;
          text-align: left;
        }

        .navo-ref-link-text:hover {
          color: #0369a1;
          text-decoration: underline;
        }

        /* Light Pastel Cards */
        .navo-gradient-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          position: relative;
          min-height: 135px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .navo-gradient-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }

        .navo-subcard {
          background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
          border: 1px solid #fde68a;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .navo-subcard:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
        }

        .navo-card-inner {
          padding: 16px 20px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .card-pink-magenta {
          background: linear-gradient(135deg, #ffe4e6 0%, #fecdd3 50%, #fda4af 100%) !important;
          border: 1px solid #f43f5e !important;
          border-left: 5px solid #e11d48 !important;
        }

        .card-green {
          background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 50%, #86efac 100%) !important;
          border: 1px solid #4ade80 !important;
          border-left: 5px solid #16a34a !important;
        }

        .card-peach-orange {
          background: linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fdba74 100%) !important;
          border: 1px solid #fb923c !important;
          border-left: 5px solid #ea580c !important;
        }

        .card-cyan-blue {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%) !important;
          border: 1px solid #38bdf8 !important;
          border-left: 5px solid #0284c7 !important;
        }

        .card-lavender-purple {
          background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 50%, #d8b4fe 100%) !important;
          border: 1px solid #c084fc !important;
          border-left: 5px solid #9333ea !important;
        }

        .card-gold-yellow {
          background: linear-gradient(135deg, #fef9c3 0%, #fef08a 50%, #fde047 100%) !important;
          border: 1px solid #facc15 !important;
          border-left: 5px solid #ca8a04 !important;
        }

        .card-teal-ocean {
          background: linear-gradient(135deg, #ccfbf1 0%, #99f6e4 50%, #5eead4 100%) !important;
          border: 1px solid #2dd4bf !important;
          border-left: 5px solid #0d9488 !important;
        }

        .card-warm-gold {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fcd34d 100%) !important;
          border: 1px solid #fbbf24 !important;
          border-left: 5px solid #d97706 !important;
        }

        .navo-tag-link {
          font-size: 0.8rem;
          font-weight: 900;
          color: #0f172a;
          text-decoration: underline;
          cursor: pointer;
          letter-spacing: 0.3px;
          background: transparent;
          border: none;
          padding: 0;
          transition: color 0.2s ease;
        }

        .navo-tag-link:hover {
          color: #15803d;
        }

        .navo-card-mw {
          font-size: 1.85rem;
          font-weight: 900;
          color: #0f172a;
          letter-spacing: -0.4px;
          line-height: 1.1;
        }

        .navo-card-unit {
          font-size: 1.1rem;
          font-weight: 900;
          margin-left: 4px;
        }

        .navo-card-footer {
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navo-card-label {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0f172a;
        }

        .navo-link-btn {
          font-size: 0.78rem;
          font-weight: 900;
          color: #0f172a;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          padding: 4px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.95);
          cursor: pointer;
          transition: all 0.2s ease;
          user-select: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
        }

        .navo-link-btn:hover {
          background: #0f172a;
          color: #ffffff;
          border-color: #0f172a;
          transform: translateY(-1px);
        }

        .meda-dashboard-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
          min-height: 100%;
        }

        /* 1. Header Overview Bar */
        .dashboard-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0px 2px;
        }

        .dth-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.3px;
        }

        .dth-sub {
          font-size: 0.75rem;
          color: #64748b;
          margin-top: 1px;
        }

        .dth-right-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-export-outlined {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #334155;
          font-weight: 600;
          font-size: 0.75rem;
          padding: 6px 14px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-export-outlined:hover {
          background: #f8fafc;
          border-color: #10b981;
          color: #059669;
          transform: translateY(-1px);
        }

        .btn-refresh-filled {
          background: #059669;
          border: none;
          color: #ffffff;
          font-weight: 600;
          font-size: 0.75rem;
          padding: 6px 16px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(5, 150, 105, 0.25);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-refresh-filled:hover {
          background: #047857;
          transform: translateY(-1px);
          box-shadow: 0 5px 15px rgba(5, 150, 105, 0.35);
        }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        /* 2. Category Tabs Scroller Card */
        .category-scroller-card {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 16px;
          box-shadow: 0 4px 18px rgba(0,0,0,0.02);
          position: relative;
        }

        .tab-scroll-btn {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #475569;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .tab-scroll-btn:hover {
          background: #059669;
          border-color: #059669;
          color: #ffffff;
          box-shadow: 0 3px 10px rgba(5, 150, 105, 0.3);
          transform: scale(1.05);
        }

        .category-tabs-track {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding: 2px 0px;
          flex: 1;
          scrollbar-width: none;
        }

        .category-tabs-track::-webkit-scrollbar {
          display: none;
        }

        .cat-tab-pill {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 7px 14px;
          border-radius: 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-size: 0.8rem;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          user-select: none;
        }

        .cat-tab-pill:hover {
          background: #ffffff;
          border-color: #cbd5e1;
          color: #0f172a;
          transform: translateY(-1px);
        }

        .cat-tab-pill.active {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
          border-color: #047857;
          color: #ffffff;
          font-weight: 700;
          box-shadow: 0 4px 14px rgba(5, 150, 105, 0.28);
          transform: scale(1.02);
        }

        .cat-count-badge {
          font-size: 0.7rem;
          font-weight: 800;
          padding: 1px 7px;
          border-radius: 12px;
          background: #e2e8f0;
          color: #475569;
        }

        .cat-tab-pill.active .cat-count-badge {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        /* Category Active Notice Banner */
        .category-active-notice {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px;
          border-radius: 12px;
          border: 1.5px solid #a7f3d0;
          background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);
          margin-bottom: 0px;
        }

        .can-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .can-icon-box {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 8px rgba(0,0,0,0.06);
          flex-shrink: 0;
        }

        .can-title {
          font-size: 1rem;
          font-weight: 800;
          color: #0f172a;
        }

        .can-sub {
          font-size: 0.78rem;
          font-weight: 500;
          color: #475569;
        }

        .can-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .can-stat-pill {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .csp-lbl {
          font-size: 0.65rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.5px;
        }

        .csp-val {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0f172a;
        }

        .can-divider {
          width: 1px;
          height: 28px;
          background: #cbd5e1;
        }

        /* Executive Dark Glass Hero Card */
        .executive-hero-card {
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #064e3b 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          padding: 14px 24px;
          text-align: center;
          box-shadow: 0 8px 25px rgba(15, 23, 42, 0.18);
          position: relative;
          overflow: hidden;
        }

        .executive-hero-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #10b981, #6366f1, #06b6d4);
        }

        .ehc-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.65rem;
          font-weight: 800;
          color: #34d399;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.3);
          padding: 2px 10px;
          border-radius: 20px;
          letter-spacing: 0.8px;
          margin-bottom: 4px;
        }

        .ehc-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 8px #34d399;
        }

        .pink-card-val {
          font-size: 1.95rem;
          font-weight: 900;
          color: #ffffff;
          line-height: 1;
          letter-spacing: -0.5px;
        }

        .pink-card-unit {
          font-size: 1.05rem;
          font-weight: 800;
          margin-left: 4px;
          color: #34d399;
        }

        .pink-card-lbl {
          font-size: 0.78rem;
          font-weight: 600;
          color: #cbd5e1;
          margin-top: 4px;
        }

        .dashboard-data-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          padding: 14px 18px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.02);
          position: relative;
          overflow: hidden;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 125px;
          box-sizing: border-box;
        }

        .dashboard-data-card:hover {
          transform: translateY(-2px);
          border-color: #10b981;
          box-shadow: 0 6px 18px rgba(16, 185, 129, 0.1);
        }

        .ddc-accent-bar {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: 4px;
          border-radius: 4px 0 0 4px;
        }

        .ddc-title {
          font-size: 0.68rem;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          line-height: 1.2;
          margin-bottom: 6px;
        }

        .ddc-val {
          font-size: 1.3rem;
          font-weight: 900;
          color: #0f172a;
          line-height: 1;
          letter-spacing: -0.3px;
        }

        .ddc-unit {
          font-size: 0.78rem;
          font-weight: 800;
          margin-left: 3px;
          color: #059669;
        }

        /* Compact Card Bottom Action Footer */
        .card-bottom-action {
          margin-top: 6px;
          padding-top: 4px;
          border-top: 1px solid #f1f5f9;
          display: flex;
          justify-content: flex-end;
        }

        .card-redirect-btn {
          font-size: 0.62rem;
          font-weight: 800;
          color: #047857;
          background: #ecfdf5;
          padding: 2px 8px;
          border-radius: 12px;
          border: 1px solid #a7f3d0;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          user-select: none;
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .card-redirect-btn:hover {
          background: #059669;
          color: #ffffff;
          border-color: #059669;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(5, 150, 105, 0.2);
        }

        .pumps-group-card {
          padding: 20px;
          border-radius: 18px;
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          transition: all 0.3s ease;
        }

        .pumps-group-card:hover {
          border-color: #cbd5e1;
          box-shadow: 0 8px 24px rgba(0,0,0,0.05);
        }

        .filter-dropdown-select {
          position: relative;
        }

        .filter-dropdown-select select {
          appearance: none;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 6px 26px 6px 12px;
          font-size: 0.72rem;
          color: #475569;
          font-weight: 600;
          outline: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-dropdown-select select:hover {
          border-color: #10b981;
          background: #ffffff;
        }

        .dd-arrow {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .btn-apply-filter {
          background: #059669;
          color: #ffffff;
          border: none;
          border-radius: 16px;
          padding: 6px 14px;
          font-size: 0.72rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-apply-filter:hover {
          background: #047857;
          transform: translateY(-1px);
        }

        .btn-reset-link {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-size: 0.72rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-reset-link:hover { color: #0f172a; }

        /* 3. TOP 8 KPI CARDS GRID */
        .kpi-eight-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
        }

        .kpi-mini-card {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          min-height: 82px;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
        }

        .kpi-mini-card:hover {
          transform: translateY(-3px) scale(1.008);
          box-shadow: 0 8px 20px rgba(8, 45, 56, 0.06), 0 0 0 1px rgba(16, 185, 129, 0.25);
          border-color: #10b981;
        }

        .kmc-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 4px;
        }

        .kmc-title {
          font-size: 0.62rem;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: 0.3px;
          line-height: 1.2;
        }

        .kmc-icon-box {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .kmc-main { margin-top: 6px; }

        .kmc-val {
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: -0.3px;
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .kmc-sub {
          font-size: 0.62rem;
          font-weight: 600;
          margin-top: 1px;
        }

        /* 4. CHARTS THREE ROW GRID (UNIFORM EQUAL HEIGHT CARDS - ENLARGED) */
        .charts-three-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          align-items: stretch;
        }

        @media (max-width: 1024px) {
          .charts-three-row { grid-template-columns: 1fr; }
        }

        .chart-box-card {
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          min-height: 350px;
          height: 100%;
          box-sizing: border-box;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
        }

        .chart-box-card:hover {
          transform: translateY(-3px) scale(1.005);
          box-shadow: 0 12px 28px rgba(8, 45, 56, 0.08), 0 0 0 1px rgba(16, 185, 129, 0.25);
          border-color: #10b981;
        }

        .chart-box-title {
          font-size: 0.72rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.4px;
          text-transform: uppercase;
        }

        .donut-center-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 135px;
          margin: 4px 0;
        }

        .donut-sources-svg, .sunburst-svg {
          width: 130px;
          height: 130px;
          transition: transform 0.3s ease;
        }

        .donut-sources-svg:hover, .sunburst-svg:hover {
          transform: scale(1.06);
        }

        .energy-legend-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 12px;
          margin-top: 6px;
        }

        .es-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          color: #475569;
          font-weight: 600;
        }

        .es-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .svg-vbar-container {
          position: relative;
          width: 100%;
          height: 215px;
          flex: 1;
        }

        .vbar-svg, .trendline-svg, .stacked-svg {
          width: 100%;
          height: 100%;
        }

        .trendline-card-compact {
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          height: 245px;
          min-height: 245px;
          box-sizing: border-box;
          overflow: hidden;
          transition: all 0.25s ease;
        }

        .trendline-card-compact:hover {
          border-color: #10b981;
          box-shadow: 0 6px 20px rgba(0,0,0,0.05);
        }

        .svg-trendline-wrap-compact {
          width: 100%;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .trendline-svg-compact {
          width: 100%;
          height: 100%;
        }

        .screenshot-tooltip-box {
          position: absolute;
          top: 75px;
          left: 145px;
          background: #ffffff;
          border: 1px solid #10b981;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.15);
          border-radius: 6px;
          padding: 4px 9px;
          z-index: 10;
        }

        .stb-city { font-size: 0.72rem; font-weight: 700; color: #0f172a; }
        .stb-cap { font-size: 0.68rem; color: #059669; font-weight: 700; }

        .svg-trendline-wrap {
          width: 100%;
          height: 215px;
          flex: 1;
        }

        .line-legend-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          font-size: 0.72rem;
          color: #64748b;
          font-weight: 600;
          margin-top: 6px;
        }

        .lg-item { display: flex; align-items: center; gap: 5px; }
        .lg-dot { width: 7px; height: 7px; border-radius: 50%; }
        .lg-dot.green { background: #059669; }
        .lg-dot.blue { background: #2563eb; }
        .lg-dot.orange { background: #d97706; }
        .lg-dot.cyan { background: #06b6d4; }

        /* Horizontal Bars Vendor Card */
        .hbar-list-container {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-top: 6px;
          flex: 1;
          justify-content: center;
        }

        .hbar-item-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .hbr-name {
          font-size: 0.72rem;
          font-weight: 600;
          color: #475569;
        }

        .hbr-bar-track {
          height: 18px;
          background: #f1f5f9;
          border-radius: 4px;
          overflow: hidden;
        }

        .hbr-bar-fill {
          height: 100%;
          background: #2563eb;
          border-radius: 4px;
          transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Treemap Tiles Card */
        .treemap-grid-box {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          grid-template-rows: 100px 100px;
          gap: 4px;
          margin-top: 6px;
          border-radius: 8px;
          overflow: hidden;
          flex: 1;
        }

        .tm-tile {
          color: #ffffff;
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          font-size: 0.72rem;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .tm-tile:hover {
          opacity: 0.92;
          transform: scale(1.02);
        }

        .tile-pune { background: #059669; grid-row: 1 / 3; }
        .tile-solapur { background: #d97706; }
        .tile-aurangabad { background: #ea580c; }
        .tile-kolhapur { background: #0891b2; }
        .tile-satara { background: #65a30d; }

        .stacked-bar-wrap {
          width: 100%;
          height: 215px;
          flex: 1;
        }

        /* Project Master Table Card */
        .project-master-table-card {
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-master-table-card:hover {
          box-shadow: 0 8px 24px rgba(8, 45, 56, 0.05);
        }

        .pmt-header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pmt-title {
          font-size: 0.8rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.4px;
        }

        .pmt-controls-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pmt-search-box {
          position: relative;
          width: 170px;
        }

        .pmt-search-icon {
          position: absolute;
          left: 8px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .pmt-search-input {
          width: 100%;
          padding: 5px 10px 5px 28px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          font-size: 0.72rem;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .pmt-search-input:focus {
          border-color: #10b981;
          background: #ffffff;
        }

        .master-project-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .master-project-table th {
          padding: 9px 10px;
          font-size: 0.65rem;
          font-weight: 800;
          color: #94a3b8;
          border-bottom: 1px solid #e2e8f0;
          text-transform: uppercase;
        }

        .master-project-table td {
          padding: 10px 10px;
          font-size: 0.76rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .table-row-hover {
          transition: background 0.15s ease;
        }

        .table-row-hover:hover {
          background: #f8fafc;
        }

        .proj-name-bold { color: #0f172a; }
        .vendor-text { color: #475569; }

        .source-pill {
          padding: 2px 6px;
          border-radius: 10px;
          font-size: 0.65rem;
          font-weight: 700;
        }

        .source-pill.solar { background: #dcfce7; color: #15803d; }
        .source-pill.wind { background: #dbeafe; color: #1e40af; }
        .source-pill.hybrid { background: #cff4fc; color: #0e7490; }
        .source-pill.biogas { background: #f3e8ff; color: #6b21a8; }

        .cap-bold { color: #0f172a; }

        .agreement-blue-pill {
          background: #dbeafe;
          color: #2563eb;
          font-weight: 700;
          font-size: 0.65rem;
          padding: 1px 6px;
          border-radius: 4px;
        }

        .status-green-pill {
          background: #dcfce7;
          color: #16a34a;
          font-weight: 700;
          font-size: 0.65rem;
          padding: 1px 6px;
          border-radius: 10px;
        }

        .icon-act-btn:hover { color: #0f172a; }

        /* Slow spin animation for map compass */
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 12s linear infinite;
        }

        /* Mobile View Alignments & Responsive Controls */
        @media (max-width: 768px) {
          .dashboard-header-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .dh-actions {
            width: 100%;
            display: flex;
            justify-content: space-between;
            gap: 8px;
          }

          .filters-row {
            flex-wrap: wrap;
            gap: 8px;
          }

          .filter-dropdown-select {
            flex: 1 1 calc(50% - 6px);
            min-width: 130px;
          }

          .filter-dropdown-select select {
            width: 100%;
          }

          .btn-apply-filter, .btn-reset-link {
            flex: 1 1 auto;
            justify-content: center;
          }

          .kpi-eight-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
          }

          .charts-three-row {
            grid-template-columns: 1fr;
          }
        }

        /* Smooth Entrance Animation for Dashboard Pages */
        @keyframes dashboardPageFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: dashboardPageFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* 3D Gradient Cards Smooth Hover */
        .navo-gradient-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease !important;
        }

        .navo-gradient-card:hover {
          transform: translateY(-3px) scale(1.015) !important;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.22) !important;
        }

        /* Chart Cards Smooth Hover */
        .chart-box-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease !important;
        }

        .chart-box-card:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.07) !important;
        }

        /* Interactive Bar Chart Hover Effect with proper transform-box */
        svg rect {
          transform-box: fill-box;
          transform-origin: bottom;
          transition: opacity 0.2s ease, fill 0.2s ease, transform 0.2s ease !important;
        }

        svg rect:hover {
          opacity: 0.95;
          fill: #2563eb !important;
          transform: scaleY(1.04) !important;
          cursor: pointer;
        }

        /* Interactive Pie / Donut Slice Hover with proper transform-box */
        svg path {
          transform-box: fill-box;
          transform-origin: center;
          transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease !important;
        }

        svg path:hover {
          opacity: 0.92;
          transform: scale(1.03);
          filter: drop-shadow(0 4px 10px rgba(0,0,0,0.25));
          cursor: pointer;
        }

        /* Interactive Circle Data Points */
        svg circle {
          transform-box: fill-box;
          transform-origin: center;
          transition: transform 0.2s ease, fill 0.2s ease !important;
        }

        svg circle:hover {
          transform: scale(1.35);
          cursor: pointer;
        }
      `})]})};export{S as default};