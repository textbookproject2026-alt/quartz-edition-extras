import { createRequire } from 'module';

createRequire(import.meta.url);

// node_modules/preact/dist/preact.mjs
var n;
var l;
var u;
var v = [];
function _(l2, u2, t2) {
  var i2, o2, r2, e2 = {};
  for (r2 in u2) "key" == r2 ? i2 = u2[r2] : "ref" == r2 ? o2 = u2[r2] : e2[r2] = u2[r2];
  if (arguments.length > 2 && (e2.children = arguments.length > 3 ? n.call(arguments, 2) : t2), "function" == typeof l2 && null != l2.defaultProps) for (r2 in l2.defaultProps) void 0 === e2[r2] && (e2[r2] = l2.defaultProps[r2]);
  return m(l2, e2, i2, o2, null);
}
function m(n2, t2, i2, o2, r2) {
  var e2 = { type: n2, props: t2, key: i2, ref: o2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == r2 ? ++u : r2, __i: -1, __u: 0 };
  return null != l.vnode && l.vnode(e2), e2;
}
n = v.slice, l = { __e: function(n2, l2, u2, t2) {
  for (var i2, o2, r2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((o2 = i2.constructor) && null != o2.getDerivedStateFromError && (i2.setState(o2.getDerivedStateFromError(n2)), r2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), r2 = i2.__d), r2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, u = 0, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout;

// src/components/scripts/controls.inline.ts
var controls_inline_default = 'var un=/^\\s{0,3}(```|~~~)/,mo=/^\\s{0,3}(#{1,6}\\s|>|[-*+]\\s|\\d+[.)]\\s|\\||<|!\\[|\\$\\$|---|\\*\\*\\*|___|\\[\\^[^\\]]+\\]:)/,Se=t=>{let e=t.split(`\n`),n=[],o=0;if(e[0]?.trim()==="---"){let i=e.findIndex((c,l)=>l>0&&(c.trim()==="---"||c.trim()==="..."));i>0&&(o=i+1)}let r=0;for(;o<e.length;){let i=e[o];if(!i.trim()){o++;continue}let c=un.exec(i);if(c||i.trim()==="$$"){let u=c?c[1]:"$$",p=o+1;for(;p<e.length&&!e[p].trim().startsWith(u);)p++;o=p+1;continue}let l=o;for(;l<e.length&&e[l].trim()&&!un.test(e[l]);)l++;let a=e.slice(o,l).join(`\n`),d=!mo.test(i);n.push({start:o,text:a,ordinal:d?++r:0}),o=l}return n},go=t=>pn(t.replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm," ").replace(/!\\[\\[[^\\]]*\\]\\]/g," ").replace(/!\\[[^\\]]*\\]\\([^)]*\\)/g," ").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop().replace(/#/g," ")).replace(/\\[\\^[^\\]]*\\]/g," ").replace(/\\[([^\\]]*)\\]\\([^)]*\\)/g,"$1").replace(/<[^>]+>/g," ")),pn=t=>t.toLowerCase().match(/[\\p{L}\\p{N}]+/gu)??[],ho=(t,e)=>{if(!t.length||!e.length)return 0;let n=new Map;for(let r of t)n.set(r,(n.get(r)??0)+1);let o=0;for(let r of e){let i=n.get(r)??0;i>0&&(o++,n.set(r,i-1))}return o/Math.max(t.length,e.length)};var bn=(t,e,n)=>{let o=pn(e);if(!o.length)return null;let r=null,i=0,c=1/0;for(let l of Se(t)){let a=ho(go(l.text),o);if(a<.75)continue;let d=l.ordinal?Math.abs(l.ordinal-n):1e6;(a>i+.02||Math.abs(a-i)<=.02&&d<c)&&(r=l,i=Math.max(a,i),c=d)}return r};var Yt=(t,e)=>{let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n++;let o=t.length,r=e.length;for(;o>n&&r>n&&t[o-1]===e[r-1];)o--,r--;let i=t.slice(0,n).map(u=>({t:"=",v:u})),c=t.slice(o).map(u=>({t:"=",v:u})),l=t.slice(n,o),a=e.slice(n,r),d;if((l.length+1)*(a.length+1)>4e5)d=[...l.map(u=>({t:"-",v:u})),...a.map(u=>({t:"+",v:u}))];else{let u=a.length+1,p=new Uint32Array((l.length+1)*u);for(let x=l.length-1;x>=0;x--)for(let m=a.length-1;m>=0;m--)p[x*u+m]=l[x]===a[m]?p[(x+1)*u+m+1]+1:Math.max(p[(x+1)*u+m],p[x*u+m+1]);d=[];let b=0,h=0;for(;b<l.length&&h<a.length;)l[b]===a[h]?(d.push({t:"=",v:l[b]}),b++,h++):p[(b+1)*u+h]>=p[b*u+h+1]?d.push({t:"-",v:l[b++]}):d.push({t:"+",v:a[h++]});for(;b<l.length;)d.push({t:"-",v:l[b++]});for(;h<a.length;)d.push({t:"+",v:a[h++]})}return[...i,...d,...c]},ie=t=>t.split(/(\\s+)/).filter(e=>e!==""),mn=(t,e)=>{let n=[];for(let o of Yt(t.split(`\n`),e.split(`\n`))){let r=n[n.length-1];o.v.trim()&&(o.t==="="?r&&"same"in r?r.same.push(o.v):n.push({same:[o.v]}):r&&"ops"in r?r.ops.push(o):n.push({ops:[o]}))}return n.some(o=>"ops"in o)?n:[]},gn=t=>`${t} unchanged paragraph${t===1?"":"s"}`;var fo=(t,e)=>{let n=t.split(/\\s+/).filter(Boolean),o=new Set(e.split(/\\s+/).filter(Boolean));return n.length||o.size?n.filter(r=>o.has(r)).length/Math.max(n.length,o.size):1},Ae=(t,e)=>{let n=[],o=0;for(let r=0;r<t.length;r++)for(let i=o;i<e.length;i++)if(fo(t[r],e[i])>=.5){n.push([r,i]),o=i+1;break}return n},hn=t=>{let e=[];for(let n=0;n<t.length;){let o=[],r=[];for(;t[n]?.t==="=";)n++;for(;t[n]?.t==="-";)o.push(t[n++].v);for(;t[n]?.t==="+";)r.push(t[n++].v);let i=o.map(l=>({t:"-",words:[{v:l,changed:!0}]})),c=r.map(l=>({t:"+",words:[{v:l,changed:!0}]}));for(let[l,a]of Ae(o,r)){let d=Yt(ie(o[l]),ie(r[a]));i[l].words=d.filter(u=>u.t!=="+").map(u=>({v:u.v,changed:u.t==="-"})),c[a].words=d.filter(u=>u.t!=="-").map(u=>({v:u.v,changed:u.t==="+"}))}for(let l of[...i,...c])l.words=l.words.reduce((a,d)=>{let u=a[a.length-1];return u&&u.changed===d.changed?u.v+=d.v:a.push({...d}),a},[]);e.push(...i,...c)}return e};var le="Saving\\u2026 this can take up to a minute.",He={pollMs:3e3,waitMs:18e4,runningMs:35e3},yo=Math.random().toString(36).slice(2)+Date.now().toString(36);async function wo(t,e){let n=new TextEncoder().encode(`${yo}\n${t}\n${e}`),o=new Uint8Array(await crypto.subtle.digest("SHA-256",n));return Array.from(o.slice(0,16),r=>r.toString(16).padStart(2,"0")).join("")}var xo=t=>new Promise(e=>setTimeout(e,t));async function ce(t,e,{signal:n,onWait:o}={}){let r=await wo(t,e),i=new URL(t);i.searchParams.set("write_key",r);let c=(b={},h)=>{let x=new URL(i);for(let[m,E]of Object.entries(b))x.searchParams.set(m,E);return fetch(x,{method:"POST",headers:{"Content-Type":"application/json"},body:e,signal:h})},l=null,a="network";try{l=await c({},n)}catch{n?.aborted&&(a="timeout")}if(l&&l.status<500&&l.status!==202)return l;if(o?.(),l&&l.status>=500&&(a=String(l.status)),!l||l.status>=500){let b=await c({fallback:a}).catch(()=>null);if(!b)throw new Error("network");if(b.status!==202)return b}let d=new URL("write-status",i);d.searchParams.set("write_key",r);let u=Date.now(),p=!1;for(;Date.now()-u<He.waitMs;){await xo(He.pollMs);let b=await fetch(d).catch(()=>null);if(!b)continue;if(b.status!==202)return b;(await b.json().catch(()=>null))?.state==="running"&&!p&&Date.now()-u>He.runningMs&&(p=!0,await c({fallback:"timeout"}).catch(()=>null))}return new Response(JSON.stringify({error:"timeout",userMessage:"This is taking longer than it should. Nothing you wrote is lost: try again in a few minutes."}),{status:504,headers:{"Content-Type":"application/json"}})}var Vt=t=>(Array.isArray(t)?t:[]).filter(e=>!!e&&Number.isInteger(e.number)&&typeof e.date=="string"&&typeof e.url=="string"&&/^https:\\/\\/github\\.com\\//.test(e.url)&&["edit","note","suggestion"].includes(e.kind)&&Array.isArray(e.comments)),Pt=t=>{let e=t;return e&&e.version===2&&Array.isArray(e.pages)&&Array.isArray(e.releases)?e:null},fn=t=>{let e=t.replace(/^v/i,"");return/^\\d{4}$/.test(e)?`${e} edition`:`Release ${e}`},_t=(t,e="",n={})=>{try{let o=new URL(t,"https://x.invalid"),r=new URL("history",o);r.searchParams.set("book",o.searchParams.get("book")??""),e&&r.searchParams.set("path",e);for(let[i,c]of Object.entries(n))r.searchParams.set(i,c);return t.startsWith("http")?r.toString():`${r.pathname}${r.search}`}catch{return""}},Jt=(t,e)=>{let n=new URL(t,location.href);for(let[o,r]of Object.entries(e))n.searchParams.set(o,r);return n.toString()},yn=(t,e)=>{let n=[t.who?.github,t.who?.name].filter(Boolean).map(r=>r.toLowerCase());return e.find(r=>r.role&&r.role!=="contributor"&&n.includes(r.who.toLowerCase()))?.role??"contributor"},Ht=t=>t.kind==="edit"?"Proposed edit":t.kind==="note"?t.paragraph?`Note on \\xB6${t.paragraph}`:"Note":"Suggestion",Me=t=>{let e=new Map;for(let n of t)n.who&&!e.has(n.who.toLowerCase())&&e.set(n.who.toLowerCase(),{who:n.who,role:n.role});return[...e.values()]},wn=t=>t.changes[0]?.summary??(t.base?"Text changed":"First published"),Ut=t=>`?version=${encodeURIComponent(t)}`,Zt=(t,e)=>e.path??t.source,Nt=(t,e)=>`${t==="edit"||t==="pr"?"pr":"issue"}-${e}`,Fe=t=>t.pr?Nt("pr",t.pr):t.issue?Nt("issue",t.issue):"",Be=(t,e)=>e?t.pr?`https://github.com/${e}/pull/${t.pr}`:t.issue?`https://github.com/${e}/issues/${t.issue}`:"":"",de=(t,e)=>{let n=typeof t=="string"?/^https:\\/\\/github\\.com\\/[^/]+\\/[^/]+\\/(issues|pull)\\/(\\d+)$/.exec(t):null;return n?`${e}/history#${Nt(n[1]==="pull"?"pr":"issue",Number(n[2]))}`:null},Ie={published:"Published",waiting:"Waiting to be published",suggestions:"Suggestions",declined:"Declined"},xn=t=>t.state==="open"?t.accepted?"waiting":"suggestions":t.merged||t.reason==="completed"?"waiting":"declined";var qt="tb-editor",vn="tb-editor-style",Oe="tb-gh-identity",Re=10,Ne=500,vo=7.5*60*60*1e3,En=2e4,Eo=200,Xt=/^#edit(?:-(\\d+))?$/,ko=t=>t?`#edit-${t}`:"#edit",kn={tbEditor:!0},$o="This page has changes waiting for review; you\\u2019re editing the latest draft.",s=(t,e={},...n)=>{let o=document.createElement(t);for(let[r,i]of Object.entries(e))i!==!1&&(r==="text"?o.textContent=String(i):r==="class"?o.className=String(i):o.setAttribute(r,i===!0?"":String(i)));for(let r of n)r&&o.append(r);return o},$n="http://www.w3.org/2000/svg",ue=t=>{let e=document.createElementNS($n,"svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","16"),e.setAttribute("height","16"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let n=document.createElementNS($n,"path");return n.setAttribute("d",t),n.setAttribute("fill","currentColor"),e.append(n),e},Cn="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm1.414 1.06a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Zm-2.677 2.323L3.64 10.92a.25.25 0 0 0-.064.108l-.558 1.953 1.953-.558a.25.25 0 0 0 .108-.064l6.11-6.11Z",Ln="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z",Lo="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z",Co="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z",be=t=>{let e=t?.userMessage,n=typeof e=="string"?e.trim():"";return n?n.slice(0,Eo):null},To=()=>{try{let t=sessionStorage.getItem(Oe);if(!t)return null;let e=JSON.parse(t);return typeof e.token!="string"||Date.now()-e.at>vo?null:e}catch{return null}},De=t=>{try{t?sessionStorage.setItem(Oe,JSON.stringify(t)):sessionStorage.removeItem(Oe)}catch{}},Pe=()=>{if(document.getElementById(vn))return;let t=`#${qt}`,e=s("style",{id:vn});e.textContent=`\n${t} { position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column; overflow: hidden;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; line-height: 1.5; }\n${t} [hidden] { display: none !important; }\n/* The annotation client\'s tab and buttons sit over the right edge, above everything:\n   keep the close button and the text clear of them, as the page does. */\nhtml.tb-hypothesis-on ${t} { padding-right: var(--tb-annotation-gutter, 2.5rem); box-sizing: border-box; }\n${t} button { font: inherit; cursor: pointer; }\n${t} button:disabled { cursor: default; opacity: 0.55; }\n${t} :focus-visible { outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n${t} .tb-ed-head { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem; min-width: 0; flex: 1;\n  font-family: var(--tb-font-mono, monospace); font-size: 0.85rem; }\n${t} .tb-ed-crumbs svg { color: var(--tb-muted, #6E6E73); flex: none; }\n${t} .tb-ed-sep { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-file { font-weight: 600; overflow-wrap: anywhere; }\n${t} .tb-ed-pill { display: inline-flex; align-items: center; gap: 0.3rem; margin-left: 0.4rem; padding: 0.05rem 0.55rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 999px; background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-muted, #6E6E73); font-size: 0.78rem; }\n${t} .tb-ed-x { border: 0; background: none; color: var(--tb-muted, #6E6E73); font-size: 1.4rem; line-height: 1; padding: 0.1rem 0.4rem; }\n${t} .tb-ed-x:hover { color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-main { flex: 1; overflow: auto; padding: 1rem 1.25rem 2rem; }\n${t} .tb-ed-inner { max-width: 60rem; margin: 0 auto; }\n${t} .tb-ed-note { margin: 0 0 0.75rem; padding: 0.6rem 0.8rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-left: 3px solid var(--tb-accent, #7C6CF0); border-radius: 6px; background: var(--tb-accent-wash, #EEEBFD); }\n${t} .tb-ed-gate { max-width: 34rem; margin: 2rem auto; }\n${t} .tb-ed-gate h2 { margin: 0 0 0.5rem; font-size: 1.15rem; font-weight: 600; }\n${t} .tb-ed-gate p { margin: 0 0 1rem; }\n${t} .tb-ed-box { border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; background: var(--tb-bg, #FFFFFF); }\n${t} .tb-ed-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;\n  padding: 0.4rem 0.5rem 0; border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} [role="tablist"] { display: flex; gap: 0.15rem; overflow-x: auto; }\n${t} [role="tab"] { border: 1px solid transparent; border-bottom: 0; border-radius: 6px 6px 0 0; margin-bottom: -1px;\n  padding: 0.4rem 0.9rem; background: none; color: var(--tb-muted, #6E6E73); }\n${t} [role="tab"][aria-selected="true"] { border-color: var(--tb-border, #E6E6E6); background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-actions { display: flex; gap: 0.5rem; padding-bottom: 0.4rem; margin-left: auto; }\n${t} .tb-ed-btn { padding: 0.35rem 0.9rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-btn:hover:not(:disabled) { border-color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-primary { border-color: var(--tb-accent, #7C6CF0); background: var(--tb-accent, #7C6CF0); color: var(--tb-on-accent, #FFFFFF); }\n${t} .tb-ed-primary:hover:not(:disabled) { border-color: var(--tb-accent-hover, #6A57E0); background: var(--tb-accent-hover, #6A57E0); }\n${t} .tb-ed-ctx { margin: 0; padding: 0.5rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-mono, monospace);\n  font-size: 0.8rem; white-space: pre-wrap; overflow-wrap: anywhere; background: var(--tb-bg-soft, #F7F7F5); }\n${t} textarea.tb-ed-text { display: block; width: 100%; box-sizing: border-box; min-height: 60vh; margin: 0; padding: 0.9rem 1rem;\n  border: 0; resize: vertical; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.875rem; line-height: 1.65; tab-size: 2; }\n${t} .tb-ed-para textarea.tb-ed-text { min-height: 12rem; }\n${t} textarea.tb-ed-text:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--tb-accent, #7C6CF0); }\n${t} .tb-ed-panel { padding: 1rem; }\n${t} .tb-ed-preview { font-size: 1rem; line-height: 1.65; }\n${t} .tb-ed-preview img { max-width: 100%; }\n${t} .tb-ed-muted { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-hint { margin: 0.3rem 0 0; font-size: 0.85em; }\n${t} .tb-ed-diff { font-family: var(--tb-font-mono, monospace); font-size: 0.8rem; }\n${t} .tb-ed-hunk { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hunk:first-child { border-top: 0; }\n${t} .tb-ed-same + .tb-ed-hunk, ${t} .tb-ed-hunk + .tb-ed-same { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hh { padding: 0.25rem 0.75rem; background: var(--tb-accent-wash, #EEEBFD); color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-line { display: grid; grid-template-columns: 1.5rem 1fr; white-space: pre-wrap; overflow-wrap: anywhere; }\n${t} .tb-ed-line > span:first-child { text-align: center; color: var(--tb-muted, #6E6E73); user-select: none; }\n${t} .tb-ed-line > span:last-child { padding-right: 0.75rem; }\n/* Mixed into the page\'s own background, as the History panel\'s, so they hold in dark\n   mode (fixed light greens put light text on a light ground there: batch 2b). */\n${t} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }\n${t} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }\n/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */\n${t} :is(del, ins)::before, ${t} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n${t} del::before { content: " [removed: "; }\n${t} ins::before { content: " [added: "; }\n${t} :is(del, ins)::after { content: "] "; }\n${t} .tb-ed-same > summary { padding: 0.3rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; cursor: pointer; }\n${t} .tb-ed-foot { margin: 0.75rem 0 0; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-discard { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 0.6rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: #FFF8C5; }\n${t} .tb-ed-scrim { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: center;\n  padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45); }\n${t} .tb-ed-dialog { width: 100%; max-width: 34rem; padding: 1.25rem 1.5rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-radius: 12px; background: var(--tb-bg, #FFFFFF); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n${t} .tb-ed-dialog h2 { margin: 0 0 1rem; font-size: 1.15rem; font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-field { margin-bottom: 0.9rem; }\n${t} .tb-ed-field label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n${t} .tb-ed-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-field input:not([type="checkbox"]), ${t} .tb-ed-field textarea { display: block; width: 100%; box-sizing: border-box; padding: 0.45rem 0.6rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font: inherit; font-size: 1rem; line-height: 1.45; }\n${t} .tb-ed-field textarea { min-height: 5rem; resize: vertical; }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n${t} .tb-ed-field.tb-ed-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n${t} .tb-ed-field input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n${t} [aria-invalid="true"] { border-color: #B3261E !important; }\n${t} .tb-ed-err { margin: 0.25rem 0 0; color: #B3261E; }\n${t} .tb-ed-who { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin-bottom: 0.9rem; padding: 0.7rem 0.8rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-who img { width: 28px; height: 28px; border-radius: 50%; }\n${t} .tb-ed-who > span { flex: 1 1 14rem; min-width: 0; }\n${t} .tb-ed-gh { display: inline-flex; align-items: center; gap: 0.45rem; }\n${t} .tb-ed-link { border: 0; background: none; padding: 0; color: var(--tb-accent, #7C6CF0); text-decoration: underline;\n  min-height: 24px; min-width: 24px; } /* a 24px target at least (batch 2b) */\n${t} .tb-ed-what { display: flex; gap: 0.6rem; margin: 0.25rem 0 1rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-what svg { flex: none; margin-top: 0.2rem; }\n${t} .tb-ed-what code, ${t} .tb-ed-note code { font-family: var(--tb-font-mono, monospace); font-size: 0.85em;\n  padding: 0.05rem 0.3rem; border-radius: 4px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-row { display: flex; justify-content: flex-end; gap: 0.5rem; }\n${t} .tb-ed-result:focus { outline: none; }\n${t} .tb-ed-result p { margin: 0 0 0.75rem; }\n${t} .tb-ed-result a { color: var(--tb-accent, #7C6CF0); font-weight: 600; }\n@media (max-width: 768px) {\n  ${t} .tb-ed-head, ${t} .tb-ed-main { padding-left: 0.75rem; padding-right: 0.75rem; }\n  ${t} .tb-ed-actions { width: 100%; justify-content: flex-end; }\n  ${t} .tb-ed-scrim { padding: 0; align-items: stretch; }\n  ${t} .tb-ed-dialog { max-width: none; border: 0; border-radius: 0; }\n}\n@media print { ${t} { display: none !important; } }\n`,document.head.append(e)},So=t=>t.replace(/^---\\n[\\s\\S]*?\\n---\\n?/,"").replace(/!\\[\\[[^\\]]*\\]\\]/g,"").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop()).replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm,"").replace(/%%[\\s\\S]*?%%/g,""),Ao="script, style, iframe, object, embed, form, input, button, link, meta, base, frame, frameset",_e=t=>{let e=new DOMParser().parseFromString(t,"text/html");e.querySelectorAll(Ao).forEach(o=>o.remove()),e.querySelectorAll("*").forEach(o=>{for(let r of Array.from(o.attributes)){let i=r.value.trim().toLowerCase();(r.name.startsWith("on")||(r.name==="href"||r.name==="src")&&/^(javascript|data|vbscript):/.test(i))&&o.removeAttribute(r.name)}o.tagName==="A"&&(o.setAttribute("target","_blank"),o.setAttribute("rel","noopener noreferrer"))});let n=document.createDocumentFragment();return n.append(...Array.from(e.body.childNodes)),n},Ho=(t,e)=>{let n=s("div",{class:"tb-ed-diff"}),o=mn(t,e);if(!o.length)return n.append(s("p",{class:"tb-ed-panel tb-ed-muted",text:"No changes yet."})),n;let r=(i,c)=>{let l=s("div",{class:`tb-ed-line${i==="-"?" tb-ed-del":i==="+"?" tb-ed-add":""}`}),a=s("span");return typeof c=="string"?a.textContent=c||" ":a.append(...c),l.append(s("span",{"aria-hidden":"true",text:i==="="?" ":i==="-"?"\\u2212":"+"}),a),l};for(let i of o){if("same"in i){let l=s("details",{class:"tb-ed-same"},s("summary",{text:gn(i.same.length)}));l.append(...i.same.map(a=>r("=",a))),n.append(l);continue}let c=s("div",{class:"tb-ed-hunk"});for(let l of hn(i.ops))c.append(r(l.t,l.words.map(a=>a.changed?s(l.t==="-"?"del":"ins",{text:a.v}):document.createTextNode(a.v))));n.append(c)}return n},pe=null,Tn=()=>pe?.(),me=t=>{if(pe)return;Pe();let e=document.body.style.overflow,n=new URL(t.endpoint,location.href).origin,o=new URL("github-auth",new URL(t.endpoint,location.href)).toString(),r=t.path.split("/"),i=r.pop(),c=t.para&&Number(t.para.getAttribute("data-pnum"))||0,l=t.mode,a="",d="",u="drafts",p=null,b="",h=To(),x=!1,m=!1,E=null,L=null,H=!1,g=window.scrollY,y=ko(l==="paragraph"?c:0),w=s("div",{id:qt,role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-title",tabindex:-1}),C=s("span",{class:"tb-ed-pill"},ue(Ln),s("span",{text:u})),A=s("div",{class:"tb-ed-crumbs",id:"tb-ed-title"},ue(Lo));A.append(s("span",{text:t.repo.split("/").pop()||t.repo}));for(let v of r)A.append(s("span",{class:"tb-ed-sep",text:"/"}),s("span",{text:v}));A.append(s("span",{class:"tb-ed-sep",text:"/"}),s("span",{class:"tb-ed-file",text:i}));let N=s("span",{class:"tb-ed-muted",text:c?` \\xB7 \\xB6${c}`:""});A.append(N,C);let O=s("button",{type:"button",class:"tb-ed-x","aria-label":"Close the editor",text:"\\xD7"}),z=s("div",{class:"tb-ed-head"},A,O),X=s("div",{class:"tb-ed-discard",role:"alert",hidden:!0},s("span",{text:"Discard your changes?"})),lt=s("button",{type:"button",class:"tb-ed-btn",text:"Discard"}),Q=s("button",{type:"button",class:"tb-ed-btn tb-ed-primary",text:"Keep editing"});X.append(lt,Q);let st=s("div",{class:"tb-ed-main"}),Ct=s("div",{class:"tb-ed-inner"}),ft=s("p",{class:"tb-ed-note",hidden:!0}),ct=s("p",{class:"tb-ed-note",hidden:!0,text:$o}),bt=s("p",{class:"tb-ed-note tb-ed-pending",hidden:!0}),Y=s("p",{class:"tb-ed-muted",role:"status",text:"Loading the page\\u2019s source\\u2026"}),j=s("div",{class:"tb-ed-gate",hidden:!0});Ct.append(ct,bt,ft,Y,j),st.append(Ct),w.append(z,X,st);let xt=["Edit","Preview","Changes"],$t=s("div",{role:"tablist","aria-label":"Editor view"}),f=xt.map((v,S)=>s("button",{type:"button",role:"tab",id:`tb-ed-tab-${S}`,"aria-controls":`tb-ed-panel-${S}`,"aria-selected":S===0?"true":"false",tabindex:S===0?0:-1,text:v==="Edit"?"Edit":v==="Preview"?"Preview":"Changes"}));$t.append(...f);let k=s("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),T=s("button",{type:"button",class:"tb-ed-btn tb-ed-primary",disabled:!0,text:"Propose changes\\u2026"}),P=s("div",{class:"tb-ed-bar"},$t,s("div",{class:"tb-ed-actions"},k,T)),D=s("textarea",{class:"tb-ed-text",spellcheck:"true","aria-label":"Markdown source",wrap:"soft"}),B=s("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),at=s("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),V=[s("div",{role:"tabpanel",id:"tb-ed-panel-0","aria-labelledby":"tb-ed-tab-0"},B,D,at),s("div",{role:"tabpanel",id:"tb-ed-panel-1","aria-labelledby":"tb-ed-tab-1",tabindex:0,hidden:!0}),s("div",{role:"tabpanel",id:"tb-ed-panel-2","aria-labelledby":"tb-ed-tab-2",tabindex:0,hidden:!0})],tt=s("div",{class:"tb-ed-box"},P,...V),K=s("p",{class:"tb-ed-foot"}),I=()=>D.value,_=()=>b,U=v=>{f.forEach((S,M)=>{S.setAttribute("aria-selected",M===v?"true":"false"),S.tabIndex=M===v?0:-1,V[M].hidden=M!==v}),v===1&&vt(),v===2&&(V[2].textContent="",V[2].append(Ho(_(),I())))};f.forEach((v,S)=>{v.addEventListener("click",()=>U(S)),v.addEventListener("keydown",M=>{let R=M.key==="ArrowRight"?1:M.key==="ArrowLeft"?-1:0;if(!R)return;M.preventDefault();let W=(S+R+f.length)%f.length;U(W),f[W].focus()})});let dt=0,vt=()=>{let v=V[1];v.textContent="",v.className="tb-ed-panel tb-ed-preview";let S=s("p",{class:"tb-ed-muted",text:"Rendering\\u2026"});v.append(S);let M=++dt;fetch("https://api.github.com/markdown",{method:"POST",headers:{Accept:"text/html","Content-Type":"application/json"},body:JSON.stringify({text:So(I()),mode:"markdown"})}).then(R=>R.ok?R.text():Promise.reject(new Error(String(R.status)))).then(R=>{M===dt&&(v.textContent="",v.append(_e(R)))}).catch(()=>{M===dt&&(S.textContent="Preview isn\\u2019t available right now. Your text is safe; the Changes tab still works.")})};D.addEventListener("input",()=>{m=I()!==b,T.disabled=!m});let q=s("div",{class:"tb-ed-scrim",hidden:!0}),et=s("div",{class:"tb-ed-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-dlg-title",tabindex:-1});q.append(et),w.append(q);let rt=(v,S,M,R=!1)=>{M.id=v;let W=s("p",{class:"tb-ed-err",id:`${v}-err`}),Z=s("label",{for:v,text:S},R?s("span",{class:"tb-ed-opt",text:" (optional)"}):null);return{wrap:s("div",{class:"tb-ed-field"},Z,M,W),control:M,err:W}},nt=rt("tb-ed-msg","What did you change, and why?",s("textarea",{rows:2,maxlength:Ne,autocomplete:"off","aria-describedby":"tb-ed-msg-hint"}));nt.wrap.append(s("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-msg-hint",text:"Signed in with GitHub, you\'re notified there when the authors accept or decline it."}));let It=document.querySelector(".tb-page-controls")?.dataset.privacy,Tt=rt("tb-ed-desc","Extended description",s("textarea",{rows:3,maxlength:5e3}),!0),Dt=s("input",{type:"checkbox",id:"tb-ed-urgent","aria-describedby":"tb-ed-urgent-hint"}),Kt=s("div",{class:"tb-ed-field tb-ed-urgent"},s("label",{},Dt,"This is urgent"),s("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-urgent-hint",text:"For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary."})),Lt=s("div",{class:"tb-ed-who"}),it=s("div",{class:"tb-ed-what"},ue(Ln)),Wt=s("span");it.append(Wt);let Ot=s("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),St=s("button",{type:"submit",class:"tb-ed-btn tb-ed-primary",text:"Propose changes"}),At=s("form",{novalidate:!0},s("h2",{id:"tb-ed-dlg-title",text:"Propose changes"}),nt.wrap,Tt.wrap,Kt,Lt,it,It?s("p",{class:"tb-ed-muted tb-ed-hint tb-ed-published"},"Your proposal is published openly on GitHub, under the book\'s licence. ",s("a",{href:It,text:"How contributions are handled"})):null,s("div",{class:"tb-ed-row"},Ot,St)),mt=s("div",{class:"tb-ed-result",tabindex:-1,hidden:!0});et.append(At,mt);let Rt=()=>{if(Lt.textContent="",h){let v=s("img",{src:`https://avatars.githubusercontent.com/u/${h.id}?s=56`,alt:""}),S=s("button",{type:"button",class:"tb-ed-link",text:"Sign out"});S.addEventListener("click",()=>{h=null,De(null),Rt()}),Lt.append(v,s("span",{},"Signed in as ",s("strong",{text:`@${h.login}`})," \\u2014 this edit will be credited to your GitHub account."),S)}else Lt.append(F(),s("span",{class:"tb-ed-muted",text:"to send your change. What you wrote is kept."}))},F=()=>{let v=s("button",{type:"button",class:"tb-ed-btn tb-ed-gh"},ue(Co),"Sign in with GitHub");return v.addEventListener("click",()=>Et(v)),v},J=()=>{j.textContent="";let v=F(),S=s("p",{class:"tb-ed-muted"},"No GitHub account? ");if(t.suggest){let M=s("button",{type:"button",class:"tb-ed-link",text:"Suggest an edit"});M.addEventListener("click",()=>{se(),t.suggest()}),S.append(M," instead: it needs no account.")}else S.append("Use \\u201CSuggest an edit\\u201D under the page title instead: it needs no account.");j.append(s("h2",{text:"Sign in to edit"}),s("p",{text:"Editing a page needs a GitHub account, so your change is credited to you. Signing in opens a GitHub window; you come straight back here."}),s("p",{},v),S),Y.hidden=!0,j.hidden=!1,v.focus()},ot=v=>{if(v.origin!==n)return;let S=v.data;if(!(!S||S.type!=="tb-github-identity")){if(E=null,S.error||typeof S.token!="string"||typeof S.login!="string"){t.track("github_signin",{outcome:S.error==="denied"?"cancelled":"error"});return}if(h={token:S.token,login:S.login,id:Number(S.id)||0,name:S.name??"",at:Date.now()},De(h),t.track("github_signin",{outcome:"success"}),!H)return dn();Rt(),q.hidden||nt.control.focus()}},Et=v=>{let S=`${o}?origin=${encodeURIComponent(location.origin)}`;E=window.open(S,"tb-github-signin","popup,width=560,height=720"),!E&&!v.parentElement?.querySelector(".tb-ed-err")&&v.after(s("p",{class:"tb-ed-err",role:"alert",text:"Your browser blocked the sign-in window. Allow pop-ups for this site, then try again."}))};window.addEventListener("message",ot);let Mt=(v,S)=>{v.control.setAttribute("aria-invalid","true"),v.control.setAttribute("aria-describedby",v.err.id),v.err.textContent=S},ut=v=>{v.control.removeAttribute("aria-invalid"),v.control.removeAttribute("aria-describedby"),v.err.textContent=""};nt.control.addEventListener("input",()=>ut(nt));let pt=()=>{Wt.textContent="",Wt.append("This creates a new branch and opens a proposal to merge it into ",s("code",{text:u}),". Nothing changes in the book until an editor accepts it."),Rt(),At.hidden=!1,mt.hidden=!0,q.hidden=!1,nt.control.focus()},yt=()=>{q.hidden=!0,T.focus()};T.addEventListener("click",pt),Ot.addEventListener("click",yt),q.addEventListener("mousedown",v=>{v.target===q&&!x&&yt()});let gt=(v,S,M,R)=>{if(!w.isConnected)return;mt.textContent="",mt.append(s("h2",{text:v}),s("p",{text:S}));let W=de(M?.href,location.origin);W&&mt.append(s("p",{class:"tb-ed-follow"},"Follow your suggestion: ",s("a",{href:W,text:W}))),M&&mt.append(s("p",{},s("a",{href:M.href,target:"_blank",rel:"noopener",text:M.text})));let Z=s("button",{type:"button",class:`tb-ed-btn${R?" tb-ed-primary":""}`,text:R?"Back to my edit":"Close"});Z.addEventListener("click",R?()=>{mt.hidden=!0,At.hidden=!1,St.focus()}:()=>re(!0)),mt.append(s("div",{class:"tb-ed-row"},Z)),At.hidden=!0,mt.hidden=!1,mt.focus()};At.addEventListener("submit",v=>{if(v.preventDefault(),x)return;let S=null;ut(nt);let M=nt.control.value.trim().length;if(M<Re||M>Ne?(Mt(nt,M<Re?`Please say what you changed and why, in at least ${Re} characters.`:`Please keep it under ${Ne} characters.`),S=nt.control):h||(S=Lt.querySelector("button")),S){S.focus();return}let R={mode:l,path:t.path,baseSha:d,title:l==="paragraph"&&c?`Edit \\xB6${c} of ${i}`:`Update ${i}`,summary:nt.control.value.trim().replace(/\\s+/g," "),description:Tt.control.value.trim()};l==="page"?R.content=I():(R.startLine=p.start,R.original=p.text,R.replacement=I(),c&&(R.paragraph=c)),R.identity=h.token,Dt.checked&&(R.urgent=!0),x=!0,St.disabled=!0,St.textContent="Proposing\\u2026";let W=L=new AbortController,Z=setTimeout(()=>W.abort(),En);ce(t.endpoint,JSON.stringify(R),{signal:W.signal,onWait:()=>{clearTimeout(Z),St.textContent=le}}).then(async G=>{let ae=null;try{ae=await G.json()}catch{ae=null}if(G.status===401&&h&&(h=null,De(null),Rt()),!G.ok)throw Object.assign(new Error(String(G.status)),{userMessage:be(ae)});return ae}).then(G=>{m=!1,G.fallback&&typeof G.issueUrl=="string"?(t.track("page_edit_submitted",{outcome:"issue",mode:l}),gt("Sent to the editors","The page changed while you were editing, so your change couldn\\u2019t be applied automatically. We\\u2019ve sent it to the editors as a suggestion instead, with exactly what you changed.",{href:G.issueUrl,text:"Follow it on GitHub"},!1)):(t.track("page_edit_submitted",{outcome:"proposed",mode:l}),gt("Proposal opened","Thank you. An editor will review your change and merge it into the book, or reply to it.",typeof G.prUrl=="string"?{href:G.prUrl,text:"View your proposal on GitHub"}:null,!1))}).catch(G=>{t.track("page_edit_submitted",{outcome:"error",mode:l}),gt("That did not go through",G&&G.userMessage||"Something went wrong sending your change \\u2014 nothing was lost. Try again in a moment.",null,!0)}).finally(()=>{clearTimeout(Z),L===W&&(L=null),x=!1,St.disabled=!1,St.textContent="Propose changes"})});let Ft=v=>Array.from(v.querySelectorAll("a[href], button, input, textarea, select, [tabindex]")).filter(S=>!S.disabled&&S.tabIndex>=0&&!S.closest("[hidden]")),an=v=>{if(v.key==="Escape"){v.preventDefault(),q.hidden?Gt():x||(!mt.hidden&&At.hidden&&!m?re(!0):yt());return}if(v.key!=="Tab")return;let S=q.hidden?w:et,M=Ft(S);if(!M.length){v.preventDefault(),S.focus();return}let R=M.indexOf(document.activeElement);(v.shiftKey?R<=0:R===-1||R===M.length-1)&&(v.preventDefault(),M[v.shiftKey?M.length-1:0].focus())},ln=v=>{m&&(v.preventDefault(),v.returnValue="")},re=(v=!1)=>{if(!v&&m)return Gt();m=!1,Xt.test(location.hash)?history.back():se()},cn=()=>{if(!Xt.test(location.hash)){if(m)return history.pushState(kn,"",y),Gt();se()}},se=()=>{pe=null,L?.abort(),E?.close(),document.removeEventListener("keydown",an,!0),window.removeEventListener("message",ot),window.removeEventListener("beforeunload",ln),window.removeEventListener("popstate",cn),w.remove(),document.body.style.overflow=e,t.trigger.isConnected&&t.trigger.focus({preventScroll:!0}),window.scrollTo(0,g)},Gt=()=>{if(!m)return re(!0);X.hidden=!1,Q.focus()};lt.addEventListener("click",()=>re(!0)),Q.addEventListener("click",()=>{X.hidden=!0,D.focus()}),O.addEventListener("click",Gt),k.addEventListener("click",Gt),document.addEventListener("keydown",an,!0),window.addEventListener("beforeunload",ln),window.addEventListener("popstate",cn),pe=se,t.push!==!1&&history.pushState(kn,"",y),document.body.style.overflow="hidden",document.body.append(w),O.focus(),t.track("page_editor_opened",{mode:l});let po=v=>{Y.textContent="",Y.removeAttribute("class"),Y.append(v+" ",s("a",{href:t.githubHref,target:"_blank",rel:"noopener noreferrer",text:"Open it on GitHub instead \\u2197"}))},dn=()=>{if(!h)return J();H=!0,j.hidden=!0,Y.hidden=!1;let v=new AbortController,S=setTimeout(()=>v.abort(),En);fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}`,{signal:v.signal}).then(async M=>{let R=null;try{R=await M.json()}catch{R=null}if(!M.ok)throw Object.assign(new Error(String(M.status)),{userMessage:be(R)});return R}).then(M=>{if(w.isConnected){if(typeof M?.content!="string"||typeof M.sha!="string")throw new Error("bad source");if(a=M.content,d=M.sha,u=typeof M.branch=="string"?M.branch:u,C.lastChild.textContent=u,ct.hidden=!t.builtBlob||t.builtBlob===d,l==="paragraph"&&(p=t.para?bn(a,t.para.textContent??"",c):null,p||(l="page",N.textContent="",ft.textContent=`We couldn\\u2019t find \\xB6${c} on its own in the page\\u2019s source (it may have changed since this page was published), so here is the whole page.`,ft.hidden=!1)),l==="paragraph"&&p){tt.classList.add("tb-ed-para");let R=a.split(`\n`),W=p.text.split(`\n`).length,Z=R.slice(Math.max(0,p.start-3),p.start).join(`\n`).trim(),G=R.slice(p.start+W,p.start+W+3).join(`\n`).trim();B.textContent=Z.length>220?`\\u2026${Z.slice(-220)}`:Z,at.textContent=G.length>220?`${G.slice(0,220)}\\u2026`:G,B.hidden=!Z,at.hidden=!G,b=p.text,K.textContent="You\\u2019re editing one paragraph, in Markdown. Your change is proposed to the editors, who decide whether it goes in.",bo(p.text)}else b=a,K.textContent="This is the page\\u2019s source, in Markdown. Your change is proposed to the editors, who decide whether it goes in.";D.value=b,Y.remove(),Ct.append(tt,K),D.setSelectionRange(0,0),D.focus()}}).catch(M=>{w.isConnected&&po(M&&M.userMessage||"We couldn\\u2019t load this page\\u2019s source just now.")}).finally(()=>clearTimeout(S))},bo=async v=>{try{let M=await(await fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}&pending=1`)).json(),R=await Mo(v),W=(M.pending??[]).filter(Z=>typeof Z.url=="string"&&/^https:\\/\\/github\\.com\\//.test(Z.url)&&(Z.original?Z.original===R:Z.paragraph===c));if(!W.length||!w.isConnected)return;bt.replaceChildren(`${W.length} pending change${W.length===1?"":"s"} on this paragraph \\xB7 `,...W.flatMap((Z,G)=>[...G?[", "]:[],s("a",{href:Z.url,target:"_blank",rel:"noopener",text:W.length===1?"view it":`view ${G+1}`})])),bt.hidden=!1}catch{}};dn()};async function Mo(t){let e=new TextEncoder().encode(t.replace(/\\r\\n/g,`\n`).trim()),n=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(n)].map(o=>o.toString(16).padStart(2,"0")).join("").slice(0,16)}var Sn=t=>{let e=/^---\\r?\\n[\\s\\S]*?\\r?\\n---[ \\t]*(?:\\r?\\n|$)/.exec(t);return e?t.slice(e[0].length):t},ge=(t,e)=>ie(t).map(n=>({v:n,s:{...e}})),zt=(t,e={})=>{let n=[],o={...e},r="",i=()=>{r&&n.push(...ge(r,o)),r=""},c=l=>!!l&&/[\\p{L}\\p{N}]/u.test(l);for(let l=0;l<t.length;){let a=t.slice(l),d;if(a[0]==="\\\\"&&a.length>1)r+=a[1],l+=2;else if(d=/^`([^`]+)`/.exec(a))i(),n.push(...ge(d[1],{...o,code:!0})),l+=d[0].length;else if(d=/^!?\\[\\[([^\\]|#]*)(?:#[^\\]|]*)?(?:\\|([^\\]]*))?\\]\\]/.exec(a)){i();let u=d[2]??d[1].split("/").pop()??d[1];n.push(...ge(u,{...o,link:!0})),l+=d[0].length}else if(d=/^!\\[([^\\]]*)\\]\\([^)]*\\)/.exec(a))i(),n.push(...ge(`(image${d[1]?`: ${d[1]}`:""})`,{...o,i:!0})),l+=d[0].length;else if(d=/^\\[\\^([^\\]]+)\\]/.exec(a))i(),n.push({v:d[1],s:{...o,sup:!0}}),l+=d[0].length;else if(d=/^\\[([^\\]]+)\\]\\([^)]*\\)/.exec(a))i(),n.push(...zt(d[1],{...o,link:!0})),l+=d[0].length;else if(d=/^<\\/?[a-zA-Z][^>]*>/.exec(a))i(),l+=d[0].length;else if(a.startsWith("**")||a.startsWith("__")){let u=a.slice(0,2);o.b||t.indexOf(u,l+2)>l+2?(i(),o.b=!o.b):r+=u,l+=2}else(a[0]==="*"||a[0]==="_")&&!(a[0]==="_"&&c(t[l-1])&&c(t[l+1]))?(o.i||t.indexOf(a[0],l+1)>l+1?(i(),o.i=!o.i):r+=a[0],l+=1):(r+=a[0],l+=1)}return i(),n},he=t=>{let e;return t.trim()?/^\\s{0,3}([-*_])(\\s*\\1){2,}\\s*$/.test(t)?{kind:"rule",runs:[]}:(e=/^\\s{0,3}(#{1,6})\\s+(.*?)\\s*#*\\s*$/.exec(t))?{kind:`h${e[1].length}`,runs:zt(e[2])}:(e=/^\\s*([-*+]|\\d+[.)])\\s+(?:\\[[ xX]\\]\\s+)?(.*)$/.exec(t))?{kind:"li",marker:/\\d/.test(e[1])?e[1].replace(")","."):"\\u2022",runs:zt(e[2])}:(e=/^\\s{0,3}>\\s?(.*)$/.exec(t))?{kind:"quote",runs:zt(e[1])}:(e=/^\\[\\^([^\\]]+)\\]:\\s*(.*)$/.exec(t))?{kind:"note",marker:e[1],runs:zt(e[2])}:{kind:"p",runs:zt(t)}:{kind:"blank",runs:[]}},An=t=>{let e=document.createTextNode(t.v);return t.s.code&&(e=s("code",{},e)),t.s.i&&(e=s("em",{},e)),t.s.b&&(e=s("strong",{},e)),t.s.link&&(e=s("span",{class:"tb-rd-link"},e)),t.s.sup&&(e=s("sup",{},e)),e},fe=(t,e)=>{let n=e.some(i=>i.t!=="=")?e.every(i=>i.t!=="+")?" tb-ed-del":e.every(i=>i.t!=="-")?" tb-ed-add":" tb-ed-mod":"",o=s("div",{class:"tb-rd-text"});t.marker&&o.append(s("span",{class:"tb-rd-marker",text:t.marker}));let r=null;for(let{run:i,t:c}of e){if(c==="="){r=null,o.append(An(i));continue}let l=c==="-"?"DEL":"INS";r?.tagName!==l&&(r=s(c==="-"?"del":"ins"),o.append(r)),r.append(An(i))}return s("div",{class:`tb-rd-line tb-rd-${t.kind}${n}`},o)},Ue=(t,e)=>t.map(n=>({run:n,t:e})),Fo=(t,e)=>{let n=t.runs,o=e.runs,r=[],i=0,c=0;for(let l of Yt(n.map(a=>a.v),o.map(a=>a.v)))r.push(l.t==="-"?{run:n[i++],t:"-"}:l.t==="+"?{run:o[c++],t:"+"}:(i++,{run:o[c++],t:"="}));return fe(e,r)},Bo=/^(?:[\\d.]+\\s+)?(?:references|reference list|bibliography|works cited|literature cited)\\s*:?$/i,Hn=t=>{let e=new Map,n=0,o=0;for(let r of Se(t)){let i=/^\\s{0,3}(#{1,6})\\s+(.*?)\\s*#*\\s*$/.exec(r.text.split(`\n`)[0]);if(i){let c=i[1].length;o&&c<=o&&(o=0),Bo.test(i[2].replace(/[*_`]/g,"").trim())&&(o=c);continue}!r.ordinal||o||(n++,r.text.split(`\n`).forEach((c,l)=>e.set(r.start+l,n)))}return e},Io=(t,e)=>{let n=t.split(`\n`),o=e.split(`\n`),r=Hn(t),i=Hn(e),c=Yt(n,o),l=[],a=0,d=0;for(let u=0;u<c.length;){let p=c[u];if(p.t==="="){if(p.v.trim()){let L=he(p.v);l.push({node:fe(L,Ue(L.runs,"=")),changed:!1,n:i.get(d)??null,gone:!1})}a++,d++,u++;continue}let b=[],h=[];for(;c[u]?.t==="-";)c[u].v.trim()&&b.push({v:c[u].v,at:a}),a++,u++;for(;c[u]?.t==="+";)c[u].v.trim()&&h.push({v:c[u].v,at:d}),d++,u++;let x=new Map(Ae(b.map(L=>L.v),h.map(L=>L.v)).map(([L,H])=>[H,L])),m=L=>{let H=he(b[L].v);l.push({node:fe(H,Ue(H.runs,"-")),changed:!0,n:r.get(b[L].at)??null,gone:!0})},E=0;for(h.forEach((L,H)=>{let g=he(L.v),y=i.get(L.at)??null,w=x.get(H);if(w===void 0)return void l.push({node:fe(g,Ue(g.runs,"+")),changed:!0,n:y,gone:!1});for(;E<w;E++)m(E);l.push({node:Fo(he(b[w].v),g),changed:!0,n:y,gone:!1}),E=w+1});E<b.length;E++)m(E)}return l},ye=(t,e,n={})=>{let o=s("div",{class:"tb-ed-diff tb-rd"}),r=Sn(t),i=Sn(e),c=Io(r,i);if(!c.some(u=>u.changed))return o.append(s("p",{class:"tb-ed-panel tb-ed-muted",text:r!==i||t===e?"No changes to the text.":"Only the page\\u2019s details (such as its title or topic) changed; the text is the same."})),o;for(let[u,p]of c.entries())!p.n||c[u-1]?.n===p.n&&c[u-1]?.gone===p.gone||p.node.prepend(s("span",{class:"tb-rd-pnum","aria-label":p.gone?`Was paragraph ${p.n}`:`Paragraph ${p.n}`,text:p.gone?`was \\xB6${p.n}`:`\\xB6${p.n}`}));let l=s("button",{type:"button",class:"tb-rd-whole","aria-pressed":"false"}),a=s("div",{class:"tb-rd-lines"}),d=u=>{l.setAttribute("aria-pressed",String(u)),l.textContent=u?"Show only what changed":"Show whole page",a.textContent="";let p=new Set;c.forEach((h,x)=>{h.changed||(c[x-1]?.changed||c[x+1]?.changed)&&p.add(x)});for(let h of[...p]){let x=c[h].n;if(x!==null){for(let m=h-1;m>=0&&!c[m].changed&&c[m].n===x;m--)p.add(m);for(let m=h+1;m<c.length&&!c[m].changed&&c[m].n===x;m++)p.add(m)}}let b=-1;c.forEach((h,x)=>{h.node.classList.toggle("tb-rd-ctx",!h.changed&&!u),!(!u&&!h.changed&&!p.has(x))&&(!u&&x>b+1&&a.append(s("div",{class:"tb-rd-gap","aria-hidden":"true",text:"\\u22EF"})),a.append(h.node),b=x)}),!u&&b<c.length-1&&a.append(s("div",{class:"tb-rd-gap","aria-hidden":"true",text:"\\u22EF"}))};return l.addEventListener("click",()=>d(l.getAttribute("aria-pressed")!=="true")),o.append(s("div",{class:"tb-rd-bar"},l),a),d(!!n.whole),o};var Ro="No reason was recorded.";var qe=t=>{let e=Date.parse(t);return Number.isFinite(e)?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"}):t},No=async(t,e)=>{let n=await fetch(t,{signal:e,credentials:"omit"}),o=await n.json().catch(()=>null);if(!n.ok)throw Object.assign(new Error(`HTTP ${n.status}`),{userMessage:o?.userMessage});return o},Qt=(t,e)=>{let n=s("div",{class:"tb-dc"});n.append(s("div",{class:"tb-dc-who",text:`Proposed by ${t.who?.name??"a reader"} on ${qe(t.proposed)}. Declined${t.decliner?` by ${t.decliner}`:""} on ${qe(t.date)}.`}),s("blockquote",{class:`tb-dc-reason${t.reason?"":" tb-dc-none"}`},s("span",{class:"tb-dc-label",text:"Why it was declined: "}),t.reason??Ro));let o=s("div",{class:"tb-hi-actions tb-dc-actions"}),r=s("div",{class:"tb-hi-diff tb-dc-diff",hidden:!0});if(t.kind==="edit"&&e){let i=s("button",{type:"button","aria-pressed":"false",text:"Show changes"});i.addEventListener("click",()=>{if(!r.hidden){r.hidden=!0,i.setAttribute("aria-pressed","false");return}i.setAttribute("aria-pressed","true"),r.hidden=!1,r.textContent="",r.append(s("p",{class:"tb-ed-muted",role:"status",text:"Loading what was proposed\\u2026"}));let c=new AbortController,l=setTimeout(()=>c.abort(),2e4);No(_t(e,"",{change:String(t.number)}),c.signal).then(a=>{let d=a?.files??[];r.textContent="",d.length||r.append(s("p",{class:"tb-ed-muted",text:"The proposal changed no page."}));for(let u of d)r.append(ye(typeof u.before=="string"?u.before:"",typeof u.after=="string"?u.after:""))}).catch(a=>{r.textContent="",r.append(s("p",{class:"tb-ed-note",role:"alert",text:a?.userMessage||"What was proposed couldn\\u2019t be loaded just now."}))}).finally(()=>clearTimeout(l))}),o.append(i)}if(o.append(s("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",text:`See #${t.number} on GitHub \\u2197`})),n.append(o,r),t.comments.length){let i=s("ol",{class:"tb-dc-comments","aria-label":"Comments from the book\'s people"});for(let c of t.comments)i.append(s("li",{class:"tb-dc-comment"},s("div",{class:"tb-dc-cmeta",text:`${c.name} \\xB7 ${qe(c.date)}`}),s("p",{class:"tb-dc-ctext",text:c.text})));n.append(s("div",{class:"tb-dc-chead",text:"Comments from the book\\u2019s people"}),i)}return n},we=t=>`\n${t} .tb-dc { margin-top: 0.4rem; }\n${t} .tb-dc p, ${t} .tb-dc-who, ${t} .tb-dc-cmeta { margin: 0.15rem 0; overflow-wrap: anywhere; }\n${t} .tb-dc-who, ${t} .tb-dc-cmeta, ${t} .tb-dc-chead { font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-dc-chead { margin-top: 0.6rem !important; font-weight: 700; }\n${t} .tb-dc-reason { margin: 0.4rem 0; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6); white-space: pre-line; overflow-wrap: anywhere; }\n${t} .tb-dc-none { color: var(--tb-muted, #6E6E73); font-style: italic; }\n${t} .tb-dc-label { font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; font-weight: 700; font-style: normal; color: var(--tb-muted, #6E6E73); }\n${t} .tb-dc-comments { list-style: none; margin: 0; padding: 0; }\n${t} .tb-dc-comment { margin: 0.35rem 0; padding: 0.35rem 0.75rem; border-radius: 6px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-dc-ctext { white-space: pre-line; }\n${t} .tb-hi-state.tb-hi-declined, ${t} .tb-bh-declined { border-style: dotted; text-decoration: line-through; text-decoration-thickness: 1px; }\n`;var Mn={author:"Author",editor:"Editor",contributor:"Contributor"},Fn=t=>{if(!t||!(t in Mn))return null;let e=document.createElement("span");return e.className="tb-role",e.dataset.role=t,e.textContent=Mn[t],e};var Bn="tb-history-style",Do=30,Oo=2e4,Po="a reader",wt=t=>{let e=new Date(/^\\d{4}-\\d{2}-\\d{2}$/.test(t)?`${t}T12:00:00Z`:t);return Number.isNaN(e.getTime())?t:e.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})};var kt=async(t,e)=>{let n=await fetch(t,{signal:e,headers:{Accept:"application/json"}}),o=null;try{o=await n.json()}catch{}if(!n.ok){let r=new Error(`HTTP ${n.status}`);throw r.userMessage=be(o),r}return o},ze=t=>`\n${t} .tb-rd { padding: 0.25rem 0; font-family: var(--tb-font-text, serif); font-size: 1rem; line-height: 1.6; color: var(--tb-ink, #2B2B2B); }\n${t} .tb-rd-bar { display: flex; justify-content: flex-end; padding: 0 0.5rem 0.25rem; }\n${t} .tb-rd-whole { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; font-weight: 600; cursor: pointer; }\n${t} .tb-rd-line { position: relative; padding: 0.15rem 0.75rem 0.15rem 3.6rem; }\n${t} .tb-rd-pnum { position: absolute; left: 0.5rem; top: 0.3rem; width: 2.9rem; overflow: hidden; color: var(--tb-muted, #6E6E73);\n  font-family: var(--tb-font-ui, sans-serif); font-size: 0.75rem; font-weight: 700; white-space: nowrap; }\n${t} .tb-rd-ctx { opacity: 0.6; }\n${t} .tb-rd-ctx .tb-rd-text { color: var(--tb-muted, #6E6E73); }\n${t} .tb-rd-gap { padding: 0 0.75rem 0 3.6rem; color: var(--tb-faint, #9B9BA1); line-height: 1.2; }\n${t} .tb-rd-text { min-width: 0; overflow-wrap: anywhere; }\n${t} .tb-rd-h1 .tb-rd-text { font-size: 1.5rem; font-weight: 700; line-height: 1.3; }\n${t} .tb-rd-h2 .tb-rd-text { font-size: 1.3rem; font-weight: 700; line-height: 1.3; }\n${t} .tb-rd-h3 .tb-rd-text { font-size: 1.15rem; font-weight: 700; }\n${t} :is(.tb-rd-h4, .tb-rd-h5, .tb-rd-h6) .tb-rd-text { font-weight: 700; }\n${t} :is(.tb-rd-li, .tb-rd-note) .tb-rd-text { padding-left: 1.4rem; text-indent: -1.4rem; }\n${t} .tb-rd-marker { display: inline-block; min-width: 1.4rem; text-indent: 0; color: var(--tb-muted, #6E6E73); }\n${t} .tb-rd-note { font-size: 0.9rem; }\n${t} .tb-rd-quote .tb-rd-text { padding-left: 0.8rem; border-left: 3px solid var(--tb-border, #E6E6E6); font-style: italic; }\n${t} .tb-rd-rule .tb-rd-text { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-rd-link { color: var(--tb-accent, #7C6CF0); }\n${t} .tb-rd code { font-family: var(--tb-font-mono, monospace); font-size: 0.88em; }\n/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */\n${t} :is(del, ins)::before, ${t} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n${t} del::before { content: " [removed: "; }\n${t} ins::before { content: " [added: "; }\n${t} :is(del, ins)::after { content: "] "; }\n${t} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-rd del, ${t} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }\n${t} .tb-rd ins, ${t} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }\n${t} .tb-hi-actions { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.45rem; }\n${t} .tb-hi-actions button, ${t} .tb-hi-actions a { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font: inherit; font-size: 0.85rem; font-weight: 600;\n  display: inline-flex; align-items: center; text-decoration: none; cursor: pointer; }\n${t} .tb-hi-actions button[aria-pressed="true"] { border-color: var(--tb-accent, #7C6CF0); color: var(--tb-accent, #7C6CF0); }\n${t} .tb-hi-diff { margin-top: 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; }\n`,_o=()=>{if(document.getElementById(Bn))return;let t=`#${qt}.tb-hi`,e=s("style",{id:Bn});e.textContent=`\n${t} .tb-hi-top { display: flex; align-items: center; gap: 0.75rem; min-height: var(--tb-header-h, 3.25rem);\n  padding: 0.4rem 1.25rem; box-sizing: border-box; border-bottom: 1px solid var(--tb-border, #E6E6E6);\n  background: var(--tb-bg, #FFFFFF); font-size: var(--tb-size-controls, 0.85rem); line-height: 1.3; }\n${t} .tb-hi-where { display: flex; align-items: baseline; gap: 0.6rem; flex: 1 1 auto; min-width: 0; overflow: hidden; }\n${t} .tb-hi-name { flex: none; font-weight: 700; font-size: 1rem; color: var(--tb-ink, #2B2B2B); white-space: nowrap; }\n${t} .tb-hi-page { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--tb-muted, #6E6E73); }\n${t} .tb-hi-page::before { content: "\\u203A"; margin-right: 0.4rem; color: var(--tb-faint, #9B9BA1); }\n${t} .tb-hi-btn { display: inline-flex; align-items: center; gap: 0.35rem; flex: none; min-height: 2.75rem; padding: 0.3rem 0.6rem;\n  border: 1px solid transparent; border-radius: 6px; background: none; color: var(--tb-muted, #6E6E73); font-weight: 600; }\n${t} .tb-hi-btn:hover { border-color: var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-ink, #2B2B2B); }\n${t} .tb-hi-x { font-size: 1.25rem; line-height: 1; }\n${t} .tb-ed-main { padding: 1.25rem 1.25rem 3rem; }\n${t} .tb-ed-inner { max-width: 46rem; }\n${t} .tb-hi-back { margin: 0 0 0.75rem -0.6rem; }\n${t} .tb-hi-head { margin: 0 0 0.5rem; font-family: var(--tb-font-text, serif); font-size: 1.25rem; font-weight: 600;\n  color: var(--tb-ink, #2B2B2B); overflow-wrap: anywhere; }\n${t} .tb-hi-step { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; margin: 0 0 0.75rem; }\n${t} .tb-hi-step > * { min-height: 2.75rem; }\n${t} .tb-hi-readv { margin: -0.5rem 0 0.5rem -0.6rem; }\n${t} .tb-hi-gh { color: var(--tb-accent, #7C6CF0); font-weight: 600; }\n${t} .tb-hi-notice { display: block; width: 100%; min-height: 2.75rem; margin: 0 0 0.9rem; padding: 0.55rem 0.8rem; text-align: left;\n  border: 1px solid var(--tb-border, #E6E6E6); border-left: 4px solid var(--tb-accent, #7C6CF0); border-radius: 6px;\n  background: var(--tb-accent-wash, #EEEBFD); color: var(--tb-ink, #2B2B2B); font: inherit; font-weight: 600; cursor: pointer; }\n${t} .tb-hi-notice::after { content: " \\u25B8"; color: var(--tb-muted, #6E6E73); }\n${t} .tb-hi-notice[aria-expanded="true"]::after { content: " \\u25BE"; }\n${t} .tb-hi-pending { margin: -0.4rem 0 1rem; }\n${t} .tb-hi-tabs { display: flex; flex-wrap: wrap; gap: 0.25rem; margin: 0 0 0.6rem; border-bottom: 1px solid var(--tb-border, #E6E6E6); }\n${t} [role="tab"] { min-height: 2.75rem; border: 0; border-bottom: 2px solid transparent; border-radius: 0; margin-bottom: -1px; padding: 0.4rem 0.75rem;\n  background: none; color: var(--tb-muted, #6E6E73); font: inherit; font-weight: 600; cursor: pointer; }\n${t} [role="tab"][aria-selected="true"] { border-bottom-color: var(--tb-accent, #7C6CF0); color: var(--tb-ink, #2B2B2B); }\n${t} .tb-hi-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; margin: 0.4rem 0; }\n${t} .tb-hi-cmp { min-height: 2.75rem; padding: 0.3rem 0.8rem; border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-accent, #7C6CF0); font: inherit; font-weight: 700; cursor: pointer; }\n${t} .tb-hi-minor { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 2.75rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-hi-minor input { width: 1.1rem; height: 1.1rem; margin: 0; }\n${t} .tb-hi-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-hi-list > li { border-bottom: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-hi-list > li[hidden] { display: none; }\n${t} .tb-hi-release { padding: 0.5rem 0.25rem; color: var(--tb-accent, #7C6CF0); font-size: 0.85rem; font-weight: 700; }\n${t} .tb-hi-empty { color: var(--tb-muted, #6E6E73); }\n${t} .tb-hi-entry { padding: 0.75rem 0.25rem; }\n${t} .tb-hi-msg { margin: 0; font-family: var(--tb-font-text, serif); font-size: 1.05rem; font-weight: 600; color: var(--tb-ink, #2B2B2B); overflow-wrap: anywhere; }\n${t} .tb-hi-meta { margin: 0.2rem 0 0; color: var(--tb-muted, #6E6E73); font-size: 0.85rem; }\n${t} .tb-hi-state { display: inline-block; margin-right: 0.4rem; padding: 0 0.4rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700;\n  letter-spacing: 0.02em; text-transform: uppercase; color: var(--tb-muted, #6E6E73); border: 1px solid var(--tb-border, #E6E6E6); }\n${ze(t)}\n${we(t)}\n@media (max-width: 768px) {\n  ${t} .tb-hi-top { padding-left: 0.75rem; padding-right: 0.75rem; }\n  ${t} .tb-ed-main { padding: 1rem 0.75rem 2rem; }\n  ${t} .tb-hi-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n}\n`,document.head.append(e)},jt=t=>{let e=s("span",{class:"tb-vrow-people"});return t.forEach((n,o)=>{o&&e.append(", ");let r=s("span",{class:"tb-person",text:n.who}),i=Fn(n.role);i&&r.append(" ",i),e.append(r)}),e},Uo=t=>s("span",{class:"tb-words"},s("span",{class:"tb-words-add",text:`+${t.added}`})," / ",s("span",{class:"tb-words-del",text:`\\u2212${t.removed}`})," words"),qo=(t,e,n)=>{let o=Fe(t),r=s("li",{class:"tb-vchange",...o&&n&&!n.has(o)?{id:o}:{}});o&&n?.add(o),r.append(s("span",{class:"tb-vchange-sum",text:t.summary})),t.who&&r.append(" ",jt([{who:t.who,role:t.role}])),r.append(" ",s("span",{class:"tb-vchange-date",text:wt(t.date)}));let i=Be(t,e);return i&&r.append(" ",s("a",{class:"tb-discussion",href:i,target:"_blank",rel:"noopener noreferrer",text:"discussion"})),r},zo=(t,e,n,o)=>{let r=s("span",{class:"tb-vrow-sum",text:t[0]?.summary??e});if(t.length<=1&&!Fe(t[0]??{}))return[r];let i=s("ol",{});for(let c of t)i.append(qo(c,n,o));return[r,s("details",{class:"tb-vrow-more"},s("summary",{text:t.length>1?`+${t.length-1} more`:"details"}),i)]},xe=null,In=()=>xe?.(),ve=t=>{if(xe||document.getElementById(qt))return;Pe(),_o();let e=document.body.style.overflow,n=null,o=0,r=/^https:\\/\\/github\\.com\\/([^/]+\\/[^/]+)\\//.exec(t.githubHref)?.[1]??"",i=s("div",{id:qt,class:"tb-hi",role:"dialog","aria-modal":"true","aria-labelledby":"tb-hi-title",tabindex:-1}),c=s("div",{class:"tb-hi-where",id:"tb-hi-title"},s("span",{class:"tb-hi-name",text:"Page history"}),t.title?s("span",{class:"tb-hi-page",text:t.title}):null),l=s("button",{type:"button",class:"tb-hi-btn","aria-label":"Close the history"},s("span",{class:"tb-hi-x","aria-hidden":"true",text:"\\xD7"}),s("span",{class:"tb-hi-label","aria-hidden":"true",text:"Close"})),a=s("div",{class:"tb-ed-main"}),d=s("div",{class:"tb-ed-inner"});a.append(d),i.append(s("div",{class:"tb-hi-top"},c,l),a);let u=f=>s("p",{class:"tb-ed-muted",role:"status",text:f}),p=(f,k)=>{let T=s("div",{class:"tb-ed-note",role:"alert"});return T.append(s("span",{text:`${f?.userMessage||k} `}),s("a",{class:"tb-hi-gh",href:t.githubHref,target:"_blank",rel:"noopener noreferrer",text:"See the history on GitHub \\u2197"})),T},b=()=>{n?.abort();let f=new AbortController;n=f;let k=setTimeout(()=>f.abort(),Oo);return{signal:f.signal,done:()=>clearTimeout(k),current:()=>n===f}},h=null,x=[],m=[],E=[],L="versions",H=!1,g=!1,y=null,w=f=>{try{let k=new URL(location.href);k.searchParams.delete("changes"),k.searchParams.delete("compare");for(let[T,P]of Object.entries(f??{}))k.searchParams.set(T,P);k.href!==location.href&&history.replaceState(history.state,"",k.href)}catch{}},C=()=>[...(h?.versions??[]).flatMap(f=>f.changes),...h?.waiting??[]],A=f=>s("li",{class:"tb-hi-entry"},s("p",{class:"tb-hi-msg",text:f.summary||Ht(f)}),s("p",{class:"tb-hi-meta"},s("span",{class:"tb-hi-state",text:Ht(f)}),jt([{who:f.who?.name??"A reader",role:yn(f,C())}]),` \\xB7 ${wt(f.date)} \\xB7 `,s("a",{class:"tb-discussion",href:f.url,target:"_blank",rel:"noopener noreferrer",text:"discussion"}))),N=f=>{let k=s("li",{class:"tb-hi-entry"});k.append(s("p",{class:"tb-hi-msg",text:f.summary}),s("p",{class:"tb-hi-meta"},s("span",{class:"tb-hi-state",text:"Accepted"}),...f.who?[jt([{who:f.who,role:f.role}])," \\xB7 "]:[],wt(f.date)));let T=Be(f,r);return T&&k.lastElementChild.append(" \\xB7 ",s("a",{class:"tb-discussion",href:T,target:"_blank",rel:"noopener noreferrer",text:"discussion"})),k},O=()=>{let f=h?.waiting.length??0,k=m.length;if(!f&&!k)return null;let T=[f?`${f} accepted change${f===1?"":"s"} will appear in the next publish`:"",k?`${k} suggestion${k===1?"":"s"} waiting for the authors`:""].filter(Boolean),P=s("button",{type:"button",class:"tb-hi-notice","aria-expanded":String(g),text:T.join(" \\xB7 ")}),D=s("ol",{class:"tb-hi-list tb-hi-pending",hidden:!g});for(let B of h?.waiting??[])D.append(N(B));for(let B of m)D.append(A(B));return P.addEventListener("click",()=>{g=!g,P.setAttribute("aria-expanded",String(g)),D.hidden=!g}),[P,D]},z=()=>h?.versions??[],X=f=>z().find(k=>k.id===f)??null,lt=f=>z()[z().indexOf(f)+1]??null,Q=(f,k)=>{o=a.scrollTop,d.textContent="";let T=z(),P=s("button",{type:"button",class:"tb-hi-btn tb-hi-back",text:"\\u2190 Page history"});P.addEventListener("click",()=>{n?.abort(),w(null),ct()});let[D,B]=f&&T.indexOf(f)<T.indexOf(k)?[k,f]:[f,k],at=!D||lt(B)===D,V=q=>{let et=T.indexOf(B)+q,rt=D?T.indexOf(D)+q:et+1;return et<0||et>=T.length?null:[T[rt]??null,T[et]]},tt=(q,et)=>{let rt=V(q),nt=s("button",{type:"button",class:"tb-hi-btn",text:et,disabled:!rt});return nt.addEventListener("click",()=>rt&&Q(rt[0],rt[1])),nt},K=s("h2",{class:"tb-hi-head",text:D?`Changes between ${wt(D.date)} and ${wt(B.date)}${B===T[0]?" (the current version)":""}`:`The first published version, ${wt(B.date)}`}),I=s("div",{class:"tb-hi-diff"},u("Loading what changed\\u2026")),_=s("a",{class:"tb-hi-btn",href:Ut(B.id),"data-router-ignore":"",text:"Read this version"});d.append(P,K,s("div",{class:"tb-hi-step"},tt(1,"\\u2190 Older change"),tt(-1,"Newer change \\u2192")),s("p",{class:"tb-hi-readv"},_),I),a.scrollTop=0,P.focus(),w(at?{changes:B.id}:{compare:`${D.id}..${B.id}`}),t.track(at?"page_changes_opened":"page_versions_compared");let U=b(),dt=Zt(h,B),vt=D?Zt(h,D):dt;kt(Jt(t.endpoint,{sha:B.sha,base:D?.sha??B.sha,path:dt,...vt!==dt?{bpath:vt}:{}}),U.signal).then(q=>{if(!U.current())return;let et=q,rt=typeof et.after=="string"?et.after:"";I.textContent="",I.append(ye(D&&typeof et.before=="string"?et.before:"",rt))}).catch(q=>{U.current()&&(I.textContent="",I.append(p(q,"What changed couldn\\u2019t be loaded just now.")))}).finally(U.done)},st=(f,k)=>{let T=s("input",{type:"radio",name:`tb-hi-${k}`,value:f.id,"aria-label":`${k==="from"?"Compare from":"Compare to"} the version of ${wt(f.date)}`});return T.checked=y?.[k]===f.id,T.addEventListener("change",()=>{y&&(y[k]=f.id)}),s("label",{class:"tb-vrow-radio"},T)},Ct=f=>{let k=s("li",{class:"tb-vrow",...f.minor?{"data-minor":""}:{}});k.hidden=!!f.minor&&!H;let T=s("button",{type:"button",text:"Changes"});return T.addEventListener("click",()=>Q(lt(f),f)),k.append(s("span",{class:"tb-vrow-pick"},st(f,"from"),st(f,"to")),s("span",{class:"tb-vrow-body"},s("span",{class:"tb-vrow-date",text:wt(f.date)}),...Me(f.changes).length?[jt(Me(f.changes))]:[],...zo(f.changes,wn(f),r),Uo(f),...f.minor?[s("span",{class:"tb-vrow-minor",text:"minor"})]:[],s("span",{class:"tb-vrow-act tb-hi-actions"},s("a",{href:Ut(f.id),"data-router-ignore":"",text:"Read"}),T))),k},ft=()=>{let f=s("button",{type:"button",class:"tb-hi-cmp",text:"Compare selected versions"});return f.addEventListener("click",()=>{let k=y&&X(y.from),T=y&&X(y.to);if(!k||!T||k===T){f.after(s("p",{class:"tb-ed-muted",role:"status",text:"Pick two different versions to compare."}));return}Q(k,T)}),f},ct=()=>{if(d.textContent="",!h)return;let f=O();f&&d.append(...f);let k=s("div",{class:"tb-hi-tabs",role:"tablist","aria-label":"Show"}),T=(I,_)=>{let U=s("button",{type:"button",role:"tab","aria-selected":String(L===I||I==="open"&&L==="declined"),text:_});return U.addEventListener("click",()=>{L=I,ct()}),U};if(k.append(T("versions","Versions"),T("open",`Suggestions${m.length+E.length?` (${m.length+E.length})`:""}`)),d.append(k),L!=="versions"){let I=s("div",{class:"tb-hi-bar",role:"group","aria-label":"Suggestions"});for(let[U,dt]of[["open",`Open (${m.length})`],["declined",`Declined (${E.length})`]]){let vt=s("button",{type:"button",class:"tb-hi-btn","aria-pressed":String(L===U),text:dt});vt.addEventListener("click",()=>{L=U,ct()}),I.append(vt)}let _=s("ol",{class:"tb-hi-list"});if(L==="open")for(let U of m)_.append(A(U));else for(let U of E)_.append(s("li",{class:"tb-hi-entry"},s("p",{class:"tb-hi-msg",text:U.summary||Ht(U)}),Qt(U,t.endpoint)));d.append(I,_.childElementCount?_:s("p",{class:"tb-hi-empty",text:L==="open"?"No suggestions are waiting for the authors.":"Nothing on this page has been declined."})),a.scrollTop=0;return}let P=z();if(!P.length){d.append(s("p",{class:"tb-hi-empty",text:"This page has no published versions yet."}));return}let D=P.filter(I=>H||!I.minor);y??(y={to:(D[0]??P[0]).id,from:(D[1]??D[0]??P[0]).id});let B=P.filter(I=>I.minor).length,at=s("label",{class:"tb-hi-minor"}),V=s("input",{type:"checkbox"});V.checked=H,at.append(V,`Show minor changes${B?` (${B})`:""}`);let tt=s("ol",{class:"tb-hi-list"});V.addEventListener("change",()=>{H=V.checked;for(let I of Array.from(tt.querySelectorAll(".tb-vrow[data-minor]")))I.hidden=!H});let K=[...x].sort((I,_)=>_.date.localeCompare(I.date));for(let I of P){for(;K.length&&K[0].date>=I.date;){let _=K.shift();tt.append(s("li",{class:"tb-hi-release",role:"separator",text:`${fn(_.tag)} \\xB7 ${wt(_.date)}`}))}tt.append(Ct(I))}d.append(s("div",{class:"tb-hi-bar"},ft(),at),tt,...P.length>1?[s("div",{class:"tb-hi-bar"},ft())]:[]),a.scrollTop=o},bt=f=>{if(f.key==="Escape"){f.preventDefault(),Y();return}if(f.key!=="Tab")return;let k=Array.from(i.querySelectorAll("a[href], button, input, summary, [tabindex]")).filter(P=>!P.disabled&&P.tabIndex>=0&&!P.closest("[hidden]"));if(!k.length)return;let T=k.indexOf(document.activeElement);(f.shiftKey?T<=0:T===-1||T===k.length-1)&&(f.preventDefault(),k[f.shiftKey?k.length-1:0].focus())},Y=()=>{xe=null,n?.abort(),w(null),document.removeEventListener("keydown",bt,!0),i.remove(),document.body.style.overflow=e,t.trigger.isConnected&&t.trigger.focus()};l.addEventListener("click",Y),document.addEventListener("keydown",bt,!0),xe=Y,document.body.style.overflow="hidden",document.body.append(i),l.focus(),t.track("page_history_opened"),d.append(u("Loading this page\\u2019s history\\u2026"));let j=b(),xt=_t(t.endpoint,t.path,{declined:"1"}),$t=xt?kt(xt,j.signal).then(f=>{let k=f;return{items:(k?.items??[]).filter(T=>T&&typeof T.url=="string"),declined:Array.isArray(k?.declined)?Vt(k.declined):null}}).catch(()=>({items:[],declined:null})):Promise.resolve({items:[],declined:null});(t.bookHistoryUrl?kt(t.bookHistoryUrl,j.signal):Promise.reject(new Error("no history"))).then(async f=>{let k=Pt(f),T=k?.pages.find(_=>_.source===t.path);if(!k||!T)throw new Error("not in the book\'s history");h=T,x=k.releases;let P=C().filter(_=>_.who===Po&&_.sha),D=[...new Set(P.map(_=>_.sha))].slice(0,Do),B=D.length?kt(Jt(t.endpoint,{shas:D.join(",")}),j.signal).then(_=>_?.names??{}).catch(()=>({})):Promise.resolve({}),[at,V]=await Promise.all([B,$t]);for(let _ of P){let U=at[_.sha];typeof U=="string"&&U.trim()&&(_.who=U.trim().slice(0,80))}if(m=V.items,E=V.declined??Vt(k.declined).filter(_=>_.files?.includes(t.path)),!j.current())return;let tt=t.start,K=tt?.compare?.map(X),I=tt?.changes?X(tt.changes):null;K?.[0]&&K[1]?Q(K[0],K[1]):I?Q(lt(I),I):ct()}).catch(f=>{j.current()&&(d.textContent="",d.append(p(f,"This page\\u2019s history couldn\\u2019t be loaded just now.")))}).finally(j.done)};var Rn="tb-bh-style",Dn=["page","person","state","month"],On=["January","February","March","April","May","June","July","August","September","October","November","December"],je=t=>t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"x",jo=t=>{let e=new URLSearchParams(t),n={minor:e.get("minor")==="1"};for(let o of Dn){let r=e.get(o);r&&/^[a-z0-9-]{1,120}$/.test(r)&&(n[o]=r)}return n},Ko=(t,e)=>(!t.page||e.page===t.page)&&(!t.person||(e.person??"").split(" ").includes(t.person))&&(!t.state||e.state===t.state)&&(!t.month||e.month===t.month),Nn=t=>{let[e,n,o]=t.split("-").map(Number);return e&&n&&o?`${o} ${On[n-1]} ${e}`:t},Pn=async(t,e,n)=>{if(t.dataset.tbWired)return;t.dataset.tbWired="1",t.classList.add("tb-rc-js"),document.getElementById(Rn)||document.head.append(s("style",{id:Rn,text:ze(".tb-rc")+we(".tb-rc")}));let o=t.querySelector("#tb-rc-minor"),r=s("p",{class:"tb-rc-active",role:"status"});t.querySelector(".tb-rc-filters")?.after(r);let i=()=>Array.from(t.querySelectorAll(".tb-vrow")),c=(g,y)=>g==="state"?Ie[y]??y:g==="month"?`${On[Number(y.slice(5))-1]} ${y.slice(0,4)}`:t.querySelector(`.tb-rc-f a[href^="?${g}=${y}#"]`)?.textContent??y,l=()=>{let g=jo(location.search);o&&o.checked!==g.minor&&(o.checked=g.minor);for(let w of i()){let C=w.closest(".tb-rc-month")?.id.slice(2)??"";w.hidden=!Ko(g,{...w.dataset,month:C})||w.hasAttribute("data-minor")&&!g.minor}for(let w of Array.from(t.querySelectorAll(".tb-rc-day, .tb-rc-month"))){let C=w.querySelector(".tb-vrow:not([hidden])"),A=w.querySelector(".tb-rc-release");w.hidden=!C&&!(A&&!g.page&&!g.person&&!g.state)}r.textContent="";let y=Dn.filter(w=>g[w]);if(!y.length)return void(r.hidden=!0);r.hidden=!1,r.append("Showing only: "),y.forEach((w,C)=>{C&&r.append(" \\xB7 ");let A=new URLSearchParams(location.search);A.delete(w),r.append(s("strong",{text:c(w,g[w])})," ",s("a",{href:`?${A}`,class:"tb-rc-off","data-tb-filter":"","aria-label":`Stop showing only ${c(w,g[w])}`,text:"\\xD7"}))}),r.append(" \\xB7 ",s("a",{href:"?",class:"tb-rc-off","data-tb-filter":"",text:"Show everything"}))},a=g=>{let y=new URLSearchParams(g.split("#")[0].replace(/^\\?/,"")),w=[...y.keys()].length?new URLSearchParams(location.search):new URLSearchParams;for(let[A,N]of y)w.set(A,N);let C=new URL(location.href);C.search=w.toString(),C.hash="",history.pushState(history.state,"",C.href),l(),t.scrollIntoView({block:"start"})};document.addEventListener("click",g=>{let y=g.target?.closest?.("a");if(!y||g.button!==0||g.metaKey||g.ctrlKey||g.shiftKey||g.altKey)return;let w=y.getAttribute("href")??"";if(y.matches(".tb-activity-month, .tb-rc-f a, .tb-rc-on a, [data-tb-filter]")&&(w.startsWith("?")||w===""))if(g.preventDefault(),y.closest("details")?.removeAttribute("open"),y.hasAttribute("data-tb-filter")){let A=new URL(location.href);A.search=w.replace(/^\\?/,""),A.hash="",history.pushState(history.state,"",A.href),l()}else a(w)}),o?.addEventListener("change",()=>{let g=new URL(location.href);o.checked?g.searchParams.set("minor","1"):g.searchParams.delete("minor"),history.replaceState(history.state,"",g.href),l()}),window.addEventListener("popstate",l),l();let d=new AbortController;setTimeout(()=>d.abort(),2e4);let u=Pt(await kt(e,d.signal).catch(()=>null)),p=new Map((u?.pages??[]).map(g=>[g.source,g])),b=g=>g?.map(y=>p.get(y)).find(Boolean),h=[],x=null;n&&await kt(_t(n,"",{declined:"1"}),d.signal).then(g=>{let y=g;h=(y?.items??[]).filter(w=>w&&typeof w.url=="string"),Array.isArray(y?.declined)&&(x=Vt(y.declined))}).catch(()=>{});let m=(g,y)=>{let w=g.slice(0,10),C=w.slice(0,7),A=t.querySelector(`#m-${C}`);if(!A){A=s("section",{class:"tb-rc-month",id:`m-${C}`},s("h2",{class:"tb-rc-mhead",text:c("month",C)}));let O=Array.from(t.querySelectorAll(".tb-rc-month")).find(z=>z.id.slice(2)<C);O?O.before(A):t.append(A)}let N=Array.from(A.querySelectorAll(".tb-rc-day")).find(O=>O.dataset.day===w||O.querySelector("h3")?.textContent===Nn(w));if(!N){N=s("div",{class:"tb-rc-day","data-day":w},s("h3",{text:Nn(w)}),s("ol"));let O=Array.from(A.querySelectorAll(".tb-rc-day")).find(z=>(z.dataset.day??"")<w&&z.dataset.day);O?O.before(N):A.append(N)}N.querySelector("ol").prepend(y)},E=g=>{let y=s("li",{class:"tb-vrow",id:g.id,"data-state":g.state,"data-page":g.page?je(g.page.source.replace(/\\.md$/i,"")):"","data-person":je(g.who)});return g.page&&y.append(s("a",{class:"tb-vrow-page",href:g.page.path,text:g.page.title})),y.append(jt([{who:g.who,role:"contributor"}]),s("span",{class:"tb-vrow-sum",text:g.summary}),s("span",{class:"tb-vrow-state",text:g.kind})),g.url&&y.append(s("a",{class:"tb-discussion",href:g.url,target:"_blank",rel:"noopener noreferrer",text:"discussion"})),g.note&&y.append(s("p",{class:"tb-rc-note",text:g.note})),y};for(let g of h){let y=Nt(g.kind,g.number);document.getElementById(y)||m(g.date,E({id:y,state:"suggestions",page:b(g.files),who:g.who?.name??"A reader",summary:g.summary||Ht(g),kind:Ht(g),url:g.url}))}for(let g of x??[]){let y=Nt(g.kind,g.number),w=document.getElementById(y);if(w?.dataset.state==="declined"){w.querySelector(".tb-dc")?.replaceWith(Qt(g,n));continue}if(w)continue;let C=E({id:y,state:"declined",page:b(g.files),who:g.who?.name??"A reader",summary:g.summary||Ht(g),kind:"Declined"});C.append(Qt(g,n)),m(g.date,C)}let L=t.querySelector(".tb-rc-f:nth-of-type(2) ul");if(L)for(let g of h){let y=g.who?.name??"A reader",w=je(y);L.querySelector(`a[href^="?person=${w}#"]`)||L.append(s("li",{},s("a",{href:`?person=${w}#f-person-${w}`,text:y})))}l();let H=async()=>{let g=/^#((?:issue|pr)-(\\d+))$/.exec(location.hash);if(!g)return;let y=g[1];if(!document.getElementById(y)&&n){let A=new URL(n,location.href);A.searchParams.set("mode","item"),A.searchParams.set("number",g[2]);let N=await kt(A.toString(),AbortSignal.timeout(15e3)).catch(()=>null);if(N&&N.number===Number(g[2])&&Nt(N.kind,N.number)===y){let O=xn(N);m(String((O==="suggestions"?N.created:N.closed)??N.created),E({id:y,state:O,page:b(N.files),who:N.who?.name??"A reader",summary:N.summary||Ht(N),kind:Ie[O],url:N.url,note:O==="waiting"?"The authors accepted this. It shows as published once the book is next published.":O==="declined"?"The authors declined this.":void 0}))}}let w=document.getElementById(y);if(!w)return;if(w.closest("[hidden]")||w.closest(".tb-vrow[data-minor]")){let A=new URL(location.href);A.search=w.closest(".tb-vrow[data-minor]")?"minor=1":"",history.replaceState(history.state,"",A.href),l()}let C=w.closest("details");C&&(C.open=!0),w.classList.add("tb-follow-hit"),setTimeout(()=>w.classList.remove("tb-follow-hit"),2500),w.tabIndex=-1,w.scrollIntoView({block:"center"}),w.focus({preventScroll:!0})};window.addEventListener("hashchange",()=>{H()}),await H()};var Ke="tb-old-version",We="tb-version-banner",Ge=t=>new URLSearchParams(t).get("version")?.trim()??"",Wo=/^(?:[\\d.]+\\s+)?(?:references|reference list|bibliography|works cited|literature cited)\\s*:?$/i,Go=t=>{let e=0,n=0;for(let o of Array.from(t.children)){let r=/^H[1-6]$/.test(o.tagName)?o:o.classList.contains("markdown-heading")?o.querySelector("h1,h2,h3,h4,h5,h6"):null;if(r){let i=Number(r.tagName[1]);n&&i<=n&&(n=0),Wo.test((r.textContent??"").replace(/\\s+/g," ").trim())&&(n=i);continue}o.tagName!=="P"||n||!(o.textContent??"").trim()||(e++,o.dataset.pnum=String(e),o.id||(o.id=`p${e}`))}return e},Ee=()=>{document.documentElement.classList.remove(Ke),document.getElementById(We)?.remove()},_n=async t=>{let e=Ge(location.search);if(!e)return Ee();let n=document.querySelector("article");if(!n||document.getElementById(We))return;document.documentElement.classList.add(Ke);let o=location.pathname,r=(u,p,b="")=>s("a",{href:u,class:b,"data-router-ignore":"",text:p}),i=s("div",{id:We,class:"tb-version-banner",role:"region","aria-label":"An old version"}),c=s("p",{class:"tb-version-say",text:"Loading this version\\u2026"}),l=s("p",{class:"tb-version-nav"});i.append(c,l),n.before(i);let a=Array.from(n.childNodes);for(let u of a)u.remove();let d=u=>{c.textContent=u,l.textContent="",l.append(r(o,"Back to current version")),n.replaceChildren(...a),document.documentElement.classList.remove(Ke)};try{let u=AbortSignal.timeout(2e4),b=Pt(await kt(t.bookHistoryUrl,u))?.pages.find(A=>A.source===t.path),h=b?.versions??[],x=h.findIndex(A=>A.id===e);if(!b||x<0)return d("That version isn\\u2019t in this page\\u2019s history.");let m=h[x],E=h[x-1],L=h[x+1];c.textContent="",c.append("You are reading this page as it was on ",s("strong",{text:wt(m.date)}),x===0?" (the current version)":"");let H=()=>s("span",{class:"tb-version-sep","aria-hidden":"true",text:" \\xB7 "});l.append(L?r(Ut(L.id),"\\u2190 Older"):s("span",{class:"tb-version-off",text:"\\u2190 Older"}),H(),E?r(Ut(E.id),"Newer \\u2192"):s("span",{class:"tb-version-off",text:"Newer \\u2192"}),H(),r(`?changes=${encodeURIComponent(m.id)}`,"Show changes"),H(),r(o,"Back to current version","tb-version-back"));let g=await kt(Jt(t.endpoint,{mode:"version",sha:m.sha,path:Zt(b,m)}),u),y=typeof g?.html=="string"?g.html:"",w=y?_e(y):null;if(!w)return d("The page wasn\\u2019t there in that version.");let C=s("div",{class:"tb-version-text"});C.append(...Array.from(w.childNodes)),Go(C),n.replaceChildren(C),t.track("page_version_read")}catch(u){d(u?.userMessage||"This version couldn\\u2019t be loaded just now.")}};var qn={"CC-BY-4.0":{name:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/"},"CC-BY-SA-4.0":{name:"CC BY-SA 4.0",url:"https://creativecommons.org/licenses/by-sa/4.0/"},"CC-BY-NC-4.0":{name:"CC BY-NC 4.0",url:"https://creativecommons.org/licenses/by-nc/4.0/"},"CC-BY-NC-SA-4.0":{name:"CC BY-NC-SA 4.0",url:"https://creativecommons.org/licenses/by-nc-sa/4.0/"},"CC0-1.0":{name:"CC0 1.0",url:"https://creativecommons.org/publicdomain/zero/1.0/"}},zn=t=>t.split(/\\s*(?:,|&|\\band\\b)\\s*/).map(e=>e.trim()).filter(Boolean),Yo=t=>{let e=t.split(/\\s+/).filter(Boolean);return e.length<2?t:`${e.pop()}, ${e.map(o=>`${o.charAt(0).toUpperCase()}.`).join(" ")}`},Vo=t=>t.length<=1?t[0]??"":t.length===2?`${t[0]}, & ${t[1]}`:`${t.slice(0,-1).join(", ")}, & ${t.at(-1)}`,Un=t=>/[.?!]$/.test(t)?t:`${t}.`,jn=t=>{let e=Vo(zn(t.authors).map(Yo)),n=t.accessed.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),o=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",r=[],i=o?[{text:`${Un(o)} `},...t.bookTitle?[{text:"In "},{text:t.bookTitle,italic:!0},{text:". "}]:[]]:t.bookTitle?[{text:t.bookTitle,italic:!0},{text:". "}]:[];if(e)r.push({text:`${Un(e)} (n.d.). `},...i);else if(i.length){let[c,...l]=i;r.push({...c,text:c.text.replace(/ $/,"")},{text:" (n.d.). "},...l)}else r.push({text:"(n.d.). "});return r.push({text:`Retrieved ${n}, from ${t.url}`}),r},Je=t=>{let e=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",n=qn[t.licence],o=[{text:`\\u201C${e||t.bookTitle||t.url}\\u201D`}];return t.authors&&o.push({text:` by ${zn(t.authors).join(", ")}`}),e&&t.bookTitle&&o.push({text:", from "},{text:t.bookTitle,italic:!0}),o.push({text:`, ${t.url}`}),n?o.push({text:`, is licensed under ${n.name} (${n.url})`}):t.licence&&o.push({text:`, is licensed under ${t.licence}`}),o.push({text:"."}),o},Ze=t=>t.map(e=>e.text).join(""),Xe=t=>qn[t]?.name??t,ke=[["apa","APA 7"],["chicago","Chicago"],["mla","MLA"],["harvard","Harvard"]],Kn=t=>{try{let e=JSON.parse(t.getElementById("tb-cite")?.textContent??"");return e&&e.version===1&&e.book?.URL&&e.styles?.book?e:null}catch{return null}},Jo=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function Wn(t,e,n,o=0){let r=e!=="book"&&t.chapter&&t.styles.chapter,i=r?t.chapter:t.book,c=r?t.styles.chapter:t.styles.book,l=e==="paragraph"&&r?o:0,a=l?`${i.URL}#p${l}`:i.URL,d=Jo(n),u=n.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),p={};for(let[h]of ke)p[h]=(c[h]??[]).map(x=>({...x,text:x.text.replaceAll("{accessed-us}",u).replaceAll("{accessed}",d).replace(i.URL,l?`${a} (para. ${l})`:a)}));return{item:{...i,id:a,URL:a,accessed:{"date-parts":[[n.getFullYear(),n.getMonth()+1,n.getDate()]]},...l?{note:`para. ${l}`}:{}},styles:p}}var Gn=t=>{let e=n=>n.literal??[n.given,n.family].filter(Boolean).join(" ");return t.author?.length?t.author.map(e).join(", "):t.editor?.length?`${t.editor.map(e).join(", ")} (${t.editor.length>1?"eds.":"ed."})`:""},te=t=>t?.["date-parts"]?.[0]??[],Bt=t=>String(t??"").padStart(2,"0"),Ve=t=>t.literal?t.literal:[t.family,t.given].filter(Boolean).join(", "),Zo=t=>{let e=i=>i.normalize("NFKD").replace(/[^A-Za-z0-9]/g,""),n=t.author?.[0]??t.editor?.[0],o=e(n?.family??n?.literal??""),r=e((t.title.match(/[\\p{L}\\p{N}]+/gu)??[]).find(i=>i.length>3)??"");return`${o}${te(t.issued)[0]??""}${r}`.toLowerCase()||"citation"},Xo={chapter:"incollection",book:"book",report:"techreport"},Ye=t=>t.replace(/\\\\/g,"\\\\textbackslash{}").replace(/([{}&%$#_])/g,"\\\\$1").replace(/~/g,"\\\\textasciitilde{}").replace(/\\^/g,"\\\\textasciicircum{}");function Yn(t){let[e,n,o]=te(t.issued),[r,i,c]=te(t.accessed),l=p=>p?Ye(p):void 0,a=p=>p?.map(b=>b.literal?`{${Ye(b.literal)}}`:Ye(Ve(b))).join(" and "),u=[["author",a(t.author)],["editor",a(t.editor)],["title",l(t.title)],["booktitle",t.type==="chapter"?l(t["container-title"]):void 0],[t.type==="report"?"institution":"publisher",l(t.publisher)],["year",e?String(e):void 0],["date",e&&n&&o?`${e}-${Bt(n)}-${Bt(o)}`:void 0],["url",t.URL],["urldate",r?`${r}-${Bt(i)}-${Bt(c)}`:void 0],["doi",t.DOI],["language",l(t.language)],["note",l(t.note)],["keywords",l(t.keyword)],["abstract",l(t.abstract)]].filter(([,p])=>p).map(([p,b])=>`  ${p} = {${b}}`).join(`,\n`);return`@${Xo[t.type]??"misc"}{${Zo(t)},\n${u}\n}\n`}var Qo={chapter:"CHAP",book:"BOOK",report:"RPRT"};function Vn(t){let[e,n,o]=te(t.issued),[r,i,c]=te(t.accessed);return[["TY",Qo[t.type]??"GEN"],["TI",t.title],...(t.author??[]).map(a=>["AU",Ve(a)]),...(t.editor??[]).map(a=>["ED",Ve(a)]),["T2",t["container-title"]],["PB",t.publisher],["PY",e?String(e):void 0],["DA",e?`${e}/${Bt(n)}/${Bt(o)}`:void 0],["UR",t.URL],["Y2",r?`${r}/${Bt(i)}/${Bt(c)}`:void 0],["DO",t.DOI],["LA",t.language],["AB",t.abstract],...(t.keyword??"").split(/,\\s*/).filter(Boolean).map(a=>["KW",a]),["N1",t.note]].filter(([,a])=>a).map(([a,d])=>`${a}  - ${d.replace(/\\s+/g," ")}`).concat("ER  - ","").join(`\\r\n`)}var Jn=t=>JSON.stringify([t],null,2)+`\n`;var ht=(t,e)=>{try{let n=window.tbTrack;typeof n=="function"&&(e?n(t,e):n(t))}catch{}},tr=()=>{try{let t=JSON.parse(sessionStorage.getItem("tb-gh-identity")??"null");return!t||typeof t.token!="string"||typeof t.login!="string"||typeof t.at!="number"||Date.now()-t.at>480*60*1e3?null:{token:t.token,login:t.login,name:typeof t.name=="string"?t.name:""}}catch{return null}},ee=(()=>{try{let t="tb-suggest-overlay",e="tb-suggest-style",n="tb-suggest-title",c=m=>{let E=m?.userMessage,L=typeof E=="string"?E.trim():"";return L?L.slice(0,200):null},l=()=>{if(document.getElementById(e))return;let m=document.createElement("style");m.id=e,m.textContent=`\n#${t} { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: flex-start;\n  justify-content: center; padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45);\n  font-family: var(--tb-font-ui, sans-serif); font-size: var(--tb-size-controls, 0.85rem);\n  line-height: 1.5; color: var(--tb-ink, #2B2B2B); }\n#${t} [hidden] { display: none !important; }\n#${t} .tb-sg-dialog { width: 100%; max-width: 34rem; padding: 1.5rem 1.5rem 1.25rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 12px; background: var(--tb-bg, #FFFFFF);\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n#${t} .tb-sg-head { display: flex; align-items: baseline; justify-content: space-between;\n  gap: 1rem; margin-bottom: 0.75rem; }\n#${t} h2 { margin: 0; font-family: var(--tb-font-ui, sans-serif); font-size: 1.15rem;\n  font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-intro { margin: 0 0 1rem; color: var(--tb-muted, #6E6E73); }\n#${t} .tb-sg-quote { margin: 0 0 1rem; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6);\n  color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-text, serif); }\n#${t} .tb-sg-field { margin-bottom: 0.9rem; }\n#${t} label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n#${t} .tb-sg-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n#${t} input:not([type="checkbox"]), #${t} textarea { display: block; width: 100%; box-sizing: border-box;\n  padding: 0.45rem 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: inherit;\n  font-size: 1rem; /* >=16px equivalent: stops iOS zooming on focus */ line-height: 1.45; }\n#${t} textarea { resize: vertical; min-height: 6rem; }\n#${t} input:focus-visible, #${t} textarea:focus-visible,\n#${t} button:focus-visible, #${t} a:focus-visible {\n  outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n#${t} input[readonly] { background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-muted, #6E6E73);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.9rem; }\n#${t} [aria-invalid="true"] { border-color: #B3261E; }\n#${t} .tb-sg-err { margin: 0.25rem 0 0; min-height: 0; color: #B3261E; }\n#${t} .tb-sg-count { margin: 0.25rem 0 0; color: var(--tb-muted, #6E6E73); }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n#${t} .tb-sg-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n#${t} input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n/* Honeypot: clipped the screen-reader-only way, NOT display:none. Bots skip\n   display:none fields; this one only works if it looks fillable. */\n#${t} .tb-sg-hp { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;\n  overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }\n#${t} .tb-sg-actions { display: flex; align-items: center; gap: 0.75rem; margin-top: 1.1rem; }\n#${t} button.tb-sg-btn { font: inherit; font-weight: 600; padding: 0.45rem 1.1rem;\n  border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 999px; background: var(--tb-accent, #7C6CF0);\n  color: var(--tb-on-accent, #FFFFFF); cursor: pointer; }\n#${t} button.tb-sg-btn:hover:not(:disabled) { background: var(--tb-accent-hover, #6A57E0);\n  border-color: var(--tb-accent-hover, #6A57E0); }\n#${t} button.tb-sg-btn:disabled { opacity: 0.6; cursor: default; }\n#${t} button.tb-sg-quiet { font: inherit; padding: 0.45rem 0.6rem; border: 0; background: none;\n  color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-quiet:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} button.tb-sg-close { font: inherit; font-size: 1.25rem; line-height: 1; padding: 0.15rem 0.35rem;\n  border: 0; background: none; color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-close:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-pane:focus { outline: none; }\n#${t} .tb-sg-pane-title { margin: 0 0 0.5rem; font-size: 1.05rem; font-weight: 600; }\n#${t} .tb-sg-pane p { margin: 0 0 0.75rem; }\n#${t} .tb-sg-pane a { color: var(--tb-accent, #7C6CF0); }\n@media (max-width: 768px) {\n  #${t} { padding: 0; align-items: stretch; }\n  #${t} .tb-sg-dialog { max-width: none; min-height: 100%; border: 0; border-radius: 0; }\n}\n@media print { #${t} { display: none !important; } }\n`,document.head.appendChild(m)},a=(m,E,L,H=!1)=>{let g=document.createElement("div");g.className="tb-sg-field";let y=document.createElement("label");if(y.setAttribute("for",m),y.textContent=E,H){let C=document.createElement("span");C.className="tb-sg-opt",C.textContent=" (optional)",y.append(C)}let w=document.createElement("p");return w.className="tb-sg-err",w.id=m+"-err",L.id=m,!H&&!L.readOnly&&(L.required=!0),g.append(y,L,w),{wrap:g,control:L,err:w,hintId:null}},d=m=>{let E=[];m.err.textContent&&E.push(m.err.id),m.hintId&&E.push(m.hintId),E.length?m.control.setAttribute("aria-describedby",E.join(" ")):m.control.removeAttribute("aria-describedby")},u=(m,E)=>{m.control.setAttribute("aria-invalid","true"),m.err.textContent=E,d(m)},p=m=>{m.control.hasAttribute("aria-invalid")&&(m.control.removeAttribute("aria-invalid"),m.err.textContent="",d(m))},b=null,h=(m,E,L,H,g)=>{if(b)return;let y=g==="note"&&!!H;l();let w=L,C=document.body.style.overflow,A=null,N=!1,O=document.createElement("div");O.id=t;let z=document.createElement("div");z.className="tb-sg-dialog",z.tabIndex=-1,z.setAttribute("role","dialog"),z.setAttribute("aria-modal","true"),z.setAttribute("aria-labelledby",n);let X=document.createElement("div");X.className="tb-sg-head";let lt=document.createElement("h2");lt.id=n,lt.textContent=H?`Note to the authors about \\xB6${H.paragraph}`:"Suggest an edit";let Q=document.createElement("button");Q.type="button",Q.className="tb-sg-close",Q.textContent="\\xD7",Q.setAttribute("aria-label",y?"Close note form":"Close suggestion form"),X.append(lt,Q);let st=document.createElement("form");st.noValidate=!0;let Ct=document.createElement("p");Ct.className="tb-sg-intro",Ct.textContent=H?"Your note goes to the authors as an issue on the book\'s repository, with a link to this paragraph.":"Spotted something to fix or improve? Describe the change and it goes to the maintainers as an issue.";let ft=document.createElement("blockquote");ft.className="tb-sg-quote",ft.textContent=y?H.text??H.quote:H?.quote??"";let ct=y?"":H?.text??"";ft.hidden=!ft.textContent||!!ct;let bt=tr(),Y=document.createElement("input");Y.type="text",Y.name="name",Y.autocomplete="name";let j=a("tb-sg-name","Your name",Y),xt=document.createElement("p");if(xt.className="tb-sg-count",xt.id="tb-sg-credit",xt.textContent=y?"If the authors act on your note, you\'ll be credited by this name.":"If the authors accept your suggestion, you\'ll be credited by this name.",j.wrap.append(xt),j.hintId=xt.id,d(j),bt){Y.value=bt.name||bt.login;let F=document.createElement("p");F.className="tb-sg-count",F.id="tb-sg-who",F.textContent=`Signed in as @${bt.login}: GitHub tells you when the authors answer.`,j.wrap.append(F),j.hintId=`${xt.id} ${F.id}`,d(j)}let $t=document.createElement("input");$t.type="text",$t.name="path",$t.readOnly=!0,$t.value=E;let f=a("tb-sg-path","Page you are editing",$t),k=document.createElement("textarea");k.name="suggestion",k.rows=6,k.maxLength=5e3,k.value=ct;let T=a("tb-sg-suggestion","Your suggested change",k),P=document.createElement("p");P.className="tb-sg-count",P.id="tb-sg-count",T.hintId=P.id;let D=()=>{let F=5e3-k.value.length;P.textContent=F+" character"+(F===1?"":"s")+" remaining"};D(),d(T),k.addEventListener("input",()=>{D(),p(T)}),T.wrap.append(P);let B=document.createElement("textarea");B.name="reasoning",B.rows=3;let at=y?a("tb-sg-reasoning","Your comment",B):a("tb-sg-reasoning","Comment",B,!0);y&&(B.rows=6,B.maxLength=5e3,B.addEventListener("input",()=>p(at))),j.control.addEventListener("input",()=>p(j));let V=document.createElement("div");V.className="tb-sg-hp",V.setAttribute("aria-hidden","true");let tt=document.createElement("label");tt.setAttribute("for","tb-sg-website"),tt.textContent="Leave this field empty";let K=document.createElement("input");K.type="text",K.name="website",K.id="tb-sg-website",K.tabIndex=-1,K.autocomplete="off",K.setAttribute("aria-hidden","true"),V.append(tt,K);let I=document.createElement("div");I.className="tb-sg-field tb-sg-urgent";let _=document.createElement("label"),U=document.createElement("input");U.type="checkbox",U.id="tb-sg-urgent",U.setAttribute("aria-describedby","tb-sg-urgent-hint"),_.append(U,"This is urgent");let dt=document.createElement("p");dt.className="tb-sg-count",dt.id="tb-sg-urgent-hint",dt.textContent="For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary.",I.append(_,dt);let vt=document.createElement("div");vt.className="tb-sg-actions";let q=document.createElement("button");q.type="submit",q.className="tb-sg-btn";let et=y?"Send comment":"Send suggestion";q.textContent=et;let rt=document.createElement("button");rt.type="button",rt.className="tb-sg-quiet",rt.textContent="Cancel",vt.append(q,rt);let nt=()=>k.value.replace(/\\s+/g," ").trim()===ct.replace(/\\s+/g," ").trim(),It=()=>(y||nt())&&!B.value.trim(),Tt=document.createElement("p");Tt.className="tb-sg-count",Tt.id="tb-sg-why-not",Tt.textContent=y?"Write your comment to send.":ct?"Change the text above, or add a comment, to send.":"Describe the change, or add a comment, to send.",q.setAttribute("aria-describedby",Tt.id);let Dt=()=>{Tt.hidden=!It(),N||(q.disabled=It())};k.addEventListener("input",Dt),B.addEventListener("input",Dt);let Kt=document.querySelector(".tb-page-controls")?.dataset.privacy,Lt=document.createElement("p");if(Lt.className="tb-sg-count tb-sg-published",Lt.append("Your name and text are published openly, under the book\'s licence. "),Kt){let F=document.createElement("a");F.href=Kt,F.textContent="How contributions are handled",Lt.append(F)}st.append(Ct,ft,j.wrap,f.wrap,...y?[]:[T.wrap],at.wrap,I,V,Tt,...Kt?[Lt]:[],vt),Dt();let it=document.createElement("div");it.className="tb-sg-pane",it.tabIndex=-1,it.hidden=!0,z.append(X,st,it),O.append(z);let Wt=()=>{it.hidden=!0,st.hidden=!1,k.focus()},Ot=(F,J,ot,Et=!1)=>{if(!O.isConnected)return;it.textContent="";let Mt=document.createElement("p");Mt.className="tb-sg-pane-title",Mt.textContent=F;let ut=document.createElement("p");ut.textContent=J,it.append(Mt,ut);let pt=de(ot,location.origin);if(pt){let gt=document.createElement("a");gt.href=pt,gt.textContent=pt;let Ft=document.createElement("p");Ft.className="tb-sg-follow",Ft.append("Follow your suggestion: ",gt),it.append(Ft)}if(ot){let gt=document.createElement("a");gt.href=ot,gt.target="_blank",gt.rel="noopener",gt.textContent="View your suggestion on GitHub";let Ft=document.createElement("p");Ft.append(gt),it.append(Ft)}let yt=document.createElement("button");yt.type="button",yt.className=Et?"tb-sg-btn":"tb-sg-quiet",yt.textContent=Et?"Back to my suggestion":"Close",yt.addEventListener("click",Et?Wt:()=>b?.()),it.append(yt),st.hidden=!0,it.hidden=!1,it.focus()},St=()=>Array.prototype.filter.call(z.querySelectorAll("a[href], button, input, textarea, select, [tabindex]"),F=>!F.disabled&&F.tabIndex>=0&&!F.closest("[hidden]")),At=F=>{if(F.key==="Escape"){F.preventDefault(),b?.();return}if(F.key!=="Tab")return;let J=St();if(!J.length){F.preventDefault(),z.focus();return}let ot=J.indexOf(document.activeElement);F.shiftKey?ot<=0&&(F.preventDefault(),J[J.length-1].focus()):(ot===-1||ot===J.length-1)&&(F.preventDefault(),J[0].focus())};b=()=>{if(b=null,A)try{A.abort()}catch{}document.removeEventListener("keydown",At,!0),O.remove(),document.body.style.overflow=C,w.isConnected&&w.focus()},O.addEventListener("mousedown",F=>{F.target===O&&b?.()}),Q.addEventListener("click",()=>b?.()),rt.addEventListener("click",()=>b?.()),document.addEventListener("keydown",At,!0);let mt=()=>{let F=null,J=(ot,Et)=>{u(ot,Et),F||(F=ot.control)};for(let ot of[j,T,at])p(ot);return Y.value.trim()||J(j,"Please add your name."),y&&!B.value.trim()?J(at,"Please write your comment."):!y&&!k.value.trim()&&!nt()?J(T,"Please describe the change you would like."):k.value.length>5e3&&J(T,"Please keep the suggestion under 5000 characters."),F&&F.focus(),!F},Rt=F=>{N=F,q.disabled=F||It(),q.textContent=F?"Sending\\u2026":et};st.addEventListener("submit",F=>{if(F.preventDefault(),N||It()||!mt())return;let J=y||nt(),ot={name:Y.value.trim(),suggestion:(J?B:k).value.trim(),reasoning:J?"":B.value.trim(),path:E,website:K.value,...H?{paragraph:H.paragraph,quote:!J&&ct?ct:H.quote,page:H.page,...H.anchor?{anchor:H.anchor}:{},...J?{note:!0}:{}}:{},...bt?{identity:bt.token}:{},...U.checked?{urgent:!0}:{}};if(ot.website){Ot("Thank you","Your suggestion has been received.");return}Rt(!0);let Et=A=new AbortController,Mt=setTimeout(()=>Et.abort(),1e4);ce(m,JSON.stringify(ot),{signal:Et.signal,onWait:()=>{clearTimeout(Mt),q.textContent=le}}).then(async ut=>{let pt=null;try{pt=await ut.json()}catch{pt=null}if(!ut.ok){let yt=new Error(pt?.error||"HTTP "+ut.status);throw yt.userMessage=c(pt),yt}return pt}).then(ut=>{ht("suggest_edit_submitted",{outcome:"success"});let pt=ut?.issueUrl;Ot(y?"Thank you \\u2014 comment sent":"Thank you \\u2014 suggestion sent","A maintainer will pick this up. Keep this link to see what they decide:",typeof pt=="string"?pt:null)}).catch(ut=>{ht("suggest_edit_submitted",{outcome:"error"}),Ot("That did not go through",ut&&ut.userMessage||"Something went wrong sending your suggestion \\u2014 nothing was lost. Try again in a moment, or use the Edit link above.",null,!0)}).finally(()=>{clearTimeout(Mt),A===Et&&(A=null),q.isConnected?Rt(!1):N=!1})}),document.body.style.overflow="hidden",document.body.appendChild(O),Y.focus(),ht(H?"section_note_opened":"suggest_edit_opened")},x=((m,E,L,H,g)=>{try{h(m,E,L,H,g)}catch{b=null,document.getElementById(t)?.remove(),document.body.style.overflow=""}});return x.closeIfOpen=()=>b?.(),x}catch{return null}})(),Zn="tb-pedit-style",to=()=>{if(document.getElementById(Zn))return;let t=document.createElement("style");t.id=Zn,t.textContent=`\n[data-pnum] { position: relative; }\n[data-pnum] > button.tb-pedit { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum]:hover > button.tb-pedit { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pedit:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pedit { opacity: 0.5; } }\n@media (max-width: 800px) { [data-pnum] > button.tb-pedit { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; } }\n/* The note button: in the pencil\'s place, or just below it where there is one. */\n[data-pnum] > button.tb-pnote { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum] > button.tb-pedit + button.tb-pnote { top: calc(0.2em + 2rem); }\n[data-pnum]:hover > button.tb-pnote { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pnote:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pnote { opacity: 0.5; } }\n@media (max-width: 800px) {\n  [data-pnum] > button.tb-pnote { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; }\n  [data-pnum] > button.tb-pedit + button.tb-pnote { top: -1.55rem; right: 1.6rem; }\n}\n.popover button.tb-pedit, .popover button.tb-pnote { display: none; }\n@media print { button.tb-pedit, button.tb-pnote { display: none !important; } }\n`,document.head.appendChild(t)},eo=()=>{let t=document.createElement("button");t.type="button",t.className="tb-pedit",t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="Edit this paragraph";let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","15"),e.setAttribute("height","15");let n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",Cn),n.setAttribute("fill","currentColor"),e.append(n),t.append(e),t},er="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z",Le=t=>(t.textContent??"").replace(/\\s+/g," ").trim(),nn=()=>{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.rangeCount)return;let e=or(t.getRangeAt(0));if(!e)return;let n=on(t.getRangeAt(0).startContainer);return{paragraph:e.start,quote:oo(n),page:nr(),text:e.exact,anchor:e}},nr=()=>location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/"),on=t=>(t instanceof Element?t:t.parentElement)?.closest("article [data-pnum]"),Qe=t=>t.replace(/\\s+/g," "),no=()=>document.querySelector("[data-source-commit]")?.dataset.sourceCommit??"",or=t=>{let e=on(t.startContainer),n=on(t.endContainer)??e;if(!e||!n||e.closest(".popover"))return;let o=Qe(t.toString()).trim();if(!o)return;let r=document.createRange();r.setStart(e,0),r.setEnd(t.startContainer,t.startOffset);let i=document.createRange();return i.setStart(t.endContainer,t.endOffset),i.setEnd(n,n.childNodes.length),{start:Number(e.dataset.pnum),end:Number(n.dataset.pnum),exact:o.slice(0,2e3),prefix:Qe(r.toString()).trimStart().slice(-32),suffix:Qe(i.toString()).trimEnd().slice(0,32),text:Le(e),commit:no()}},rr=t=>{let e=Number(t.dataset.pnum);return{start:e,end:e,exact:Le(t),prefix:"",suffix:"",text:Le(t),commit:no()}},sr=t=>{let e=window,n=!e.tbSelectionComment;if(e.tbSelectionComment=t,!n)return;let o=document.createElement("button");o.type="button",o.className="tb-sel-comment",o.textContent="Comment on this",o.hidden=!0,document.body.append(o);let r,i=0,c=()=>{o.hidden=!0,r=void 0};o.addEventListener("pointerdown",l=>l.preventDefault()),o.addEventListener("click",()=>{let l=r;c(),l&&e.tbSelectionComment?.(l,o)}),o.addEventListener("keydown",l=>{l.key==="Escape"&&c()}),document.addEventListener("selectionchange",()=>{clearTimeout(i);let l=window.matchMedia?.("(pointer: coarse)").matches;i=window.setTimeout(()=>{let a=nn();if(!a)return c();let d=window.getSelection().getRangeAt(0).getClientRects(),u=d[d.length-1];if(!u)return c();r=a,o.hidden=!1;let p=o.offsetWidth||130,b=Math.max(8,Math.min(u.right-p/2,document.documentElement.clientWidth-p-8));o.style.left=`${b+window.scrollX}px`,o.style.top=`${u.bottom+window.scrollY+(l?28:8)}px`},l?700:250)})},oo=t=>{let e=Le(t);if(e.length<=200)return e;let n=e.slice(0,199);return`${n.slice(0,n.lastIndexOf(" ")>100?n.lastIndexOf(" "):199)}\\u2026`},ar=(t,e)=>{let n=Array.from(document.querySelectorAll("[data-pnum]")).filter(r=>!r.closest(".popover")&&!r.querySelector(":scope > button.tb-pnote"));if(!n.length)return;to();let o=location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/");for(let r of n){let i=Number(r.dataset.pnum),c=eo();c.className="tb-pnote",c.title=`Note to the authors about \\xB6${i}`,c.querySelector("path").setAttribute("d",er),c.addEventListener("click",l=>{l.stopPropagation(),Te(c,e,`Continue: note on \\xB6${i}`,()=>t({paragraph:i,quote:oo(r),page:o,anchor:rr(r)},c))}),r.append(c)}},$e=new Set;document.addEventListener("click",t=>{let e=t.target;if(!(!e||!e.isConnected||e.closest?.("dialog")))for(let n of Array.from($e))e&&!n.panel.contains(e)&&!n.button.contains(e)&&n.d.close(!1)});var ir=t=>typeof t.showPopover=="function",Ce=new Set,ro=(t,e)=>{let n=t.closest(".tb-header")??t,r=(t.closest(".tb-header-slot")??n).getBoundingClientRect(),i=t.getBoundingClientRect(),c=document.documentElement.clientWidth,l=e.style;l.boxSizing="border-box",l.top=`${Math.max(r.bottom,0)+6}px`,l.maxHeight=`${Math.max(window.innerHeight-Math.max(r.bottom,0)-12,120)}px`;let a=()=>{l.left=`${Math.max(r.left,0)}px`,l.right="auto",l.width=`${Math.min(r.width,c)}px`};if(n.classList.contains("tb-hdr-icons")||n.getBoundingClientRect().width<=640)return a();l.left="auto",l.right=`${Math.max(c-i.right,0)}px`,l.width="",e.getBoundingClientRect().left<r.left&&a()},rn=()=>{for(let t of Array.from(Ce))ro(t.button,t.panel)};window.addEventListener("resize",rn);window.addEventListener("scroll",rn,{passive:!0});var so=(t,e)=>{e.hidden=!1,ir(e)&&(e.popover="manual",e.dataset.tbTop||e.showPopover(),e.dataset.tbTop="1",Ce.add({button:t,panel:e}),ro(t,e))},ao=t=>{for(let e of Array.from(Ce))e.panel===t&&Ce.delete(e);t.dataset.tbTop&&t.hidePopover(),delete t.dataset.tbTop,t.hidden=!0},tn=(t,e,n,o)=>{let r=()=>Array.from(e.querySelectorAll(n?\'[role="menuitem"]\':"input, button, a[href]")).filter(a=>!a.hidden&&!a.closest("[hidden]")),i={d:null,button:t,panel:e},c={open(){for(let d of Array.from($e))d!==i&&d.d.close(!1);so(t,e),t.setAttribute("aria-expanded","true"),$e.add(i),(n?r()[0]:e.querySelector("input:checked")??r()[0])?.focus()},close(a=!0){e.hidden||(ao(e),t.setAttribute("aria-expanded","false"),$e.delete(i),a&&t.focus())}};i.d=c,t.addEventListener("click",()=>{if(!e.hidden)return c.close();o?o(c.open):c.open()});let l=a=>{if(a.key==="Escape"&&!e.hidden){a.preventDefault(),a.stopPropagation(),c.close(!0);return}if(!n||e.hidden||!e.contains(a.target))return;let d=r(),u=d.indexOf(document.activeElement),p=b=>{a.preventDefault(),d[(b+d.length)%d.length]?.focus()};a.key==="ArrowDown"?p(u+1):a.key==="ArrowUp"?p(u-1):a.key==="Home"?p(0):a.key==="End"?p(d.length-1):a.key==="Tab"&&c.close(!1)};return e.addEventListener("keydown",l),t.addEventListener("keydown",l),n&&e.addEventListener("click",a=>{let d=a.target.closest(\'[role="menuitem"]\');if(d){if(d.getAttribute("aria-disabled")==="true"){a.preventDefault();return}c.close(!1)}}),c},$=(t,e={},...n)=>{let o=document.createElement(t);for(let[r,i]of Object.entries(e))r==="text"?o.textContent=i:r==="class"?o.className=i:o.setAttribute(r,i);for(let r of n)r!==null&&o.append(r);return o},oe=(t,e,...n)=>{let o=$("dialog",{class:"tb-dialog","aria-label":t}),r=$("button",{type:"button",class:"tb-dialog-x","aria-label":"Close",text:"\\xD7"});r.addEventListener("click",()=>o.close()),o.append(r,...n);let i=null;return o.addEventListener("close",()=>{o.remove(),i?i():e.isConnected&&e.focus()}),document.body.append(o),typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),{d:o,closeThen:c=>(i=c,o.close())}},Xn=t=>{let e=document.querySelector(".tb-hdr-status");e&&(e.textContent=t,so(e.closest(".tb-header")??e,e),setTimeout(()=>{e.textContent===t&&(e.textContent="",ao(e),e.hidden=!1)},4e3))},io=(t,e,n)=>{let o=()=>{let r=$("textarea",{readonly:""});r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.append(r),r.select();let i=!1;try{i=document.execCommand("copy")}catch{i=!1}return r.remove(),i};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(e,()=>o()?e():n()):o()?e():n()},lo="tb-contribute-explained",co=!1,lr=()=>{if(co)return!0;try{return localStorage.getItem(lo)==="1"}catch{return!1}},ne={edit:{title:"Edit this page",short:"edit the page and propose your change",what:"Change the wording yourself. Your change goes to the authors as a proposal, and nothing in the book changes until they accept it.",who:"The authors review it. The proposal is public on the book\'s GitHub repository, and once it\'s accepted your GitHub name appears in the page\'s history.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},github:{title:"Edit on GitHub",short:"suggest a change on GitHub",what:"Change the wording on GitHub. Your change goes to the edition\'s maintainers as a proposal, and nothing in the edition changes until they accept it.",who:"The edition\'s maintainers review it. The proposal is public on the edition\'s GitHub repository and shows your GitHub username.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},note:{title:"Note to the authors",short:"send the authors a note",what:"Reword a paragraph where it stands, or tell the authors about a mistake or an idea, in a short form.",who:"The authors. It becomes a public issue on the book\'s GitHub repository, showing your name. It doesn\'t appear on this page.",account:"None. You give your name."},groupComment:{title:"Comment in the margin",short:"comment in the margin, in your class\'s group",what:"Write in the margin with Hypothes.is, in a group such as your class\'s: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Only the members of the Hypothes.is group you post in, with your Hypothes.is username. Public comments are switched off on this book.",account:"A free Hypothes.is account, and membership of the group.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."},comment:{title:"Public comment",short:"comment in the margin",what:"Write in the margin with Hypothes.is: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Anyone on the internet, with your Hypothes.is username.",account:"A free Hypothes.is account.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."}},cr=["no","one","two","three"],dr="https://hypothes.is/logout",uo=(t,e,n)=>{co=!0;try{localStorage.setItem(lo,"1")}catch{}let o=({title:p,what:b,who:h,account:x,link:m,switchNote:E})=>$("section",{class:"tb-route"},$("h3",{text:p}),$("p",{text:b}),$("p",{},$("strong",{text:"Who sees it: "}),h),$("p",{},$("strong",{text:"Account: "}),x,m?" ":null,m?$("a",{href:m[1],target:"_blank",rel:"noopener noreferrer",text:m[0]}):null),E?$("p",{},`${E} `,$("a",{href:dr,target:"_blank",rel:"noopener noreferrer",text:"Switch account \\u2197"})):null),r=$("div",{class:"tb-dialog-row"}),i=document.querySelector(".tb-header"),c=window.tbAnnotations,l=(i?.dataset.routes??"comment").split(" ").filter(p=>p!=="comment"||c).map(p=>p==="comment"&&c?.groupsOnly?"groupComment":p).filter(p=>p in ne),a=l.includes("edit")||l.includes("note")?"book":"edition",d=oe("How contributing works",t,$("h2",{text:"How contributing works"}),$("p",{text:l.length===1?`There is one way to help with this ${a}: ${ne[l[0]].short}. Below: who sees what you write, and which account you need.`:`There are ${cr[l.length]??l.length} ways to help with this ${a}. They differ in who sees what you write, and in which account you need.`}),...l.map(p=>o(ne[p])),$("p",{},$("a",{href:e,text:"More about commenting and contributing"})),...i?.dataset.credits?[$("p",{},$("a",{href:`${i.dataset.credits}#how-credit-works`,text:"How credit works"}),": who is named as an author, an editor or a contributor.")]:[],r),u=$("button",{type:"button",class:"tb-btn",text:"Close"});if(u.addEventListener("click",()=>d.d.close()),n){let p=$("button",{type:"button",class:"tb-btn tb-btn-primary",text:n.label});p.addEventListener("click",()=>d.closeThen(n.run)),r.append(u,p),p.focus()}else r.append(u),u.focus()},Te=(t,e,n,o)=>lr()?o():uo(t,e,{label:n,run:o}),ur=()=>{let t=location.pathname.replace(/\\.html$/,"");return(t==="/index"||/\\/index$/.test(t))&&(t=t.slice(0,-5)),location.origin+t},pr=()=>{let t=Array.from(document.querySelectorAll("article [data-pnum]"));if(!t.length)return 0;let e=decodeURIComponent(location.hash.slice(1)),n=e?t.find(i=>i.id===e):void 0;if(n)return Number(n.dataset.pnum);let o=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tb-hdr-bottom"))||0,r=t.find(i=>{let c=i.getBoundingClientRect();return c.bottom>o+8&&c.top<window.innerHeight});return Number((r??t[0]).dataset.pnum)||0},br=(t,e,n)=>{let o=URL.createObjectURL(new Blob([t],{type:e})),r=$("a",{href:o,download:n});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3)},mr=(t,e,n,o,r=!1)=>{let i=t.chapter?pr():0,c=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),l=[...i?[["paragraph",`This paragraph (\\xB6${i})`]]:[],...t.chapter?[["chapter","This page"]]:[],["book",`Whole ${c}`]],a=/^#p\\d+$/.test(location.hash)||document.getElementById(decodeURIComponent(location.hash.slice(1)))?.hasAttribute("data-pnum"),d=i&&a&&!r?"paragraph":t.chapter?"chapter":"book",u="apa";try{let C=localStorage.getItem("tb-cite-style");C&&ke.some(([A])=>A===C)&&(u=C)}catch{}let p=$("p",{class:"tb-cite-text","aria-live":"polite"}),b=$("span",{class:"tb-cite-said",role:"status"}),h=()=>Wn(t,d,new Date,i),x=()=>{b.textContent="",p.textContent="";for(let C of h().styles[u])p.append(C.italic?$("i",{text:C.text}):C.text)},m=(C,A,N,O,z)=>{let X=$("div",{class:"tb-seg"});for(let[lt,Q]of N){let st=$("input",{type:"radio",name:C,value:lt});st.checked=O()===lt,st.addEventListener("change",()=>{z(lt),x()}),X.append($("label",{},st,Q))}return $("fieldset",{},$("legend",{text:A}),X)},E=$("button",{type:"button",class:"tb-btn",text:"Copy"});E.addEventListener("click",()=>{io(Ze(h().styles[u]),()=>b.textContent="Copied",()=>b.textContent="Couldn\'t copy: select the text instead"),ht("citation_copied",{style:u,scope:d})});let L=(t.chapter?.URL??t.book.URL).replace(/\\/$/,"").split("/").pop()||"citation",H=[["BibTeX","bib","application/x-bibtex",Yn],["RIS","ris","application/x-research-info-systems",Vn],["CSL-JSON","json","application/vnd.citationstyles.csl+json",Jn]],g=$("div",{class:"tb-dialog-row tb-cite-files"},$("span",{class:"tb-cite-said",text:"Download"}));for(let[C,A,N,O]of H){let z=$("button",{type:"button",class:"tb-btn",text:C});z.addEventListener("click",()=>{let{item:X}=h();br(O(X),N,`${d==="book"?"book":L}${d==="paragraph"?`-p${i}`:""}.${A}`),ht("citation_downloaded",{format:A,scope:d})}),g.append(z)}let y=Xe(e.dataset.licence??""),w=$("p",{class:"tb-cite-text"});for(let C of o())w.append(C.italic?$("i",{text:C.text}):C.text);x(),oe("Cite",n,$("h2",{text:"Cite"}),m("tb-cite-scope","What",l,()=>d,C=>d=C),m("tb-cite-style","Style",ke,()=>u,C=>{u=C;try{localStorage.setItem("tb-cite-style",u)}catch{}}),p,$("div",{class:"tb-dialog-row"},b,E),g,$("h3",{text:y?`Attribution (${y})`:"Attribution"}),w)},Qn=(t,e,n=!1)=>{let o={authors:t.dataset.authors??"",bookTitle:t.dataset.bookTitle??"",pageTitle:t.dataset.pageTitle??"",licence:t.dataset.licence??"",url:ur(),accessed:new Date},r=a=>{let d=$("p",{class:"tb-cite-text"});for(let u of a)d.append(u.italic?$("i",{text:u.text}):u.text);return d},i=(a,d)=>{let u=$("span",{class:"tb-cite-said",role:"status"}),p=$("button",{type:"button",class:"tb-btn",text:"Copy"});return p.addEventListener("click",()=>io(Ze(d),()=>u.textContent="Copied",()=>u.textContent="Couldn\'t copy: select the text instead")),$("section",{},$("h3",{text:a}),r(d),$("div",{class:"tb-dialog-row"},u,p))},c=Kn(document);if(c){let a=c.chapter??c.book,d={...o,authors:Gn(a),url:a.URL};return mr(c,t,e,()=>Je(d),n)}let l=Xe(o.licence);oe("Cite this page",e,$("h2",{text:"Cite this page"}),i("APA 7",jn(o)),i(l?`Attribution (${l})`:"Attribution",Je(o)))},gr=()=>{try{let t=JSON.parse(document.getElementById("tb-downloads")?.textContent??"");return t&&(t.chapter||t.book)?t:null}catch{return null}},hr=(t,e,n,o)=>{let r=[["pdf","PDF"],["epub","EPUB"],["odt","ODT (Word, LibreOffice)"]],i=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),c=(a,d,u)=>{let p=r.filter(([b])=>d?.[b]).map(([b,h])=>{let x=$("a",{class:"tb-btn",href:d[b],download:"",text:h});return x.addEventListener("click",()=>ht("download",{format:b,scope:u})),x});return p.length?[$("h3",{text:a}),$("div",{class:"tb-dialog-row tb-cite-files"},...p)]:[]},l=$("button",{type:"button",class:"tb-btn",text:"Markdown"});l.addEventListener("click",o),oe("Download",n,$("h2",{text:"Download"}),...c("This page",t.chapter,"chapter"),...c(`Whole ${i}`,t.book,"book"),$("h3",{text:"Source"}),$("div",{class:"tb-dialog-row tb-cite-files"},l))},fr=(t,e,n)=>{let o=[["text","Text size",[["small","Small"],["standard","Standard"],["large","Large"]]],["width","Width",[["standard","Standard"],["wide","Wide"]]],["theme","Theme",[["auto","Auto"],["light","Light"],["dark","Dark"]]],["numbers","Paragraph numbers",[["on","On"],["off","Off"]]]];n&&o.push(["annotations",n.groupsOnly?"Margin comments":"Public annotations",[["on","On"],["off","Off"]]]);let r=$("p",{class:"tb-panel-note",role:"status"});for(let[i,c,l]of o){let a=$("div",{class:"tb-seg"});for(let[u,p]of l){let b=$("input",{type:"radio",name:`tb-pref-${i}`,value:u});b.checked=e.get(i)===u,b.addEventListener("change",()=>{if(i==="annotations"&&n){if(r.textContent="",u==="on")n.enable();else if(n.disable().reload){let h=$("button",{type:"button",class:"tb-btn",text:"Reload"});h.addEventListener("click",()=>location.reload()),r.append("Highlights hidden. The annotation tab goes away when the page reloads.",h)}return}e.set(i,u),i==="numbers"&&ht("paragraph_numbers_toggled",{to:u})}),a.append($("label",{},b,p))}let d=$("fieldset",{},$("legend",{text:c}),a);i==="annotations"&&d.append(r),i==="width"&&yr(t,d),t.append(d)}},yr=(t,e)=>{let n=r=>$("div",{"aria-hidden":"true",style:`height:0;visibility:hidden;margin:0;max-width:calc(var(${r}) * var(--tb-size-body) * var(--tb-text-scale))`}),o=()=>{let r=document.querySelector("article");if(!r?.parentElement||t.hidden)return;let i=n("--tb-measure-standard-em"),c=n("--tb-measure-wide-em");r.parentElement.append(i,c);let l=i.getBoundingClientRect().width,a=c.getBoundingClientRect().width;i.remove(),c.remove(),e.hidden=!(a-l>=16)};new MutationObserver(o).observe(t,{attributes:!0,attributeFilter:["hidden"]}),window.addEventListener("resize",o)},en=()=>window.matchMedia(`(max-width: ${window.__tbLayout?.narrow??"800px"})`).matches,wr=t=>{let e=!1,n=()=>{e=!1;let r=t.getBoundingClientRect(),i=document.documentElement.style;i.setProperty("--tb-hdr-h",`${Math.round(r.height)}px`),i.setProperty("--tb-hdr-bottom",`${Math.max(0,Math.round(r.bottom))}px`)},o=()=>{e||(e=!0,requestAnimationFrame(n))};n(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),typeof ResizeObserver=="function"&&new ResizeObserver(o).observe(t)},sn=null;window.addEventListener("popstate",()=>sn?.(location.hash,!1));var xr=(t,e,n,o,r)=>{let i={endpoint:e,path:t.dataset.path??"",repo:t.dataset.repo??"",githubHref:t.href,builtBlob:t.closest(".tb-page-controls")?.dataset.sourceBlob,suggest:r,track:ht};t.addEventListener("click",a=>{if(a.button!==0||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey){ht("edit_on_github_clicked");return}a.preventDefault(),me({...i,mode:"page",trigger:n})});let c=new Map,l=Array.from(document.querySelectorAll("[data-pnum]")).filter(a=>!a.closest(".popover")&&!a.querySelector(":scope > button.tb-pedit"));l.length&&to();for(let a of l){let d=eo();d.addEventListener("click",u=>{u.stopPropagation(),Te(d,o,`Continue: edit \\xB6${a.dataset.pnum}`,()=>me({...i,mode:"paragraph",para:a,trigger:d}))}),a.append(d),c.set(a.dataset.pnum??"",{p:a,b:d})}sn=(a,d)=>{let u=Xt.exec(a);if(!u)return;let p=u[1]?c.get(u[1]):void 0;me(p?{...i,mode:"paragraph",para:p.p,trigger:p.b,push:d}:{...i,mode:"page",trigger:n,push:d})}},vr=(t,e,n)=>{let o=c=>({endpoint:e,bookHistoryUrl:t.dataset.bookHistory,path:t.dataset.path??"",title:(document.querySelector("h1.article-title")?.textContent??"").trim(),githubHref:t.href,trigger:n,track:ht,start:c});if(t.addEventListener("click",c=>{c.button!==0||c.metaKey||c.ctrlKey||c.shiftKey||c.altKey||(c.preventDefault(),ve(o()))}),!t.dataset.bookHistory)return Ee();let r=new URLSearchParams(location.search),i=r.get("compare")?.split("..");Ge(location.search)?_n({endpoint:e,bookHistoryUrl:t.dataset.bookHistory,path:t.dataset.path??"",track:ht}):(Ee(),r.get("changes")?ve(o({changes:r.get("changes")})):i?.length===2&&ve(o({compare:[i[0],i[1]]})))},Er=t=>{let e=t.querySelector("[data-tb-reader]"),n=t.querySelector("[data-tb-reader-item]"),o=()=>t.scrollWidth>t.clientWidth+1,r=t.parentElement?.classList.contains("tb-header-slot")?t.parentElement:null,i=r?.querySelector(".home-link")?r:null,c=t.querySelector(".tb-hdr-label"),l=()=>!!c&&getComputedStyle(c).position!=="absolute",a=t.querySelector(".tb-hdr-where"),d=h=>!!h&&h.scrollWidth>h.clientWidth+1,u=h=>!o()&&l()===h&&!d(a)&&!Array.from(a?.querySelectorAll(".tb-hdr-title, .tb-hdr-crumbs a")??[]).some(d),p=h=>{i?.classList.toggle("tb-logo-full",h),i?.classList.toggle("tb-logo-icon",!h)},b=()=>{let h=!!e&&!!n&&t.dataset.tbHasReader==="1";p(!1),t.classList.remove("tb-hdr-icons","tb-hdr-tight"),h&&(e.hidden=!1,n.hidden=!0),o()&&t.classList.add("tb-hdr-icons"),o()&&(t.classList.add("tb-hdr-tight"),h&&(e.hidden=!0,n.hidden=!1));let x=l();i&&u(x)&&(p(!0),u(x)||p(!1)),rn()};if(b(),window.addEventListener("resize",b),document.fonts?.ready.then(b),typeof ResizeObserver=="function"){let h=new ResizeObserver(()=>requestAnimationFrame(b));h.observe(t);let x=t.querySelector(".tb-hdr-actions");x&&h.observe(x)}return b},kr=t=>{let e=a=>t.querySelector(a),n=t.dataset.howTo??"/how-to-comment",o=window,r=e("[data-tb-contribute]"),i=e("[data-tb-more]"),c=a=>{try{a()}catch{}};c(()=>{let a=e("[data-tb-search]"),d=document.querySelector(".search .search-button");!a||!d||(a.addEventListener("click",()=>d.click()),a.hidden=!1)}),c(()=>{let a=e("[data-tb-menu]"),d=document.querySelector(".explorer"),u=d?.querySelector(".mobile-explorer");if(!a||!d||!u)return;let p=t.parentElement;p?.classList.contains("tb-header-slot")&&p.prepend(a);let b=d.querySelector(".explorer-content");b?.id&&a.setAttribute("aria-controls",b.id),u.tabIndex=-1,u.setAttribute("aria-hidden","true");let h=a.querySelector(".tb-hdr-label"),x=()=>!d.classList.contains("collapsed"),m=()=>{let E=x();a.setAttribute("aria-expanded",String(E)),a.classList.toggle("tb-closes",E),h&&(h.textContent=E?"Close menu":"Menu")};new MutationObserver(m).observe(d,{attributes:!0,attributeFilter:["class"]}),a.addEventListener("click",()=>{x()||o.tbAnnotations?.close?.(),u.click()}),document.addEventListener("keydown",E=>{E.key!=="Escape"||!x()||!en()||(u.click(),a.focus())}),m(),a.hidden=!1}),c(()=>{let a=e("[data-tb-reader]"),d=e("[data-tb-reader-item]"),u=document.querySelector(".sidebar .readermode");if(!a||!d||!u)return;let p=()=>a.setAttribute("aria-pressed",String(document.documentElement.getAttribute("reader-mode")==="on"));document.addEventListener("readermodechange",p),a.addEventListener("click",()=>u.click()),d.addEventListener("click",()=>u.click()),p(),t.dataset.tbHasReader="1",a.hidden=!1});let l=()=>{ht("annotation_badge_clicked"),o.tbAnnotations.open().then(a=>{a||Xn("Hypothes.is didn\'t load. A browser extension or the network may be blocking it.")})};c(()=>{if(!o.tbAnnotations){let u=e("[data-tb-comment]");if(u&&window.tbCommentsComing){let p=u.querySelector(".tb-mi-t"),b=u.querySelector(".tb-mi-s");p&&(p.textContent=ne.groupComment.title),b&&(b.textContent="Coming soon for classes"),u.setAttribute("aria-disabled","true"),u.hidden=!1}return}let a=e("[data-tb-annotate]");if(a){let u=a.querySelector(".tb-hdr-label"),p=()=>en()&&document.documentElement.classList.contains("tb-hypothesis-expanded"),b=()=>{let x=p();a.classList.toggle("tb-closes",x),u&&(u.textContent=x?"Close annotations":"Annotate")};document.addEventListener("tb-hypothesis-layout",b),window.addEventListener("resize",b);let h=null;a.addEventListener("pointerdown",()=>h=p(),!0),a.addEventListener("click",()=>{let x=h??p();if(h=null,x)return o.tbAnnotations.close?.();let m=document.querySelector(".explorer");m&&!m.classList.contains("collapsed")&&en()&&m.querySelector(".mobile-explorer")?.click(),Te(a,n,"Continue: open annotations",l)}),a.querySelector(".tb-anno-count")||a.append($("span",{class:"tb-anno-count"})),a.hidden=!1}let d=e("[data-tb-comment]");if(d){if(d.addEventListener("click",l),o.tbAnnotations.groupsOnly){let u=d.querySelector(".tb-mi-t"),p=d.querySelector(".tb-mi-s");u&&(u.textContent=ne.groupComment.title),p&&(p.textContent="Hypothes.is account \\xB7 only your group sees it")}d.hidden=!1}}),c(()=>{let a=e("#tb-contribute-menu");if(!r||!a)return;tn(r,a,!0,x=>Te(r,n,"Continue to Contribute",x)),e("[data-tb-explain]")?.addEventListener("click",()=>uo(r,n));let d=e("button.tb-suggest-btn"),u=d?.dataset.endpoint,p=d&&u&&ee?()=>ee(u,d.dataset.path??"",r,nn()):void 0,b=e("a.edit-on-github"),h=b?.dataset.editEndpoint;if(b&&h){if(xr(b,h,r,n,p),Xt.test(location.hash)){let x=location.hash,m=window.history.state?.tbEditor===!0;m||window.history.replaceState(window.history.state,"",location.pathname+location.search),sn?.(x,!m)}}else b?.addEventListener("click",()=>ht("edit_on_github_clicked"));if(d&&p){d.addEventListener("click",()=>{let m=nn();if(m)return ee(u,d.dataset.path??"",r,m,"note");if(!document.querySelector("article [data-pnum]"))return p();oe("Note to the authors",r,$("h2",{text:"Note to the authors"}),$("p",{text:"Select the words your note is about, then choose Note to the authors again. Or use the note button beside a paragraph."}))}),d.hidden=!1;let x=(m,E)=>ee(u,d.dataset.path??"",E,m,"note");ar(x,n),sr(x)}r.hidden=!1}),c(()=>{let a=e("[data-tb-appearance]"),d=e("#tb-appearance");!a||!d||!o.tbPrefs||(fr(d,o.tbPrefs,o.tbAnnotations),tn(a,d,!1),a.hidden=!1)}),c(()=>{let a=e("#tb-more-menu");if(!i||!a)return;tn(i,a,!0),e("[data-tb-cite]")?.addEventListener("click",()=>Qn(t,i));let d=document.querySelector(".page-header h1.article-title");if(e("[data-tb-cite]")&&d&&!document.querySelector(".tb-cite-page")){let E=d.parentElement.querySelector(".content-meta")??d,L=$("button",{type:"button",class:"tb-btn tb-cite-page",text:"Cite this page"});L.addEventListener("click",()=>Qn(t,L,!0)),E.after(L)}e("[data-tb-print]")?.addEventListener("click",()=>window.print());let u=e("a.tb-history-link");u?.dataset.revisionEndpoint&&vr(u,u.dataset.revisionEndpoint,i);let p=e("[data-tb-backlinks]"),b=document.querySelector(".backlinks");p&&(!b||!b.querySelector("a.internal")?(p.setAttribute("aria-disabled","true"),p.append($("span",{class:"tb-mi-s",text:"No other page links here"}))):p.addEventListener("click",()=>{let E=b.querySelector("h3")??b;E.tabIndex=-1,b.scrollIntoView({block:"start"}),E.focus({preventScroll:!0})}));let h=e("[data-tb-download]"),x=gr();if(h&&x){let E=h.querySelector(".tb-mi-t");E&&(E.textContent="Download\\u2026")}let m=()=>fetch(h.dataset.tbDownload).then(E=>E.ok?E.blob():Promise.reject(new Error(String(E.status)))).then(E=>{let L=URL.createObjectURL(E),H=$("a",{href:L,download:h.dataset.file??"page.md"});document.body.append(H),H.click(),H.remove(),setTimeout(()=>URL.revokeObjectURL(L),1e3)}).catch(()=>Xn("That didn\'t download just now. View source has the same file."));h?.addEventListener("click",()=>x?hr(x,t,i,m):m()),i.hidden=!1}),c(()=>{Er(t)}),c(()=>{let a=t.parentElement;wr(a?.classList.contains("tb-header-slot")?a:t)})},$r=()=>{try{ee?.closeIfOpen(),Tn(),In();for(let t of Array.from(document.querySelectorAll(".tb-page-controls"))){if(t.dataset.tbWired)continue;t.dataset.tbWired="1",kr(t);let e=document.querySelector("[data-tb-book-history]");e&&t.dataset.bookHistory&&Pn(e,t.dataset.bookHistory,t.dataset.revisionEndpoint??"").catch(()=>{})}}catch{}};document.addEventListener("nav",$r);\n';

// src/donate.ts
var DONATE_LABEL = "Donate via PayPal (opens in a new tab)";

// src/components/EditOnGitHub.tsx
var TYPE_LABELS = {
  book: "Book",
  paper: "Paper",
  report: "Report",
  article: "Article"
};
var statsHref = (base, host, page) => `${base}${base.includes("?") ? "&" : "?"}f=is,hostname,${encodeURIComponent(host)}` + (page ? `&f=is,page,${encodeURI(page)}` : "");
var pagePath = (slug) => "/" + (slug === "index" ? "" : slug.endsWith("/index") ? slug.slice(0, -"index".length) : slug);
var defaultOptions = {
  repo: "",
  branch: "main",
  contentDir: "content",
  suggestEndpoint: "",
  editor: true,
  revisionEndpoint: "",
  sourceCommit: "",
  sourceBlobs: {},
  authors: "",
  licence: "",
  howTo: "how-to-comment",
  privacyUrl: "",
  statsUrl: "",
  statsHost: "",
  type: "",
  donateUrl: ""
};
var BOOK_HISTORY_URL = "/.well-known/history.json";
var proposeEndpoint = (suggestEndpoint) => {
  try {
    return new URL("propose-edit", suggestEndpoint).toString();
  } catch {
    return "";
  }
};
var repoPath = (contentDir, relativePath) => [...contentDir.split("/"), ...relativePath.split("/")].filter((seg) => seg !== "" && seg !== ".").join("/");
var encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");
var folderName = (segment) => {
  const words = segment.replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};
var rootOf = (slug) => {
  const depth = slug.split("/").length - 1;
  return depth > 0 ? "../".repeat(depth) : "./";
};
var SVG = (d2) => _(
  "svg",
  { viewBox: "0 0 16 16", width: 16, height: 16, "aria-hidden": "true", focusable: "false" },
  _("path", { d: d2, fill: "currentColor" })
);
var SEARCH = "M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z";
var PENCIL = "M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm1.414 1.06a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Zm-2.677 2.323L3.64 10.92a.25.25 0 0 0-.064.108l-.558 1.953 1.953-.558a.25.25 0 0 0 .108-.064l6.11-6.11Z";
var MENU = "M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75Zm0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75ZM1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z";
var CLOSE = "M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z";
var BOOK = "M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z";
var COMMENT = "M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z";
var SUBTITLES = {
  edit: "GitHub sign-in \xB7 reviewed before it's published",
  github: "Opens the file on GitHub \xB7 needs a GitHub account",
  note: "No account \xB7 goes to the authors as a GitHub issue, visible on the book's repository, not on this page",
  comment: "Hypothes.is account \xB7 anyone reading the book can see it",
  explain: "Who sees each one, and which account it needs"
};
var EditOnGitHub = (userOpts) => {
  const opts = { ...defaultOptions, ...userOpts };
  const Component = ({ fileData, cfg, allFiles }) => {
    const slug = String(fileData.slug ?? "");
    const relativePath = fileData.relativePath;
    const fm = fileData.frontmatter ?? {};
    const hasSource = Boolean(
      opts.repo && fileData.filePath && relativePath && fm.tbBuilderPage !== true
    );
    const path = hasSource ? repoPath(opts.contentDir, relativePath) : "";
    const gh = encodePath(path);
    const sha = opts.sourceCommit || opts.branch;
    const root = rootOf(slug);
    const editEndpoint = hasSource && opts.editor && opts.suggestEndpoint ? proposeEndpoint(opts.suggestEndpoint) : "";
    const blob = hasSource ? opts.sourceBlobs[path] : void 0;
    const editHref = `https://github.com/${opts.repo}/edit/${opts.branch}/${gh}`;
    const hasBookHistory = (allFiles ?? []).some((f2) => f2.slug === "history");
    const historyHref = `https://github.com/${opts.repo}/commits/${opts.branch}/${gh}`;
    const item = (tag, attrs, title, subtitle) => _(
      tag,
      {
        role: "menuitem",
        tabindex: -1,
        ...tag === "button" ? { type: "button" } : {},
        ...attrs,
        class: ["tb-mi", attrs.class].filter(Boolean).join(" ")
      },
      _("span", { class: "tb-mi-t" }, title),
      subtitle ? _("span", { class: "tb-mi-s" }, subtitle) : null
    );
    const away = { target: "_blank", rel: "noopener noreferrer" };
    const btn = (attrs, icon, label) => _(
      "button",
      { type: "button", class: "tb-hdr-btn", hidden: true, ...attrs },
      icon,
      _("span", { class: "tb-hdr-label" }, label)
    );
    const menu = (id, label, ...items) => _("div", { class: "tb-menu", id, role: "menu", "aria-label": label, hidden: true }, ...items);
    const folders = slug.split("/").slice(0, -1);
    const crumbs = folders.map(
      (seg, i2) => _("a", { href: root + folders.slice(0, i2 + 1).join("/") + "/" }, folderName(seg))
    );
    const contribute = [
      hasSource ? editEndpoint ? item(
        "a",
        {
          class: "edit-on-github",
          href: editHref,
          ...away,
          "data-edit-endpoint": editEndpoint,
          "data-path": path,
          "data-repo": opts.repo
        },
        "Edit this page",
        SUBTITLES.edit
      ) : item(
        "a",
        { class: "edit-on-github", href: editHref, ...away },
        "Edit on GitHub \u2197",
        SUBTITLES.github
      ) : null,
      // Hidden until the script arms the form, so it is never a dead control.
      hasSource && opts.suggestEndpoint ? item(
        "button",
        {
          class: "tb-suggest-btn",
          hidden: true,
          "data-endpoint": opts.suggestEndpoint,
          "data-path": path
        },
        "Note to the authors",
        SUBTITLES.note
      ) : null,
      item("button", { "data-tb-comment": "", hidden: true }, "Public comment", SUBTITLES.comment),
      item("button", { "data-tb-explain": "" }, "How contributing works", SUBTITLES.explain)
    ];
    const more = [
      item("button", { "data-tb-cite": "" }, "Cite"),
      item("button", { "data-tb-print": "" }, "Print / save as PDF"),
      // With a revision endpoint the page script opens the History panel; the
      // href stays GitHub's history of the file, the fallback.
      hasSource ? item(
        "a",
        opts.editor && opts.revisionEndpoint && slug ? {
          class: "tb-history-link",
          href: historyHref,
          ...away,
          "data-revision-endpoint": opts.revisionEndpoint,
          ...hasBookHistory ? { "data-book-history": BOOK_HISTORY_URL } : {},
          "data-path": path
        } : { class: "tb-history-link", href: historyHref, ...away },
        opts.editor && opts.revisionEndpoint && slug ? "Page history" : "Page history \u2197"
      ) : null,
      // The book's /history page (quartz-book writes it), where it has one.
      hasBookHistory && slug !== "history" ? item("a", { class: "tb-book-history", href: `${root}history` }, "Book history") : null,
      item("button", { "data-tb-backlinks": "" }, "What links here"),
      // The book's statistics (the platform's public Plausible dashboard, filtered to this
      // book), opening on this page: removing the page filter there shows the whole book.
      opts.statsUrl && opts.statsHost ? item(
        "a",
        {
          class: "tb-stats-book",
          href: statsHref(
            opts.statsUrl,
            opts.statsHost,
            slug === "index" ? void 0 : pagePath(slug)
          ),
          ...away
        },
        "Book statistics \u2197"
      ) : null,
      opts.donateUrl ? item(
        "a",
        { class: "tb-donate-item", href: opts.donateUrl, ...away, "aria-label": DONATE_LABEL },
        "Donate \u2197"
      ) : null,
      // Reader mode is a header button; here instead only when the header is short of room.
      item("button", { "data-tb-reader-item": "", hidden: true }, "Reader mode"),
      hasSource ? item(
        "button",
        {
          "data-tb-download": `https://raw.githubusercontent.com/${opts.repo}/${sha}/${gh}`,
          "data-file": path.split("/").pop()
        },
        "Download as Markdown"
      ) : null,
      hasSource ? item(
        "a",
        { href: `https://github.com/${opts.repo}/blob/${sha}/${gh}`, ...away },
        "View source \u2197"
      ) : null
    ];
    return _(
      "div",
      {
        class: "tb-header tb-page-controls",
        "data-book-title": cfg?.pageTitle ?? "",
        "data-page-title": typeof fm.title === "string" ? fm.title : "",
        "data-authors": opts.authors,
        "data-licence": opts.licence,
        "data-how-to": root + opts.howTo,
        ...opts.privacyUrl ? { "data-privacy": `${opts.privacyUrl}#contributions` } : {},
        // The book's contributors page (quartz-book's gen-contributors), where it has one:
        // the explainer links its "How credit works".
        ...(allFiles ?? []).some((f2) => f2.slug === "community/contributors") ? { "data-credits": `${root}community/contributors` } : {},
        // The ways to contribute this site has, for the explainer on every page:
        // a book's editor and suggest form, or an edition's GitHub link.
        "data-routes": [
          opts.repo ? opts.editor && opts.suggestEndpoint ? "edit" : "github" : null,
          opts.suggestEndpoint ? "note" : null,
          "comment"
        ].filter(Boolean).join(" "),
        // The book's /history page asks the function what is proposed.
        ...slug === "history" && hasBookHistory && opts.revisionEndpoint ? {
          "data-book-history": BOOK_HISTORY_URL,
          "data-revision-endpoint": opts.revisionEndpoint
        } : {},
        ...hasSource ? { "data-source-path": path } : {},
        ...hasSource && opts.sourceCommit ? { "data-source-commit": opts.sourceCommit } : {},
        ...blob ? { "data-source-blob": blob } : {}
      },
      // Quartz's explorer menu, where the explorer is a drawer (a narrow window);
      // Close while the drawer is open. The page script moves it to the row's start.
      btn(
        { "data-tb-menu": "", "aria-expanded": "false" },
        [
          _("span", { class: "tb-ic-open" }, SVG(MENU)),
          _("span", { class: "tb-ic-close" }, SVG(CLOSE))
        ],
        "Menu"
      ),
      _(
        "div",
        { class: "tb-hdr-where" },
        _("a", { class: "tb-hdr-title", href: root }, cfg?.pageTitle ?? ""),
        TYPE_LABELS[opts.type] ? _("span", { class: "tb-type-badge" }, TYPE_LABELS[opts.type]) : null,
        crumbs.length ? _("nav", { class: "tb-hdr-crumbs", "aria-label": "Breadcrumb" }, ...crumbs) : null
      ),
      _(
        "div",
        { class: "tb-hdr-actions" },
        btn(
          { "data-tb-search": "", "aria-keyshortcuts": "Control+K Meta+K" },
          SVG(SEARCH),
          "Search"
        ),
        _(
          "div",
          { class: "tb-hdr-wrap" },
          btn(
            {
              "data-tb-contribute": "",
              "aria-haspopup": "menu",
              "aria-expanded": "false",
              "aria-controls": "tb-contribute-menu"
            },
            SVG(PENCIL),
            "Contribute \u25BE"
          ),
          menu("tb-contribute-menu", "Contribute", ...contribute)
        ),
        btn(
          { "data-tb-annotate": "" },
          [
            _("span", { class: "tb-ic-open" }, SVG(COMMENT)),
            _("span", { class: "tb-ic-close" }, SVG(CLOSE))
          ],
          "Annotate"
        ),
        btn({ "data-tb-reader": "", "aria-pressed": "false" }, SVG(BOOK), "Reader mode"),
        _(
          "div",
          { class: "tb-hdr-wrap" },
          btn(
            {
              "data-tb-appearance": "",
              "aria-expanded": "false",
              "aria-controls": "tb-appearance"
            },
            _("span", { class: "tb-hdr-glyph", "aria-hidden": "true" }, "Aa"),
            "Appearance"
          ),
          _("div", {
            class: "tb-panel",
            id: "tb-appearance",
            role: "dialog",
            "aria-label": "Appearance",
            hidden: true
          })
        ),
        _(
          "div",
          { class: "tb-hdr-wrap" },
          btn(
            {
              "data-tb-more": "",
              "aria-haspopup": "menu",
              "aria-expanded": "false",
              "aria-controls": "tb-more-menu"
            },
            _("span", { class: "tb-hdr-glyph", "aria-hidden": "true" }, "\u22EF"),
            "More"
          ),
          menu("tb-more-menu", "More", ...more)
        ),
        _("span", { class: "tb-hdr-status", role: "status" })
      ),
      // Without scripts the menus can't open, and editing and a page's history
      // need them: the book's /history page, which works without, is the link.
      hasSource && hasBookHistory && slug !== "history" ? _(
        "noscript",
        null,
        _("a", { class: "tb-hdr-plain", href: `${root}history` }, "Book history")
      ) : null
    );
  };
  const iconsOnly = (scope) => `
${scope} .tb-hdr-where, ${scope} .tb-hdr-actions { gap: 0.15rem; }
${scope} .tb-hdr-where { min-width: 2.5rem; }
${scope} .tb-hdr-crumbs { display: none; }
${scope} .tb-hdr-btn { padding: 0.3rem 0.35rem; }
${scope} .tb-hdr-label {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0;
}
${scope} .tb-hdr-wrap { position: static; }
${scope} .tb-menu, ${scope} .tb-panel { left: 0; right: 0; width: auto; max-width: none; }`;
  Component.css = `
/* Sticky across the whole centre column: the header's wrappers stop being boxes,
   so its containing block is .center, not the short .page-header. */
.center > .page-header,
.center > .page-header > .popover-hint { display: contents; }
/* In the "book" frame (src/frames) the header's grid cell is what sticks; on a
   page in another frame the header sticks by itself, inside the centre column. */
.tb-header {
  position: sticky;
  top: 0;
  z-index: 2;
  /* Its own width decides icons-only: a phone, or a centre column squeezed by the
     open annotation sidebar. */
  container: tb-header / inline-size;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: var(--tb-header-h, 3.25rem);
  margin: 0 0 1.5rem;
  padding: 0.4rem 0;
  box-sizing: border-box;
  border-bottom: 1px solid var(--tb-border, var(--lightgray));
  background: var(--tb-bg, var(--light));
  font-family: var(--tb-font-ui, sans-serif);
  font-size: var(--tb-size-controls, 0.85rem);
  line-height: 1.3;
}
/* Stacking: the sidebars' content (the explorer, Backlinks, the graph) goes under
   the sticky header (z-index 2); while one of Quartz's overlays they hold is open
   (search, the graph's full view, the phone menu) that sidebar goes above it. On a
   phone the sidebars are static, so they get a position here to make that stack.
   Quartz's own rules are .page > #quartz-body .sidebar.left/.right: these match
   their weight and come later. */
.page > #quartz-body > .sidebar.left,
.page > #quartz-body > .sidebar.right { z-index: 1; }
/* The right sidebar's empty padding lies over the paragraphs' right margin, where
   the pencil and the note button sit (on a 1280px window, half of each was under
   it and couldn't be clicked): only its content takes the pointer. */
.page > #quartz-body > .sidebar.right { pointer-events: none; }
.page > #quartz-body > .sidebar.right > * { pointer-events: auto; }
.page > #quartz-body > .sidebar:has(.search-container.active, .global-graph-outer.active),
html.mobile-no-scroll .page > #quartz-body > .sidebar.left { z-index: 3; }
@media (max-width: 800px) {
  .page > #quartz-body > .sidebar.left,
  .page > #quartz-body > .sidebar.right { position: relative; }
}
/* Search lives in the header now; Quartz's own button stays, unseen, for its overlay. */
.left.sidebar .search > .search-button { display: none; }
.popover .tb-header { display: none; }
.tb-hdr-where { display: flex; align-items: baseline; gap: 0.6rem; min-width: 3.5rem; flex: 1 1 auto; overflow: hidden; }
.tb-hdr-title {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-weight: 700;
  font-size: 1rem;
  color: var(--tb-ink, var(--dark));
  text-decoration: none;
}
.tb-hdr-crumbs { display: flex; gap: 0.4rem; min-width: 0; overflow: hidden; white-space: nowrap; color: var(--tb-muted, var(--gray)); }
.tb-hdr-crumbs a { min-width: 0; overflow: hidden; white-space: nowrap; text-wrap: nowrap; text-overflow: ellipsis; color: inherit; text-decoration: none; }
.tb-hdr-crumbs a::before { content: "\u203A"; margin-right: 0.4rem; color: var(--tb-muted, var(--darkgray)); }
.tb-hdr-title:hover, .tb-hdr-crumbs a:hover { color: var(--tb-accent, var(--secondary)); }
/* What kind of text this is (registry type): a quiet pill after the title; the
   title keeps the room, the badge never wraps. */
.tb-type-badge {
  flex: 0 0 auto;
  padding: 0.05rem 0.45rem;
  border: 1px solid var(--lightgray);
  border-radius: 999px;
  font-size: 0.75rem; /* 12px: no text under 12px (batch 2b) */
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--darkgray);
  white-space: nowrap;
}
.tb-hdr-actions { display: flex; align-items: center; gap: 0.25rem; flex: 0 0 auto; }
.tb-hdr-wrap { position: relative; }
.tb-hdr-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.25rem;
  padding: 0.3rem 0.6rem;
  border: 1px solid transparent;
  border-radius: 6px;
  background: none;
  color: var(--tb-muted, var(--darkgray));
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.tb-hdr-btn[hidden] { display: none; }
.tb-hdr-btn:hover, .tb-hdr-btn[aria-expanded="true"] {
  border-color: var(--tb-border, var(--lightgray));
  background: var(--tb-bg-soft, var(--lightgray));
  color: var(--tb-ink, var(--dark));
}
.tb-hdr-btn:focus-visible, .tb-mi:focus-visible, .tb-header a:focus-visible, .tb-panel :focus-visible {
  outline: 2px solid var(--tb-accent, var(--secondary));
  outline-offset: 2px;
}
.tb-hdr-glyph { font-weight: 700; min-width: 1rem; text-align: center; }
.tb-anno-count:not(:empty) {
  padding: 0 0.4rem;
  border-radius: 999px;
  background: var(--tb-accent-wash, var(--highlight));
  color: var(--tb-accent, var(--secondary));
  font-size: 0.75rem;
}
.tb-menu, .tb-panel {
  position: absolute;
  right: 0;
  top: calc(100% + 0.35rem);
  z-index: 3;
  width: max-content;
  max-width: min(24rem, calc(100vw - 2rem));
  padding: 0.35rem;
  border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 10px;
  background: var(--tb-bg, var(--light));
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
}
.tb-menu[hidden], .tb-panel[hidden] { display: none; }
/* Open, the menus, the Appearance panel and the status line are in the browser's
   top layer (the page script uses the Popover API where there is one): nothing on
   the page can be drawn over them, whatever its stacking. The script places them
   under their button, and sets these as fixed coordinates. */
.tb-menu:popover-open,
.tb-panel:popover-open,
.tb-hdr-status:popover-open { position: fixed; inset: auto; margin: 0; }
.tb-menu:popover-open, .tb-panel:popover-open { overflow: auto; color: var(--tb-ink, var(--dark)); }
.tb-hdr-status:popover-open { border: 0; }
/* The "book" frame's header row is the page's one bar: the logo, then the header.
   Quartz's own bar (logo, menu button, reader mode in the left sidebar's row on a
   narrow window) is gone: the logo is here, the other two are header buttons, and
   edition-integrations' design CSS takes that sidebar's height away. */
.tb-header-slot {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.5rem;
  box-sizing: border-box;
}
/* The bar itself runs the full width of the window, whatever the page's side
   padding: drawn behind the row, centred on it (the row spans the page, which is
   centred). The root clips sideways overflow. */
.tb-header-slot::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(50% - 50vw);
  right: calc(50% - 50vw);
  z-index: -1;
  border-bottom: 1px solid var(--tb-border, var(--lightgray));
  background: var(--tb-bg, var(--light));
}
.tb-header-slot > .home-link { flex: 0 0 auto; }
@media (max-width: 800px) { .tb-header-slot { gap: 0.5rem; } }
/* The full wordmark where the row has room, the icon otherwise: the page script
   decides, in the header's fit (tb-logo-full / tb-logo-icon). Until it has,
   home-link's own guess by window width. */
.tb-header-slot.tb-logo-full > .home-link .home-link-full { display: block; }
.tb-header-slot.tb-logo-full > .home-link .home-link-icon { display: none; }
.tb-header-slot.tb-logo-icon > .home-link .home-link-full { display: none; }
.tb-header-slot.tb-logo-icon > .home-link .home-link-icon { display: block; }
/* Where the explorer is a sidebar, the left column starts at the top, level with
   the header row: no empty space where the logo was. Quartz's toolbar row there
   holds only its hidden Search (whose overlay is fixed) and the hidden reader
   mode, so it leaves the flow rather than taking a row and a gap. */
@media not all and (max-width: 800px) {
  .page[data-frame="book"] > #quartz-body > .sidebar.left { padding-top: 1rem; }
  .page[data-frame="book"] > #quartz-body > .sidebar.left > .flex-component:has(.search) { position: absolute; }
}
.tb-header-slot > .tb-header {
  position: static;
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  border-bottom: 0;
  background: none;
}
/* The menu button only where Quartz's explorer is a drawer (Quartz's 800px, which
   edition-integrations' breakpointBand moves to its narrow width), first in the
   row at its left edge, as an icon: the menu's lines, or a cross while open. */
[data-tb-menu] { display: none; flex: 0 0 auto; }
@media (max-width: 800px) {
  [data-tb-menu]:not([hidden]) { display: inline-flex; }
}
[data-tb-menu] .tb-hdr-label {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0;
}
.tb-ic-open, .tb-ic-close { display: inline-flex; }
.tb-ic-close, .tb-closes > .tb-ic-open { display: none; }
.tb-closes > .tb-ic-close { display: inline-flex; }
.tb-header [data-tb-reader][aria-pressed="true"] { color: var(--tb-accent, var(--secondary)); }
/* Quartz's own reader-mode and explorer-menu buttons stay in the page, out of
   sight, so their scripts keep working: the header's buttons press them. The
   drawer opens below the header, whose menu button closes it. */
.page > #quartz-body > .sidebar .readermode { display: none; }
.page > #quartz-body .explorer .mobile-explorer:not(.hide-until-loaded) {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap; border: 0;
}
.tb-mi {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  width: 100%;
  padding: 0.5rem 0.65rem;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--tb-ink, var(--dark));
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}
.tb-mi[hidden] { display: none; }
.tb-mi:hover, .tb-mi:focus { background: var(--tb-bg-soft, var(--lightgray)); }
.tb-mi[aria-disabled="true"] { color: var(--tb-faint, var(--gray)); cursor: default; background: none; }
.tb-mi-t { font-weight: 600; }
.tb-mi-s { max-width: 21rem; color: var(--tb-muted, var(--gray)); font-size: 0.8rem; line-height: 1.35; white-space: normal; }
.tb-panel { width: 17rem; padding: 0.75rem 0.85rem; }
.tb-panel fieldset, .tb-dialog fieldset { margin: 0 0 0.7rem; padding: 0; border: 0; min-width: 0; }
.tb-panel fieldset:last-of-type { margin-bottom: 0; }
.tb-panel legend, .tb-dialog legend { margin-bottom: 0.3rem; padding: 0; font-weight: 700; color: var(--tb-ink, var(--dark)); }
.tb-panel .tb-seg, .tb-dialog .tb-seg { display: flex; flex-wrap: wrap; gap: 0.25rem; }
.tb-panel .tb-seg label, .tb-dialog .tb-seg label {
  display: inline-flex; align-items: center; gap: 0.3rem;
  padding: 0.25rem 0.55rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 999px;
  color: var(--tb-ink, var(--dark)); cursor: pointer;
}
.tb-panel .tb-seg label:has(input:checked), .tb-dialog .tb-seg label:has(input:checked) {
  border-color: var(--tb-accent, var(--secondary));
  background: var(--tb-accent-wash, var(--highlight));
  color: var(--tb-accent, var(--secondary));
}
.tb-panel .tb-seg input, .tb-dialog .tb-seg input { margin: 0; accent-color: var(--tb-accent, var(--secondary)); }
.tb-panel .tb-panel-note { margin: 0.4rem 0 0; color: var(--tb-muted, var(--gray)); }
.tb-panel .tb-panel-note button { margin-left: 0.3rem; }
.tb-hdr-status:empty { display: none; }
.tb-hdr-status {
  position: absolute; right: 0; top: calc(100% + 0.35rem); padding: 0.35rem 0.7rem; border-radius: 999px;
  background: var(--tb-ink, var(--dark)); color: var(--tb-bg, var(--light));
}
.tb-hdr-plain { margin-left: 0.75rem; color: var(--tb-muted, var(--gray)); font-weight: 600; }
/* A narrow header (a phone, or the centre column beside the open annotation
   sidebar), or one whose controls don't fit: icons only. */
@container tb-header (max-width: 640px) {${iconsOnly("")}
}
/* A phone's header: the book's title before the type badge. With a long title the
   badge left the title a sliver too thin to tap (batch 2b's audit, 360px). */
@container tb-header (max-width: 320px) {
  .tb-type-badge { display: none; }
}
${iconsOnly(".tb-header.tb-hdr-icons")}
.tb-header.tb-hdr-tight .tb-hdr-btn { padding-left: 0.2rem; padding-right: 0.2rem; }
.tb-header.tb-hdr-tight .tb-hdr-where { min-width: 2rem; }
@media (max-width: 800px) {
  .tb-header { gap: 0.4rem; margin-bottom: 1rem; }
}
/* Credit (batch 2a): the role badge, and what quartz-book's builder writes on the page:
   the byline under the title, the chapter's contributors at its foot, the front page's
   credits. */
.tb-role {
  display: inline-block;
  margin: 0 0.15rem;
  padding: 0 0.4rem;
  border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 999px;
  font-family: var(--tb-font-ui, sans-serif);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.02em;
  vertical-align: 0.1em;
  white-space: nowrap;
  color: var(--tb-muted, var(--darkgray));
}
.tb-role[data-role="author"] { border-color: var(--tb-accent, var(--secondary)); color: var(--tb-accent, var(--secondary)); }
.tb-role[data-role="editor"] { background: var(--tb-accent-wash, var(--highlight)); border-color: transparent; color: var(--tb-ink, var(--dark)); }
.tb-byline {
  margin: -0.25rem 0 1rem;
  font-family: var(--tb-font-ui, sans-serif);
  font-size: 0.95rem;
  color: var(--tb-muted, var(--darkgray));
  overflow-wrap: anywhere;
}
.tb-byline .tb-sep { margin: 0 0.4rem; color: var(--tb-muted, var(--darkgray)); }
.tb-credits-foot, .tb-credits-block {
  margin: 2rem 0 0;
  padding: 0.75rem 0 0;
  border-top: 1px solid var(--tb-border, var(--lightgray));
  font-family: var(--tb-font-ui, sans-serif);
  font-size: 0.9rem;
  color: var(--tb-muted, var(--darkgray));
  overflow-wrap: anywhere;
}
.tb-credits-block { margin: 0 0 1.5rem; padding: 0.75rem 1rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 10px; }
.tb-credits-block p { margin: 0.2rem 0; }
.tb-credits-foot a, .tb-credits-block a { color: var(--tb-accent, var(--secondary)); }
@media print { .tb-credits-block a, .tb-credits-foot a { color: inherit; } }
/* Tables (batch 2b). In every cell at every width: a line height for short lines,
   cells top-aligned so labels sit beside their first line, and an external link's
   icon kept with its last word (quartz-book's tableLayout wraps them in .tb-nowrap).
   At 640px and under, quartz-book marks each table: .tb-table-stack (a text table
   of up to four columns) becomes blocks, each cell under its column's header,
   drawn from data-label so no text enters the page; .tb-table-scroll (wide or
   numeric) keeps its grid in a scroller with the first column pinned and a fade at
   whichever edge has more. */
article td, article th { line-height: 1.45; vertical-align: top; }
.tb-nowrap { white-space: nowrap; }
@media (max-width: 640px) {
  .table-container.tb-table-stack { overflow: visible; }
  .tb-table-stack table, .tb-table-stack tbody, .tb-table-stack tr, .tb-table-stack td { display: block; width: 100%; box-sizing: border-box; }
  .tb-table-stack table { min-width: 0; margin: 0; border-collapse: collapse; }
  .tb-table-stack thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .tb-table-stack tr { padding: 0.75rem 0; border-bottom: 1px solid var(--tb-border, var(--lightgray)); }
  .tb-table-stack tr:first-child { border-top: 1px solid var(--tb-border, var(--lightgray)); }
  .tb-table-stack td { padding: 0.15rem 0; border: 0; text-align: left; overflow-wrap: anywhere; }
  .tb-table-stack td[data-label]::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 0.05rem;
    font-family: var(--tb-font-ui, sans-serif);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--tb-muted, var(--darkgray));
  }
  .tb-table-stack td:empty, .tb-table-stack td[data-label=""]::before { display: none; }
  .tb-table-scroll {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    /* The fade: a shadow at an edge only while there is more that way. */
    background:
      linear-gradient(to right, var(--tb-bg, var(--light)) 30%, transparent) left / 2rem 100% no-repeat local,
      linear-gradient(to left, var(--tb-bg, var(--light)) 30%, transparent) right / 2rem 100% no-repeat local,
      radial-gradient(farthest-side at 0 50%, color-mix(in srgb, var(--tb-ink, #000) 22%, transparent), transparent) left / 0.9rem 100% no-repeat scroll,
      radial-gradient(farthest-side at 100% 50%, color-mix(in srgb, var(--tb-ink, #000) 22%, transparent), transparent) right / 0.9rem 100% no-repeat scroll;
  }
  .tb-table-scroll th:first-child, .tb-table-scroll td:first-child {
    position: sticky;
    left: 0;
    z-index: 1;
    background: var(--tb-bg, var(--light));
    box-shadow: 1px 0 0 var(--tb-border, var(--lightgray));
  }
  .tb-table-scroll:focus-visible { outline: 2px solid var(--tb-accent, var(--secondary)); outline-offset: 2px; }
}
/* History (redesign, 18 Dec 2026): the book's /history page (quartz-book writes it)
   and Page history's rows are one design. A row is one published version (or a
   change waiting, a suggestion, a declined one): page, people, what they said,
   +n / \u2212n words, Changes. One column, wrapping at any width; nothing scrolls sideways. */
.tb-activity-fig { margin: 1rem 0 1.25rem; }
.tb-activity { display: block; width: 100%; max-width: 560px; height: auto; font-family: var(--tb-font-ui, sans-serif); font-size: 15px; }
.tb-activity-base, .tb-activity-tick { stroke: var(--tb-border, var(--lightgray)); stroke-width: 1.5; }
.tb-activity-year { fill: var(--tb-muted, var(--darkgray)); font-weight: 600; }
.tb-activity-hit { fill: transparent; }
.tb-activity-bar { fill: var(--tb-accent, var(--secondary)); }
.tb-activity-month:hover .tb-activity-bar, .tb-activity-month:focus-visible .tb-activity-bar { fill: var(--tb-ink, var(--dark)); }
.tb-activity-month:focus { outline: none; }
.tb-activity-month:focus-visible .tb-activity-hit { fill: var(--tb-accent-wash, var(--highlight)); }
.tb-activity-release { stroke: var(--tb-ink, var(--dark)); stroke-width: 1.5; stroke-dasharray: 3 3; }
.tb-activity-release-label { fill: var(--tb-ink, var(--dark)); font-size: 13px; font-weight: 700; }
.tb-rc-filters { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 0.5rem; margin: 0.5rem 0; font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; }
.tb-rc-f > summary { display: inline-flex; align-items: center; min-height: 2.75rem; padding: 0 0.8rem; border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 6px; font-weight: 600; cursor: pointer; list-style: none; }
.tb-rc-f > summary::-webkit-details-marker { display: none; }
.tb-rc-f > summary::after { content: "\u25BE"; margin-left: 0.4rem; color: var(--tb-muted, var(--darkgray)); }
.tb-rc-f[open] { flex-basis: 100%; }
.tb-rc-f ul { list-style: none; margin: 0.3rem 0 0; padding: 0.25rem; max-height: 18rem; overflow-y: auto; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 8px; }
.tb-rc-f li { margin: 0; }
.tb-rc-f li a { display: flex; align-items: center; min-height: 2.75rem; padding: 0 0.5rem; border-radius: 4px; overflow-wrap: anywhere; }
.tb-rc-minor { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.75rem; color: var(--tb-muted, var(--darkgray)); }
.tb-rc-minor input { width: 1.1rem; height: 1.1rem; margin: 0; }
.tb-rc-on, .tb-rc-active { margin: 0.4rem 0; padding: 0.4rem 0.7rem; border-left: 4px solid var(--tb-accent, var(--secondary)); border-radius: 4px;
  background: var(--tb-accent-wash, var(--highlight)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; }
.tb-rc-on { display: none; }
.tb-rc-active[hidden] { display: none; }
.tb-rc-off { display: inline-flex; align-items: center; justify-content: center; min-width: 1.75rem; min-height: 1.75rem; font-weight: 700; }
/* No script: one filter at a time, by the fragment its link carries (the per-value
   rules are in the page). With the script, the address's filters do it instead. */
.tb-rc:not(.tb-rc-js) .tb-rc-on:target { display: block; }
.tb-rc:not(.tb-rc-js):has(.tb-rc-month:target) .tb-rc-month:not(:target) { display: none; }
.tb-rc:not(:has(#tb-rc-minor:checked)) .tb-vrow[data-minor] { display: none; }
.tb-rc-month { margin: 0; }
.tb-rc-month[hidden], .tb-rc-day[hidden], .tb-vrow[hidden] { display: none; }
.tb-rc-mhead { margin: 1.5rem 0 0.25rem; font-size: 1.2rem; scroll-margin-top: 5rem; }
.tb-rc-day h3 { margin: 1rem 0 0.2rem; font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; font-weight: 700; color: var(--tb-muted, var(--darkgray)); }
.tb-rc-day ol { list-style: none; margin: 0; padding: 0; }
.tb-rc-release { list-style: none; margin: 0.4rem 0; padding: 0.5rem 0 0; border-top: 2px dashed var(--tb-accent, var(--secondary));
  color: var(--tb-accent, var(--secondary)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; font-weight: 700; }
.tb-vrow { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.15rem 0.6rem; margin: 0; padding: 0.5rem 0; list-style: none;
  border-bottom: 1px solid var(--tb-border, var(--lightgray)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; line-height: 1.45;
  overflow-wrap: anywhere; scroll-margin-top: 5rem; }
.tb-vrow-body { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.15rem 0.6rem; flex: 1 1 0; min-width: 0; }
.tb-vrow-page, .tb-vrow-date { font-weight: 700; }
.tb-vrow-date { color: var(--tb-ink, var(--dark)); white-space: nowrap; }
.tb-vrow-people, .tb-vchange-date { color: var(--tb-muted, var(--darkgray)); }
.tb-vrow-sum, .tb-vchange-sum { font-family: var(--tb-font-text, serif); font-size: 1rem; color: var(--tb-ink, var(--dark)); }
.tb-words { color: var(--tb-muted, var(--darkgray)); white-space: nowrap; }
.tb-words-add { color: color-mix(in srgb, #1A7F37 70%, var(--tb-ink, #000)); font-weight: 700; }
.tb-words-del { color: color-mix(in srgb, #D1242F 70%, var(--tb-ink, #000)); font-weight: 700; }
.tb-vrow-minor, .tb-vrow-state { padding: 0 0.4rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 4px; font-size: 0.75rem; font-weight: 700;
  letter-spacing: 0.02em; text-transform: uppercase; color: var(--tb-muted, var(--darkgray)); }
.tb-vrow[data-state="declined"] .tb-vrow-state { border-style: dotted; text-decoration: line-through; }
.tb-vrow[data-state="suggestions"] .tb-vrow-state { border-style: dashed; }
.tb-vrow-act { display: inline-flex; flex-wrap: wrap; gap: 0.35rem; margin-left: auto; }
.tb-vrow-act a, .tb-vrow-act button { display: inline-flex; align-items: center; min-height: 2.75rem; margin: 0; padding: 0 0.7rem;
  border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 6px; background: var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark));
  font: inherit; font-weight: 600; text-decoration: none; cursor: pointer; }
.tb-vrow-more { flex-basis: auto; }
.tb-vrow-more[open] { flex-basis: 100%; }
.tb-vrow-more > summary { display: inline-flex; align-items: center; min-height: 2.75rem; color: var(--tb-accent, var(--secondary)); font-weight: 600; cursor: pointer; }
.tb-vrow-more ol { list-style: none; margin: 0 0 0.25rem; padding: 0 0 0 0.75rem; border-left: 2px solid var(--tb-border, var(--lightgray)); }
.tb-vchange { margin: 0; padding: 0.25rem 0; scroll-margin-top: 5rem; }
.tb-discussion { display: inline-flex; align-items: center; min-height: 1.75rem; font-size: 0.85rem; color: var(--tb-accent, var(--secondary)); }
.tb-vrow-pick { display: flex; flex: none; }
.tb-vrow-radio { display: inline-flex; align-items: center; justify-content: center; width: 2.75rem; height: 2.75rem; margin: -0.5rem 0; cursor: pointer; }
.tb-vrow-radio input { width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--tb-accent, var(--secondary)); }
.tb-rc-note { flex-basis: 100%; margin: 0.15rem 0 0; color: var(--tb-muted, var(--darkgray)); }
.tb-vrow > .tb-dc { flex-basis: 100%; }
.tb-follow-hit, .tb-vrow:target, .tb-vchange:target { outline: 3px solid var(--tb-accent, var(--secondary)); outline-offset: 3px; border-radius: 4px;
  background: var(--tb-accent-wash, var(--highlight)); }
/* Read an old version (version.ts): the page's own layout under a banner that stays
   in view; nothing that would edit or comment on the current text. */
.tb-version-banner { position: sticky; top: var(--tb-header-h, 3.25rem); z-index: 4; margin: 0 0 1rem; padding: 0.35rem 0.75rem; border: 1px solid var(--tb-accent, var(--secondary));
  border-left-width: 4px; border-radius: 6px; background: var(--tb-accent-wash, var(--highlight)); color: var(--tb-ink, var(--dark));
  font-family: var(--tb-font-ui, sans-serif); font-size: 0.92rem; line-height: 1.4; }
.tb-version-banner p { margin: 0.1rem 0; }
.tb-version-nav { display: flex; flex-wrap: wrap; align-items: center; }
.tb-version-nav a, .tb-version-off { display: inline-flex; align-items: center; min-height: 2.75rem; font-weight: 600; }
.tb-version-off { color: var(--tb-faint, var(--gray)); }
.tb-version-sep { padding: 0 0.35rem; color: var(--tb-muted, var(--darkgray)); }
html.tb-old-version :is(.edit-on-github, .tb-suggest-btn, [data-tb-comment], [data-tb-annotate], button.tb-pedit, hypothesis-sidebar, hypothesis-adder, hypothesis-notebook) {
  display: none !important;
}
.tb-dialog {
  box-sizing: border-box;
  width: min(34rem, calc(100vw - 2rem));
  max-height: calc(100vh - 4rem);
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 12px;
  background: var(--tb-bg, var(--light));
  color: var(--tb-ink, var(--dark));
  font-family: var(--tb-font-ui, sans-serif);
  font-size: 0.95rem;
  line-height: 1.5;
}
.tb-dialog::backdrop { background: rgba(0, 0, 0, 0.45); }
.tb-dialog h2 { margin: 0 2rem 0.6rem 0; font-size: 1.2rem; }
.tb-dialog h3 { margin: 1rem 0 0.25rem; font-size: 1rem; }
.tb-dialog p { margin: 0.25rem 0; }
.tb-dialog a { color: var(--tb-accent, var(--secondary)); }
.tb-dialog-x {
  position: absolute; top: 0.6rem; right: 0.7rem; border: 0; background: none;
  color: var(--tb-muted, var(--darkgray)); font-size: 1.4rem; line-height: 1; cursor: pointer;
}
.tb-dialog-row { display: flex; align-items: center; justify-content: flex-end; gap: 0.6rem; margin-top: 0.75rem; }
.tb-route { padding-top: 0.1rem; }
.tb-cite-text { padding: 0.6rem 0.75rem; border-radius: 8px; background: var(--tb-bg-soft, var(--lightgray)); overflow-wrap: anywhere; }
.tb-cite-said { color: var(--tb-muted, var(--gray)); }
.tb-cite-files { flex-wrap: wrap; justify-content: flex-start; }
.tb-cite-files .tb-btn { font-weight: 400; }
.tb-btn {
  padding: 0.35rem 0.9rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 6px;
  background: var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark)); font: inherit; font-weight: 600; cursor: pointer;
}
.tb-btn-primary { border-color: var(--tb-accent, var(--secondary)); background: var(--tb-accent, var(--secondary)); color: var(--tb-bg, var(--light)); }
.tb-btn:focus-visible, .tb-dialog-x:focus-visible, .tb-dialog a:focus-visible {
  outline: 2px solid var(--tb-accent, var(--secondary)); outline-offset: 2px;
}
.tb-cite-page { display: inline-block; margin: 0 0 0.75rem; font-size: 0.9rem; font-weight: 400; }
@media print { .tb-header, .tb-dialog { display: none !important; } }
@media print { .tb-cite-page { display: none !important; } }
.tb-sel-comment {
  position: absolute; z-index: 30; padding: 0.3rem 0.75rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 6px;
  background: var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark)); font: inherit; font-size: 0.85rem; cursor: pointer;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.15);
}
.tb-sel-comment[hidden] { display: none; }
.tb-sel-comment:focus-visible { outline: 2px solid var(--tb-accent, var(--secondary)); outline-offset: 2px; }
@media print { .tb-sel-comment { display: none !important; } }
`;
  Component.afterDOMLoaded = controls_inline_default;
  Component.tbHeader = true;
  Component.tbDonate = opts.donateUrl;
  return Component;
};
var EditOnGitHub_default = EditOnGitHub;

export { EditOnGitHub_default as EditOnGitHub };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map