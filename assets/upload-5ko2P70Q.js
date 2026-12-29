import{c,r as n,j as e,a2 as g,l as r,a3 as N,z as M}from"./index-DTxVbBvT.js";/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],C=c("download",w);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],_=c("file-spreadsheet",S);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],E=c("upload",D),q=".xlsx,.xls,.csv";function U({title:h,path:m,explain:x,template:y,templateName:u,onDone:k,onClose:d}){const[a,f]=n.useState(),[v,i]=n.useState(!1),[p,o]=n.useState(),b=()=>{const s=t=>/[",\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t,l=y.map(t=>t.map(s).join(",")).join(`\r
`);N(new Blob([l],{type:"text/csv"}),u)},j=async()=>{if(a){i(!0),o(void 0);try{k(await M.upload(m,a))}catch(s){o(s.message)}finally{i(!1)}}};return e.jsxs(g,{title:h,onClose:d,children:[e.jsx("p",{className:"text-sm text-slate-600",children:x}),e.jsx(r,{look:"quiet",icon:C,className:"mt-2 -ml-3",onClick:b,children:"Download an example file"}),e.jsxs("label",{className:"mt-3 flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-4 py-8 text-center text-sm hover:border-brand-500 hover:bg-brand-50",children:[e.jsx(_,{className:"size-7 text-brand-600","aria-hidden":!0}),e.jsx("span",{className:"font-medium break-all",children:a?a.name:"Choose an Excel or CSV file"}),e.jsx("input",{type:"file",accept:q,className:"sr-only",onChange:s=>{var l;f((l=s.target.files)==null?void 0:l[0]),o(void 0)}})]}),p&&e.jsx("p",{role:"alert",className:"mt-3 max-h-48 overflow-y-auto rounded-lg bg-red-50 px-3 py-2.5 text-sm whitespace-pre-line text-red-700",children:p.replace(/\. (?=Row )/g,`
`)}),e.jsxs("div",{className:"mt-5 flex justify-end gap-2",children:[e.jsx(r,{look:"secondary",onClick:d,children:"Cancel"}),e.jsx(r,{onClick:j,busy:v,disabled:!a,children:"Upload"})]})]})}export{C as D,E as U,U as a};
