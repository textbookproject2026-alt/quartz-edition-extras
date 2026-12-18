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
var controls_inline_default = 'var $e=/^\\s{0,3}(```|~~~)/,En=/^\\s{0,3}(#{1,6}\\s|>|[-*+]\\s|\\d+[.)]\\s|\\||<|!\\[|\\$\\$|---|\\*\\*\\*|___|\\[\\^[^\\]]+\\]:)/,kn=t=>{let e=t.split(`\n`),n=[],o=0;if(e[0]?.trim()==="---"){let a=e.findIndex((l,i)=>i>0&&(l.trim()==="---"||l.trim()==="..."));a>0&&(o=a+1)}let s=0;for(;o<e.length;){let a=e[o];if(!a.trim()){o++;continue}let l=$e.exec(a);if(l||a.trim()==="$$"){let d=l?l[1]:"$$",u=o+1;for(;u<e.length&&!e[u].trim().startsWith(d);)u++;o=u+1;continue}let i=o;for(;i<e.length&&e[i].trim()&&!$e.test(e[i]);)i++;let r=e.slice(o,i).join(`\n`),c=!En.test(a);n.push({start:o,text:r,ordinal:c?++s:0}),o=i}return n},Ln=t=>Ae(t.replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm," ").replace(/!\\[\\[[^\\]]*\\]\\]/g," ").replace(/!\\[[^\\]]*\\]\\([^)]*\\)/g," ").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop().replace(/#/g," ")).replace(/\\[\\^[^\\]]*\\]/g," ").replace(/\\[([^\\]]*)\\]\\([^)]*\\)/g,"$1").replace(/<[^>]+>/g," ")),Ae=t=>t.toLowerCase().match(/[\\p{L}\\p{N}]+/gu)??[],Tn=(t,e)=>{if(!t.length||!e.length)return 0;let n=new Map;for(let s of t)n.set(s,(n.get(s)??0)+1);let o=0;for(let s of e){let a=n.get(s)??0;a>0&&(o++,n.set(s,a-1))}return o/Math.max(t.length,e.length)};var He=(t,e,n)=>{let o=Ae(e);if(!o.length)return null;let s=null,a=0,l=1/0;for(let i of kn(t)){let r=Tn(Ln(i.text),o);if(r<.75)continue;let c=i.ordinal?Math.abs(i.ordinal-n):1e6;(r>a+.02||Math.abs(r-a)<=.02&&c<l)&&(s=i,a=Math.max(r,a),l=c)}return s};var Me=(t,e)=>{let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n++;let o=t.length,s=e.length;for(;o>n&&s>n&&t[o-1]===e[s-1];)o--,s--;let a=t.slice(0,n).map(d=>({t:"=",v:d})),l=t.slice(o).map(d=>({t:"=",v:d})),i=t.slice(n,o),r=e.slice(n,s),c;if((i.length+1)*(r.length+1)>4e5)c=[...i.map(d=>({t:"-",v:d})),...r.map(d=>({t:"+",v:d}))];else{let d=r.length+1,u=new Uint32Array((i.length+1)*d);for(let y=i.length-1;y>=0;y--)for(let b=r.length-1;b>=0;b--)u[y*d+b]=i[y]===r[b]?u[(y+1)*d+b+1]+1:Math.max(u[(y+1)*d+b],u[y*d+b+1]);c=[];let g=0,h=0;for(;g<i.length&&h<r.length;)i[g]===r[h]?(c.push({t:"=",v:i[g]}),g++,h++):u[(g+1)*d+h]>=u[g*d+h+1]?c.push({t:"-",v:i[g++]}):c.push({t:"+",v:r[h++]});for(;g<i.length;)c.push({t:"-",v:i[g++]});for(;h<r.length;)c.push({t:"+",v:r[h++]})}return[...a,...c,...l]},Se=t=>t.split(/(\\s+)/).filter(e=>e!==""),Fe=(t,e)=>{let n=[];for(let o of Me(t.split(`\n`),e.split(`\n`))){let s=n[n.length-1];o.v.trim()&&(o.t==="="?s&&"same"in s?s.same.push(o.v):n.push({same:[o.v]}):s&&"ops"in s?s.ops.push(o):n.push({ops:[o]}))}return n.some(o=>"ops"in o)?n:[]},Be=t=>`${t} unchanged paragraph${t===1?"":"s"}`;var Cn=(t,e)=>{let n=t.split(/\\s+/).filter(Boolean),o=new Set(e.split(/\\s+/).filter(Boolean));return n.length||o.size?n.filter(s=>o.has(s)).length/Math.max(n.length,o.size):1},$n=(t,e)=>{let n=[],o=0;for(let s=0;s<t.length;s++)for(let a=o;a<e.length;a++)if(Cn(t[s],e[a])>=.5){n.push([s,a]),o=a+1;break}return n},Re=t=>{let e=[];for(let n=0;n<t.length;){let o=[],s=[];for(;t[n]?.t==="=";)n++;for(;t[n]?.t==="-";)o.push(t[n++].v);for(;t[n]?.t==="+";)s.push(t[n++].v);let a=o.map(i=>({t:"-",words:[{v:i,changed:!0}]})),l=s.map(i=>({t:"+",words:[{v:i,changed:!0}]}));for(let[i,r]of $n(o,s)){let c=Me(Se(o[i]),Se(s[r]));a[i].words=c.filter(d=>d.t!=="+").map(d=>({v:d.v,changed:d.t==="-"})),l[r].words=c.filter(d=>d.t!=="-").map(d=>({v:d.v,changed:d.t==="+"}))}for(let i of[...a,...l])i.words=i.words.reduce((r,c)=>{let d=r[r.length-1];return d&&d.changed===c.changed?d.v+=c.v:r.push({...c}),r},[]);e.push(...a,...l)}return e};var Gt="Saving\\u2026 this can take up to a minute.",oe={pollMs:3e3,waitMs:18e4,runningMs:35e3},Sn=Math.random().toString(36).slice(2)+Date.now().toString(36);async function An(t,e){let n=new TextEncoder().encode(`${Sn}\n${t}\n${e}`),o=new Uint8Array(await crypto.subtle.digest("SHA-256",n));return Array.from(o.slice(0,16),s=>s.toString(16).padStart(2,"0")).join("")}var Hn=t=>new Promise(e=>setTimeout(e,t));async function Yt(t,e,{signal:n,onWait:o}={}){let s=await An(t,e),a=new URL(t);a.searchParams.set("write_key",s);let l=(g={},h)=>{let y=new URL(a);for(let[b,x]of Object.entries(g))y.searchParams.set(b,x);return fetch(y,{method:"POST",headers:{"Content-Type":"application/json"},body:e,signal:h})},i=null,r="network";try{i=await l({},n)}catch{n?.aborted&&(r="timeout")}if(i&&i.status<500&&i.status!==202)return i;if(o?.(),i&&i.status>=500&&(r=String(i.status)),!i||i.status>=500){let g=await l({fallback:r}).catch(()=>null);if(!g)throw new Error("network");if(g.status!==202)return g}let c=new URL("write-status",a);c.searchParams.set("write_key",s);let d=Date.now(),u=!1;for(;Date.now()-d<oe.waitMs;){await Hn(oe.pollMs);let g=await fetch(c).catch(()=>null);if(!g)continue;if(g.status!==202)return g;(await g.json().catch(()=>null))?.state==="running"&&!u&&Date.now()-d>oe.runningMs&&(u=!0,await l({fallback:"timeout"}).catch(()=>null))}return new Response(JSON.stringify({error:"timeout",userMessage:"This is taking longer than it should. Nothing you wrote is lost: try again in a few minutes."}),{status:504,headers:{"Content-Type":"application/json"}})}var Ie=t=>{let e=t;return e&&e.version===2&&Array.isArray(e.pages)&&Array.isArray(e.releases)?e:null};var Mn=(t,e)=>`${t==="edit"||t==="pr"?"pr":"issue"}-${e}`;var Kt=(t,e)=>{let n=typeof t=="string"?/^https:\\/\\/github\\.com\\/[^/]+\\/[^/]+\\/(issues|pull)\\/(\\d+)$/.exec(t):null;return n?`${e}/history#${Mn(n[1]==="pull"?"pr":"issue",Number(n[2]))}`:null};var qe="tb-editor",Ne="tb-editor-style",ie="tb-gh-identity",re=10,se=500,Fn=7.5*60*60*1e3,Oe=2e4,Bn=200,Ot=/^#edit(?:-(\\d+))?$/,Rn=t=>t?`#edit-${t}`:"#edit",De={tbEditor:!0},In="This page has changes waiting for review; you\\u2019re editing the latest draft.",p=(t,e={},...n)=>{let o=document.createElement(t);for(let[s,a]of Object.entries(e))a!==!1&&(s==="text"?o.textContent=String(a):s==="class"?o.className=String(a):o.setAttribute(s,a===!0?"":String(a)));for(let s of n)s&&o.append(s);return o},Pe="http://www.w3.org/2000/svg",Vt=t=>{let e=document.createElementNS(Pe,"svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","16"),e.setAttribute("height","16"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let n=document.createElementNS(Pe,"path");return n.setAttribute("d",t),n.setAttribute("fill","currentColor"),e.append(n),e},ze="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm1.414 1.06a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Zm-2.677 2.323L3.64 10.92a.25.25 0 0 0-.064.108l-.558 1.953 1.953-.558a.25.25 0 0 0 .108-.064l6.11-6.11Z",_e="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z",Nn="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z",On="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z",Ue=t=>{let e=t?.userMessage,n=typeof e=="string"?e.trim():"";return n?n.slice(0,Bn):null},Dn=()=>{try{let t=sessionStorage.getItem(ie);if(!t)return null;let e=JSON.parse(t);return typeof e.token!="string"||Date.now()-e.at>Fn?null:e}catch{return null}},ae=t=>{try{t?sessionStorage.setItem(ie,JSON.stringify(t)):sessionStorage.removeItem(ie)}catch{}},Pn=()=>{if(document.getElementById(Ne))return;let t=`#${qe}`,e=p("style",{id:Ne});e.textContent=`\n${t} { position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column; overflow: hidden;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; line-height: 1.5; }\n${t} [hidden] { display: none !important; }\n/* The annotation client\'s tab and buttons sit over the right edge, above everything:\n   keep the close button and the text clear of them, as the page does. */\nhtml.tb-hypothesis-on ${t} { padding-right: var(--tb-annotation-gutter, 2.5rem); box-sizing: border-box; }\n${t} button { font: inherit; cursor: pointer; }\n${t} button:disabled { cursor: default; opacity: 0.55; }\n${t} :focus-visible { outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n${t} .tb-ed-head { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem; min-width: 0; flex: 1;\n  font-family: var(--tb-font-mono, monospace); font-size: 0.85rem; }\n${t} .tb-ed-crumbs svg { color: var(--tb-muted, #6E6E73); flex: none; }\n${t} .tb-ed-sep { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-file { font-weight: 600; overflow-wrap: anywhere; }\n${t} .tb-ed-pill { display: inline-flex; align-items: center; gap: 0.3rem; margin-left: 0.4rem; padding: 0.05rem 0.55rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 999px; background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-muted, #6E6E73); font-size: 0.78rem; }\n${t} .tb-ed-x { border: 0; background: none; color: var(--tb-muted, #6E6E73); font-size: 1.4rem; line-height: 1; padding: 0.1rem 0.4rem; }\n${t} .tb-ed-x:hover { color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-main { flex: 1; overflow: auto; padding: 1rem 1.25rem 2rem; }\n${t} .tb-ed-inner { max-width: 60rem; margin: 0 auto; }\n${t} .tb-ed-note { margin: 0 0 0.75rem; padding: 0.6rem 0.8rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-left: 3px solid var(--tb-accent, #7C6CF0); border-radius: 6px; background: var(--tb-accent-wash, #EEEBFD); }\n${t} .tb-ed-gate { max-width: 34rem; margin: 2rem auto; }\n${t} .tb-ed-gate h2 { margin: 0 0 0.5rem; font-size: 1.15rem; font-weight: 600; }\n${t} .tb-ed-gate p { margin: 0 0 1rem; }\n${t} .tb-ed-box { border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; background: var(--tb-bg, #FFFFFF); }\n${t} .tb-ed-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;\n  padding: 0.4rem 0.5rem 0; border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} [role="tablist"] { display: flex; gap: 0.15rem; overflow-x: auto; }\n${t} [role="tab"] { border: 1px solid transparent; border-bottom: 0; border-radius: 6px 6px 0 0; margin-bottom: -1px;\n  padding: 0.4rem 0.9rem; background: none; color: var(--tb-muted, #6E6E73); }\n${t} [role="tab"][aria-selected="true"] { border-color: var(--tb-border, #E6E6E6); background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-actions { display: flex; gap: 0.5rem; padding-bottom: 0.4rem; margin-left: auto; }\n${t} .tb-ed-btn { padding: 0.35rem 0.9rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-btn:hover:not(:disabled) { border-color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-primary { border-color: var(--tb-accent, #7C6CF0); background: var(--tb-accent, #7C6CF0); color: var(--tb-on-accent, #FFFFFF); }\n${t} .tb-ed-primary:hover:not(:disabled) { border-color: var(--tb-accent-hover, #6A57E0); background: var(--tb-accent-hover, #6A57E0); }\n${t} .tb-ed-ctx { margin: 0; padding: 0.5rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-mono, monospace);\n  font-size: 0.8rem; white-space: pre-wrap; overflow-wrap: anywhere; background: var(--tb-bg-soft, #F7F7F5); }\n${t} textarea.tb-ed-text { display: block; width: 100%; box-sizing: border-box; min-height: 60vh; margin: 0; padding: 0.9rem 1rem;\n  border: 0; resize: vertical; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.875rem; line-height: 1.65; tab-size: 2; }\n${t} .tb-ed-para textarea.tb-ed-text { min-height: 12rem; }\n${t} textarea.tb-ed-text:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--tb-accent, #7C6CF0); }\n${t} .tb-ed-panel { padding: 1rem; }\n${t} .tb-ed-preview { font-size: 1rem; line-height: 1.65; }\n${t} .tb-ed-preview img { max-width: 100%; }\n${t} .tb-ed-muted { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-hint { margin: 0.3rem 0 0; font-size: 0.85em; }\n${t} .tb-ed-diff { font-family: var(--tb-font-mono, monospace); font-size: 0.8rem; }\n${t} .tb-ed-hunk { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hunk:first-child { border-top: 0; }\n${t} .tb-ed-same + .tb-ed-hunk, ${t} .tb-ed-hunk + .tb-ed-same { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hh { padding: 0.25rem 0.75rem; background: var(--tb-accent-wash, #EEEBFD); color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-line { display: grid; grid-template-columns: 1.5rem 1fr; white-space: pre-wrap; overflow-wrap: anywhere; }\n${t} .tb-ed-line > span:first-child { text-align: center; color: var(--tb-muted, #6E6E73); user-select: none; }\n${t} .tb-ed-line > span:last-child { padding-right: 0.75rem; }\n/* Mixed into the page\'s own background, as the History panel\'s, so they hold in dark\n   mode (fixed light greens put light text on a light ground there: batch 2b). */\n${t} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }\n${t} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }\n/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */\n${t} :is(del, ins)::before, ${t} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n${t} del::before { content: " [removed: "; }\n${t} ins::before { content: " [added: "; }\n${t} :is(del, ins)::after { content: "] "; }\n${t} .tb-ed-same > summary { padding: 0.3rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; cursor: pointer; }\n${t} .tb-ed-foot { margin: 0.75rem 0 0; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-discard { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 0.6rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: #FFF8C5; }\n${t} .tb-ed-scrim { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: center;\n  padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45); }\n${t} .tb-ed-dialog { width: 100%; max-width: 34rem; padding: 1.25rem 1.5rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-radius: 12px; background: var(--tb-bg, #FFFFFF); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n${t} .tb-ed-dialog h2 { margin: 0 0 1rem; font-size: 1.15rem; font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-field { margin-bottom: 0.9rem; }\n${t} .tb-ed-field label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n${t} .tb-ed-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-field input:not([type="checkbox"]), ${t} .tb-ed-field textarea { display: block; width: 100%; box-sizing: border-box; padding: 0.45rem 0.6rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font: inherit; font-size: 1rem; line-height: 1.45; }\n${t} .tb-ed-field textarea { min-height: 5rem; resize: vertical; }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n${t} .tb-ed-field.tb-ed-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n${t} .tb-ed-field input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n${t} [aria-invalid="true"] { border-color: #B3261E !important; }\n${t} .tb-ed-err { margin: 0.25rem 0 0; color: #B3261E; }\n${t} .tb-ed-who { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin-bottom: 0.9rem; padding: 0.7rem 0.8rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-who img { width: 28px; height: 28px; border-radius: 50%; }\n${t} .tb-ed-who > span { flex: 1 1 14rem; min-width: 0; }\n${t} .tb-ed-gh { display: inline-flex; align-items: center; gap: 0.45rem; }\n${t} .tb-ed-link { border: 0; background: none; padding: 0; color: var(--tb-accent, #7C6CF0); text-decoration: underline;\n  min-height: 24px; min-width: 24px; } /* a 24px target at least (batch 2b) */\n${t} .tb-ed-what { display: flex; gap: 0.6rem; margin: 0.25rem 0 1rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-what svg { flex: none; margin-top: 0.2rem; }\n${t} .tb-ed-what code, ${t} .tb-ed-note code { font-family: var(--tb-font-mono, monospace); font-size: 0.85em;\n  padding: 0.05rem 0.3rem; border-radius: 4px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-row { display: flex; justify-content: flex-end; gap: 0.5rem; }\n${t} .tb-ed-result:focus { outline: none; }\n${t} .tb-ed-result p { margin: 0 0 0.75rem; }\n${t} .tb-ed-result a { color: var(--tb-accent, #7C6CF0); font-weight: 600; }\n@media (max-width: 768px) {\n  ${t} .tb-ed-head, ${t} .tb-ed-main { padding-left: 0.75rem; padding-right: 0.75rem; }\n  ${t} .tb-ed-actions { width: 100%; justify-content: flex-end; }\n  ${t} .tb-ed-scrim { padding: 0; align-items: stretch; }\n  ${t} .tb-ed-dialog { max-width: none; border: 0; border-radius: 0; }\n}\n@media print { ${t} { display: none !important; } }\n`,document.head.append(e)},_n=t=>t.replace(/^---\\n[\\s\\S]*?\\n---\\n?/,"").replace(/!\\[\\[[^\\]]*\\]\\]/g,"").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop()).replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm,"").replace(/%%[\\s\\S]*?%%/g,""),Un="script, style, iframe, object, embed, form, input, button, link, meta, base, frame, frameset",qn=t=>{let e=new DOMParser().parseFromString(t,"text/html");e.querySelectorAll(Un).forEach(o=>o.remove()),e.querySelectorAll("*").forEach(o=>{for(let s of Array.from(o.attributes)){let a=s.value.trim().toLowerCase();(s.name.startsWith("on")||(s.name==="href"||s.name==="src")&&/^(javascript|data|vbscript):/.test(a))&&o.removeAttribute(s.name)}o.tagName==="A"&&(o.setAttribute("target","_blank"),o.setAttribute("rel","noopener noreferrer"))});let n=document.createDocumentFragment();return n.append(...Array.from(e.body.childNodes)),n},zn=(t,e)=>{let n=p("div",{class:"tb-ed-diff"}),o=Fe(t,e);if(!o.length)return n.append(p("p",{class:"tb-ed-panel tb-ed-muted",text:"No changes yet."})),n;let s=(a,l)=>{let i=p("div",{class:`tb-ed-line${a==="-"?" tb-ed-del":a==="+"?" tb-ed-add":""}`}),r=p("span");return typeof l=="string"?r.textContent=l||" ":r.append(...l),i.append(p("span",{"aria-hidden":"true",text:a==="="?" ":a==="-"?"\\u2212":"+"}),r),i};for(let a of o){if("same"in a){let i=p("details",{class:"tb-ed-same"},p("summary",{text:Be(a.same.length)}));i.append(...a.same.map(r=>s("=",r))),n.append(i);continue}let l=p("div",{class:"tb-ed-hunk"});for(let i of Re(a.ops))l.append(s(i.t,i.words.map(r=>r.changed?p(i.t==="-"?"del":"ins",{text:r.v}):document.createTextNode(r.v))));n.append(l)}return n},Zt=null,je=()=>Zt?.(),Xt=t=>{if(Zt)return;Pn();let e=document.body.style.overflow,n=new URL(t.endpoint,location.href).origin,o=new URL("github-auth",new URL(t.endpoint,location.href)).toString(),s=t.path.split("/"),a=s.pop(),l=t.para&&Number(t.para.getAttribute("data-pnum"))||0,i=t.mode,r="",c="",d="drafts",u=null,g="",h=Dn(),y=!1,b=!1,x=null,C=null,L=!1,X=window.scrollY,$=Rn(i==="paragraph"?l:0),H=p("div",{id:qe,role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-title",tabindex:-1}),T=p("span",{class:"tb-ed-pill"},Vt(_e),p("span",{text:d})),R=p("div",{class:"tb-ed-crumbs",id:"tb-ed-title"},Vt(Nn));R.append(p("span",{text:t.repo.split("/").pop()||t.repo}));for(let m of s)R.append(p("span",{class:"tb-ed-sep",text:"/"}),p("span",{text:m}));R.append(p("span",{class:"tb-ed-sep",text:"/"}),p("span",{class:"tb-ed-file",text:a}));let et=p("span",{class:"tb-ed-muted",text:l?` \\xB7 \\xB6${l}`:""});R.append(et,T);let U=p("button",{type:"button",class:"tb-ed-x","aria-label":"Close the editor",text:"\\xD7"}),D=p("div",{class:"tb-ed-head"},R,U),G=p("div",{class:"tb-ed-discard",role:"alert",hidden:!0},p("span",{text:"Discard your changes?"})),rt=p("button",{type:"button",class:"tb-ed-btn",text:"Discard"}),J=p("button",{type:"button",class:"tb-ed-btn tb-ed-primary",text:"Keep editing"});G.append(rt,J);let Y=p("div",{class:"tb-ed-main"}),Tt=p("div",{class:"tb-ed-inner"}),ct=p("p",{class:"tb-ed-note",hidden:!0}),dt=p("p",{class:"tb-ed-note",hidden:!0,text:In}),st=p("p",{class:"tb-ed-note tb-ed-pending",hidden:!0}),P=p("p",{class:"tb-ed-muted",role:"status",text:"Loading the page\\u2019s source\\u2026"}),N=p("div",{class:"tb-ed-gate",hidden:!0});Tt.append(dt,st,ct,P,N),Y.append(Tt),H.append(D,G,Y);let mt=["Edit","Preview","Changes"],ht=p("div",{role:"tablist","aria-label":"Editor view"}),ft=mt.map((m,w)=>p("button",{type:"button",role:"tab",id:`tb-ed-tab-${w}`,"aria-controls":`tb-ed-panel-${w}`,"aria-selected":w===0?"true":"false",tabindex:w===0?0:-1,text:m==="Edit"?"Edit":m==="Preview"?"Preview":"Changes"}));ht.append(...ft);let _=p("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),K=p("button",{type:"button",class:"tb-ed-btn tb-ed-primary",disabled:!0,text:"Propose changes\\u2026"}),Ct=p("div",{class:"tb-ed-bar"},ht,p("div",{class:"tb-ed-actions"},_,K)),at=p("textarea",{class:"tb-ed-text",spellcheck:"true","aria-label":"Markdown source",wrap:"soft"}),O=p("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),yt=p("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),it=[p("div",{role:"tabpanel",id:"tb-ed-panel-0","aria-labelledby":"tb-ed-tab-0"},O,at,yt),p("div",{role:"tabpanel",id:"tb-ed-panel-1","aria-labelledby":"tb-ed-tab-1",tabindex:0,hidden:!0}),p("div",{role:"tabpanel",id:"tb-ed-panel-2","aria-labelledby":"tb-ed-tab-2",tabindex:0,hidden:!0})],At=p("div",{class:"tb-ed-box"},Ct,...it),Q=p("p",{class:"tb-ed-foot"}),ut=()=>at.value,qt=()=>g,wt=m=>{ft.forEach((w,v)=>{w.setAttribute("aria-selected",v===m?"true":"false"),w.tabIndex=v===m?0:-1,it[v].hidden=v!==m}),m===1&&Bt(),m===2&&(it[2].textContent="",it[2].append(zn(qt(),ut())))};ft.forEach((m,w)=>{m.addEventListener("click",()=>wt(w)),m.addEventListener("keydown",v=>{let k=v.key==="ArrowRight"?1:v.key==="ArrowLeft"?-1:0;if(!k)return;v.preventDefault();let S=(w+k+ft.length)%ft.length;wt(S),ft[S].focus()})});let xt=0,Bt=()=>{let m=it[1];m.textContent="",m.className="tb-ed-panel tb-ed-preview";let w=p("p",{class:"tb-ed-muted",text:"Rendering\\u2026"});m.append(w);let v=++xt;fetch("https://api.github.com/markdown",{method:"POST",headers:{Accept:"text/html","Content-Type":"application/json"},body:JSON.stringify({text:_n(ut()),mode:"markdown"})}).then(k=>k.ok?k.text():Promise.reject(new Error(String(k.status)))).then(k=>{v===xt&&(m.textContent="",m.append(qn(k)))}).catch(()=>{v===xt&&(w.textContent="Preview isn\\u2019t available right now. Your text is safe; the Changes tab still works.")})};at.addEventListener("input",()=>{b=ut()!==g,K.disabled=!b});let M=p("div",{class:"tb-ed-scrim",hidden:!0}),Ht=p("div",{class:"tb-ed-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-dlg-title",tabindex:-1});M.append(Ht),H.append(M);let vt=(m,w,v,k=!1)=>{v.id=m;let S=p("p",{class:"tb-ed-err",id:`${m}-err`}),B=p("label",{for:m,text:w},k?p("span",{class:"tb-ed-opt",text:" (optional)"}):null);return{wrap:p("div",{class:"tb-ed-field"},B,v,S),control:v,err:S}},q=vt("tb-ed-msg","What did you change, and why?",p("textarea",{rows:2,maxlength:se,autocomplete:"off","aria-describedby":"tb-ed-msg-hint"}));q.wrap.append(p("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-msg-hint",text:"Signed in with GitHub, you\'re notified there when the authors accept or decline it."}));let $t=document.querySelector(".tb-page-controls")?.dataset.privacy,pt=vt("tb-ed-desc","Extended description",p("textarea",{rows:3,maxlength:5e3}),!0),Mt=p("input",{type:"checkbox",id:"tb-ed-urgent","aria-describedby":"tb-ed-urgent-hint"}),Rt=p("div",{class:"tb-ed-field tb-ed-urgent"},p("label",{},Mt,"This is urgent"),p("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-urgent-hint",text:"For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary."})),lt=p("div",{class:"tb-ed-who"}),z=p("div",{class:"tb-ed-what"},Vt(_e)),It=p("span");z.append(It);let Ft=p("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),gt=p("button",{type:"submit",class:"tb-ed-btn tb-ed-primary",text:"Propose changes"}),bt=p("form",{novalidate:!0},p("h2",{id:"tb-ed-dlg-title",text:"Propose changes"}),q.wrap,pt.wrap,Rt,lt,z,$t?p("p",{class:"tb-ed-muted tb-ed-hint tb-ed-published"},"Your proposal is published openly on GitHub, under the book\'s licence. ",p("a",{href:$t,text:"How contributions are handled"})):null,p("div",{class:"tb-ed-row"},Ft,gt)),V=p("div",{class:"tb-ed-result",tabindex:-1,hidden:!0});Ht.append(bt,V);let St=()=>{if(lt.textContent="",h){let m=p("img",{src:`https://avatars.githubusercontent.com/u/${h.id}?s=56`,alt:""}),w=p("button",{type:"button",class:"tb-ed-link",text:"Sign out"});w.addEventListener("click",()=>{h=null,ae(null),St()}),lt.append(m,p("span",{},"Signed in as ",p("strong",{text:`@${h.login}`})," \\u2014 this edit will be credited to your GitHub account."),w)}else lt.append(E(),p("span",{class:"tb-ed-muted",text:"to send your change. What you wrote is kept."}))},E=()=>{let m=p("button",{type:"button",class:"tb-ed-btn tb-ed-gh"},Vt(On),"Sign in with GitHub");return m.addEventListener("click",()=>nt(m)),m},F=()=>{N.textContent="";let m=E(),w=p("p",{class:"tb-ed-muted"},"No GitHub account? ");if(t.suggest){let v=p("button",{type:"button",class:"tb-ed-link",text:"Suggest an edit"});v.addEventListener("click",()=>{jt(),t.suggest()}),w.append(v," instead: it needs no account.")}else w.append("Use \\u201CSuggest an edit\\u201D under the page title instead: it needs no account.");N.append(p("h2",{text:"Sign in to edit"}),p("p",{text:"Editing a page needs a GitHub account, so your change is credited to you. Signing in opens a GitHub window; you come straight back here."}),p("p",{},m),w),P.hidden=!0,N.hidden=!1,m.focus()},I=m=>{if(m.origin!==n)return;let w=m.data;if(!(!w||w.type!=="tb-github-identity")){if(x=null,w.error||typeof w.token!="string"||typeof w.login!="string"){t.track("github_signin",{outcome:w.error==="denied"?"cancelled":"error"});return}if(h={token:w.token,login:w.login,id:Number(w.id)||0,name:w.name??"",at:Date.now()},ae(h),t.track("github_signin",{outcome:"success"}),!L)return Ce();St(),M.hidden||q.control.focus()}},nt=m=>{let w=`${o}?origin=${encodeURIComponent(location.origin)}`;x=window.open(w,"tb-github-signin","popup,width=560,height=720"),!x&&!m.parentElement?.querySelector(".tb-ed-err")&&m.after(p("p",{class:"tb-ed-err",role:"alert",text:"Your browser blocked the sign-in window. Allow pop-ups for this site, then try again."}))};window.addEventListener("message",I);let Et=(m,w)=>{m.control.setAttribute("aria-invalid","true"),m.control.setAttribute("aria-describedby",m.err.id),m.err.textContent=w},j=m=>{m.control.removeAttribute("aria-invalid"),m.control.removeAttribute("aria-describedby"),m.err.textContent=""};q.control.addEventListener("input",()=>j(q));let W=()=>{It.textContent="",It.append("This creates a new branch and opens a proposal to merge it into ",p("code",{text:d}),". Nothing changes in the book until an editor accepts it."),St(),bt.hidden=!1,V.hidden=!0,M.hidden=!1,q.control.focus()},tt=()=>{M.hidden=!0,K.focus()};K.addEventListener("click",W),Ft.addEventListener("click",tt),M.addEventListener("mousedown",m=>{m.target===M&&!y&&tt()});let Z=(m,w,v,k)=>{if(!H.isConnected)return;V.textContent="",V.append(p("h2",{text:m}),p("p",{text:w}));let S=Kt(v?.href,location.origin);S&&V.append(p("p",{class:"tb-ed-follow"},"Follow your suggestion: ",p("a",{href:S,text:S}))),v&&V.append(p("p",{},p("a",{href:v.href,target:"_blank",rel:"noopener",text:v.text})));let B=p("button",{type:"button",class:`tb-ed-btn${k?" tb-ed-primary":""}`,text:k?"Back to my edit":"Close"});B.addEventListener("click",k?()=>{V.hidden=!0,bt.hidden=!1,gt.focus()}:()=>zt(!0)),V.append(p("div",{class:"tb-ed-row"},B)),bt.hidden=!0,V.hidden=!1,V.focus()};bt.addEventListener("submit",m=>{if(m.preventDefault(),y)return;let w=null;j(q);let v=q.control.value.trim().length;if(v<re||v>se?(Et(q,v<re?`Please say what you changed and why, in at least ${re} characters.`:`Please keep it under ${se} characters.`),w=q.control):h||(w=lt.querySelector("button")),w){w.focus();return}let k={mode:i,path:t.path,baseSha:c,title:i==="paragraph"&&l?`Edit \\xB6${l} of ${a}`:`Update ${a}`,summary:q.control.value.trim().replace(/\\s+/g," "),description:pt.control.value.trim()};i==="page"?k.content=ut():(k.startLine=u.start,k.original=u.text,k.replacement=ut(),l&&(k.paragraph=l)),k.identity=h.token,Mt.checked&&(k.urgent=!0),y=!0,gt.disabled=!0,gt.textContent="Proposing\\u2026";let S=C=new AbortController,B=setTimeout(()=>S.abort(),Oe);Yt(t.endpoint,JSON.stringify(k),{signal:S.signal,onWait:()=>{clearTimeout(B),gt.textContent=Gt}}).then(async A=>{let Wt=null;try{Wt=await A.json()}catch{Wt=null}if(A.status===401&&h&&(h=null,ae(null),St()),!A.ok)throw Object.assign(new Error(String(A.status)),{userMessage:Ue(Wt)});return Wt}).then(A=>{b=!1,A.fallback&&typeof A.issueUrl=="string"?(t.track("page_edit_submitted",{outcome:"issue",mode:i}),Z("Sent to the editors","The page changed while you were editing, so your change couldn\\u2019t be applied automatically. We\\u2019ve sent it to the editors as a suggestion instead, with exactly what you changed.",{href:A.issueUrl,text:"Follow it on GitHub"},!1)):(t.track("page_edit_submitted",{outcome:"proposed",mode:i}),Z("Proposal opened","Thank you. An editor will review your change and merge it into the book, or reply to it.",typeof A.prUrl=="string"?{href:A.prUrl,text:"View your proposal on GitHub"}:null,!1))}).catch(A=>{t.track("page_edit_submitted",{outcome:"error",mode:i}),Z("That did not go through",A&&A.userMessage||"Something went wrong sending your change \\u2014 nothing was lost. Try again in a moment.",null,!0)}).finally(()=>{clearTimeout(B),C===S&&(C=null),y=!1,gt.disabled=!1,gt.textContent="Propose changes"})});let kt=m=>Array.from(m.querySelectorAll("a[href], button, input, textarea, select, [tabindex]")).filter(w=>!w.disabled&&w.tabIndex>=0&&!w.closest("[hidden]")),ke=m=>{if(m.key==="Escape"){m.preventDefault(),M.hidden?Nt():y||(!V.hidden&&bt.hidden&&!b?zt(!0):tt());return}if(m.key!=="Tab")return;let w=M.hidden?H:Ht,v=kt(w);if(!v.length){m.preventDefault(),w.focus();return}let k=v.indexOf(document.activeElement);(m.shiftKey?k<=0:k===-1||k===v.length-1)&&(m.preventDefault(),v[m.shiftKey?v.length-1:0].focus())},Le=m=>{b&&(m.preventDefault(),m.returnValue="")},zt=(m=!1)=>{if(!m&&b)return Nt();b=!1,Ot.test(location.hash)?history.back():jt()},Te=()=>{if(!Ot.test(location.hash)){if(b)return history.pushState(De,"",$),Nt();jt()}},jt=()=>{Zt=null,C?.abort(),x?.close(),document.removeEventListener("keydown",ke,!0),window.removeEventListener("message",I),window.removeEventListener("beforeunload",Le),window.removeEventListener("popstate",Te),H.remove(),document.body.style.overflow=e,t.trigger.isConnected&&t.trigger.focus({preventScroll:!0}),window.scrollTo(0,X)},Nt=()=>{if(!b)return zt(!0);G.hidden=!1,J.focus()};rt.addEventListener("click",()=>zt(!0)),J.addEventListener("click",()=>{G.hidden=!0,at.focus()}),U.addEventListener("click",Nt),_.addEventListener("click",Nt),document.addEventListener("keydown",ke,!0),window.addEventListener("beforeunload",Le),window.addEventListener("popstate",Te),Zt=jt,t.push!==!1&&history.pushState(De,"",$),document.body.style.overflow="hidden",document.body.append(H),U.focus(),t.track("page_editor_opened",{mode:i});let xn=m=>{P.textContent="",P.removeAttribute("class"),P.append(m+" ",p("a",{href:t.githubHref,target:"_blank",rel:"noopener noreferrer",text:"Open it on GitHub instead \\u2197"}))},Ce=()=>{if(!h)return F();L=!0,N.hidden=!0,P.hidden=!1;let m=new AbortController,w=setTimeout(()=>m.abort(),Oe);fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}`,{signal:m.signal}).then(async v=>{let k=null;try{k=await v.json()}catch{k=null}if(!v.ok)throw Object.assign(new Error(String(v.status)),{userMessage:Ue(k)});return k}).then(v=>{if(H.isConnected){if(typeof v?.content!="string"||typeof v.sha!="string")throw new Error("bad source");if(r=v.content,c=v.sha,d=typeof v.branch=="string"?v.branch:d,T.lastChild.textContent=d,dt.hidden=!t.builtBlob||t.builtBlob===c,i==="paragraph"&&(u=t.para?He(r,t.para.textContent??"",l):null,u||(i="page",et.textContent="",ct.textContent=`We couldn\\u2019t find \\xB6${l} on its own in the page\\u2019s source (it may have changed since this page was published), so here is the whole page.`,ct.hidden=!1)),i==="paragraph"&&u){At.classList.add("tb-ed-para");let k=r.split(`\n`),S=u.text.split(`\n`).length,B=k.slice(Math.max(0,u.start-3),u.start).join(`\n`).trim(),A=k.slice(u.start+S,u.start+S+3).join(`\n`).trim();O.textContent=B.length>220?`\\u2026${B.slice(-220)}`:B,yt.textContent=A.length>220?`${A.slice(0,220)}\\u2026`:A,O.hidden=!B,yt.hidden=!A,g=u.text,Q.textContent="You\\u2019re editing one paragraph, in Markdown. Your change is proposed to the editors, who decide whether it goes in.",vn(u.text)}else g=r,Q.textContent="This is the page\\u2019s source, in Markdown. Your change is proposed to the editors, who decide whether it goes in.";at.value=g,P.remove(),Tt.append(At,Q),at.setSelectionRange(0,0),at.focus()}}).catch(v=>{H.isConnected&&xn(v&&v.userMessage||"We couldn\\u2019t load this page\\u2019s source just now.")}).finally(()=>clearTimeout(w))},vn=async m=>{try{let v=await(await fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}&pending=1`)).json(),k=await jn(m),S=(v.pending??[]).filter(B=>typeof B.url=="string"&&/^https:\\/\\/github\\.com\\//.test(B.url)&&(B.original?B.original===k:B.paragraph===l));if(!S.length||!H.isConnected)return;st.replaceChildren(`${S.length} pending change${S.length===1?"":"s"} on this paragraph \\xB7 `,...S.flatMap((B,A)=>[...A?[", "]:[],p("a",{href:B.url,target:"_blank",rel:"noopener",text:S.length===1?"view it":`view ${A+1}`})])),st.hidden=!1}catch{}};Ce()};async function jn(t){let e=new TextEncoder().encode(t.replace(/\\r\\n/g,`\n`).trim()),n=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(n)].map(o=>o.toString(16).padStart(2,"0")).join("").slice(0,16)}var le=/^\\d{4}-\\d{2}-\\d{2}(?:-\\d+)?$/,Wn=t=>t==="/"?"/index":t.endsWith("/")?`${t}index`:t,ce=(t,e)=>{let n=t.versions.find(o=>o.id===e);return n?n.folded?t.versions.find(o=>!o.folded&&o.date===n.date)?.id??null:n.id:null},Gn=(t,e)=>{let n=new URLSearchParams(e),o=n.get("version")??n.get("changes"),s=Wn(t.path);if(o&&le.test(o)){let l=ce(t,o);return l?`${s}/v/${l}`:null}let a=n.get("compare")?.split("..");if(a?.length===2&&le.test(a[0])&&le.test(a[1])){let l=ce(t,a[0]),i=ce(t,a[1]);if(l&&i)return`/compare${s}?from=${l}&to=${i}`}return null},Ge=async(t,e)=>{let n=new URLSearchParams(location.search);if(!(!n.has("version")&&!n.has("changes")&&!n.has("compare")))try{let o=await fetch(t,{headers:{Accept:"application/json"}}),a=Ie(await o.json())?.pages.find(i=>i.source===e),l=a&&Gn(a,location.search);l&&location.replace(l)}catch{}},Yn=(t,e)=>t.find(n=>n.getBoundingClientRect().top>e+32)??t[0]??null,We=t=>{for(let e=t?.closest("details");e;e=e.parentElement?.closest("details")??null)e.open=!0},de=()=>{document.documentElement.classList.add("tb-embed");let t=()=>parent!==window&&parent.postMessage({tbHistoryHeight:document.documentElement.scrollHeight},"*");new ResizeObserver(t).observe(document.body),t();for(let e of Array.from(document.querySelectorAll("a[href]")))new URL(e.href,location.href).pathname!==location.pathname&&(e.target="_blank",e.rel="noopener")},Ye=()=>{let t=document.documentElement;if(!t.classList.contains("tb-history-mode")||t.dataset.tbHistoryWired)return;t.dataset.tbHistoryWired="1",new URLSearchParams(location.search).get("embed")==="1"&&de();let e=document.getElementById("tb-vbar"),n=()=>e?(parseFloat(getComputedStyle(e).top)||0)+e.offsetHeight+8:0,o=()=>{let a=decodeURIComponent(location.hash.slice(1)),l=a?document.getElementById(a):null;l&&(We(l),l.classList.add("tb-follow-hit"),setTimeout(()=>l.classList.remove("tb-follow-hit"),2500),l.scrollIntoView({block:"center"}))};o(),addEventListener("hashchange",o),e?.querySelector(".tb-vbar-next")?.addEventListener("click",a=>{let l=Array.from(document.querySelectorAll(".tb-v-chg")),i=Yn(l,n());if(!i)return;a.preventDefault();let r=i.nextElementSibling??i;We(r),r.classList.add("tb-follow-hit"),setTimeout(()=>r.classList.remove("tb-follow-hit"),1500),window.scrollTo({top:scrollY+i.getBoundingClientRect().top-n(),behavior:"smooth"}),history.replaceState(history.state,"",`#${i.id}`)});let s=e?.querySelector(".tb-vbar-cmp form");s?.querySelector("select")?.addEventListener("change",()=>s.requestSubmit()),s?.classList.add("tb-js")};var Kn=(t,e,n)=>{let o=new URLSearchParams(e).get("page");if(o&&/^[a-z0-9-]{1,120}$/.test(o)){let r=t.querySelector(`.tb-hg-row[data-key="${o}"] .tb-hg-name`);if(r)return r.href}let s=/^#((?:v|pr|issue)-[a-z0-9-]{1,160})$/.exec(n);if(!s)return null;let a=t.getElementById(s[1]);if(a?.classList.contains("tb-hg-go")&&a.dataset.href)return new URL(a.dataset.href,location.href).href;let l=/^(pr|issue)-(\\d{1,7})$/.exec(s[1]),i=t.querySelector("[data-tb-book-history]")?.dataset.repo??"";return l&&/^[\\w.-]+\\/[\\w.-]+$/.test(i)?`https://github.com/${i}/${l[1]==="pr"?"pull":"issues"}/${l[2]}`:null},Ke=t=>{if(t.dataset.tbWired)return;t.dataset.tbWired="1",new URLSearchParams(location.search).get("embed")==="1"&&de();let e=()=>{let o=Kn(document,location.search,location.hash);o&&location.replace(o)};e();let n=()=>t.isConnected?e():removeEventListener("hashchange",n);addEventListener("hashchange",n)};var Ze={"CC-BY-4.0":{name:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/"},"CC-BY-SA-4.0":{name:"CC BY-SA 4.0",url:"https://creativecommons.org/licenses/by-sa/4.0/"},"CC-BY-NC-4.0":{name:"CC BY-NC 4.0",url:"https://creativecommons.org/licenses/by-nc/4.0/"},"CC-BY-NC-SA-4.0":{name:"CC BY-NC-SA 4.0",url:"https://creativecommons.org/licenses/by-nc-sa/4.0/"},"CC0-1.0":{name:"CC0 1.0",url:"https://creativecommons.org/publicdomain/zero/1.0/"}},Xe=t=>t.split(/\\s*(?:,|&|\\band\\b)\\s*/).map(e=>e.trim()).filter(Boolean),Vn=t=>{let e=t.split(/\\s+/).filter(Boolean);return e.length<2?t:`${e.pop()}, ${e.map(o=>`${o.charAt(0).toUpperCase()}.`).join(" ")}`},Zn=t=>t.length<=1?t[0]??"":t.length===2?`${t[0]}, & ${t[1]}`:`${t.slice(0,-1).join(", ")}, & ${t.at(-1)}`,Ve=t=>/[.?!]$/.test(t)?t:`${t}.`,Je=t=>{let e=Zn(Xe(t.authors).map(Vn)),n=t.accessed.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),o=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",s=[],a=o?[{text:`${Ve(o)} `},...t.bookTitle?[{text:"In "},{text:t.bookTitle,italic:!0},{text:". "}]:[]]:t.bookTitle?[{text:t.bookTitle,italic:!0},{text:". "}]:[];if(e)s.push({text:`${Ve(e)} (n.d.). `},...a);else if(a.length){let[l,...i]=a;s.push({...l,text:l.text.replace(/ $/,"")},{text:" (n.d.). "},...i)}else s.push({text:"(n.d.). "});return s.push({text:`Retrieved ${n}, from ${t.url}`}),s},ge=t=>{let e=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",n=Ze[t.licence],o=[{text:`\\u201C${e||t.bookTitle||t.url}\\u201D`}];return t.authors&&o.push({text:` by ${Xe(t.authors).join(", ")}`}),e&&t.bookTitle&&o.push({text:", from "},{text:t.bookTitle,italic:!0}),o.push({text:`, ${t.url}`}),n?o.push({text:`, is licensed under ${n.name} (${n.url})`}):t.licence&&o.push({text:`, is licensed under ${t.licence}`}),o.push({text:"."}),o},be=t=>t.map(e=>e.text).join(""),me=t=>Ze[t]?.name??t,Jt=[["apa","APA 7"],["chicago","Chicago"],["mla","MLA"],["harvard","Harvard"]],Qe=t=>{try{let e=JSON.parse(t.getElementById("tb-cite")?.textContent??"");return e&&e.version===1&&e.book?.URL&&e.styles?.book?e:null}catch{return null}},Xn=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function tn(t,e,n,o=0){let s=e!=="book"&&t.chapter&&t.styles.chapter,a=s?t.chapter:t.book,l=s?t.styles.chapter:t.styles.book,i=e==="paragraph"&&s?o:0,r=i?`${a.URL}#p${i}`:a.URL,c=Xn(n),d=n.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),u={};for(let[h]of Jt)u[h]=(l[h]??[]).map(y=>({...y,text:y.text.replaceAll("{accessed-us}",d).replaceAll("{accessed}",c).replace(a.URL,i?`${r} (para. ${i})`:r)}));return{item:{...a,id:r,URL:r,accessed:{"date-parts":[[n.getFullYear(),n.getMonth()+1,n.getDate()]]},...i?{note:`para. ${i}`}:{}},styles:u}}var en=t=>{let e=n=>n.literal??[n.given,n.family].filter(Boolean).join(" ");return t.author?.length?t.author.map(e).join(", "):t.editor?.length?`${t.editor.map(e).join(", ")} (${t.editor.length>1?"eds.":"ed."})`:""},Dt=t=>t?.["date-parts"]?.[0]??[],Lt=t=>String(t??"").padStart(2,"0"),pe=t=>t.literal?t.literal:[t.family,t.given].filter(Boolean).join(", "),Jn=t=>{let e=a=>a.normalize("NFKD").replace(/[^A-Za-z0-9]/g,""),n=t.author?.[0]??t.editor?.[0],o=e(n?.family??n?.literal??""),s=e((t.title.match(/[\\p{L}\\p{N}]+/gu)??[]).find(a=>a.length>3)??"");return`${o}${Dt(t.issued)[0]??""}${s}`.toLowerCase()||"citation"},Qn={chapter:"incollection",book:"book",report:"techreport"},ue=t=>t.replace(/\\\\/g,"\\\\textbackslash{}").replace(/([{}&%$#_])/g,"\\\\$1").replace(/~/g,"\\\\textasciitilde{}").replace(/\\^/g,"\\\\textasciicircum{}");function nn(t){let[e,n,o]=Dt(t.issued),[s,a,l]=Dt(t.accessed),i=u=>u?ue(u):void 0,r=u=>u?.map(g=>g.literal?`{${ue(g.literal)}}`:ue(pe(g))).join(" and "),d=[["author",r(t.author)],["editor",r(t.editor)],["title",i(t.title)],["booktitle",t.type==="chapter"?i(t["container-title"]):void 0],[t.type==="report"?"institution":"publisher",i(t.publisher)],["year",e?String(e):void 0],["date",e&&n&&o?`${e}-${Lt(n)}-${Lt(o)}`:void 0],["url",t.URL],["urldate",s?`${s}-${Lt(a)}-${Lt(l)}`:void 0],["doi",t.DOI],["language",i(t.language)],["note",i(t.note)],["keywords",i(t.keyword)],["abstract",i(t.abstract)]].filter(([,u])=>u).map(([u,g])=>`  ${u} = {${g}}`).join(`,\n`);return`@${Qn[t.type]??"misc"}{${Jn(t)},\n${d}\n}\n`}var to={chapter:"CHAP",book:"BOOK",report:"RPRT"};function on(t){let[e,n,o]=Dt(t.issued),[s,a,l]=Dt(t.accessed);return[["TY",to[t.type]??"GEN"],["TI",t.title],...(t.author??[]).map(r=>["AU",pe(r)]),...(t.editor??[]).map(r=>["ED",pe(r)]),["T2",t["container-title"]],["PB",t.publisher],["PY",e?String(e):void 0],["DA",e?`${e}/${Lt(n)}/${Lt(o)}`:void 0],["UR",t.URL],["Y2",s?`${s}/${Lt(a)}/${Lt(l)}`:void 0],["DO",t.DOI],["LA",t.language],["AB",t.abstract],...(t.keyword??"").split(/,\\s*/).filter(Boolean).map(r=>["KW",r]),["N1",t.note]].filter(([,r])=>r).map(([r,c])=>`${r}  - ${c.replace(/\\s+/g," ")}`).concat("ER  - ","").join(`\\r\n`)}var rn=t=>JSON.stringify([t],null,2)+`\n`;var ot=(t,e)=>{try{let n=window.tbTrack;typeof n=="function"&&(e?n(t,e):n(t))}catch{}},eo=()=>{try{let t=JSON.parse(sessionStorage.getItem("tb-gh-identity")??"null");return!t||typeof t.token!="string"||typeof t.login!="string"||typeof t.at!="number"||Date.now()-t.at>480*60*1e3?null:{token:t.token,login:t.login,name:typeof t.name=="string"?t.name:""}}catch{return null}},Pt=(()=>{try{let t="tb-suggest-overlay",e="tb-suggest-style",n="tb-suggest-title",l=b=>{let x=b?.userMessage,C=typeof x=="string"?x.trim():"";return C?C.slice(0,200):null},i=()=>{if(document.getElementById(e))return;let b=document.createElement("style");b.id=e,b.textContent=`\n#${t} { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: flex-start;\n  justify-content: center; padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45);\n  font-family: var(--tb-font-ui, sans-serif); font-size: var(--tb-size-controls, 0.85rem);\n  line-height: 1.5; color: var(--tb-ink, #2B2B2B); }\n#${t} [hidden] { display: none !important; }\n#${t} .tb-sg-dialog { width: 100%; max-width: 34rem; padding: 1.5rem 1.5rem 1.25rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 12px; background: var(--tb-bg, #FFFFFF);\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n#${t} .tb-sg-head { display: flex; align-items: baseline; justify-content: space-between;\n  gap: 1rem; margin-bottom: 0.75rem; }\n#${t} h2 { margin: 0; font-family: var(--tb-font-ui, sans-serif); font-size: 1.15rem;\n  font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-intro { margin: 0 0 1rem; color: var(--tb-muted, #6E6E73); }\n#${t} .tb-sg-quote { margin: 0 0 1rem; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6);\n  color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-text, serif); }\n#${t} .tb-sg-field { margin-bottom: 0.9rem; }\n#${t} label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n#${t} .tb-sg-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n#${t} input:not([type="checkbox"]), #${t} textarea { display: block; width: 100%; box-sizing: border-box;\n  padding: 0.45rem 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: inherit;\n  font-size: 1rem; /* >=16px equivalent: stops iOS zooming on focus */ line-height: 1.45; }\n#${t} textarea { resize: vertical; min-height: 6rem; }\n#${t} input:focus-visible, #${t} textarea:focus-visible,\n#${t} button:focus-visible, #${t} a:focus-visible {\n  outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n#${t} input[readonly] { background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-muted, #6E6E73);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.9rem; }\n#${t} [aria-invalid="true"] { border-color: #B3261E; }\n#${t} .tb-sg-err { margin: 0.25rem 0 0; min-height: 0; color: #B3261E; }\n#${t} .tb-sg-count { margin: 0.25rem 0 0; color: var(--tb-muted, #6E6E73); }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n#${t} .tb-sg-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n#${t} input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n/* Honeypot: clipped the screen-reader-only way, NOT display:none. Bots skip\n   display:none fields; this one only works if it looks fillable. */\n#${t} .tb-sg-hp { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;\n  overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }\n#${t} .tb-sg-actions { display: flex; align-items: center; gap: 0.75rem; margin-top: 1.1rem; }\n#${t} button.tb-sg-btn { font: inherit; font-weight: 600; padding: 0.45rem 1.1rem;\n  border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 999px; background: var(--tb-accent, #7C6CF0);\n  color: var(--tb-on-accent, #FFFFFF); cursor: pointer; }\n#${t} button.tb-sg-btn:hover:not(:disabled) { background: var(--tb-accent-hover, #6A57E0);\n  border-color: var(--tb-accent-hover, #6A57E0); }\n#${t} button.tb-sg-btn:disabled { opacity: 0.6; cursor: default; }\n#${t} button.tb-sg-quiet { font: inherit; padding: 0.45rem 0.6rem; border: 0; background: none;\n  color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-quiet:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} button.tb-sg-close { font: inherit; font-size: 1.25rem; line-height: 1; padding: 0.15rem 0.35rem;\n  border: 0; background: none; color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-close:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-pane:focus { outline: none; }\n#${t} .tb-sg-pane-title { margin: 0 0 0.5rem; font-size: 1.05rem; font-weight: 600; }\n#${t} .tb-sg-pane p { margin: 0 0 0.75rem; }\n#${t} .tb-sg-pane a { color: var(--tb-accent, #7C6CF0); }\n@media (max-width: 768px) {\n  #${t} { padding: 0; align-items: stretch; }\n  #${t} .tb-sg-dialog { max-width: none; min-height: 100%; border: 0; border-radius: 0; }\n}\n@media print { #${t} { display: none !important; } }\n`,document.head.appendChild(b)},r=(b,x,C,L=!1)=>{let X=document.createElement("div");X.className="tb-sg-field";let $=document.createElement("label");if($.setAttribute("for",b),$.textContent=x,L){let T=document.createElement("span");T.className="tb-sg-opt",T.textContent=" (optional)",$.append(T)}let H=document.createElement("p");return H.className="tb-sg-err",H.id=b+"-err",C.id=b,!L&&!C.readOnly&&(C.required=!0),X.append($,C,H),{wrap:X,control:C,err:H,hintId:null}},c=b=>{let x=[];b.err.textContent&&x.push(b.err.id),b.hintId&&x.push(b.hintId),x.length?b.control.setAttribute("aria-describedby",x.join(" ")):b.control.removeAttribute("aria-describedby")},d=(b,x)=>{b.control.setAttribute("aria-invalid","true"),b.err.textContent=x,c(b)},u=b=>{b.control.hasAttribute("aria-invalid")&&(b.control.removeAttribute("aria-invalid"),b.err.textContent="",c(b))},g=null,h=(b,x,C,L,X)=>{if(g)return;let $=X==="note"&&!!L;i();let H=C,T=document.body.style.overflow,R=null,et=!1,U=document.createElement("div");U.id=t;let D=document.createElement("div");D.className="tb-sg-dialog",D.tabIndex=-1,D.setAttribute("role","dialog"),D.setAttribute("aria-modal","true"),D.setAttribute("aria-labelledby",n);let G=document.createElement("div");G.className="tb-sg-head";let rt=document.createElement("h2");rt.id=n,rt.textContent=L?`Note to the authors about \\xB6${L.paragraph}`:"Suggest an edit";let J=document.createElement("button");J.type="button",J.className="tb-sg-close",J.textContent="\\xD7",J.setAttribute("aria-label",$?"Close note form":"Close suggestion form"),G.append(rt,J);let Y=document.createElement("form");Y.noValidate=!0;let Tt=document.createElement("p");Tt.className="tb-sg-intro",Tt.textContent=L?"Your note goes to the authors as an issue on the book\'s repository, with a link to this paragraph.":"Spotted something to fix or improve? Describe the change and it goes to the maintainers as an issue.";let ct=document.createElement("blockquote");ct.className="tb-sg-quote",ct.textContent=$?L.text??L.quote:L?.quote??"";let dt=$?"":L?.text??"";ct.hidden=!ct.textContent||!!dt;let st=eo(),P=document.createElement("input");P.type="text",P.name="name",P.autocomplete="name";let N=r("tb-sg-name","Your name",P),mt=document.createElement("p");if(mt.className="tb-sg-count",mt.id="tb-sg-credit",mt.textContent=$?"If the authors act on your note, you\'ll be credited by this name.":"If the authors accept your suggestion, you\'ll be credited by this name.",N.wrap.append(mt),N.hintId=mt.id,c(N),st){P.value=st.name||st.login;let E=document.createElement("p");E.className="tb-sg-count",E.id="tb-sg-who",E.textContent=`Signed in as @${st.login}: GitHub tells you when the authors answer.`,N.wrap.append(E),N.hintId=`${mt.id} ${E.id}`,c(N)}let ht=document.createElement("input");ht.type="text",ht.name="path",ht.readOnly=!0,ht.value=x;let ft=r("tb-sg-path","Page you are editing",ht),_=document.createElement("textarea");_.name="suggestion",_.rows=6,_.maxLength=5e3,_.value=dt;let K=r("tb-sg-suggestion","Your suggested change",_),Ct=document.createElement("p");Ct.className="tb-sg-count",Ct.id="tb-sg-count",K.hintId=Ct.id;let at=()=>{let E=5e3-_.value.length;Ct.textContent=E+" character"+(E===1?"":"s")+" remaining"};at(),c(K),_.addEventListener("input",()=>{at(),u(K)}),K.wrap.append(Ct);let O=document.createElement("textarea");O.name="reasoning",O.rows=3;let yt=$?r("tb-sg-reasoning","Your comment",O):r("tb-sg-reasoning","Comment",O,!0);$&&(O.rows=6,O.maxLength=5e3,O.addEventListener("input",()=>u(yt))),N.control.addEventListener("input",()=>u(N));let it=document.createElement("div");it.className="tb-sg-hp",it.setAttribute("aria-hidden","true");let At=document.createElement("label");At.setAttribute("for","tb-sg-website"),At.textContent="Leave this field empty";let Q=document.createElement("input");Q.type="text",Q.name="website",Q.id="tb-sg-website",Q.tabIndex=-1,Q.autocomplete="off",Q.setAttribute("aria-hidden","true"),it.append(At,Q);let ut=document.createElement("div");ut.className="tb-sg-field tb-sg-urgent";let qt=document.createElement("label"),wt=document.createElement("input");wt.type="checkbox",wt.id="tb-sg-urgent",wt.setAttribute("aria-describedby","tb-sg-urgent-hint"),qt.append(wt,"This is urgent");let xt=document.createElement("p");xt.className="tb-sg-count",xt.id="tb-sg-urgent-hint",xt.textContent="For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary.",ut.append(qt,xt);let Bt=document.createElement("div");Bt.className="tb-sg-actions";let M=document.createElement("button");M.type="submit",M.className="tb-sg-btn";let Ht=$?"Send comment":"Send suggestion";M.textContent=Ht;let vt=document.createElement("button");vt.type="button",vt.className="tb-sg-quiet",vt.textContent="Cancel",Bt.append(M,vt);let q=()=>_.value.replace(/\\s+/g," ").trim()===dt.replace(/\\s+/g," ").trim(),$t=()=>($||q())&&!O.value.trim(),pt=document.createElement("p");pt.className="tb-sg-count",pt.id="tb-sg-why-not",pt.textContent=$?"Write your comment to send.":dt?"Change the text above, or add a comment, to send.":"Describe the change, or add a comment, to send.",M.setAttribute("aria-describedby",pt.id);let Mt=()=>{pt.hidden=!$t(),et||(M.disabled=$t())};_.addEventListener("input",Mt),O.addEventListener("input",Mt);let Rt=document.querySelector(".tb-page-controls")?.dataset.privacy,lt=document.createElement("p");if(lt.className="tb-sg-count tb-sg-published",lt.append("Your name and text are published openly, under the book\'s licence. "),Rt){let E=document.createElement("a");E.href=Rt,E.textContent="How contributions are handled",lt.append(E)}Y.append(Tt,ct,N.wrap,ft.wrap,...$?[]:[K.wrap],yt.wrap,ut,it,pt,...Rt?[lt]:[],Bt),Mt();let z=document.createElement("div");z.className="tb-sg-pane",z.tabIndex=-1,z.hidden=!0,D.append(G,Y,z),U.append(D);let It=()=>{z.hidden=!0,Y.hidden=!1,_.focus()},Ft=(E,F,I,nt=!1)=>{if(!U.isConnected)return;z.textContent="";let Et=document.createElement("p");Et.className="tb-sg-pane-title",Et.textContent=E;let j=document.createElement("p");j.textContent=F,z.append(Et,j);let W=Kt(I,location.origin);if(W){let Z=document.createElement("a");Z.href=W,Z.textContent=W;let kt=document.createElement("p");kt.className="tb-sg-follow",kt.append("Follow your suggestion: ",Z),z.append(kt)}if(I){let Z=document.createElement("a");Z.href=I,Z.target="_blank",Z.rel="noopener",Z.textContent="View your suggestion on GitHub";let kt=document.createElement("p");kt.append(Z),z.append(kt)}let tt=document.createElement("button");tt.type="button",tt.className=nt?"tb-sg-btn":"tb-sg-quiet",tt.textContent=nt?"Back to my suggestion":"Close",tt.addEventListener("click",nt?It:()=>g?.()),z.append(tt),Y.hidden=!0,z.hidden=!1,z.focus()},gt=()=>Array.prototype.filter.call(D.querySelectorAll("a[href], button, input, textarea, select, [tabindex]"),E=>!E.disabled&&E.tabIndex>=0&&!E.closest("[hidden]")),bt=E=>{if(E.key==="Escape"){E.preventDefault(),g?.();return}if(E.key!=="Tab")return;let F=gt();if(!F.length){E.preventDefault(),D.focus();return}let I=F.indexOf(document.activeElement);E.shiftKey?I<=0&&(E.preventDefault(),F[F.length-1].focus()):(I===-1||I===F.length-1)&&(E.preventDefault(),F[0].focus())};g=()=>{if(g=null,R)try{R.abort()}catch{}document.removeEventListener("keydown",bt,!0),U.remove(),document.body.style.overflow=T,H.isConnected&&H.focus()},U.addEventListener("mousedown",E=>{E.target===U&&g?.()}),J.addEventListener("click",()=>g?.()),vt.addEventListener("click",()=>g?.()),document.addEventListener("keydown",bt,!0);let V=()=>{let E=null,F=(I,nt)=>{d(I,nt),E||(E=I.control)};for(let I of[N,K,yt])u(I);return P.value.trim()||F(N,"Please add your name."),$&&!O.value.trim()?F(yt,"Please write your comment."):!$&&!_.value.trim()&&!q()?F(K,"Please describe the change you would like."):_.value.length>5e3&&F(K,"Please keep the suggestion under 5000 characters."),E&&E.focus(),!E},St=E=>{et=E,M.disabled=E||$t(),M.textContent=E?"Sending\\u2026":Ht};Y.addEventListener("submit",E=>{if(E.preventDefault(),et||$t()||!V())return;let F=$||q(),I={name:P.value.trim(),suggestion:(F?O:_).value.trim(),reasoning:F?"":O.value.trim(),path:x,website:Q.value,...L?{paragraph:L.paragraph,quote:!F&&dt?dt:L.quote,page:L.page,...L.anchor?{anchor:L.anchor}:{},...F?{note:!0}:{}}:{},...st?{identity:st.token}:{},...wt.checked?{urgent:!0}:{}};if(I.website){Ft("Thank you","Your suggestion has been received.");return}St(!0);let nt=R=new AbortController,Et=setTimeout(()=>nt.abort(),1e4);Yt(b,JSON.stringify(I),{signal:nt.signal,onWait:()=>{clearTimeout(Et),M.textContent=Gt}}).then(async j=>{let W=null;try{W=await j.json()}catch{W=null}if(!j.ok){let tt=new Error(W?.error||"HTTP "+j.status);throw tt.userMessage=l(W),tt}return W}).then(j=>{ot("suggest_edit_submitted",{outcome:"success"});let W=j?.issueUrl;Ft($?"Thank you \\u2014 comment sent":"Thank you \\u2014 suggestion sent","A maintainer will pick this up. Keep this link to see what they decide:",typeof W=="string"?W:null)}).catch(j=>{ot("suggest_edit_submitted",{outcome:"error"}),Ft("That did not go through",j&&j.userMessage||"Something went wrong sending your suggestion \\u2014 nothing was lost. Try again in a moment, or use the Edit link above.",null,!0)}).finally(()=>{clearTimeout(Et),R===nt&&(R=null),M.isConnected?St(!1):et=!1})}),document.body.style.overflow="hidden",document.body.appendChild(U),P.focus(),ot(L?"section_note_opened":"suggest_edit_opened")},y=((b,x,C,L,X)=>{try{h(b,x,C,L,X)}catch{g=null,document.getElementById(t)?.remove(),document.body.style.overflow=""}});return y.closeIfOpen=()=>g?.(),y}catch{return null}})(),sn="tb-pedit-style",cn=()=>{if(document.getElementById(sn))return;let t=document.createElement("style");t.id=sn,t.textContent=`\n[data-pnum] { position: relative; }\n[data-pnum] > button.tb-pedit { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum]:hover > button.tb-pedit { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pedit:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pedit { opacity: 0.5; } }\n@media (max-width: 800px) { [data-pnum] > button.tb-pedit { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; } }\n/* The note button: in the pencil\'s place, or just below it where there is one. */\n[data-pnum] > button.tb-pnote { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum] > button.tb-pedit + button.tb-pnote { top: calc(0.2em + 2rem); }\n[data-pnum]:hover > button.tb-pnote { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pnote:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pnote { opacity: 0.5; } }\n@media (max-width: 800px) {\n  [data-pnum] > button.tb-pnote { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; }\n  [data-pnum] > button.tb-pedit + button.tb-pnote { top: -1.55rem; right: 1.6rem; }\n}\n.popover button.tb-pedit, .popover button.tb-pnote { display: none; }\n@media print { button.tb-pedit, button.tb-pnote { display: none !important; } }\n`,document.head.appendChild(t)},dn=()=>{let t=document.createElement("button");t.type="button",t.className="tb-pedit",t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="Edit this paragraph";let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","15"),e.setAttribute("height","15");let n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",ze),n.setAttribute("fill","currentColor"),e.append(n),t.append(e),t},no="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z",te=t=>(t.textContent??"").replace(/\\s+/g," ").trim(),we=()=>{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.rangeCount)return;let e=ro(t.getRangeAt(0));if(!e)return;let n=xe(t.getRangeAt(0).startContainer);return{paragraph:e.start,quote:pn(n),page:oo(),text:e.exact,anchor:e}},oo=()=>location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/"),xe=t=>(t instanceof Element?t:t.parentElement)?.closest("article [data-pnum]"),he=t=>t.replace(/\\s+/g," "),un=()=>document.querySelector("[data-source-commit]")?.dataset.sourceCommit??"",ro=t=>{let e=xe(t.startContainer),n=xe(t.endContainer)??e;if(!e||!n||e.closest(".popover"))return;let o=he(t.toString()).trim();if(!o)return;let s=document.createRange();s.setStart(e,0),s.setEnd(t.startContainer,t.startOffset);let a=document.createRange();return a.setStart(t.endContainer,t.endOffset),a.setEnd(n,n.childNodes.length),{start:Number(e.dataset.pnum),end:Number(n.dataset.pnum),exact:o.slice(0,2e3),prefix:he(s.toString()).trimStart().slice(-32),suffix:he(a.toString()).trimEnd().slice(0,32),text:te(e),commit:un()}},so=t=>{let e=Number(t.dataset.pnum);return{start:e,end:e,exact:te(t),prefix:"",suffix:"",text:te(t),commit:un()}},ao=t=>{let e=window,n=!e.tbSelectionComment;if(e.tbSelectionComment=t,!n)return;let o=document.createElement("button");o.type="button",o.className="tb-sel-comment",o.textContent="Comment on this",o.hidden=!0,document.body.append(o);let s,a=0,l=()=>{o.hidden=!0,s=void 0};o.addEventListener("pointerdown",i=>i.preventDefault()),o.addEventListener("click",()=>{let i=s;l(),i&&e.tbSelectionComment?.(i,o)}),o.addEventListener("keydown",i=>{i.key==="Escape"&&l()}),document.addEventListener("selectionchange",()=>{clearTimeout(a);let i=window.matchMedia?.("(pointer: coarse)").matches;a=window.setTimeout(()=>{let r=we();if(!r)return l();let c=window.getSelection().getRangeAt(0).getClientRects(),d=c[c.length-1];if(!d)return l();s=r,o.hidden=!1;let u=o.offsetWidth||130,g=Math.max(8,Math.min(d.right-u/2,document.documentElement.clientWidth-u-8));o.style.left=`${g+window.scrollX}px`,o.style.top=`${d.bottom+window.scrollY+(i?28:8)}px`},i?700:250)})},pn=t=>{let e=te(t);if(e.length<=200)return e;let n=e.slice(0,199);return`${n.slice(0,n.lastIndexOf(" ")>100?n.lastIndexOf(" "):199)}\\u2026`},io=(t,e)=>{let n=Array.from(document.querySelectorAll("[data-pnum]")).filter(s=>!s.closest(".popover")&&!s.querySelector(":scope > button.tb-pnote"));if(!n.length)return;cn();let o=location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/");for(let s of n){let a=Number(s.dataset.pnum),l=dn();l.className="tb-pnote",l.title=`Note to the authors about \\xB6${a}`,l.querySelector("path").setAttribute("d",no),l.addEventListener("click",i=>{i.stopPropagation(),ne(l,e,`Continue: note on \\xB6${a}`,()=>t({paragraph:a,quote:pn(s),page:o,anchor:so(s)},l))}),s.append(l)}},Qt=new Set;document.addEventListener("click",t=>{let e=t.target;if(!(!e||!e.isConnected||e.closest?.("dialog")))for(let n of Array.from(Qt))e&&!n.panel.contains(e)&&!n.button.contains(e)&&n.d.close(!1)});var lo=t=>typeof t.showPopover=="function",ee=new Set,gn=(t,e)=>{let n=t.closest(".tb-header")??t,s=(t.closest(".tb-header-slot")??n).getBoundingClientRect(),a=t.getBoundingClientRect(),l=document.documentElement.clientWidth,i=e.style;i.boxSizing="border-box",i.top=`${Math.max(s.bottom,0)+6}px`,i.maxHeight=`${Math.max(window.innerHeight-Math.max(s.bottom,0)-12,120)}px`;let r=()=>{i.left=`${Math.max(s.left,0)}px`,i.right="auto",i.width=`${Math.min(s.width,l)}px`};if(n.classList.contains("tb-hdr-icons")||n.getBoundingClientRect().width<=640)return r();i.left="auto",i.right=`${Math.max(l-a.right,0)}px`,i.width="",e.getBoundingClientRect().left<s.left&&r()},ve=()=>{for(let t of Array.from(ee))gn(t.button,t.panel)};window.addEventListener("resize",ve);window.addEventListener("scroll",ve,{passive:!0});var bn=(t,e)=>{e.hidden=!1,lo(e)&&(e.popover="manual",e.dataset.tbTop||e.showPopover(),e.dataset.tbTop="1",ee.add({button:t,panel:e}),gn(t,e))},mn=t=>{for(let e of Array.from(ee))e.panel===t&&ee.delete(e);t.dataset.tbTop&&t.hidePopover(),delete t.dataset.tbTop,t.hidden=!0},fe=(t,e,n,o)=>{let s=()=>Array.from(e.querySelectorAll(n?\'[role="menuitem"]\':"input, button, a[href]")).filter(r=>!r.hidden&&!r.closest("[hidden]")),a={d:null,button:t,panel:e},l={open(){for(let c of Array.from(Qt))c!==a&&c.d.close(!1);bn(t,e),t.setAttribute("aria-expanded","true"),Qt.add(a),(n?s()[0]:e.querySelector("input:checked")??s()[0])?.focus()},close(r=!0){e.hidden||(mn(e),t.setAttribute("aria-expanded","false"),Qt.delete(a),r&&t.focus())}};a.d=l,t.addEventListener("click",()=>{if(!e.hidden)return l.close();o?o(l.open):l.open()});let i=r=>{if(r.key==="Escape"&&!e.hidden){r.preventDefault(),r.stopPropagation(),l.close(!0);return}if(!n||e.hidden||!e.contains(r.target))return;let c=s(),d=c.indexOf(document.activeElement),u=g=>{r.preventDefault(),c[(g+c.length)%c.length]?.focus()};r.key==="ArrowDown"?u(d+1):r.key==="ArrowUp"?u(d-1):r.key==="Home"?u(0):r.key==="End"?u(c.length-1):r.key==="Tab"&&l.close(!1)};return e.addEventListener("keydown",i),t.addEventListener("keydown",i),n&&e.addEventListener("click",r=>{let c=r.target.closest(\'[role="menuitem"]\');if(c){if(c.getAttribute("aria-disabled")==="true"){r.preventDefault();return}l.close(!1)}}),l},f=(t,e={},...n)=>{let o=document.createElement(t);for(let[s,a]of Object.entries(e))s==="text"?o.textContent=a:s==="class"?o.className=a:o.setAttribute(s,a);for(let s of n)s!==null&&o.append(s);return o},Ut=(t,e,...n)=>{let o=f("dialog",{class:"tb-dialog","aria-label":t}),s=f("button",{type:"button",class:"tb-dialog-x","aria-label":"Close",text:"\\xD7"});s.addEventListener("click",()=>o.close()),o.append(s,...n);let a=null;return o.addEventListener("close",()=>{o.remove(),a?a():e.isConnected&&e.focus()}),document.body.append(o),typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),{d:o,closeThen:l=>(a=l,o.close())}},an=t=>{let e=document.querySelector(".tb-hdr-status");e&&(e.textContent=t,bn(e.closest(".tb-header")??e,e),setTimeout(()=>{e.textContent===t&&(e.textContent="",mn(e),e.hidden=!1)},4e3))},hn=(t,e,n)=>{let o=()=>{let s=f("textarea",{readonly:""});s.value=t,s.style.position="fixed",s.style.opacity="0",document.body.append(s),s.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return s.remove(),a};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(e,()=>o()?e():n()):o()?e():n()},fn="tb-contribute-explained",yn=!1,co=()=>{if(yn)return!0;try{return localStorage.getItem(fn)==="1"}catch{return!1}},_t={edit:{title:"Edit this page",short:"edit the page and propose your change",what:"Change the wording yourself. Your change goes to the authors as a proposal, and nothing in the book changes until they accept it.",who:"The authors review it. The proposal is public on the book\'s GitHub repository, and once it\'s accepted your GitHub name appears in the page\'s history.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},github:{title:"Edit on GitHub",short:"suggest a change on GitHub",what:"Change the wording on GitHub. Your change goes to the edition\'s maintainers as a proposal, and nothing in the edition changes until they accept it.",who:"The edition\'s maintainers review it. The proposal is public on the edition\'s GitHub repository and shows your GitHub username.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},note:{title:"Note to the authors",short:"send the authors a note",what:"Reword a paragraph where it stands, or tell the authors about a mistake or an idea, in a short form.",who:"The authors. It becomes a public issue on the book\'s GitHub repository, showing your name. It doesn\'t appear on this page.",account:"None. You give your name."},groupComment:{title:"Comment in the margin",short:"comment in the margin, in your class\'s group",what:"Write in the margin with Hypothes.is, in a group such as your class\'s: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Only the members of the Hypothes.is group you post in, with your Hypothes.is username. Public comments are switched off on this book.",account:"A free Hypothes.is account, and membership of the group.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."},comment:{title:"Public comment",short:"comment in the margin",what:"Write in the margin with Hypothes.is: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Anyone on the internet, with your Hypothes.is username.",account:"A free Hypothes.is account.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."}},uo=["no","one","two","three"],po="https://hypothes.is/logout",wn=(t,e,n)=>{yn=!0;try{localStorage.setItem(fn,"1")}catch{}let o=({title:u,what:g,who:h,account:y,link:b,switchNote:x})=>f("section",{class:"tb-route"},f("h3",{text:u}),f("p",{text:g}),f("p",{},f("strong",{text:"Who sees it: "}),h),f("p",{},f("strong",{text:"Account: "}),y,b?" ":null,b?f("a",{href:b[1],target:"_blank",rel:"noopener noreferrer",text:b[0]}):null),x?f("p",{},`${x} `,f("a",{href:po,target:"_blank",rel:"noopener noreferrer",text:"Switch account \\u2197"})):null),s=f("div",{class:"tb-dialog-row"}),a=document.querySelector(".tb-header"),l=window.tbAnnotations,i=(a?.dataset.routes??"comment").split(" ").filter(u=>u!=="comment"||l).map(u=>u==="comment"&&l?.groupsOnly?"groupComment":u).filter(u=>u in _t),r=i.includes("edit")||i.includes("note")?"book":"edition",c=Ut("How contributing works",t,f("h2",{text:"How contributing works"}),f("p",{text:i.length===1?`There is one way to help with this ${r}: ${_t[i[0]].short}. Below: who sees what you write, and which account you need.`:`There are ${uo[i.length]??i.length} ways to help with this ${r}. They differ in who sees what you write, and in which account you need.`}),...i.map(u=>o(_t[u])),f("p",{},f("a",{href:e,text:"More about commenting and contributing"})),...a?.dataset.credits?[f("p",{},f("a",{href:`${a.dataset.credits}#how-credit-works`,text:"How credit works"}),": who is named as an author, an editor or a contributor.")]:[],s),d=f("button",{type:"button",class:"tb-btn",text:"Close"});if(d.addEventListener("click",()=>c.d.close()),n){let u=f("button",{type:"button",class:"tb-btn tb-btn-primary",text:n.label});u.addEventListener("click",()=>c.closeThen(n.run)),s.append(d,u),u.focus()}else s.append(d),d.focus()},ne=(t,e,n,o)=>co()?o():wn(t,e,{label:n,run:o}),go=()=>{let t=location.pathname.replace(/\\.html$/,"");return(t==="/index"||/\\/index$/.test(t))&&(t=t.slice(0,-5)),location.origin+t},bo=()=>{let t=Array.from(document.querySelectorAll("article [data-pnum]"));if(!t.length)return 0;let e=decodeURIComponent(location.hash.slice(1)),n=e?t.find(a=>a.id===e):void 0;if(n)return Number(n.dataset.pnum);let o=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tb-hdr-bottom"))||0,s=t.find(a=>{let l=a.getBoundingClientRect();return l.bottom>o+8&&l.top<window.innerHeight});return Number((s??t[0]).dataset.pnum)||0},mo=(t,e,n)=>{let o=URL.createObjectURL(new Blob([t],{type:e})),s=f("a",{href:o,download:n});document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3)},ho=(t,e,n,o,s=!1)=>{let a=t.chapter?bo():0,l=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),i=[...a?[["paragraph",`This paragraph (\\xB6${a})`]]:[],...t.chapter?[["chapter","This page"]]:[],["book",`Whole ${l}`]],r=/^#p\\d+$/.test(location.hash)||document.getElementById(decodeURIComponent(location.hash.slice(1)))?.hasAttribute("data-pnum"),c=a&&r&&!s?"paragraph":t.chapter?"chapter":"book",d="apa";try{let T=localStorage.getItem("tb-cite-style");T&&Jt.some(([R])=>R===T)&&(d=T)}catch{}let u=f("p",{class:"tb-cite-text","aria-live":"polite"}),g=f("span",{class:"tb-cite-said",role:"status"}),h=()=>tn(t,c,new Date,a),y=()=>{g.textContent="",u.textContent="";for(let T of h().styles[d])u.append(T.italic?f("i",{text:T.text}):T.text)},b=(T,R,et,U,D)=>{let G=f("div",{class:"tb-seg"});for(let[rt,J]of et){let Y=f("input",{type:"radio",name:T,value:rt});Y.checked=U()===rt,Y.addEventListener("change",()=>{D(rt),y()}),G.append(f("label",{},Y,J))}return f("fieldset",{},f("legend",{text:R}),G)},x=f("button",{type:"button",class:"tb-btn",text:"Copy"});x.addEventListener("click",()=>{hn(be(h().styles[d]),()=>g.textContent="Copied",()=>g.textContent="Couldn\'t copy: select the text instead"),ot("citation_copied",{style:d,scope:c})});let C=(t.chapter?.URL??t.book.URL).replace(/\\/$/,"").split("/").pop()||"citation",L=[["BibTeX","bib","application/x-bibtex",nn],["RIS","ris","application/x-research-info-systems",on],["CSL-JSON","json","application/vnd.citationstyles.csl+json",rn]],X=f("div",{class:"tb-dialog-row tb-cite-files"},f("span",{class:"tb-cite-said",text:"Download"}));for(let[T,R,et,U]of L){let D=f("button",{type:"button",class:"tb-btn",text:T});D.addEventListener("click",()=>{let{item:G}=h();mo(U(G),et,`${c==="book"?"book":C}${c==="paragraph"?`-p${a}`:""}.${R}`),ot("citation_downloaded",{format:R,scope:c})}),X.append(D)}let $=me(e.dataset.licence??""),H=f("p",{class:"tb-cite-text"});for(let T of o())H.append(T.italic?f("i",{text:T.text}):T.text);y(),Ut("Cite",n,f("h2",{text:"Cite"}),b("tb-cite-scope","What",i,()=>c,T=>c=T),b("tb-cite-style","Style",Jt,()=>d,T=>{d=T;try{localStorage.setItem("tb-cite-style",d)}catch{}}),u,f("div",{class:"tb-dialog-row"},g,x),X,f("h3",{text:$?`Attribution (${$})`:"Attribution"}),H)},ln=(t,e,n=!1)=>{let o={authors:t.dataset.authors??"",bookTitle:t.dataset.bookTitle??"",pageTitle:t.dataset.pageTitle??"",licence:t.dataset.licence??"",url:go(),accessed:new Date},s=r=>{let c=f("p",{class:"tb-cite-text"});for(let d of r)c.append(d.italic?f("i",{text:d.text}):d.text);return c},a=(r,c)=>{let d=f("span",{class:"tb-cite-said",role:"status"}),u=f("button",{type:"button",class:"tb-btn",text:"Copy"});return u.addEventListener("click",()=>hn(be(c),()=>d.textContent="Copied",()=>d.textContent="Couldn\'t copy: select the text instead")),f("section",{},f("h3",{text:r}),s(c),f("div",{class:"tb-dialog-row"},d,u))},l=Qe(document);if(l){let r=l.chapter??l.book,c={...o,authors:en(r),url:r.URL};return ho(l,t,e,()=>ge(c),n)}let i=me(o.licence);Ut("Cite this page",e,f("h2",{text:"Cite this page"}),a("APA 7",Je(o)),a(i?`Attribution (${i})`:"Attribution",ge(o)))},fo=()=>{try{let t=JSON.parse(document.getElementById("tb-downloads")?.textContent??"");return t&&(t.chapter||t.book)?t:null}catch{return null}},yo=(t,e,n,o)=>{let s=[["pdf","PDF"],["epub","EPUB"],["odt","ODT (Word, LibreOffice)"]],a=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),l=(r,c,d)=>{let u=s.filter(([g])=>c?.[g]).map(([g,h])=>{let y=f("a",{class:"tb-btn",href:c[g],download:"",text:h});return y.addEventListener("click",()=>ot("download",{format:g,scope:d})),y});return u.length?[f("h3",{text:r}),f("div",{class:"tb-dialog-row tb-cite-files"},...u)]:[]},i=f("button",{type:"button",class:"tb-btn",text:"Markdown"});i.addEventListener("click",o),Ut("Download",n,f("h2",{text:"Download"}),...l("This page",t.chapter,"chapter"),...l(`Whole ${a}`,t.book,"book"),f("h3",{text:"Source"}),f("div",{class:"tb-dialog-row tb-cite-files"},i))},wo=(t,e,n)=>{let o=[["text","Text size",[["small","Small"],["standard","Standard"],["large","Large"]]],["width","Width",[["standard","Standard"],["wide","Wide"]]],["theme","Theme",[["auto","Auto"],["light","Light"],["dark","Dark"]]],["numbers","Paragraph numbers",[["on","On"],["off","Off"]]]];n&&o.push(["annotations",n.groupsOnly?"Margin comments":"Public annotations",[["on","On"],["off","Off"]]]);let s=f("p",{class:"tb-panel-note",role:"status"});for(let[a,l,i]of o){let r=f("div",{class:"tb-seg"});for(let[d,u]of i){let g=f("input",{type:"radio",name:`tb-pref-${a}`,value:d});g.checked=e.get(a)===d,g.addEventListener("change",()=>{if(a==="annotations"&&n){if(s.textContent="",d==="on")n.enable();else if(n.disable().reload){let h=f("button",{type:"button",class:"tb-btn",text:"Reload"});h.addEventListener("click",()=>location.reload()),s.append("Highlights hidden. The annotation tab goes away when the page reloads.",h)}return}e.set(a,d),a==="numbers"&&ot("paragraph_numbers_toggled",{to:d})}),r.append(f("label",{},g,u))}let c=f("fieldset",{},f("legend",{text:l}),r);a==="annotations"&&c.append(s),a==="width"&&xo(t,c),t.append(c)}},xo=(t,e)=>{let n=s=>f("div",{"aria-hidden":"true",style:`height:0;visibility:hidden;margin:0;max-width:calc(var(${s}) * var(--tb-size-body) * var(--tb-text-scale))`}),o=()=>{let s=document.querySelector("article");if(!s?.parentElement||t.hidden)return;let a=n("--tb-measure-standard-em"),l=n("--tb-measure-wide-em");s.parentElement.append(a,l);let i=a.getBoundingClientRect().width,r=l.getBoundingClientRect().width;a.remove(),l.remove(),e.hidden=!(r-i>=16)};new MutationObserver(o).observe(t,{attributes:!0,attributeFilter:["hidden"]}),window.addEventListener("resize",o)},ye=()=>window.matchMedia(`(max-width: ${window.__tbLayout?.narrow??"800px"})`).matches,vo=t=>{let e=!1,n=()=>{e=!1;let s=t.getBoundingClientRect(),a=document.documentElement.style;a.setProperty("--tb-hdr-h",`${Math.round(s.height)}px`),a.setProperty("--tb-hdr-bottom",`${Math.max(0,Math.round(s.bottom))}px`)},o=()=>{e||(e=!0,requestAnimationFrame(n))};n(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),typeof ResizeObserver=="function"&&new ResizeObserver(o).observe(t)},Ee=null;window.addEventListener("popstate",()=>Ee?.(location.hash,!1));var Eo=(t,e,n,o,s)=>{let a={endpoint:e,path:t.dataset.path??"",repo:t.dataset.repo??"",githubHref:t.href,builtBlob:t.closest(".tb-page-controls")?.dataset.sourceBlob,suggest:s,track:ot};t.addEventListener("click",r=>{if(r.button!==0||r.metaKey||r.ctrlKey||r.shiftKey||r.altKey){ot("edit_on_github_clicked");return}r.preventDefault(),Xt({...a,mode:"page",trigger:n})});let l=new Map,i=Array.from(document.querySelectorAll("[data-pnum]")).filter(r=>!r.closest(".popover")&&!r.querySelector(":scope > button.tb-pedit"));i.length&&cn();for(let r of i){let c=dn();c.addEventListener("click",d=>{d.stopPropagation(),ne(c,o,`Continue: edit \\xB6${r.dataset.pnum}`,()=>Xt({...a,mode:"paragraph",para:r,trigger:c}))}),r.append(c),l.set(r.dataset.pnum??"",{p:r,b:c})}Ee=(r,c)=>{let d=Ot.exec(r);if(!d)return;let u=d[1]?l.get(d[1]):void 0;Xt(u?{...a,mode:"paragraph",para:u.p,trigger:u.b,push:c}:{...a,mode:"page",trigger:n,push:c})}},ko=t=>{t.dataset.bookHistory&&t.dataset.path&&Ge(t.dataset.bookHistory,t.dataset.path)},Lo=t=>{let e=t.querySelector("[data-tb-reader]"),n=t.querySelector("[data-tb-reader-item]"),o=()=>t.scrollWidth>t.clientWidth+1,s=t.parentElement?.classList.contains("tb-header-slot")?t.parentElement:null,a=s?.querySelector(".home-link")?s:null,l=t.querySelector(".tb-hdr-label"),i=()=>!!l&&getComputedStyle(l).position!=="absolute",r=t.querySelector(".tb-hdr-where"),c=h=>!!h&&h.scrollWidth>h.clientWidth+1,d=h=>!o()&&i()===h&&!c(r)&&!Array.from(r?.querySelectorAll(".tb-hdr-title, .tb-hdr-crumbs a")??[]).some(c),u=h=>{a?.classList.toggle("tb-logo-full",h),a?.classList.toggle("tb-logo-icon",!h)},g=()=>{let h=!!e&&!!n&&t.dataset.tbHasReader==="1";u(!1),t.classList.remove("tb-hdr-icons","tb-hdr-tight"),h&&(e.hidden=!1,n.hidden=!0),o()&&t.classList.add("tb-hdr-icons"),o()&&(t.classList.add("tb-hdr-tight"),h&&(e.hidden=!0,n.hidden=!1));let y=i();a&&d(y)&&(u(!0),d(y)||u(!1)),ve()};if(g(),window.addEventListener("resize",g),document.fonts?.ready.then(g),typeof ResizeObserver=="function"){let h=new ResizeObserver(()=>requestAnimationFrame(g));h.observe(t);let y=t.querySelector(".tb-hdr-actions");y&&h.observe(y)}return g},To=t=>{let e=r=>t.querySelector(r),n=t.dataset.howTo??"/how-to-comment",o=window,s=e("[data-tb-contribute]"),a=e("[data-tb-more]"),l=r=>{try{r()}catch{}};l(()=>{let r=e("[data-tb-search]"),c=document.querySelector(".search .search-button");!r||!c||(r.addEventListener("click",()=>c.click()),r.hidden=!1)}),l(()=>{let r=e("[data-tb-menu]"),c=document.querySelector(".explorer"),d=c?.querySelector(".mobile-explorer");if(!r||!c||!d)return;let u=t.parentElement;u?.classList.contains("tb-header-slot")&&u.prepend(r);let g=c.querySelector(".explorer-content");g?.id&&r.setAttribute("aria-controls",g.id),d.tabIndex=-1,d.setAttribute("aria-hidden","true");let h=r.querySelector(".tb-hdr-label"),y=()=>!c.classList.contains("collapsed"),b=()=>{let x=y();r.setAttribute("aria-expanded",String(x)),r.classList.toggle("tb-closes",x),h&&(h.textContent=x?"Close menu":"Menu")};new MutationObserver(b).observe(c,{attributes:!0,attributeFilter:["class"]}),r.addEventListener("click",()=>{y()||o.tbAnnotations?.close?.(),d.click()}),document.addEventListener("keydown",x=>{x.key!=="Escape"||!y()||!ye()||(d.click(),r.focus())}),b(),r.hidden=!1}),l(()=>{let r=e("[data-tb-reader]"),c=e("[data-tb-reader-item]"),d=document.querySelector(".sidebar .readermode");if(!r||!c||!d)return;let u=()=>r.setAttribute("aria-pressed",String(document.documentElement.getAttribute("reader-mode")==="on"));document.addEventListener("readermodechange",u),r.addEventListener("click",()=>d.click()),c.addEventListener("click",()=>d.click()),u(),t.dataset.tbHasReader="1",r.hidden=!1});let i=()=>{ot("annotation_badge_clicked"),o.tbAnnotations.open().then(r=>{r||an("Hypothes.is didn\'t load. A browser extension or the network may be blocking it.")})};l(()=>{if(!o.tbAnnotations){let d=e("[data-tb-comment]");if(d&&window.tbCommentsComing){let u=d.querySelector(".tb-mi-t"),g=d.querySelector(".tb-mi-s");u&&(u.textContent=_t.groupComment.title),g&&(g.textContent="Coming soon for classes"),d.setAttribute("aria-disabled","true"),d.hidden=!1}return}let r=e("[data-tb-annotate]");if(r){let d=r.querySelector(".tb-hdr-label"),u=()=>ye()&&document.documentElement.classList.contains("tb-hypothesis-expanded"),g=()=>{let y=u();r.classList.toggle("tb-closes",y),d&&(d.textContent=y?"Close annotations":"Annotate")};document.addEventListener("tb-hypothesis-layout",g),window.addEventListener("resize",g);let h=null;r.addEventListener("pointerdown",()=>h=u(),!0),r.addEventListener("click",()=>{let y=h??u();if(h=null,y)return o.tbAnnotations.close?.();let b=document.querySelector(".explorer");b&&!b.classList.contains("collapsed")&&ye()&&b.querySelector(".mobile-explorer")?.click(),ne(r,n,"Continue: open annotations",i)}),r.querySelector(".tb-anno-count")||r.append(f("span",{class:"tb-anno-count"})),r.hidden=!1}let c=e("[data-tb-comment]");if(c){if(c.addEventListener("click",i),o.tbAnnotations.groupsOnly){let d=c.querySelector(".tb-mi-t"),u=c.querySelector(".tb-mi-s");d&&(d.textContent=_t.groupComment.title),u&&(u.textContent="Hypothes.is account \\xB7 only your group sees it")}c.hidden=!1}}),l(()=>{let r=e("#tb-contribute-menu");if(!s||!r)return;fe(s,r,!0,y=>ne(s,n,"Continue to Contribute",y)),e("[data-tb-explain]")?.addEventListener("click",()=>wn(s,n));let c=e("button.tb-suggest-btn"),d=c?.dataset.endpoint,u=c&&d&&Pt?()=>Pt(d,c.dataset.path??"",s,we()):void 0,g=e("a.edit-on-github"),h=g?.dataset.editEndpoint;if(g&&h){if(Eo(g,h,s,n,u),Ot.test(location.hash)){let y=location.hash,b=window.history.state?.tbEditor===!0;b||window.history.replaceState(window.history.state,"",location.pathname+location.search),Ee?.(y,!b)}}else g?.addEventListener("click",()=>ot("edit_on_github_clicked"));if(c&&u){c.addEventListener("click",()=>{let b=we();if(b)return Pt(d,c.dataset.path??"",s,b,"note");if(!document.querySelector("article [data-pnum]"))return u();Ut("Note to the authors",s,f("h2",{text:"Note to the authors"}),f("p",{text:"Select the words your note is about, then choose Note to the authors again. Or use the note button beside a paragraph."}))}),c.hidden=!1;let y=(b,x)=>Pt(d,c.dataset.path??"",x,b,"note");io(y,n),ao(y)}s.hidden=!1}),l(()=>{let r=e("[data-tb-appearance]"),c=e("#tb-appearance");!r||!c||!o.tbPrefs||(wo(c,o.tbPrefs,o.tbAnnotations),fe(r,c,!1),r.hidden=!1)}),l(()=>{let r=e("#tb-more-menu");if(!a||!r)return;fe(a,r,!0),e("[data-tb-cite]")?.addEventListener("click",()=>ln(t,a));let c=document.querySelector(".page-header h1.article-title");if(e("[data-tb-cite]")&&c&&!document.querySelector(".tb-cite-page")){let x=c.parentElement.querySelector(".content-meta")??c,C=f("button",{type:"button",class:"tb-btn tb-cite-page",text:"Cite this page"});C.addEventListener("click",()=>ln(t,C,!0)),x.after(C)}e("[data-tb-print]")?.addEventListener("click",()=>window.print());let d=e("a.tb-history-link");d&&ko(d);let u=e("[data-tb-backlinks]"),g=document.querySelector(".backlinks");u&&(!g||!g.querySelector("a.internal")?(u.setAttribute("aria-disabled","true"),u.append(f("span",{class:"tb-mi-s",text:"No other page links here"}))):u.addEventListener("click",()=>{let x=g.querySelector("h3")??g;x.tabIndex=-1,g.scrollIntoView({block:"start"}),x.focus({preventScroll:!0})}));let h=e("[data-tb-download]"),y=fo();if(h&&y){let x=h.querySelector(".tb-mi-t");x&&(x.textContent="Download\\u2026")}let b=()=>fetch(h.dataset.tbDownload).then(x=>x.ok?x.blob():Promise.reject(new Error(String(x.status)))).then(x=>{let C=URL.createObjectURL(x),L=f("a",{href:C,download:h.dataset.file??"page.md"});document.body.append(L),L.click(),L.remove(),setTimeout(()=>URL.revokeObjectURL(C),1e3)}).catch(()=>an("That didn\'t download just now. View source has the same file."));h?.addEventListener("click",()=>y?yo(y,t,a,b):b()),a.hidden=!1}),l(()=>{Lo(t)}),l(()=>{let r=t.parentElement;vo(r?.classList.contains("tb-header-slot")?r:t)})},Co=()=>{try{Pt?.closeIfOpen(),je();for(let t of Array.from(document.querySelectorAll(".tb-page-controls"))){if(t.dataset.tbWired)continue;t.dataset.tbWired="1",To(t);let e=document.querySelector("[data-tb-book-history]");e&&Ke(e),Ye()}}catch{}};document.addEventListener("nav",Co);\n';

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
  border-radius: 10px; background: var(--tb-accent-wash, var(--highlight)); color: var(--tb-ink, var(--dark)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.92rem; line-height: 1.35; }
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
.tb-vtext .tb-v-link { color: var(--tb-accent, var(--secondary)); text-decoration: underline dotted; }
.tb-vtext .tb-v-pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 0.85rem; }
.tb-vtext .tb-v-note { font-size: 0.9rem; }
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
  return Component;
};
var EditOnGitHub_default = EditOnGitHub;

export { EditOnGitHub_default as EditOnGitHub };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map