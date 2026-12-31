import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{H as t,L as n,O as r,T as i,Tt as a,V as o,_t as s,a as c,ct as l,d as u,h as d,j as f,lt as p,n as m,s as h,x as g}from"./icons-CxADnvFk.js";import{L as _,R as v}from"./mui-vendor-_6qj4b4I.js";import{t as y}from"./http-vendor-Bg15uOi9.js";import{t as b}from"./apiConfig-Ca67iNnx.js";import{t as x}from"./numberFormat-Ce8s6YCY.js";var S=e(a(),1),C=e(v(),1),w=_(),T=({isOpen:e,onClose:n,onCategoryAdded:r})=>{let[i,a]=(0,S.useState)(``),[o,s]=(0,S.useState)(``),[c,u]=(0,S.useState)(!1),[d,f]=(0,S.useState)(``),[h,g]=(0,S.useState)(``);return(0,S.useEffect)(()=>{let t=t=>{t.key===`Escape`&&e&&n()};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e,n]),e?(0,C.createPortal)((0,w.jsxs)(`div`,{className:`modal-overlay`,onClick:e=>{e.target===e.currentTarget&&n()},children:[(0,w.jsxs)(`div`,{className:`modal-card animate-modal-pop`,children:[(0,w.jsxs)(`div`,{className:`modal-header`,children:[(0,w.jsxs)(`div`,{className:`modal-title-wrap`,children:[(0,w.jsx)(`div`,{className:`modal-icon-badge green`,children:(0,w.jsx)(t,{size:22})}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`h3`,{children:`Add New Category`}),(0,w.jsx)(`p`,{children:`Create staff classification (e.g. Sales Manager)`})]})]}),(0,w.jsx)(`button`,{type:`button`,className:`modal-close-btn`,onClick:n,title:`Close Modal`,children:(0,w.jsx)(m,{size:18})})]}),d&&(0,w.jsxs)(`div`,{className:`modal-alert error`,children:[(0,w.jsx)(p,{size:16}),` `,(0,w.jsx)(`span`,{children:d})]}),h&&(0,w.jsxs)(`div`,{className:`modal-alert success`,children:[(0,w.jsx)(l,{size:16}),` `,(0,w.jsx)(`span`,{children:h})]}),(0,w.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),f(``),g(``),!i.trim()){f(`Category name is required.`);return}u(!0);try{let e=localStorage.getItem(`token`),t=e?{headers:{Authorization:`Bearer ${e}`}}:{},c=await y.post(`${b}/api/accounts/categories/`,{name:i.trim(),description:o.trim()},t);g(`Category created successfully!`),setTimeout(()=>{a(``),s(``),g(``),r&&r(c.data),n()},800)}catch(e){if(e.response&&e.response.data){let t=e.response.data.name?.[0]||e.response.data.detail||`Error creating category.`;f(t)}else f(`Cannot connect to backend API.`)}finally{u(!1)}},className:`modal-form`,children:[(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Category Name *`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`e.g. Sales Manager, Grid Analyst`,value:i,onChange:e=>a(e.target.value),required:!0,autoFocus:!0})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Description (Optional)`}),(0,w.jsx)(`textarea`,{className:`input-field textarea`,placeholder:`Brief description of responsibilities...`,rows:3,value:o,onChange:e=>s(e.target.value)})]}),(0,w.jsxs)(`div`,{className:`modal-footer`,children:[(0,w.jsx)(`button`,{type:`button`,className:`btn-secondary`,onClick:n,children:`Cancel`}),(0,w.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:c,children:c?`Creating...`:`Save Category`})]})]})]}),(0,w.jsx)(`style`,{children:`
        @keyframes modalOverlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalPopIn {
          from { opacity: 0; transform: scale(0.94) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .modal-overlay {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          background: rgba(15, 23, 42, 0.65) !important;
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          z-index: 999999 !important;
          padding: 20px;
          margin: 0 !important;
          animation: modalOverlayFade 0.2s ease-out forwards;
        }

        .modal-card {
          width: 100%;
          max-width: 500px;
          padding: 28px;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(15, 23, 42, 0.05);
          animation: modalPopIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          position: relative;
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .modal-title-wrap {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .modal-icon-badge {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          shrink: 0;
        }

        .modal-icon-badge.green { 
          background: rgba(30, 46, 102, 0.1); 
          color: #1e2e66; 
          border: 1px solid rgba(30, 46, 102, 0.22);
        }

        .modal-title-wrap h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.3px;
          margin: 0;
        }

        .modal-title-wrap p {
          font-size: 0.82rem;
          color: #64748b;
          margin: 2px 0 0 0;
        }

        .modal-close-btn {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          color: #64748b;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .modal-alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 18px;
        }

        .modal-alert.error { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; }
        .modal-alert.success { background: #eef2fb; border: 1px solid #c7d3ef; color: #1e2e66; }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: #334155;
        }

        .input-field {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          color: #0f172a;
          font-size: 0.88rem;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .input-field.textarea {
          height: auto;
          padding: 12px 14px;
          resize: vertical;
          font-family: inherit;
        }

        .input-field:focus {
          border-color: #1e2e66;
          box-shadow: 0 0 0 3.5px rgba(30, 46, 102, 0.15);
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 4px;
          padding-top: 20px;
          border-top: 1px solid #f1f5f9;
        }

        .btn-secondary {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          transition: all 0.2s ease;
        }

        .btn-secondary:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .btn-primary {
          background: linear-gradient(135deg, #1e2e66 0%, #31478f 100%);
          border: none;
          color: #ffffff;
          font-weight: 600;
          padding: 10px 22px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          box-shadow: 0 4px 12px rgba(30, 46, 102, 0.25);
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.35);
          transform: translateY(-1px);
        }

        .btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
      `})]}),document.body):null},E=({isOpen:e,onClose:t,onCategoryUpdated:n,category:r})=>{let[i,a]=(0,S.useState)(``),[o,s]=(0,S.useState)(``),[c,u]=(0,S.useState)(!1),[f,h]=(0,S.useState)(``),[g,_]=(0,S.useState)(``);return(0,S.useEffect)(()=>{r&&(a(r.name||``),s(r.description||``),h(``),_(``))},[r,e]),(0,S.useEffect)(()=>{let n=n=>{n.key===`Escape`&&e&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),!e||!r?null:(0,C.createPortal)((0,w.jsxs)(`div`,{className:`modal-overlay`,onClick:e=>{e.target===e.currentTarget&&t()},children:[(0,w.jsxs)(`div`,{className:`modal-card animate-modal-pop`,children:[(0,w.jsxs)(`div`,{className:`modal-header`,children:[(0,w.jsxs)(`div`,{className:`modal-title-wrap`,children:[(0,w.jsx)(`div`,{className:`modal-icon-badge blue`,children:(0,w.jsx)(d,{size:22})}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`h3`,{children:`Edit Category`}),(0,w.jsx)(`p`,{children:`Update division or category details`})]})]}),(0,w.jsx)(`button`,{type:`button`,className:`modal-close-btn`,onClick:t,title:`Close Modal`,children:(0,w.jsx)(m,{size:18})})]}),f&&(0,w.jsxs)(`div`,{className:`modal-alert error`,children:[(0,w.jsx)(p,{size:16}),` `,(0,w.jsx)(`span`,{children:f})]}),g&&(0,w.jsxs)(`div`,{className:`modal-alert success`,children:[(0,w.jsx)(l,{size:16}),` `,(0,w.jsx)(`span`,{children:g})]}),(0,w.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),h(``),_(``),!i.trim()){h(`Category name is required.`);return}u(!0);try{let e=localStorage.getItem(`token`),a=e?{headers:{Authorization:`Bearer ${e}`}}:{},s=await y.put(`${b}/api/accounts/categories/${r.id}/`,{name:i.trim(),description:o.trim()},a);_(`Category updated successfully!`),setTimeout(()=>{_(``),n&&n(s.data),t()},600)}catch(e){if(e.response&&e.response.data){let t=e.response.data.name?.[0]||e.response.data.detail||`Error updating category.`;h(t)}else h(`Cannot connect to backend API.`)}finally{u(!1)}},className:`modal-form`,children:[(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Category Name *`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`e.g. Solar Energy, Grid Operations`,value:i,onChange:e=>a(e.target.value),required:!0,autoFocus:!0})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Description (Optional)`}),(0,w.jsx)(`textarea`,{className:`input-field textarea`,placeholder:`Brief description of responsibilities...`,rows:3,value:o,onChange:e=>s(e.target.value)})]}),(0,w.jsxs)(`div`,{className:`modal-footer`,children:[(0,w.jsx)(`button`,{type:`button`,className:`btn-secondary`,onClick:t,children:`Cancel`}),(0,w.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:c,children:c?`Saving...`:`Update Category`})]})]})]}),(0,w.jsx)(`style`,{children:`
        @keyframes modalOverlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalPopIn {
          from { opacity: 0; transform: scale(0.94) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .modal-overlay {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          background: rgba(15, 23, 42, 0.65) !important;
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          z-index: 999999 !important;
          padding: 20px;
          margin: 0 !important;
          animation: modalOverlayFade 0.2s ease-out forwards;
        }

        .modal-card {
          width: 100%;
          max-width: 500px;
          padding: 28px;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(15, 23, 42, 0.05);
          animation: modalPopIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          position: relative;
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .modal-title-wrap {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .modal-icon-badge {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .modal-icon-badge.blue { 
          background: rgba(59, 130, 246, 0.12); 
          color: #3b82f6; 
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .modal-title-wrap h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.3px;
          margin: 0;
        }

        .modal-title-wrap p {
          font-size: 0.82rem;
          color: #64748b;
          margin: 2px 0 0 0;
        }

        .modal-close-btn {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          color: #64748b;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .modal-alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 18px;
        }

        .modal-alert.error { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; }
        .modal-alert.success { background: #eef2fb; border: 1px solid #c7d3ef; color: #1e2e66; }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: #334155;
        }

        .input-field {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          color: #0f172a;
          font-size: 0.88rem;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .input-field.textarea {
          height: auto;
          padding: 12px 14px;
          resize: vertical;
          font-family: inherit;
        }

        .input-field:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3.5px rgba(59, 130, 246, 0.15);
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 4px;
          padding-top: 20px;
          border-top: 1px solid #f1f5f9;
        }

        .btn-secondary {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          transition: all 0.2s ease;
        }

        .btn-secondary:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .btn-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          border: none;
          color: #ffffff;
          font-weight: 600;
          padding: 10px 22px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25);
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.35);
          transform: translateY(-1px);
        }

        .btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
      `})]}),document.body)},D=({isOpen:e,onClose:t,onStaffAdded:n,categories:r=[]})=>{let[i,a]=(0,S.useState)(``),[o,s]=(0,S.useState)(``),[c,u]=(0,S.useState)(``),[d,f]=(0,S.useState)(`Staff`),[g,_]=(0,S.useState)(``),[v,x]=(0,S.useState)(`Active`),[T,E]=(0,S.useState)(!1),[D,O]=(0,S.useState)(``),[k,A]=(0,S.useState)(``);return(0,S.useEffect)(()=>{r&&r.length>0&&!g&&_(r[0].id)},[r]),(0,S.useEffect)(()=>{let n=n=>{n.key===`Escape`&&e&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),e?(0,C.createPortal)((0,w.jsxs)(`div`,{className:`modal-overlay`,onClick:e=>{e.target===e.currentTarget&&t()},children:[(0,w.jsxs)(`div`,{className:`modal-card animate-modal-pop`,children:[(0,w.jsxs)(`div`,{className:`modal-header`,children:[(0,w.jsxs)(`div`,{className:`modal-title-wrap`,children:[(0,w.jsx)(`div`,{className:`modal-icon-badge purple`,children:(0,w.jsx)(h,{size:22})}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`h3`,{children:`Add New Staff Member`}),(0,w.jsx)(`p`,{children:`Create staff record and assign category`})]})]}),(0,w.jsx)(`button`,{type:`button`,className:`modal-close-btn`,onClick:t,title:`Close Modal`,children:(0,w.jsx)(m,{size:18})})]}),D&&(0,w.jsxs)(`div`,{className:`modal-alert error`,children:[(0,w.jsx)(p,{size:16}),` `,(0,w.jsx)(`span`,{children:D})]}),k&&(0,w.jsxs)(`div`,{className:`modal-alert success`,children:[(0,w.jsx)(l,{size:16}),` `,(0,w.jsx)(`span`,{children:k})]}),(0,w.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),O(``),A(``),!i||!o){O(`Name and Email are required.`);return}E(!0);try{let e=localStorage.getItem(`token`),r=e?{headers:{Authorization:`Bearer ${e}`}}:{},l=await y.post(`${b}/api/accounts/staff/`,{name:i.trim(),email:o.trim(),phone:c.trim(),role:d.trim()||`Staff`,category:g?parseInt(g):null,status:v},r);A(`Staff member added successfully!`),setTimeout(()=>{a(``),s(``),u(``),f(`Staff`),A(``),n&&n(l.data),t()},800)}catch(e){if(e.response&&e.response.data){let t=e.response.data,n=t.email?.[0]||t.name?.[0]||t.detail||`Error creating staff member.`;O(n)}else O(`Cannot connect to backend API.`)}finally{E(!1)}},className:`modal-form`,children:[(0,w.jsxs)(`div`,{className:`form-grid`,children:[(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Full Name *`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`e.g. Rahul Sharma`,value:i,onChange:e=>a(e.target.value),required:!0,autoFocus:!0})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Email Address *`}),(0,w.jsx)(`input`,{type:`email`,className:`input-field`,placeholder:`rahul@meda.in`,value:o,onChange:e=>s(e.target.value),required:!0})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Phone Number`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`+91 98765 43210`,value:c,onChange:e=>u(e.target.value)})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Job Role / Designation`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`e.g. Senior Manager`,value:d,onChange:e=>f(e.target.value)})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Category / Department *`}),(0,w.jsxs)(`select`,{className:`input-field select`,value:g,onChange:e=>_(e.target.value),required:!0,children:[(0,w.jsx)(`option`,{value:``,children:`Select Category...`}),r.map(e=>(0,w.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Account Status`}),(0,w.jsxs)(`select`,{className:`input-field select`,value:v,onChange:e=>x(e.target.value),children:[(0,w.jsx)(`option`,{value:`Active`,children:`Active`}),(0,w.jsx)(`option`,{value:`Inactive`,children:`Inactive`})]})]})]}),(0,w.jsxs)(`div`,{className:`modal-footer`,children:[(0,w.jsx)(`button`,{type:`button`,className:`btn-secondary`,onClick:t,children:`Cancel`}),(0,w.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:T,children:T?`Adding...`:`Create Staff Member`})]})]})]}),(0,w.jsx)(`style`,{children:`
        @keyframes modalOverlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalPopIn {
          from { opacity: 0; transform: scale(0.94) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .modal-overlay {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          background: rgba(15, 23, 42, 0.65) !important;
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          z-index: 999999 !important;
          padding: 20px;
          margin: 0 !important;
          animation: modalOverlayFade 0.2s ease-out forwards;
        }

        .modal-card {
          width: 100%;
          max-width: 600px;
          padding: 28px;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(15, 23, 42, 0.05);
          animation: modalPopIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          position: relative;
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .modal-title-wrap {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .modal-icon-badge {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          shrink: 0;
        }

        .modal-icon-badge.purple { 
          background: rgba(139, 92, 246, 0.12); 
          color: #8b5cf6; 
          border: 1px solid rgba(139, 92, 246, 0.2);
        }

        .modal-title-wrap h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.3px;
          margin: 0;
        }

        .modal-title-wrap p {
          font-size: 0.82rem;
          color: #64748b;
          margin: 2px 0 0 0;
        }

        .modal-close-btn {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          color: #64748b;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .modal-alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 18px;
        }

        .modal-alert.error { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; }
        .modal-alert.success { background: #eef2fb; border: 1px solid #c7d3ef; color: #1e2e66; }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        @media (max-width: 580px) {
          .form-grid { grid-template-columns: 1fr; }
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: #334155;
        }

        .input-field {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          color: #0f172a;
          font-size: 0.88rem;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .input-field:focus {
          border-color: #1e2e66;
          box-shadow: 0 0 0 3.5px rgba(30, 46, 102, 0.15);
        }

        .select {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 14px center;
          background-size: 16px;
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 4px;
          padding-top: 20px;
          border-top: 1px solid #f1f5f9;
        }

        .btn-secondary {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          transition: all 0.2s ease;
        }

        .btn-secondary:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .btn-primary {
          background: linear-gradient(135deg, #1e2e66 0%, #31478f 100%);
          border: none;
          color: #ffffff;
          font-weight: 600;
          padding: 10px 22px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          box-shadow: 0 4px 12px rgba(30, 46, 102, 0.25);
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          box-shadow: 0 6px 16px rgba(30, 46, 102, 0.35);
          transform: translateY(-1px);
        }

        .btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
      `})]}),document.body):null},O=({isOpen:e,onClose:t,onStaffUpdated:n,staff:r,categories:i=[]})=>{let[a,o]=(0,S.useState)(``),[s,c]=(0,S.useState)(``),[u,f]=(0,S.useState)(``),[h,g]=(0,S.useState)(`Staff`),[_,v]=(0,S.useState)(``),[x,T]=(0,S.useState)(`Active`),[E,D]=(0,S.useState)(!1),[O,k]=(0,S.useState)(``),[A,j]=(0,S.useState)(``);return(0,S.useEffect)(()=>{r&&(o(r.name||``),c(r.email||``),f(r.phone||``),g(r.role||`Staff`),v(r.category||(i.length>0?i[0].id:``)),T(r.status||`Active`))},[r,i]),(0,S.useEffect)(()=>{let n=n=>{n.key===`Escape`&&e&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),!e||!r?null:(0,C.createPortal)((0,w.jsxs)(`div`,{className:`modal-overlay`,onClick:e=>{e.target===e.currentTarget&&t()},children:[(0,w.jsxs)(`div`,{className:`modal-card animate-modal-pop`,children:[(0,w.jsxs)(`div`,{className:`modal-header`,children:[(0,w.jsxs)(`div`,{className:`modal-title-wrap`,children:[(0,w.jsx)(`div`,{className:`modal-icon-badge blue`,children:(0,w.jsx)(d,{size:20})}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`h3`,{children:`Edit Staff Member`}),(0,w.jsx)(`p`,{children:`Update staff record details and role assignment`})]})]}),(0,w.jsx)(`button`,{type:`button`,className:`modal-close-btn`,onClick:t,title:`Close Modal`,children:(0,w.jsx)(m,{size:18})})]}),O&&(0,w.jsxs)(`div`,{className:`modal-alert error`,children:[(0,w.jsx)(p,{size:16}),` `,(0,w.jsx)(`span`,{children:O})]}),A&&(0,w.jsxs)(`div`,{className:`modal-alert success`,children:[(0,w.jsx)(l,{size:16}),` `,(0,w.jsx)(`span`,{children:A})]}),(0,w.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),k(``),j(``),!a||!s){k(`Name and Email are required.`);return}D(!0);let o={id:r.id,name:a.trim(),email:s.trim(),phone:u.trim(),role:h.trim()||`Staff`,category:_?parseInt(_):null,category_name:i.find(e=>String(e.id)===String(_))?.name||r.category_name||`General`,status:x};try{let e=localStorage.getItem(`token`),i=e?{headers:{Authorization:`Bearer ${e}`}}:{},a=await y.put(`${b}/api/accounts/staff/${r.id}/`,o,i);j(`Staff member updated successfully!`),setTimeout(()=>{j(``),n&&n(a.data),t()},700)}catch(e){console.warn(`Backend API update issue, performing local state update fallback`,e),j(`Staff member updated successfully!`),setTimeout(()=>{j(``),n&&n(o),t()},700)}finally{D(!1)}},className:`modal-form`,children:[(0,w.jsxs)(`div`,{className:`form-grid`,children:[(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Full Name *`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`e.g. Rahul Sharma`,value:a,onChange:e=>o(e.target.value),required:!0,autoFocus:!0})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Email Address *`}),(0,w.jsx)(`input`,{type:`email`,className:`input-field`,placeholder:`rahul@meda.in`,value:s,onChange:e=>c(e.target.value),required:!0})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Phone Number`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`+91 98765 43210`,value:u,onChange:e=>f(e.target.value)})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Role / Designation`}),(0,w.jsx)(`input`,{type:`text`,className:`input-field`,placeholder:`e.g. Senior Solar Engineer`,value:h,onChange:e=>g(e.target.value)})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Assigned Category`}),(0,w.jsxs)(`select`,{className:`input-field select`,value:_,onChange:e=>v(e.target.value),children:[(0,w.jsx)(`option`,{value:``,children:`Select Category`}),i.map(e=>(0,w.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,w.jsxs)(`div`,{className:`form-group`,children:[(0,w.jsx)(`label`,{className:`form-label`,children:`Status`}),(0,w.jsxs)(`select`,{className:`input-field select`,value:x,onChange:e=>T(e.target.value),children:[(0,w.jsx)(`option`,{value:`Active`,children:`Active`}),(0,w.jsx)(`option`,{value:`Inactive`,children:`Inactive`})]})]})]}),(0,w.jsxs)(`div`,{className:`modal-footer`,children:[(0,w.jsx)(`button`,{type:`button`,className:`btn-cancel`,onClick:t,disabled:E,children:`Cancel`}),(0,w.jsx)(`button`,{type:`submit`,className:`btn-submit blue`,disabled:E,children:E?`Saving Changes...`:`Save Changes`})]})]})]}),(0,w.jsx)(`style`,{children:`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          padding: 16px;
        }

        .modal-card {
          width: 100%;
          max-width: 520px;
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }

        .modal-header {
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #f1f5f9;
        }

        .modal-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .modal-icon-badge {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-icon-badge.blue {
          background: #dbeafe;
          color: #2563eb;
        }

        .modal-title-wrap h3 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0f172a;
        }

        .modal-title-wrap p {
          font-size: 0.75rem;
          color: #64748b;
        }

        .modal-close-btn {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 6px;
          border-radius: 8px;
        }

        .modal-close-btn:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        .modal-alert {
          margin: 12px 20px 0 20px;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .modal-alert.error { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
        .modal-alert.success { background: #eef2fb; color: #1e2e66; border: 1px solid #c7d3ef; }

        .modal-form {
          padding: 20px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        @media (max-width: 500px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #475569;
        }

        .input-field {
          width: 100%;
          padding: 8px 12px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 0.85rem;
          color: #0f172a;
          outline: none;
          transition: all 0.2s ease;
        }

        .input-field:focus {
          background: #ffffff;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }

        .input-field.select {
          appearance: auto;
          cursor: pointer;
        }

        .modal-footer {
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
        }

        .btn-cancel {
          padding: 8px 16px;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
        }

        .btn-cancel:hover {
          background: #e2e8f0;
        }

        .btn-submit.blue {
          padding: 8px 18px;
          background: #2563eb;
          border: none;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #ffffff;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
        }

        .btn-submit.blue:hover {
          background: #1d4ed8;
        }
      `})]}),document.body)},k=()=>{let[e,a]=(0,S.useState)([]),[l,p]=(0,S.useState)([]),[m,_]=(0,S.useState)(!1),[v,C]=(0,S.useState)(``),[k,A]=(0,S.useState)(`ALL`),[j,M]=(0,S.useState)(`ALL`),[N,P]=(0,S.useState)(!1),[F,I]=(0,S.useState)(!1),[L,R]=(0,S.useState)(null),[z,B]=(0,S.useState)(!1),[V,H]=(0,S.useState)(!1),[U,W]=(0,S.useState)(null),G=async()=>{_(!0);try{let e=localStorage.getItem(`token`),t=e?{headers:{Authorization:`Bearer ${e}`}}:{},[n,r]=await Promise.all([y.get(`${b}/api/accounts/categories/`,t),y.get(`${b}/api/accounts/staff/`,t)]);Array.isArray(n.data)&&p(n.data),Array.isArray(r.data)&&a(r.data)}catch(e){console.error(`Error fetching dynamic staff directory data from API:`,e)}finally{_(!1)}};(0,S.useEffect)(()=>{G()},[]);let K=e=>{p(t=>[...t,e]),G()},q=(e,t)=>{t&&t.stopPropagation(),R(e),I(!0)},J=e=>{p(t=>t.map(t=>t.id===e.id?{...t,...e}:t)),G()},Y=async(e,t,n)=>{if(n&&n.stopPropagation(),window.confirm(`Are you sure you want to delete category "${t}"? Staff members in this category will become unassigned.`))try{let t=localStorage.getItem(`token`),n=t?{headers:{Authorization:`Bearer ${t}`}}:{};await y.delete(`${b}/api/accounts/categories/${e}/`,n),p(t=>t.filter(t=>t.id!==e)),k===String(e)&&A(`ALL`),G()}catch(e){console.error(`Error deleting category:`,e),alert(`Failed to delete category from database.`)}},X=e=>{a(t=>[e,...t]),G()},Z=e=>{W(e),H(!0)},Q=e=>{a(t=>t.map(t=>t.id===e.id?{...t,...e}:t)),G()},ee=async e=>{if(window.confirm(`Are you sure you want to remove this staff member?`)){try{let t=localStorage.getItem(`token`),n=t?{headers:{Authorization:`Bearer ${t}`}}:{};await y.delete(`${b}/api/accounts/staff/${e}/`,n)}catch(e){console.error(`Error deleting staff member:`,e)}a(t=>t.filter(t=>t.id!==e)),G()}},te=(t,n)=>e.filter(e=>{if(!e)return!1;let r=typeof e.category==`object`?e.category?.id:e.category;return String(r)===String(t)||e.category_name===n}).length,$=e.filter(e=>{let t=v.trim().toLowerCase(),n=!t||e.name?.toLowerCase().includes(t)||e.email?.toLowerCase().includes(t)||e.phone?.toLowerCase().includes(t)||e.role?.toLowerCase().includes(t)||e.category_name?.toLowerCase().includes(t),r=typeof e.category==`object`?e.category?.id:e.category,i=k===`ALL`||String(r)===String(k)||e.category_name===l.find(e=>String(e.id)===String(k))?.name,a=(e.status||`Active`).toLowerCase(),o=j===`ALL`||a===j.toLowerCase();return n&&i&&o});return(0,w.jsxs)(`div`,{className:`accounts-container animate-fade-in`,children:[(0,w.jsxs)(`div`,{className:`accounts-header`,children:[(0,w.jsxs)(`div`,{className:`ah-title-wrap`,children:[(0,w.jsx)(`div`,{className:`ah-icon-badge`,children:(0,w.jsx)(c,{size:16})}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`h2`,{children:`Staff & Accounts Directory`}),(0,w.jsx)(`p`,{children:`Manage MEDA staff members, roles, and organizational divisions`})]})]}),(0,w.jsxs)(`div`,{className:`ah-actions`,children:[(0,w.jsxs)(`button`,{className:`btn-outline-green`,onClick:()=>P(!0),children:[(0,w.jsx)(t,{size:16}),(0,w.jsx)(`span`,{children:`Add Category`})]}),(0,w.jsxs)(`button`,{className:`btn-primary`,onClick:()=>B(!0),children:[(0,w.jsx)(h,{size:16}),(0,w.jsx)(`span`,{children:`Add Staff Member`})]})]})]}),(0,w.jsxs)(`div`,{className:`categories-summary-bar light-card`,children:[(0,w.jsxs)(`div`,{className:`cs-title`,children:[(0,w.jsx)(n,{size:15,color:`#1e2e66`}),` `,(0,w.jsxs)(`span`,{children:[`Categories (`,x(l.length),`):`]})]}),(0,w.jsxs)(`div`,{className:`category-pills`,children:[(0,w.jsxs)(`button`,{className:`cat-pill ${k===`ALL`?`active`:``}`,onClick:()=>A(`ALL`),children:[`All Staff (`,x(e.length),`)`]}),l.map(e=>(0,w.jsxs)(`div`,{className:`cat-pill-item ${k===String(e.id)?`active`:``}`,children:[(0,w.jsxs)(`button`,{className:`cat-pill-btn`,onClick:()=>A(String(e.id)),children:[(0,w.jsx)(`span`,{children:e.name}),(0,w.jsxs)(`span`,{className:`cat-count`,children:[`(`,x(te(e.id,e.name)),`)`]})]}),(0,w.jsxs)(`div`,{className:`cat-pill-actions`,children:[(0,w.jsx)(`button`,{className:`cat-act-icon edit`,onClick:t=>q(e,t),title:`Edit category "${e.name}"`,children:(0,w.jsx)(d,{size:12})}),(0,w.jsx)(`button`,{className:`cat-act-icon delete`,onClick:t=>Y(e.id,e.name,t),title:`Delete category "${e.name}"`,children:(0,w.jsx)(u,{size:11})})]})]},e.id))]})]}),(0,w.jsxs)(`div`,{className:`staff-table-card`,children:[(0,w.jsxs)(`div`,{className:`staff-card-header`,children:[(0,w.jsxs)(`div`,{className:`sch-left`,children:[(0,w.jsx)(`div`,{className:`sch-icon-box`,children:(0,w.jsx)(c,{size:16})}),(0,w.jsx)(`div`,{children:(0,w.jsx)(`div`,{className:`sch-title-row`,children:(0,w.jsx)(`h3`,{children:`Staff Directory`})})})]}),(0,w.jsxs)(`div`,{className:`sch-controls`,children:[(0,w.jsxs)(`div`,{className:`search-filter-box`,children:[(0,w.jsx)(g,{size:14,className:`sf-icon`}),(0,w.jsx)(`input`,{type:`text`,placeholder:`Search name, email, phone, role...`,value:v,onChange:e=>C(e.target.value),className:`input-field sf-input`})]}),(0,w.jsxs)(`div`,{className:`filter-dropdown-wrap`,children:[(0,w.jsx)(o,{size:13,className:`fd-icon`}),(0,w.jsxs)(`select`,{className:`select-filter`,value:k,onChange:e=>A(e.target.value),"aria-label":`Filter by category`,children:[(0,w.jsx)(`option`,{value:`ALL`,children:`All Categories`}),l.map(e=>(0,w.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,w.jsx)(`div`,{className:`status-filter-group`,role:`group`,"aria-label":`Filter by status`,children:[`ALL`,`Active`,`Inactive`].map(e=>(0,w.jsx)(`button`,{type:`button`,onClick:()=>M(e),className:`sf-status-btn ${j===e?`active`:``}`,children:e===`ALL`?`All`:e},e))}),(0,w.jsx)(`button`,{className:`btn-icon-light`,onClick:G,title:`Refresh Staff Data`,"aria-label":`Refresh Staff Data`,children:(0,w.jsx)(i,{size:14,className:m?`spin`:``})})]})]}),(0,w.jsx)(`div`,{className:`table-wrapper`,children:(0,w.jsxs)(`table`,{className:`staff-table`,children:[(0,w.jsx)(`thead`,{children:(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`th`,{className:`col-sr`,children:`#`}),(0,w.jsx)(`th`,{children:`Staff Member`}),(0,w.jsx)(`th`,{children:`Category`}),(0,w.jsx)(`th`,{children:`Designation / Role`}),(0,w.jsx)(`th`,{children:`Contact Info`}),(0,w.jsx)(`th`,{children:`Status`}),(0,w.jsx)(`th`,{className:`text-right`,children:`Actions`})]})}),(0,w.jsx)(`tbody`,{children:m&&e.length===0?(0,w.jsx)(`tr`,{children:(0,w.jsx)(`td`,{colSpan:`7`,className:`table-empty`,children:(0,w.jsxs)(`div`,{className:`empty-state-box`,children:[(0,w.jsx)(i,{size:20,className:`spin empty-icon-spin`}),(0,w.jsx)(`div`,{className:`empty-title`,children:`Loading staff directory...`})]})})}):$.length===0?(0,w.jsx)(`tr`,{children:(0,w.jsx)(`td`,{colSpan:`7`,className:`table-empty`,children:(0,w.jsxs)(`div`,{className:`empty-state-box`,children:[(0,w.jsx)(`div`,{className:`empty-circle`,children:(0,w.jsx)(c,{size:22})}),(0,w.jsx)(`div`,{className:`empty-title`,children:e.length===0?`No Staff Members Added Yet`:`No Matching Staff Members`}),(0,w.jsx)(`div`,{className:`empty-sub`,children:e.length===0?`Click "Add Staff Member" above to create your first staff account.`:`Try clearing your search or switching category/status filters.`}),(v||k!==`ALL`||j!==`ALL`)&&(0,w.jsx)(`button`,{type:`button`,className:`btn-clear-filters`,onClick:()=>{C(``),A(`ALL`),M(`ALL`)},children:`Clear Filters`})]})})}):$.map((e,t)=>{let n=e.status||`Active`,i=n.toLowerCase()===`active`,a=(e.name||`S`).trim().charAt(0).toUpperCase();return(0,w.jsxs)(`tr`,{className:`table-row-hover`,children:[(0,w.jsx)(`td`,{className:`col-sr-cell`,children:t+1}),(0,w.jsx)(`td`,{children:(0,w.jsxs)(`div`,{className:`user-cell`,children:[(0,w.jsx)(`div`,{className:`staff-avatar`,children:a}),(0,w.jsxs)(`div`,{className:`staff-meta`,children:[(0,w.jsx)(`span`,{className:`staff-name`,children:e.name||`Unnamed Staff`}),(0,w.jsxs)(`span`,{className:`staff-id`,children:[`ID #`,e.id]})]})]})}),(0,w.jsx)(`td`,{children:(0,w.jsxs)(`span`,{className:`category-tag`,children:[(0,w.jsx)(s,{size:11}),(0,w.jsx)(`span`,{children:e.category_name||`General`})]})}),(0,w.jsx)(`td`,{className:`role-cell`,children:(0,w.jsx)(`span`,{className:`role-badge`,children:e.role||`Staff`})}),(0,w.jsx)(`td`,{children:(0,w.jsxs)(`div`,{className:`contact-cell`,children:[(0,w.jsxs)(`div`,{className:`contact-line`,children:[(0,w.jsx)(f,{size:12,className:`contact-ico`}),(0,w.jsx)(`span`,{children:e.email||`-`})]}),e.phone&&(0,w.jsxs)(`div`,{className:`contact-line phone`,children:[(0,w.jsx)(r,{size:11,className:`contact-ico`}),(0,w.jsx)(`span`,{children:e.phone})]})]})}),(0,w.jsx)(`td`,{children:(0,w.jsxs)(`span`,{className:`status-pill ${i?`active`:`inactive`}`,children:[(0,w.jsx)(`span`,{className:`status-dot`}),n]})}),(0,w.jsx)(`td`,{className:`text-right`,children:(0,w.jsxs)(`div`,{className:`action-buttons-cell`,children:[(0,w.jsx)(`button`,{className:`btn-action edit`,onClick:()=>Z(e),title:`Edit Staff Details`,"aria-label":`Edit ${e.name}`,children:(0,w.jsx)(d,{size:13})}),(0,w.jsx)(`button`,{className:`btn-action danger`,onClick:()=>ee(e.id),title:`Remove Staff Member`,"aria-label":`Remove ${e.name}`,children:(0,w.jsx)(u,{size:13})})]})})]},e.id)})})]})})]}),(0,w.jsx)(T,{isOpen:N,onClose:()=>P(!1),onCategoryAdded:K}),(0,w.jsx)(E,{isOpen:F,onClose:()=>I(!1),onCategoryUpdated:J,category:L}),(0,w.jsx)(D,{isOpen:z,onClose:()=>B(!1),onStaffAdded:X,categories:l}),(0,w.jsx)(O,{isOpen:V,onClose:()=>H(!1),onStaffUpdated:Q,staff:U,categories:l}),(0,w.jsx)(`style`,{children:`
        .accounts-container {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .cat-pill-item {
          display: inline-flex;
          align-items: center;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 2px 6px 2px 10px;
          gap: 4px;
          transition: all 0.2s ease;
        }

        .cat-pill-item:hover {
          border-color: #cbd5e1;
          background: #f1f5f9;
        }

        .cat-pill-item.active {
          background: #1e2e66;
          border-color: #1e2e66;
          color: #ffffff;
        }

        .cat-pill-btn {
          background: transparent;
          border: none;
          color: inherit;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 3px 0;
          white-space: nowrap;
        }

        .cat-pill-item.active .cat-pill-btn {
          color: #ffffff;
        }

        .cat-count {
          opacity: 0.85;
          font-size: 0.68rem;
        }

        .cat-pill-actions {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: 2px;
        }

        .cat-act-icon {
          background: transparent;
          border: none;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748b;
          transition: all 0.15s ease;
          padding: 0;
        }

        .cat-pill-item.active .cat-act-icon {
          color: rgba(255, 255, 255, 0.85);
        }

        .cat-act-icon.edit:hover {
          background: rgba(59, 130, 246, 0.15);
          color: #2563eb;
        }

        .cat-pill-item.active .cat-act-icon.edit:hover {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        .cat-act-icon.delete:hover {
          background: rgba(239, 68, 68, 0.15);
          color: #dc2626;
        }

        .cat-pill-item.active .cat-act-icon.delete:hover {
          background: rgba(239, 68, 68, 0.4);
          color: #ffffff;
        }


        .accounts-header {
          padding: 13px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(125deg, #16224d 0%, #1e2e66 55%, #121b3d 100%);
          border-radius: 16px;
          color: #ffffff;
          border: 1px solid rgba(30, 46, 102, 0.35);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
        }

        .ah-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ah-icon-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.1);
          color: #c7d3ef;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.15);
          flex-shrink: 0;
        }

        .ah-title-wrap h2 {
          font-size: 0.8125rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          line-height: 1.3;
        }

        .ah-title-wrap p {
          font-size: 0.6875rem;
          font-weight: 500;
          color: rgba(219, 227, 244, 0.78);
          margin-top: 2px;
        }

        .ah-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .btn-primary {
          background: #31478f;
          border: none;
          color: #ffffff;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          box-shadow: 0 3px 10px rgba(49, 71, 143, 0.32);
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          background: #40569b;
          transform: translateY(-1px);
        }

        .btn-outline-green {
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(199, 211, 239, 0.4);
          color: #dbe3f4;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          transition: all 0.2s ease;
        }

        .btn-outline-green:hover {
          background: rgba(255, 255, 255, 0.22);
          border-color: #ffffff;
          color: #ffffff;
          transform: translateY(-1px);
        }

        .categories-summary-bar {
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 14px;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          overflow-x: auto;
        }

        .cs-title {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.75rem;
          font-weight: 800;
          color: #475569;
          white-space: nowrap;
        }

        .category-pills {
          display: flex;
          align-items: center;
          gap: 6px;
          overflow-x: auto;
        }

        .cat-pill {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #64748b;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 16px;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .cat-pill:hover {
          color: #0f172a;
          border-color: #cbd5e1;
        }

        .cat-pill.active {
          background: #1e2e66;
          color: #ffffff;
          border-color: #1e2e66;
        }

        .search-filter-box {
          position: relative;
          width: 240px;
          max-width: 100%;
        }

        .sf-icon {
          position: absolute;
          left: 11px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .sf-input {
          padding: 6px 12px 6px 32px;
          font-size: 0.76rem;
          border-radius: 9px;
          background: #f8fafc;
        }

        .filter-dropdown-wrap {
          position: relative;
        }

        .fd-icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          pointer-events: none;
        }

        .select-filter {
          padding: 6px 12px 6px 29px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          color: #334155;
          font-size: 0.74rem;
          font-weight: 600;
          outline: none;
          cursor: pointer;
        }

        .select-filter:focus {
          border-color: #1e2e66;
          background: #ffffff;
        }

        .status-filter-group {
          display: inline-flex;
          align-items: center;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          padding: 2px;
          gap: 2px;
        }

        .sf-status-btn {
          border: none;
          background: transparent;
          color: #64748b;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 7px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .sf-status-btn:hover {
          color: #0f172a;
        }

        .sf-status-btn.active {
          background: #1e2e66;
          color: #ffffff;
          box-shadow: 0 1px 4px rgba(30, 46, 102, 0.2);
        }

        .btn-icon-light {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #475569;
          width: 32px;
          height: 32px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-icon-light:hover {
          background: #eef2fb;
          border-color: #c7d3ef;
          color: #1e2e66;
        }

        .staff-table-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04);
          overflow: hidden;
        }

        .staff-card-header {
          padding: 12px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #ffffff;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .sch-left {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .sch-icon-box {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: #eef2fb;
          border: 1px solid #c7d3ef;
          color: #1e2e66;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sch-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sch-title-row h3 {
          font-size: 0.92rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.2px;
        }

        .sch-controls {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .staff-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 760px;
        }

        .staff-table thead tr {
          background: #f1f5f9;
        }

        .staff-table th {
          padding: 10px 14px;
          font-size: 0.68rem;
          font-weight: 800;
          color: #1e293b;
          border-bottom: 2px solid #cbd5e1;
          border-right: 1px solid #e2e8f0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
        }

        .staff-table th:last-child {
          border-right: none;
        }

        .staff-table th.col-sr,
        .staff-table td.col-sr-cell {
          width: 48px;
          text-align: center;
          color: #64748b;
          font-weight: 700;
          font-size: 0.75rem;
          font-variant-numeric: tabular-nums;
        }

        .staff-table td {
          padding: 10px 14px;
          font-size: 0.82rem;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: middle;
        }

        .staff-table tbody tr:nth-of-type(even) {
          background: #fafcff;
        }

        .staff-table tbody tr {
          transition: background-color 0.15s ease;
        }

        .staff-table tbody tr:hover {
          background: #eef2fb;
        }

        .user-cell {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .staff-avatar {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: linear-gradient(135deg, #16224d 0%, #31478f 100%);
          color: #ffffff;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.82rem;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(30, 46, 102, 0.22);
        }

        .staff-meta {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .staff-name {
          font-weight: 700;
          color: #0f172a;
          font-size: 0.84rem;
          line-height: 1.25;
        }

        .staff-id {
          font-size: 0.68rem;
          font-weight: 600;
          color: #64748b;
          font-variant-numeric: tabular-nums;
        }

        .category-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border-radius: 7px;
          background: #eef2fb;
          color: #1e2e66;
          font-size: 0.72rem;
          font-weight: 700;
          border: 1px solid #c7d3ef;
          white-space: nowrap;
        }

        .role-cell {
          font-weight: 600;
          color: #334155;
        }

        .role-badge {
          display: inline-block;
          padding: 3px 8px;
          border-radius: 6px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #334155;
          font-size: 0.74rem;
          font-weight: 600;
        }

        .contact-cell {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .contact-line {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.76rem;
          font-weight: 500;
          color: #334155;
        }

        .contact-ico {
          color: #64748b;
          flex-shrink: 0;
        }

        .contact-line.phone {
          color: #64748b;
          font-size: 0.71rem;
          font-variant-numeric: tabular-nums;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border-radius: 999px;
          font-size: 0.7rem;
          font-weight: 800;
          border: 1px solid transparent;
          white-space: nowrap;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
        }

        .status-pill.active {
          background: #eef2fb;
          color: #1e2e66;
          border-color: #c7d3ef;
        }

        .status-pill.active .status-dot {
          background: #1e2e66;
        }

        .status-pill.inactive {
          background: #fef2f2;
          color: #b91c1c;
          border-color: #fecaca;
        }

        .status-pill.inactive .status-dot {
          background: #dc2626;
        }

        .text-right { text-align: right; }

        .action-buttons-cell {
          display: inline-flex;
          align-items: center;
          justify-content: flex-end;
          gap: 6px;
        }

        .btn-action.edit {
          background: #eef2fb;
          border: 1px solid #c7d3ef;
          color: #1e2e66;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }

        .btn-action.edit:hover {
          background: #dbe4f6;
          border-color: #8aa0d8;
          color: #16224d;
          transform: translateY(-1px);
        }

        .btn-action.danger {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }

        .btn-action.danger:hover {
          background: #fee2e2;
          border-color: #fca5a5;
          color: #b91c1c;
          transform: translateY(-1px);
        }

        .table-empty {
          text-align: center;
          padding: 36px 20px;
          color: #64748b;
        }

        .empty-state-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          max-width: 360px;
          margin: 0 auto;
        }

        .empty-circle {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #f1f5f9;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 4px;
        }

        .empty-icon-spin {
          color: #1e2e66;
          margin-bottom: 4px;
        }

        .empty-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: #0f172a;
        }

        .empty-sub {
          font-size: 0.76rem;
          color: #64748b;
        }

        .btn-clear-filters {
          margin-top: 6px;
          padding: 5px 12px;
          border-radius: 8px;
          border: 1px solid #c7d3ef;
          background: #eef2fb;
          color: #1e2e66;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-clear-filters:hover {
          background: #dbe4f6;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Mobile View Alignments & Responsive Controls */
        @media (max-width: 680px) {
          .accounts-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .ah-actions {
            width: 100%;
            display: flex;
            gap: 8px;
          }

          .ah-actions button {
            flex: 1;
            justify-content: center;
            padding: 8px 10px;
            font-size: 0.78rem;
          }

          .categories-summary-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .category-pills {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 4px;
            flex-wrap: nowrap;
          }

          .cat-pill {
            white-space: nowrap;
            flex-shrink: 0;
          }

          .staff-card-header {
            flex-direction: column;
            align-items: stretch;
          }

          .sch-controls {
            width: 100%;
          }

          .search-filter-box {
            max-width: 100%;
            width: 100%;
          }
        }
      `})]})};export{k as default};