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
var controls_inline_default = 'var nn=/^\\s{0,3}(```|~~~)/,ro=/^\\s{0,3}(#{1,6}\\s|>|[-*+]\\s|\\d+[.)]\\s|\\||<|!\\[|\\$\\$|---|\\*\\*\\*|___|\\[\\^[^\\]]+\\]:)/,Le=t=>{let e=t.split(`\n`),n=[],o=0;if(e[0]?.trim()==="---"){let a=e.findIndex((c,i)=>i>0&&(c.trim()==="---"||c.trim()==="..."));a>0&&(o=a+1)}let r=0;for(;o<e.length;){let a=e[o];if(!a.trim()){o++;continue}let c=nn.exec(a);if(c||a.trim()==="$$"){let l=c?c[1]:"$$",p=o+1;for(;p<e.length&&!e[p].trim().startsWith(l);)p++;o=p+1;continue}let i=o;for(;i<e.length&&e[i].trim()&&!nn.test(e[i]);)i++;let s=e.slice(o,i).join(`\n`),d=!ro.test(a);n.push({start:o,text:s,ordinal:d?++r:0}),o=i}return n},so=t=>on(t.replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm," ").replace(/!\\[\\[[^\\]]*\\]\\]/g," ").replace(/!\\[[^\\]]*\\]\\([^)]*\\)/g," ").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop().replace(/#/g," ")).replace(/\\[\\^[^\\]]*\\]/g," ").replace(/\\[([^\\]]*)\\]\\([^)]*\\)/g,"$1").replace(/<[^>]+>/g," ")),on=t=>t.toLowerCase().match(/[\\p{L}\\p{N}]+/gu)??[],ao=(t,e)=>{if(!t.length||!e.length)return 0;let n=new Map;for(let r of t)n.set(r,(n.get(r)??0)+1);let o=0;for(let r of e){let a=n.get(r)??0;a>0&&(o++,n.set(r,a-1))}return o/Math.max(t.length,e.length)};var rn=(t,e,n)=>{let o=on(e);if(!o.length)return null;let r=null,a=0,c=1/0;for(let i of Le(t)){let s=ao(so(i.text),o);if(s<.75)continue;let d=i.ordinal?Math.abs(i.ordinal-n):1e6;(s>a+.02||Math.abs(s-a)<=.02&&d<c)&&(r=i,a=Math.max(s,a),c=d)}return r};var zt=(t,e)=>{let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n++;let o=t.length,r=e.length;for(;o>n&&r>n&&t[o-1]===e[r-1];)o--,r--;let a=t.slice(0,n).map(l=>({t:"=",v:l})),c=t.slice(o).map(l=>({t:"=",v:l})),i=t.slice(n,o),s=e.slice(n,r),d;if((i.length+1)*(s.length+1)>4e5)d=[...i.map(l=>({t:"-",v:l})),...s.map(l=>({t:"+",v:l}))];else{let l=s.length+1,p=new Uint32Array((i.length+1)*l);for(let y=i.length-1;y>=0;y--)for(let b=s.length-1;b>=0;b--)p[y*l+b]=i[y]===s[b]?p[(y+1)*l+b+1]+1:Math.max(p[(y+1)*l+b],p[y*l+b+1]);d=[];let m=0,h=0;for(;m<i.length&&h<s.length;)i[m]===s[h]?(d.push({t:"=",v:i[m]}),m++,h++):p[(m+1)*l+h]>=p[m*l+h+1]?d.push({t:"-",v:i[m++]}):d.push({t:"+",v:s[h++]});for(;m<i.length;)d.push({t:"-",v:i[m++]});for(;h<s.length;)d.push({t:"+",v:s[h++]})}return[...a,...d,...c]},te=t=>t.split(/(\\s+)/).filter(e=>e!==""),sn=(t,e)=>{let n=[];for(let o of zt(t.split(`\n`),e.split(`\n`))){let r=n[n.length-1];o.v.trim()&&(o.t==="="?r&&"same"in r?r.same.push(o.v):n.push({same:[o.v]}):r&&"ops"in r?r.ops.push(o):n.push({ops:[o]}))}return n.some(o=>"ops"in o)?n:[]},an=t=>`${t} unchanged paragraph${t===1?"":"s"}`;var io=(t,e)=>{let n=t.split(/\\s+/).filter(Boolean),o=new Set(e.split(/\\s+/).filter(Boolean));return n.length||o.size?n.filter(r=>o.has(r)).length/Math.max(n.length,o.size):1},$e=(t,e)=>{let n=[],o=0;for(let r=0;r<t.length;r++)for(let a=o;a<e.length;a++)if(io(t[r],e[a])>=.5){n.push([r,a]),o=a+1;break}return n},cn=t=>{let e=[];for(let n=0;n<t.length;){let o=[],r=[];for(;t[n]?.t==="=";)n++;for(;t[n]?.t==="-";)o.push(t[n++].v);for(;t[n]?.t==="+";)r.push(t[n++].v);let a=o.map(i=>({t:"-",words:[{v:i,changed:!0}]})),c=r.map(i=>({t:"+",words:[{v:i,changed:!0}]}));for(let[i,s]of $e(o,r)){let d=zt(te(o[i]),te(r[s]));a[i].words=d.filter(l=>l.t!=="+").map(l=>({v:l.v,changed:l.t==="-"})),c[s].words=d.filter(l=>l.t!=="-").map(l=>({v:l.v,changed:l.t==="+"}))}for(let i of[...a,...c])i.words=i.words.reduce((s,d)=>{let l=s[s.length-1];return l&&l.changed===d.changed?l.v+=d.v:s.push({...d}),s},[]);e.push(...a,...c)}return e};var ee="Saving\\u2026 this can take up to a minute.",Te={pollMs:3e3,waitMs:18e4,runningMs:35e3},co=Math.random().toString(36).slice(2)+Date.now().toString(36);async function lo(t,e){let n=new TextEncoder().encode(`${co}\n${t}\n${e}`),o=new Uint8Array(await crypto.subtle.digest("SHA-256",n));return Array.from(o.slice(0,16),r=>r.toString(16).padStart(2,"0")).join("")}var uo=t=>new Promise(e=>setTimeout(e,t));async function ne(t,e,{signal:n,onWait:o}={}){let r=await lo(t,e),a=new URL(t);a.searchParams.set("write_key",r);let c=(m={},h)=>{let y=new URL(a);for(let[b,v]of Object.entries(m))y.searchParams.set(b,v);return fetch(y,{method:"POST",headers:{"Content-Type":"application/json"},body:e,signal:h})},i=null,s="network";try{i=await c({},n)}catch{n?.aborted&&(s="timeout")}if(i&&i.status<500&&i.status!==202)return i;if(o?.(),i&&i.status>=500&&(s=String(i.status)),!i||i.status>=500){let m=await c({fallback:s}).catch(()=>null);if(!m)throw new Error("network");if(m.status!==202)return m}let d=new URL("write-status",a);d.searchParams.set("write_key",r);let l=Date.now(),p=!1;for(;Date.now()-l<Te.waitMs;){await uo(Te.pollMs);let m=await fetch(d).catch(()=>null);if(!m)continue;if(m.status!==202)return m;(await m.json().catch(()=>null))?.state==="running"&&!p&&Date.now()-l>Te.runningMs&&(p=!0,await c({fallback:"timeout"}).catch(()=>null))}return new Response(JSON.stringify({error:"timeout",userMessage:"This is taking longer than it should. Nothing you wrote is lost: try again in a few minutes."}),{status:504,headers:{"Content-Type":"application/json"}})}var oe=t=>t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"x",Mt=t=>oe(t.replace(/\\.md$/i,"")),re=t=>t.normalize("NFKC").replace(/\\s+/g," ").trim().toLowerCase(),ln=/claude|\\[bot\\]/i,dn=t=>(Array.isArray(t)?t:[]).filter(e=>!!e&&Number.isInteger(e.number)&&typeof e.date=="string"&&typeof e.url=="string"&&/^https:\\/\\/github\\.com\\//.test(e.url)&&["edit","note","suggestion"].includes(e.kind)&&Array.isArray(e.comments)),se=t=>{let e=t;return e&&e.version===2&&Array.isArray(e.pages)&&Array.isArray(e.releases)?e:null};var ae=(t,e="",n={})=>{try{let o=new URL(t,"https://x.invalid"),r=new URL("history",o);r.searchParams.set("book",o.searchParams.get("book")??""),e&&r.searchParams.set("path",e);for(let[a,c]of Object.entries(n))r.searchParams.set(a,c);return t.startsWith("http")?r.toString():`${r.pathname}${r.search}`}catch{return""}},jt=(t,e)=>{let n=new URL(t,location.href);for(let[o,r]of Object.entries(e))n.searchParams.set(o,r);return n.toString()};var Ce=t=>t.kind==="edit"?"Proposed edit":t.kind==="note"?t.paragraph?`Note on \\xB6 ${t.paragraph}`:"Note":"Suggestion",ie=t=>{let e=(t.summary??"").trim(),n=!e||/^(?:Note on \xB6 ?\\d*|Suggested edit):? ?\\S*\\.md$/.test(e);return t.kind==="note"?n?Ce(t):`${Ce(t)}: ${e}`:n?Ce(t):e};var Se=t=>`?version=${encodeURIComponent(t)}`,Ft=(t,e)=>e.path??t.source,Wt=(t,e)=>`${t==="edit"||t==="pr"?"pr":"issue"}-${e}`;var ce=(t,e)=>{let n=typeof t=="string"?/^https:\\/\\/github\\.com\\/[^/]+\\/[^/]+\\/(issues|pull)\\/(\\d+)$/.exec(t):null;return n?`${e}/history#${Wt(n[1]==="pull"?"pr":"issue",Number(n[2]))}`:null},un={published:"Published",waiting:"Accepted, coming next",suggestions:"Suggestions",declined:"Declined"},pn=t=>t.state==="open"?t.accepted?"waiting":"suggestions":t.merged||t.reason==="completed"?"waiting":"declined";var yn="tb-editor",gn="tb-editor-style",Fe="tb-gh-identity",Ae=10,He=500,po=7.5*60*60*1e3,mn=2e4,go=200,Kt=/^#edit(?:-(\\d+))?$/,mo=t=>t?`#edit-${t}`:"#edit",bn={tbEditor:!0},bo="This page has changes waiting for review; you\\u2019re editing the latest draft.",u=(t,e={},...n)=>{let o=document.createElement(t);for(let[r,a]of Object.entries(e))a!==!1&&(r==="text"?o.textContent=String(a):r==="class"?o.className=String(a):o.setAttribute(r,a===!0?"":String(a)));for(let r of n)r&&o.append(r);return o},hn="http://www.w3.org/2000/svg",le=t=>{let e=document.createElementNS(hn,"svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","16"),e.setAttribute("height","16"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let n=document.createElementNS(hn,"path");return n.setAttribute("d",t),n.setAttribute("fill","currentColor"),e.append(n),e},wn="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm1.414 1.06a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Zm-2.677 2.323L3.64 10.92a.25.25 0 0 0-.064.108l-.558 1.953 1.953-.558a.25.25 0 0 0 .108-.064l6.11-6.11Z",fn="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z",ho="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z",fo="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z",ue=t=>{let e=t?.userMessage,n=typeof e=="string"?e.trim():"";return n?n.slice(0,go):null},yo=()=>{try{let t=sessionStorage.getItem(Fe);if(!t)return null;let e=JSON.parse(t);return typeof e.token!="string"||Date.now()-e.at>po?null:e}catch{return null}},Me=t=>{try{t?sessionStorage.setItem(Fe,JSON.stringify(t)):sessionStorage.removeItem(Fe)}catch{}},wo=()=>{if(document.getElementById(gn))return;let t=`#${yn}`,e=u("style",{id:gn});e.textContent=`\n${t} { position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column; overflow: hidden;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; line-height: 1.5; }\n${t} [hidden] { display: none !important; }\n/* The annotation client\'s tab and buttons sit over the right edge, above everything:\n   keep the close button and the text clear of them, as the page does. */\nhtml.tb-hypothesis-on ${t} { padding-right: var(--tb-annotation-gutter, 2.5rem); box-sizing: border-box; }\n${t} button { font: inherit; cursor: pointer; }\n${t} button:disabled { cursor: default; opacity: 0.55; }\n${t} :focus-visible { outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n${t} .tb-ed-head { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem; min-width: 0; flex: 1;\n  font-family: var(--tb-font-mono, monospace); font-size: 0.85rem; }\n${t} .tb-ed-crumbs svg { color: var(--tb-muted, #6E6E73); flex: none; }\n${t} .tb-ed-sep { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-file { font-weight: 600; overflow-wrap: anywhere; }\n${t} .tb-ed-pill { display: inline-flex; align-items: center; gap: 0.3rem; margin-left: 0.4rem; padding: 0.05rem 0.55rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 999px; background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-muted, #6E6E73); font-size: 0.78rem; }\n${t} .tb-ed-x { border: 0; background: none; color: var(--tb-muted, #6E6E73); font-size: 1.4rem; line-height: 1; padding: 0.1rem 0.4rem; }\n${t} .tb-ed-x:hover { color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-main { flex: 1; overflow: auto; padding: 1rem 1.25rem 2rem; }\n${t} .tb-ed-inner { max-width: 60rem; margin: 0 auto; }\n${t} .tb-ed-note { margin: 0 0 0.75rem; padding: 0.6rem 0.8rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-left: 3px solid var(--tb-accent, #7C6CF0); border-radius: 6px; background: var(--tb-accent-wash, #EEEBFD); }\n${t} .tb-ed-gate { max-width: 34rem; margin: 2rem auto; }\n${t} .tb-ed-gate h2 { margin: 0 0 0.5rem; font-size: 1.15rem; font-weight: 600; }\n${t} .tb-ed-gate p { margin: 0 0 1rem; }\n${t} .tb-ed-box { border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; background: var(--tb-bg, #FFFFFF); }\n${t} .tb-ed-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;\n  padding: 0.4rem 0.5rem 0; border-bottom: 1px solid var(--tb-border, #E6E6E6); background: var(--tb-bg-soft, #F7F7F5); }\n${t} [role="tablist"] { display: flex; gap: 0.15rem; overflow-x: auto; }\n${t} [role="tab"] { border: 1px solid transparent; border-bottom: 0; border-radius: 6px 6px 0 0; margin-bottom: -1px;\n  padding: 0.4rem 0.9rem; background: none; color: var(--tb-muted, #6E6E73); }\n${t} [role="tab"][aria-selected="true"] { border-color: var(--tb-border, #E6E6E6); background: var(--tb-bg, #FFFFFF);\n  color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-actions { display: flex; gap: 0.5rem; padding-bottom: 0.4rem; margin-left: auto; }\n${t} .tb-ed-btn { padding: 0.35rem 0.9rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-weight: 600; }\n${t} .tb-ed-btn:hover:not(:disabled) { border-color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-primary { border-color: var(--tb-accent, #7C6CF0); background: var(--tb-accent, #7C6CF0); color: var(--tb-on-accent, #FFFFFF); }\n${t} .tb-ed-primary:hover:not(:disabled) { border-color: var(--tb-accent-hover, #6A57E0); background: var(--tb-accent-hover, #6A57E0); }\n${t} .tb-ed-ctx { margin: 0; padding: 0.5rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-mono, monospace);\n  font-size: 0.8rem; white-space: pre-wrap; overflow-wrap: anywhere; background: var(--tb-bg-soft, #F7F7F5); }\n${t} textarea.tb-ed-text { display: block; width: 100%; box-sizing: border-box; min-height: 60vh; margin: 0; padding: 0.9rem 1rem;\n  border: 0; resize: vertical; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.875rem; line-height: 1.65; tab-size: 2; }\n${t} .tb-ed-para textarea.tb-ed-text { min-height: 12rem; }\n${t} textarea.tb-ed-text:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--tb-accent, #7C6CF0); }\n${t} .tb-ed-panel { padding: 1rem; }\n${t} .tb-ed-preview { font-size: 1rem; line-height: 1.65; }\n${t} .tb-ed-preview img { max-width: 100%; }\n${t} .tb-ed-muted { color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-hint { margin: 0.3rem 0 0; font-size: 0.85em; }\n${t} .tb-ed-diff { font-family: var(--tb-font-mono, monospace); font-size: 0.8rem; }\n${t} .tb-ed-hunk { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hunk:first-child { border-top: 0; }\n${t} .tb-ed-same + .tb-ed-hunk, ${t} .tb-ed-hunk + .tb-ed-same { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-ed-hh { padding: 0.25rem 0.75rem; background: var(--tb-accent-wash, #EEEBFD); color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-line { display: grid; grid-template-columns: 1.5rem 1fr; white-space: pre-wrap; overflow-wrap: anywhere; }\n${t} .tb-ed-line > span:first-child { text-align: center; color: var(--tb-muted, #6E6E73); user-select: none; }\n${t} .tb-ed-line > span:last-child { padding-right: 0.75rem; }\n/* Mixed into the page\'s own background, as the History panel\'s, so they hold in dark\n   mode (fixed light greens put light text on a light ground there: batch 2b). */\n${t} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }\n${t} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }\n/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */\n${t} :is(del, ins)::before, ${t} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n${t} del::before { content: " [removed: "; }\n${t} ins::before { content: " [added: "; }\n${t} :is(del, ins)::after { content: "] "; }\n${t} .tb-ed-same > summary { padding: 0.3rem 1rem; color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; cursor: pointer; }\n${t} .tb-ed-foot { margin: 0.75rem 0 0; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-discard { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 0.6rem 1.25rem;\n  border-bottom: 1px solid var(--tb-border, #E6E6E6); background: #FFF8C5; }\n${t} .tb-ed-scrim { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: center;\n  padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45); }\n${t} .tb-ed-dialog { width: 100%; max-width: 34rem; padding: 1.25rem 1.5rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-radius: 12px; background: var(--tb-bg, #FFFFFF); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n${t} .tb-ed-dialog h2 { margin: 0 0 1rem; font-size: 1.15rem; font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n${t} .tb-ed-field { margin-bottom: 0.9rem; }\n${t} .tb-ed-field label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n${t} .tb-ed-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-field input:not([type="checkbox"]), ${t} .tb-ed-field textarea { display: block; width: 100%; box-sizing: border-box; padding: 0.45rem 0.6rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B);\n  font: inherit; font-size: 1rem; line-height: 1.45; }\n${t} .tb-ed-field textarea { min-height: 5rem; resize: vertical; }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n${t} .tb-ed-field.tb-ed-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n${t} .tb-ed-field input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n${t} [aria-invalid="true"] { border-color: #B3261E !important; }\n${t} .tb-ed-err { margin: 0.25rem 0 0; color: #B3261E; }\n${t} .tb-ed-who { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin-bottom: 0.9rem; padding: 0.7rem 0.8rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-who img { width: 28px; height: 28px; border-radius: 50%; }\n${t} .tb-ed-who > span { flex: 1 1 14rem; min-width: 0; }\n${t} .tb-ed-gh { display: inline-flex; align-items: center; gap: 0.45rem; }\n${t} .tb-ed-link { border: 0; background: none; padding: 0; color: var(--tb-accent, #7C6CF0); text-decoration: underline;\n  min-height: 24px; min-width: 24px; } /* a 24px target at least (batch 2b) */\n${t} .tb-ed-what { display: flex; gap: 0.6rem; margin: 0.25rem 0 1rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-ed-what svg { flex: none; margin-top: 0.2rem; }\n${t} .tb-ed-what code, ${t} .tb-ed-note code { font-family: var(--tb-font-mono, monospace); font-size: 0.85em;\n  padding: 0.05rem 0.3rem; border-radius: 4px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-ed-row { display: flex; justify-content: flex-end; gap: 0.5rem; }\n${t} .tb-ed-result:focus { outline: none; }\n${t} .tb-ed-result p { margin: 0 0 0.75rem; }\n${t} .tb-ed-result a { color: var(--tb-accent, #7C6CF0); font-weight: 600; }\n@media (max-width: 768px) {\n  ${t} .tb-ed-head, ${t} .tb-ed-main { padding-left: 0.75rem; padding-right: 0.75rem; }\n  ${t} .tb-ed-actions { width: 100%; justify-content: flex-end; }\n  ${t} .tb-ed-scrim { padding: 0; align-items: stretch; }\n  ${t} .tb-ed-dialog { max-width: none; border: 0; border-radius: 0; }\n}\n@media print { ${t} { display: none !important; } }\n`,document.head.append(e)},xo=t=>t.replace(/^---\\n[\\s\\S]*?\\n---\\n?/,"").replace(/!\\[\\[[^\\]]*\\]\\]/g,"").replace(/\\[\\[([^\\]|]*)\\|([^\\]]*)\\]\\]/g,"$2").replace(/\\[\\[([^\\]]*)\\]\\]/g,(e,n)=>n.split("/").pop()).replace(/\\s\\^[A-Za-z0-9-]+\\s*$/gm,"").replace(/%%[\\s\\S]*?%%/g,""),vo="script, style, iframe, object, embed, form, input, button, link, meta, base, frame, frameset",Be=t=>{let e=new DOMParser().parseFromString(t,"text/html");e.querySelectorAll(vo).forEach(o=>o.remove()),e.querySelectorAll("*").forEach(o=>{for(let r of Array.from(o.attributes)){let a=r.value.trim().toLowerCase();(r.name.startsWith("on")||(r.name==="href"||r.name==="src")&&/^(javascript|data|vbscript):/.test(a))&&o.removeAttribute(r.name)}o.tagName==="A"&&(o.setAttribute("target","_blank"),o.setAttribute("rel","noopener noreferrer"))});let n=document.createDocumentFragment();return n.append(...Array.from(e.body.childNodes)),n},Eo=(t,e)=>{let n=u("div",{class:"tb-ed-diff"}),o=sn(t,e);if(!o.length)return n.append(u("p",{class:"tb-ed-panel tb-ed-muted",text:"No changes yet."})),n;let r=(a,c)=>{let i=u("div",{class:`tb-ed-line${a==="-"?" tb-ed-del":a==="+"?" tb-ed-add":""}`}),s=u("span");return typeof c=="string"?s.textContent=c||" ":s.append(...c),i.append(u("span",{"aria-hidden":"true",text:a==="="?" ":a==="-"?"\\u2212":"+"}),s),i};for(let a of o){if("same"in a){let i=u("details",{class:"tb-ed-same"},u("summary",{text:an(a.same.length)}));i.append(...a.same.map(s=>r("=",s))),n.append(i);continue}let c=u("div",{class:"tb-ed-hunk"});for(let i of cn(a.ops))c.append(r(i.t,i.words.map(s=>s.changed?u(i.t==="-"?"del":"ins",{text:s.v}):document.createTextNode(s.v))));n.append(c)}return n},de=null,xn=()=>de?.(),pe=t=>{if(de)return;wo();let e=document.body.style.overflow,n=new URL(t.endpoint,location.href).origin,o=new URL("github-auth",new URL(t.endpoint,location.href)).toString(),r=t.path.split("/"),a=r.pop(),c=t.para&&Number(t.para.getAttribute("data-pnum"))||0,i=t.mode,s="",d="",l="drafts",p=null,m="",h=yo(),y=!1,b=!1,v=null,S=null,A=!1,P=window.scrollY,F=mo(i==="paragraph"?c:0),R=u("div",{id:yn,role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-title",tabindex:-1}),B=u("span",{class:"tb-ed-pill"},le(fn),u("span",{text:l})),D=u("div",{class:"tb-ed-crumbs",id:"tb-ed-title"},le(ho));D.append(u("span",{text:t.repo.split("/").pop()||t.repo}));for(let w of r)D.append(u("span",{class:"tb-ed-sep",text:"/"}),u("span",{text:w}));D.append(u("span",{class:"tb-ed-sep",text:"/"}),u("span",{class:"tb-ed-file",text:a}));let Q=u("span",{class:"tb-ed-muted",text:c?` \\xB7 \\xB6${c}`:""});D.append(Q,B);let Y=u("button",{type:"button",class:"tb-ed-x","aria-label":"Close the editor",text:"\\xD7"}),z=u("div",{class:"tb-ed-head"},D,Y),tt=u("div",{class:"tb-ed-discard",role:"alert",hidden:!0},u("span",{text:"Discard your changes?"})),dt=u("button",{type:"button",class:"tb-ed-btn",text:"Discard"}),et=u("button",{type:"button",class:"tb-ed-btn tb-ed-primary",text:"Keep editing"});tt.append(dt,et);let X=u("div",{class:"tb-ed-main"}),wt=u("div",{class:"tb-ed-inner"}),ut=u("p",{class:"tb-ed-note",hidden:!0}),rt=u("p",{class:"tb-ed-note",hidden:!0,text:bo}),st=u("p",{class:"tb-ed-note tb-ed-pending",hidden:!0}),j=u("p",{class:"tb-ed-muted",role:"status",text:"Loading the page\\u2019s source\\u2026"}),_=u("div",{class:"tb-ed-gate",hidden:!0});wt.append(rt,st,ut,j,_),X.append(wt),R.append(z,tt,X);let ht=["Edit","Preview","Changes"],ft=u("div",{role:"tablist","aria-label":"Editor view"}),g=ht.map((w,L)=>u("button",{type:"button",role:"tab",id:`tb-ed-tab-${L}`,"aria-controls":`tb-ed-panel-${L}`,"aria-selected":L===0?"true":"false",tabindex:L===0?0:-1,text:w==="Edit"?"Edit":w==="Preview"?"Preview":"Changes"}));ft.append(...g);let f=u("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),$=u("button",{type:"button",class:"tb-ed-btn tb-ed-primary",disabled:!0,text:"Propose changes\\u2026"}),k=u("div",{class:"tb-ed-bar"},ft,u("div",{class:"tb-ed-actions"},f,$)),N=u("textarea",{class:"tb-ed-text",spellcheck:"true","aria-label":"Markdown source",wrap:"soft"}),T=u("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),E=u("pre",{class:"tb-ed-ctx","aria-hidden":"true",hidden:!0}),I=[u("div",{role:"tabpanel",id:"tb-ed-panel-0","aria-labelledby":"tb-ed-tab-0"},T,N,E),u("div",{role:"tabpanel",id:"tb-ed-panel-1","aria-labelledby":"tb-ed-tab-1",tabindex:0,hidden:!0}),u("div",{role:"tabpanel",id:"tb-ed-panel-2","aria-labelledby":"tb-ed-tab-2",tabindex:0,hidden:!0})],pt=u("div",{class:"tb-ed-box"},k,...I),Z=u("p",{class:"tb-ed-foot"}),J=()=>N.value,Rt=()=>m,gt=w=>{g.forEach((L,C)=>{L.setAttribute("aria-selected",C===w?"true":"false"),L.tabIndex=C===w?0:-1,I[C].hidden=C!==w}),w===1&&Pt(),w===2&&(I[2].textContent="",I[2].append(Eo(Rt(),J())))};g.forEach((w,L)=>{w.addEventListener("click",()=>gt(L)),w.addEventListener("keydown",C=>{let M=C.key==="ArrowRight"?1:C.key==="ArrowLeft"?-1:0;if(!M)return;C.preventDefault();let q=(L+M+g.length)%g.length;gt(q),g[q].focus()})});let O=0,Pt=()=>{let w=I[1];w.textContent="",w.className="tb-ed-panel tb-ed-preview";let L=u("p",{class:"tb-ed-muted",text:"Rendering\\u2026"});w.append(L);let C=++O;fetch("https://api.github.com/markdown",{method:"POST",headers:{Accept:"text/html","Content-Type":"application/json"},body:JSON.stringify({text:xo(J()),mode:"markdown"})}).then(M=>M.ok?M.text():Promise.reject(new Error(String(M.status)))).then(M=>{C===O&&(w.textContent="",w.append(Be(M)))}).catch(()=>{C===O&&(L.textContent="Preview isn\\u2019t available right now. Your text is safe; the Changes tab still works.")})};N.addEventListener("input",()=>{b=J()!==m,$.disabled=!b});let W=u("div",{class:"tb-ed-scrim",hidden:!0}),Nt=u("div",{class:"tb-ed-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"tb-ed-dlg-title",tabindex:-1});W.append(Nt),R.append(W);let $t=(w,L,C,M=!1)=>{C.id=w;let q=u("p",{class:"tb-ed-err",id:`${w}-err`}),G=u("label",{for:w,text:L},M?u("span",{class:"tb-ed-opt",text:" (optional)"}):null);return{wrap:u("div",{class:"tb-ed-field"},G,C,q),control:C,err:q}},nt=$t("tb-ed-msg","What did you change, and why?",u("textarea",{rows:2,maxlength:He,autocomplete:"off","aria-describedby":"tb-ed-msg-hint"}));nt.wrap.append(u("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-msg-hint",text:"Signed in with GitHub, you\'re notified there when the authors accept or decline it."}));let At=document.querySelector(".tb-page-controls")?.dataset.privacy,vt=$t("tb-ed-desc","Extended description",u("textarea",{rows:3,maxlength:5e3}),!0),It=u("input",{type:"checkbox",id:"tb-ed-urgent","aria-describedby":"tb-ed-urgent-hint"}),qt=u("div",{class:"tb-ed-field tb-ed-urgent"},u("label",{},It,"This is urgent"),u("p",{class:"tb-ed-muted tb-ed-hint",id:"tb-ed-urgent-hint",text:"For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary."})),xt=u("div",{class:"tb-ed-who"}),ot=u("div",{class:"tb-ed-what"},le(fn)),_t=u("span");ot.append(_t);let Dt=u("button",{type:"button",class:"tb-ed-btn",text:"Cancel"}),Et=u("button",{type:"submit",class:"tb-ed-btn tb-ed-primary",text:"Propose changes"}),kt=u("form",{novalidate:!0},u("h2",{id:"tb-ed-dlg-title",text:"Propose changes"}),nt.wrap,vt.wrap,qt,xt,ot,At?u("p",{class:"tb-ed-muted tb-ed-hint tb-ed-published"},"Your proposal is published openly on GitHub, under the book\'s licence. ",u("a",{href:At,text:"How contributions are handled"})):null,u("div",{class:"tb-ed-row"},Dt,Et)),ct=u("div",{class:"tb-ed-result",tabindex:-1,hidden:!0});Nt.append(kt,ct);let Ht=()=>{if(xt.textContent="",h){let w=u("img",{src:`https://avatars.githubusercontent.com/u/${h.id}?s=56`,alt:""}),L=u("button",{type:"button",class:"tb-ed-link",text:"Sign out"});L.addEventListener("click",()=>{h=null,Me(null),Ht()}),xt.append(w,u("span",{},"Signed in as ",u("strong",{text:`@${h.login}`})," \\u2014 this edit will be credited to your GitHub account."),L)}else xt.append(H(),u("span",{class:"tb-ed-muted",text:"to send your change. What you wrote is kept."}))},H=()=>{let w=u("button",{type:"button",class:"tb-ed-btn tb-ed-gh"},le(fo),"Sign in with GitHub");return w.addEventListener("click",()=>yt(w)),w},K=()=>{_.textContent="";let w=H(),L=u("p",{class:"tb-ed-muted"},"No GitHub account? ");if(t.suggest){let C=u("button",{type:"button",class:"tb-ed-link",text:"Suggest an edit"});C.addEventListener("click",()=>{Xt(),t.suggest()}),L.append(C," instead: it needs no account.")}else L.append("Use \\u201CSuggest an edit\\u201D under the page title instead: it needs no account.");_.append(u("h2",{text:"Sign in to edit"}),u("p",{text:"Editing a page needs a GitHub account, so your change is credited to you. Signing in opens a GitHub window; you come straight back here."}),u("p",{},w),L),j.hidden=!0,_.hidden=!1,w.focus()},V=w=>{if(w.origin!==n)return;let L=w.data;if(!(!L||L.type!=="tb-github-identity")){if(v=null,L.error||typeof L.token!="string"||typeof L.login!="string"){t.track("github_signin",{outcome:L.error==="denied"?"cancelled":"error"});return}if(h={token:L.token,login:L.login,id:Number(L.id)||0,name:L.name??"",at:Date.now()},Me(h),t.track("github_signin",{outcome:"success"}),!A)return en();Ht(),W.hidden||nt.control.focus()}},yt=w=>{let L=`${o}?origin=${encodeURIComponent(location.origin)}`;v=window.open(L,"tb-github-signin","popup,width=560,height=720"),!v&&!w.parentElement?.querySelector(".tb-ed-err")&&w.after(u("p",{class:"tb-ed-err",role:"alert",text:"Your browser blocked the sign-in window. Allow pop-ups for this site, then try again."}))};window.addEventListener("message",V);let Tt=(w,L)=>{w.control.setAttribute("aria-invalid","true"),w.control.setAttribute("aria-describedby",w.err.id),w.err.textContent=L},at=w=>{w.control.removeAttribute("aria-invalid"),w.control.removeAttribute("aria-describedby"),w.err.textContent=""};nt.control.addEventListener("input",()=>at(nt));let it=()=>{_t.textContent="",_t.append("This creates a new branch and opens a proposal to merge it into ",u("code",{text:l}),". Nothing changes in the book until an editor accepts it."),Ht(),kt.hidden=!1,ct.hidden=!0,W.hidden=!1,nt.control.focus()},mt=()=>{W.hidden=!0,$.focus()};$.addEventListener("click",it),Dt.addEventListener("click",mt),W.addEventListener("mousedown",w=>{w.target===W&&!y&&mt()});let lt=(w,L,C,M)=>{if(!R.isConnected)return;ct.textContent="",ct.append(u("h2",{text:w}),u("p",{text:L}));let q=ce(C?.href,location.origin);q&&ct.append(u("p",{class:"tb-ed-follow"},"Follow your suggestion: ",u("a",{href:q,text:q}))),C&&ct.append(u("p",{},u("a",{href:C.href,target:"_blank",rel:"noopener",text:C.text})));let G=u("button",{type:"button",class:`tb-ed-btn${M?" tb-ed-primary":""}`,text:M?"Back to my edit":"Close"});G.addEventListener("click",M?()=>{ct.hidden=!0,kt.hidden=!1,Et.focus()}:()=>Jt(!0)),ct.append(u("div",{class:"tb-ed-row"},G)),kt.hidden=!0,ct.hidden=!1,ct.focus()};kt.addEventListener("submit",w=>{if(w.preventDefault(),y)return;let L=null;at(nt);let C=nt.control.value.trim().length;if(C<Ae||C>He?(Tt(nt,C<Ae?`Please say what you changed and why, in at least ${Ae} characters.`:`Please keep it under ${He} characters.`),L=nt.control):h||(L=xt.querySelector("button")),L){L.focus();return}let M={mode:i,path:t.path,baseSha:d,title:i==="paragraph"&&c?`Edit \\xB6${c} of ${a}`:`Update ${a}`,summary:nt.control.value.trim().replace(/\\s+/g," "),description:vt.control.value.trim()};i==="page"?M.content=J():(M.startLine=p.start,M.original=p.text,M.replacement=J(),c&&(M.paragraph=c)),M.identity=h.token,It.checked&&(M.urgent=!0),y=!0,Et.disabled=!0,Et.textContent="Proposing\\u2026";let q=S=new AbortController,G=setTimeout(()=>q.abort(),mn);ne(t.endpoint,JSON.stringify(M),{signal:q.signal,onWait:()=>{clearTimeout(G),Et.textContent=ee}}).then(async U=>{let Qt=null;try{Qt=await U.json()}catch{Qt=null}if(U.status===401&&h&&(h=null,Me(null),Ht()),!U.ok)throw Object.assign(new Error(String(U.status)),{userMessage:ue(Qt)});return Qt}).then(U=>{b=!1,U.fallback&&typeof U.issueUrl=="string"?(t.track("page_edit_submitted",{outcome:"issue",mode:i}),lt("Sent to the editors","The page changed while you were editing, so your change couldn\\u2019t be applied automatically. We\\u2019ve sent it to the editors as a suggestion instead, with exactly what you changed.",{href:U.issueUrl,text:"Follow it on GitHub"},!1)):(t.track("page_edit_submitted",{outcome:"proposed",mode:i}),lt("Proposal opened","Thank you. An editor will review your change and merge it into the book, or reply to it.",typeof U.prUrl=="string"?{href:U.prUrl,text:"View your proposal on GitHub"}:null,!1))}).catch(U=>{t.track("page_edit_submitted",{outcome:"error",mode:i}),lt("That did not go through",U&&U.userMessage||"Something went wrong sending your change \\u2014 nothing was lost. Try again in a moment.",null,!0)}).finally(()=>{clearTimeout(G),S===q&&(S=null),y=!1,Et.disabled=!1,Et.textContent="Propose changes"})});let Ct=w=>Array.from(w.querySelectorAll("a[href], button, input, textarea, select, [tabindex]")).filter(L=>!L.disabled&&L.tabIndex>=0&&!L.closest("[hidden]")),Xe=w=>{if(w.key==="Escape"){w.preventDefault(),W.hidden?Ut():y||(!ct.hidden&&kt.hidden&&!b?Jt(!0):mt());return}if(w.key!=="Tab")return;let L=W.hidden?R:Nt,C=Ct(L);if(!C.length){w.preventDefault(),L.focus();return}let M=C.indexOf(document.activeElement);(w.shiftKey?M<=0:M===-1||M===C.length-1)&&(w.preventDefault(),C[w.shiftKey?C.length-1:0].focus())},Qe=w=>{b&&(w.preventDefault(),w.returnValue="")},Jt=(w=!1)=>{if(!w&&b)return Ut();b=!1,Kt.test(location.hash)?history.back():Xt()},tn=()=>{if(!Kt.test(location.hash)){if(b)return history.pushState(bn,"",F),Ut();Xt()}},Xt=()=>{de=null,S?.abort(),v?.close(),document.removeEventListener("keydown",Xe,!0),window.removeEventListener("message",V),window.removeEventListener("beforeunload",Qe),window.removeEventListener("popstate",tn),R.remove(),document.body.style.overflow=e,t.trigger.isConnected&&t.trigger.focus({preventScroll:!0}),window.scrollTo(0,P)},Ut=()=>{if(!b)return Jt(!0);tt.hidden=!1,et.focus()};dt.addEventListener("click",()=>Jt(!0)),et.addEventListener("click",()=>{tt.hidden=!0,N.focus()}),Y.addEventListener("click",Ut),f.addEventListener("click",Ut),document.addEventListener("keydown",Xe,!0),window.addEventListener("beforeunload",Qe),window.addEventListener("popstate",tn),de=Xt,t.push!==!1&&history.pushState(bn,"",F),document.body.style.overflow="hidden",document.body.append(R),Y.focus(),t.track("page_editor_opened",{mode:i});let no=w=>{j.textContent="",j.removeAttribute("class"),j.append(w+" ",u("a",{href:t.githubHref,target:"_blank",rel:"noopener noreferrer",text:"Open it on GitHub instead \\u2197"}))},en=()=>{if(!h)return K();A=!0,_.hidden=!0,j.hidden=!1;let w=new AbortController,L=setTimeout(()=>w.abort(),mn);fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}`,{signal:w.signal}).then(async C=>{let M=null;try{M=await C.json()}catch{M=null}if(!C.ok)throw Object.assign(new Error(String(C.status)),{userMessage:ue(M)});return M}).then(C=>{if(R.isConnected){if(typeof C?.content!="string"||typeof C.sha!="string")throw new Error("bad source");if(s=C.content,d=C.sha,l=typeof C.branch=="string"?C.branch:l,B.lastChild.textContent=l,rt.hidden=!t.builtBlob||t.builtBlob===d,i==="paragraph"&&(p=t.para?rn(s,t.para.textContent??"",c):null,p||(i="page",Q.textContent="",ut.textContent=`We couldn\\u2019t find \\xB6${c} on its own in the page\\u2019s source (it may have changed since this page was published), so here is the whole page.`,ut.hidden=!1)),i==="paragraph"&&p){pt.classList.add("tb-ed-para");let M=s.split(`\n`),q=p.text.split(`\n`).length,G=M.slice(Math.max(0,p.start-3),p.start).join(`\n`).trim(),U=M.slice(p.start+q,p.start+q+3).join(`\n`).trim();T.textContent=G.length>220?`\\u2026${G.slice(-220)}`:G,E.textContent=U.length>220?`${U.slice(0,220)}\\u2026`:U,T.hidden=!G,E.hidden=!U,m=p.text,Z.textContent="You\\u2019re editing one paragraph, in Markdown. Your change is proposed to the editors, who decide whether it goes in.",oo(p.text)}else m=s,Z.textContent="This is the page\\u2019s source, in Markdown. Your change is proposed to the editors, who decide whether it goes in.";N.value=m,j.remove(),wt.append(pt,Z),N.setSelectionRange(0,0),N.focus()}}).catch(C=>{R.isConnected&&no(C&&C.userMessage||"We couldn\\u2019t load this page\\u2019s source just now.")}).finally(()=>clearTimeout(L))},oo=async w=>{try{let C=await(await fetch(`${t.endpoint}?path=${encodeURIComponent(t.path)}&pending=1`)).json(),M=await ko(w),q=(C.pending??[]).filter(G=>typeof G.url=="string"&&/^https:\\/\\/github\\.com\\//.test(G.url)&&(G.original?G.original===M:G.paragraph===c));if(!q.length||!R.isConnected)return;st.replaceChildren(`${q.length} pending change${q.length===1?"":"s"} on this paragraph \\xB7 `,...q.flatMap((G,U)=>[...U?[", "]:[],u("a",{href:G.url,target:"_blank",rel:"noopener",text:q.length===1?"view it":`view ${U+1}`})])),st.hidden=!1}catch{}};en()};async function ko(t){let e=new TextEncoder().encode(t.replace(/\\r\\n/g,`\n`).trim()),n=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(n)].map(o=>o.toString(16).padStart(2,"0")).join("").slice(0,16)}var vn=t=>{let e=/^---\\r?\\n[\\s\\S]*?\\r?\\n---[ \\t]*(?:\\r?\\n|$)/.exec(t);return e?t.slice(e[0].length):t},ge=(t,e)=>te(t).map(n=>({v:n,s:{...e}})),Ot=(t,e={})=>{let n=[],o={...e},r="",a=()=>{r&&n.push(...ge(r,o)),r=""},c=i=>!!i&&/[\\p{L}\\p{N}]/u.test(i);for(let i=0;i<t.length;){let s=t.slice(i),d;if(s[0]==="\\\\"&&s.length>1)r+=s[1],i+=2;else if(d=/^`([^`]+)`/.exec(s))a(),n.push(...ge(d[1],{...o,code:!0})),i+=d[0].length;else if(d=/^!?\\[\\[([^\\]|#]*)(?:#[^\\]|]*)?(?:\\|([^\\]]*))?\\]\\]/.exec(s)){a();let l=d[2]??d[1].split("/").pop()??d[1];n.push(...ge(l,{...o,link:!0})),i+=d[0].length}else if(d=/^!\\[([^\\]]*)\\]\\([^)]*\\)/.exec(s))a(),n.push(...ge(`(image${d[1]?`: ${d[1]}`:""})`,{...o,i:!0})),i+=d[0].length;else if(d=/^\\[\\^([^\\]]+)\\]/.exec(s))a(),n.push({v:d[1],s:{...o,sup:!0}}),i+=d[0].length;else if(d=/^\\[([^\\]]+)\\]\\([^)]*\\)/.exec(s))a(),n.push(...Ot(d[1],{...o,link:!0})),i+=d[0].length;else if(d=/^<\\/?[a-zA-Z][^>]*>/.exec(s))a(),i+=d[0].length;else if(s.startsWith("**")||s.startsWith("__")){let l=s.slice(0,2);o.b||t.indexOf(l,i+2)>i+2?(a(),o.b=!o.b):r+=l,i+=2}else(s[0]==="*"||s[0]==="_")&&!(s[0]==="_"&&c(t[i-1])&&c(t[i+1]))?(o.i||t.indexOf(s[0],i+1)>i+1?(a(),o.i=!o.i):r+=s[0],i+=1):(r+=s[0],i+=1)}return a(),n},me=t=>{let e;return t.trim()?/^\\s{0,3}([-*_])(\\s*\\1){2,}\\s*$/.test(t)?{kind:"rule",runs:[]}:(e=/^\\s{0,3}(#{1,6})\\s+(.*?)\\s*#*\\s*$/.exec(t))?{kind:`h${e[1].length}`,runs:Ot(e[2])}:(e=/^\\s*([-*+]|\\d+[.)])\\s+(?:\\[[ xX]\\]\\s+)?(.*)$/.exec(t))?{kind:"li",marker:/\\d/.test(e[1])?e[1].replace(")","."):"\\u2022",runs:Ot(e[2])}:(e=/^\\s{0,3}>\\s?(.*)$/.exec(t))?{kind:"quote",runs:Ot(e[1])}:(e=/^\\[\\^([^\\]]+)\\]:\\s*(.*)$/.exec(t))?{kind:"note",marker:e[1],runs:Ot(e[2])}:{kind:"p",runs:Ot(t)}:{kind:"blank",runs:[]}},En=t=>{let e=document.createTextNode(t.v);return t.s.code&&(e=u("code",{},e)),t.s.i&&(e=u("em",{},e)),t.s.b&&(e=u("strong",{},e)),t.s.link&&(e=u("span",{class:"tb-rd-link"},e)),t.s.sup&&(e=u("sup",{},e)),e},be=(t,e)=>{let n=e.some(a=>a.t!=="=")?e.every(a=>a.t!=="+")?" tb-ed-del":e.every(a=>a.t!=="-")?" tb-ed-add":" tb-ed-mod":"",o=u("div",{class:"tb-rd-text"});t.marker&&o.append(u("span",{class:"tb-rd-marker",text:t.marker}));let r=null;for(let{run:a,t:c}of e){if(c==="="){r=null,o.append(En(a));continue}let i=c==="-"?"DEL":"INS";r?.tagName!==i&&(r=u(c==="-"?"del":"ins"),o.append(r)),r.append(En(a))}return u("div",{class:`tb-rd-line tb-rd-${t.kind}${n}`},o)},Re=(t,e)=>t.map(n=>({run:n,t:e})),Lo=(t,e)=>{let n=t.runs,o=e.runs,r=[],a=0,c=0;for(let i of zt(n.map(s=>s.v),o.map(s=>s.v)))r.push(i.t==="-"?{run:n[a++],t:"-"}:i.t==="+"?{run:o[c++],t:"+"}:(a++,{run:o[c++],t:"="}));return be(e,r)},$o=/^(?:[\\d.]+\\s+)?(?:references|reference list|bibliography|works cited|literature cited)\\s*:?$/i,kn=t=>{let e=new Map,n=0,o=0;for(let r of Le(t)){let a=/^\\s{0,3}(#{1,6})\\s+(.*?)\\s*#*\\s*$/.exec(r.text.split(`\n`)[0]);if(a){let c=a[1].length;o&&c<=o&&(o=0),$o.test(a[2].replace(/[*_`]/g,"").trim())&&(o=c);continue}!r.ordinal||o||(n++,r.text.split(`\n`).forEach((c,i)=>e.set(r.start+i,n)))}return e},To=(t,e)=>{let n=t.split(`\n`),o=e.split(`\n`),r=kn(t),a=kn(e),c=zt(n,o),i=[],s=0,d=0;for(let l=0;l<c.length;){let p=c[l];if(p.t==="="){if(p.v.trim()){let S=me(p.v);i.push({node:be(S,Re(S.runs,"=")),changed:!1,n:a.get(d)??null,gone:!1})}s++,d++,l++;continue}let m=[],h=[];for(;c[l]?.t==="-";)c[l].v.trim()&&m.push({v:c[l].v,at:s}),s++,l++;for(;c[l]?.t==="+";)c[l].v.trim()&&h.push({v:c[l].v,at:d}),d++,l++;let y=new Map($e(m.map(S=>S.v),h.map(S=>S.v)).map(([S,A])=>[A,S])),b=S=>{let A=me(m[S].v);i.push({node:be(A,Re(A.runs,"-")),changed:!0,n:r.get(m[S].at)??null,gone:!0})},v=0;for(h.forEach((S,A)=>{let P=me(S.v),F=a.get(S.at)??null,R=y.get(A);if(R===void 0)return void i.push({node:be(P,Re(P.runs,"+")),changed:!0,n:F,gone:!1});for(;v<R;v++)b(v);i.push({node:Lo(me(m[R].v),P),changed:!0,n:F,gone:!1}),v=R+1});v<m.length;v++)b(v)}return i},he=(t,e,n={})=>{let o=u("div",{class:"tb-ed-diff tb-rd"}),r=vn(t),a=vn(e),c=To(r,a);if(!c.some(l=>l.changed))return o.append(u("p",{class:"tb-ed-panel tb-ed-muted",text:r!==a||t===e?"No changes to the text.":"Only the page\\u2019s details (such as its title or topic) changed; the text is the same."})),o;for(let[l,p]of c.entries())!p.n||c[l-1]?.n===p.n&&c[l-1]?.gone===p.gone||p.node.prepend(u("span",{class:"tb-rd-pnum","aria-label":p.gone?`Was paragraph ${p.n}`:`Paragraph ${p.n}`,text:p.gone?`was \\xB6${p.n}`:`\\xB6${p.n}`}));let i=u("button",{type:"button",class:"tb-rd-whole","aria-pressed":"false"}),s=u("div",{class:"tb-rd-lines"}),d=l=>{i.setAttribute("aria-pressed",String(l)),i.textContent=l?"Show only what changed":"Show whole page",s.textContent="";let p=new Set;c.forEach((h,y)=>{h.changed||(c[y-1]?.changed||c[y+1]?.changed)&&p.add(y)});for(let h of[...p]){let y=c[h].n;if(y!==null){for(let b=h-1;b>=0&&!c[b].changed&&c[b].n===y;b--)p.add(b);for(let b=h+1;b<c.length&&!c[b].changed&&c[b].n===y;b++)p.add(b)}}let m=-1;c.forEach((h,y)=>{h.node.classList.toggle("tb-rd-ctx",!h.changed&&!l),!(!l&&!h.changed&&!p.has(y))&&(!l&&y>m+1&&s.append(u("div",{class:"tb-rd-gap","aria-hidden":"true",text:"\\u22EF"})),s.append(h.node),m=y)}),!l&&m<c.length-1&&s.append(u("div",{class:"tb-rd-gap","aria-hidden":"true",text:"\\u22EF"}))};return i.addEventListener("click",()=>d(i.getAttribute("aria-pressed")!=="true")),o.append(u("div",{class:"tb-rd-bar"},i),s),d(!!n.whole),o};var Co="No reason was recorded.";var Ne=t=>{let e=Date.parse(t);return Number.isFinite(e)?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"}):t},So=async(t,e)=>{let n=await fetch(t,{signal:e,credentials:"omit"}),o=await n.json().catch(()=>null);if(!n.ok)throw Object.assign(new Error(`HTTP ${n.status}`),{userMessage:o?.userMessage});return o},Ie=(t,e)=>{let n=u("div",{class:"tb-dc"});n.append(u("div",{class:"tb-dc-who",text:`Proposed by ${t.who?.name??"a reader"} on ${Ne(t.proposed)}. Declined${t.decliner?` by ${t.decliner}`:""} on ${Ne(t.date)}.`}),u("blockquote",{class:`tb-dc-reason${t.reason?"":" tb-dc-none"}`},u("span",{class:"tb-dc-label",text:"Why it was declined: "}),t.reason??Co));let o=u("div",{class:"tb-hi-actions tb-dc-actions"}),r=u("div",{class:"tb-hi-diff tb-dc-diff",hidden:!0});if(t.kind==="edit"&&e){let a=u("button",{type:"button","aria-pressed":"false",text:"Show changes"});a.addEventListener("click",()=>{if(!r.hidden){r.hidden=!0,a.setAttribute("aria-pressed","false");return}a.setAttribute("aria-pressed","true"),r.hidden=!1,r.textContent="",r.append(u("p",{class:"tb-ed-muted",role:"status",text:"Loading what was proposed\\u2026"}));let c=new AbortController,i=setTimeout(()=>c.abort(),2e4);So(ae(e,"",{change:String(t.number)}),c.signal).then(s=>{let d=s?.files??[];r.textContent="",d.length||r.append(u("p",{class:"tb-ed-muted",text:"The proposal changed no page."}));for(let l of d)r.append(he(typeof l.before=="string"?l.before:"",typeof l.after=="string"?l.after:""))}).catch(s=>{r.textContent="",r.append(u("p",{class:"tb-ed-note",role:"alert",text:s?.userMessage||"What was proposed couldn\\u2019t be loaded just now."}))}).finally(()=>clearTimeout(i))}),o.append(a)}if(o.append(u("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",text:`See #${t.number} on GitHub \\u2197`})),n.append(o,r),t.comments.length){let a=u("ol",{class:"tb-dc-comments","aria-label":"Comments from the book\'s people"});for(let c of t.comments)a.append(u("li",{class:"tb-dc-comment"},u("div",{class:"tb-dc-cmeta",text:`${c.name} \\xB7 ${Ne(c.date)}`}),u("p",{class:"tb-dc-ctext",text:c.text})));n.append(u("div",{class:"tb-dc-chead",text:"Comments from the book\\u2019s people"}),a)}return n},Ln=t=>`\n${t} .tb-dc { margin-top: 0.4rem; }\n${t} .tb-dc p, ${t} .tb-dc-who, ${t} .tb-dc-cmeta { margin: 0.15rem 0; overflow-wrap: anywhere; }\n${t} .tb-dc-who, ${t} .tb-dc-cmeta, ${t} .tb-dc-chead { font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; color: var(--tb-muted, #6E6E73); }\n${t} .tb-dc-chead { margin-top: 0.6rem !important; font-weight: 700; }\n${t} .tb-dc-reason { margin: 0.4rem 0; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6); white-space: pre-line; overflow-wrap: anywhere; }\n${t} .tb-dc-none { color: var(--tb-muted, #6E6E73); font-style: italic; }\n${t} .tb-dc-label { font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; font-weight: 700; font-style: normal; color: var(--tb-muted, #6E6E73); }\n${t} .tb-dc-comments { list-style: none; margin: 0; padding: 0; }\n${t} .tb-dc-comment { margin: 0.35rem 0; padding: 0.35rem 0.75rem; border-radius: 6px; background: var(--tb-bg-soft, #F7F7F5); }\n${t} .tb-dc-ctext { white-space: pre-line; }\n${t} .tb-hi-state.tb-hi-declined, ${t} .tb-bh-declined { border-style: dotted; text-decoration: line-through; text-decoration-thickness: 1px; }\n`;var Bt=t=>{let e=new Date(/^\\d{4}-\\d{2}-\\d{2}$/.test(t)?`${t}T12:00:00Z`:t);return Number.isNaN(e.getTime())?t:e.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})};var Lt=async(t,e)=>{let n=await fetch(t,{signal:e,headers:{Accept:"application/json"}}),o=null;try{o=await n.json()}catch{}if(!n.ok){let r=new Error(`HTTP ${n.status}`);throw r.userMessage=ue(o),r}return o},$n=t=>`\n${t} .tb-rd { padding: 0.25rem 0; font-family: var(--tb-font-text, serif); font-size: 1rem; line-height: 1.6; color: var(--tb-ink, #2B2B2B); }\n${t} .tb-rd-bar { display: flex; justify-content: flex-end; padding: 0 0.5rem 0.25rem; }\n${t} .tb-rd-whole { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 6px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: var(--tb-font-ui, sans-serif); font-size: 0.85rem; font-weight: 600; cursor: pointer; }\n${t} .tb-rd-line { position: relative; padding: 0.15rem 0.75rem 0.15rem 3.6rem; }\n${t} .tb-rd-pnum { position: absolute; left: 0.5rem; top: 0.3rem; width: 2.9rem; overflow: hidden; color: var(--tb-muted, #6E6E73);\n  font-family: var(--tb-font-ui, sans-serif); font-size: 0.75rem; font-weight: 700; white-space: nowrap; }\n${t} .tb-rd-ctx { opacity: 0.6; }\n${t} .tb-rd-ctx .tb-rd-text { color: var(--tb-muted, #6E6E73); }\n${t} .tb-rd-gap { padding: 0 0.75rem 0 3.6rem; color: var(--tb-faint, #9B9BA1); line-height: 1.2; }\n${t} .tb-rd-text { min-width: 0; overflow-wrap: anywhere; }\n${t} .tb-rd-h1 .tb-rd-text { font-size: 1.5rem; font-weight: 700; line-height: 1.3; }\n${t} .tb-rd-h2 .tb-rd-text { font-size: 1.3rem; font-weight: 700; line-height: 1.3; }\n${t} .tb-rd-h3 .tb-rd-text { font-size: 1.15rem; font-weight: 700; }\n${t} :is(.tb-rd-h4, .tb-rd-h5, .tb-rd-h6) .tb-rd-text { font-weight: 700; }\n${t} :is(.tb-rd-li, .tb-rd-note) .tb-rd-text { padding-left: 1.4rem; text-indent: -1.4rem; }\n${t} .tb-rd-marker { display: inline-block; min-width: 1.4rem; text-indent: 0; color: var(--tb-muted, #6E6E73); }\n${t} .tb-rd-note { font-size: 0.9rem; }\n${t} .tb-rd-quote .tb-rd-text { padding-left: 0.8rem; border-left: 3px solid var(--tb-border, #E6E6E6); font-style: italic; }\n${t} .tb-rd-rule .tb-rd-text { border-top: 1px solid var(--tb-border, #E6E6E6); }\n${t} .tb-rd-link { color: var(--tb-accent, #7C6CF0); }\n${t} .tb-rd code { font-family: var(--tb-font-mono, monospace); font-size: 0.88em; }\n/* Not colour alone: removed words struck, added words underlined, and named for screen readers. */\n${t} :is(del, ins)::before, ${t} :is(del, ins)::after { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n${t} del::before { content: " [removed: "; }\n${t} ins::before { content: " [added: "; }\n${t} :is(del, ins)::after { content: "] "; }\n${t} .tb-ed-del { background: color-mix(in srgb, #D1242F 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-ed-add { background: color-mix(in srgb, #1A7F37 12%, var(--tb-bg, #FFFFFF)); }\n${t} .tb-rd del, ${t} .tb-ed-del del { background: color-mix(in srgb, #D1242F 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; border-radius: 2px; }\n${t} .tb-rd ins, ${t} .tb-ed-add ins { background: color-mix(in srgb, #1A7F37 32%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: underline; text-underline-offset: 0.15em; border-radius: 2px; }\n${t} .tb-hi-actions { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.45rem; }\n${t} .tb-hi-actions button, ${t} .tb-hi-actions a { min-height: 2.75rem; padding: 0.2rem 0.7rem; border: 1px solid var(--tb-border, #E6E6E6);\n  border-radius: 6px; background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font: inherit; font-size: 0.85rem; font-weight: 600;\n  display: inline-flex; align-items: center; text-decoration: none; cursor: pointer; }\n${t} .tb-hi-actions button[aria-pressed="true"] { border-color: var(--tb-accent, #7C6CF0); color: var(--tb-accent, #7C6CF0); }\n${t} .tb-hi-diff { margin-top: 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px; overflow: hidden; }\n`;var Tn="tb-bh-style",Ao=["page","person","state"],An=/^[a-z0-9-]{1,120}$/,Cn=10,fe=/^\\d{4}-\\d{2}-\\d{2}(?:-\\d+)?$/,Sn=t=>{let e=new URLSearchParams(t),n={minor:e.get("minor")==="1"};for(let r of Ao){let a=e.get(r);a&&An.test(a)&&(n[r]=a)}let o=e.get("compare")?.split("..");return o?.length===2&&fe.test(o[0])&&fe.test(o[1])&&(n.compare=[o[0],o[1]]),n},Ho=(t,e)=>(!t.page||e.page===t.page)&&(!t.person||(e.person??"").split(" ").includes(t.person))&&(!t.state||e.state===t.state),Mo=t=>[t.waiting?`${t.waiting} accepted change${t.waiting===1?"":"s"}`:"",t.suggestions?`${t.suggestions} suggestion${t.suggestions===1?"":"s"}`:"",t.declined?`${t.declined} declined`:""].filter(Boolean).join(", "),Fo=t=>Bt(t).replace(/ \\d{4}$/,""),Bo=async t=>{let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e),n=>n.toString(16).padStart(2,"0")).join("")},Ro=async(t,e)=>{let n=new Set(t),o=new Set;if(n.size&&globalThis.crypto?.subtle)for(let r of new Set(e.map(a=>re(a.replace(/^@/,"")))))n.has(await Bo(r))&&o.add(r);return r=>!!r&&(ln.test(r)||o.has(re(r.replace(/^@/,""))))},No=()=>{document.documentElement.classList.add("tb-embed");let t=()=>parent!==window&&parent.postMessage({tbHistoryHeight:document.documentElement.scrollHeight},"*");new ResizeObserver(t).observe(document.body),t(),document.addEventListener("click",e=>{let n=e.target?.closest?.("a[href]");if(!n)return;let o=new URL(n.href,location.href);(o.origin!==location.origin||o.pathname!==location.pathname)&&(n.target="_blank")},!0)},Hn=async(t,e,n)=>{if(t.dataset.tbWired)return;t.dataset.tbWired="1",t.classList.add("tb-rc-js"),new URLSearchParams(location.search).get("embed")==="1"&&No(),document.getElementById(Tn)||document.head.append(u("style",{id:Tn,text:$n(".tb-rc")+Ln(".tb-rc")}));let o=u("p",{class:"tb-rc-active",role:"status"});o.hidden=!0,t.querySelector(".tb-rc-filter")?.after(o);let r=t.querySelector("#tb-next"),a=r?.querySelector(".tb-next-list"),c=r?.querySelector(".tb-next-declined"),i=c?.querySelector(".tb-next-list"),s=()=>Array.from(t.querySelectorAll(".tb-vrow:not(.tb-rc-release)")),d=!1,l=u("button",{type:"button",class:"tb-rc-older tb-btn-link"});l.hidden=!0,l.addEventListener("click",()=>{d=!0,y()}),t.append(l);let p=g=>t.querySelector(`.tb-chip[data-page-key="${CSS.escape(g)}"]`),m=(g,f)=>g==="state"?un[f]??f:g==="page"?p(f)?.querySelector(".tb-chip-t")?.textContent??f:t.querySelector(`.tb-rc-filter a[href^="?${g}=${f}#"]`)?.textContent??f,h=(g,f="",$=!0)=>{let k=new URL(location.href);k.search=g.toString(),k.hash=f,history[$?"pushState":"replaceState"](history.state,"",k.href)},y=()=>{let g=Sn(location.search);g.page&&!p(g.page)&&delete g.page,t.classList.toggle("tb-rc-paged",!!g.page),t.classList.toggle("tb-rc-minor-on",g.minor);for(let E of Array.from(t.querySelectorAll(".tb-chip")))E.classList.toggle("tb-chip-on",E.dataset.pageKey===g.page);for(let E of Array.from(t.querySelectorAll(".tb-tl-box")))E.hidden=E.dataset.scope!==(g.page??"*");let f={waiting:0,suggestions:0,declined:0};for(let E of s())E.hidden=!Ho(g,E.dataset),!E.hidden&&E.closest("#tb-next")&&f[E.dataset.state]++;let $=s().filter(E=>!E.hidden&&!E.closest("#tb-next")&&(g.minor||!E.hasAttribute("data-minor"))),k=d?0:$.length-Cn;if(k>0)for(let E of $.slice(Cn))E.hidden=!0;l.hidden=k<=0,l.textContent=`Show ${k} older version${k===1?"":"s"}`;let N=!!(g.page||g.person||g.state);for(let E of Array.from(t.querySelectorAll(".tb-rc-release")))E.hidden=N;for(let E of Array.from(t.querySelectorAll(".tb-rc-month")))E.hidden=!Array.from(E.querySelectorAll(".tb-vrow")).some(I=>!I.hidden&&(g.minor||!I.hasAttribute("data-minor")));if(r){r.hidden=!(f.waiting+f.suggestions+f.declined);let E=r.querySelector(".tb-next-say");E&&(E.textContent=Mo(f)),c&&(c.hidden=!f.declined)}document.title=g.page?`History of ${m("page",g.page)}`:document.title.replace(/^History of .*$/,"History"),o.textContent="";let T=["person","state"].filter(E=>g[E]);o.hidden=!T.length,T.length&&(o.append("Showing only: "),T.forEach((E,I)=>{I&&o.append(" \\xB7 ");let pt=new URLSearchParams(location.search);pt.delete(E),o.append(u("strong",{text:m(E,g[E])}),u("a",{href:`?${pt}`,class:"tb-rc-off","data-tb-filter":"","aria-label":`Stop showing only ${m(E,g[E])}`,text:"\\u2715"}))}))},b=Lt(e,AbortSignal.timeout(2e4)).then(se).catch(()=>null),v=new Map,S=g=>{let f=v.get(g);f&&(g.querySelector(".tb-cmp-out")?.replaceWith(...f),v.delete(g))},A=async(g,f,$)=>{let k=(await b)?.pages.find(O=>Mt(O.source)===g),N=k?.versions.find(O=>O.id===f[0]),T=k?.versions.find(O=>O.id===f[1]),E=document.getElementById($??"")??document.getElementById(`v-${g}-${f[1]}`),I=E?.querySelector(".tb-vrow-body"),pt=E?.querySelector(".tb-vrow-d");if(!k||!N||!T||!I||!pt||!n)return;pt.open=!0,S(I);let Z=Array.from(I.querySelectorAll(":scope > .tb-pd, :scope > .tb-pd-none")),J=u("div",{class:"tb-cmp-out"}),Rt=k.versions[0];J.append(u("p",{class:"tb-cmp-head",text:`Changes between ${Bt(N.date)} and ${T===Rt?`the current text (${Bt(T.date)})`:Bt(T.date)}`}),u("p",{class:"tb-ed-muted",text:"Loading what changed\\u2026"}));let gt=u("button",{type:"button",class:"tb-cmp-back",text:"Back to this version\\u2019s changes"});if(gt.addEventListener("click",()=>{S(I);let O=new URLSearchParams(location.search);O.delete("compare"),h(O,location.hash)}),v.set(I,Z),Z.length){Z[0].before(J);for(let O of Z)O.remove()}else I.prepend(J);E.scrollIntoView({block:"start"});try{let O=await Lt(jt(n,{sha:T.sha,base:N.sha,path:Ft(k,T),...Ft(k,N)!==Ft(k,T)?{bpath:Ft(k,N)}:{}}),AbortSignal.timeout(2e4));J.lastChild?.remove(),J.append(he(typeof O.before=="string"?O.before:"",typeof O.after=="string"?O.after:""),gt)}catch{J.lastChild.textContent="What changed couldn\\u2019t be loaded just now.",J.append(gt)}};t.addEventListener("submit",g=>{let f=g.target.closest("form.tb-cmp");if(!f)return;g.preventDefault();let $=new FormData(f).get("compare"),k=typeof $=="string"?$.split(".."):[],N=f.querySelector("input[name=page]")?.value??"",T=f.closest(".tb-vrow")?.id;if(k.length!==2||!fe.test(k[0])||!fe.test(k[1])||!An.test(N)||!T)return;let E=new URLSearchParams(location.search);E.set("compare",`${k[0]}..${k[1]}`),h(E,`#${T}`),A(N,[k[0],k[1]],T)}),t.addEventListener("change",g=>{let f=g.target.closest("form.tb-cmp select");f&&f.closest("form").requestSubmit()}),t.addEventListener("toggle",g=>{let f=g.target;if(!(!f.matches?.(".tb-vrow-d")||!f.open))for(let $ of Array.from(t.querySelectorAll(".tb-vrow-d[open]")))$!==f&&($.open=!1)},!0);let P=g=>{if(!t.isConnected)return document.removeEventListener("click",P);let f=g.target?.closest?.("a");if(!f||!t.contains(f)||g.button!==0||g.metaKey||g.ctrlKey||g.shiftKey||g.altKey)return;let $=f.getAttribute("href")??"";if(!($.startsWith("?")||$===""))return;g.preventDefault(),f.closest("details")?.removeAttribute("open");let k;if(f.closest(".tb-chip"))k=new URLSearchParams(location.search),k.delete("page"),k.delete("compare");else if(f.hasAttribute("data-tb-filter")||f.matches(".tb-rc-off"))k=new URLSearchParams($.split("#")[0].replace(/^\\?/,""));else{k=new URLSearchParams(location.search);for(let[N,T]of new URLSearchParams($.split("#")[0].replace(/^\\?/,"")))k.set(N,T)}h(k),y(),t.scrollIntoView({block:"start"})};document.addEventListener("click",P),y();let F=await b,R=new Map((F?.pages??[]).map(g=>[g.source,g])),B=g=>g?.map(f=>R.get(f)).find(Boolean),D=[],Q=null;n&&await Lt(ae(n,"",{declined:"1"}),AbortSignal.timeout(2e4)).then(g=>{let f=g;D=(f?.items??[]).filter($=>$&&typeof $.url=="string"),Array.isArray(f?.declined)&&(Q=dn(f.declined))}).catch(()=>{});let Y=Array.from(t.querySelectorAll("[data-reader-sha]")),z=[...new Set(Y.map(g=>g.dataset.readerSha??"").filter(g=>/^[0-9a-f]{40}$/.test(g)))].slice(0,30),tt=z.length&&n?await Lt(jt(n,{shas:z.join(",")}),AbortSignal.timeout(15e3)).then(g=>g?.names??{}).catch(()=>({})):{},dt=F?.aliases??{},et=g=>dt[re(g.replace(/^@/,""))]??g,X=g=>{let f=tt[g];return typeof f=="string"?et(f.trim().slice(0,80)):""},wt=await Ro(F?.hidden??[],[...D.map(g=>g.who?.name??""),...(Q??[]).map(g=>g.who?.name??""),...z.map(X)]);for(let g of Y){let f=X(g.dataset.readerSha??"");f&&!wt(f)&&(g.textContent=f)}let ut=F?.logins??{},rt=g=>!g?.name||wt(g.name)?"":ut[(g.github??g.name).toLowerCase()]??ut[g.name.toLowerCase()]??et(g.name),st=g=>{let f=u("span",{class:"tb-vrow-main"});g.page&&f.append(u("span",{class:"tb-vrow-page",text:g.page.title})),f.append(u("span",{class:"tb-vrow-sum",text:g.summary})),g.who&&f.append(u("span",{class:"tb-vrow-people",text:g.who})),g.url&&f.append(u("a",{class:"tb-discussion",href:g.url,target:"_blank",rel:"noopener noreferrer",text:"discussion"}));let $=u("li",{class:"tb-vrow tb-nrow",id:g.id,"data-state":g.state,"data-page":g.page?Mt(g.page.source):"","data-person":g.who?oe(g.who):""},u("span",{class:"tb-vrow-date"},u("time",{datetime:g.date,text:Fo(g.date)})),f,u("span",{class:"tb-nrow-state",text:{waiting:"Accepted",suggestions:"Suggestion",declined:"Declined"}[g.state]}));return g.note&&$.append(u("p",{class:"tb-rc-note",text:g.note})),$};for(let g of D){let f=Wt(g.kind,g.number);document.getElementById(f)||!a||a.append(st({id:f,state:"suggestions",date:g.date,page:B(g.files),who:rt(g.who),summary:ie(g),url:g.url}))}for(let g of Q??[]){let f=Wt(g.kind,g.number),$=document.getElementById(f);if($?.dataset.state==="declined"){$.querySelector(".tb-dc")?.replaceWith(Ie(g,n));continue}if($||!i)continue;let k=st({id:f,state:"declined",date:g.date.slice(0,10),page:B(g.files),who:rt(g.who),summary:ie(g)});k.append(Ie(g,n)),i.append(k)}let j=t.querySelector(".tb-rc-fbody ul");if(j)for(let g of D){let f=rt(g.who),$=oe(f);!f||j.querySelector(`a[href^="?person=${$}#"]`)||j.append(u("li",{},u("a",{href:`?person=${$}#f-person-${$}`,text:f})))}y();let _=async()=>{let g=Sn(location.search);if(g.compare&&g.page){let T=/^#(v-[a-z0-9-]+)$/.exec(location.hash)?.[1];return A(g.page,g.compare,T)}let f=/^#((?:issue|pr)-(\\d+)|v-[a-z0-9-]+)$/.exec(location.hash);if(!f)return;let $=f[1];if(!document.getElementById($)&&f[2]&&n&&a){let T=new URL(n,location.href);T.searchParams.set("mode","item"),T.searchParams.set("number",f[2]);let E=await Lt(T.toString(),AbortSignal.timeout(15e3)).catch(()=>null);if(E&&E.number===Number(f[2])&&Wt(E.kind,E.number)===$){let I=pn(E);(I==="declined"?i??a:a).append(st({id:$,state:I,date:String((I==="suggestions"?E.created:E.closed)??E.created).slice(0,10),page:B(E.files),who:rt(E.who),summary:ie(E),url:E.url,note:I==="waiting"?"The authors accepted this. It shows as published once the book is next published.":I==="declined"?"The authors declined this.":void 0}))}}let k=document.getElementById($);if(!k)return;let N=k.closest(".tb-vrow");if(!d&&N?.hidden&&(d=!0,y()),k.closest("[hidden]")||N?.hasAttribute("data-minor")&&!g.minor){let T=new URLSearchParams;g.page&&N?.dataset.page===g.page&&T.set("page",g.page),N?.hasAttribute("data-minor")&&T.set("minor","1"),h(T,location.hash,!1),y()}for(let T=k.closest("details");T;T=T.parentElement?.closest("details")??null)T.open=!0;k.querySelector(":scope > .tb-vrow-d")?.setAttribute("open",""),k.classList.add("tb-follow-hit"),setTimeout(()=>k.classList.remove("tb-follow-hit"),2500),k.tabIndex=-1,k.scrollIntoView({block:"center"}),k.focus({preventScroll:!0})},ht=()=>t.isConnected?void _():removeEventListener("hashchange",ht),ft=()=>{if(!t.isConnected)return removeEventListener("popstate",ft);y(),_()};window.addEventListener("hashchange",ht),window.addEventListener("popstate",ft),await _()};var Io=(t,e,n)=>{let o=new URL(t,"https://x.invalid");return o.hash=`#v-${Mt(e)}-${n}`,o.origin==="https://x.invalid"?o.pathname+o.search+o.hash:o.href},De="tb-old-version",Oe="tb-version-banner",Pe=t=>new URLSearchParams(t).get("version")?.trim()??"",Do=/^(?:[\\d.]+\\s+)?(?:references|reference list|bibliography|works cited|literature cited)\\s*:?$/i,Oo=t=>{let e=0,n=0;for(let o of Array.from(t.children)){let r=/^H[1-6]$/.test(o.tagName)?o:o.classList.contains("markdown-heading")?o.querySelector("h1,h2,h3,h4,h5,h6"):null;if(r){let a=Number(r.tagName[1]);n&&a<=n&&(n=0),Do.test((r.textContent??"").replace(/\\s+/g," ").trim())&&(n=a);continue}o.tagName!=="P"||n||!(o.textContent??"").trim()||(e++,o.dataset.pnum=String(e),o.id||(o.id=`p${e}`))}return e},ye=()=>{document.documentElement.classList.remove(De),document.getElementById(Oe)?.remove()},Mn=async t=>{let e=Pe(location.search);if(!e)return ye();let n=document.querySelector("article");if(!n||document.getElementById(Oe))return;document.documentElement.classList.add(De);let o=location.pathname,r=(l,p,m="")=>u("a",{href:l,class:m,"data-router-ignore":"",text:p}),a=u("div",{id:Oe,class:"tb-version-banner",role:"region","aria-label":"An old version"}),c=u("p",{class:"tb-version-say",text:"Loading this version\\u2026"}),i=u("p",{class:"tb-version-nav"});a.append(c,i),n.before(a);let s=Array.from(n.childNodes);for(let l of s)l.remove();let d=l=>{c.textContent=l,i.textContent="",i.append(r(o,"Back to current version")),n.replaceChildren(...s),document.documentElement.classList.remove(De)};try{let l=AbortSignal.timeout(2e4),m=se(await Lt(t.bookHistoryUrl,l))?.pages.find(D=>D.source===t.path),h=m?.versions??[],y=h.findIndex(D=>D.id===e);if(!m||y<0)return d("That version isn\\u2019t in this page\\u2019s history.");let b=h[y],v=h[y-1],S=h[y+1];c.textContent="",c.append("You are reading this page as it was on ",u("strong",{text:Bt(b.date)}),y===0?" (the current version)":"");let A=()=>u("span",{class:"tb-version-sep","aria-hidden":"true",text:" \\xB7 "});i.append(S?r(Se(S.id),"\\u2190 Older"):u("span",{class:"tb-version-off",text:"\\u2190 Older"}),A(),v?r(Se(v.id),"Newer \\u2192"):u("span",{class:"tb-version-off",text:"Newer \\u2192"}),A(),r(Io(t.historyHref,m.source,b.id),"Show changes"),A(),r(o,"Back to current version","tb-version-back"));let P=await Lt(jt(t.endpoint,{mode:"version",sha:b.sha,path:Ft(m,b)}),l),F=typeof P?.html=="string"?P.html:"",R=F?Be(F):null;if(!R)return d("The page wasn\\u2019t there in that version.");let B=u("div",{class:"tb-version-text"});B.append(...Array.from(R.childNodes)),Oo(B),n.replaceChildren(B),t.track("page_version_read")}catch(l){d(l?.userMessage||"This version couldn\\u2019t be loaded just now.")}};var Bn={"CC-BY-4.0":{name:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/"},"CC-BY-SA-4.0":{name:"CC BY-SA 4.0",url:"https://creativecommons.org/licenses/by-sa/4.0/"},"CC-BY-NC-4.0":{name:"CC BY-NC 4.0",url:"https://creativecommons.org/licenses/by-nc/4.0/"},"CC-BY-NC-SA-4.0":{name:"CC BY-NC-SA 4.0",url:"https://creativecommons.org/licenses/by-nc-sa/4.0/"},"CC0-1.0":{name:"CC0 1.0",url:"https://creativecommons.org/publicdomain/zero/1.0/"}},Rn=t=>t.split(/\\s*(?:,|&|\\band\\b)\\s*/).map(e=>e.trim()).filter(Boolean),Po=t=>{let e=t.split(/\\s+/).filter(Boolean);return e.length<2?t:`${e.pop()}, ${e.map(o=>`${o.charAt(0).toUpperCase()}.`).join(" ")}`},qo=t=>t.length<=1?t[0]??"":t.length===2?`${t[0]}, & ${t[1]}`:`${t.slice(0,-1).join(", ")}, & ${t.at(-1)}`,Fn=t=>/[.?!]$/.test(t)?t:`${t}.`,Nn=t=>{let e=qo(Rn(t.authors).map(Po)),n=t.accessed.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),o=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",r=[],a=o?[{text:`${Fn(o)} `},...t.bookTitle?[{text:"In "},{text:t.bookTitle,italic:!0},{text:". "}]:[]]:t.bookTitle?[{text:t.bookTitle,italic:!0},{text:". "}]:[];if(e)r.push({text:`${Fn(e)} (n.d.). `},...a);else if(a.length){let[c,...i]=a;r.push({...c,text:c.text.replace(/ $/,"")},{text:" (n.d.). "},...i)}else r.push({text:"(n.d.). "});return r.push({text:`Retrieved ${n}, from ${t.url}`}),r},Ue=t=>{let e=t.pageTitle&&t.pageTitle!==t.bookTitle?t.pageTitle:"",n=Bn[t.licence],o=[{text:`\\u201C${e||t.bookTitle||t.url}\\u201D`}];return t.authors&&o.push({text:` by ${Rn(t.authors).join(", ")}`}),e&&t.bookTitle&&o.push({text:", from "},{text:t.bookTitle,italic:!0}),o.push({text:`, ${t.url}`}),n?o.push({text:`, is licensed under ${n.name} (${n.url})`}):t.licence&&o.push({text:`, is licensed under ${t.licence}`}),o.push({text:"."}),o},ze=t=>t.map(e=>e.text).join(""),je=t=>Bn[t]?.name??t,we=[["apa","APA 7"],["chicago","Chicago"],["mla","MLA"],["harvard","Harvard"]],In=t=>{try{let e=JSON.parse(t.getElementById("tb-cite")?.textContent??"");return e&&e.version===1&&e.book?.URL&&e.styles?.book?e:null}catch{return null}},_o=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function Dn(t,e,n,o=0){let r=e!=="book"&&t.chapter&&t.styles.chapter,a=r?t.chapter:t.book,c=r?t.styles.chapter:t.styles.book,i=e==="paragraph"&&r?o:0,s=i?`${a.URL}#p${i}`:a.URL,d=_o(n),l=n.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),p={};for(let[h]of we)p[h]=(c[h]??[]).map(y=>({...y,text:y.text.replaceAll("{accessed-us}",l).replaceAll("{accessed}",d).replace(a.URL,i?`${s} (para. ${i})`:s)}));return{item:{...a,id:s,URL:s,accessed:{"date-parts":[[n.getFullYear(),n.getMonth()+1,n.getDate()]]},...i?{note:`para. ${i}`}:{}},styles:p}}var On=t=>{let e=n=>n.literal??[n.given,n.family].filter(Boolean).join(" ");return t.author?.length?t.author.map(e).join(", "):t.editor?.length?`${t.editor.map(e).join(", ")} (${t.editor.length>1?"eds.":"ed."})`:""},Gt=t=>t?.["date-parts"]?.[0]??[],St=t=>String(t??"").padStart(2,"0"),_e=t=>t.literal?t.literal:[t.family,t.given].filter(Boolean).join(", "),Uo=t=>{let e=a=>a.normalize("NFKD").replace(/[^A-Za-z0-9]/g,""),n=t.author?.[0]??t.editor?.[0],o=e(n?.family??n?.literal??""),r=e((t.title.match(/[\\p{L}\\p{N}]+/gu)??[]).find(a=>a.length>3)??"");return`${o}${Gt(t.issued)[0]??""}${r}`.toLowerCase()||"citation"},zo={chapter:"incollection",book:"book",report:"techreport"},qe=t=>t.replace(/\\\\/g,"\\\\textbackslash{}").replace(/([{}&%$#_])/g,"\\\\$1").replace(/~/g,"\\\\textasciitilde{}").replace(/\\^/g,"\\\\textasciicircum{}");function Pn(t){let[e,n,o]=Gt(t.issued),[r,a,c]=Gt(t.accessed),i=p=>p?qe(p):void 0,s=p=>p?.map(m=>m.literal?`{${qe(m.literal)}}`:qe(_e(m))).join(" and "),l=[["author",s(t.author)],["editor",s(t.editor)],["title",i(t.title)],["booktitle",t.type==="chapter"?i(t["container-title"]):void 0],[t.type==="report"?"institution":"publisher",i(t.publisher)],["year",e?String(e):void 0],["date",e&&n&&o?`${e}-${St(n)}-${St(o)}`:void 0],["url",t.URL],["urldate",r?`${r}-${St(a)}-${St(c)}`:void 0],["doi",t.DOI],["language",i(t.language)],["note",i(t.note)],["keywords",i(t.keyword)],["abstract",i(t.abstract)]].filter(([,p])=>p).map(([p,m])=>`  ${p} = {${m}}`).join(`,\n`);return`@${zo[t.type]??"misc"}{${Uo(t)},\n${l}\n}\n`}var jo={chapter:"CHAP",book:"BOOK",report:"RPRT"};function qn(t){let[e,n,o]=Gt(t.issued),[r,a,c]=Gt(t.accessed);return[["TY",jo[t.type]??"GEN"],["TI",t.title],...(t.author??[]).map(s=>["AU",_e(s)]),...(t.editor??[]).map(s=>["ED",_e(s)]),["T2",t["container-title"]],["PB",t.publisher],["PY",e?String(e):void 0],["DA",e?`${e}/${St(n)}/${St(o)}`:void 0],["UR",t.URL],["Y2",r?`${r}/${St(a)}/${St(c)}`:void 0],["DO",t.DOI],["LA",t.language],["AB",t.abstract],...(t.keyword??"").split(/,\\s*/).filter(Boolean).map(s=>["KW",s]),["N1",t.note]].filter(([,s])=>s).map(([s,d])=>`${s}  - ${d.replace(/\\s+/g," ")}`).concat("ER  - ","").join(`\\r\n`)}var _n=t=>JSON.stringify([t],null,2)+`\n`;var bt=(t,e)=>{try{let n=window.tbTrack;typeof n=="function"&&(e?n(t,e):n(t))}catch{}},Wo=()=>{try{let t=JSON.parse(sessionStorage.getItem("tb-gh-identity")??"null");return!t||typeof t.token!="string"||typeof t.login!="string"||typeof t.at!="number"||Date.now()-t.at>480*60*1e3?null:{token:t.token,login:t.login,name:typeof t.name=="string"?t.name:""}}catch{return null}},Yt=(()=>{try{let t="tb-suggest-overlay",e="tb-suggest-style",n="tb-suggest-title",c=b=>{let v=b?.userMessage,S=typeof v=="string"?v.trim():"";return S?S.slice(0,200):null},i=()=>{if(document.getElementById(e))return;let b=document.createElement("style");b.id=e,b.textContent=`\n#${t} { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: flex-start;\n  justify-content: center; padding: 3rem 1rem; overflow-y: auto; background: rgba(0, 0, 0, 0.45);\n  font-family: var(--tb-font-ui, sans-serif); font-size: var(--tb-size-controls, 0.85rem);\n  line-height: 1.5; color: var(--tb-ink, #2B2B2B); }\n#${t} [hidden] { display: none !important; }\n#${t} .tb-sg-dialog { width: 100%; max-width: 34rem; padding: 1.5rem 1.5rem 1.25rem;\n  border: 1px solid var(--tb-border, #E6E6E6); border-radius: 12px; background: var(--tb-bg, #FFFFFF);\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18); }\n#${t} .tb-sg-head { display: flex; align-items: baseline; justify-content: space-between;\n  gap: 1rem; margin-bottom: 0.75rem; }\n#${t} h2 { margin: 0; font-family: var(--tb-font-ui, sans-serif); font-size: 1.15rem;\n  font-weight: 600; color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-intro { margin: 0 0 1rem; color: var(--tb-muted, #6E6E73); }\n#${t} .tb-sg-quote { margin: 0 0 1rem; padding: 0.4rem 0.75rem; border-left: 3px solid var(--tb-border, #E6E6E6);\n  color: var(--tb-muted, #6E6E73); font-family: var(--tb-font-text, serif); }\n#${t} .tb-sg-field { margin-bottom: 0.9rem; }\n#${t} label { display: block; margin-bottom: 0.25rem; font-weight: 600; }\n#${t} .tb-sg-opt { font-weight: 400; color: var(--tb-muted, #6E6E73); }\n#${t} input:not([type="checkbox"]), #${t} textarea { display: block; width: 100%; box-sizing: border-box;\n  padding: 0.45rem 0.6rem; border: 1px solid var(--tb-border, #E6E6E6); border-radius: 8px;\n  background: var(--tb-bg, #FFFFFF); color: var(--tb-ink, #2B2B2B); font-family: inherit;\n  font-size: 1rem; /* >=16px equivalent: stops iOS zooming on focus */ line-height: 1.45; }\n#${t} textarea { resize: vertical; min-height: 6rem; }\n#${t} input:focus-visible, #${t} textarea:focus-visible,\n#${t} button:focus-visible, #${t} a:focus-visible {\n  outline: 2px solid var(--tb-accent, #7C6CF0); outline-offset: 2px; }\n#${t} input[readonly] { background: var(--tb-bg-soft, #F7F7F5); color: var(--tb-muted, #6E6E73);\n  font-family: var(--tb-font-mono, monospace); font-size: 0.9rem; }\n#${t} [aria-invalid="true"] { border-color: #B3261E; }\n#${t} .tb-sg-err { margin: 0.25rem 0 0; min-height: 0; color: #B3261E; }\n#${t} .tb-sg-count { margin: 0.25rem 0 0; color: var(--tb-muted, #6E6E73); }\n/* "This is urgent": a checkbox beside its label. The book\'s stylesheet draws the box\n   (Quartz: appearance none, its own border and ticked colours); only its size and\n   place are set here, as Quartz\'s negative margin is for task lists. */\n#${t} .tb-sg-urgent label { display: flex; align-items: center; gap: 0.5rem; margin: 0; }\n#${t} input[type="checkbox"] { width: 1rem; height: 1rem; flex: none; margin: 0; }\n/* Honeypot: clipped the screen-reader-only way, NOT display:none. Bots skip\n   display:none fields; this one only works if it looks fillable. */\n#${t} .tb-sg-hp { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;\n  overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }\n#${t} .tb-sg-actions { display: flex; align-items: center; gap: 0.75rem; margin-top: 1.1rem; }\n#${t} button.tb-sg-btn { font: inherit; font-weight: 600; padding: 0.45rem 1.1rem;\n  border: 1px solid var(--tb-accent, #7C6CF0); border-radius: 999px; background: var(--tb-accent, #7C6CF0);\n  color: var(--tb-on-accent, #FFFFFF); cursor: pointer; }\n#${t} button.tb-sg-btn:hover:not(:disabled) { background: var(--tb-accent-hover, #6A57E0);\n  border-color: var(--tb-accent-hover, #6A57E0); }\n#${t} button.tb-sg-btn:disabled { opacity: 0.6; cursor: default; }\n#${t} button.tb-sg-quiet { font: inherit; padding: 0.45rem 0.6rem; border: 0; background: none;\n  color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-quiet:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} button.tb-sg-close { font: inherit; font-size: 1.25rem; line-height: 1; padding: 0.15rem 0.35rem;\n  border: 0; background: none; color: var(--tb-muted, #6E6E73); cursor: pointer; }\n#${t} button.tb-sg-close:hover { color: var(--tb-ink, #2B2B2B); }\n#${t} .tb-sg-pane:focus { outline: none; }\n#${t} .tb-sg-pane-title { margin: 0 0 0.5rem; font-size: 1.05rem; font-weight: 600; }\n#${t} .tb-sg-pane p { margin: 0 0 0.75rem; }\n#${t} .tb-sg-pane a { color: var(--tb-accent, #7C6CF0); }\n@media (max-width: 768px) {\n  #${t} { padding: 0; align-items: stretch; }\n  #${t} .tb-sg-dialog { max-width: none; min-height: 100%; border: 0; border-radius: 0; }\n}\n@media print { #${t} { display: none !important; } }\n`,document.head.appendChild(b)},s=(b,v,S,A=!1)=>{let P=document.createElement("div");P.className="tb-sg-field";let F=document.createElement("label");if(F.setAttribute("for",b),F.textContent=v,A){let B=document.createElement("span");B.className="tb-sg-opt",B.textContent=" (optional)",F.append(B)}let R=document.createElement("p");return R.className="tb-sg-err",R.id=b+"-err",S.id=b,!A&&!S.readOnly&&(S.required=!0),P.append(F,S,R),{wrap:P,control:S,err:R,hintId:null}},d=b=>{let v=[];b.err.textContent&&v.push(b.err.id),b.hintId&&v.push(b.hintId),v.length?b.control.setAttribute("aria-describedby",v.join(" ")):b.control.removeAttribute("aria-describedby")},l=(b,v)=>{b.control.setAttribute("aria-invalid","true"),b.err.textContent=v,d(b)},p=b=>{b.control.hasAttribute("aria-invalid")&&(b.control.removeAttribute("aria-invalid"),b.err.textContent="",d(b))},m=null,h=(b,v,S,A,P)=>{if(m)return;let F=P==="note"&&!!A;i();let R=S,B=document.body.style.overflow,D=null,Q=!1,Y=document.createElement("div");Y.id=t;let z=document.createElement("div");z.className="tb-sg-dialog",z.tabIndex=-1,z.setAttribute("role","dialog"),z.setAttribute("aria-modal","true"),z.setAttribute("aria-labelledby",n);let tt=document.createElement("div");tt.className="tb-sg-head";let dt=document.createElement("h2");dt.id=n,dt.textContent=A?`Note to the authors about \\xB6${A.paragraph}`:"Suggest an edit";let et=document.createElement("button");et.type="button",et.className="tb-sg-close",et.textContent="\\xD7",et.setAttribute("aria-label",F?"Close note form":"Close suggestion form"),tt.append(dt,et);let X=document.createElement("form");X.noValidate=!0;let wt=document.createElement("p");wt.className="tb-sg-intro",wt.textContent=A?"Your note goes to the authors as an issue on the book\'s repository, with a link to this paragraph.":"Spotted something to fix or improve? Describe the change and it goes to the maintainers as an issue.";let ut=document.createElement("blockquote");ut.className="tb-sg-quote",ut.textContent=F?A.text??A.quote:A?.quote??"";let rt=F?"":A?.text??"";ut.hidden=!ut.textContent||!!rt;let st=Wo(),j=document.createElement("input");j.type="text",j.name="name",j.autocomplete="name";let _=s("tb-sg-name","Your name",j),ht=document.createElement("p");if(ht.className="tb-sg-count",ht.id="tb-sg-credit",ht.textContent=F?"If the authors act on your note, you\'ll be credited by this name.":"If the authors accept your suggestion, you\'ll be credited by this name.",_.wrap.append(ht),_.hintId=ht.id,d(_),st){j.value=st.name||st.login;let H=document.createElement("p");H.className="tb-sg-count",H.id="tb-sg-who",H.textContent=`Signed in as @${st.login}: GitHub tells you when the authors answer.`,_.wrap.append(H),_.hintId=`${ht.id} ${H.id}`,d(_)}let ft=document.createElement("input");ft.type="text",ft.name="path",ft.readOnly=!0,ft.value=v;let g=s("tb-sg-path","Page you are editing",ft),f=document.createElement("textarea");f.name="suggestion",f.rows=6,f.maxLength=5e3,f.value=rt;let $=s("tb-sg-suggestion","Your suggested change",f),k=document.createElement("p");k.className="tb-sg-count",k.id="tb-sg-count",$.hintId=k.id;let N=()=>{let H=5e3-f.value.length;k.textContent=H+" character"+(H===1?"":"s")+" remaining"};N(),d($),f.addEventListener("input",()=>{N(),p($)}),$.wrap.append(k);let T=document.createElement("textarea");T.name="reasoning",T.rows=3;let E=F?s("tb-sg-reasoning","Your comment",T):s("tb-sg-reasoning","Comment",T,!0);F&&(T.rows=6,T.maxLength=5e3,T.addEventListener("input",()=>p(E))),_.control.addEventListener("input",()=>p(_));let I=document.createElement("div");I.className="tb-sg-hp",I.setAttribute("aria-hidden","true");let pt=document.createElement("label");pt.setAttribute("for","tb-sg-website"),pt.textContent="Leave this field empty";let Z=document.createElement("input");Z.type="text",Z.name="website",Z.id="tb-sg-website",Z.tabIndex=-1,Z.autocomplete="off",Z.setAttribute("aria-hidden","true"),I.append(pt,Z);let J=document.createElement("div");J.className="tb-sg-field tb-sg-urgent";let Rt=document.createElement("label"),gt=document.createElement("input");gt.type="checkbox",gt.id="tb-sg-urgent",gt.setAttribute("aria-describedby","tb-sg-urgent-hint"),Rt.append(gt,"This is urgent");let O=document.createElement("p");O.className="tb-sg-count",O.id="tb-sg-urgent-hint",O.textContent="For a mistake that could mislead or harm readers. The authors hear about it at once, not in their daily summary.",J.append(Rt,O);let Pt=document.createElement("div");Pt.className="tb-sg-actions";let W=document.createElement("button");W.type="submit",W.className="tb-sg-btn";let Nt=F?"Send comment":"Send suggestion";W.textContent=Nt;let $t=document.createElement("button");$t.type="button",$t.className="tb-sg-quiet",$t.textContent="Cancel",Pt.append(W,$t);let nt=()=>f.value.replace(/\\s+/g," ").trim()===rt.replace(/\\s+/g," ").trim(),At=()=>(F||nt())&&!T.value.trim(),vt=document.createElement("p");vt.className="tb-sg-count",vt.id="tb-sg-why-not",vt.textContent=F?"Write your comment to send.":rt?"Change the text above, or add a comment, to send.":"Describe the change, or add a comment, to send.",W.setAttribute("aria-describedby",vt.id);let It=()=>{vt.hidden=!At(),Q||(W.disabled=At())};f.addEventListener("input",It),T.addEventListener("input",It);let qt=document.querySelector(".tb-page-controls")?.dataset.privacy,xt=document.createElement("p");if(xt.className="tb-sg-count tb-sg-published",xt.append("Your name and text are published openly, under the book\'s licence. "),qt){let H=document.createElement("a");H.href=qt,H.textContent="How contributions are handled",xt.append(H)}X.append(wt,ut,_.wrap,g.wrap,...F?[]:[$.wrap],E.wrap,J,I,vt,...qt?[xt]:[],Pt),It();let ot=document.createElement("div");ot.className="tb-sg-pane",ot.tabIndex=-1,ot.hidden=!0,z.append(tt,X,ot),Y.append(z);let _t=()=>{ot.hidden=!0,X.hidden=!1,f.focus()},Dt=(H,K,V,yt=!1)=>{if(!Y.isConnected)return;ot.textContent="";let Tt=document.createElement("p");Tt.className="tb-sg-pane-title",Tt.textContent=H;let at=document.createElement("p");at.textContent=K,ot.append(Tt,at);let it=ce(V,location.origin);if(it){let lt=document.createElement("a");lt.href=it,lt.textContent=it;let Ct=document.createElement("p");Ct.className="tb-sg-follow",Ct.append("Follow your suggestion: ",lt),ot.append(Ct)}if(V){let lt=document.createElement("a");lt.href=V,lt.target="_blank",lt.rel="noopener",lt.textContent="View your suggestion on GitHub";let Ct=document.createElement("p");Ct.append(lt),ot.append(Ct)}let mt=document.createElement("button");mt.type="button",mt.className=yt?"tb-sg-btn":"tb-sg-quiet",mt.textContent=yt?"Back to my suggestion":"Close",mt.addEventListener("click",yt?_t:()=>m?.()),ot.append(mt),X.hidden=!0,ot.hidden=!1,ot.focus()},Et=()=>Array.prototype.filter.call(z.querySelectorAll("a[href], button, input, textarea, select, [tabindex]"),H=>!H.disabled&&H.tabIndex>=0&&!H.closest("[hidden]")),kt=H=>{if(H.key==="Escape"){H.preventDefault(),m?.();return}if(H.key!=="Tab")return;let K=Et();if(!K.length){H.preventDefault(),z.focus();return}let V=K.indexOf(document.activeElement);H.shiftKey?V<=0&&(H.preventDefault(),K[K.length-1].focus()):(V===-1||V===K.length-1)&&(H.preventDefault(),K[0].focus())};m=()=>{if(m=null,D)try{D.abort()}catch{}document.removeEventListener("keydown",kt,!0),Y.remove(),document.body.style.overflow=B,R.isConnected&&R.focus()},Y.addEventListener("mousedown",H=>{H.target===Y&&m?.()}),et.addEventListener("click",()=>m?.()),$t.addEventListener("click",()=>m?.()),document.addEventListener("keydown",kt,!0);let ct=()=>{let H=null,K=(V,yt)=>{l(V,yt),H||(H=V.control)};for(let V of[_,$,E])p(V);return j.value.trim()||K(_,"Please add your name."),F&&!T.value.trim()?K(E,"Please write your comment."):!F&&!f.value.trim()&&!nt()?K($,"Please describe the change you would like."):f.value.length>5e3&&K($,"Please keep the suggestion under 5000 characters."),H&&H.focus(),!H},Ht=H=>{Q=H,W.disabled=H||At(),W.textContent=H?"Sending\\u2026":Nt};X.addEventListener("submit",H=>{if(H.preventDefault(),Q||At()||!ct())return;let K=F||nt(),V={name:j.value.trim(),suggestion:(K?T:f).value.trim(),reasoning:K?"":T.value.trim(),path:v,website:Z.value,...A?{paragraph:A.paragraph,quote:!K&&rt?rt:A.quote,page:A.page,...A.anchor?{anchor:A.anchor}:{},...K?{note:!0}:{}}:{},...st?{identity:st.token}:{},...gt.checked?{urgent:!0}:{}};if(V.website){Dt("Thank you","Your suggestion has been received.");return}Ht(!0);let yt=D=new AbortController,Tt=setTimeout(()=>yt.abort(),1e4);ne(b,JSON.stringify(V),{signal:yt.signal,onWait:()=>{clearTimeout(Tt),W.textContent=ee}}).then(async at=>{let it=null;try{it=await at.json()}catch{it=null}if(!at.ok){let mt=new Error(it?.error||"HTTP "+at.status);throw mt.userMessage=c(it),mt}return it}).then(at=>{bt("suggest_edit_submitted",{outcome:"success"});let it=at?.issueUrl;Dt(F?"Thank you \\u2014 comment sent":"Thank you \\u2014 suggestion sent","A maintainer will pick this up. Keep this link to see what they decide:",typeof it=="string"?it:null)}).catch(at=>{bt("suggest_edit_submitted",{outcome:"error"}),Dt("That did not go through",at&&at.userMessage||"Something went wrong sending your suggestion \\u2014 nothing was lost. Try again in a moment, or use the Edit link above.",null,!0)}).finally(()=>{clearTimeout(Tt),D===yt&&(D=null),W.isConnected?Ht(!1):Q=!1})}),document.body.style.overflow="hidden",document.body.appendChild(Y),j.focus(),bt(A?"section_note_opened":"suggest_edit_opened")},y=((b,v,S,A,P)=>{try{h(b,v,S,A,P)}catch{m=null,document.getElementById(t)?.remove(),document.body.style.overflow=""}});return y.closeIfOpen=()=>m?.(),y}catch{return null}})(),Un="tb-pedit-style",Wn=()=>{if(document.getElementById(Un))return;let t=document.createElement("style");t.id=Un,t.textContent=`\n[data-pnum] { position: relative; }\n[data-pnum] > button.tb-pedit { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum]:hover > button.tb-pedit { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pedit:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pedit { opacity: 0.5; } }\n@media (max-width: 800px) { [data-pnum] > button.tb-pedit { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; } }\n/* The note button: in the pencil\'s place, or just below it where there is one. */\n[data-pnum] > button.tb-pnote { position: absolute; top: 0.2em; right: -2.5rem; display: inline-flex; align-items: center;\n  justify-content: center; width: 1.75rem; height: 1.75rem; padding: 0; margin: 0; border: 1px solid transparent;\n  border-radius: 6px; background: none; color: var(--tb-faint, #9B9BA1); opacity: 0; cursor: pointer;\n  transition: opacity 0.12s; }\n[data-pnum] > button.tb-pedit + button.tb-pnote { top: calc(0.2em + 2rem); }\n[data-pnum]:hover > button.tb-pnote { opacity: 1; color: var(--tb-muted, #6E6E73); }\n[data-pnum] > button.tb-pnote:hover { color: var(--tb-accent, #7C6CF0); border-color: var(--tb-border, #E6E6E6);\n  background: var(--tb-bg-soft, #F7F7F5); }\n@media (hover: none) { [data-pnum] > button.tb-pnote { opacity: 0.5; } }\n@media (max-width: 800px) {\n  [data-pnum] > button.tb-pnote { top: -1.55rem; right: 0; width: 1.4rem; height: 1.4rem; }\n  [data-pnum] > button.tb-pedit + button.tb-pnote { top: -1.55rem; right: 1.6rem; }\n}\n.popover button.tb-pedit, .popover button.tb-pnote { display: none; }\n@media print { button.tb-pedit, button.tb-pnote { display: none !important; } }\n`,document.head.appendChild(t)},Kn=()=>{let t=document.createElement("button");t.type="button",t.className="tb-pedit",t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="Edit this paragraph";let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("width","15"),e.setAttribute("height","15");let n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",wn),n.setAttribute("fill","currentColor"),e.append(n),t.append(e),t},Ko="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z",ve=t=>(t.textContent??"").replace(/\\s+/g," ").trim(),Ye=()=>{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.rangeCount)return;let e=Yo(t.getRangeAt(0));if(!e)return;let n=Ve(t.getRangeAt(0).startContainer);return{paragraph:e.start,quote:Yn(n),page:Go(),text:e.exact,anchor:e}},Go=()=>location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/"),Ve=t=>(t instanceof Element?t:t.parentElement)?.closest("article [data-pnum]"),We=t=>t.replace(/\\s+/g," "),Gn=()=>document.querySelector("[data-source-commit]")?.dataset.sourceCommit??"",Yo=t=>{let e=Ve(t.startContainer),n=Ve(t.endContainer)??e;if(!e||!n||e.closest(".popover"))return;let o=We(t.toString()).trim();if(!o)return;let r=document.createRange();r.setStart(e,0),r.setEnd(t.startContainer,t.startOffset);let a=document.createRange();return a.setStart(t.endContainer,t.endOffset),a.setEnd(n,n.childNodes.length),{start:Number(e.dataset.pnum),end:Number(n.dataset.pnum),exact:o.slice(0,2e3),prefix:We(r.toString()).trimStart().slice(-32),suffix:We(a.toString()).trimEnd().slice(0,32),text:ve(e),commit:Gn()}},Vo=t=>{let e=Number(t.dataset.pnum);return{start:e,end:e,exact:ve(t),prefix:"",suffix:"",text:ve(t),commit:Gn()}},Zo=t=>{let e=window,n=!e.tbSelectionComment;if(e.tbSelectionComment=t,!n)return;let o=document.createElement("button");o.type="button",o.className="tb-sel-comment",o.textContent="Comment on this",o.hidden=!0,document.body.append(o);let r,a=0,c=()=>{o.hidden=!0,r=void 0};o.addEventListener("pointerdown",i=>i.preventDefault()),o.addEventListener("click",()=>{let i=r;c(),i&&e.tbSelectionComment?.(i,o)}),o.addEventListener("keydown",i=>{i.key==="Escape"&&c()}),document.addEventListener("selectionchange",()=>{clearTimeout(a);let i=window.matchMedia?.("(pointer: coarse)").matches;a=window.setTimeout(()=>{let s=Ye();if(!s)return c();let d=window.getSelection().getRangeAt(0).getClientRects(),l=d[d.length-1];if(!l)return c();r=s,o.hidden=!1;let p=o.offsetWidth||130,m=Math.max(8,Math.min(l.right-p/2,document.documentElement.clientWidth-p-8));o.style.left=`${m+window.scrollX}px`,o.style.top=`${l.bottom+window.scrollY+(i?28:8)}px`},i?700:250)})},Yn=t=>{let e=ve(t);if(e.length<=200)return e;let n=e.slice(0,199);return`${n.slice(0,n.lastIndexOf(" ")>100?n.lastIndexOf(" "):199)}\\u2026`},Jo=(t,e)=>{let n=Array.from(document.querySelectorAll("[data-pnum]")).filter(r=>!r.closest(".popover")&&!r.querySelector(":scope > button.tb-pnote"));if(!n.length)return;Wn();let o=location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"/");for(let r of n){let a=Number(r.dataset.pnum),c=Kn();c.className="tb-pnote",c.title=`Note to the authors about \\xB6${a}`,c.querySelector("path").setAttribute("d",Ko),c.addEventListener("click",i=>{i.stopPropagation(),ke(c,e,`Continue: note on \\xB6${a}`,()=>t({paragraph:a,quote:Yn(r),page:o,anchor:Vo(r)},c))}),r.append(c)}},xe=new Set;document.addEventListener("click",t=>{let e=t.target;if(!(!e||!e.isConnected||e.closest?.("dialog")))for(let n of Array.from(xe))e&&!n.panel.contains(e)&&!n.button.contains(e)&&n.d.close(!1)});var Xo=t=>typeof t.showPopover=="function",Ee=new Set,Vn=(t,e)=>{let n=t.closest(".tb-header")??t,r=(t.closest(".tb-header-slot")??n).getBoundingClientRect(),a=t.getBoundingClientRect(),c=document.documentElement.clientWidth,i=e.style;i.boxSizing="border-box",i.top=`${Math.max(r.bottom,0)+6}px`,i.maxHeight=`${Math.max(window.innerHeight-Math.max(r.bottom,0)-12,120)}px`;let s=()=>{i.left=`${Math.max(r.left,0)}px`,i.right="auto",i.width=`${Math.min(r.width,c)}px`};if(n.classList.contains("tb-hdr-icons")||n.getBoundingClientRect().width<=640)return s();i.left="auto",i.right=`${Math.max(c-a.right,0)}px`,i.width="",e.getBoundingClientRect().left<r.left&&s()},Ze=()=>{for(let t of Array.from(Ee))Vn(t.button,t.panel)};window.addEventListener("resize",Ze);window.addEventListener("scroll",Ze,{passive:!0});var Zn=(t,e)=>{e.hidden=!1,Xo(e)&&(e.popover="manual",e.dataset.tbTop||e.showPopover(),e.dataset.tbTop="1",Ee.add({button:t,panel:e}),Vn(t,e))},Jn=t=>{for(let e of Array.from(Ee))e.panel===t&&Ee.delete(e);t.dataset.tbTop&&t.hidePopover(),delete t.dataset.tbTop,t.hidden=!0},Ke=(t,e,n,o)=>{let r=()=>Array.from(e.querySelectorAll(n?\'[role="menuitem"]\':"input, button, a[href]")).filter(s=>!s.hidden&&!s.closest("[hidden]")),a={d:null,button:t,panel:e},c={open(){for(let d of Array.from(xe))d!==a&&d.d.close(!1);Zn(t,e),t.setAttribute("aria-expanded","true"),xe.add(a),(n?r()[0]:e.querySelector("input:checked")??r()[0])?.focus()},close(s=!0){e.hidden||(Jn(e),t.setAttribute("aria-expanded","false"),xe.delete(a),s&&t.focus())}};a.d=c,t.addEventListener("click",()=>{if(!e.hidden)return c.close();o?o(c.open):c.open()});let i=s=>{if(s.key==="Escape"&&!e.hidden){s.preventDefault(),s.stopPropagation(),c.close(!0);return}if(!n||e.hidden||!e.contains(s.target))return;let d=r(),l=d.indexOf(document.activeElement),p=m=>{s.preventDefault(),d[(m+d.length)%d.length]?.focus()};s.key==="ArrowDown"?p(l+1):s.key==="ArrowUp"?p(l-1):s.key==="Home"?p(0):s.key==="End"?p(d.length-1):s.key==="Tab"&&c.close(!1)};return e.addEventListener("keydown",i),t.addEventListener("keydown",i),n&&e.addEventListener("click",s=>{let d=s.target.closest(\'[role="menuitem"]\');if(d){if(d.getAttribute("aria-disabled")==="true"){s.preventDefault();return}c.close(!1)}}),c},x=(t,e={},...n)=>{let o=document.createElement(t);for(let[r,a]of Object.entries(e))r==="text"?o.textContent=a:r==="class"?o.className=a:o.setAttribute(r,a);for(let r of n)r!==null&&o.append(r);return o},Zt=(t,e,...n)=>{let o=x("dialog",{class:"tb-dialog","aria-label":t}),r=x("button",{type:"button",class:"tb-dialog-x","aria-label":"Close",text:"\\xD7"});r.addEventListener("click",()=>o.close()),o.append(r,...n);let a=null;return o.addEventListener("close",()=>{o.remove(),a?a():e.isConnected&&e.focus()}),document.body.append(o),typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),{d:o,closeThen:c=>(a=c,o.close())}},zn=t=>{let e=document.querySelector(".tb-hdr-status");e&&(e.textContent=t,Zn(e.closest(".tb-header")??e,e),setTimeout(()=>{e.textContent===t&&(e.textContent="",Jn(e),e.hidden=!1)},4e3))},Xn=(t,e,n)=>{let o=()=>{let r=x("textarea",{readonly:""});r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.append(r),r.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return r.remove(),a};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(e,()=>o()?e():n()):o()?e():n()},Qn="tb-contribute-explained",to=!1,Qo=()=>{if(to)return!0;try{return localStorage.getItem(Qn)==="1"}catch{return!1}},Vt={edit:{title:"Edit this page",short:"edit the page and propose your change",what:"Change the wording yourself. Your change goes to the authors as a proposal, and nothing in the book changes until they accept it.",who:"The authors review it. The proposal is public on the book\'s GitHub repository, and once it\'s accepted your GitHub name appears in the page\'s history.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},github:{title:"Edit on GitHub",short:"suggest a change on GitHub",what:"Change the wording on GitHub. Your change goes to the edition\'s maintainers as a proposal, and nothing in the edition changes until they accept it.",who:"The edition\'s maintainers review it. The proposal is public on the edition\'s GitHub repository and shows your GitHub username.",account:"A free GitHub account.",link:["Create a GitHub account \\u2197","https://github.com/signup"]},note:{title:"Note to the authors",short:"send the authors a note",what:"Reword a paragraph where it stands, or tell the authors about a mistake or an idea, in a short form.",who:"The authors. It becomes a public issue on the book\'s GitHub repository, showing your name. It doesn\'t appear on this page.",account:"None. You give your name."},groupComment:{title:"Comment in the margin",short:"comment in the margin, in your class\'s group",what:"Write in the margin with Hypothes.is, in a group such as your class\'s: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Only the members of the Hypothes.is group you post in, with your Hypothes.is username. Public comments are switched off on this book.",account:"A free Hypothes.is account, and membership of the group.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."},comment:{title:"Public comment",short:"comment in the margin",what:"Write in the margin with Hypothes.is: highlight a passage and comment on it, or reply to someone else\'s comment.",who:"Anyone on the internet, with your Hypothes.is username.",account:"A free Hypothes.is account.",link:["Create a Hypothes.is account \\u2197","https://hypothes.is/signup"],switchNote:"Signed in as someone else? Use Switch account first: logging out in the sidebar alone keeps you signed in."}},tr=["no","one","two","three"],er="https://hypothes.is/logout",eo=(t,e,n)=>{to=!0;try{localStorage.setItem(Qn,"1")}catch{}let o=({title:p,what:m,who:h,account:y,link:b,switchNote:v})=>x("section",{class:"tb-route"},x("h3",{text:p}),x("p",{text:m}),x("p",{},x("strong",{text:"Who sees it: "}),h),x("p",{},x("strong",{text:"Account: "}),y,b?" ":null,b?x("a",{href:b[1],target:"_blank",rel:"noopener noreferrer",text:b[0]}):null),v?x("p",{},`${v} `,x("a",{href:er,target:"_blank",rel:"noopener noreferrer",text:"Switch account \\u2197"})):null),r=x("div",{class:"tb-dialog-row"}),a=document.querySelector(".tb-header"),c=window.tbAnnotations,i=(a?.dataset.routes??"comment").split(" ").filter(p=>p!=="comment"||c).map(p=>p==="comment"&&c?.groupsOnly?"groupComment":p).filter(p=>p in Vt),s=i.includes("edit")||i.includes("note")?"book":"edition",d=Zt("How contributing works",t,x("h2",{text:"How contributing works"}),x("p",{text:i.length===1?`There is one way to help with this ${s}: ${Vt[i[0]].short}. Below: who sees what you write, and which account you need.`:`There are ${tr[i.length]??i.length} ways to help with this ${s}. They differ in who sees what you write, and in which account you need.`}),...i.map(p=>o(Vt[p])),x("p",{},x("a",{href:e,text:"More about commenting and contributing"})),...a?.dataset.credits?[x("p",{},x("a",{href:`${a.dataset.credits}#how-credit-works`,text:"How credit works"}),": who is named as an author, an editor or a contributor.")]:[],r),l=x("button",{type:"button",class:"tb-btn",text:"Close"});if(l.addEventListener("click",()=>d.d.close()),n){let p=x("button",{type:"button",class:"tb-btn tb-btn-primary",text:n.label});p.addEventListener("click",()=>d.closeThen(n.run)),r.append(l,p),p.focus()}else r.append(l),l.focus()},ke=(t,e,n,o)=>Qo()?o():eo(t,e,{label:n,run:o}),nr=()=>{let t=location.pathname.replace(/\\.html$/,"");return(t==="/index"||/\\/index$/.test(t))&&(t=t.slice(0,-5)),location.origin+t},or=()=>{let t=Array.from(document.querySelectorAll("article [data-pnum]"));if(!t.length)return 0;let e=decodeURIComponent(location.hash.slice(1)),n=e?t.find(a=>a.id===e):void 0;if(n)return Number(n.dataset.pnum);let o=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tb-hdr-bottom"))||0,r=t.find(a=>{let c=a.getBoundingClientRect();return c.bottom>o+8&&c.top<window.innerHeight});return Number((r??t[0]).dataset.pnum)||0},rr=(t,e,n)=>{let o=URL.createObjectURL(new Blob([t],{type:e})),r=x("a",{href:o,download:n});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3)},sr=(t,e,n,o,r=!1)=>{let a=t.chapter?or():0,c=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),i=[...a?[["paragraph",`This paragraph (\\xB6${a})`]]:[],...t.chapter?[["chapter","This page"]]:[],["book",`Whole ${c}`]],s=/^#p\\d+$/.test(location.hash)||document.getElementById(decodeURIComponent(location.hash.slice(1)))?.hasAttribute("data-pnum"),d=a&&s&&!r?"paragraph":t.chapter?"chapter":"book",l="apa";try{let B=localStorage.getItem("tb-cite-style");B&&we.some(([D])=>D===B)&&(l=B)}catch{}let p=x("p",{class:"tb-cite-text","aria-live":"polite"}),m=x("span",{class:"tb-cite-said",role:"status"}),h=()=>Dn(t,d,new Date,a),y=()=>{m.textContent="",p.textContent="";for(let B of h().styles[l])p.append(B.italic?x("i",{text:B.text}):B.text)},b=(B,D,Q,Y,z)=>{let tt=x("div",{class:"tb-seg"});for(let[dt,et]of Q){let X=x("input",{type:"radio",name:B,value:dt});X.checked=Y()===dt,X.addEventListener("change",()=>{z(dt),y()}),tt.append(x("label",{},X,et))}return x("fieldset",{},x("legend",{text:D}),tt)},v=x("button",{type:"button",class:"tb-btn",text:"Copy"});v.addEventListener("click",()=>{Xn(ze(h().styles[l]),()=>m.textContent="Copied",()=>m.textContent="Couldn\'t copy: select the text instead"),bt("citation_copied",{style:l,scope:d})});let S=(t.chapter?.URL??t.book.URL).replace(/\\/$/,"").split("/").pop()||"citation",A=[["BibTeX","bib","application/x-bibtex",Pn],["RIS","ris","application/x-research-info-systems",qn],["CSL-JSON","json","application/vnd.citationstyles.csl+json",_n]],P=x("div",{class:"tb-dialog-row tb-cite-files"},x("span",{class:"tb-cite-said",text:"Download"}));for(let[B,D,Q,Y]of A){let z=x("button",{type:"button",class:"tb-btn",text:B});z.addEventListener("click",()=>{let{item:tt}=h();rr(Y(tt),Q,`${d==="book"?"book":S}${d==="paragraph"?`-p${a}`:""}.${D}`),bt("citation_downloaded",{format:D,scope:d})}),P.append(z)}let F=je(e.dataset.licence??""),R=x("p",{class:"tb-cite-text"});for(let B of o())R.append(B.italic?x("i",{text:B.text}):B.text);y(),Zt("Cite",n,x("h2",{text:"Cite"}),b("tb-cite-scope","What",i,()=>d,B=>d=B),b("tb-cite-style","Style",we,()=>l,B=>{l=B;try{localStorage.setItem("tb-cite-style",l)}catch{}}),p,x("div",{class:"tb-dialog-row"},m,v),P,x("h3",{text:F?`Attribution (${F})`:"Attribution"}),R)},jn=(t,e,n=!1)=>{let o={authors:t.dataset.authors??"",bookTitle:t.dataset.bookTitle??"",pageTitle:t.dataset.pageTitle??"",licence:t.dataset.licence??"",url:nr(),accessed:new Date},r=s=>{let d=x("p",{class:"tb-cite-text"});for(let l of s)d.append(l.italic?x("i",{text:l.text}):l.text);return d},a=(s,d)=>{let l=x("span",{class:"tb-cite-said",role:"status"}),p=x("button",{type:"button",class:"tb-btn",text:"Copy"});return p.addEventListener("click",()=>Xn(ze(d),()=>l.textContent="Copied",()=>l.textContent="Couldn\'t copy: select the text instead")),x("section",{},x("h3",{text:s}),r(d),x("div",{class:"tb-dialog-row"},l,p))},c=In(document);if(c){let s=c.chapter??c.book,d={...o,authors:On(s),url:s.URL};return sr(c,t,e,()=>Ue(d),n)}let i=je(o.licence);Zt("Cite this page",e,x("h2",{text:"Cite this page"}),a("APA 7",Nn(o)),a(i?`Attribution (${i})`:"Attribution",Ue(o)))},ar=()=>{try{let t=JSON.parse(document.getElementById("tb-downloads")?.textContent??"");return t&&(t.chapter||t.book)?t:null}catch{return null}},ir=(t,e,n,o)=>{let r=[["pdf","PDF"],["epub","EPUB"],["odt","ODT (Word, LibreOffice)"]],a=(e.querySelector(".tb-type-badge")?.textContent??"book").toLowerCase(),c=(s,d,l)=>{let p=r.filter(([m])=>d?.[m]).map(([m,h])=>{let y=x("a",{class:"tb-btn",href:d[m],download:"",text:h});return y.addEventListener("click",()=>bt("download",{format:m,scope:l})),y});return p.length?[x("h3",{text:s}),x("div",{class:"tb-dialog-row tb-cite-files"},...p)]:[]},i=x("button",{type:"button",class:"tb-btn",text:"Markdown"});i.addEventListener("click",o),Zt("Download",n,x("h2",{text:"Download"}),...c("This page",t.chapter,"chapter"),...c(`Whole ${a}`,t.book,"book"),x("h3",{text:"Source"}),x("div",{class:"tb-dialog-row tb-cite-files"},i))},cr=(t,e,n)=>{let o=[["text","Text size",[["small","Small"],["standard","Standard"],["large","Large"]]],["width","Width",[["standard","Standard"],["wide","Wide"]]],["theme","Theme",[["auto","Auto"],["light","Light"],["dark","Dark"]]],["numbers","Paragraph numbers",[["on","On"],["off","Off"]]]];n&&o.push(["annotations",n.groupsOnly?"Margin comments":"Public annotations",[["on","On"],["off","Off"]]]);let r=x("p",{class:"tb-panel-note",role:"status"});for(let[a,c,i]of o){let s=x("div",{class:"tb-seg"});for(let[l,p]of i){let m=x("input",{type:"radio",name:`tb-pref-${a}`,value:l});m.checked=e.get(a)===l,m.addEventListener("change",()=>{if(a==="annotations"&&n){if(r.textContent="",l==="on")n.enable();else if(n.disable().reload){let h=x("button",{type:"button",class:"tb-btn",text:"Reload"});h.addEventListener("click",()=>location.reload()),r.append("Highlights hidden. The annotation tab goes away when the page reloads.",h)}return}e.set(a,l),a==="numbers"&&bt("paragraph_numbers_toggled",{to:l})}),s.append(x("label",{},m,p))}let d=x("fieldset",{},x("legend",{text:c}),s);a==="annotations"&&d.append(r),a==="width"&&lr(t,d),t.append(d)}},lr=(t,e)=>{let n=r=>x("div",{"aria-hidden":"true",style:`height:0;visibility:hidden;margin:0;max-width:calc(var(${r}) * var(--tb-size-body) * var(--tb-text-scale))`}),o=()=>{let r=document.querySelector("article");if(!r?.parentElement||t.hidden)return;let a=n("--tb-measure-standard-em"),c=n("--tb-measure-wide-em");r.parentElement.append(a,c);let i=a.getBoundingClientRect().width,s=c.getBoundingClientRect().width;a.remove(),c.remove(),e.hidden=!(s-i>=16)};new MutationObserver(o).observe(t,{attributes:!0,attributeFilter:["hidden"]}),window.addEventListener("resize",o)},Ge=()=>window.matchMedia(`(max-width: ${window.__tbLayout?.narrow??"800px"})`).matches,dr=t=>{let e=!1,n=()=>{e=!1;let r=t.getBoundingClientRect(),a=document.documentElement.style;a.setProperty("--tb-hdr-h",`${Math.round(r.height)}px`),a.setProperty("--tb-hdr-bottom",`${Math.max(0,Math.round(r.bottom))}px`)},o=()=>{e||(e=!0,requestAnimationFrame(n))};n(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),typeof ResizeObserver=="function"&&new ResizeObserver(o).observe(t)},Je=null;window.addEventListener("popstate",()=>Je?.(location.hash,!1));var ur=(t,e,n,o,r)=>{let a={endpoint:e,path:t.dataset.path??"",repo:t.dataset.repo??"",githubHref:t.href,builtBlob:t.closest(".tb-page-controls")?.dataset.sourceBlob,suggest:r,track:bt};t.addEventListener("click",s=>{if(s.button!==0||s.metaKey||s.ctrlKey||s.shiftKey||s.altKey){bt("edit_on_github_clicked");return}s.preventDefault(),pe({...a,mode:"page",trigger:n})});let c=new Map,i=Array.from(document.querySelectorAll("[data-pnum]")).filter(s=>!s.closest(".popover")&&!s.querySelector(":scope > button.tb-pedit"));i.length&&Wn();for(let s of i){let d=Kn();d.addEventListener("click",l=>{l.stopPropagation(),ke(d,o,`Continue: edit \\xB6${s.dataset.pnum}`,()=>pe({...a,mode:"paragraph",para:s,trigger:d}))}),s.append(d),c.set(s.dataset.pnum??"",{p:s,b:d})}Je=(s,d)=>{let l=Kt.exec(s);if(!l)return;let p=l[1]?c.get(l[1]):void 0;pe(p?{...a,mode:"paragraph",para:p.p,trigger:p.b,push:d}:{...a,mode:"page",trigger:n,push:d})}},pr=(t,e)=>{if(!t.dataset.bookHistory)return ye();let n=new URLSearchParams(location.search),o=n.get("changes")??"",r=n.get("compare")??"";if(/^[\\w-]{1,40}$/.test(o)||/^[\\w-]{1,40}\\.\\.[\\w-]{1,40}$/.test(r)){let a=Mt(t.dataset.path??""),c=new URL(t.href);return c.search=`?page=${a}${r?`&compare=${r}`:""}`,c.hash=`#v-${a}-${o||r.split("..")[1]}`,location.replace(c.href)}Pe(location.search)?Mn({endpoint:e,bookHistoryUrl:t.dataset.bookHistory,path:t.dataset.path??"",historyHref:t.href,track:bt}):ye()},gr=t=>{let e=t.querySelector("[data-tb-reader]"),n=t.querySelector("[data-tb-reader-item]"),o=()=>t.scrollWidth>t.clientWidth+1,r=t.parentElement?.classList.contains("tb-header-slot")?t.parentElement:null,a=r?.querySelector(".home-link")?r:null,c=t.querySelector(".tb-hdr-label"),i=()=>!!c&&getComputedStyle(c).position!=="absolute",s=t.querySelector(".tb-hdr-where"),d=h=>!!h&&h.scrollWidth>h.clientWidth+1,l=h=>!o()&&i()===h&&!d(s)&&!Array.from(s?.querySelectorAll(".tb-hdr-title, .tb-hdr-crumbs a")??[]).some(d),p=h=>{a?.classList.toggle("tb-logo-full",h),a?.classList.toggle("tb-logo-icon",!h)},m=()=>{let h=!!e&&!!n&&t.dataset.tbHasReader==="1";p(!1),t.classList.remove("tb-hdr-icons","tb-hdr-tight"),h&&(e.hidden=!1,n.hidden=!0),o()&&t.classList.add("tb-hdr-icons"),o()&&(t.classList.add("tb-hdr-tight"),h&&(e.hidden=!0,n.hidden=!1));let y=i();a&&l(y)&&(p(!0),l(y)||p(!1)),Ze()};if(m(),window.addEventListener("resize",m),document.fonts?.ready.then(m),typeof ResizeObserver=="function"){let h=new ResizeObserver(()=>requestAnimationFrame(m));h.observe(t);let y=t.querySelector(".tb-hdr-actions");y&&h.observe(y)}return m},mr=t=>{let e=s=>t.querySelector(s),n=t.dataset.howTo??"/how-to-comment",o=window,r=e("[data-tb-contribute]"),a=e("[data-tb-more]"),c=s=>{try{s()}catch{}};c(()=>{let s=e("[data-tb-search]"),d=document.querySelector(".search .search-button");!s||!d||(s.addEventListener("click",()=>d.click()),s.hidden=!1)}),c(()=>{let s=e("[data-tb-menu]"),d=document.querySelector(".explorer"),l=d?.querySelector(".mobile-explorer");if(!s||!d||!l)return;let p=t.parentElement;p?.classList.contains("tb-header-slot")&&p.prepend(s);let m=d.querySelector(".explorer-content");m?.id&&s.setAttribute("aria-controls",m.id),l.tabIndex=-1,l.setAttribute("aria-hidden","true");let h=s.querySelector(".tb-hdr-label"),y=()=>!d.classList.contains("collapsed"),b=()=>{let v=y();s.setAttribute("aria-expanded",String(v)),s.classList.toggle("tb-closes",v),h&&(h.textContent=v?"Close menu":"Menu")};new MutationObserver(b).observe(d,{attributes:!0,attributeFilter:["class"]}),s.addEventListener("click",()=>{y()||o.tbAnnotations?.close?.(),l.click()}),document.addEventListener("keydown",v=>{v.key!=="Escape"||!y()||!Ge()||(l.click(),s.focus())}),b(),s.hidden=!1}),c(()=>{let s=e("[data-tb-reader]"),d=e("[data-tb-reader-item]"),l=document.querySelector(".sidebar .readermode");if(!s||!d||!l)return;let p=()=>s.setAttribute("aria-pressed",String(document.documentElement.getAttribute("reader-mode")==="on"));document.addEventListener("readermodechange",p),s.addEventListener("click",()=>l.click()),d.addEventListener("click",()=>l.click()),p(),t.dataset.tbHasReader="1",s.hidden=!1});let i=()=>{bt("annotation_badge_clicked"),o.tbAnnotations.open().then(s=>{s||zn("Hypothes.is didn\'t load. A browser extension or the network may be blocking it.")})};c(()=>{if(!o.tbAnnotations){let l=e("[data-tb-comment]");if(l&&window.tbCommentsComing){let p=l.querySelector(".tb-mi-t"),m=l.querySelector(".tb-mi-s");p&&(p.textContent=Vt.groupComment.title),m&&(m.textContent="Coming soon for classes"),l.setAttribute("aria-disabled","true"),l.hidden=!1}return}let s=e("[data-tb-annotate]");if(s){let l=s.querySelector(".tb-hdr-label"),p=()=>Ge()&&document.documentElement.classList.contains("tb-hypothesis-expanded"),m=()=>{let y=p();s.classList.toggle("tb-closes",y),l&&(l.textContent=y?"Close annotations":"Annotate")};document.addEventListener("tb-hypothesis-layout",m),window.addEventListener("resize",m);let h=null;s.addEventListener("pointerdown",()=>h=p(),!0),s.addEventListener("click",()=>{let y=h??p();if(h=null,y)return o.tbAnnotations.close?.();let b=document.querySelector(".explorer");b&&!b.classList.contains("collapsed")&&Ge()&&b.querySelector(".mobile-explorer")?.click(),ke(s,n,"Continue: open annotations",i)}),s.querySelector(".tb-anno-count")||s.append(x("span",{class:"tb-anno-count"})),s.hidden=!1}let d=e("[data-tb-comment]");if(d){if(d.addEventListener("click",i),o.tbAnnotations.groupsOnly){let l=d.querySelector(".tb-mi-t"),p=d.querySelector(".tb-mi-s");l&&(l.textContent=Vt.groupComment.title),p&&(p.textContent="Hypothes.is account \\xB7 only your group sees it")}d.hidden=!1}}),c(()=>{let s=e("#tb-contribute-menu");if(!r||!s)return;Ke(r,s,!0,y=>ke(r,n,"Continue to Contribute",y)),e("[data-tb-explain]")?.addEventListener("click",()=>eo(r,n));let d=e("button.tb-suggest-btn"),l=d?.dataset.endpoint,p=d&&l&&Yt?()=>Yt(l,d.dataset.path??"",r,Ye()):void 0,m=e("a.edit-on-github"),h=m?.dataset.editEndpoint;if(m&&h){if(ur(m,h,r,n,p),Kt.test(location.hash)){let y=location.hash,b=window.history.state?.tbEditor===!0;b||window.history.replaceState(window.history.state,"",location.pathname+location.search),Je?.(y,!b)}}else m?.addEventListener("click",()=>bt("edit_on_github_clicked"));if(d&&p){d.addEventListener("click",()=>{let b=Ye();if(b)return Yt(l,d.dataset.path??"",r,b,"note");if(!document.querySelector("article [data-pnum]"))return p();Zt("Note to the authors",r,x("h2",{text:"Note to the authors"}),x("p",{text:"Select the words your note is about, then choose Note to the authors again. Or use the note button beside a paragraph."}))}),d.hidden=!1;let y=(b,v)=>Yt(l,d.dataset.path??"",v,b,"note");Jo(y,n),Zo(y)}r.hidden=!1}),c(()=>{let s=e("[data-tb-appearance]"),d=e("#tb-appearance");!s||!d||!o.tbPrefs||(cr(d,o.tbPrefs,o.tbAnnotations),Ke(s,d,!1),s.hidden=!1)}),c(()=>{let s=e("#tb-more-menu");if(!a||!s)return;Ke(a,s,!0),e("[data-tb-cite]")?.addEventListener("click",()=>jn(t,a));let d=document.querySelector(".page-header h1.article-title");if(e("[data-tb-cite]")&&d&&!document.querySelector(".tb-cite-page")){let v=d.parentElement.querySelector(".content-meta")??d,S=x("button",{type:"button",class:"tb-btn tb-cite-page",text:"Cite this page"});S.addEventListener("click",()=>jn(t,S,!0)),v.after(S)}e("[data-tb-print]")?.addEventListener("click",()=>window.print());let l=e("a.tb-history-link");l?.dataset.revisionEndpoint&&pr(l,l.dataset.revisionEndpoint);let p=e("[data-tb-backlinks]"),m=document.querySelector(".backlinks");p&&(!m||!m.querySelector("a.internal")?(p.setAttribute("aria-disabled","true"),p.append(x("span",{class:"tb-mi-s",text:"No other page links here"}))):p.addEventListener("click",()=>{let v=m.querySelector("h3")??m;v.tabIndex=-1,m.scrollIntoView({block:"start"}),v.focus({preventScroll:!0})}));let h=e("[data-tb-download]"),y=ar();if(h&&y){let v=h.querySelector(".tb-mi-t");v&&(v.textContent="Download\\u2026")}let b=()=>fetch(h.dataset.tbDownload).then(v=>v.ok?v.blob():Promise.reject(new Error(String(v.status)))).then(v=>{let S=URL.createObjectURL(v),A=x("a",{href:S,download:h.dataset.file??"page.md"});document.body.append(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(S),1e3)}).catch(()=>zn("That didn\'t download just now. View source has the same file."));h?.addEventListener("click",()=>y?ir(y,t,a,b):b()),a.hidden=!1}),c(()=>{gr(t)}),c(()=>{let s=t.parentElement;dr(s?.classList.contains("tb-header-slot")?s:t)})},br=()=>{try{Yt?.closeIfOpen(),xn();for(let t of Array.from(document.querySelectorAll(".tb-page-controls"))){if(t.dataset.tbWired)continue;t.dataset.tbWired="1",mr(t);let e=document.querySelector("[data-tb-book-history]");e&&t.dataset.bookHistory&&Hn(e,t.dataset.bookHistory,t.dataset.revisionEndpoint??"").catch(()=>{})}}catch{}};document.addEventListener("nav",br);\n';

