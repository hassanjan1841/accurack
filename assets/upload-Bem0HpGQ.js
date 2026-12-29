import{c as r,r as l,j as e,G as N,m as g,_ as M,F as w,ac as S,ah as _}from"./index-fhGeDzC-.js";/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],F=r("download",D);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],C=r("file-spreadsheet",q);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],z=r("upload",E),U=".xlsx,.xls,.csv";function B({title:i,path:p,explain:h,template:m,templateName:x,said:u,onDone:y,onClose:b}){const[s,v]=l.useState(),[f,c]=l.useState(!1),[d,n]=l.useState(),k=()=>{const a=t=>/[",\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t,o=m.map(t=>t.map(a).join(",")).join(`\r
`);_(new Blob([o],{type:"text/csv"}),x)},j=async()=>{if(s){c(!0),n(void 0);try{const a=await w.upload(p,s);S.success(u(a)),y()}catch(a){n(a.message)}finally{c(!1)}}};return e.jsxs(N,{title:i,submit:"Upload",busy:f,disabled:!s,onClose:b,onSubmit:j,children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-slate-600",children:h}),e.jsx(g,{look:"quiet",icon:F,className:"mt-2 -ml-4",onClick:k,children:"Download an example file"})]}),e.jsxs("label",{className:"flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-4 py-8 text-center text-sm hover:border-brand-500 hover:bg-brand-50",children:[e.jsx(C,{className:"size-7 text-brand-600","aria-hidden":!0}),e.jsx("span",{className:"font-medium break-all",children:s?s.name:"Choose an Excel or CSV file"}),e.jsx("input",{type:"file",accept:U,className:"sr-only",onChange:a=>{var o;v((o=a.target.files)==null?void 0:o[0]),n(void 0)}})]}),d&&e.jsx(M,{tone:"red",role:"alert",className:"max-h-48 overflow-y-auto whitespace-pre-line",children:d.replace(/\. (?=Row )/g,`
`)})]})}export{F as D,z as U,B as a};
