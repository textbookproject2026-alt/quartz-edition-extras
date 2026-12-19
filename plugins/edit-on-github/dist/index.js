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
var controls_inline_default = 'var Be=/^\\s{0,3}(```|~~~)/,Bn=/^\\s{0,3}(#{1,6}\\s|>|[-*+]\\s|\\d+[.)]\\s|\\||<|!\\[|\\$\\$|---|\\*\\*\\*|___|\\[\\^[^\\]]+\\]:)/,Rn=t=>{let e=t.split(`\n`),n=[],o=0;if(e[0]?.trim()==="---"){let a=e.findIndex((l,i)=>i>0&&(l.trim()==="---"||l.trim()==="..."));a>0&&(o=a+1)}let s=0;for(;o<e.length;){let a=e[o];if(!a.trim()){o++;continue}let l=Be.exec(a);if(l||a.trim()==="$$"){let d=l?l[1]:"$$",u=o+1;for(;u<e.length&&!e[u].trim().startsWith(d);)u++;o=u+1;continue}let i=o;for(;i<e.length&&e[i].trim()&&!Be.test(e[i]);)i++;let r=e.slice(o,i).join(`\n`),c=!Bn.test(a);n.push({start:o,text:r,ordinal:c?++s:0}),o=i}return n},In=t=>Ie(t.replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm," ").replace(/!\\[\\[[^\\]]*\\]\\]/g," ").replace(/!\\[[^\\]]*\\]\\([^)]*\\)/g," ").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop().replace(/#/g," ")).replace(/\\[\\^[^\\]]*\\]/g," ").replace(/\\[([^\\]]*)\\]\\([^)]*\\)/g,"$1").replace(/<[^>]+>/g," ")),Ie=t=>t.toLowerCase().match(/[\\p{L}\\p{N}]+/gu)??[],Dn=(t,e)=>{if(!t.length||!e.length)return 0;let n=new Map;for(let s of t)n.set(s,(n.get(s)??0)+1);let o=0;for(let s of e){let a=n.get(s)??0;a>0&&(o++,n.set(s,a-1))}return o/Math.max(t.length,e.length)};var De=(t,e,n)=>{let o=Ie(e);if(!o.length)return null;let s=null,a=0,l=1/0;for(let i of Rn(t)){let r=Dn(In(i.text),o);if(r<.75)continue;let c=i.ordinal?Math.abs(i.ordinal-n):1e6;(r>a+.02||Math.abs(r-a)<=.02&&c<l)&&(s=i,a=Math.max(r,a),l=c)}return s};var Ne=(t,e)=>{let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n++;let o=t.length,s=e.length;for(;o>n&&s>n&&t[o-1]===e[s-1];)o--,s--;let a=t.slice(0,n).map(d=>({t:"=",v:d})),l=t.slice(o).map(d=>({t:"=",v:d})),i=t.slice(n,o),r=e.slice(n,s),c;if((i.length+1)*(r.length+1)>4e5)c=[...i.map(d=>({t:"-",v:d})),...r.map(d=>({t:"+",v:d}))];else{let d=r.length+1,u=new Uint32Array((i.length+1)*d);for(let g=i.length-1;g>=0;g--)for(let m=r.length-1;m>=0;m--)u[g*d+m]=i[g]===r[m]?u[(g+1)*d+m+1]+1:Math.max(u[(g+1)*d+m],u[g*d+m+1]);c=[];let p=0,h=0;for(;p<i.length&&h<r.length;)i[p]===r[h]?(c.push({t:"=",v:i[p]}),p++,h++):u[(p+1)*d+h]>=u[p*d+h+1]?c.push({t:"-",v:i[p++]}):c.push({t:"+",v:r[h++]});for(;p<i.length;)c.push({t:"-",v:i[p++]});for(;h<r.length;)c.push({t:"+",v:r[h++]})}return[...a,...c,...l]},Re=t=>t.split(/(\\s+)/).filter(e=>e!==""),Oe=(t,e)=>{let n=[];for(let o of Ne(t.split(`\n`),e.split(`\n`))){let s=n[n.length-1];o.v.trim()&&(o.t==="="?s&&"same"in s?s.same.push(o.v):n.push({same:[o.v]}):s&&"ops"in s?s.ops.push(o):n.push({ops:[o]}))}return n.some(o=>"ops"in o)?n:[]},Pe=t=>`${t} unchanged paragraph${t===1?"":"s"}`;var Nn=(t,e)=>{let n=t.split(/\\s+/).filter(Boolean),o=new Set(e.split(/\\s+/).filter(Boolean));return n.length||o.size?n.filter(s=>o.has(s)).length/Math.max(n.length,o.size):1},On=(t,e)=>{let n=[],o=0;for(let s=0;s<t.length;s++)for(let a=o;a<e.length;a++)if(Nn(t[s],e[a])>=.5){n.push([s,a]),o=a+1;break}return n},qe=t=>{let e=[];for(let n=0;n<t.length;){let o=[],s=[];for(;t[n]?.t==="=";)n++;for(;t[n]?.t==="-";)o.push(t[n++].v);for(;t[n]?.t==="+";)s.push(t[n++].v);let a=o.map(i=>({t:"-",words:[{v:i,changed:!0}]})),l=s.map(i=>({t:"+",words:[{v:i,changed:!0}]}));for(let[i,r]of On(o,s)){let c=Ne(Re(o[i]),Re(s[r]));a[i].words=c.filter(d=>d.t!=="+").map(d=>({v:d.v,changed:d.t==="-"})),l[r].words=c.filter(d=>d.t!=="-").map(d=>({v:d.v,changed:d.t==="+"}))}for(let i of[...a,...l])i.words=i.words.reduce((r,c)=>{let d=r[r.length-1];return d&&d.changed===c.changed?d.v+=c.v:r.push({...c}),r},[]);e.push(...a,...l)}return e};var Jt="Saving\\u2026 this can take up to a minute.",le={pollMs:3e3,waitMs:18e4,runningMs:35e3},Pn=Math.random().toString(36).slice(2)+Date.now().toString(36);async function qn(t,e){let n=new TextEncoder().encode(`${Pn}\n${t}\n${e}`),o=new Uint8Array(await crypto.subtle.digest("SHA-256",n));return Array.from(o.slice(0,16),s=>s.toString(16).padStart(2,"0")).join("")}var Un=t=>new Promise(e=>setTimeout(e,t));async function Zt(t,e,{signal:n,onWait:o}={}){let s=await qn(t,e),a=new URL(t);a.searchParams.set("write_key",s);let l=(p={},h)=>{let g=new URL(a);for(let[m,x]of Object.entries(p))g.searchParams.set(m,x);return fetch(g,{method:"POST",headers:{"Content-Type":"application/json"},body:e,signal:h})},i=null,r="network";try{i=await l({},n)}catch{n?.aborted&&(r="timeout")}if(i&&i.status<500&&i.status!==202)return i;if(o?.(),i&&i.status>=500&&(r=String(i.status)),!i||i.status>=500){let p=await l({fallback:r}).catch(()=>null);if(!p)throw new Error("network");if(p.status!==202)return p}let c=new URL("write-status",a);c.searchParams.set("write_key",s);let d=Date.now(),u=!1;for(;Date.now()-d<le.waitMs;){await Un(le.pollMs);let p=await fetch(c).catch(()=>null);if(!p)continue;if(p.status!==202)return p;(await p.json().catch(()=>null))?.state==="running"&&!u&&Date.now()-d>le.runningMs&&(u=!0,await l({fallback:"timeout"}).catch(()=>null))}return new Response(JSON.stringify({error:"timeout",userMessage:"This is taking longer than it should. Nothing you wrote is lost: try again in a few minutes."}),{status:504,headers:{"Content-Type":"application/json"}})}var Ue=t=>{let e=t;return e&&e.version===2&&Array.isArray(e.pages)&&Array.isArray(e.releases)?e:null};var _n=(t,e)=>`${t==="edit"||t==="pr"?"pr":"issue"}-${e}`;var Qt=(t,e)=>{let n=typeof t=="string"?/^https:\\/\\/github\\.com\\/[^/]+\\/[^/]+\\/(issues|pull)\\/(\\d+)$/.exec(t):null;return n?`${e}/history#${_n(n[1]==="pull"?"pr":"issue",Number(n[2]))}`:null};var Ke="tb-editor",_e="tb-editor-style",pe="tb-gh-identity",ce=10,de=500,zn=7.5*60*60*1e3,ze=2e4,jn=200,_t=/^#edit(?:-(\\d+))?$/,Gn=t=>t?`#edit-${t}`:"#edit",je={tbEditor:!0},Wn="This page has changes waiting for review; you\\u2019re editing the latest draft.",b=(t,e={},...n)=>{let o=document.createElement(t);for(let[s,a]of Object.entries(e))a!==!1&&(s==="text"?o.textContent=String(a):s==="class"?o.className=String(a):o.setAttribute(s,a===!0?"":String(a)));for(let s of n)s&&o.append(s);return o},Ge="http://www.w3.org/2000/svg",te=t=>{let e=document.createElementNS(Ge,"svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","16"),e.setAttribute("height","16"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let n=document.createElementNS(Ge,"path");return n.setAttribute("d",t),n.setAttribute("fill","currentColor"),e.append(n),e},Ve="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm1.414 1.06a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Zm-2.677 2.323L3.64 10.92a.25.25 0 0 0-.064.108l-.558 1.953 1.953-.558a.25.25 0 0 0 .108-.064l6.11-6.11Z",We="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z",Yn="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z",Kn="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z",Ye=t=>{let e=t?.userMessage,n=typeof e=="string"?e.trim():"";return n?n.slice(0,jn):null},Vn=()=>{try{let t=sessionStorage.getItem(pe);if(!t)return null;let e=JSON.parse(t);return typeof e.token!="string"||Date.now()-e.at>zn?null:e}catch{return null}},ue=t=>{try{t?sessionStorage.setItem(pe,JSON.stringify(t)):sessionStorage.removeItem(pe)}catch{}},Xn=()=>{if(document.getElementById(_e))return;let t=`#${Ke}`,e=b("style",{id:_e});e.textContent=`\n${t} { position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column; overflow: hidden;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; line-height: 1.5; }\n${t} [hidden] { display: none !important; }\n/* The annotation client\'s tab and buttons sit over the right edge, above everything:\n   keep the close button and the text clear of them, as the page does. */\nhtml.tb-hypothesis-on ${t} { padding-right: var(--tb-annotation-gutter, 2.5rem); box-sizing: border-box; }\n${t} button { font: inherit; cursor: pointer; }\n${t} button:disabled { cursor: default; opacity: 0.55; }\n${t} :focus-visible { outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n${t} .tb-ed-head { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem; min-width: 0; flex: 1;\n  font-family: var(--tb-font-mono, monospace); font-size: 0.85rem; }\n${t} .tb-ed-crumbs svg { color: var(--tb-muted, #6E6E73); flex: none; }\n${t} .tb-ed-sep { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-file { font-weight: 600; overflow-wrap: anywhere; }\n${t} .tb-ed-pill { display: inline-flex; align-items: center; gap: 0.3rem; margin-left: 0.4rem; padding: 0.05rem 0.55rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 999px; background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-muted, #6E6E73); font-size: 0.78rem; }\n${t} .tb-ed-x { border: 0; background: none; color: var(--tb-muted, #6E6E73); font-size: 1.4rem; line-height: 1; padding: 0.1rem 0.4rem; }\n${t} .tb-ed-x:hover { color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-main { flex: 1; overflow: auto; padding: 1rem 1.25rem 2rem; }\n${t} .tb-ed-inner { max-width: 60rem; margin: 0 auto; }\n${t} .tb-ed-note { margin: 0 0 0.75rem; padding: 0.6rem 0.8rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-left: 3px solid var(--tb-accent, #7C6CF0); border-radius: 6px; background: var(--tb-accent-wash, #EEEBFD); }\n${t} .tb-ed-gate { max-width: 34rem; margin: 2rem auto; }\n${t} .tb-ed-gate h2 { margin: 0 0 0.5rem; font-size: 1.15rem; font-weight: 600; }\n${t} .tb-ed-gate p { margin: 0 0 1rem; }\n${t} .tb-ed-box { border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; background: var(--tb-bg, #FFFFFF); }\n${t} .tb-ed-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;\n  padding: 0.4rem 0.5rem 0; border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} [role="tablist"] { display: flex; gap: 0.15rem; overflow-x: auto; }\n${t} [role="tab"] { border: 1px solid transparent; border-bottom: 0; border-radius: 6px 6px 0 0; margin-bottom: -1px;\n  padding: 0.4rem 0.9rem; background: none; color: var(--tb-muted, #6E6E73); }\n${t} [role="tab"][aria-selected="true"] { border-color: var(--tb-border, #E6E6E6); background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-actions { display: flex; gap: 0.5rem; padding-bottom: 0.4rem; margin-left: auto; }\n${t} .tb-ed-btn { padding: 0.35rem 0.9rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-btn:hover:not(:disabled) { border-color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-primary { border-color: var(--tb-accent, #7C6CF0); background: var(--tb-accent, #7C6CF0); color: var(--tb-on-accent, #FFFFFF); }\n${t} .tb-ed-primary:hover:not(:disabled) { border-color: var(--tb-accent-hover, #6A57E0); background: var(--tb-accent-hover, #6A57E0); }\n${t} .tb-ed-ctx { margin: 0; padding: 0.5rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-mono, monospace);\n  font-size: 0.8rem; white-space: pre-wrap; overflow-wrap: anywhere; background: var(--tb-bg-soft, #F7F7F5); }\n${t} textarea.tb-ed-text { display: block; width: 100%; box-sizing: border-box; min-height: 60vh; margin: 0; padding: 0.9rem 1rem;\n  border: 0; resize: vertical; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.875rem; line-height: 1.65; tab-size: 2; }\n${t} .tb-ed-para textarea.tb-ed-text { min-height: 12rem; }\n${t} textarea.tb-ed-text:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--tb-accent, #7C6CF0); }\n${t} .tb-ed-panel { padding: 1rem; }\n${t} .tb-ed-preview { font-size: 1rem; line-height: 1.65; }\n${t} .tb-ed-preview img { max-width: 100%; }\n${t} .tb-ed-muted { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-hint { margin: 0.3rem 0 0; font-size: 0.85em; }\n${t} .tb-ed-diff { font-family: var(--tb-font-mono, monospace); font-size: 0.8rem; }\n${t} .tb-ed-hunk { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hunk:first-child { border-top: 0; }\n${t} .tb-ed-same + .tb-ed-hunk, ${t} .tb-ed-hunk + .tb-ed-same { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hh { padding: 0.25rem 0.75rem; background: var(--tb-accent-wash, #EEEBFD); color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-line { display: grid; grid-template-columns: 1.5rem 1fr; white-space: pre-wrap; overflow-wrap: anywhere; }\n${t} .tb-ed-line > span:first-child { text-align: center; color: var(--tb-muted, #6E6E73); user-select: none; }\n${t} .tb-ed-line > span:last-child { padding-right: 0.75rem; }\n/* Mixed into the page\'s own background, as the History panel\'s, so they hold in dark\n   mode (fixed light greens put light text on a light ground there: batch 2b). */\n${t} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }\n${t} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }\n/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */\n${t} :is(del, ins)::before, ${t} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n${t} del::before { content: " [removed: "; }\n${t} ins::before { content: " [added: "; }\n${t} :is(del, ins)::after { content: "] "; }\n${t} .tb-ed-same > summary { padding: 0.3rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; cursor: pointer; }\n${t} .tb-ed-foot { margin: 0.75rem 0 0; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-discard { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 0.6rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: #FFF8C5; }\n${t} .tb-ed-scrim { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: center;\n  padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45); }\n${t} .tb-ed-dialog { width: 100%; max-width: 34rem; padding: 1.25rem 1.5rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-radius: 12px; background: var(--tb-bg, #FFFFFF); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n${t} .tb-ed-dialog h2 { margin: 0 0 1rem; font-size: 1.15rem; font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-field { margin-bottom: 0.9rem; }\n${t} .tb-ed-field label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n${t} .tb-ed-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-field input:not([type="checkbox"]), ${t} .tb-ed-field textarea { display: block; width: 100%; box-sizing: border-box; padding: 0.45rem 0.6rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font: inherit; font-size: 1rem; line-height: 1.45; }\n${t} .tb-ed-field textarea { min-height: 5rem; resize: vertical; }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n${t} .tb-ed-field.tb-ed-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n${t} .tb-ed-field input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n${t} [aria-invalid="true"] { border-color: #B3261E !important; }\n${t} .tb-ed-err { margin: 0.25rem 0 0; color: #B3261E; }\n${t} .tb-ed-who { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin-bottom: 0.9rem; padding: 0.7rem 0.8rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-who img { width: 28px; height: 28px; border-radius: 50%; }\n${t} .tb-ed-who > span { flex: 1 1 14rem; min-width: 0; }\n${t} .tb-ed-gh { display: inline-flex; align-items: center; gap: 0.45rem; }\n${t} .tb-ed-link { border: 0; background: none; padding: 0; color: var(--tb-accent, #7C6CF0); text-decoration: underline;\n  min-height: 24px; min-width: 24px; } /* a 24px target at least (batch 2b) */\n${t} .tb-ed-what { display: flex; gap: 0.6rem; margin: 0.25rem 0 1rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-what svg { flex: none; margin-top: 0.2rem; }\n${t} .tb-ed-what code, ${t} .tb-ed-note code { font-family: var(--tb-font-mono, monospace); font-size: 0.85em;\n  padding: 0.05rem 0.3rem; border-radius: 4px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-row { display: flex; justify-content: flex-end; gap: 0.5rem; }\n${t} .tb-ed-result:focus { outline: none; }\n${t} .tb-ed-result p { margin: 0 0 0.75rem; }\n${t} .tb-ed-result a { color: var(--tb-accent, #7C6CF0); font-weight: 600; }\n@media (max-width: 768px) {\n  ${t} .tb-ed-head, ${t} .tb-ed-main { padding-left: 0.75rem; padding-right: 0.75rem; }\n  ${t} .tb-ed-actions { width: 100%; justify-content: flex-end; }\n  ${t} .tb-ed-scrim { padding: 0; align-items: stretch; }\n  ${t} .tb-ed-dialog { max-width: none; border: 0; border-radius: 0; }\n}\n@media print { ${t} { display: none !important; } }\n`,document.head.append(e)},Jn=t=>t.replace(/^---\\n[\\s\\S]*?\\n---\\n?/,"").replace(/!\\[\\[[^\\]]*\\]\\]/g,"").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop()).replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm,"").replace(/%%[\\s\\S]*?%%/g,""),Zn="script, style, iframe, object, embed, form, input, button, link, meta, base, frame, frameset",Qn=t=>{let e=new DOMParser().parseFromString(t,"text/html");e.querySelectorAll(Zn).forEach(o=>o.remove()),e.querySelectorAll("*").forEach(o=>{for(let s of Array.from(o.attributes)){let a=s.value.trim().toLowerCase();(s.name.startsWith("on")||(s.name==="href"||s.name==="src")&&/^(javascript|data|vbscript):/.test(a))&&o.removeAttribute(s.name)}o.tagName==="A"&&(o.setAttribute("target","_blank"),o.setAttribute("rel","noopener noreferrer"))});let n=document.createDocumentFragment();return n.append(...Array.from(e.body.childNodes)),n},to=(t,e)=>{let n=b("div",{class:"tb-ed-diff"}),o=Oe(t,e);if(!o.length)return n.append(b("p",{class:"tb-ed-panel tb-ed-muted",text:"No changes yet."})),n;let s=(a,l)=>{let i=b("div",{class:`tb-ed-line${a==="-"?" tb-ed-del":a==="+"?" tb-ed-add":""}`}),r=b("span");return typeof l=="string"?r.textContent=l||" ":r.append(...l),i.append(b("span",{"aria-hidden":"true",text:a==="="?" ":a==="-"?"\\u2212":"+"}),r),i};for(let a of o){if("same"in a){let i=b("details",{class:"tb-ed-same"},b("summary",{text:Pe(a.same.length)}));i.append(...a.same.map(r=>s("=",r))),n.append(i);continue}let l=b("div",{class:"tb-ed-hunk"});for(let i of qe(a.ops))l.append(s(i.t,i.words.map(r=>r.changed?b(i.t==="-"?"del":"ins",{text:r.v}):document.createTextNode(r.v))));n.append(l)}return n},ee=null,Xe=()=>ee?.(),ne=t=>{if(ee)return;Xn();let e=document.body.style.overflow,n=new URL(t.endpoint,location.href).origin,o=new URL("github-auth",new URL(t.endpoint,location.href)).toString(),s=t.path.split("/"),a=s.pop(),l=t.para&&Number(t.para.getAttribute("data-pnum"))||0,i=t.mode,r="",c="",d="drafts",u=null,p="",h=Vn(),g=!1,m=!1,x=null,A=null,$=!1,S=window.scrollY,T=Gn(i==="paragraph"?l:0),w=b("div",{id:Ke,role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-title",tabindex:-1}),k=b("span",{class:"tb-ed-pill"},te(We),b("span",{text:d})),M=b("div",{class:"tb-ed-crumbs",id:"tb-ed-title"},te(Yn));M.append(b("span",{text:t.repo.split("/").pop()||t.repo}));for(let f of s)M.append(b("span",{class:"tb-ed-sep",text:"/"}),b("span",{text:f}));M.append(b("span",{class:"tb-ed-sep",text:"/"}),b("span",{class:"tb-ed-file",text:a}));let N=b("span",{class:"tb-ed-muted",text:l?` \\xB7 \\xB6${l}`:""});M.append(N,k);let F=b("button",{type:"button",class:"tb-ed-x","aria-label":"Close the editor",text:"\\xD7"}),O=b("div",{class:"tb-ed-head"},M,F),X=b("div",{class:"tb-ed-discard",role:"alert",hidden:!0},b("span",{text:"Discard your changes?"})),it=b("button",{type:"button",class:"tb-ed-btn",text:"Discard"}),nt=b("button",{type:"button",class:"tb-ed-btn tb-ed-primary",text:"Keep editing"});X.append(it,nt);let J=b("div",{class:"tb-ed-main"}),At=b("div",{class:"tb-ed-inner"}),pt=b("p",{class:"tb-ed-note",hidden:!0}),gt=b("p",{class:"tb-ed-note",hidden:!0,text:Wn}),lt=b("p",{class:"tb-ed-note tb-ed-pending",hidden:!0}),j=b("p",{class:"tb-ed-muted",role:"status",text:"Loading the page\\u2019s source\\u2026"}),U=b("div",{class:"tb-ed-gate",hidden:!0});At.append(gt,lt,pt,j,U),J.append(At),w.append(O,X,J);let xt=["Edit","Preview","Changes"],wt=b("div",{role:"tablist","aria-label":"Editor view"}),vt=xt.map((f,v)=>b("button",{type:"button",role:"tab",id:`tb-ed-tab-${v}`,"aria-controls":`tb-ed-panel-${v}`,"aria-selected":v===0?"true":"false",tabindex:v===0?0:-1,text:f==="Edit"?"Edit":f==="Preview"?"Preview":"Changes"}));wt.append(...vt);let G=b("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),Z=b("button",{type:"button",class:"tb-ed-btn tb-ed-primary",disabled:!0,text:"Propose changes\\u2026"}),Mt=b("div",{class:"tb-ed-bar"},wt,b("div",{class:"tb-ed-actions"},G,Z)),ct=b("textarea",{class:"tb-ed-text",spellcheck:"true","aria-label":"Markdown source",wrap:"soft"}),_=b("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),Et=b("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),dt=[b("div",{role:"tabpanel",id:"tb-ed-panel-0","aria-labelledby":"tb-ed-tab-0"},_,ct,Et),b("div",{role:"tabpanel",id:"tb-ed-panel-1","aria-labelledby":"tb-ed-tab-1",tabindex:0,hidden:!0}),b("div",{role:"tabpanel",id:"tb-ed-panel-2","aria-labelledby":"tb-ed-tab-2",tabindex:0,hidden:!0})],Rt=b("div",{class:"tb-ed-box"},Mt,...dt),ot=b("p",{class:"tb-ed-foot"}),mt=()=>ct.value,Yt=()=>p,kt=f=>{vt.forEach((v,E)=>{v.setAttribute("aria-selected",E===f?"true":"false"),v.tabIndex=E===f?0:-1,dt[E].hidden=E!==f}),f===1&&Ot(),f===2&&(dt[2].textContent="",dt[2].append(to(Yt(),mt())))};vt.forEach((f,v)=>{f.addEventListener("click",()=>kt(v)),f.addEventListener("keydown",E=>{let C=E.key==="ArrowRight"?1:E.key==="ArrowLeft"?-1:0;if(!C)return;E.preventDefault();let H=(v+C+vt.length)%vt.length;kt(H),vt[H].focus()})});let Lt=0,Ot=()=>{let f=dt[1];f.textContent="",f.className="tb-ed-panel tb-ed-preview";let v=b("p",{class:"tb-ed-muted",text:"Rendering\\u2026"});f.append(v);let E=++Lt;fetch("https://api.github.com/markdown",{method:"POST",headers:{Accept:"text/html","Content-Type":"application/json"},body:JSON.stringify({text:Jn(mt()),mode:"markdown"})}).then(C=>C.ok?C.text():Promise.reject(new Error(String(C.status)))).then(C=>{E===Lt&&(f.textContent="",f.append(Qn(C)))}).catch(()=>{E===Lt&&(v.textContent="Preview isn\\u2019t available right now. Your text is safe; the Changes tab still works.")})};ct.addEventListener("input",()=>{m=mt()!==p,Z.disabled=!m});let R=b("div",{class:"tb-ed-scrim",hidden:!0}),It=b("div",{class:"tb-ed-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-dlg-title",tabindex:-1});R.append(It),w.append(R);let $t=(f,v,E,C=!1)=>{E.id=f;let H=b("p",{class:"tb-ed-err",id:`${f}-err`}),D=b("label",{for:f,text:v},C?b("span",{class:"tb-ed-opt",text:" (optional)"}):null);return{wrap:b("div",{class:"tb-ed-field"},D,E,H),control:E,err:H}},W=$t("tb-ed-msg","What did you change, and why?",b("textarea",{rows:2,maxlength:de,autocomplete:"off","aria-describedby":"tb-ed-msg-hint"}));W.wrap.append(b("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-msg-hint",text:"Signed in with GitHub, you\'re notified there when the authors accept or decline it."}));let Ht=document.querySelector(".tb-page-controls")?.dataset.privacy,bt=$t("tb-ed-desc","Extended description",b("textarea",{rows:3,maxlength:5e3}),!0),Dt=b("input",{type:"checkbox",id:"tb-ed-urgent","aria-describedby":"tb-ed-urgent-hint"}),Pt=b("div",{class:"tb-ed-field tb-ed-urgent"},b("label",{},Dt,"This is urgent"),b("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-urgent-hint",text:"For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary."})),ut=b("div",{class:"tb-ed-who"}),Y=b("div",{class:"tb-ed-what"},te(We)),qt=b("span");Y.append(qt);let Nt=b("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),ht=b("button",{type:"submit",class:"tb-ed-btn tb-ed-primary",text:"Propose changes"}),ft=b("form",{novalidate:!0},b("h2",{id:"tb-ed-dlg-title",text:"Propose changes"}),W.wrap,bt.wrap,Pt,ut,Y,Ht?b("p",{class:"tb-ed-muted tb-ed-hint tb-ed-published"},"Your proposal is published openly on GitHub, under the book\'s licence. ",b("a",{href:Ht,text:"How contributions are handled"})):null,b("div",{class:"tb-ed-row"},Nt,ht)),Q=b("div",{class:"tb-ed-result",tabindex:-1,hidden:!0});It.append(ft,Q);let Ft=()=>{if(ut.textContent="",h){let f=b("img",{src:`https://avatars.githubusercontent.com/u/${h.id}?s=56`,alt:""}),v=b("button",{type:"button",class:"tb-ed-link",text:"Sign out"});v.addEventListener("click",()=>{h=null,ue(null),Ft()}),ut.append(f,b("span",{},"Signed in as ",b("strong",{text:`@${h.login}`})," \\u2014 this edit will be credited to your GitHub account."),v)}else ut.append(L(),b("span",{class:"tb-ed-muted",text:"to send your change. What you wrote is kept."}))},L=()=>{let f=b("button",{type:"button",class:"tb-ed-btn tb-ed-gh"},te(Kn),"Sign in with GitHub");return f.addEventListener("click",()=>st(f)),f},I=()=>{U.textContent="";let f=L(),v=b("p",{class:"tb-ed-muted"},"No GitHub account? ");if(t.suggest){let E=b("button",{type:"button",class:"tb-ed-link",text:"Suggest an edit"});E.addEventListener("click",()=>{Vt(),t.suggest()}),v.append(E," instead: it needs no account.")}else v.append("Use \\u201CSuggest an edit\\u201D under the page title instead: it needs no account.");U.append(b("h2",{text:"Sign in to edit"}),b("p",{text:"Editing a page needs a GitHub account, so your change is credited to you. Signing in opens a GitHub window; you come straight back here."}),b("p",{},f),v),j.hidden=!0,U.hidden=!1,f.focus()},P=f=>{if(f.origin!==n)return;let v=f.data;if(!(!v||v.type!=="tb-github-identity")){if(x=null,v.error||typeof v.token!="string"||typeof v.login!="string"){t.track("github_signin",{outcome:v.error==="denied"?"cancelled":"error"});return}if(h={token:v.token,login:v.login,id:Number(v.id)||0,name:v.name??"",at:Date.now()},ue(h),t.track("github_signin",{outcome:"success"}),!$)return Fe();Ft(),R.hidden||W.control.focus()}},st=f=>{let v=`${o}?origin=${encodeURIComponent(location.origin)}`;x=window.open(v,"tb-github-signin","popup,width=560,height=720"),!x&&!f.parentElement?.querySelector(".tb-ed-err")&&f.after(b("p",{class:"tb-ed-err",role:"alert",text:"Your browser blocked the sign-in window. Allow pop-ups for this site, then try again."}))};window.addEventListener("message",P);let Tt=(f,v)=>{f.control.setAttribute("aria-invalid","true"),f.control.setAttribute("aria-describedby",f.err.id),f.err.textContent=v},K=f=>{f.control.removeAttribute("aria-invalid"),f.control.removeAttribute("aria-describedby"),f.err.textContent=""};W.control.addEventListener("input",()=>K(W));let V=()=>{qt.textContent="",qt.append("This creates a new branch and opens a proposal to merge it into ",b("code",{text:d}),". Nothing changes in the book until an editor accepts it."),Ft(),ft.hidden=!1,Q.hidden=!0,R.hidden=!1,W.control.focus()},rt=()=>{R.hidden=!0,Z.focus()};Z.addEventListener("click",V),Nt.addEventListener("click",rt),R.addEventListener("mousedown",f=>{f.target===R&&!g&&rt()});let tt=(f,v,E,C)=>{if(!w.isConnected)return;Q.textContent="",Q.append(b("h2",{text:f}),b("p",{text:v}));let H=Qt(E?.href,location.origin);H&&Q.append(b("p",{class:"tb-ed-follow"},"Follow your suggestion: ",b("a",{href:H,text:H}))),E&&Q.append(b("p",{},b("a",{href:E.href,target:"_blank",rel:"noopener",text:E.text})));let D=b("button",{type:"button",class:`tb-ed-btn${C?" tb-ed-primary":""}`,text:C?"Back to my edit":"Close"});D.addEventListener("click",C?()=>{Q.hidden=!0,ft.hidden=!1,ht.focus()}:()=>Kt(!0)),Q.append(b("div",{class:"tb-ed-row"},D)),ft.hidden=!0,Q.hidden=!1,Q.focus()};ft.addEventListener("submit",f=>{if(f.preventDefault(),g)return;let v=null;K(W);let E=W.control.value.trim().length;if(E<ce||E>de?(Tt(W,E<ce?`Please say what you changed and why, in at least ${ce} characters.`:`Please keep it under ${de} characters.`),v=W.control):h||(v=ut.querySelector("button")),v){v.focus();return}let C={mode:i,path:t.path,baseSha:c,title:i==="paragraph"&&l?`Edit \\xB6${l} of ${a}`:`Update ${a}`,summary:W.control.value.trim().replace(/\\s+/g," "),description:bt.control.value.trim()};i==="page"?C.content=mt():(C.startLine=u.start,C.original=u.text,C.replacement=mt(),l&&(C.paragraph=l)),C.identity=h.token,Dt.checked&&(C.urgent=!0),g=!0,ht.disabled=!0,ht.textContent="Proposing\\u2026";let H=A=new AbortController,D=setTimeout(()=>H.abort(),ze);Zt(t.endpoint,JSON.stringify(C),{signal:H.signal,onWait:()=>{clearTimeout(D),ht.textContent=Jt}}).then(async B=>{let Xt=null;try{Xt=await B.json()}catch{Xt=null}if(B.status===401&&h&&(h=null,ue(null),Ft()),!B.ok)throw Object.assign(new Error(String(B.status)),{userMessage:Ye(Xt)});return Xt}).then(B=>{m=!1,B.fallback&&typeof B.issueUrl=="string"?(t.track("page_edit_submitted",{outcome:"issue",mode:i}),tt("Sent to the editors","The page changed while you were editing, so your change couldn\\u2019t be applied automatically. We\\u2019ve sent it to the editors as a suggestion instead, with exactly what you changed.",{href:B.issueUrl,text:"Follow it on GitHub"},!1)):(t.track("page_edit_submitted",{outcome:"proposed",mode:i}),tt("Proposal opened","Thank you. An editor will review your change and merge it into the book, or reply to it.",typeof B.prUrl=="string"?{href:B.prUrl,text:"View your proposal on GitHub"}:null,!1))}).catch(B=>{t.track("page_edit_submitted",{outcome:"error",mode:i}),tt("That did not go through",B&&B.userMessage||"Something went wrong sending your change \\u2014 nothing was lost. Try again in a moment.",null,!0)}).finally(()=>{clearTimeout(D),A===H&&(A=null),g=!1,ht.disabled=!1,ht.textContent="Propose changes"})});let St=f=>Array.from(f.querySelectorAll("a[href], button, input, textarea, select, [tabindex]")).filter(v=>!v.disabled&&v.tabIndex>=0&&!v.closest("[hidden]")),Ae=f=>{if(f.key==="Escape"){f.preventDefault(),R.hidden?Ut():g||(!Q.hidden&&ft.hidden&&!m?Kt(!0):rt());return}if(f.key!=="Tab")return;let v=R.hidden?w:It,E=St(v);if(!E.length){f.preventDefault(),v.focus();return}let C=E.indexOf(document.activeElement);(f.shiftKey?C<=0:C===-1||C===E.length-1)&&(f.preventDefault(),E[f.shiftKey?E.length-1:0].focus())},Me=f=>{m&&(f.preventDefault(),f.returnValue="")},Kt=(f=!1)=>{if(!f&&m)return Ut();m=!1,_t.test(location.hash)?history.back():Vt()},He=()=>{if(!_t.test(location.hash)){if(m)return history.pushState(je,"",T),Ut();Vt()}},Vt=()=>{ee=null,A?.abort(),x?.close(),document.removeEventListener("keydown",Ae,!0),window.removeEventListener("message",P),window.removeEventListener("beforeunload",Me),window.removeEventListener("popstate",He),w.remove(),document.body.style.overflow=e,t.trigger.isConnected&&t.trigger.focus({preventScroll:!0}),window.scrollTo(0,S)},Ut=()=>{if(!m)return Kt(!0);X.hidden=!1,nt.focus()};it.addEventListener("click",()=>Kt(!0)),nt.addEventListener("click",()=>{X.hidden=!0,ct.focus()}),F.addEventListener("click",Ut),G.addEventListener("click",Ut),document.addEventListener("keydown",Ae,!0),window.addEventListener("beforeunload",Me),window.addEventListener("popstate",He),ee=Vt,t.push!==!1&&history.pushState(je,"",T),document.body.style.overflow="hidden",document.body.append(w),F.focus(),t.track("page_editor_opened",{mode:i});let Hn=f=>{j.textContent="",j.removeAttribute("class"),j.append(f+" ",b("a",{href:t.githubHref,target:"_blank",rel:"noopener noreferrer",text:"Open it on GitHub instead \\u2197"}))},Fe=()=>{if(!h)return I();$=!0,U.hidden=!0,j.hidden=!1;let f=new AbortController,v=setTimeout(()=>f.abort(),ze);fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}`,{signal:f.signal}).then(async E=>{let C=null;try{C=await E.json()}catch{C=null}if(!E.ok)throw Object.assign(new Error(String(E.status)),{userMessage:Ye(C)});return C}).then(E=>{if(w.isConnected){if(typeof E?.content!="string"||typeof E.sha!="string")throw new Error("bad source");if(r=E.content,c=E.sha,d=typeof E.branch=="string"?E.branch:d,k.lastChild.textContent=d,gt.hidden=!t.builtBlob||t.builtBlob===c,i==="paragraph"&&(u=t.para?De(r,t.para.textContent??"",l):null,u||(i="page",N.textContent="",pt.textContent=`We couldn\\u2019t find \\xB6${l} on its own in the page\\u2019s source (it may have changed since this page was published), so here is the whole page.`,pt.hidden=!1)),i==="paragraph"&&u){Rt.classList.add("tb-ed-para");let C=r.split(`\n`),H=u.text.split(`\n`).length,D=C.slice(Math.max(0,u.start-3),u.start).join(`\n`).trim(),B=C.slice(u.start+H,u.start+H+3).join(`\n`).trim();_.textContent=D.length>220?`\\u2026${D.slice(-220)}`:D,Et.textContent=B.length>220?`${B.slice(0,220)}\\u2026`:B,_.hidden=!D,Et.hidden=!B,p=u.text,ot.textContent="You\\u2019re editing one paragraph, in Markdown. Your change is proposed to the editors, who decide whether it goes in.",Fn(u.text)}else p=r,ot.textContent="This is the page\\u2019s source, in Markdown. Your change is proposed to the editors, who decide whether it goes in.";ct.value=p,j.remove(),At.append(Rt,ot),ct.setSelectionRange(0,0),ct.focus()}}).catch(E=>{w.isConnected&&Hn(E&&E.userMessage||"We couldn\\u2019t load this page\\u2019s source just now.")}).finally(()=>clearTimeout(v))},Fn=async f=>{try{let E=await(await fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}&pending=1`)).json(),C=await eo(f),H=(E.pending??[]).filter(D=>typeof D.url=="string"&&/^https:\\/\\/github\\.com\\//.test(D.url)&&(D.original?D.original===C:D.paragraph===l));if(!H.length||!w.isConnected)return;lt.replaceChildren(`${H.length} pending change${H.length===1?"":"s"} on this paragraph \\xB7 `,...H.flatMap((D,B)=>[...B?[", "]:[],b("a",{href:D.url,target:"_blank",rel:"noopener",text:H.length===1?"view it":`view ${B+1}`})])),lt.hidden=!1}catch{}};Fe()};async function eo(t){let e=new TextEncoder().encode(t.replace(/\\r\\n/g,`\n`).trim()),n=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(n)].map(o=>o.toString(16).padStart(2,"0")).join("").slice(0,16)}var Qe=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],no=[0,3.5,5,6.5],Je=50,et=10,z=20,q=t=>Date.UTC(+t.slice(0,4),+t.slice(5,7)-1,+t.slice(8,10))/864e5,Bt=t=>`${+t.slice(8,10)} ${Qe[+t.slice(5,7)-1]} ${t.slice(0,4)}`,yt=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),ge=t=>new Date(t*864e5).toISOString().slice(0,10),oo=(t,e)=>{let n=[];for(let o of t){let s=n.at(-1);s&&e(o.date)-e(s.at(-1).date)<12?s.push(o):n.push([o])}return n},ro=(t,e,n,o,s="",a="")=>{let l=g=>et+(q(g)-n)/Math.max(1,o-n)*(e-2*et),i=t.dots.filter(g=>q(g.date)>=n&&q(g.date)<=o),r=[`<svg class="tb-tl-svg" viewBox="0 0 ${e} ${Je}" width="${e}" height="${Je}" role="group" aria-label="Versions, ${yt(Bt(ge(n)))} to ${yt(Bt(ge(o)))}" tabindex="0" xmlns="http://www.w3.org/2000/svg">`],c=t.dots.find(g=>g.id===s),d=t.dots.find(g=>g.id===a);if(c&&d){let[g,m]=[l(c.date),l(d.date)].map(x=>Math.min(e-et,Math.max(et,x))).sort((x,A)=>x-A);r.push(`<rect class="tb-tl-span" x="${g.toFixed(1)}" y="${z-6}" width="${Math.max(2,m-g).toFixed(1)}" height="12" rx="6"/>`)}r.push(`<line class="tb-tl-line" x1="${et}" x2="${e-et}" y1="${z}" y2="${z}"/>`);let u=-1/0,p=!1,h=ge(n);for(let[g,m]=[+h.slice(0,4),+h.slice(5,7)];;m===12?(g++,m=1):m++){let x=`${g}-${String(m).padStart(2,"0")}-01`;if(q(x)>o)break;let A=m===12?`${g+1}-01-01`:`${g}-${String(m+1).padStart(2,"0")}-01`,$=Math.max(et,l(x)),S=Math.min(e-et,l(A));q(x)>=n&&r.push(`<line class="tb-tl-tick" x1="${$.toFixed(1)}" x2="${$.toFixed(1)}" y1="${z-3}" y2="${z+3}"/>`);let T=($+S)/2;S-$>4&&T-u>=28&&(r.push(`<text class="tb-tl-month" x="${T.toFixed(1)}" y="${z+15}">${Qe[m-1]}</text>`),(!p||m===1)&&r.push(`<text class="tb-tl-year" x="${T.toFixed(1)}" y="${z+27}">${g}</text>`),p=!0,u=T)}for(let g of t.releases){if(q(g.date)<n||q(g.date)>o)continue;let m=l(g.date).toFixed(1);r.push(`<line class="tb-tl-rel" x1="${m}" x2="${m}" y1="${z-10}" y2="${z}"/><text class="tb-tl-reltag" x="${m}" y="${z-11}">${yt(g.tag.replace(/^v/,""))}</text>`)}o>=q(t.end)&&r.push(`<line class="tb-tl-today" x1="${e-et}" x2="${e-et}" y1="${z-5}" y2="${z+5}"/>`);for(let g of oo(i,l)){let m=(g.reduce((S,T)=>S+l(T.date),0)/g.length).toFixed(1),x=g.some(S=>S.id===t.current),A=g.some(S=>S.id===s||S.id===a),$=S=>`tb-tl-s${S}${x?" tb-tl-cur":""}${A?" tb-tl-end":""}`;if(g.length===1){let S=g[0];r.push(`<a class="tb-tl-dot" href="${yt(S.href)}" data-id="${S.id}" data-router-ignore aria-label="${yt(Bt(S.date))}"${x?\' aria-current="page"\':""}><title>${yt(Bt(S.date))}</title><circle class="tb-tl-hit" cx="${m}" cy="${z}" r="11"/><circle class="${$(S.shade)}" cx="${m}" cy="${z}" r="${no[S.shade]+(x?2:0)}"/></a>`)}else{let S=`${g.length} versions, ${Bt(g[0].date)} to ${Bt(g.at(-1).date)}: tap to zoom in`;r.push(`<a class="tb-tl-dot tb-tl-group" href="${yt((g.find(T=>T.id===t.current)??g.at(-1)).href)}" data-ids="${g.map(T=>T.id).join(" ")}" data-router-ignore aria-label="${yt(S)}"${x?\' aria-current="page"\':""}><title>${yt(S)}</title><circle class="tb-tl-hit" cx="${m}" cy="${z}" r="11"/><circle class="${$(3)}" cx="${m}" cy="${z}" r="8"/><text class="tb-tl-count" x="${m}" y="${z+3.5}">${g.length}</text></a>`)}}return r.push("</svg>"),r.join("")},Ze=(t,e,n,o=24)=>{let s=null,a=o;for(let l of t){let i=Math.abs(n(l.date)-e);i<=a&&([s,a]=[l,i])}return s},so=(t,e,n=1e4)=>{let o=t[0],s=t.at(-1),[a,l]=[+o.slice(0,4),+o.slice(5,7)],i=`${l===12?a+1:a}-${String(l===12?1:l+1).padStart(2,"0")}-01`,r=[q(`${o.slice(0,7)}-01`),Math.max(q(i)-1,q(s))],c=t.map(h=>q(h.slice(0,10))),u=Math.min(...c.slice(1).map((h,g)=>h-c[g]))*(n-2*et)/(r[1]-r[0])>=12,p=e[0]>=r[0]&&e[1]<=r[1];return u&&!p?r:[c[0]-1,c.at(-1)+1]},tn=t=>{let e=t.querySelector(".tb-tl");if(!e||e.dataset.tbWired)return;e.dataset.tbWired="1";let n;try{n=JSON.parse(e.dataset.tl??"")}catch{return}let o=e.dataset.from??"",s=e.dataset.to??"",a=[q(n.start),Math.max(q(n.end),q(n.start)+1)],l=a,i=document.createElement("span");i.className="tb-tl-tip",i.hidden=!0;let r=document.createElement("button");r.type="button",r.className="tb-tl-all",r.textContent="All",r.hidden=!0;let c=()=>Math.max(160,Math.round(e.clientWidth)),d=w=>et+(q(w)-l[0])/Math.max(1,l[1]-l[0])*(c()-2*et),u=()=>{e.innerHTML=ro(n,c(),l[0],l[1],o,s),e.append(i,r),r.hidden=l===a};u(),new ResizeObserver(()=>u()).observe(e),r.addEventListener("click",()=>{l=a,u()});let p=null,h=null,g=w=>{let k=e.querySelector("svg");return w.clientX-k.getBoundingClientRect().left},m=(w,k)=>{h=w,i.hidden=!w,w&&(i.textContent=Bt(w.date),i.style.left=`${Math.min(c()-40,Math.max(40,k))}px`,e.querySelectorAll(".tb-tl-pick").forEach(M=>M.classList.remove("tb-tl-pick")),e.querySelector(`[data-id="${w.id}"]`)?.classList.add("tb-tl-pick"))},x=()=>n.dots.filter(w=>q(w.date)>=l[0]&&q(w.date)<=l[1]),A=w=>{l=so(w.dataset.ids.split(" "),l,c()),u(),e.querySelector("svg")?.focus()};e.addEventListener("pointerdown",w=>{w.target.closest(".tb-tl-all")||(p={x:w.clientX,moved:!1},e.setPointerCapture(w.pointerId))}),e.addEventListener("pointermove",w=>{p&&(Math.abs(w.clientX-p.x)>6&&(p.moved=!0),p.moved&&m(Ze(x(),g(w),d,1/0),g(w)))});let $=(w,k)=>{if(!p)return;let M=p.moved;if(p=null,i.hidden=!0,!k)return;if(M){h&&h.id!==n.current&&(location.href=h.href);return}let N=document.elementFromPoint(w.clientX,w.clientY)?.closest(".tb-tl-group");if(N)return A(N);let F=Ze(x(),g(w),d);F&&F.id!==n.current&&(location.href=F.href)};e.addEventListener("pointerup",w=>$(w,!0)),e.addEventListener("pointercancel",w=>$(w,!1)),e.addEventListener("click",w=>{let k=w.target.closest(".tb-tl-dot");!k&&w.target!==e||(w.preventDefault(),!(w.detail!==0||!k)&&(k.classList.contains("tb-tl-group")?A(k):location.href=k.getAttribute("href")))}),e.addEventListener("keydown",w=>{if(w.key==="Escape"&&l!==a){l=a,u();return}if(w.key!=="ArrowLeft"&&w.key!=="ArrowRight")return;let k=n.dots.findIndex(N=>N.id===n.current),M=n.dots[k+(w.key==="ArrowLeft"?-1:1)];M&&(w.preventDefault(),location.href=M.href)});let S=scrollY,T=()=>{let w=scrollY;if(Math.abs(w-S)<12)return;let k=w>S&&w>160;if(k!==t.classList.contains("tb-vbar-small")){let M=t.nextElementSibling,N=()=>M?.offsetTop??0,F=N();if(t.classList.toggle("tb-vbar-small",k),t.style.marginBottom="",k)for(let O=0;O<2;O++)t.style.marginBottom=`${parseFloat(getComputedStyle(t).marginBottom)+F-N()}px`}S=w};addEventListener("scroll",T,{passive:!0}),window.addCleanup?.(()=>removeEventListener("scroll",T))};var me=/^\\d{4}-\\d{2}-\\d{2}(?:-\\d+)?$/,ao=t=>t==="/"?"/index":t.endsWith("/")?`${t}index`:t,be=(t,e)=>{let n=t.versions.find(o=>o.id===e);return n?n.folded?t.versions.find(o=>!o.folded&&o.date===n.date)?.id??null:n.id:null},io=(t,e)=>{let n=new URLSearchParams(e),o=n.get("version")??n.get("changes"),s=ao(t.path);if(o&&me.test(o)){let l=be(t,o);return l?`${s}/v/${l}`:null}let a=n.get("compare")?.split("..");if(a?.length===2&&me.test(a[0])&&me.test(a[1])){let l=be(t,a[0]),i=be(t,a[1]);if(l&&i)return`/compare${s}?from=${l}&to=${i}`}return null},nn=async(t,e)=>{let n=new URLSearchParams(location.search);if(!(!n.has("version")&&!n.has("changes")&&!n.has("compare")))try{let o=await fetch(t,{headers:{Accept:"application/json"}}),a=Ue(await o.json())?.pages.find(i=>i.source===e),l=a&&io(a,location.search);l&&location.replace(l)}catch{}},lo=(t,e)=>t.find(n=>n.getBoundingClientRect().top>e+32)??t[0]??null,en=t=>{for(let e=t?.closest("details");e;e=e.parentElement?.closest("details")??null)e.open=!0},he=()=>{document.documentElement.classList.add("tb-embed");let t=()=>parent!==window&&parent.postMessage({tbHistoryHeight:document.documentElement.scrollHeight},"*");new ResizeObserver(t).observe(document.body),t();for(let e of Array.from(document.querySelectorAll("a[href]")))new URL(e.href,location.href).pathname!==location.pathname&&(e.target="_blank",e.rel="noopener")},on=()=>{let t=document.documentElement;if(!t.classList.contains("tb-history-mode")||t.dataset.tbHistoryWired)return;t.dataset.tbHistoryWired="1",new URLSearchParams(location.search).get("embed")==="1"&&he();let e=document.getElementById("tb-vbar"),n=()=>e?(parseFloat(getComputedStyle(e).top)||0)+e.offsetHeight+8:0,o=()=>{let a=decodeURIComponent(location.hash.slice(1)),l=a?document.getElementById(a):null;l&&(en(l),l.classList.add("tb-follow-hit"),setTimeout(()=>l.classList.remove("tb-follow-hit"),2500),l.scrollIntoView({block:"center"}))};o(),addEventListener("hashchange",o),e?.querySelector(".tb-vbar-next")?.addEventListener("click",a=>{let l=Array.from(document.querySelectorAll(".tb-v-chg")),i=lo(l,n());if(!i)return;a.preventDefault();let r=i.nextElementSibling??i;en(r),r.classList.add("tb-follow-hit"),setTimeout(()=>r.classList.remove("tb-follow-hit"),1500),window.scrollTo({top:scrollY+i.getBoundingClientRect().top-n(),behavior:"smooth"}),history.replaceState(history.state,"",`#${i.id}`)}),e&&tn(e);let s=e?.querySelector(".tb-vbar-cmp form");s?.querySelector("select")?.addEventListener("change",()=>s.requestSubmit()),s?.classList.add("tb-js")};var co=(t,e,n)=>{let o=new URLSearchParams(e).get("page");if(o&&/^[a-z0-9-]{1,120}$/.test(o)){let r=t.querySelector(`.tb-hg-row[data-key="${o}"] .tb-hg-name`);if(r)return r.href}let s=/^#((?:v|pr|issue)-[a-z0-9-]{1,160})$/.exec(n);if(!s)return null;let a=t.getElementById(s[1]);if(a?.classList.contains("tb-hg-go")&&a.dataset.href)return new URL(a.dataset.href,location.href).href;let l=/^(pr|issue)-(\\d{1,7})$/.exec(s[1]),i=t.querySelector("[data-tb-book-history]")?.dataset.repo??"";return l&&/^[\\w.-]+\\/[\\w.-]+$/.test(i)?`https://github.com/${i}/${l[1]==="pr"?"pull":"issues"}/${l[2]}`:null},sn=t=>{if(t.dataset.tbWired)return;t.dataset.tbWired="1",new URLSearchParams(location.search).get("embed")==="1"&&he();let e=()=>{let o=co(document,location.search,location.hash);o&&location.replace(o)};e(),uo(t);let n=()=>t.isConnected?e():removeEventListener("hashchange",n);addEventListener("hashchange",n)},rn=(t,e)=>{t.classList.add("tb-hg-js"),t.querySelectorAll(".tb-hg-hit").forEach(s=>s.classList.remove("tb-hg-hit")),t.querySelectorAll(".tb-hg-day.tb-on").forEach(s=>s.classList.remove("tb-on")),t.querySelectorAll(".tb-btl-dot.tb-on").forEach(s=>s.classList.remove("tb-on"));let n=e?Array.from(t.querySelectorAll(".tb-hg-day")).find(s=>(s.dataset.days??"").split(" ").includes(e)):null;if(!n)return null;n.classList.add("tb-on");let o=(n.dataset.days??"").split(" ");t.querySelector(`.tb-btl-dot[data-day="${o[0]}"]`)?.classList.add("tb-on");for(let s of t.querySelectorAll("td[data-days]"))(s.dataset.days??"").split(" ").some(a=>o.includes(a))&&s.classList.add("tb-hg-hit");return n},uo=t=>{let e=/^\\d{4}-\\d{2}-\\d{2}$/,n=new URLSearchParams(location.search).get("day");n&&e.test(n)&&rn(t,n),t.addEventListener("click",o=>{let s=o.target.closest(".tb-btl-dot"),a=s?.dataset.day;if(!s||!a||!e.test(a))return;o.preventDefault();let l=rn(t,a),i=new URL(location.href);i.searchParams.set("day",a),i.hash="",history.replaceState(history.state,"",i),l?.scrollIntoView({block:"nearest"})})};var ln={"CC-BY-4.0":{name:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/"},"CC-BY-SA-4.0":{name:"CC BY-SA 4.0",url:"https://creativecommons.org/licenses/by-sa/4.0/"},"CC-BY-NC-4.0":{name:"CC BY-NC 4.0",url:"https://creativecommons.org/licenses/by-nc/4.0/"},"CC-BY-NC-SA-4.0":{name:"CC BY-NC-SA 4.0",url:"https://creativecommons.org/licenses/by-nc-sa/4.0/"},"CC0-1.0":{name:"CC0 1.0",url:"https://creativecommons.org/publicdomain/zero/1.0/"}},cn=t=>t.split(/\\s*(?:,|&|\\band\\b)\\s*/).map(e=>e.trim()).filter(Boolean),po=t=>{let e=t.split(/\\s+/).filter(Boolean);return e.length<2?t:`${e.pop()}, ${e.map(o=>`${o.charAt(0).toUpperCase()}.`).join(" ")}`},go=t=>t.length<=1?t[0]??"":t.length===2?`${t[0]}, & ${t[1]}`:`${t.slice(0,-1).join(", ")}, & ${t.at(-1)}`,an=t=>/[.?!]$/.test(t)?t:`${t}.`,dn=t=>{let e=go(cn(t.authors).map(po)),n=t.accessed.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),o=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",s=[],a=o?[{text:`${an(o)} `},...t.bookTitle?[{text:"In "},{text:t.bookTitle,italic:!0},{text:". "}]:[]]:t.bookTitle?[{text:t.bookTitle,italic:!0},{text:". "}]:[];if(e)s.push({text:`${an(e)} (n.d.). `},...a);else if(a.length){let[l,...i]=a;s.push({...l,text:l.text.replace(/ $/,"")},{text:" (n.d.). "},...i)}else s.push({text:"(n.d.). "});return s.push({text:`Retrieved ${n}, from ${t.url}`}),s},xe=t=>{let e=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",n=ln[t.licence],o=[{text:`\\u201C${e||t.bookTitle||t.url}\\u201D`}];return t.authors&&o.push({text:` by ${cn(t.authors).join(", ")}`}),e&&t.bookTitle&&o.push({text:", from "},{text:t.bookTitle,italic:!0}),o.push({text:`, ${t.url}`}),n?o.push({text:`, is licensed under ${n.name} (${n.url})`}):t.licence&&o.push({text:`, is licensed under ${t.licence}`}),o.push({text:"."}),o},we=t=>t.map(e=>e.text).join(""),ve=t=>ln[t]?.name??t,oe=[["apa","APA 7"],["chicago","Chicago"],["mla","MLA"],["harvard","Harvard"]],un=t=>{try{let e=JSON.parse(t.getElementById("tb-cite")?.textContent??"");return e&&e.version===1&&e.book?.URL&&e.styles?.book?e:null}catch{return null}},mo=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function pn(t,e,n,o=0){let s=e!=="book"&&t.chapter&&t.styles.chapter,a=s?t.chapter:t.book,l=s?t.styles.chapter:t.styles.book,i=e==="paragraph"&&s?o:0,r=i?`${a.URL}#p${i}`:a.URL,c=mo(n),d=n.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),u={};for(let[h]of oe)u[h]=(l[h]??[]).map(g=>({...g,text:g.text.replaceAll("{accessed-us}",d).replaceAll("{accessed}",c).replace(a.URL,i?`${r} (para. ${i})`:r)}));return{item:{...a,id:r,URL:r,accessed:{"date-parts":[[n.getFullYear(),n.getMonth()+1,n.getDate()]]},...i?{note:`para. ${i}`}:{}},styles:u}}var gn=t=>{let e=n=>n.literal??[n.given,n.family].filter(Boolean).join(" ");return t.author?.length?t.author.map(e).join(", "):t.editor?.length?`${t.editor.map(e).join(", ")} (${t.editor.length>1?"eds.":"ed."})`:""},zt=t=>t?.["date-parts"]?.[0]??[],Ct=t=>String(t??"").padStart(2,"0"),ye=t=>t.literal?t.literal:[t.family,t.given].filter(Boolean).join(", "),bo=t=>{let e=a=>a.normalize("NFKD").replace(/[^A-Za-z0-9]/g,""),n=t.author?.[0]??t.editor?.[0],o=e(n?.family??n?.literal??""),s=e((t.title.match(/[\\p{L}\\p{N}]+/gu)??[]).find(a=>a.length>3)??"");return`${o}${zt(t.issued)[0]??""}${s}`.toLowerCase()||"citation"},ho={chapter:"incollection",book:"book",report:"techreport"},fe=t=>t.replace(/\\\\/g,"\\\\textbackslash{}").replace(/([{}&%$#_])/g,"\\\\$1").replace(/~/g,"\\\\textasciitilde{}").replace(/\\^/g,"\\\\textasciicircum{}");function mn(t){let[e,n,o]=zt(t.issued),[s,a,l]=zt(t.accessed),i=u=>u?fe(u):void 0,r=u=>u?.map(p=>p.literal?`{${fe(p.literal)}}`:fe(ye(p))).join(" and "),d=[["author",r(t.author)],["editor",r(t.editor)],["title",i(t.title)],["booktitle",t.type==="chapter"?i(t["container-title"]):void 0],[t.type==="report"?"institution":"publisher",i(t.publisher)],["year",e?String(e):void 0],["date",e&&n&&o?`${e}-${Ct(n)}-${Ct(o)}`:void 0],["url",t.URL],["urldate",s?`${s}-${Ct(a)}-${Ct(l)}`:void 0],["doi",t.DOI],["language",i(t.language)],["note",i(t.note)],["keywords",i(t.keyword)],["abstract",i(t.abstract)]].filter(([,u])=>u).map(([u,p])=>`  ${u} = {${p}}`).join(`,\n`);return`@${ho[t.type]??"misc"}{${bo(t)},\n${d}\n}\n`}var fo={chapter:"CHAP",book:"BOOK",report:"RPRT"};function bn(t){let[e,n,o]=zt(t.issued),[s,a,l]=zt(t.accessed);return[["TY",fo[t.type]??"GEN"],["TI",t.title],...(t.author??[]).map(r=>["AU",ye(r)]),...(t.editor??[]).map(r=>["ED",ye(r)]),["T2",t["container-title"]],["PB",t.publisher],["PY",e?String(e):void 0],["DA",e?`${e}/${Ct(n)}/${Ct(o)}`:void 0],["UR",t.URL],["Y2",s?`${s}/${Ct(a)}/${Ct(l)}`:void 0],["DO",t.DOI],["LA",t.language],["AB",t.abstract],...(t.keyword??"").split(/,\\s*/).filter(Boolean).map(r=>["KW",r]),["N1",t.note]].filter(([,r])=>r).map(([r,c])=>`${r}  - ${c.replace(/\\s+/g," ")}`).concat("ER  - ","").join(`\\r\n`)}var hn=t=>JSON.stringify([t],null,2)+`\n`;var at=(t,e)=>{try{let n=window.tbTrack;typeof n=="function"&&(e?n(t,e):n(t))}catch{}},yo=()=>{try{let t=JSON.parse(sessionStorage.getItem("tb-gh-identity")??"null");return!t||typeof t.token!="string"||typeof t.login!="string"||typeof t.at!="number"||Date.now()-t.at>480*60*1e3?null:{token:t.token,login:t.login,name:typeof t.name=="string"?t.name:""}}catch{return null}},jt=(()=>{try{let t="tb-suggest-overlay",e="tb-suggest-style",n="tb-suggest-title",l=m=>{let x=m?.userMessage,A=typeof x=="string"?x.trim():"";return A?A.slice(0,200):null},i=()=>{if(document.getElementById(e))return;let m=document.createElement("style");m.id=e,m.textContent=`\n#${t} { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: flex-start;\n  justify-content: center; padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45);\n  font-family: var(--tb-font-ui, sans-serif); font-size: var(--tb-size-controls, 0.85rem);\n  line-height: 1.5; color: var(--tb-ink, #2B2B2B); }\n#${t} [hidden] { display: none !important; }\n#${t} .tb-sg-dialog { width: 100%; max-width: 34rem; padding: 1.5rem 1.5rem 1.25rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 12px; background: var(--tb-bg, #FFFFFF);\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n#${t} .tb-sg-head { display: flex; align-items: baseline; justify-content: space-between;\n  gap: 1rem; margin-bottom: 0.75rem; }\n#${t} h2 { margin: 0; font-family: var(--tb-font-ui, sans-serif); font-size: 1.15rem;\n  font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-intro { margin: 0 0 1rem; color: var(--tb-muted, #6E6E73); }\n#${t} .tb-sg-quote { margin: 0 0 1rem; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6);\n  color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-text, serif); }\n#${t} .tb-sg-field { margin-bottom: 0.9rem; }\n#${t} label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n#${t} .tb-sg-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n#${t} input:not([type="checkbox"]), #${t} textarea { display: block; width: 100%; box-sizing: border-box;\n  padding: 0.45rem 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: inherit;\n  font-size: 1rem; /* >=16px equivalent: stops iOS zooming on focus */ line-height: 1.45; }\n#${t} textarea { resize: vertical; min-height: 6rem; }\n#${t} input:focus-visible, #${t} textarea:focus-visible,\n#${t} button:focus-visible, #${t} a:focus-visible {\n  outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n#${t} input[readonly] { background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-muted, #6E6E73);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.9rem; }\n#${t} [aria-invalid="true"] { border-color: #B3261E; }\n#${t} .tb-sg-err { margin: 0.25rem 0 0; min-height: 0; color: #B3261E; }\n#${t} .tb-sg-count { margin: 0.25rem 0 0; color: var(--tb-muted, #6E6E73); }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n#${t} .tb-sg-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n#${t} input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n/* Honeypot: clipped the screen-reader-only way, NOT display:none. Bots skip\n   display:none fields; this one only works if it looks fillable. */\n#${t} .tb-sg-hp { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;\n  overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }\n#${t} .tb-sg-actions { display: flex; align-items: center; gap: 0.75rem; margin-top: 1.1rem; }\n#${t} button.tb-sg-btn { font: inherit; font-weight: 600; padding: 0.45rem 1.1rem;\n  border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 999px; background: var(--tb-accent, #7C6CF0);\n  color: var(--tb-on-accent, #FFFFFF); cursor: pointer; }\n#${t} button.tb-sg-btn:hover:not(:disabled) { background: var(--tb-accent-hover, #6A57E0);\n  border-color: var(--tb-accent-hover, #6A57E0); }\n#${t} button.tb-sg-btn:disabled { opacity: 0.6; cursor: default; }\n#${t} button.tb-sg-quiet { font: inherit; padding: 0.45rem 0.6rem; border: 0; background: none;\n  color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-quiet:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} button.tb-sg-close { font: inherit; font-size: 1.25rem; line-height: 1; padding: 0.15rem 0.35rem;\n  border: 0; background: none; color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-close:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-pane:focus { outline: none; }\n#${t} .tb-sg-pane-title { margin: 0 0 0.5rem; font-size: 1.05rem; font-weight: 600; }\n#${t} .tb-sg-pane p { margin: 0 0 0.75rem; }\n#${t} .tb-sg-pane a { color: var(--tb-accent, #7C6CF0); }\n@media (max-width: 768px) {\n  #${t} { padding: 0; align-items: stretch; }\n  #${t} .tb-sg-dialog { max-width: none; min-height: 100%; border: 0; border-radius: 0; }\n}\n@media print { #${t} { display: none !important; } }\n`,document.head.appendChild(m)},r=(m,x,A,$=!1)=>{let S=document.createElement("div");S.className="tb-sg-field";let T=document.createElement("label");if(T.setAttribute("for",m),T.textContent=x,$){let k=document.createElement("span");k.className="tb-sg-opt",k.textContent=" (optional)",T.append(k)}let w=document.createElement("p");return w.className="tb-sg-err",w.id=m+"-err",A.id=m,!$&&!A.readOnly&&(A.required=!0),S.append(T,A,w),{wrap:S,control:A,err:w,hintId:null}},c=m=>{let x=[];m.err.textContent&&x.push(m.err.id),m.hintId&&x.push(m.hintId),x.length?m.control.setAttribute("aria-describedby",x.join(" ")):m.control.removeAttribute("aria-describedby")},d=(m,x)=>{m.control.setAttribute("aria-invalid","true"),m.err.textContent=x,c(m)},u=m=>{m.control.hasAttribute("aria-invalid")&&(m.control.removeAttribute("aria-invalid"),m.err.textContent="",c(m))},p=null,h=(m,x,A,$,S)=>{if(p)return;let T=S==="note"&&!!$;i();let w=A,k=document.body.style.overflow,M=null,N=!1,F=document.createElement("div");F.id=t;let O=document.createElement("div");O.className="tb-sg-dialog",O.tabIndex=-1,O.setAttribute("role","dialog"),O.setAttribute("aria-modal","true"),O.setAttribute("aria-labelledby",n);let X=document.createElement("div");X.className="tb-sg-head";let it=document.createElement("h2");it.id=n,it.textContent=$?`Note to the authors about \\xB6${$.paragraph}`:"Suggest an edit";let nt=document.createElement("button");nt.type="button",nt.className="tb-sg-close",nt.textContent="\\xD7",nt.setAttribute("aria-label",T?"Close note form":"Close suggestion form"),X.append(it,nt);let J=document.createElement("form");J.noValidate=!0;let At=document.createElement("p");At.className="tb-sg-intro",At.textContent=$?"Your note goes to the authors as an issue on the book\'s repository, with a link to this paragraph.":"Spotted something to fix or improve? Describe the change and it goes to the maintainers as an issue.";let pt=document.createElement("blockquote");pt.className="tb-sg-quote",pt.textContent=T?$.text??$.quote:$?.quote??"";let gt=T?"":$?.text??"";pt.hidden=!pt.textContent||!!gt;let lt=yo(),j=document.createElement("input");j.type="text",j.name="name",j.autocomplete="name";let U=r("tb-sg-name","Your name",j),xt=document.createElement("p");if(xt.className="tb-sg-count",xt.id="tb-sg-credit",xt.textContent=T?"If the authors act on your note, you\'ll be credited by this name.":"If the authors accept your suggestion, you\'ll be credited by this name.",U.wrap.append(xt),U.hintId=xt.id,c(U),lt){j.value=lt.name||lt.login;let L=document.createElement("p");L.className="tb-sg-count",L.id="tb-sg-who",L.textContent=`Signed in as @${lt.login}: GitHub tells you when the authors answer.`,U.wrap.append(L),U.hintId=`${xt.id} ${L.id}`,c(U)}let wt=document.createElement("input");wt.type="text",wt.name="path",wt.readOnly=!0,wt.value=x;let vt=r("tb-sg-path","Page you are editing",wt),G=document.createElement("textarea");G.name="suggestion",G.rows=6,G.maxLength=5e3,G.value=gt;let Z=r("tb-sg-suggestion","Your suggested change",G),Mt=document.createElement("p");Mt.className="tb-sg-count",Mt.id="tb-sg-count",Z.hintId=Mt.id;let ct=()=>{let L=5e3-G.value.length;Mt.textContent=L+" character"+(L===1?"":"s")+" remaining"};ct(),c(Z),G.addEventListener("input",()=>{ct(),u(Z)}),Z.wrap.append(Mt);let _=document.createElement("textarea");_.name="reasoning",_.rows=3;let Et=T?r("tb-sg-reasoning","Your comment",_):r("tb-sg-reasoning","Comment",_,!0);T&&(_.rows=6,_.maxLength=5e3,_.addEventListener("input",()=>u(Et))),U.control.addEventListener("input",()=>u(U));let dt=document.createElement("div");dt.className="tb-sg-hp",dt.setAttribute("aria-hidden","true");let Rt=document.createElement("label");Rt.setAttribute("for","tb-sg-website"),Rt.textContent="Leave this field empty";let ot=document.createElement("input");ot.type="text",ot.name="website",ot.id="tb-sg-website",ot.tabIndex=-1,ot.autocomplete="off",ot.setAttribute("aria-hidden","true"),dt.append(Rt,ot);let mt=document.createElement("div");mt.className="tb-sg-field tb-sg-urgent";let Yt=document.createElement("label"),kt=document.createElement("input");kt.type="checkbox",kt.id="tb-sg-urgent",kt.setAttribute("aria-describedby","tb-sg-urgent-hint"),Yt.append(kt,"This is urgent");let Lt=document.createElement("p");Lt.className="tb-sg-count",Lt.id="tb-sg-urgent-hint",Lt.textContent="For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary.",mt.append(Yt,Lt);let Ot=document.createElement("div");Ot.className="tb-sg-actions";let R=document.createElement("button");R.type="submit",R.className="tb-sg-btn";let It=T?"Send comment":"Send suggestion";R.textContent=It;let $t=document.createElement("button");$t.type="button",$t.className="tb-sg-quiet",$t.textContent="Cancel",Ot.append(R,$t);let W=()=>G.value.replace(/\\s+/g," ").trim()===gt.replace(/\\s+/g," ").trim(),Ht=()=>(T||W())&&!_.value.trim(),bt=document.createElement("p");bt.className="tb-sg-count",bt.id="tb-sg-why-not",bt.textContent=T?"Write your comment to send.":gt?"Change the text above, or add a comment, to send.":"Describe the change, or add a comment, to send.",R.setAttribute("aria-describedby",bt.id);let Dt=()=>{bt.hidden=!Ht(),N||(R.disabled=Ht())};G.addEventListener("input",Dt),_.addEventListener("input",Dt);let Pt=document.querySelector(".tb-page-controls")?.dataset.privacy,ut=document.createElement("p");if(ut.className="tb-sg-count tb-sg-published",ut.append("Your name and text are published openly, under the book\'s licence. "),Pt){let L=document.createElement("a");L.href=Pt,L.textContent="How contributions are handled",ut.append(L)}J.append(At,pt,U.wrap,vt.wrap,...T?[]:[Z.wrap],Et.wrap,mt,dt,bt,...Pt?[ut]:[],Ot),Dt();let Y=document.createElement("div");Y.className="tb-sg-pane",Y.tabIndex=-1,Y.hidden=!0,O.append(X,J,Y),F.append(O);let qt=()=>{Y.hidden=!0,J.hidden=!1,G.focus()},Nt=(L,I,P,st=!1)=>{if(!F.isConnected)return;Y.textContent="";let Tt=document.createElement("p");Tt.className="tb-sg-pane-title",Tt.textContent=L;let K=document.createElement("p");K.textContent=I,Y.append(Tt,K);let V=Qt(P,location.origin);if(V){let tt=document.createElement("a");tt.href=V,tt.textContent=V;let St=document.createElement("p");St.className="tb-sg-follow",St.append("Follow your suggestion: ",tt),Y.append(St)}if(P){let tt=document.createElement("a");tt.href=P,tt.target="_blank",tt.rel="noopener",tt.textContent="View your suggestion on GitHub";let St=document.createElement("p");St.append(tt),Y.append(St)}let rt=document.createElement("button");rt.type="button",rt.className=st?"tb-sg-btn":"tb-sg-quiet",rt.textContent=st?"Back to my suggestion":"Close",rt.addEventListener("click",st?qt:()=>p?.()),Y.append(rt),J.hidden=!0,Y.hidden=!1,Y.focus()},ht=()=>Array.prototype.filter.call(O.querySelectorAll("a[href], button, input, textarea, select, [tabindex]"),L=>!L.disabled&&L.tabIndex>=0&&!L.closest("[hidden]")),ft=L=>{if(L.key==="Escape"){L.preventDefault(),p?.();return}if(L.key!=="Tab")return;let I=ht();if(!I.length){L.preventDefault(),O.focus();return}let P=I.indexOf(document.activeElement);L.shiftKey?P<=0&&(L.preventDefault(),I[I.length-1].focus()):(P===-1||P===I.length-1)&&(L.preventDefault(),I[0].focus())};p=()=>{if(p=null,M)try{M.abort()}catch{}document.removeEventListener("keydown",ft,!0),F.remove(),document.body.style.overflow=k,w.isConnected&&w.focus()},F.addEventListener("mousedown",L=>{L.target===F&&p?.()}),nt.addEventListener("click",()=>p?.()),$t.addEventListener("click",()=>p?.()),document.addEventListener("keydown",ft,!0);let Q=()=>{let L=null,I=(P,st)=>{d(P,st),L||(L=P.control)};for(let P of[U,Z,Et])u(P);return j.value.trim()||I(U,"Please add your name."),T&&!_.value.trim()?I(Et,"Please write your comment."):!T&&!G.value.trim()&&!W()?I(Z,"Please describe the change you would like."):G.value.length>5e3&&I(Z,"Please keep the suggestion under 5000 characters."),L&&L.focus(),!L},Ft=L=>{N=L,R.disabled=L||Ht(),R.textContent=L?"Sending\\u2026":It};J.addEventListener("submit",L=>{if(L.preventDefault(),N||Ht()||!Q())return;let I=T||W(),P={name:j.value.trim(),suggestion:(I?_:G).value.trim(),reasoning:I?"":_.value.trim(),path:x,website:ot.value,...$?{paragraph:$.paragraph,quote:!I&&gt?gt:$.quote,page:$.page,...$.anchor?{anchor:$.anchor}:{},...I?{note:!0}:{}}:{},...lt?{identity:lt.token}:{},...kt.checked?{urgent:!0}:{}};if(P.website){Nt("Thank you","Your suggestion has been received.");return}Ft(!0);let st=M=new AbortController,Tt=setTimeout(()=>st.abort(),1e4);Zt(m,JSON.stringify(P),{signal:st.signal,onWait:()=>{clearTimeout(Tt),R.textContent=Jt}}).then(async K=>{let V=null;try{V=await K.json()}catch{V=null}if(!K.ok){let rt=new Error(V?.error||"HTTP "+K.status);throw rt.userMessage=l(V),rt}return V}).then(K=>{at("suggest_edit_submitted",{outcome:"success"});let V=K?.issueUrl;Nt(T?"Thank you \\u2014 comment sent":"Thank you \\u2014 suggestion sent","A maintainer will pick this up. Keep this link to see what they decide:",typeof V=="string"?V:null)}).catch(K=>{at("suggest_edit_submitted",{outcome:"error"}),Nt("That did not go through",K&&K.userMessage||"Something went wrong sending your suggestion \\u2014 nothing was lost. Try again in a moment, or use the Edit link above.",null,!0)}).finally(()=>{clearTimeout(Tt),M===st&&(M=null),R.isConnected?Ft(!1):N=!1})}),document.body.style.overflow="hidden",document.body.appendChild(F),j.focus(),at($?"section_note_opened":"suggest_edit_opened")},g=((m,x,A,$,S)=>{try{h(m,x,A,$,S)}catch{p=null,document.getElementById(t)?.remove(),document.body.style.overflow=""}});return g.closeIfOpen=()=>p?.(),g}catch{return null}})(),fn="tb-pedit-style",wn=()=>{if(document.getElementById(fn))return;let t=document.createElement("style");t.id=fn,t.textContent=`\n[data-pnum] { position: relative; }\n[data-pnum] > button.tb-pedit { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum]:hover > button.tb-pedit { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pedit:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pedit { opacity: 0.5; } }\n@media (max-width: 800px) { [data-pnum] > button.tb-pedit { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; } }\n/* The note button: in the pencil\'s place, or just below it where there is one. */\n[data-pnum] > button.tb-pnote { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum] > button.tb-pedit + button.tb-pnote { top: calc(0.2em + 2rem); }\n[data-pnum]:hover > button.tb-pnote { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pnote:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pnote { opacity: 0.5; } }\n@media (max-width: 800px) {\n  [data-pnum] > button.tb-pnote { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; }\n  [data-pnum] > button.tb-pedit + button.tb-pnote { top: -1.55rem; right: 1.6rem; }\n}\n.popover button.tb-pedit, .popover button.tb-pnote { display: none; }\n@media print { button.tb-pedit, button.tb-pnote { display: none !important; } }\n`,document.head.appendChild(t)},vn=()=>{let t=document.createElement("button");t.type="button",t.className="tb-pedit",t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="Edit this paragraph";let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","15"),e.setAttribute("height","15");let n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",Ve),n.setAttribute("fill","currentColor"),e.append(n),t.append(e),t},xo="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z",se=t=>(t.textContent??"").replace(/\\s+/g," ").trim(),$e=()=>{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.rangeCount)return;let e=vo(t.getRangeAt(0));if(!e)return;let n=Te(t.getRangeAt(0).startContainer);return{paragraph:e.start,quote:kn(n),page:wo(),text:e.exact,anchor:e}},wo=()=>location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/"),Te=t=>(t instanceof Element?t:t.parentElement)?.closest("article [data-pnum]"),Ee=t=>t.replace(/\\s+/g," "),En=()=>document.querySelector("[data-source-commit]")?.dataset.sourceCommit??"",vo=t=>{let e=Te(t.startContainer),n=Te(t.endContainer)??e;if(!e||!n||e.closest(".popover"))return;let o=Ee(t.toString()).trim();if(!o)return;let s=document.createRange();s.setStart(e,0),s.setEnd(t.startContainer,t.startOffset);let a=document.createRange();return a.setStart(t.endContainer,t.endOffset),a.setEnd(n,n.childNodes.length),{start:Number(e.dataset.pnum),end:Number(n.dataset.pnum),exact:o.slice(0,2e3),prefix:Ee(s.toString()).trimStart().slice(-32),suffix:Ee(a.toString()).trimEnd().slice(0,32),text:se(e),commit:En()}},Eo=t=>{let e=Number(t.dataset.pnum);return{start:e,end:e,exact:se(t),prefix:"",suffix:"",text:se(t),commit:En()}},ko=t=>{let e=window,n=!e.tbSelectionComment;if(e.tbSelectionComment=t,!n)return;let o=document.createElement("button");o.type="button",o.className="tb-sel-comment",o.textContent="Comment on this",o.hidden=!0,document.body.append(o);let s,a=0,l=()=>{o.hidden=!0,s=void 0};o.addEventListener("pointerdown",i=>i.preventDefault()),o.addEventListener("click",()=>{let i=s;l(),i&&e.tbSelectionComment?.(i,o)}),o.addEventListener("keydown",i=>{i.key==="Escape"&&l()}),document.addEventListener("selectionchange",()=>{clearTimeout(a);let i=window.matchMedia?.("(pointer: coarse)").matches;a=window.setTimeout(()=>{let r=$e();if(!r)return l();let c=window.getSelection().getRangeAt(0).getClientRects(),d=c[c.length-1];if(!d)return l();s=r,o.hidden=!1;let u=o.offsetWidth||130,p=Math.max(8,Math.min(d.right-u/2,document.documentElement.clientWidth-u-8));o.style.left=`${p+window.scrollX}px`,o.style.top=`${d.bottom+window.scrollY+(i?28:8)}px`},i?700:250)})},kn=t=>{let e=se(t);if(e.length<=200)return e;let n=e.slice(0,199);return`${n.slice(0,n.lastIndexOf(" ")>100?n.lastIndexOf(" "):199)}\\u2026`},Lo=(t,e)=>{let n=Array.from(document.querySelectorAll("[data-pnum]")).filter(s=>!s.closest(".popover")&&!s.querySelector(":scope > button.tb-pnote"));if(!n.length)return;wn();let o=location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/");for(let s of n){let a=Number(s.dataset.pnum),l=vn();l.className="tb-pnote",l.title=`Note to the authors about \\xB6${a}`,l.querySelector("path").setAttribute("d",xo),l.addEventListener("click",i=>{i.stopPropagation(),ie(l,e,`Continue: note on \\xB6${a}`,()=>t({paragraph:a,quote:kn(s),page:o,anchor:Eo(s)},l))}),s.append(l)}},re=new Set;document.addEventListener("click",t=>{let e=t.target;if(!(!e||!e.isConnected||e.closest?.("dialog")))for(let n of Array.from(re))e&&!n.panel.contains(e)&&!n.button.contains(e)&&n.d.close(!1)});var $o=t=>typeof t.showPopover=="function",ae=new Set,Ln=(t,e)=>{let n=t.closest(".tb-header")??t,s=(t.closest(".tb-header-slot")??n).getBoundingClientRect(),a=t.getBoundingClientRect(),l=document.documentElement.clientWidth,i=e.style;i.boxSizing="border-box",i.top=`${Math.max(s.bottom,0)+6}px`,i.maxHeight=`${Math.max(window.innerHeight-Math.max(s.bottom,0)-12,120)}px`;let r=()=>{i.left=`${Math.max(s.left,0)}px`,i.right="auto",i.width=`${Math.min(s.width,l)}px`};if(n.classList.contains("tb-hdr-icons")||n.getBoundingClientRect().width<=640)return r();i.left="auto",i.right=`${Math.max(l-a.right,0)}px`,i.width="",e.getBoundingClientRect().left<s.left&&r()},Se=()=>{for(let t of Array.from(ae))Ln(t.button,t.panel)};window.addEventListener("resize",Se);window.addEventListener("scroll",Se,{passive:!0});var $n=(t,e)=>{e.hidden=!1,$o(e)&&(e.popover="manual",e.dataset.tbTop||e.showPopover(),e.dataset.tbTop="1",ae.add({button:t,panel:e}),Ln(t,e))},Tn=t=>{for(let e of Array.from(ae))e.panel===t&&ae.delete(e);t.dataset.tbTop&&t.hidePopover(),delete t.dataset.tbTop,t.hidden=!0},ke=(t,e,n,o)=>{let s=()=>Array.from(e.querySelectorAll(n?\'[role="menuitem"]\':"input, button, a[href]")).filter(r=>!r.hidden&&!r.closest("[hidden]")),a={d:null,button:t,panel:e},l={open(){for(let c of Array.from(re))c!==a&&c.d.close(!1);$n(t,e),t.setAttribute("aria-expanded","true"),re.add(a),(n?s()[0]:e.querySelector("input:checked")??s()[0])?.focus()},close(r=!0){e.hidden||(Tn(e),t.setAttribute("aria-expanded","false"),re.delete(a),r&&t.focus())}};a.d=l,t.addEventListener("click",()=>{if(!e.hidden)return l.close();o?o(l.open):l.open()});let i=r=>{if(r.key==="Escape"&&!e.hidden){r.preventDefault(),r.stopPropagation(),l.close(!0);return}if(!n||e.hidden||!e.contains(r.target))return;let c=s(),d=c.indexOf(document.activeElement),u=p=>{r.preventDefault(),c[(p+c.length)%c.length]?.focus()};r.key==="ArrowDown"?u(d+1):r.key==="ArrowUp"?u(d-1):r.key==="Home"?u(0):r.key==="End"?u(c.length-1):r.key==="Tab"&&l.close(!1)};return e.addEventListener("keydown",i),t.addEventListener("keydown",i),n&&e.addEventListener("click",r=>{let c=r.target.closest(\'[role="menuitem"]\');if(c){if(c.getAttribute("aria-disabled")==="true"){r.preventDefault();return}l.close(!1)}}),l},y=(t,e={},...n)=>{let o=document.createElement(t);for(let[s,a]of Object.entries(e))s==="text"?o.textContent=a:s==="class"?o.className=a:o.setAttribute(s,a);for(let s of n)s!==null&&o.append(s);return o},Wt=(t,e,...n)=>{let o=y("dialog",{class:"tb-dialog","aria-label":t}),s=y("button",{type:"button",class:"tb-dialog-x","aria-label":"Close",text:"\\xD7"});s.addEventListener("click",()=>o.close()),o.append(s,...n);let a=null;return o.addEventListener("close",()=>{o.remove(),a?a():e.isConnected&&e.focus()}),document.body.append(o),typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),{d:o,closeThen:l=>(a=l,o.close())}},yn=t=>{let e=document.querySelector(".tb-hdr-status");e&&(e.textContent=t,$n(e.closest(".tb-header")??e,e),setTimeout(()=>{e.textContent===t&&(e.textContent="",Tn(e),e.hidden=!1)},4e3))},Sn=(t,e,n)=>{let o=()=>{let s=y("textarea",{readonly:""});s.value=t,s.style.position="fixed",s.style.opacity="0",document.body.append(s),s.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return s.remove(),a};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(e,()=>o()?e():n()):o()?e():n()},Cn="tb-contribute-explained",An=!1,To=()=>{if(An)return!0;try{return localStorage.getItem(Cn)==="1"}catch{return!1}},Gt={edit:{title:"Edit this page",short:"edit the page and propose your change",what:"Change the wording yourself. Your change goes to the authors as a proposal, and nothing in the book changes until they accept it.",who:"The authors review it. The proposal is public on the book\'s GitHub repository, and once it\'s accepted your GitHub name appears in the page\'s history.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},github:{title:"Edit on GitHub",short:"suggest a change on GitHub",what:"Change the wording on GitHub. Your change goes to the edition\'s maintainers as a proposal, and nothing in the edition changes until they accept it.",who:"The edition\'s maintainers review it. The proposal is public on the edition\'s GitHub repository and shows your GitHub username.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},note:{title:"Note to the authors",short:"send the authors a note",what:"Reword a paragraph where it stands, or tell the authors about a mistake or an idea, in a short form.",who:"The authors. It becomes a public issue on the book\'s GitHub repository, showing your name. It doesn\'t appear on this page.",account:"None. You give your name."},groupComment:{title:"Comment in the margin",short:"comment in the margin, in your class\'s group",what:"Write in the margin with Hypothes.is, in a group such as your class\'s: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Only the members of the Hypothes.is group you post in, with your Hypothes.is username. Public comments are switched off on this book.",account:"A free Hypothes.is account, and membership of the group.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."},comment:{title:"Public comment",short:"comment in the margin",what:"Write in the margin with Hypothes.is: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Anyone on the internet, with your Hypothes.is username.",account:"A free Hypothes.is account.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."}},So=["no","one","two","three"],Co="https://hypothes.is/logout",Mn=(t,e,n)=>{An=!0;try{localStorage.setItem(Cn,"1")}catch{}let o=({title:u,what:p,who:h,account:g,link:m,switchNote:x})=>y("section",{class:"tb-route"},y("h3",{text:u}),y("p",{text:p}),y("p",{},y("strong",{text:"Who sees it: "}),h),y("p",{},y("strong",{text:"Account: "}),g,m?" ":null,m?y("a",{href:m[1],target:"_blank",rel:"noopener noreferrer",text:m[0]}):null),x?y("p",{},`${x} `,y("a",{href:Co,target:"_blank",rel:"noopener noreferrer",text:"Switch account \\u2197"})):null),s=y("div",{class:"tb-dialog-row"}),a=document.querySelector(".tb-header"),l=window.tbAnnotations,i=(a?.dataset.routes??"comment").split(" ").filter(u=>u!=="comment"||l).map(u=>u==="comment"&&l?.groupsOnly?"groupComment":u).filter(u=>u in Gt),r=i.includes("edit")||i.includes("note")?"book":"edition",c=Wt("How contributing works",t,y("h2",{text:"How contributing works"}),y("p",{text:i.length===1?`There is one way to help with this ${r}: ${Gt[i[0]].short}. Below: who sees what you write, and which account you need.`:`There are ${So[i.length]??i.length} ways to help with this ${r}. They differ in who sees what you write, and in which account you need.`}),...i.map(u=>o(Gt[u])),y("p",{},y("a",{href:e,text:"More about commenting and contributing"})),...a?.dataset.credits?[y("p",{},y("a",{href:`${a.dataset.credits}#how-credit-works`,text:"How credit works"}),": who is named as an author, an editor or a contributor.")]:[],s),d=y("button",{type:"button",class:"tb-btn",text:"Close"});if(d.addEventListener("click",()=>c.d.close()),n){let u=y("button",{type:"button",class:"tb-btn tb-btn-primary",text:n.label});u.addEventListener("click",()=>c.closeThen(n.run)),s.append(d,u),u.focus()}else s.append(d),d.focus()},ie=(t,e,n,o)=>To()?o():Mn(t,e,{label:n,run:o}),Ao=()=>{let t=location.pathname.replace(/\\.html$/,"");return(t==="/index"||/\\/index$/.test(t))&&(t=t.slice(0,-5)),location.origin+t},Mo=()=>{let t=Array.from(document.querySelectorAll("article [data-pnum]"));if(!t.length)return 0;let e=decodeURIComponent(location.hash.slice(1)),n=e?t.find(a=>a.id===e):void 0;if(n)return Number(n.dataset.pnum);let o=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tb-hdr-bottom"))||0,s=t.find(a=>{let l=a.getBoundingClientRect();return l.bottom>o+8&&l.top<window.innerHeight});return Number((s??t[0]).dataset.pnum)||0},Ho=(t,e,n)=>{let o=URL.createObjectURL(new Blob([t],{type:e})),s=y("a",{href:o,download:n});document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3)},Fo=(t,e,n,o,s=!1)=>{let a=t.chapter?Mo():0,l=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),i=[...a?[["paragraph",`This paragraph (\\xB6${a})`]]:[],...t.chapter?[["chapter","This page"]]:[],["book",`Whole ${l}`]],r=/^#p\\d+$/.test(location.hash)||document.getElementById(decodeURIComponent(location.hash.slice(1)))?.hasAttribute("data-pnum"),c=a&&r&&!s?"paragraph":t.chapter?"chapter":"book",d="apa";try{let k=localStorage.getItem("tb-cite-style");k&&oe.some(([M])=>M===k)&&(d=k)}catch{}let u=y("p",{class:"tb-cite-text","aria-live":"polite"}),p=y("span",{class:"tb-cite-said",role:"status"}),h=()=>pn(t,c,new Date,a),g=()=>{p.textContent="",u.textContent="";for(let k of h().styles[d])u.append(k.italic?y("i",{text:k.text}):k.text)},m=(k,M,N,F,O)=>{let X=y("div",{class:"tb-seg"});for(let[it,nt]of N){let J=y("input",{type:"radio",name:k,value:it});J.checked=F()===it,J.addEventListener("change",()=>{O(it),g()}),X.append(y("label",{},J,nt))}return y("fieldset",{},y("legend",{text:M}),X)},x=y("button",{type:"button",class:"tb-btn",text:"Copy"});x.addEventListener("click",()=>{Sn(we(h().styles[d]),()=>p.textContent="Copied",()=>p.textContent="Couldn\'t copy: select the text instead"),at("citation_copied",{style:d,scope:c})});let A=(t.chapter?.URL??t.book.URL).replace(/\\/$/,"").split("/").pop()||"citation",$=[["BibTeX","bib","application/x-bibtex",mn],["RIS","ris","application/x-research-info-systems",bn],["CSL-JSON","json","application/vnd.citationstyles.csl+json",hn]],S=y("div",{class:"tb-dialog-row tb-cite-files"},y("span",{class:"tb-cite-said",text:"Download"}));for(let[k,M,N,F]of $){let O=y("button",{type:"button",class:"tb-btn",text:k});O.addEventListener("click",()=>{let{item:X}=h();Ho(F(X),N,`${c==="book"?"book":A}${c==="paragraph"?`-p${a}`:""}.${M}`),at("citation_downloaded",{format:M,scope:c})}),S.append(O)}let T=ve(e.dataset.licence??""),w=y("p",{class:"tb-cite-text"});for(let k of o())w.append(k.italic?y("i",{text:k.text}):k.text);g(),Wt("Cite",n,y("h2",{text:"Cite"}),m("tb-cite-scope","What",i,()=>c,k=>c=k),m("tb-cite-style","Style",oe,()=>d,k=>{d=k;try{localStorage.setItem("tb-cite-style",d)}catch{}}),u,y("div",{class:"tb-dialog-row"},p,x),S,y("h3",{text:T?`Attribution (${T})`:"Attribution"}),w)},xn=(t,e,n=!1)=>{let o={authors:t.dataset.authors??"",bookTitle:t.dataset.bookTitle??"",pageTitle:t.dataset.pageTitle??"",licence:t.dataset.licence??"",url:Ao(),accessed:new Date},s=r=>{let c=y("p",{class:"tb-cite-text"});for(let d of r)c.append(d.italic?y("i",{text:d.text}):d.text);return c},a=(r,c)=>{let d=y("span",{class:"tb-cite-said",role:"status"}),u=y("button",{type:"button",class:"tb-btn",text:"Copy"});return u.addEventListener("click",()=>Sn(we(c),()=>d.textContent="Copied",()=>d.textContent="Couldn\'t copy: select the text instead")),y("section",{},y("h3",{text:r}),s(c),y("div",{class:"tb-dialog-row"},d,u))},l=un(document);if(l){let r=l.chapter??l.book,c={...o,authors:gn(r),url:r.URL};return Fo(l,t,e,()=>xe(c),n)}let i=ve(o.licence);Wt("Cite this page",e,y("h2",{text:"Cite this page"}),a("APA 7",dn(o)),a(i?`Attribution (${i})`:"Attribution",xe(o)))},Bo=()=>{try{let t=JSON.parse(document.getElementById("tb-downloads")?.textContent??"");return t&&(t.chapter||t.book)?t:null}catch{return null}},Ro=(t,e,n,o)=>{let s=[["pdf","PDF"],["epub","EPUB"],["odt","ODT (Word, LibreOffice)"]],a=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),l=(r,c,d)=>{let u=s.filter(([p])=>c?.[p]).map(([p,h])=>{let g=y("a",{class:"tb-btn",href:c[p],download:"",text:h});return g.addEventListener("click",()=>at("download",{format:p,scope:d})),g});return u.length?[y("h3",{text:r}),y("div",{class:"tb-dialog-row tb-cite-files"},...u)]:[]},i=y("button",{type:"button",class:"tb-btn",text:"Markdown"});i.addEventListener("click",o),Wt("Download",n,y("h2",{text:"Download"}),...l("This page",t.chapter,"chapter"),...l(`Whole ${a}`,t.book,"book"),y("h3",{text:"Source"}),y("div",{class:"tb-dialog-row tb-cite-files"},i))},Io=(t,e,n)=>{let o=[["text","Text size",[["small","Small"],["standard","Standard"],["large","Large"]]],["width","Width",[["standard","Standard"],["wide","Wide"]]],["theme","Theme",[["auto","Auto"],["light","Light"],["dark","Dark"]]],["numbers","Paragraph numbers",[["on","On"],["off","Off"]]]];n&&o.push(["annotations",n.groupsOnly?"Margin comments":"Public annotations",[["on","On"],["off","Off"]]]);let s=y("p",{class:"tb-panel-note",role:"status"});for(let[a,l,i]of o){let r=y("div",{class:"tb-seg"});for(let[d,u]of i){let p=y("input",{type:"radio",name:`tb-pref-${a}`,value:d});p.checked=e.get(a)===d,p.addEventListener("change",()=>{if(a==="annotations"&&n){if(s.textContent="",d==="on")n.enable();else if(n.disable().reload){let h=y("button",{type:"button",class:"tb-btn",text:"Reload"});h.addEventListener("click",()=>location.reload()),s.append("Highlights hidden. The annotation tab goes away when the page reloads.",h)}return}e.set(a,d),a==="numbers"&&at("paragraph_numbers_toggled",{to:d})}),r.append(y("label",{},p,u))}let c=y("fieldset",{},y("legend",{text:l}),r);a==="annotations"&&c.append(s),a==="width"&&Do(t,c),t.append(c)}},Do=(t,e)=>{let n=s=>y("div",{"aria-hidden":"true",style:`height:0;visibility:hidden;margin:0;max-width:calc(var(${s}) * var(--tb-size-body) * var(--tb-text-scale))`}),o=()=>{let s=document.querySelector("article");if(!s?.parentElement||t.hidden)return;let a=n("--tb-measure-standard-em"),l=n("--tb-measure-wide-em");s.parentElement.append(a,l);let i=a.getBoundingClientRect().width,r=l.getBoundingClientRect().width;a.remove(),l.remove(),e.hidden=!(r-i>=16)};new MutationObserver(o).observe(t,{attributes:!0,attributeFilter:["hidden"]}),window.addEventListener("resize",o)},Le=()=>window.matchMedia(`(max-width: ${window.__tbLayout?.narrow??"800px"})`).matches,No=t=>{let e=!1,n=()=>{e=!1;let s=t.getBoundingClientRect(),a=document.documentElement.style;a.setProperty("--tb-hdr-h",`${Math.round(s.height)}px`),a.setProperty("--tb-hdr-bottom",`${Math.max(0,Math.round(s.bottom))}px`)},o=()=>{e||(e=!0,requestAnimationFrame(n))};n(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),typeof ResizeObserver=="function"&&new ResizeObserver(o).observe(t)},Ce=null;window.addEventListener("popstate",()=>Ce?.(location.hash,!1));var Oo=(t,e,n,o,s)=>{let a={endpoint:e,path:t.dataset.path??"",repo:t.dataset.repo??"",githubHref:t.href,builtBlob:t.closest(".tb-page-controls")?.dataset.sourceBlob,suggest:s,track:at};t.addEventListener("click",r=>{if(r.button!==0||r.metaKey||r.ctrlKey||r.shiftKey||r.altKey){at("edit_on_github_clicked");return}r.preventDefault(),ne({...a,mode:"page",trigger:n})});let l=new Map,i=Array.from(document.querySelectorAll("[data-pnum]")).filter(r=>!r.closest(".popover")&&!r.querySelector(":scope > button.tb-pedit"));i.length&&wn();for(let r of i){let c=vn();c.addEventListener("click",d=>{d.stopPropagation(),ie(c,o,`Continue: edit \\xB6${r.dataset.pnum}`,()=>ne({...a,mode:"paragraph",para:r,trigger:c}))}),r.append(c),l.set(r.dataset.pnum??"",{p:r,b:c})}Ce=(r,c)=>{let d=_t.exec(r);if(!d)return;let u=d[1]?l.get(d[1]):void 0;ne(u?{...a,mode:"paragraph",para:u.p,trigger:u.b,push:c}:{...a,mode:"page",trigger:n,push:c})}},Po=t=>{t.dataset.bookHistory&&t.dataset.path&&nn(t.dataset.bookHistory,t.dataset.path)},qo=t=>{let e=t.querySelector("[data-tb-reader]"),n=t.querySelector("[data-tb-reader-item]"),o=()=>t.scrollWidth>t.clientWidth+1,s=t.parentElement?.classList.contains("tb-header-slot")?t.parentElement:null,a=s?.querySelector(".home-link")?s:null,l=t.querySelector(".tb-hdr-label"),i=()=>!!l&&getComputedStyle(l).position!=="absolute",r=t.querySelector(".tb-hdr-where"),c=h=>!!h&&h.scrollWidth>h.clientWidth+1,d=h=>!o()&&i()===h&&!c(r)&&!Array.from(r?.querySelectorAll(".tb-hdr-title, .tb-hdr-crumbs a")??[]).some(c),u=h=>{a?.classList.toggle("tb-logo-full",h),a?.classList.toggle("tb-logo-icon",!h)},p=()=>{let h=!!e&&!!n&&t.dataset.tbHasReader==="1";u(!1),t.classList.remove("tb-hdr-icons","tb-hdr-tight"),h&&(e.hidden=!1,n.hidden=!0),o()&&t.classList.add("tb-hdr-icons"),o()&&(t.classList.add("tb-hdr-tight"),h&&(e.hidden=!0,n.hidden=!1));let g=i();a&&d(g)&&(u(!0),d(g)||u(!1)),Se()};if(p(),window.addEventListener("resize",p),document.fonts?.ready.then(p),typeof ResizeObserver=="function"){let h=new ResizeObserver(()=>requestAnimationFrame(p));h.observe(t);let g=t.querySelector(".tb-hdr-actions");g&&h.observe(g)}return p},Uo=t=>{let e=r=>t.querySelector(r),n=t.dataset.howTo??"/how-to-comment",o=window,s=e("[data-tb-contribute]"),a=e("[data-tb-more]"),l=r=>{try{r()}catch{}};l(()=>{let r=e("[data-tb-search]"),c=document.querySelector(".search .search-button");!r||!c||(r.addEventListener("click",()=>c.click()),r.hidden=!1)}),l(()=>{let r=e("[data-tb-menu]"),c=document.querySelector(".explorer"),d=c?.querySelector(".mobile-explorer");if(!r||!c||!d)return;let u=t.parentElement;u?.classList.contains("tb-header-slot")&&u.prepend(r);let p=c.querySelector(".explorer-content");p?.id&&r.setAttribute("aria-controls",p.id),d.tabIndex=-1,d.setAttribute("aria-hidden","true");let h=r.querySelector(".tb-hdr-label"),g=()=>!c.classList.contains("collapsed"),m=()=>{let x=g();r.setAttribute("aria-expanded",String(x)),r.classList.toggle("tb-closes",x),h&&(h.textContent=x?"Close menu":"Menu")};new MutationObserver(m).observe(c,{attributes:!0,attributeFilter:["class"]}),r.addEventListener("click",()=>{g()||o.tbAnnotations?.close?.(),d.click()}),document.addEventListener("keydown",x=>{x.key!=="Escape"||!g()||!Le()||(d.click(),r.focus())}),m(),r.hidden=!1}),l(()=>{let r=e("[data-tb-reader]"),c=e("[data-tb-reader-item]"),d=document.querySelector(".sidebar .readermode");if(!r||!c||!d)return;let u=()=>r.setAttribute("aria-pressed",String(document.documentElement.getAttribute("reader-mode")==="on"));document.addEventListener("readermodechange",u),r.addEventListener("click",()=>d.click()),c.addEventListener("click",()=>d.click()),u(),t.dataset.tbHasReader="1",r.hidden=!1});let i=()=>{at("annotation_badge_clicked"),o.tbAnnotations.open().then(r=>{r||yn("Hypothes.is didn\'t load. A browser extension or the network may be blocking it.")})};l(()=>{if(!o.tbAnnotations){let d=e("[data-tb-comment]");if(d&&window.tbCommentsComing){let u=d.querySelector(".tb-mi-t"),p=d.querySelector(".tb-mi-s");u&&(u.textContent=Gt.groupComment.title),p&&(p.textContent="Coming soon for classes"),d.setAttribute("aria-disabled","true"),d.hidden=!1}return}let r=e("[data-tb-annotate]");if(r){let d=r.querySelector(".tb-hdr-label"),u=()=>Le()&&document.documentElement.classList.contains("tb-hypothesis-expanded"),p=()=>{let g=u();r.classList.toggle("tb-closes",g),d&&(d.textContent=g?"Close annotations":"Annotate")};document.addEventListener("tb-hypothesis-layout",p),window.addEventListener("resize",p);let h=null;r.addEventListener("pointerdown",()=>h=u(),!0),r.addEventListener("click",()=>{let g=h??u();if(h=null,g)return o.tbAnnotations.close?.();let m=document.querySelector(".explorer");m&&!m.classList.contains("collapsed")&&Le()&&m.querySelector(".mobile-explorer")?.click(),ie(r,n,"Continue: open annotations",i)}),r.querySelector(".tb-anno-count")||r.append(y("span",{class:"tb-anno-count"})),r.hidden=!1}let c=e("[data-tb-comment]");if(c){if(c.addEventListener("click",i),o.tbAnnotations.groupsOnly){let d=c.querySelector(".tb-mi-t"),u=c.querySelector(".tb-mi-s");d&&(d.textContent=Gt.groupComment.title),u&&(u.textContent="Hypothes.is account \\xB7 only your group sees it")}c.hidden=!1}}),l(()=>{let r=e("#tb-contribute-menu");if(!s||!r)return;ke(s,r,!0,g=>ie(s,n,"Continue to Contribute",g)),e("[data-tb-explain]")?.addEventListener("click",()=>Mn(s,n));let c=e("button.tb-suggest-btn"),d=c?.dataset.endpoint,u=c&&d&&jt?()=>jt(d,c.dataset.path??"",s,$e()):void 0,p=e("a.edit-on-github"),h=p?.dataset.editEndpoint;if(p&&h){if(Oo(p,h,s,n,u),_t.test(location.hash)){let g=location.hash,m=window.history.state?.tbEditor===!0;m||window.history.replaceState(window.history.state,"",location.pathname+location.search),Ce?.(g,!m)}}else p?.addEventListener("click",()=>at("edit_on_github_clicked"));if(c&&u){c.addEventListener("click",()=>{let m=$e();if(m)return jt(d,c.dataset.path??"",s,m,"note");if(!document.querySelector("article [data-pnum]"))return u();Wt("Note to the authors",s,y("h2",{text:"Note to the authors"}),y("p",{text:"Select the words your note is about, then choose Note to the authors again. Or use the note button beside a paragraph."}))}),c.hidden=!1;let g=(m,x)=>jt(d,c.dataset.path??"",x,m,"note");Lo(g,n),ko(g)}s.hidden=!1}),l(()=>{let r=e("[data-tb-appearance]"),c=e("#tb-appearance");!r||!c||!o.tbPrefs||(Io(c,o.tbPrefs,o.tbAnnotations),ke(r,c,!1),r.hidden=!1)}),l(()=>{let r=e("#tb-more-menu");if(!a||!r)return;ke(a,r,!0),e("[data-tb-cite]")?.addEventListener("click",()=>xn(t,a));let c=document.querySelector(".page-header h1.article-title");if(e("[data-tb-cite]")&&c&&!document.querySelector(".tb-cite-page")){let x=c.parentElement.querySelector(".content-meta")??c,A=y("button",{type:"button",class:"tb-btn tb-cite-page",text:"Cite this page"});A.addEventListener("click",()=>xn(t,A,!0)),x.after(A)}e("[data-tb-print]")?.addEventListener("click",()=>window.print());let d=e("a.tb-history-link");d&&Po(d);let u=e("[data-tb-backlinks]"),p=document.querySelector(".backlinks");u&&(!p||!p.querySelector("a.internal")?(u.setAttribute("aria-disabled","true"),u.append(y("span",{class:"tb-mi-s",text:"No other page links here"}))):u.addEventListener("click",()=>{let x=p.querySelector("h3")??p;x.tabIndex=-1,p.scrollIntoView({block:"start"}),x.focus({preventScroll:!0})}));let h=e("[data-tb-download]"),g=Bo();if(h&&g){let x=h.querySelector(".tb-mi-t");x&&(x.textContent="Download\\u2026")}let m=()=>fetch(h.dataset.tbDownload).then(x=>x.ok?x.blob():Promise.reject(new Error(String(x.status)))).then(x=>{let A=URL.createObjectURL(x),$=y("a",{href:A,download:h.dataset.file??"page.md"});document.body.append($),$.click(),$.remove(),setTimeout(()=>URL.revokeObjectURL(A),1e3)}).catch(()=>yn("That didn\'t download just now. View source has the same file."));h?.addEventListener("click",()=>g?Ro(g,t,a,m):m()),a.hidden=!1}),l(()=>{qo(t)}),l(()=>{let r=t.parentElement;No(r?.classList.contains("tb-header-slot")?r:t)})},_o=()=>{try{jt?.closeIfOpen(),Xe();for(let t of Array.from(document.querySelectorAll(".tb-page-controls"))){if(t.dataset.tbWired)continue;t.dataset.tbWired="1",Uo(t);let e=document.querySelector("[data-tb-book-history]");e&&sn(e),on()}}catch{}};document.addEventListener("nav",_o);\n';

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
  statsNote: "",
  type: "",
  donateUrl: ""
};
var BOOK_HISTORY_URL = "/.well-known/history.json";
var historyPageHref = (root, slug) => slug ? `${root}${slug}/v/latest` : `${root}history`;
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
      // History: this page as it was, through time (quartz-book's <slug>/v/latest); a
      // page with no source of its own, the book's /history grid. The data-* let the page
      // script send the old addresses (?version=, ?changes=, ?compare=) to the same
      // versions. A book without the page: GitHub's.
      hasBookHistory && slug !== "history" ? item(
        "a",
        {
          class: "tb-history-link",
          href: historyPageHref(root, hasSource ? slug : ""),
          "data-router-ignore": "",
          ...hasSource ? { "data-book-history": BOOK_HISTORY_URL, "data-path": path } : {}
        },
        "History"
      ) : hasSource ? item("a", { class: "tb-history-link", href: historyHref, ...away }, "History \u2197") : null,
      // The book's statistics (the platform's public Plausible dashboard, filtered to this
      // book), opening on this page: removing the page filter there shows the whole book.
      // A book Plausible doesn't count (a test book, one not live yet) says so instead.
      opts.statsUrl && opts.statsHost ? opts.statsNote ? item(
        "button",
        { class: "tb-stats-book", "aria-disabled": "true" },
        "Book statistics",
        opts.statsNote
      ) : item(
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
      item("button", { "data-tb-backlinks": "" }, "What links here"),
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
      // Without scripts the menus can't open: this page's history, which works without,
      // is the link.
      hasSource && hasBookHistory && slug !== "history" ? _(
        "noscript",
        null,
        _(
          "a",
          { class: "tb-hdr-plain", href: historyPageHref(root, slug) },
          "History"
        )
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
/* History v3 (18 Dec 2026): text first, no lists. /history is one grid, the book's
   pages by months (quartz-book writes it); a page's history is the page itself as it
   was (<page>/v/<id>), with what changed in the text, under a bar that steps through
   time. Phone first: 44px targets, nothing wider than the screen but the grid, which
   scrolls inside itself and opens on the newest month (direction: rtl, no script). */
html:has(.tb-hg) :is(.explorer, .right.sidebar, .content-meta, .tb-cite-page, .backlinks, .graph, .toc, .tb-credits-block, .tb-credits-foot) { display: none !important; }
.tb-hg { font-family: var(--tb-font-ui, sans-serif); }
.tb-hg-help { margin: 0.25rem 0; font-size: 1rem; color: var(--tb-ink, var(--dark)); }
.tb-hg-key { display: flex; align-items: center; gap: 0.3rem; margin: 0 0 0.75rem; color: var(--tb-muted, var(--darkgray)); font-size: 0.85rem; }
.tb-hg-k { display: inline-block; width: 1rem; height: 1rem; border-radius: 3px; }
.tb-hg-s1 > :is(a, label), .tb-hg-k.tb-hg-s1 { background: color-mix(in srgb, var(--tb-accent, var(--secondary)) 25%, var(--tb-bg, var(--light))); }
.tb-hg-s2 > :is(a, label), .tb-hg-k.tb-hg-s2 { background: color-mix(in srgb, var(--tb-accent, var(--secondary)) 58%, var(--tb-bg, var(--light))); }
.tb-hg-s3 > :is(a, label), .tb-hg-k.tb-hg-s3 { background: var(--tb-accent, var(--secondary)); }
.tb-hg-go { display: none; margin: 0.5rem 0; padding: 0.5rem 0.75rem; border-left: 4px solid var(--tb-accent, var(--secondary)); border-radius: 4px;
  background: var(--tb-accent-wash, var(--highlight)); }
.tb-hg-go:target { display: block; }
.tb-hg-go a { display: inline-flex; align-items: center; min-height: 2.75rem; font-weight: 600; }
#tb-hg-concepts { position: absolute; width: 1px; height: 1px; opacity: 0; }
.tb-hg-scroll { max-width: 100%; overflow-x: auto; direction: rtl; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 8px; overscroll-behavior-x: contain; }
.tb-hg-scroll:focus-visible { outline: 2px solid var(--tb-accent, var(--secondary)); outline-offset: 2px; }
.tb-hg-grid { direction: ltr; width: max-content; margin: 0; border-collapse: separate; border-spacing: 0; table-layout: fixed; }
.tb-hg .tb-hg-grid :is(th, td) { padding: 0; border: 0; background: none; }
.tb-hg .tb-hg-grid tr { border: 0; }
.tb-hg .tb-hg-grid tbody tr + tr :is(th, td) { border-top: 1px solid color-mix(in srgb, var(--tb-border, var(--lightgray)) 60%, transparent); }
.tb-hg .tb-hg-grid .tb-hg-m { width: 2.75rem; min-width: 2.75rem; max-width: 2.75rem; white-space: nowrap; overflow: visible; }
.tb-hg .tb-hg-grid thead th { height: 2.75rem; padding: 0 0 0.2rem; color: var(--tb-muted, var(--darkgray)); font-size: 0.75rem; font-weight: 600; text-align: center; vertical-align: bottom; }
.tb-hg-yr { display: block; color: var(--tb-ink, var(--dark)); font-weight: 700; }
.tb-hg-mon { display: block; }
.tb-hg-reltag { display: block; color: var(--tb-accent, var(--secondary)); font-size: 0.65rem; font-weight: 700; white-space: nowrap; }
.tb-hg .tb-hg-grid :is(th[scope="row"], .tb-hg-corner) { position: sticky; left: 0; z-index: 1; box-sizing: border-box; width: 8.5rem; min-width: 8.5rem; max-width: 8.5rem; padding: 0 0.5rem;
  background: var(--tb-bg, var(--light)); box-shadow: 1px 0 0 var(--tb-border, var(--lightgray)); text-align: left; }
.tb-hg a.tb-hg-name, .tb-hg .tb-hg-name { display: -webkit-box; background: none; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; color: var(--tb-ink, var(--dark));
  font-size: 0.85rem; font-weight: 600; line-height: 1.25; text-decoration: none; overflow-wrap: anywhere; }
.tb-hg-name:hover { color: var(--tb-accent, var(--secondary)); }
.tb-hg-c { width: 2.75rem; min-width: 2.75rem; height: 2.75rem; padding: 3px; }
.tb-hg-c > :is(a, label) { display: block; width: 100%; height: 100%; border-radius: 5px; cursor: pointer; }
.tb-hg-c > :is(a, label):focus-visible { outline: 2px solid var(--tb-ink, var(--dark)); outline-offset: 1px; }
.tb-hg .tb-hg-grid .tb-hg-c:empty { background: radial-gradient(circle, var(--tb-border, var(--lightgray)) 2px, transparent 2.5px) center / 100% 100% no-repeat; }
.tb-hg-grid .tb-hg-rel { box-shadow: inset 2px 0 0 var(--tb-accent, var(--secondary)); }
.tb-hg-concept { display: none; }
.tb-hg:has(#tb-hg-concepts:checked) .tb-hg-concept { display: table-row; }
.tb-hg-concept th[scope="row"] { padding-left: 1.1rem; }
.tb-hg-open { cursor: pointer; }
.tb-hg-open::after { content: " \u25B8"; color: var(--tb-muted, var(--darkgray)); }
.tb-hg:has(#tb-hg-concepts:checked) .tb-hg-open::after { content: " \u25BE"; }
.tb-hg:has(#tb-hg-concepts:focus-visible) .tb-hg-open { outline: 2px solid var(--tb-accent, var(--secondary)); }
/* A page as it was: the history bar, then the text with its changes in place. */
html.tb-history-mode .toc { display: none !important; }
.tb-vbar { position: sticky; top: var(--tb-header-h, 3.25rem); z-index: 4; margin: 0 0 1rem; padding: 0.25rem 0.35rem; border: 1px solid var(--tb-accent, var(--secondary));
  border-radius: 10px; background: linear-gradient(var(--tb-accent-wash, var(--highlight)), var(--tb-accent-wash, var(--highlight))), var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.92rem; line-height: 1.35; }
.tb-vbar-row { display: grid; grid-template-columns: 2.75rem minmax(0, 1fr) 2.75rem; align-items: center; }
.tb-vbar-step { display: flex; align-items: center; justify-content: center; width: 2.75rem; height: 2.75rem; border-radius: 8px; color: var(--tb-accent, var(--secondary));
  font-size: 1.7rem; font-weight: 700; line-height: 1; text-decoration: none; }
.tb-vbar-step:hover { background: color-mix(in srgb, var(--tb-accent, var(--secondary)) 15%, transparent); }
.tb-vbar-off { color: var(--tb-faint, var(--gray)); }
.tb-vbar-when { margin: 0; text-align: center; overflow-wrap: anywhere; }
.tb-vbar-who { display: block; color: var(--tb-muted, var(--darkgray)); font-size: 0.85rem; }
.tb-vbar-acts { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0 1rem; }
.tb-vbar-acts > a, .tb-vbar-cmp > summary { display: inline-flex; align-items: center; min-height: 2.75rem; color: var(--tb-accent, var(--secondary)); font-weight: 600; }
.tb-vbar-cmp > summary { cursor: pointer; list-style: none; }
.tb-vbar-cmp > summary::-webkit-details-marker { display: none; }
.tb-vbar-cmp[open] { flex-basis: 100%; text-align: center; }
.tb-vbar-cmp form { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.5rem; margin: 0 0 0.4rem; }
.tb-vbar-cmp label { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.4rem; }
.tb-vbar-cmp :is(select, button) { min-height: 2.75rem; max-width: 100%; padding: 0 0.6rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 6px;
  background: var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark)); font: inherit; }
.tb-vbar-cmp form.tb-js button { display: none; }
.tb-vtext ins { background: color-mix(in srgb, #1A7F37 20%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: none;
  box-shadow: inset 0 -2px 0 color-mix(in srgb, #1A7F37 65%, var(--tb-bg, #FFFFFF)); }
.tb-vtext del { background: color-mix(in srgb, #D1242F 15%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through;
  text-decoration-color: color-mix(in srgb, #D1242F 80%, var(--tb-ink, #000)); }
.tb-vtext .tb-v-del { color: var(--tb-muted, var(--darkgray)); }
/* A link's last word kept with its icon (tb-nowrap) holds the old words and the new on a version: let it wrap, or a changed address runs off a phone. */
.tb-vtext .tb-nowrap:has(ins, del) { white-space: normal; overflow-wrap: anywhere; }
.tb-v-chg { display: block; height: 0; }
html.tb-history-mode :is(.tb-v-chg, [data-pnum]) { scroll-margin-top: calc(var(--tb-header-h, 3.25rem) + 8rem); }
.tb-v-same { margin: 0.75rem 0; }
.tb-v-same > summary { display: flex; align-items: center; min-height: 2.75rem; padding: 0 0.75rem; border: 1px dashed var(--tb-border, var(--lightgray)); border-radius: 8px;
  color: var(--tb-muted, var(--darkgray)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; cursor: pointer; list-style: none; }
.tb-v-same > summary::-webkit-details-marker { display: none; }
.tb-v-same > summary::before { content: "\u25B8"; margin-right: 0.5rem; }
.tb-v-same[open] > summary::before { content: "\u25BE"; }
.tb-v-same[open] > summary { margin-bottom: 0.5rem; }
.tb-follow-hit { outline: 3px solid var(--tb-accent, var(--secondary)); outline-offset: 3px; border-radius: 4px; background: var(--tb-accent-wash, var(--highlight)); }
/* History v3b (19 Dec 2026): the timelines. A page's, in its bar under the date between \u2039 and \u203A;
   the book's, above the grid on the grid's own months. Dots in three sizes (the grid's shades),
   the version shown filled and larger, releases a labelled tick, today the right end. */
.tb-vbar-mid { min-width: 0; }
.tb-tl { position: relative; height: 50px; margin: 0 auto; overflow: hidden; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
.tb-tl-svg { display: block; max-width: 100%; height: 50px; overflow: visible; }
.tb-tl-svg:focus-visible { outline: 2px solid var(--tb-accent, var(--secondary)); outline-offset: -2px; border-radius: 6px; }
.tb-tl-line { stroke: var(--tb-muted, var(--darkgray)); stroke-width: 1.5; }
.tb-tl-tick { stroke: var(--tb-muted, var(--darkgray)); stroke-width: 1; }
.tb-tl-today { stroke: var(--tb-ink, var(--dark)); stroke-width: 2; }
.tb-tl-month, .tb-tl-year, .tb-tl-reltag { fill: var(--tb-muted, var(--darkgray)); font: 600 9px var(--tb-font-ui, sans-serif); text-anchor: middle; }
.tb-tl-year { fill: var(--tb-ink, var(--dark)); font-weight: 700; }
.tb-tl-rel { stroke: var(--tb-accent, var(--secondary)); stroke-width: 2; }
.tb-tl-reltag { fill: var(--tb-accent, var(--secondary)); font-weight: 700; }
.tb-tl-hit { fill: transparent; }
:is(.tb-tl-svg, .tb-btl-svg) :is(line, rect, text) { pointer-events: none; }
.tb-tl-dot { cursor: pointer; }
.tb-tl-s1 { fill: color-mix(in srgb, var(--tb-accent, var(--secondary)) 45%, var(--tb-bg, var(--light))); }
.tb-tl-s2 { fill: color-mix(in srgb, var(--tb-accent, var(--secondary)) 72%, var(--tb-bg, var(--light))); }
.tb-tl-s3 { fill: var(--tb-accent, var(--secondary)); }
.tb-tl-count { fill: var(--tb-bg, var(--light)); font: 700 9px var(--tb-font-ui, sans-serif); text-anchor: middle; pointer-events: none; }
.tb-tl-cur { fill: var(--tb-ink, var(--dark)); stroke: var(--tb-bg, var(--light)); stroke-width: 2; }
.tb-tl-end { stroke: var(--tb-ink, var(--dark)); stroke-width: 2.5; }
.tb-tl-span { fill: color-mix(in srgb, var(--tb-accent, var(--secondary)) 22%, transparent); }
.tb-tl-pick circle:not(.tb-tl-hit), .tb-tl-dot:hover circle:not(.tb-tl-hit), .tb-tl-dot:focus-visible circle:not(.tb-tl-hit) { stroke: var(--tb-ink, var(--dark)); stroke-width: 2; }
.tb-tl-tip { position: absolute; top: 0; transform: translate(-50%, -2px); padding: 0 0.35rem; border-radius: 4px; background: var(--tb-ink, var(--dark)); color: var(--tb-bg, var(--light));
  font-size: 0.75rem; font-weight: 700; line-height: 1.4; white-space: nowrap; pointer-events: none; }
.tb-tl-all { position: absolute; right: 0; bottom: 0; min-height: 1.15rem; line-height: 1; padding: 0 0.4rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 4px;
  background: var(--tb-bg, var(--light)); color: var(--tb-accent, var(--secondary)); font: 600 0.75rem var(--tb-font-ui, sans-serif); cursor: pointer; }
.tb-tl-all::before { content: ""; position: absolute; inset: -10px; }
.tb-vbar-who { margin: 0; text-align: center; }
@media (max-width: 640px) {
  .tb-vbar-acts { gap: 0 0.7rem; font-size: 0.85rem; }
  .tb-vbar-acts > a, .tb-vbar-cmp > summary { min-height: 2.5rem; }
  .tb-vbar-who { font-size: 0.8rem; }
}
/* Reading down: the date, \u2039 \u203A and Whole book; on the way back up, all of it again. The wash is
   layered on the page colour so text scrolling under the bar never shows through. */
.tb-vbar.tb-vbar-small { display: flex; align-items: center; }
.tb-vbar.tb-vbar-small .tb-vbar-row { flex: 1; min-width: 0; }
.tb-vbar.tb-vbar-small :is(.tb-tl, .tb-vbar-who, .tb-vbar-acts > :not(a[href="/history"])) { display: none; }
.tb-vbar.tb-vbar-small .tb-vbar-acts { flex: none; padding-right: 0.4rem; }
/* The book's timeline: a row in the grid's head, scrolling with it. */
.tb-hg .tb-hg-grid .tb-btl { height: 40px; padding: 0; vertical-align: middle; }
.tb-btl-svg { display: block; width: 100%; height: auto; overflow: visible; }
.tb-btl-dot { cursor: pointer; }
.tb-btl-dot.tb-on circle:not(.tb-tl-hit), .tb-btl-dot:hover circle:not(.tb-tl-hit) { stroke: var(--tb-ink, var(--dark)); stroke-width: 2.5; }
.tb-hg-day { display: none; margin: 0.5rem 0; padding: 0.5rem 0.75rem; border-left: 4px solid var(--tb-accent, var(--secondary)); border-radius: 4px;
  background: var(--tb-accent-wash, var(--highlight)); }
.tb-hg:not(.tb-hg-js) .tb-hg-day:target, .tb-hg-day.tb-on { display: block; }
.tb-hg-day a { display: inline-flex; align-items: center; min-height: 2.75rem; font-weight: 600; }
.tb-hg .tb-hg-grid .tb-hg-hit > a { outline: 3px solid var(--tb-ink, var(--dark)); outline-offset: -1px; }
/* A page as it was: its links are live, to the page as it is today. */
html.tb-old-version .tb-vtext a.internal:not([role="anchor"], [href^="#"], [data-tb-inpage], [data-footnote-ref], [data-footnote-backref], .tag-link)::after { content: " \u2197 current"; color: var(--tb-muted, var(--darkgray)); font-size: 0.7em; font-weight: 400;
  white-space: nowrap; }
.tb-vtext :is(.tb-v-add, .tb-v-del) { margin: 0.5rem 0; padding: 0.1rem 0.6rem; border-left: 4px solid; border-radius: 4px; }
.tb-vtext .tb-v-add { border-color: #1A7F37; background: color-mix(in srgb, #1A7F37 9%, var(--tb-bg, #FFFFFF)); }
.tb-vtext .tb-v-del { border-color: #D1242F; background: color-mix(in srgb, #D1242F 8%, var(--tb-bg, #FFFFFF)); }
.tb-vtext .tb-v-del :is(p, li, td, th, h2, h3, h4, code, .katex) { text-decoration: line-through; text-decoration-color: color-mix(in srgb, #D1242F 80%, var(--tb-ink, #000)); }
/* Framed in the author site's History (?embed=1): the grid, or a page's history bar and text, alone. */
html.tb-embed :is(.left.sidebar, .right.sidebar, .tb-header-slot, .page-header, .page-footer, footer, .tb-credits-block, .tb-cite-page, #tb-privacy) { display: none !important; }
html.tb-embed .page > #quartz-body, html.tb-embed .center { margin: 0 !important; padding: 0 0.75rem !important; max-width: none !important; }
html.tb-old-version :is(.edit-on-github, .tb-suggest-btn, [data-tb-comment], [data-tb-annotate], button.tb-pedit, button.tb-pnote, hypothesis-sidebar, hypothesis-adder, hypothesis-notebook) {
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
  Component.tbFooter = {
    authors: opts.authors,
    licence: opts.licence,
    privacyUrl: opts.privacyUrl
  };
  return Component;
};
var EditOnGitHub_default = EditOnGitHub;

export { EditOnGitHub_default as EditOnGitHub };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map