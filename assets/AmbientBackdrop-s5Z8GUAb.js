import{a as c,j as i,M as g}from"./shaders-CxetpUrS.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))o(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function s(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(t){if(t.ep)return;t.ep=!0;const a=s(t);fetch(t.href,a)}})();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),x=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,s,o)=>o?o.toUpperCase():s.toLowerCase()),h=r=>{const e=x(r);return e.charAt(0).toUpperCase()+e.slice(1)},f=(...r)=>r.filter((e,s,o)=>!!e&&e.trim()!==""&&o.indexOf(e)===s).join(" ").trim(),b=r=>{for(const e in r)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=c.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:t="",children:a,iconNode:n,...u},l)=>c.createElement("svg",{ref:l,...v,width:e,height:e,stroke:r,strokeWidth:o?Number(s)*24/Number(e):s,className:f("lucide",t),...!a&&!b(u)&&{"aria-hidden":"true"},...u},[...n.map(([p,m])=>c.createElement(p,m)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=(r,e)=>{const s=c.forwardRef(({className:o,...t},a)=>c.createElement(w,{ref:a,iconNode:e,className:f(`lucide-${y(h(r))}`,`lucide-${r}`,o),...t}));return s.displayName=h(r),s};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],_=d("camera",k);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],E=d("check",C);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],$=d("external-link",M);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],q=d("message-circle",L);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],R=d("rotate-ccw",N);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],O=d("sparkles",A);function P(){const[r,e]=c.useState(!1),[s,o]=c.useState(!1),[t,a]=c.useState(!1);return c.useEffect(()=>{e(!0);const n=window.matchMedia("(prefers-reduced-motion: reduce)");a(n.matches);const u=l=>a(l.matches);n.addEventListener("change",u);try{const l=document.createElement("canvas"),p=l.getContext("webgl2")||l.getContext("webgl")||l.getContext("experimental-webgl");o(!!p)}catch{o(!1)}return()=>n.removeEventListener("change",u)},[]),i.jsxs("div",{className:"pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none","aria-hidden":"true",children:[i.jsx("div",{className:"absolute inset-0",style:{background:"radial-gradient(95% 75% at 12% 8%, #281466 0%, #140e3c 44%, #0b1642 78%, #090822 100%)"}}),r&&s&&i.jsx("div",{className:"absolute inset-0 opacity-60",children:i.jsx(g,{style:{width:"100%",height:"100%"},colors:["#0d0826","#2a136b","#12296e","#4c1d95","#1d4ed8"],distortion:.75,swirl:.28,speed:t?0:.16,maxPixelCount:921600})}),i.jsx("div",{className:"absolute -top-36 -left-24 h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]",style:{background:"radial-gradient(circle, #9333ea 0%, rgba(147,51,234,0) 72%)"}}),i.jsx("div",{className:"absolute top-[28%] -right-32 h-[580px] w-[580px] rounded-full opacity-30 blur-[140px]",style:{background:"radial-gradient(circle, #2563eb 0%, rgba(37,99,235,0) 70%)"}}),i.jsx("div",{className:"absolute bottom-[-120px] left-[28%] h-[460px] w-[560px] rounded-full opacity-25 blur-[140px]",style:{background:"radial-gradient(circle, #38bdf8 0%, rgba(56,189,248,0) 72%)"}}),i.jsx("div",{className:"absolute inset-0",style:{background:"radial-gradient(125% 110% at 50% 35%, rgba(11, 7, 32, 0.08) 0%, rgba(9, 6, 28, 0.56) 100%)"}})]})}export{P as A,E as C,$ as E,q as M,R,O as S,_ as a,d as c};