// src/donate.ts
var DONATE_LABEL = "Donate via PayPal (opens in a new tab)";

// src/components/scripts/timeline.ts
var filterKey = (s2) => s2.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";
var pageKey = (source) => filterKey(source.replace(/\.md$/i, ""));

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
var historyPageHref = (root, path) => {
  const key = pageKey(path);
  return path ? `${root}history?page=${key}#f-page-${key}` : `${root}history`;
};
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
      // History: the book's /history page (quartz-book writes it), on this page under
      // its chip (?page=<key>), or the whole book from the front page. The data-* let the
      // page script read an old version here (?version=) and send old Page history
      // addresses (?changes=, ?compare=) to /history. A book without the page: GitHub's.
      hasBookHistory && slug !== "history" ? item(
        "a",
        {
          class: "tb-history-link",
          href: historyPageHref(root, slug === "index" || !hasSource ? "" : path),
          "data-router-ignore": "",
          ...hasSource && opts.editor && opts.revisionEndpoint ? {
            "data-revision-endpoint": opts.revisionEndpoint,
            "data-book-history": BOOK_HISTORY_URL,
            "data-path": path
          } : {}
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
      // Without scripts the menus can't open: the book's /history page, which works
      // without, is the link (on this page's history).
      hasSource && hasBookHistory && slug !== "history" ? _(
        "noscript",
        null,
        _(
          "a",
          { class: "tb-hdr-plain", href: historyPageHref(root, slug === "index" ? "" : path) },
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
/* History v2 (18 Dec 2026): one History page per book, /history (quartz-book writes
   it). A timeline of publishes, "Coming next", then one row per published version: a
   fixed grid of date \xB7 what changed and who \xB7 words, a <details> that opens on the
   changed paragraphs, Read this version and Compare with. Nothing scrolls sideways. */
.tb-tl-box { margin: 0.5rem 0 0.25rem; }
.tb-rc:not(.tb-rc-js) .tb-tl-box:not([data-scope="*"]) { display: none; }
.tb-tl-box[hidden] { display: none; }
.tb-tl { display: block; width: 100%; max-width: 520px; height: auto; overflow: visible; font-family: var(--tb-font-ui, sans-serif); font-size: 13px; }
.tb-tl-line { stroke: var(--tb-border, var(--lightgray)); stroke-width: 2; }
.tb-tl-tick { stroke: var(--tb-border, var(--lightgray)); stroke-width: 1.5; }
.tb-tl-month, .tb-tl-year { fill: var(--tb-muted, var(--darkgray)); text-anchor: middle; }
.tb-tl-year { font-weight: 700; }
.tb-tl-hit { fill: transparent; }
.tb-tl-dot { fill: var(--tb-bg, var(--light)); stroke: var(--tb-accent, var(--secondary)); stroke-width: 2.5; }
.tb-tl-cluster { fill: var(--tb-accent-wash, var(--highlight)); stroke: var(--tb-accent, var(--secondary)); stroke-width: 2; }
.tb-tl-count { fill: var(--tb-ink, var(--dark)); font-size: 11px; font-weight: 700; text-anchor: middle; pointer-events: none; }
.tb-tl-dot.tb-tl-new, .tb-tl-cluster.tb-tl-new { fill: var(--tb-accent, var(--secondary)); }
.tb-tl-cluster.tb-tl-new + .tb-tl-count { fill: var(--tb-bg, var(--light)); }
.tb-tl-dot-link:hover .tb-tl-dot, .tb-tl-dot-link:focus-visible .tb-tl-dot { fill: var(--tb-accent, var(--secondary)); }
.tb-tl-dot-link:focus { outline: none; }
.tb-tl-dot-link:focus-visible .tb-tl-hit { fill: var(--tb-accent-wash, var(--highlight)); stroke: var(--tb-accent, var(--secondary)); }
.tb-tl-release { stroke: var(--tb-ink, var(--dark)); stroke-width: 1.5; }
.tb-tl-release-label { fill: var(--tb-ink, var(--dark)); font-size: 12px; font-weight: 700; }
/* The page chip (?page=), and the person and state filters' notes */
.tb-rc-on, .tb-rc-active { margin: 0.4rem 0; padding: 0.2rem 0.3rem 0.2rem 0.75rem; border-left: 4px solid var(--tb-accent, var(--secondary)); border-radius: 4px;
  background: var(--tb-accent-wash, var(--highlight)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; overflow-wrap: anywhere; }
.tb-rc-on { display: none; }
.tb-rc-active[hidden] { display: none; }
.tb-rc-off { display: inline-flex; align-items: center; justify-content: center; min-width: 2.75rem; min-height: 2.75rem; font-weight: 700; text-decoration: none; }
.tb-rc:not(.tb-rc-js) .tb-rc-on:target, .tb-rc-js .tb-chip.tb-chip-on { display: flex; }
.tb-rc-on { align-items: center; flex-wrap: wrap; gap: 0 0.35rem; }
.tb-chip { flex-wrap: nowrap; width: fit-content; max-width: 100%; margin: 0.25rem 0 0.5rem; padding: 0.2rem 0 0.2rem 0.9rem; border: 1px solid var(--tb-accent, var(--secondary));
  border-radius: 1.5rem; font-weight: 600; }
.tb-chip-t { flex: 0 1 auto; min-width: 0; }
.tb-chip .tb-rc-off { flex: none; }
.tb-rc:not(.tb-rc-js):has(.tb-chip:target) .tb-vrow-page, .tb-rc-paged .tb-vrow-page { display: none; }
/* Filter: person, state, minor changes, behind one button */
.tb-rc-filter { margin: 0.25rem 0 0.5rem; font-family: var(--tb-font-ui, sans-serif); font-size: 0.9rem; }
.tb-rc-filter > summary { display: inline-flex; align-items: center; min-height: 2.75rem; padding: 0 0.9rem; border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 6px; font-weight: 600; cursor: pointer; list-style: none; }
.tb-rc-filter > summary::-webkit-details-marker { display: none; }
.tb-rc-filter > summary::after { content: "\u25BE"; margin-left: 0.4rem; color: var(--tb-muted, var(--darkgray)); }
.tb-rc-fbody { margin-top: 0.35rem; padding: 0.1rem 0.75rem 0.4rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 8px; }
.tb-rc-fl { margin: 0.5rem 0 0; color: var(--tb-muted, var(--darkgray)); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; }
.tb-rc-fbody ul { display: flex; flex-wrap: wrap; gap: 0 1rem; margin: 0; padding: 0; list-style: none; }
.tb-rc-fbody li { margin: 0; }
.tb-rc-fbody a { display: inline-flex; align-items: center; justify-content: center; min-width: 2.75rem; min-height: 2.75rem; overflow-wrap: anywhere; }
/* Coming next: accepted and waiting, readers' suggestions, and what was declined */
.tb-next { margin: 0.5rem 0 0.75rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 8px; font-family: var(--tb-font-ui, sans-serif); }
.tb-next[hidden], .tb-next-declined[hidden] { display: none; }
.tb-next > summary { display: flex; flex-wrap: wrap; align-items: center; gap: 0 0.3rem; min-height: 2.75rem; padding: 0.2rem 0.85rem; font-weight: 700; cursor: pointer; }
.tb-next-say { font-weight: 400; }
.tb-next-list { margin: 0; padding: 0 0.6rem; list-style: none; }
.tb-next-declined h3 { margin: 0.75rem 0.85rem 0; color: var(--tb-muted, var(--darkgray)); font-size: 0.75rem; letter-spacing: 0.03em; text-transform: uppercase; }
/* Rows */
.tb-rc-month { margin: 0; }
.tb-rc-month[hidden], .tb-vrow[hidden] { display: none; }
.tb-rc-mhead { margin: 1.5rem 0 0.25rem; font-size: 1.15rem; scroll-margin-top: 5rem; }
.tb-rc-list { margin: 0; padding: 0; list-style: none; }
.tb-vrow { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid var(--tb-border, var(--lightgray)); font-family: var(--tb-font-ui, sans-serif);
  font-size: 0.9rem; line-height: 1.4; scroll-margin-top: 5rem; }
.tb-next-list .tb-vrow:last-child { border-bottom: 0; }
.tb-rc:not(.tb-rc-js):not(:has(#f-minor:target)) .tb-vrow[data-minor], .tb-rc-js:not(.tb-rc-minor-on) .tb-vrow[data-minor] { display: none; }
.tb-vrow-line, .tb-nrow, .tb-rc-release { display: grid; grid-template-columns: 4rem minmax(0, 1fr) auto; gap: 0 0.75rem; align-items: start; padding: 0.6rem 0.25rem; }
.tb-vrow-line { min-height: 2.75rem; cursor: pointer; list-style: none; }
.tb-vrow-line::-webkit-details-marker { display: none; }
.tb-vrow-line:hover, .tb-vrow-d[open] > .tb-vrow-line { background: var(--tb-accent-wash, var(--highlight)); }
.tb-vrow-date { color: var(--tb-ink, var(--dark)); font-weight: 700; white-space: nowrap; }
.tb-vrow-main { display: flex; flex-direction: column; min-width: 0; }
.tb-vrow-page { color: var(--tb-muted, var(--darkgray)); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; overflow-wrap: anywhere; }
.tb-vrow-sum, .tb-vchange-sum { color: var(--tb-ink, var(--dark)); font-family: var(--tb-font-text, serif); font-size: 1rem; overflow-wrap: anywhere; }
.tb-vrow-people { color: var(--tb-muted, var(--darkgray)); overflow-wrap: anywhere; }
.tb-words { color: var(--tb-muted, var(--darkgray)); font-variant-numeric: tabular-nums; text-align: right; white-space: nowrap; }
.tb-words-add { color: color-mix(in srgb, #1A7F37 70%, var(--tb-ink, #000)); font-weight: 700; }
.tb-words-del { color: color-mix(in srgb, #D1242F 70%, var(--tb-ink, #000)); font-weight: 700; }
.tb-nrow-state { padding: 0 0.4rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 4px; color: var(--tb-muted, var(--darkgray));
  font-size: 0.78rem; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap; }
.tb-nrow[data-state="declined"] .tb-nrow-state { border-style: dotted; }
.tb-nrow[data-state="suggestions"] .tb-nrow-state { border-style: dashed; }
.tb-nrow > .tb-dc, .tb-nrow > .tb-rc-note { grid-column: 1 / -1; }
.tb-rc-note { margin: 0.15rem 0 0; color: var(--tb-muted, var(--darkgray)); }
.tb-rc-release { border-top: 2px dashed var(--tb-accent, var(--secondary)); color: var(--tb-accent, var(--secondary)); font-weight: 700; }
.tb-rel-link { font-weight: 600; white-space: nowrap; }
.tb-vrow-body { padding: 0.25rem 0.25rem 0.9rem 4.75rem; }
.tb-vchanges { margin: 0 0 0.5rem; padding: 0 0 0 0.75rem; border-left: 2px solid var(--tb-border, var(--lightgray)); list-style: none; }
.tb-vchange { margin: 0; padding: 0.2rem 0; color: var(--tb-muted, var(--darkgray)); scroll-margin-top: 5rem; overflow-wrap: anywhere; }
.tb-discussion { color: var(--tb-accent, var(--secondary)); font-size: 0.85rem; }
.tb-pd { font-family: var(--tb-font-text, serif); font-size: 1rem; line-height: 1.6; color: var(--tb-ink, var(--dark)); }
.tb-pd-p { position: relative; margin: 0.35rem 0; padding-left: 2.75rem; overflow-wrap: anywhere; }
.tb-pd-n { position: absolute; left: 0; top: 0.2rem; color: var(--tb-muted, var(--darkgray)); font-family: var(--tb-font-ui, sans-serif); font-size: 0.75rem; font-weight: 700; }
.tb-pd-ctx { color: var(--tb-muted, var(--darkgray)); }
.tb-pd-h { font-weight: 700; }
.tb-pd ins { background: color-mix(in srgb, #1A7F37 20%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: none; box-shadow: inset 0 -2px 0 color-mix(in srgb, #1A7F37 65%, var(--tb-bg, #FFFFFF)); }
.tb-pd del { background: color-mix(in srgb, #D1242F 16%, var(--tb-bg, #FFFFFF)); color: inherit; text-decoration: line-through; text-decoration-color: color-mix(in srgb, #D1242F 75%, var(--tb-ink, #000)); }
.tb-pd-gap { margin: 0; padding-left: 2.75rem; color: var(--tb-muted, var(--darkgray)); }
.tb-pd-none, .tb-pd-more { color: var(--tb-muted, var(--darkgray)); font-style: italic; }
.tb-vrow-act { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 0.75rem; margin-top: 0.6rem; }
.tb-btn-link, .tb-cmp button, .tb-cmp-back { display: inline-flex; align-items: center; min-height: 2.75rem; margin: 0; padding: 0 0.85rem; border: 1px solid var(--tb-border, var(--lightgray));
  border-radius: 6px; background: var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark)); font: inherit; font-weight: 600; text-decoration: none; cursor: pointer; }
.tb-cmp { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin: 0; }
.tb-cmp label { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; max-width: 100%; }
.tb-cmp select { min-height: 2.75rem; max-width: 100%; padding: 0 0.5rem; border: 1px solid var(--tb-border, var(--lightgray)); border-radius: 6px;
  background: var(--tb-bg, var(--light)); color: var(--tb-ink, var(--dark)); font: inherit; }
.tb-rc-js .tb-cmp button { display: none; }
.tb-rc-older { margin: 0.75rem 0; }
.tb-rc-older[hidden] { display: none; }
.tb-cmp-head { margin: 0.25rem 0 0.5rem; font-weight: 700; }
@media (max-width: 560px) {
  .tb-vrow-line, .tb-nrow, .tb-rc-release { grid-template-columns: 3.4rem minmax(0, 1fr) auto; gap: 0 0.5rem; }
  .tb-vrow-body { padding-left: 0.25rem; }
}
/* Framed in the author site's History (?embed=1): the history alone. */
html.tb-embed :is(.left.sidebar, .right.sidebar, .tb-header-slot, .page-header, .page-footer, footer, .tb-credits-block, .tb-cite-page, #tb-privacy) { display: none !important; }
html.tb-embed .page > #quartz-body, html.tb-embed .center { margin: 0 !important; padding: 0 0.75rem !important; max-width: none !important; }
.tb-follow-hit, .tb-vrow:target, .tb-vchange:target { outline: 3px solid var(--tb-accent, var(--secondary)); outline-offset: 2px; border-radius: 4px;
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