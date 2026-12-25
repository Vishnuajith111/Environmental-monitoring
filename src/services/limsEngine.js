// Preserved Environmental Monitoring LIMS-ELN domain engine (extracted from single-file v3.0).
// Phase 1 keeps 100% of existing business logic, datasheets, calculations, validations, and seed data intact.
// Phase 2/3 will progressively migrate individual slices into React/Firestore services.

const __reactShell = true;
let __initialized = false;
let __api = null;
const __listeners = new Set();
let __uiHandlers = { onConfirm: null, onToast: null, onAudit: null };
function __emit() {
  if (!__api) return;
  const snap = __api.getSnapshot();
  __listeners.forEach((fn) => fn(snap));
}

export function initLimsEngine() {
  if (__initialized) return __api;
  __initialized = true;
/* global error handled by React shell */
const M=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],p2=n=>String(n).padStart(2,"0");
const fmt=(d=new Date())=>`${p2(d.getDate())}-${M[d.getMonth()]}-${d.getFullYear()} ${p2(d.getHours()%12||12)}:${p2(d.getMinutes())} ${d.getHours()<12?"AM":"PM"}`;
const tick=()=>{const el=document.getElementById("clk");if(el)el.textContent=fmt()};
const $=s=>document.querySelector(s);
const cls=s=>s.replace(/[^A-Za-z]/g,"").replace("PendingApproval","Pending");
const sp=s=>`<span class="st ${cls(s)}">${s}</span>`;
const IC={
flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
boxes:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
column:'<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M8 8h8M8 16h8"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
beaker:'<path d="M6 3h12M7 3v16a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V3"/><path d="M7 11h10"/>',
drop:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
archive:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
dish:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.4"/><circle cx="14.5" cy="14" r="1.8"/><circle cx="14" cy="8.5" r=".8"/>',
monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 3 3 4-4"/>',
display:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15.5" r="2.5"/>',
tube:'<path d="M9 3h6M10 3v14a2 2 0 0 0 4 0V3"/><path d="M10 12h4"/>',
scope:'<path d="M8 21h10M10 17a5 5 0 0 0 5-5V8M7 13l5-9 3 2-5 9z"/>',
check:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
cert:'<rect x="3" y="4" width="18" height="13" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M9 21l3-3 3 3v-4"/>',
chart:'<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="14" width="2" height="3"/>',
cr:'<path d="M9 6l6 6-6 6"/>',cd:'<path d="M6 9l6 6 6-6"/>',
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
users:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4.5"/>',
filec:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M14 3l5 5v3"/><circle cx="17" cy="17" r="4"/><path d="M17 15v2l1.5 1"/>',
user:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><circle cx="12" cy="9.5" r="3.2" style="fill:var(--hd)" stroke="none"/><path d="M5.8 18.5a7 7 0 0 1 12.4 0A9.9 9.9 0 0 1 12 22a9.9 9.9 0 0 1-6.2-3.5z" style="fill:var(--hd)" stroke="none"/>',
out:'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9"/>',
print:'<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7"/>',
dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
sort:'<path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4"/>',
lines:'<path d="M4 6h16M4 12h11M4 18h6"/>',
grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
linec:'<path d="M4 4v16h16"/><path d="M7 15l4-5 4 3 4-6"/>',
barc:'<path d="M4 20h16"/><rect x="5.5" y="12" width="3" height="8" fill="currentColor" stroke="none"/><rect x="10.5" y="6" width="3" height="14" fill="currentColor" stroke="none"/><rect x="15.5" y="10" width="3" height="10" fill="currentColor" stroke="none"/>',
piec:'<circle cx="12" cy="12" r="8"/><path d="M12 4v8h8"/>',
refresh:'<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>',
award:'<circle cx="12" cy="9" r="5"/><path d="M9.5 13.5L8 21l4-2 4 2-1.5-7.5"/>',
pulse:'<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
alert:'<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v4M12 17h.01"/>',
dch:'<path d="M6 6l6 6 6-6M6 13l6 6 6-6"/>'};
const ic=(n,c="ic")=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||IC.boxes}</svg>`;
const MENU=[...[["Analyst Qualification Management","award"],["Stability Management","pulse"],["Instrument Management","scope"],["Chemical Management","flask"],["Material Management","boxes"],["Column Management","column"],["Reference Standards","layers"],["Working Standards","list"],["Volumetric Solutions","beaker"],["Solution Management","drop"],["Retain Sample","archive"],["Label Management","tag"],["Media Management","dish"]].map(([t,i])=>({t,i})),
{t:"Environmental Monitoring",i:"monitor",em:1,k:[{t:"Grade/ISO",r:"grade",i:"star"},{t:"Monitoring Location",r:"loc",i:"pin"},{t:"Monitoring Schedule",i:"cal",k:[{t:"Schedule Creation",r:"sched",i:"list"},{t:"Schedule In Process",r:"sip",i:"filec"},{t:"Schedules Initiated",r:"sini",i:"check"},{t:"Schedules Not Performed",r:"snp",i:"filec"},{t:"Schedule Calendar",r:"scal",i:"cal"}]},{t:"Sampling/Incubation",r:"samp",i:"tube"},{t:"Sample Logging",r:"anl",i:"scope"},{t:"Review / Approval",r:"rev",i:"check"},{t:"Environmental COA/Report",r:"coa",i:"cert"},{t:"Unscheduled Environmental Monitoring",r:"uns",i:"flask"},{t:"Reports",i:"chart",k:[{t:"COA Reports",r:"coar",i:"cert"},{t:"Sampling Point Report",r:"spr",i:"pin"},{t:"Sampling / Exposure Report",r:"expr",i:"tube"},{t:"Incubation Report",r:"incr",i:"dish"},{t:"Sample Collection Report",r:"colr",i:"check"},{t:"Location History Report",r:"lhr",i:"filec"},{t:"Trend Report",r:"trd",i:"chart"},{t:"Raw Data Report",r:"rdr",i:"filec"}]}]},{t:"Culture Management",i:"dish"},{t:"LDMS",i:"display"}];
let route=(location.hash||"#dash").slice(1).split("-new")[0],isNew=/-new$/.test(location.hash),open={"Monitoring Schedule":1,"Reports":1},ui={tab:0,q:"",rev:false};
const EM_MENU=MENU.find(m=>m.em);
const TITLE={dash:["Dashboard"]};EM_MENU.k.forEach(x=>x.k?x.k.forEach(y=>TITLE[y.r]=[x.t,y.t]):TITLE[x.r]=[x.t]);
let SV={id:"",edit:false},LV={id:"",edit:false},RD=null;
function go(r,n){SV={id:"",edit:false};LV={id:"",edit:false};RD=null;route=r;isNew=!!n;ui={tab:0,q:"",rev:false};try{history.replaceState(null,"","#"+r+(n?"-new":""))}catch(e){try{location.hash=r+(n?"-new":"")}catch(e2){}}render()}
function goTab(r,tab){SV={id:"",edit:false};LV={id:"",edit:false};RD=null;route=r;isNew=false;ui={tab:+tab||0,q:"",rev:false};try{history.replaceState(null,"","#"+r)}catch(e){try{location.hash=r}catch(e2){}}render()}
function nav(){const nv=$("#nav");if(nv&&!__reactShell){let h="";for(const m of MENU){h+=`<div class="m ${m.em?"open":""}" data-m="${m.t}">${ic(m.i)}<em>${m.t}</em>${ic(m.em?"cd":"cr","chv")}</div>`;if(m.em)for(const s of m.k){const act=s.r==route;h+=`<div class="s ${act?"act":""}" ${s.r?`data-r="${s.r}"`:`data-o="${s.t}"`}>${ic(s.i)}<em>${s.t}</em>${s.k?ic(open[s.t]?"cd":"cr","chv"):""}</div>`;if(s.k&&open[s.t])for(const c of s.k)h+=`<div class="s l2 ${c.r==route?"act":""}" data-r="${c.r}">${ic(c.i)}<em>${c.t}</em></div>`}}nv.innerHTML=h;}__emit();}
{const __b=$("#brnd");if(__b&&!__reactShell)__b.onclick=()=>go("dash");}
{const __hi=$("#hi");if(__hi&&!__reactShell){__hi.innerHTML=[["back","Back"],["users","Users"],["filec","Activity log"],["user","Profile"],["out","Logout"]].map(([i,t])=>`<button title="${t}">${ic(i,"hic")}</button>`).join("");__hi.onclick=e=>{const b=e.target.closest("button");if(b)toast(b.title+" – not part of the Environmental Monitoring prototype")};}}
{const __nv=$("#nav");if(__nv&&!__reactShell)__nv.onclick=e=>{const t=e.target.closest("[data-r],[data-o],[data-m]");if(!t)return;if(t.dataset.r)go(t.dataset.r);else if(t.dataset.o){open[t.dataset.o]=!open[t.dataset.o];nav()}else if(!t.classList.contains("open"))toast("Not part of the Environmental Monitoring prototype")};}
/* Print / Save as PDF: every Print button goes through here. If the browser blocks printing (e.g. a sandboxed preview) the user is told how to get the PDF. */
let PRN_OK=false;addEventListener("beforeprint",()=>{PRN_OK=true});
function doPrint(){PRN_OK=false;try{window.print()}catch(e){}setTimeout(()=>{if(!PRN_OK)toast("Printing is blocked in this preview – open the HTML file in your browser, press Print and choose 'Save as PDF'")},800)}
function toast(t){
 if(__uiHandlers.onToast){__uiHandlers.onToast(String(t??""));return;}
 const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)
}
/* ---- Confirmation + remark: every "Submit" button (or any button given cf:{}) asks for confirmation first ---- */
const CONF={remark:""},CONF_REQ=true; /* remark is mandatory on every e-signature submit */
function askConfirm(o){
 const req=o.req??CONF_REQ;
 let settled=false;
 const finishCancel=()=>{if(settled)return;settled=true;if(o.cancel)o.cancel()};
 if(__uiHandlers.onConfirm){
  __uiHandlers.onConfirm({
   title:o.title||"Electronic Signature",
   message:o.msg||"Confirm this controlled action",
   requireRemark:Boolean(req),
   onConfirm:(r)=>{if(settled)return;settled=true;CONF.remark=r||"";try{o.ok(r||"")}finally{CONF.remark=""}},
   onCancel:finishCancel
  });
  return;
 }
 const v=document.createElement("div");v.className="ov cfo";
 v.innerHTML=`<div class="md cfm"><h3>${o.title||"Confirm Submission"}</h3><div class="bd"><div class="cfq">${o.msg}</div><div class="f${req?" rq":""}"><label>Remark${req?"":" (optional)"}</label><textarea class="i" id="cf_rm" rows="3" placeholder="${req?"Remark is required":"Enter remark"}"></textarea></div></div><div class="ft"></div></div>`;
 const ft=v.querySelector(".ft"),mk=(t,c,f)=>{const x=document.createElement("button");x.type="button";x.className="btn "+c;x.textContent=t;x.onclick=f;ft.append(x)};
 mk("Cancel","g",()=>{finishCancel();v.remove()});
 mk("Confirm","",()=>{if(settled)return;const r=v.querySelector("#cf_rm").value.trim();if(req&&!r){toast("Enter a remark to continue");return}settled=true;v.remove();CONF.remark=r;try{o.ok(r)}finally{CONF.remark=""}});
 document.body.append(v);v.querySelector("#cf_rm").focus()}
const reqOk=o=>[...o.querySelectorAll(".f.rq")].every(f=>[...f.querySelectorAll("input:not([type=checkbox]):not([type=button]):not([type=hidden]):not(.dpn),select,textarea")].filter(e=>!e.disabled).every(e=>String(e.value).trim()!==""));
/* ---- Inline field validation (Lab Iconics style: red message directly beneath each invalid field) ---- */
const clearFErrs=root=>{const R=root||document;R.querySelectorAll(".f.has-err,.sto-r.has-err").forEach(f=>f.classList.remove("has-err"));R.querySelectorAll(".ferr-in").forEach(x=>x.classList.remove("ferr-in"));R.querySelectorAll(".ferr-blk").forEach(x=>x.classList.remove("ferr-blk"));R.querySelectorAll(".ferr").forEach(x=>x.remove())};
const setFErr=(el,msg)=>{
 if(!el)return null;
 const dp=el.closest&&el.closest(".dp");
 if(dp)el=dp;
 const f=el.closest&&el.closest(".f,.sto-r");
 if(f){
  f.classList.add("has-err");
  el.classList.add("ferr-in");
  let d=f.querySelector(":scope>.ferr");
  if(!d){d=document.createElement("div");d.className="ferr";f.append(d)}
  d.textContent=msg;
  return d;
 }
 el.classList.add("ferr-in");
 const host=el.parentElement||el;
 let d=host.querySelector(":scope>.ferr");
 if(!d){d=document.createElement("div");d.className="ferr";if(el.nextSibling)host.insertBefore(d,el.nextSibling);else host.append(d)}
 d.textContent=msg;
 return d;
};
const setBlkErr=(el,msg)=>{
 if(!el)return null;
 el.classList.add("ferr-blk");
 let d=el.querySelector(":scope>.ferr");
 if(!d){d=document.createElement("div");d.className="ferr";el.append(d)}
 d.textContent=msg;
 return d;
};
const focusFirstErr=root=>{const R=root||document,e=R.querySelector(".ferr-in,.ferr-blk,.ferr");if(e&&e.scrollIntoView)e.scrollIntoView({behavior:"smooth",block:"center"});const inp=R.querySelector("input.ferr-in:not([type=hidden]),select.ferr-in,textarea.ferr-in,.dp.ferr-in>input.i");if(inp&&inp.focus)inp.focus()};
const clearFieldErr=t=>{
 if(!t||!t.closest)return;
 const row=t.closest(".f.has-err,.sto-r.has-err");
 if(row){row.classList.remove("has-err");row.querySelectorAll(".ferr-in").forEach(x=>x.classList.remove("ferr-in"));const er=row.querySelector(":scope>.ferr");if(er)er.remove()}
 else{
  const dp=t.closest(".dp.ferr-in");
  if(dp){dp.classList.remove("ferr-in");const nx=dp.parentElement&&dp.parentElement.querySelector(":scope>.ferr");if(nx)nx.remove()}
  else if(t.classList&&t.classList.contains("ferr-in")){t.classList.remove("ferr-in");const nx=t.parentElement&&t.parentElement.querySelector(":scope>.ferr");if(nx)nx.remove()}
 }
 const blk=t.closest(".ferr-blk");
 if(blk){blk.classList.remove("ferr-blk");const er=blk.querySelector(":scope>.ferr");if(er)er.remove()}
};
["input","change"].forEach(ev=>document.addEventListener(ev,e=>clearFieldErr(e.target),true));
function modal(title,body,btns){const o=document.createElement("div");o.className="ov";o.innerHTML=`<div class="md"><h3>${title}</h3><div class="bd">${body}</div><div class="ft"></div></div>`;const ft=o.querySelector(".ft"),close=()=>o.remove();btns.concat([{t:"Close",c:"g"}]).forEach(b=>{const x=document.createElement("button");x.type="button";x.className="btn "+(b.c||"");x.textContent=b.t;
 x.onclick=()=>{const run=()=>{if(!b.f||b.f(o)!==false)close()},cf=b.cf===false?null:(b.cf||(/\b(submit|sign|approve|validate|revert|reject|terminate|disable|hold|not perform)\b/i.test(b.t)?{}:null));
  if(!b.f||!cf)return run();
  if(b.pre){if(!b.pre(o))return;} /* validation failed: never bypass e-signature or submit */
  else if(!reqOk(o)){return run();} /* legacy form without pre: let the form show its own message first */
  askConfirm({title:cf.title||"Electronic Signature",msg:cf.msg||`Confirm <b>${b.t}</b>?<span class="cfs">${title}</span>`,req:cf.req??CONF_REQ,ok:run})};
 ft.append(x)});document.body.append(o)}
const kv=a=>`<div class="kv">${a.map(([k,v])=>`<div class="kvi"><b>${k}</b><span>${v}</span></div>`).join("")}</div>`;
const opts=(a,ph)=>`<option value="">${ph}</option>`+a.map(x=>`<option>${x}</option>`).join("");
const fld=(l,c)=>`<div class="f"><label>${l}</label>${c}</div>`;
function list({title,btn,tabs,key,cols,data,row,click,empty,fields,gdate,glabel,gdates}){
 const stp=v=>String(v==null?"":v).replace(/<[^>]*>/g," "),DT1=/\d{1,2}-[A-Za-z]{3}-\d{4}/,ac=cols.map((c,i)=>[c,i]).filter(([c])=>c&&c!="Action"),
  flds=fields||ac.map(([c,i])=>[c,r=>row(r)[i]]),
  dts=gdates||(gdate?[{l:glabel||"Generated On",f:gdate}]:null)||(a=>a.length?a:null)(ac.filter(([c,i])=>data.some(r=>DT1.test(stp(row(r)[i])))).map(([c,i])=>({l:c,f:r=>(stp(row(r)[i]).match(new RegExp(DT1.source,"g"))||[]).map(pD).filter(Boolean)})));
 let rows=data;const all=tabs?tabs.map((t,i)=>i?data.filter(r=>[].concat(key(r)).includes(t)):data):[data];
 if(tabs)rows=all[ui.tab];if(ui.q){const q=ui.q.toLowerCase(),fd=ui.f?flds[ui.f-1]:null;rows=rows.filter(r=>fd?String(fd[1](r)).replace(/<[^>]*>/g," ").toLowerCase().includes(q):JSON.stringify(r).toLowerCase().includes(q))}
 if(dts)dts.forEach((g,i)=>{const R=(ui.d||{})[i];if(R&&(R.f||R.t))rows=rows.filter(r=>[].concat(g.f(r)).some(d=>d&&(!R.f||d>=R.f)&&(!R.t||d<=R.t)))});
 rows=ui.rev?[...rows].reverse():[...rows].reverse();if(ui.rev)rows.reverse();
 $("#pg").innerHTML=`<div class="pt"><h1>${title}</h1><div class="pb"><button class="btn o" id="pp">${ic("print")}Print</button><button class="btn o" id="pd">${ic("dl")}Download</button>${btn?`<button class="btn" id="nb">${btn[0]}</button>`:""}</div></div>
 ${tabs?`<div class="tabs">${tabs.map((t,i)=>`<div class="tab ${i==ui.tab?"on":""}" data-t="${i}">${t}<i>${all[i].length}</i></div>`).join("")}</div>`:""}
 <div class="tb"><div class="sr">${ic("search")}<input id="q" placeholder="Enter Search Param" value="${ui.q}"></div><div class="ss">${ic("sort")}<select id="sfld"><option value="0">Created On</option>${flds.map((f,i)=>`<option value="${i+1}" ${ui.f==i+1?"selected":""}>${f[0]}</option>`).join("")}</select>${ic("cd","cvd")}</div><button class="btn o" id="zs">${ic("lines")}${ui.rev?"A-Z":"Z-A"}</button><button class="btn g" id="rs">Reset</button><button class="ib" id="mf" title="More filters">${ic("dch")}</button></div>
 ${dts&&ui.adv?`<div class="flow" id="advp" style="display:flex;flex-direction:column;gap:10px"><b>Advanced Filter</b>${dts.map((g,i)=>{const R=(ui.d||{})[i]||{},de=(ui.de||{})[i]||"";return`<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span style="min-width:200px"><b>${g.l}</b></span><span>From ${dpk("adf"+i,"",R.f||"")}</span><span>To ${dpk("adt"+i,"",R.t||"")}</span>${de?`<div class="ferr" style="flex:0 0 100%;margin:-4px 0 0 214px">${esc(de)}</div>`:""}</div>`}).join("")}</div>`:""}
 <div class="tblw lst-w"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.length?rows.map((r,i)=>`<tr class="${click?"c":""}" data-i="${data.indexOf(r)}">${row(r).map(c=>`<td>${c}</td>`).join("")}</tr>`).join(""):`<tr><td class="empty" colspan="${cols.length}">${empty||"No records available"}</td></tr>`}</tbody></table></div>`;
 if(btn)$("#nb").onclick=()=>go(btn[1],1);
 document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{ui.tab=+t.dataset.t;render()});
 $("#q").oninput=e=>{ui.q=e.target.value;const p=e.target.selectionStart;render();const q=$("#q");q.focus();q.setSelectionRange(p,p)};
 $("#pp").onclick=()=>{const keep=cols.map((c,i)=>c=="Action"||/^<input/i.test(c)?-1:i).filter(i=>i>=0),t=$("#pg table"),hRow=keep.map(i=>cols[i]),bRows=[...t.rows].slice(1).filter(r=>!r.querySelector(".empty")).map(r=>keep.map(i=>r.cells[i].textContent.replace(/\s+/g," ").trim()));openPrintPreview(title,`${bRows.length} record${bRows.length==1?"":"s"} · Tab: ${tabs?tabs[ui.tab]||"All":"All"}`,hRow,bRows)};$("#mf").onclick=()=>{if(!dts)return toast("No additional filters for this list");ui.adv=!ui.adv;render()};
 {const sf=$("#sfld");if(sf)sf.onchange=()=>{ui.f=+sf.value;render()}}
 if(dts&&ui.adv)dts.forEach((g,i)=>{const f=$("#adf"+i),t=$("#adt"+i);[f,t].forEach(el=>el.onchange=()=>{const a=dget(f),b=dget(t);ui.d=ui.d||{};ui.de=ui.de||{};if(a&&b&&a>b){ui.d[i]={f:a,t:""};ui.de[i]="From date cannot be after To date."}else{ui.d[i]={f:a,t:b};delete ui.de[i]}render()})})
 $("#pd").onclick=()=>{const keep=cols.map((c,i)=>c=="Action"||/^<input/i.test(c)?-1:i).filter(i=>i>=0),t=$("#pg table"),hRow=keep.map(i=>cols[i]),bRows=[...t.rows].slice(1).filter(r=>!r.querySelector(".empty")).map(r=>keep.map(i=>r.cells[i].textContent.replace(/\s+/g," ").trim()));exportCsvFile(title.replace(/\W+/g,"_")+".csv",hRow,bRows)};
 $("#zs").onclick=()=>{ui.rev=!ui.rev;render()};$("#rs").onclick=()=>{ui={tab:0,q:"",rev:false};render()};
 document.querySelectorAll("tbody tr.c").forEach(tr=>tr.onclick=e=>{if(e.target.closest("button,input"))return;click(data[+tr.dataset.i])});
 document.querySelectorAll("[data-a]").forEach(b=>b.onclick=e=>{e.stopPropagation();ACT[b.dataset.a](data[+b.closest("tr").dataset.i])});
}
const D=i=>{const[y,m,d]=i.split("-");return d+"-"+M[m-1]+"-"+y},iso=d=>d.toISOString().slice(0,10),TODAY=(d=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate()))(new Date());
const addF=(i,n,u)=>{const d=new Date(i+"T00:00:00Z");if(u=="Months")d.setUTCMonth(d.getUTCMonth()+n);else if(u=="Years")d.setUTCFullYear(d.getUTCFullYear()+n);else d.setUTCDate(d.getUTCDate()+(u=="Hours"?Math.max(1,Math.ceil(n/24)):n));return iso(d)};
const pD=v=>{const m=/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/.exec((v||"").trim());if(!m)return"";const mi=M.indexOf(m[2].toUpperCase());if(mi<0)return"";const d=new Date(Date.UTC(+m[3],mi,+m[1]));return d.getUTCMonth()==mi&&d.getUTCDate()==+m[1]?iso(d):""},dget=el=>pD(el.value);
const dpk=(id,cls,v,min)=>`<span class="dp"><input class="i ${cls}" ${id?`id="${id}"`:""} type="text" maxlength="11" autocomplete="off" placeholder="DD-MMM-YYYY" value="${v?D(v):""}"><input type="date" class="dpn" tabindex="-1" value="${v||""}" ${min?`min="${min}"`:""}><button type="button" class="dpb" tabindex="-1" title="Pick date">${ic("cal")}</button></span>`;
(()=>{let pop=null,own=null;const close=()=>{if(pop){pop.remove();pop=null;own=null}},MNs=["January","February","March","April","May","June","July","August","September","October","November","December"],WDs=["Su","Mo","Tu","We","Th","Fr","Sa"];
const place=w=>{if(!pop)return;const r=w.getBoundingClientRect(),h=pop.offsetHeight,wd=pop.offsetWidth;let top=r.bottom+4;if(top+h>innerHeight-8&&r.top-h-4>8)top=r.top-h-4;let left=Math.min(Math.max(8,r.right-wd),innerWidth-wd-8);if(r.left+wd<innerWidth-8)left=Math.max(8,r.left);pop.style.top=Math.max(8,top)+"px";pop.style.left=left+"px"};
const open=w=>{close();own=w;const t=w.querySelector("input[type=text]"),n=w.querySelector(".dpn"),min=n.getAttribute("min")||"",sel=dget(t)||n.value||"",base=sel||(min&&min>TODAY?min:TODAY);let y=+base.slice(0,4),m=+base.slice(5,7)-1;
 pop=document.createElement("div");pop.className="dpp";document.body.appendChild(pop);
 const pick=v=>{t.value=D(v);n.value=v;close();t.dispatchEvent(new Event("change",{bubbles:true}));t.focus()};
 const draw=()=>{const first=new Date(Date.UTC(y,m,1)),lead=first.getUTCDay(),start=new Date(Date.UTC(y,m,1-lead));let c="";for(let i=0;i<42;i++){const d=new Date(start.getTime()+i*864e5),k=iso(d);c+=`<button type="button" class="dd ${d.getUTCMonth()!=m?"o":""} ${k==TODAY?"t":""} ${k==sel?"s":""}" data-v="${k}" ${min&&k<min?"disabled":""}>${d.getUTCDate()}</button>`}
  pop.innerHTML=`<div class="dh"><button type="button" data-n="-1" title="Previous month">&#8249;</button><select class="dm">${MNs.map((x,i)=>`<option value="${i}" ${i==m?"selected":""}>${x}</option>`).join("")}</select><select class="dy">${Array.from({length:61},(_,i)=>y-30+i).map(v=>`<option ${v==y?"selected":""}>${v}</option>`).join("")}</select><button type="button" data-n="1" title="Next month">&#8250;</button></div><div class="dg">${WDs.map(x=>`<div class="dw">${x}</div>`).join("")}${c}</div><div class="df"><button type="button" data-a="clear">Clear</button><button type="button" data-a="today" ${min&&TODAY<min?"disabled":""}>Today</button></div>`;
  pop.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{m+=+b.dataset.n;if(m<0){m=11;y--}if(m>11){m=0;y++}draw()});
  pop.querySelector(".dm").onchange=e=>{m=+e.target.value;draw()};pop.querySelector(".dy").onchange=e=>{y=+e.target.value;draw()};
  pop.querySelectorAll(".dd").forEach(b=>b.onclick=()=>pick(b.dataset.v));
  pop.querySelector("[data-a=today]").onclick=()=>pick(TODAY);
  pop.querySelector("[data-a=clear]").onclick=()=>{t.value="";n.value="";close();t.dispatchEvent(new Event("change",{bubbles:true}))};place(w)};
 draw()};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".dpb");if(b){const w=b.parentElement,t=w.querySelector("input[type=text]");if(t.disabled)return;if(pop&&own===w){close();return}open(w);return}if(pop&&!pop.contains(e.target))close()});
document.addEventListener("mousedown",e=>{if(e.target.closest&&e.target.closest(".dpb"))e.preventDefault()});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&pop){e.stopPropagation();close()}},true);
addEventListener("resize",close);document.addEventListener("scroll",e=>{if(pop&&!pop.contains(e.target))close()},true)})();
document.addEventListener("change",e=>{const n=e.target;if(n.classList&&n.classList.contains("dpn")){const t=n.parentElement.querySelector("input[type=text]");t.value=n.value?D(n.value):"";t.dispatchEvent(new Event("change",{bubbles:true}))}});
document.addEventListener("focusout",e=>{const t=e.target;if(!t.matches||!t.matches(".dp input[type=text]")||!t.value.trim())return;const n=t.parentElement.querySelector(".dpn"),i=dget(t);if(i){t.value=D(i);n.value=i;clearFieldErr(t);t.dispatchEvent(new Event("change",{bubbles:true}))}else{t.value=n.value?D(n.value):"";setFErr(t,"Enter date as DD-MMM-YYYY, e.g. 20-FEB-2027.")}});
const addD=(i,n)=>{const d=new Date(i+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const BL={
"Sterile Manufacturing Block (SMB-01)":["Aseptic Filling Room (AFR-01)","Compounding Room (CMP-01)","Vial Washing and Depyrogenation Room (VWD-01)","Autoclave Unloading Room (AUL-01)","Grade B Gowning Room (GWN-B01)","Material Airlock (MAL-01)"],
"Oral Solid Dosage Block (OSD-01)":["Dispensing Booth (DSP-01)","Granulation Room (GRN-01)","Tablet Compression Room (TBC-01)","Coating Room (COT-01)","Capsule Filling Room (CAP-01)"],
"Quality Control Laboratory Block (QCL-01)":["Microbiology Laboratory (MBL-01)","Sterility Testing Room (STT-01)","Media Preparation Room (MPR-01)","Chemical Analysis Laboratory (CAL-01)","Instrumentation Room (INS-01)"],
"Packaging Block (PKG-01)":["Primary Packaging Hall (PPH-01)","Secondary Packaging Hall (SPH-01)","Line Clearance Room (LCR-01)"],
"Warehouse and Stores (WHS-01)":["Raw Material Store (RMS-01)","Sampling Booth (SMP-01)","Cold Storage Room (CLD-01)","Finished Goods Store (FGS-01)"],
"Utilities Block (UTL-01)":["Purified Water Generation Room (PWG-01)","WFI Loop Room (WFI-01)","Clean Steam Plant Room (CSP-01)","HVAC Plant Room (HVC-01)","Compressed Air and Nitrogen Room (CAN-01)"]};
const DEPT=["Quality Assurance (QA)","Quality Control (QC)","Microbiology (MB)","Production - Sterile (PRD-ST)","Production - Oral Solid Dosage (PRD-OSD)","Packaging (PKG)","Warehouse and Stores (WH)","Engineering and Utilities (ENG)","Research and Development (RD)"];
const DAYS={"One-time":0,"Daily":1,"Weekly":7,"Monthly":30,"Quarterly":91,"Half-yearly":182,"Yearly":365};
/* Industry profiles: only labels/options change, the workflow stays the same */
const IND={
"General":{u:"CFU",areas:["Area 1","Area 2","Utility"],meth:["Sampling","Swab"],xl:"Category",xo:["Standard","Critical"]},
"Pharmaceutical":{u:"CFU",areas:["Cleanroom","Changing Room","Air Lock","Preparation Area","Utility / HVAC"],meth:["Active Air","Settle Plate","Contact Plate","Surface Swab","Personnel (Glove Print)"],xl:"Sampling State",xo:["At Rest","In Operation"]},
"Food & Beverage":{u:"CFU",areas:["Production Line","Packing Area","Raw Material Store","Cold Room","Utilities"],meth:["Surface Swab","Air Sampling","Water Sampling","Personnel Swab"],xl:"Hygiene Zone",xo:["Zone 1 (Food contact)","Zone 2","Zone 3","Zone 4"]},
"Cosmetics & Personal Care":{u:"CFU",areas:["Manufacturing","Filling","Packing","Water System"],meth:["Air Sampling","Surface Swab","Water Sampling"],xl:"Risk Level",xo:["High","Medium","Low"]},
"Medical Devices":{u:"CFU",areas:["Assembly","Cleanroom","Packaging","Sterilisation"],meth:["Air Sampling","Surface Swab","Bioburden"],xl:"Grade/ISO",xo:["Controlled","Critical","Non-critical"]},
"Water & Environmental":{u:"CFU/100 mL",areas:["Intake","Treatment","Storage","Distribution"],meth:["Water Sampling","Surface Swab"],xl:"Sample Type",xo:["Routine","Special"]}};
const FDA=["ISO 5","ISO 6","ISO 7","ISO 8","ISO NA"],EU=["Grade A","Grade B","Grade C","Grade D"];
let ind="General";const IN=()=>IND[ind];
const db={grades:[...FDA,...EU].map(n=>({n,id:n,d:"",st:"Active",c:"26-OCT-2026 02:09 PM"})),
locs:[],scheds:[],samples:[],audit:[],coas:[]};
let seq={s:0,ar:0,coa:0};
const aud=(ty,d)=>{const msg=d+(CONF.remark?" · Remark: "+esc(CONF.remark):"");db.audit.push({t:fmt(),ty,d:msg});if(__uiHandlers.onAudit)__uiHandlers.onAudit(ty,msg);};
/* Active application users available for dropdowns; populated dynamically from Firestore */
const __SEED_USERS=["Vishnu Ajith","Anita Rao","Rahul Sharma","Priya Nair","Suresh Kumar","Meena Iyer"];
let APP_USERS=[];
/* Sample ID: one global serial sequence across all schedules, assigned once on initial submission */
const nextSampleId=()=>"SMP-EM-26-"+String(++seq.ar).padStart(4,"0");
db.incharge=db.incharge||{};const icKey=(c,lid)=>c.id+"|"+c.due+"|"+lid;
const gl=n=>db.grades.find(g=>g.n==n)||{lim:0,u:""};
const code=x=>(x.match(/\(([^)]+)\)/)||[0,x])[1];
const noDS=ids=>[].concat(ids||[]).filter(pid=>{const l=db.locs.find(x=>pid.startsWith(x.id+"/")),p=l&&l.pts.find(q=>l.id+"/"+q.sp==pid);return !(p&&p.ds)});
const mkSample=(sc,l,due,end)=>db.samples.push({sch:sc.id,loc:l.id,g:l.g,m:l.m,due,end:end||"",stage:"Due",ar:""});
const pointsOf=l=>l.pts.map(p=>({id:l.id+"/"+p.sp,sp:p.sp,r:l.r,g:p.g,m:p.m,scope:p.scope,ms:p.methods.map(x=>x.m)})),actPts=()=>db.locs.filter(l=>l.st=="Active").flatMap(pointsOf);
const addPt=(bk,dc,rm,sp_,g,scope,ds,m,ss,lt,st,c,la)=>{const b=Object.keys(BL).find(k=>code(k)==bk),d=DEPT.find(k=>code(k)==dc),r=BL[b].find(k=>code(k)==rm),id=`${bk}/${dc}/${rm}`;let l=db.locs.find(x=>x.id==id);if(!l)db.locs.push(l={id,b,dept:d,r,pts:[],st,c,la:la=="--"?"":la});{const ml=[].concat(m);l.pts.push({sp:sp_,g,scope,ds,d:"",methods:ml.map(x=>({m:x,ss,lt})),m:ml.join(", ")})}};
[["SMB-01","PRD-ST","AFR-01","PT-1","ISO 5","Air","EM-DS-001 Air Sampling",["Particle Count","Air Sampling","Settle Plate","MD8 Air Sampler"],"At Rest","Alert & Action","Active","04-NOV-2026 04:34 PM","--"],
["SMB-01","PRD-ST","AFR-01","PT-2","ISO 5","Surfaces","EM-DS-002 Surface Sampling",["Finger Dab","Machine Swab","Surface Monitoring"],"At Rest","Alert & Action","Active","04-NOV-2026 04:34 PM","--"],
["SMB-01","PRD-ST","GWN-B01","PT-1","ISO 7","Personnel","EM-DS-003 Personnel Monitoring",["Finger Dab","Surface Monitoring"],"In Operation","Alert & Action","Active","06-NOV-2026 10:40 AM","--"],
["SMB-01","PRD-ST","CMP-01","PT-1","ISO 7","Air","EM-DS-001 Air Sampling",["MD8 Air Sampler","Settle Plate"],"In Operation","Alert & Action","Active","09-NOV-2026 11:05 AM","--"],
["QCL-01","MB","MBL-01","PT-1","ISO 7","Air","EM-DS-001 Air Sampling",["Petri Air Sampler","Settle Plate"],"At Rest","Alert Limit","Active","10-NOV-2026 02:41 PM","--"],
["OSD-01","PRD-OSD","TBC-01","PT-1","ISO 8","Air","EM-DS-001 Air Sampling",["Settle Plate","Air Sampling"],"In Operation","Action Limit","Active","12-NOV-2026 09:30 AM","--"],
["UTL-01","ENG","WFI-01","PT-1","ISO NA","Water","EM-DS-004 Water Sampling",["Surface Monitoring"],"In Operation","Alert & Action","Reverted","13-NOV-2026 03:15 PM","16-NOV-2026 11:20 AM"],
["WHS-01","WH","CLD-01","PT-1","ISO NA","Surfaces","EM-DS-002 Surface Sampling",["Machine Swab","Surface Monitoring"],"At Rest","Alert Limit","Pending Approval","17-NOV-2026 10:05 AM","--"],
["PKG-01","PKG","PPH-01","PT-1","ISO 8","Air","EM-DS-001 Air Sampling",["Settle Plate","Air Sampling"],"In Operation","Alert & Action","Pending Approval","18-NOV-2026 04:22 PM","--"],
["SMB-01","PRD-ST","VWD-01","PT-1","ISO 7","Air","EM-DS-001 Air Sampling",["Air Sampling","Settle Plate","MD8 Air Sampler"],"At Rest","Alert & Action","Active","19-NOV-2026 09:10 AM","--"],
["SMB-01","PRD-ST","VWD-01","PT-2","ISO 7","Surfaces","EM-DS-002 Surface Sampling",["Finger Dab","Machine Swab","Surface Monitoring"],"At Rest","Alert & Action","Active","19-NOV-2026 09:10 AM","--"],
["SMB-01","PRD-ST","VWD-01","PT-3","ISO 8","Personnel","EM-DS-003 Personnel Monitoring",["Finger Dab","Surface Monitoring"],"In Operation","Alert & Action","Active","19-NOV-2026 09:10 AM","--"],
["SMB-01","PRD-ST","MAL-01","PT-1","ISO 8","Air","EM-DS-001 Air Sampling",["Settle Plate","Air Sampling"],"In Operation","Alert Limit","Active","19-NOV-2026 11:30 AM","--"],
["SMB-01","PRD-ST","MAL-01","PT-2","ISO 8","Surfaces","EM-DS-002 Surface Sampling",["Machine Swab","Surface Monitoring","Finger Dab"],"In Operation","Alert Limit","Active","19-NOV-2026 11:30 AM","--"],
["OSD-01","PRD-OSD","GRN-01","PT-1","ISO 8","Air","EM-DS-001 Air Sampling",["Settle Plate","Air Sampling","MD8 Air Sampler"],"In Operation","Action Limit","Active","20-NOV-2026 10:15 AM","--"],
["OSD-01","PRD-OSD","GRN-01","PT-2","ISO 8","Surfaces","EM-DS-002 Surface Sampling",["Machine Swab","Surface Monitoring"],"In Operation","Action Limit","Active","20-NOV-2026 10:15 AM","--"],
["QCL-01","MB","STT-01","PT-1","ISO 5","Air","EM-DS-001 Air Sampling",["Air Sampling","Settle Plate","Petri Air Sampler"],"At Rest","Alert & Action","Active","20-NOV-2026 02:20 PM","--"],
["QCL-01","MB","STT-01","PT-2","ISO 5","Surfaces","EM-DS-002 Surface Sampling",["Finger Dab","Machine Swab","Surface Monitoring"],"At Rest","Alert & Action","Active","20-NOV-2026 02:20 PM","--"],
["PKG-01","PKG","SPH-01","PT-1","ISO 8","Air","EM-DS-001 Air Sampling",["Settle Plate","Air Sampling"],"In Operation","Alert & Action","Active","21-NOV-2026 09:45 AM","--"],
["PKG-01","PKG","SPH-01","PT-2","ISO 8","Surfaces","EM-DS-002 Surface Sampling",["Machine Swab","Finger Dab"],"In Operation","Alert & Action","Active","21-NOV-2026 09:45 AM","--"]].forEach(r=>addPt(...r));
{const mm=(l,pt,m)=>db.locs.find(x=>x.id==l).pts.find(p=>p.sp==pt).methods.find(x=>x.m==m),rw=(op,v,uom,desc)=>({c1:{op,v},j:"",c2:{op:"",v:""},dec:"0",uom,desc});
 Object.assign(mm("SMB-01/PRD-ST/GWN-B01","PT-1","Finger Dab"),{lt:"Alert & Action",limits:{alert:[rw(">","3","CFU/glove","Not more than 3 CFU per glove print")],action:[rw(">","5","CFU/glove","Not more than 5 CFU per glove print")]}});
 Object.assign(mm("SMB-01/PRD-ST/GWN-B01","PT-1","Surface Monitoring"),{lt:"Qualitative",pass:["No growth"],fail:["Growth observed"]});
 Object.assign(mm("SMB-01/PRD-ST/AFR-01","PT-1","Particle Count"),{lt:"Alert & Action",limits:{alert:[rw(">","2800","Particles/m³","Not more than 2,800 particles/m³ (≥ 0.5 µm) – sample value, edit as per your limits")],action:[rw(">","3520","Particles/m³","Not more than 3,520 particles/m³ (≥ 0.5 µm) – sample value, edit as per your limits")]}})}
{const Ps=pointsOf(db.locs[0]),sc={id:"SCH-0001",name:"Weekly Aseptic Area Monitoring",locs:Ps.map(p=>p.id),fn:7,fu:"Days",freq:"7 Days",tol:1,items:Ps.flatMap(P=>P.ms.map(m=>({loc:P.id,m,due:TODAY,end:addF(TODAY,12,"Months"),nxt:addF(TODAY,7,"Days")}))),next:TODAY,st:"Active",reason:"",c:fmt()};db.scheds.push(sc);seq.s=1;sc.items.forEach(x=>{const P=Ps.find(p=>p.id==x.loc);mkSample(sc,{id:P.id,g:P.g,m:x.m},TODAY,x.end)})}
{const d=n=>addD(TODAY,n),mkSch=(id,name,fn,fu,tol,locId,its)=>{const ps=[].concat(locId).flatMap(i=>pointsOf(db.locs.find(x=>x.id==i))),sc={id,name,fn,fu,freq:fn+" "+(fn==1?fu.slice(0,-1):fu),tol,locs:[],items:[],next:"",st:"Active",reason:"",c:fmt()};its.forEach(([pi,m,due,end,mode])=>{const p=ps[pi],g={id:p.id,g:p.g,m};if(!sc.locs.includes(p.id))sc.locs.push(p.id);sc.items.push({loc:p.id,m,due,end,nxt:addF(due,fn,fu)});mkSample(sc,g,due,end);const x=db.samples[db.samples.length-1];const mm=/^S(\d?)(N?)$/.exec(mode||"");if(mm){let cur=x;for(let n=0;n<(+mm[1]||1);n++){cur.ar=nextSampleId();cur.stage="Sampled";cur.by="Vishnu Ajith";cur.on=D(cur.due);mkSample(sc,g,addF(cur.due,fn,fu),end);cur=db.samples[db.samples.length-1]}if(mm[2]){cur.stage="Not Performed";cur.reason="Area under maintenance";mkSample(sc,g,addF(cur.due,fn,fu),end)}}else if(mode=="N"){x.stage="Not Performed";x.reason="Equipment not available"}});sc.next=db.samples.filter(x=>x.sch==id&&x.stage=="Due").map(x=>x.due).sort()[0]||sc.items[0].due;db.scheds.push(sc);seq.s=Math.max(seq.s,+id.slice(-4)||0)};
mkSch("SCH-0002","Daily Gowning Room Monitoring",1,"Days",0,"SMB-01/PRD-ST/GWN-B01",[[0,"Finger Dab",d(-2),d(180),"S2"],[0,"Surface Monitoring",d(-2),d(180),"S"]]);
mkSch("SCH-0003","Weekly Compounding Area Monitoring",7,"Days",2,["SMB-01/PRD-ST/CMP-01","SMB-01/PRD-ST/GWN-B01"],[[0,"MD8 Air Sampler",d(2),d(180)],[0,"Settle Plate",d(2),d(180)],[1,"Finger Dab",d(2),d(180)],[1,"Surface Monitoring",d(2),d(180)]]);
mkSch("SCH-0004","Monthly Microbiology Lab Monitoring",1,"Months",3,"QCL-01/MB/MBL-01",[[0,"Petri Air Sampler",d(-1),d(365)],[0,"Settle Plate",d(-1),d(365),"N"]]);
const R=(pi,ms,due,end,mode)=>ms.map(m=>[pi,m,due,end,mode]),m0=addF(TODAY,-3,"Months"),q0=addD(addF(TODAY,-6,"Months"),3);
/* /4 Due Date + /3 Crossed (weekly, tol 2) */
mkSch("SCH-0005","Weekly Vial Washing Area Monitoring",7,"Days",2,"SMB-01/PRD-ST/VWD-01",[...R(0,["Air Sampling","Settle Plate"],d(-21),d(180),"S3"),...R(0,["MD8 Air Sampler"],d(-21),d(180),"S2"),...R(1,["Finger Dab","Machine Swab"],d(-21),d(180),"S3"),...R(1,["Surface Monitoring"],d(-21),d(180),"S2"),...R(2,["Finger Dab","Surface Monitoring"],d(-21),d(180),"S3")]);
/* /3 Tolerance (fortnightly, tol 3) */
mkSch("SCH-0006","Fortnightly Material Airlock Monitoring",14,"Days",3,["SMB-01/PRD-ST/MAL-01","SMB-01/PRD-ST/CMP-01"],[...R(0,["Settle Plate","Air Sampling"],d(-25),d(365),"S2"),...R(1,["Machine Swab","Surface Monitoring","Finger Dab"],d(-25),d(365),"S2"),...R(2,["MD8 Air Sampler","Settle Plate"],d(-25),d(365),"S2")]);
/* /4 Tolerance (monthly, tol 5) */
mkSch("SCH-0007","Monthly Oral Solid Dosage Area Monitoring",1,"Months",5,["OSD-01/PRD-OSD/GRN-01","OSD-01/PRD-OSD/TBC-01"],[...R(0,["Settle Plate","Air Sampling","MD8 Air Sampler"],addD(m0,3),d(500),"S3"),...R(1,["Machine Swab","Surface Monitoring"],addD(m0,3),d(500),"S3"),...R(2,["Settle Plate","Air Sampling"],addD(m0,3),d(500),"S3")]);
/* /4 Tolerance + /3 Crossed (daily, tol 1) */
mkSch("SCH-0008","Daily Sterility & Microbiology Monitoring",1,"Days",1,["QCL-01/MB/STT-01","QCL-01/MB/MBL-01"],[...R(0,["Air Sampling","Settle Plate"],d(-2),d(90),"S3"),...R(0,["Petri Air Sampler"],d(-2),d(90),"S2"),...R(1,["Finger Dab","Surface Monitoring"],d(-2),d(90),"S3"),...R(1,["Machine Swab"],d(-2),d(90),"S2"),...R(2,["Petri Air Sampler","Settle Plate"],d(-2),d(90),"S3")]);
/* /3 Tolerance + /2 Crossed (weekly, tol 1) */
mkSch("SCH-0009","Weekly Secondary Packaging Monitoring",7,"Days",1,"PKG-01/PKG/SPH-01",[...R(0,["Settle Plate","Air Sampling"],d(-13),d(180),"S2"),...R(1,["Machine Swab","Finger Dab"],d(-13),d(180),"S")]);
/* /3 Tolerance (quarterly, tol 7) */
mkSch("SCH-0010","Quarterly Tablet Compression Monitoring",3,"Months",7,"OSD-01/PRD-OSD/TBC-01",R(0,["Settle Plate","Air Sampling"],q0,d(730),"S2"));
/* /3 = 2 sampled + 2 not performed -> Completed with Not Performed in Schedules Initiated */
mkSch("SCH-0011","Fortnightly Gowning & Compounding Monitoring",14,"Days",2,["SMB-01/PRD-ST/GWN-B01","SMB-01/PRD-ST/CMP-01"],[...R(0,["Finger Dab"],d(-28),d(365),"S3"),...R(0,["Surface Monitoring"],d(-28),d(365),"S2N"),...R(1,["MD8 Air Sampler"],d(-28),d(365),"S2N"),...R(1,["Settle Plate"],d(-28),d(365),"S3")]);
/* /2 = every method not performed -> Not Performed in Schedules Initiated; /3 is Due Date in Schedule In Process */
mkSch("SCH-0012","Weekly Aseptic Filling Surface Monitoring",7,"Days",1,"SMB-01/PRD-ST/AFR-01",[...R(0,["Air Sampling","Settle Plate"],d(-14),d(365),"SN"),...R(1,["Finger Dab","Machine Swab"],d(-14),d(365),"SN")]);
/* disabled schedules: pending & in-progress tasks removed so they do not appear in Scheduled, Sampling, or Calendar */
const purgeScheduleSamples=id=>{const isRemovable=x=>x.sch==id&&x.stage!="COA Generated"&&!x.coa;const cnt=db.samples.filter(isRemovable).length;db.samples=db.samples.filter(x=>!isRemovable(x));const live=new Set(db.samples.filter(x=>x.sch==id).map(x=>x.sch+"|"+x.due));Object.keys(db.incharge||{}).forEach(k=>{if(k.startsWith(id+"|")){const p=k.split("|");if(!live.has(p[0]+"|"+p[1]))delete db.incharge[k]}});return cnt};
const disSch=(id,why)=>{const sc=db.scheds.find(x=>x.id==id);if(!sc)return;sc.st="Disabled";sc.reason=why;sc.next="";purgeScheduleSamples(id)};
mkSch("SCH-0013","Weekly Granulation Line Clearance Monitoring",7,"Days",1,"OSD-01/PRD-OSD/GRN-01",[...R(0,["Settle Plate"],d(-14),d(365),"S2"),...R(0,["Air Sampling","MD8 Air Sampler"],d(-14),d(365),"S"),...R(1,["Machine Swab"],d(-14),d(365),"S2"),...R(1,["Surface Monitoring"],d(-14),d(365),"S")]);disSch("SCH-0013","Production line decommissioned");
mkSch("SCH-0014","Daily Microbiology Bench Monitoring",1,"Days",0,"QCL-01/MB/MBL-01",[...R(0,["Petri Air Sampler"],d(-3),d(90),"S2"),...R(0,["Settle Plate"],d(-3),d(90),"S")]);disSch("SCH-0014","Schedule replaced by SCH-0008");
/* demo: the one schedule that stays with the logged-in user (see Monitoring In-charge note at the end of the script): gives records in Sampling/Incubation and Sample Logging */
mkSch("daily-PRD-oral-STR early-","Daily Oral Solid Dosage Early Monitoring",1,"Days",1,["OSD-01/PRD-OSD/GRN-01","OSD-01/PRD-OSD/TBC-01"],[[0,"Settle Plate",d(-1),d(90),"S"],[0,"Air Sampling",d(-1),d(90),"S"],[1,"Settle Plate",d(-1),d(90),"S"],[1,"Air Sampling",d(-1),d(90),"S"]])}
const ST4=["All","Active","Reverted","Pending Approval"];
const approve=o=>modal("Approval – "+(o.n||o.id),kv([["Name / ID",o.n||o.id],["Status",sp(o.st)]]),[{t:"Approve",f:()=>{o.st="Active";o.la=fmt();aud("Approval","Approved "+(o.n||o.id));toast("Approved");render()}},{t:"Revert",c:"rd",f:()=>{o.st="Reverted";o.la=fmt();aud("Approval","Reverted "+(o.n||o.id));toast("Reverted");render()}}]);
const btn=(a,t,c="")=>`<button class="btn sm ${c}" data-a="${a}">${t}</button>`;
const sch=s=>db.scheds.find(x=>x.id==s.sch)||{st:"Active"};
const itemOff=x=>{const sc=db.scheds.find(z=>z.id==x.sch);if(!sc||!sc.items)return false;const it=sc.items.find(i=>i.loc==x.loc&&i.m==x.m);return !it||(!!it.dis&&!it.del)};
const itemDel=x=>{const sc=db.scheds.find(z=>z.id==x.sch),it=sc&&sc.items&&sc.items.find(i=>i.loc==x.loc&&i.m==x.m);return !!(it&&it.del)};
const PI=id=>{const l=db.locs.find(x=>id.startsWith(x.id+"/")),p=l&&l.pts.find(q=>l.id+"/"+q.sp==id);return{loc:l?l.id:id,ds:p&&p.ds?p.ds.split(" ")[0]:"--"}};
const SB=["Scheduled","Due Date","Tolerance","Due Date Crossed","Sampling","Not Performed","Terminated","On Hold"];
const tst=(due,tol,held)=>held?"On Hold":TODAY<addD(due,-(tol||0))?"Scheduled":TODAY<due?"Tolerance":TODAY==due?"Due Date":"Due Date Crossed";
const tstat=x=>{const sc=sch(x);if(x.stage=="Due"&&x.sub)return"Sampling";if(x.stage=="Due")return tst(x.due,sc.tol,sc.st=="On Hold");if(x.stage=="Terminated"||(x.stage=="Not Performed"&&(x.term||/^Terminated\b/i.test(x.reason||""))))return"Terminated";return x.stage=="Not Performed"?"Not Performed":"Sampling"};
const ta=(id,ph="")=>`<textarea class="i" id="${id}" rows="3" placeholder="${ph}"></textarea>`;
const ACT={
perform:s=>{if(sch(s).st=="On Hold")return toast("Schedule is on hold – release it first");
 modal("Sampling – "+s.loc,fld("Sampled By",`<input class="i" id="sb" value="Vishnu Ajith">`)+fld("Sampling Date",`${dpk("sd","",TODAY,"")}`)+fld("Remarks",ta("sr")),[{t:"Confirm Sampling",pre:o=>{clearFErrs(o);let ok=true;if(!o.querySelector("#sb").value.trim()){setFErr(o.querySelector("#sb"),"Please enter Sampled By.");ok=false}if(!dget(o.querySelector("#sd"))){setFErr(o.querySelector("#sd"),"Please select Sampling Date (DD-MMM-YYYY).");ok=false}if(!ok)focusFirstErr(o);return ok},f:o=>{const by=o.querySelector("#sb").value.trim(),dt=dget(o.querySelector("#sd"));if(!by||!dt)return false;
 s.ar=s.ar||nextSampleId();s.stage="Sampled";s.by=by;s.on=D(dt);aud("Sampling","Sample "+s.ar+" taken at "+s.loc);
 const sc=sch(s);if(sc.fn&&sc.st=="Active"&&!itemOff(s)&&!itemDel(s)){const nd=addF(s.due,sc.fn,sc.fu);if(!s.end||nd<=s.end){db.samples.push({sch:sc.id,loc:s.loc,g:s.g,m:s.m,due:nd,end:s.end,stage:"Due",ar:""});sc.next=db.samples.filter(x=>x.sch==sc.id&&x.stage=="Due").map(x=>x.due).sort()[0]}}
 toast("Sample <b>"+esc(s.ar)+"</b> has been created.");render()}}])},
np:s=>modal("Not Performed – "+s.loc,fld("Reason",ta("rs2","Enter reason")),[{t:"Submit",pre:o=>{clearFErrs(o);if(!o.querySelector("#rs2").value.trim()){setFErr(o.querySelector("#rs2"),"Please enter Reason for not performing.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#rs2").value.trim();if(!v)return false;s.stage="Not Performed";s.termOn=D(TODAY);s.reason=v;aud("Sampling","Not performed: "+s.loc+" – "+v);toast("Method at <b>"+esc(s.loc)+"</b> has been marked as Not Performed.");render()}}]),
res:s=>{const g={u:IN().u};modal("Enter Result – "+s.ar,fld("Test Date",`${dpk("td","",TODAY,"")}`)+fld("Result ("+g.u+")",`<input type="number" min="0" step="any" class="i" id="rv">`)+fld("Observation / Finding",`<input class="i" id="ob" placeholder="Optional – e.g. organism or visual finding">`)+fld("Remarks",ta("rm")),[{t:"Submit Result",pre:o=>{clearFErrs(o);let ok=true;if(!dget(o.querySelector("#td"))){setFErr(o.querySelector("#td"),"Please select Test Date (DD-MMM-YYYY).");ok=false}if(o.querySelector("#rv").value===""){setFErr(o.querySelector("#rv"),"Please enter Result ("+g.u+").");ok=false}if(!ok)focusFirstErr(o);return ok},f:o=>{const v=o.querySelector("#rv").value,td=dget(o.querySelector("#td"));if(v===""||!td)return false;
 s.val=+v;s.u=g.u;s.obs=o.querySelector("#ob").value.trim()||"-";s.tdt=D(td);s.stage="Analysed";aud("Result","Result "+s.val+" "+g.u+" entered for "+s.ar);toast("Result for <b>"+esc(s.ar)+"</b> has been submitted for review.");render()}}])},
rev:s=>modal("Review – "+s.ar,kv([["Location",lk(PI(s.loc).loc,esc(s.loc))],["Grade/ISO",s.g],["Method",s.m],["Result",s.val+" "+s.u],["Observation",s.obs]])+fld("Reject Reason",ta("rj","Required only if rejecting")),[{t:"Approve",f:()=>{s.stage="Approved";s.appOn=fmt();aud("Approval","Approved result "+s.ar);toast("Result <b>"+esc(s.ar)+"</b> has been approved.");render()}},{t:"Reject",c:"rd",pre:o=>{clearFErrs(o);if(!o.querySelector("#rj").value.trim()){setFErr(o.querySelector("#rj"),"Please enter Reject Reason.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#rj").value.trim();if(!v)return false;s.stage="Sampled";s.rej=v;aud("Approval","Rejected "+s.ar+" – "+v);toast("Result <b>"+esc(s.ar)+"</b> has been returned for re-entry.");render()}}]),
gcoa:s=>{s.coa="COA-26-"+p2(++seq.coa).padStart(4,"0");s.stage="COA Generated";aud("COA","Generated "+s.coa);render();ACT.vcoa(s)},
vcoa:s=>modal(s.coa,`<div class="coa"><h4>CERTIFICATE OF ANALYSIS – ENVIRONMENTAL MONITORING</h4>${kv([["COA No.",s.coa],["Sample ID",s.ar],["Location",lk(PI(s.loc).loc,esc(s.loc))],["Grade/ISO",s.g],["Method",s.m],["Result",s.val+" "+s.u],["Approved On",s.appOn]])}</div>`,[{t:"Print",f:()=>{doPrint();return false}}]),
hold:sc=>{if(sc.st=="Disabled"||sc.st=="Terminated")return toast("Disabled schedule cannot be placed on hold");modal("Hold – "+sc.id,fld("Reason",ta("hr")),[{t:"Hold",pre:o=>{clearFErrs(o);if(!o.querySelector("#hr").value.trim()){setFErr(o.querySelector("#hr"),"Please enter Reason for holding this schedule.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#hr").value.trim();if(!v)return false;sc.st="On Hold";sc.reason=v;aud("Schedule","Held "+sc.id);toast("Schedule <b>"+esc(sc.id)+"</b> has been placed on hold.");render()}}])},
rel:sc=>{if(sc.st=="Disabled"||sc.st=="Terminated")return toast("Disabled schedule cannot be released");const nd=noDS(sc.locs);if(nd.length)return toast("Cannot release "+sc.id+": no datasheet configured for "+nd.map(x=>x.split("/").pop()).join(", "));askConfirm({title:"Electronic Signature",msg:`Release schedule <b>${esc(sc.id)}</b> back to Active status?`,ok:()=>{sc.st="Active";sc.reason="";aud("Schedule","Released "+sc.id);toast("Schedule <b>"+esc(sc.id)+"</b> has been released.");render()}})}};
const PAGES={};
/* Shared polished CSV export (UTF-8 BOM for Excel) & built-in printable report preview */
function exportCsvFile(filename,headers,rows){
 const q=v=>'"'+String(v??"").replace(/\r?\n/g," ").trim().replace(/"/g,'""')+'"';
 const csv="\uFEFF"+[headers,...rows].map(r=>r.map(q).join(",")).join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));a.download=filename||"report.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),800);
 toast("Exported <b>"+rows.length+"</b> row"+(rows.length==1?"":"s")+" to "+esc(filename||"report.csv"));
}
function openPrintPreview(title,subtitle,headers,rows,summaryPairs){
 const sumHtml=Array.isArray(summaryPairs)&&summaryPairs.length?`<div class="ppv-sum">${summaryPairs.map(([k,v])=>`<div class="ppv-kpi"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>`:"";
 const tblHtml=rows.length?`<div class="tblw ppv-tw"><table class="ppv-tbl"><thead><tr>${headers.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v??"")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<div class="dc-ebox" style="margin:18px auto">No records available to preview.</div>`;
 const body=`<div class="ppv-doc"><div class="ppv-hdr"><div><h2>LAB ICONICS LIMS-ELN</h2><div class="ppv-ttl">${esc(title)}</div>${subtitle?`<div class="ppv-sub">${esc(subtitle)}</div>`:""}</div><div class="ppv-meta"><div><b>Generated:</b> ${esc(fmt())}</div><div><b>By:</b> ${esc(ME)}</div><div><b>Industry:</b> ${esc(ind)}</div><div><b>Records:</b> ${rows.length}</div></div></div>${sumHtml}${tblHtml}<div class="ppv-ftr"><span>Environmental Monitoring Report · ${esc(title)}</span><span>Page 1 · Controlled Preview</span></div></div>`;
 modal("Print Preview – "+esc(title),body,[
  {t:"Export CSV",c:"o",f:()=>{exportCsvFile(String(title).replace(/\W+/g,"_")+".csv",headers,rows);return false}},
  {t:"Print / Save PDF",f:()=>{doPrint();return false}}
 ]);
 const o=lastModal();if(o){const md=o.querySelector(".md");if(md)md.classList.add("wide","ppv-md")}
}
/* Dashboard: 2x2 report panels matching the reference UI theme with live Environmental Monitoring data */
const DASH={q:"",so:false,one:false,loc:"",idx:"samp",duePop:"",gf:"all",fFrom:"",fTo:"",fGrade:"",fLoc:"",fAsg:"",mode:{samp:"bar",coa:"pie"},dim:{samp:"2d",coa:"2d"}};
const DCOL=["#2f5a87","#70a3ca","#a4cae3","#c6ddec"];
const niceMax=m=>{if(m<=0)return 6;if(m<=6)return Math.max(6,Math.ceil(m));if(m<=10)return 10;const p=Math.pow(10,Math.floor(Math.log10(m)));const f=m/p;return (f<=1.2?1.2:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p};
const shadeHex=(h,p)=>{const n=parseInt(h.slice(1),16),r=Math.min(255,Math.max(0,(n>>16)+p)),g=Math.min(255,Math.max(0,((n>>8)&255)+p)),b=Math.min(255,Math.max(0,(n&255)+p));return"#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)};
const dashCycleOf=s=>cycles().find(z=>z.id==s.sch&&z.due==s.due);
const dashSchedLbl=s=>{const c=dashCycleOf(s);return c?c.id+"/"+c.no:s.sch||"--"};
const dashAssigned=s=>{const c=dashCycleOf(s),lid=PI(s.loc).loc,raw=c&&db.incharge?db.incharge[icKey(c,lid)]:"";return raw?icLbl(raw):(s.sm&&s.sm.by)||"Not assigned"};
const dashSubTime=s=>{const tr=(s.trail||[]).find(t=>/Submitted for sampling/i.test(t.a||""));return tr&&tr.t?tr.t:(s.subOn?s.subOn:"Not submitted yet")};
const fmtHrs=ms=>{const h=ms/H1;if(h>=1)return (Number.isInteger(h)?h:h.toFixed(1).replace(/\.0$/,""))+" h";const m=Math.max(0,Math.round(ms/MI));return m+" min"};
const isInSampMenu=s=>["Sampling","Incubation","Collection"].includes(s.stage)&&!s.coa&&sch(s).st!="Disabled"&&sch(s).st!="Terminated";
function openDashTaskModal(s){
 const lid=PI(s.loc).loc,pt=s.loc.split("/").pop(),c=dashCycleOf(s),raw=c&&db.incharge?db.incharge[icKey(c,lid)]:"";
 const asgName=raw?icLbl(raw):(s.sm&&s.sm.by)||"Not assigned";
 const asgType=raw?(/^u:/.test(raw)?"Person":/^g:/.test(raw)?"Group":""):"";
 const st=tstat(s),isNP=s.stage=="Not Performed"||s.stage=="Terminated";
 const asgBanner=`<div class="act-assign"><div class="aa-item"><span class="aa-lbl">Assigned To</span><b class="aa-val">${esc(asgName)}${asgType?` <span class="aa-ty">${asgType}</span>`:""}</b></div><div class="aa-item"><span class="aa-lbl">Submitted for Sampling</span><b class="aa-val">${esc(dashSubTime(s))}</b></div><div class="aa-item"><span class="aa-lbl">Current Status</span><b class="aa-val">${esc(st)}</b></div></div>`;
 const rows=[["Schedule ID",dashSchedLbl(s)],["Due Date",D(s.due)],["Location / Point",lid+" / "+pt],["Grade/ISO",s.g||"--"],["Method",s.m||"--"]];
 if(s.ar)rows.push(["Sample ID",s.ar]);
 if(isNP&&s.termOn)rows.push([st=="Terminated"?"Terminated On":"Marked On",s.termOn]);
 if(isNP&&s.reason)rows.push(["Reason",s.reason]);
 modal((isNP?st:"Due")+" Details – "+esc(dashSchedLbl(s)),asgBanner+kv(rows),[]);
}
function dashSampleOk(s){
 if(DASH.fFrom&&s.due<DASH.fFrom)return false;
 if(DASH.fTo&&s.due>DASH.fTo)return false;
 if(DASH.fGrade&&s.g!=DASH.fGrade)return false;
 if(DASH.fLoc&&PI(s.loc).loc!=DASH.fLoc)return false;
 if(DASH.fAsg&&dashAssigned(s)!=DASH.fAsg)return false;
 return true;
}
function dashHasFilters(){return !!(DASH.fFrom||DASH.fTo||DASH.fGrade||DASH.fLoc||DASH.fAsg)}
function dashFilterLabel(){return[DASH.fFrom?"From "+D(DASH.fFrom):"",DASH.fTo?"To "+D(DASH.fTo):"",DASH.fGrade?"Grade: "+DASH.fGrade:"",DASH.fLoc?"Location: "+DASH.fLoc:"",DASH.fAsg?"Assigned: "+DASH.fAsg:""].filter(Boolean).join(" · ")}
function openDueDetailsModal(initTab){
 const dueRows=db.samples.filter(s=>s.stage=="Due"&&dashSampleOk(s)).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:a.sch<b.sch?-1:1);
 const subRows=db.samples.filter(s=>isInSampMenu(s)&&dashSampleOk(s)).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:(a.ar||"")<(b.ar||"")?-1:1);
 const npRows=db.samples.filter(s=>(s.stage=="Not Performed"||s.stage=="Terminated")&&dashSampleOk(s)).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:a.sch<b.sch?-1:1);
 const titleFor=cur=>cur=="sub"?"In-Progress Sampling Details":cur=="np"?"Not Performed Sampling Details":"Due Sampling Details";
 const rowsFor=cur=>cur=="sub"?subRows:cur=="np"?npRows:dueRows;
 const tabBtns=(cur)=>`<div class="ddue-tabs"><button type="button" class="ddue-tab ${cur=="due"?"on":""}" data-dtab="due">Due Tasks <i>${dueRows.length}</i></button><button type="button" class="ddue-tab ${cur=="sub"?"on":""}" data-dtab="sub">In-Progress (Sampling/Incubation) <i>${subRows.length}</i></button><button type="button" class="ddue-tab ${cur=="np"?"on":""}" data-dtab="np">Not Performed <i>${npRows.length}</i></button></div>`;
 const tbl=(rows,cur)=>rows.length?`<div class="tblw ddue-tw"><table class="hxn"><thead><tr><th>Schedule ID</th><th>${cur=="sub"?"Sample ID":"Due Date"}</th><th>Location / Point</th><th>Method</th><th>Assigned To</th><th>${cur=="np"?"Reason / Time":"Submitted for Sampling Time"}</th><th>Status</th></tr></thead><tbody>${rows.map(s=>{const lid=PI(s.loc).loc,pt=s.loc.split("/").pop(),si=sIdx(s),infoCol=cur=="np"?esc(s.reason||dashSubTime(s)):esc(dashSubTime(s)),over=cur=="due"&&s.due<TODAY;return`<tr data-ddueact="${si}|${cur}" style="cursor:pointer" title="Click to view ${esc(s.ar||dashSchedLbl(s))} details &amp; assigned person"><td><b>${esc(dashSchedLbl(s))}</b></td><td>${cur=="sub"?`<b>${esc(s.ar||"--")}</b>`:D(s.due)+(over?` <span class="ovb">Overdue</span>`:"")}</td><td>${esc(lid)} <span class="sm2">/ ${esc(pt)}</span></td><td>${esc(s.m||"--")}</td><td>${esc(dashAssigned(s))}</td><td>${infoCol}</td><td>${sp(cur=="sub"?s.stage:tstat(s))}</td></tr>`}).join("")}</tbody></table></div>`:`<div class="dc-ebox" style="margin:14px auto">No records available.</div>`;
 let curTab=initTab||"due";
 const exportRows=()=>rowsFor(curTab).map(s=>[dashSchedLbl(s),curTab=="sub"?(s.ar||"--"):D(s.due),PI(s.loc).loc+" / "+s.loc.split("/").pop(),s.m||"--",dashAssigned(s),curTab=="np"?(s.reason||dashSubTime(s)):dashSubTime(s),curTab=="sub"?s.stage:tstat(s)]);
 const exportHdrs=()=>["Schedule ID",curTab=="sub"?"Sample ID":"Due Date","Location / Point","Method","Assigned To",curTab=="np"?"Reason / Time":"Submitted for Sampling Time","Status"];
 modal(titleFor(curTab),`<div id="ddue_wrap">${tabBtns(curTab)}${tbl(rowsFor(curTab),curTab)}</div>`,[
  {t:"Export CSV",c:"o",f:()=>{exportCsvFile(titleFor(curTab).replace(/\W+/g,"_")+".csv",exportHdrs(),exportRows());return false}},
  {t:"Print Preview",c:"o",f:()=>{openPrintPreview(titleFor(curTab),dashFilterLabel()||"All active records",exportHdrs(),exportRows(),[["Due",dueRows.length],["In-Progress",subRows.length],["Not Performed",npRows.length]]);return false}}
 ]);
 const o=lastModal();if(!o)return;
 const md=o.querySelector(".md");if(md)md.classList.add("wide");
 const h3=o.querySelector(".md>h3");
 const wire=()=>{
  o.querySelectorAll("[data-dtab]").forEach(b=>b.onclick=()=>{curTab=b.dataset.dtab;if(h3)h3.textContent=titleFor(curTab);o.querySelector("#ddue_wrap").innerHTML=tabBtns(curTab)+tbl(rowsFor(curTab),curTab);wire()});
  o.querySelectorAll("[data-ddueact]").forEach(tr=>tr.onclick=()=>{const[i,t]=tr.dataset.ddueact.split("|"),s=db.samples[+i];if(!s)return;if(t=="sub")openAct(s,S2P[s.stage]||"sam",true);else openDashTaskModal(s)});
 };
 wire();
}
function dashChartSvg(id,type,dim,series,yLabel,legendLabel){
 const W=560,H=270,L=68,R=26,T=30,B=44,pw=W-L-R,ph=H-T-B,tot=series.reduce((s,x)=>s+x.v,0);
 const navAttr=x=>x.r?` class="dc-clk" data-dnav="${esc(x.r)}:${x.tab??0}" role="button" tabindex="0"`:x.act?` class="dc-clk" data-dact="${esc(x.act)}" role="button" tabindex="0"`:"";
 const navTip=x=>x.r?`<title>View ${esc(x.l)} in Environmental COA/Report</title>`:x.act?`<title>${esc(x.tip||("View "+x.l+" details"))}</title>`:"";
 const hasNav=series.some(x=>x.r||x.act);
 const legHtml=hasNav?`<div class="dc-leg">${series.map((x,i)=>x.r?`<button type="button" class="dc-legbtn" data-dnav="${esc(x.r)}:${x.tab??0}" title="View ${esc(x.l)} (${x.v})"><i style="background:${DCOL[i%DCOL.length]}"></i>${esc(x.l)} (${x.v})</button>`:x.act?`<button type="button" class="dc-legbtn" data-dact="${esc(x.act)}" title="${esc(x.tip||("View "+x.l+" details"))}"><i style="background:${DCOL[i%DCOL.length]}"></i>${esc(x.l)} (${x.v})</button>`:`<span><i style="background:${DCOL[i%DCOL.length]}"></i>${esc(x.l)} (${x.v})</span>`).join("")}</div>`:`<div class="dc-leg"><span><i style="background:#c3cbd4"></i>${esc(legendLabel)}</span></div>`;
 if(!tot){return`<div class="dc-emp"><button type="button" class="dc-ref" data-dref="${id}" title="Refresh">${ic("refresh")}</button><div class="dc-ebox">No records available.</div></div>`}
 if(type=="pie"){
  const cx=W/2,cy=128,rx=84,ry=dim=="3d"?56:84,d3=dim=="3d"?18:0;
  let a=-Math.PI/2,out=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(legendLabel)}"><defs><filter id="ds-${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="-4" dy="5" stdDeviation="4" flood-color="#000" flood-opacity="0.14"/></filter></defs>`;
  const parts=series.map((x,i)=>({...x,c:DCOL[i%DCOL.length]})).filter(x=>x.v>0).map(x=>{const da=(x.v/tot)*Math.PI*2,a0=a,a1=a+da;a=a1;return{...x,a0,a1}});
  if(d3){parts.forEach(p=>{const x0=cx+rx*Math.cos(p.a0),y0=cy+ry*Math.sin(p.a0),x1=cx+rx*Math.cos(p.a1),y1=cy+ry*Math.sin(p.a1),lg=p.a1-p.a0>Math.PI?1:0;out+=`<path d="M ${x0} ${y0} L ${x0} ${y0+d3} A ${rx} ${ry} 0 ${lg} 1 ${x1} ${y1+d3} L ${x1} ${y1} A ${rx} ${ry} 0 ${lg} 0 ${x0} ${y0} Z" fill="${shadeHex(p.c,-26)}"${navAttr(p)}>${navTip(p)}</path>`})}
  out+=`<g filter="url(#ds-${id})">`;
  if(parts.length==1){const p=parts[0];out+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.c}"${navAttr(p)}>${navTip(p)}</ellipse>`}else{
   parts.forEach(p=>{const x0=cx+rx*Math.cos(p.a0),y0=cy+ry*Math.sin(p.a0),x1=cx+rx*Math.cos(p.a1),y1=cy+ry*Math.sin(p.a1),lg=p.a1-p.a0>Math.PI?1:0;out+=`<path d="M ${cx} ${cy} L ${x0} ${y0} A ${rx} ${ry} 0 ${lg} 1 ${x1} ${y1} Z" fill="${p.c}" stroke="#fff" stroke-width="1.5"${navAttr(p)}>${navTip(p)}</path>`});
  }
  out+=`</g>`;
  parts.forEach(p=>{const mid=(p.a0+p.a1)/2,lx=cx+(rx+24)*Math.cos(mid),ly=cy+(ry+20)*Math.sin(mid),anc=Math.cos(mid)>=0?"start":"end";out+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anc}" font-size="11.5" font-weight="700" fill="#182028"${navAttr(p)}>${navTip(p)}${esc(p.l)} ${p.v}</text>`});
  out+=`</svg>`+(hasNav?legHtml:`<div class="dc-leg">${parts.map(p=>`<span><i style="background:${p.c}"></i>${esc(p.l)} (${p.v})</span>`).join("")}</div>`);
  return out;
 }
 const rawMax=Math.max(...series.map(x=>x.v),1),max=niceMax(rawMax),ticks=rawMax<=6?6:5,step=max/ticks;
 let grid="";
 for(let i=0;i<=ticks;i++){const v=i*step,y=T+ph-(v/max)*ph,lbl=Number.isInteger(v)?v:Math.round(v*10)/10;grid+=`<line x1="${L}" y1="${y.toFixed(1)}" x2="${W-R}" y2="${y.toFixed(1)}" stroke="${i?"#eaedf1":"#cfd6de"}" stroke-width="1"/><text x="${L-14}" y="${(y+4).toFixed(1)}" text-anchor="end" font-size="11" fill="#555e68">${lbl}</text>`}
 const axis=`<line x1="${L}" y1="${T}" x2="${L}" y2="${T+ph}" stroke="#d5dbe2" stroke-width="1"/><text x="22" y="${T+ph/2}" text-anchor="middle" font-size="11.5" fill="#555e68" transform="rotate(-90 22 ${T+ph/2})">${esc(yLabel)}</text>`;
 if(type=="line"){
  const pts=series.map((s,i)=>{const x=series.length==1?L+pw/2:L+(i+0.5)*(pw/series.length),y=T+ph-(s.v/max)*ph;return{...s,x,y}});
  const vgrid=pts.map(p=>`<line x1="${p.x.toFixed(1)}" y1="${T}" x2="${p.x.toFixed(1)}" y2="${T+ph}" stroke="#e2e6eb" stroke-dasharray="3 3" stroke-width="1"/>`).join("");
  const d=pts.map((p,i)=>(i?"L":"M")+" "+p.x.toFixed(1)+" "+p.y.toFixed(1)).join(" ");
  return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(legendLabel)}">${grid}${vgrid}${axis}<path d="${d}" fill="none" stroke="#2f5a87" stroke-width="2.2"/>${pts.map(p=>`<g${navAttr(p)}>${navTip(p)}<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="10" fill="transparent"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#fff" stroke="#2f5a87" stroke-width="2.2"/><text x="${p.x.toFixed(1)}" y="${(p.y-11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#182028">${esc(p.l)} ${p.v}</text><text x="${p.x.toFixed(1)}" y="${T+ph+18}" text-anchor="middle" font-size="11" fill="#4f5b67">${esc(p.l)}</text></g>`).join("")}</svg>${legHtml}`;
 }
 const n=series.length,slot=pw/n,bw=n==1?Math.min(200,pw*0.48):Math.min(82,slot*0.46),dx=dim=="3d"?10:0,dy=dim=="3d"?8:0;
 const bars=series.map((s,i)=>{const cx=L+(i+0.5)*slot,x=cx-bw/2,h=(s.v/max)*ph,y=T+ph-h,c=DCOL[i%DCOL.length];const top3=dx?`<polygon points="${x},${y} ${x+dx},${y-dy} ${x+bw+dx},${y-dy} ${x+bw},${y}" fill="${shadeHex(c,24)}"/><polygon points="${x+bw},${y} ${x+bw+dx},${y-dy} ${x+bw+dx},${T+ph-dy} ${x+bw},${T+ph}" fill="${shadeHex(c,-28)}"/>`:"";return`<g${navAttr(s)}>${navTip(s)}<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${c}" filter="url(#bs-${id})"/>${top3}<text x="${(cx+dx*0.35).toFixed(1)}" y="${(y-dy-8).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#141c24">${esc(s.l)} ${s.v}</text><text x="${cx.toFixed(1)}" y="${T+ph+19}" text-anchor="middle" font-size="11" fill="#4f5b67">${esc(s.l)}</text></g>`}).join("");
 return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(legendLabel)}"><defs><filter id="bs-${id}" x="-25%" y="-15%" width="150%" height="140%"><feDropShadow dx="-8" dy="5" stdDeviation="6" flood-color="#000" flood-opacity="0.18"/></filter></defs>${grid}${axis}${bars}</svg>${legHtml}`;
}
PAGES.dash=()=>{
 const allGrades=[...new Set(db.samples.map(s=>s.g).filter(Boolean))].sort();
 const allLocs=[...new Set(db.samples.map(s=>PI(s.loc).loc).filter(Boolean))].sort();
 const allAsg=[...new Set(db.samples.map(dashAssigned).filter(Boolean))].sort();
 const filtSamples=db.samples.filter(dashSampleOk);
 const sDueArr=filtSamples.filter(s=>s.stage=="Due");
 const sDue=sDueArr.length;
 const sOverdue=sDueArr.filter(s=>s.due<TODAY).length;
 const sSampArr=filtSamples.filter(isInSampMenu);
 const sSamp=sSampArr.length;
 const sNP=filtSamples.filter(s=>s.stage=="Not Performed"||s.stage=="Terminated").length;
 const coaCycles=cycles().filter(c=>coaListed(c)&&(!DASH.fFrom||c.due>=DASH.fFrom)&&(!DASH.fTo||c.due<=DASH.fTo)&&(!dashHasFilters()||c.rows.some(dashSampleOk)));
 const cGen=coaCycles.filter(c=>coaStat(c)=="COA Generated").length;
 const cPart=coaCycles.filter(c=>coaStat(c)=="Partially Generated").length;
 const cNotYet=coaCycles.filter(c=>coaStat(c)=="Ready for COA").length;
 const expRows=filtSamples.filter(s=>s.sm&&s.sm.start&&isInSampMenu(s)).map(s=>({s,ph:"sam",lbl:"Exposure",rec:s.sm,plan:s.sm.plan||defExp(s)*MI,start:s.sm.start,end:s.sm.aend||0}));
 const incRows=filtSamples.filter(s=>s.inc&&!s.inc.skipped&&s.inc.start&&isInSampMenu(s)&&["Incubation","Collection"].includes(s.stage)).map(s=>({s,ph:"inc",lbl:"Incubation",rec:s.inc,plan:s.inc.plan||INCUB[0].hrs*H1,start:s.inc.start,end:s.inc.aend||0}));
 const ganttAll=[...expRows.filter(x=>!x.end),...incRows.filter(x=>!x.end),...expRows.filter(x=>x.end),...incRows.filter(x=>x.end)];
 const ganttShown=DASH.gf=="exp"?ganttAll.filter(x=>x.ph=="sam"):DASH.gf=="inc"?ganttAll.filter(x=>x.ph=="inc"):ganttAll;
 const readyToEndCnt=ganttAll.filter(x=>!x.end&&x.plan&&(Date.now()-x.start)>=x.plan).length;
 const colPending=filtSamples.filter(s=>s.stage=="Collection"&&isInSampMenu(s)).sort((a,b)=>(a.due<b.due?-1:a.due>b.due?1:(a.ar||"")<(b.ar||"")?-1:1));
 const idxSeries=[{l:"Due",v:sDue,act:"due",tip:"Click to view Due Sampling details"},{l:"In-Progress",v:sSamp,act:"inprog",tip:"Click to view In-Progress Sampling/Incubation details"},{l:"Not Performed",v:sNP,act:"np",tip:"Click to view Not Performed Sampling details"}];
 const idxTitles={samp:"SAMPLING INDEX REPORT",inc:"EXPOSURE / INCUBATION REPORT",col:"COLLECTION INDEX REPORT"};
 const coaCard={id:"coa",title:"ENVIRONMENTAL COA REPORT",y:"No. of COAs",leg:"No. of COAs",series:[{l:"Generated",v:cGen,r:"coa",tab:3},{l:"Partially Generated",v:cPart,r:"coa",tab:2},{l:"Not Yet Generated",v:cNotYet,r:"coa",tab:1}]};
 const locs=db.locs||[];
 if(!DASH.loc||!locs.some(l=>l.id==DASH.loc)){
  const pref=locs.find(l=>(l.pts||[]).some(p=>p.pos))||locs[0];
  DASH.loc=pref?pref.id:"";
 }
 const selLoc=locs.find(l=>l.id==DASH.loc)||null;
 const q=DASH.q.trim().toLowerCase();
 const showIdx=!q||"sampling index report exposure incubation report exposure/ incubation report collection index report gantt due pending collection".includes(q)||idxTitles[DASH.idx].toLowerCase().includes(q)||idxSeries.some(s=>s.l.toLowerCase().includes(q));
 const showCoa=!q||coaCard.title.toLowerCase().includes(q)||coaCard.series.some(s=>s.l.toLowerCase().includes(q));
 const buildIdxCard=()=>{
  const sel=`<select id="didx_sel" class="i didx-sel" aria-label="Select Index Report"><option value="samp" ${DASH.idx=="samp"?"selected":""}>Sampling Index Report</option><option value="inc" ${DASH.idx=="inc"?"selected":""}>Exposure / Incubation Report</option><option value="col" ${DASH.idx=="col"?"selected":""}>Collection Index Report</option></select>`;
  let headR="",body="";
  if(DASH.idx=="samp"){
   const m=DASH.mode.samp,d=DASH.dim.samp;
   headR=`<div class="dcmodes">${[["line","linec","Line Chart"],["bar","barc","Bar Chart"],["pie","piec","Pie Chart"]].map(([k,i,lbl])=>`<button type="button" class="dcm ${m==k?"on":""}" data-dm="samp:${k}" title="${lbl}" aria-label="${lbl}">${ic(i)}</button>`).join("")}</div>`;
   const popMeta={
    due:{lbl:`Due: ${sDue} task${sDue==1?"":"s"}`,sub:"View assigned person &amp; submitted time",btn:"View Due Details Popup"},
    inprog:{lbl:`In-Progress: ${sSamp} task${sSamp==1?"":"s"}`,sub:"Partially saved in Sampling / Incubation (COA excluded)",btn:"View In-Progress Details Popup"},
    np:{lbl:`Not Performed: ${sNP} task${sNP==1?"":"s"}`,sub:"View assigned person, status &amp; reason",btn:"View Not Performed Details Popup"}
   }[DASH.duePop]||null;
   body=`<div class="dcb"><div class="dcf"><div class="dc-top"><div class="seg23"><button type="button" class="${d=="2d"?"on":""}" data-dd="samp:2d">2D</button><button type="button" class="${d=="3d"?"on":""}" data-dd="samp:3d">3D</button></div></div><div class="dc-svgw">${dashChartSvg("samp",m,d,idxSeries,"No. of tasks","No. of tasks")}</div>${popMeta?`<div class="ddue-bar"><div class="ddue-bl"><b>${popMeta.lbl}</b><span>${popMeta.sub}</span></div><div class="ddue-br"><button type="button" class="btn sm" id="ddue_pop_btn">${popMeta.btn}</button><button type="button" class="ddue-x" id="ddue_pop_x" title="Close" aria-label="Close">×</button></div></div>`:""}</div></div>`;
  }else if(DASH.idx=="inc"){
   const now=Date.now();
   headR=`<span class="dfm-tag">${ganttShown.length} Task${ganttShown.length==1?"":"s"}</span>`;
   const bars=ganttShown.map(g=>{
    const el=Math.max(0,(g.end||now)-g.start),pct=g.plan?Math.min(100,Math.round(el/g.plan*100)):0,over=!g.end&&g.plan&&el>=g.plan;
    const stCls=g.end?"done":over?"over":g.ph=="sam"?"exp":"inc";
    const statusTxt=g.end?"Completed":over?"Ready to End":"In Progress";
    const si=sIdx(g.s),asg=dashAssigned(g.s);
    return`<div class="dg-row" data-dopenact="${si}|${g.ph}" role="button" tabindex="0" title="Click to view ${esc(g.lbl)} details for ${esc(g.s.ar||"")}">
     <div class="dg-col-sch"><button type="button" class="dg-link" data-dopenact="${si}|${g.ph}" title="View ${esc(g.lbl)} details for ${esc(dashSchedLbl(g.s))}">${esc(dashSchedLbl(g.s))}</button></div>
     <div class="dg-col-ar"><button type="button" class="dg-link" data-dopenact="${si}|${g.ph}" title="View ${esc(g.lbl)} details for ${esc(g.s.ar||"--")}">${esc(g.s.ar||"--")}</button><span>${esc(g.s.loc.split("/").pop())}</span></div>
     <div class="dg-col-asg" title="Assigned To: ${esc(asg)}"><b>${esc(asg)}</b></div>
     <div class="dg-ph"><span class="dg-tag ${g.ph=="sam"?"exp":"inc"}">${esc(g.lbl)}</span></div>
     <div class="dg-track-w">
      <div class="dg-track ${stCls}" data-gantt-ts="${g.start}" data-gantt-tp="${g.plan}"${g.end?` data-gantt-te="${g.end}"`:""}>
       <i style="width:${pct}%"></i>
       <span>${esc(fmtHrs(Math.min(el,g.plan||el)))} / ${esc(fmtHrs(g.plan))} (${pct}%)</span>
      </div>
      <div class="dg-sub"><span>Start: ${esc(fT(g.start))}</span><span>${g.end?"Ended: "+esc(fT(g.end)):"Target: "+esc(fT(g.start+g.plan))}</span><b class="dg-st ${stCls}">${statusTxt}</b></div>
     </div>
    </div>`;
   }).join("");
   body=`<div class="dcb dg-bd">
    <div class="dg-top">
     <div class="dg-ttl">Exposure &amp; Incubation Completion Gantt</div>
     <div class="dg-fil">${[["all","All",ganttAll.length],["exp","Exposure",expRows.length],["inc","Incubation",incRows.length]].map(([k,l,c])=>`<button type="button" class="dg-fb ${DASH.gf==k?"on":""}" data-dgf="${k}">${l} <i>${c}</i></button>`).join("")}</div>
    </div>
    <div class="dg-head"><span>Schedule ID</span><span>Sample ID</span><span>Assigned To</span><span>Phase</span><span>Completion (Elapsed / Total Hours)</span></div>
    <div class="dg-list">${bars||`<div class="dc-ebox" style="margin:18px auto">No active exposure or incubation tasks.</div>`}</div>
   </div>`;
  }else{
   const incDone=colPending.filter(s=>!(s.inc&&s.inc.skipped)).length;
   const incSkip=colPending.filter(s=>s.inc&&s.inc.skipped).length;
   headR=`<span class="dfm-tag">Total Pending: ${colPending.length}</span>`;
   body=`<div class="dcb dcol-bd">
    <div class="dcol-sum">
     <span>Total Samples Pending: <b>${colPending.length}</b></span>
     <span class="sm2">Incubation Completed: <b>${incDone}</b> · Skipped: <b>${incSkip}</b></span>
    </div>
    <div class="tblw dcol-tw"><table class="hxn"><thead><tr><th>Schedule ID</th><th>Sample ID</th><th>Location / Point</th><th>Method</th><th>Previous Step</th><th>Assigned To</th><th>Status</th></tr></thead><tbody>${colPending.map(s=>{const lid=PI(s.loc).loc,pt=s.loc.split("/").pop(),sk=s.inc&&s.inc.skipped,si=sIdx(s);return`<tr data-dopenact="${si}|col" role="button" tabindex="0" title="Click to view Collection details for ${esc(s.ar||"")}"><td><b>${esc(dashSchedLbl(s))}</b></td><td><button type="button" class="dg-link" data-dopenact="${si}|col" title="View Collection details for ${esc(s.ar||"--")}">${esc(s.ar||"--")}</button></td><td>${esc(lid)} <span class="sm2">/ ${esc(pt)}</span></td><td>${esc(s.m||"--")}</td><td>${sk?"Incubation Skipped":s.inc&&s.inc.aend?"Incubated · "+esc(fT(s.inc.aend)):"Incubation Completed"}</td><td>${esc(dashAssigned(s))}</td><td>${sp("Pending")}</td></tr>`}).join("")||`<tr><td colspan="7" class="empty">No samples pending for collection.</td></tr>`}</tbody></table></div>
   </div>`;
  }
  return`<section class="dcard didx-card${DASH.idx!="samp"?" didx-wide":""}"><div class="dch didx-hd"><div class="didx-hl">${sel}${DASH.idx=="samp"&&sOverdue?`<span class="ovb" title="${sOverdue} overdue due task(s)">${sOverdue} Overdue</span>`:""}${DASH.idx=="inc"&&readyToEndCnt?`<span class="rteb" title="${readyToEndCnt} timer(s) reached target duration">${readyToEndCnt} Ready to End</span>`:""}</div>${headR}</div>${body}</section>`;
 };
 const buildCoaCard=()=>{const m=DASH.mode.coa,d=DASH.dim.coa;return`<section class="dcard"><div class="dch"><span class="dct">${coaCard.title}</span><div class="dcmodes">${[["line","linec","Line Chart"],["bar","barc","Bar Chart"],["pie","piec","Pie Chart"]].map(([k,i,lbl])=>`<button type="button" class="dcm ${m==k?"on":""}" data-dm="coa:${k}" title="${lbl}" aria-label="${lbl}">${ic(i)}</button>`).join("")}</div></div><div class="dcb"><div class="dcf"><div class="dc-top"><div class="seg23"><button type="button" class="${d=="2d"?"on":""}" data-dd="coa:2d">2D</button><button type="button" class="${d=="3d"?"on":""}" data-dd="coa:3d">3D</button></div></div><div class="dc-svgw">${dashChartSvg("coa",m,d,coaCard.series,coaCard.y,coaCard.leg)}</div></div></div></section>`};
 const sipAll=cycles().filter(c=>(c.uns?UNSIP.includes(c.st):SIPT.includes(c.st))&&(!DASH.fFrom||c.due>=DASH.fFrom)&&(!DASH.fTo||c.due<=DASH.fTo)&&(!dashHasFilters()||c.rows.some(dashSampleOk)));
 const sipRank=c=>c.st=="Due Date Crossed"?0:c.st=="Due Date"?1:c.st=="Tolerance"?2:3;
 const sipSorted=[...sipAll].sort((a,b)=>(sipRank(a)-sipRank(b))||(a.due<b.due?-1:a.due>b.due?1:a.id<b.id?-1:1));
 const sipDue=sipAll.filter(c=>!c.uns&&c.st=="Due Date").length;
 const sipTol=sipAll.filter(c=>!c.uns&&c.st=="Tolerance").length;
 const sipCross=sipAll.filter(c=>!c.uns&&c.st=="Due Date Crossed").length;
 const sipUns=sipAll.filter(c=>c.uns).length;
 const sipTabOf=c=>c.uns?4:c.st=="Due Date"?1:c.st=="Tolerance"?2:3;
 const showSip=!q||"schedule in process details".includes(q)||sipSorted.some(c=>(c.id+"/"+c.no+" "+c.name+" "+c.st+" "+(c.uns?"Unscheduled Monitoring":"")).toLowerCase().includes(q));
 const buildSipCard=()=>{
  const kpis=[
   {lbl:"Due Date Crossed",v:sipCross,tab:3,cls:"cr"},
   {lbl:"Due Date",v:sipDue,tab:1,cls:"du"},
   {lbl:"Tolerance",v:sipTol,tab:2,cls:"tl"}
  ].concat(sipUns?[{lbl:"Unscheduled Monitoring",v:sipUns,tab:4,cls:"un"}]:[]);
  return`<section class="dcard dsip-card">
   <div class="dch dfm-hd">
    <div class="dfm-hl"><span class="dct">SCHEDULE IN PROCESS DETAILS</span><span class="dfm-tag">${sipSorted.length} Active Cycle${sipSorted.length==1?"":"s"}</span></div>
    <button type="button" class="btn sm o" data-dnav="sip:0">Open Schedule In Process →</button>
   </div>
   <div class="dcb dsip-bd">
    <div class="dsip-kpis">${kpis.map(k=>`<button type="button" class="dsip-kpi ${k.cls}" data-dnav="sip:${k.tab}" title="Open Schedule In Process › ${esc(k.lbl)}"><span class="dsip-kv">${k.v}</span><span class="dsip-kl">${esc(k.lbl)}</span></button>`).join("")}</div>
    <div class="tblw dsip-tw"><table class="hxn dsip-tbl"><thead><tr><th>Schedule ID</th><th>Schedule Name</th><th>Frequency</th><th>Due Date</th><th>Locations</th><th>Points</th><th>Status</th></tr></thead><tbody>${sipSorted.map(c=>`<tr data-sipopen="${esc(c.id)}|${esc(c.due)}|${sipTabOf(c)}" role="button" tabindex="0" title="Open ${esc(c.id+"/"+c.no)} in Schedule In Process"><td><b>${esc(c.id+"/"+c.no)}</b></td><td>${esc(c.name)}</td><td>${esc(c.freq||"--")}</td><td>${D(c.due)}</td><td>${c.locs}</td><td>${c.sps}</td><td>${sp(c.st)}${c.uns?` <span class="sm2">(Unscheduled)</span>`:""}</td></tr>`).join("")||`<tr><td colspan="7" class="empty">No schedules currently in process.</td></tr>`}</tbody></table></div>
   </div>
  </section>`;
 };
 const showFm=!q||"location floor map".includes(q)||locs.some(l=>(l.id+" "+l.b+" "+l.dept+" "+l.r).toLowerCase().includes(q));
 const buildFmCard=()=>{
  if(!locs.length)return`<section class="dcard dfm-card"><div class="dch"><span class="dct">LOCATION FLOOR MAP</span></div><div class="dcb"><div class="dc-ebox">No monitoring locations configured yet.</div></div></section>`;
  const lhAll=typeof lhRows=="function"?lhRows():[],lhR=lhAll.find(r=>r.l.id==selLoc.id);
  const pts=selLoc.pts||[],n=pts.length,cols=Math.ceil(Math.sqrt(n||1)),rows=Math.ceil((n||1)/cols);
  const k=t=>"s-"+(LHFC[t]||"mu"),rmSt=lhR?lhR.st:"Not Scheduled";
  const hasCfg=pts.some(p=>p.pos);
  const ptInf=pts.map((p,i)=>{const st=lhR?lhPtSt(lhR,selLoc.id+"/"+p.sp):"Not Scheduled";const x=p.pos?p.pos.x:+((i%cols+.5)/cols*100).toFixed(1),y=p.pos?p.pos.y:+((Math.floor(i/cols)+.5)/rows*100).toFixed(1);return{p,i,st,cls:k(st),x,y}});
  const pins=ptInf.map(o=>`<span class="fpn ${o.cls}" style="left:${o.x}%;top:${o.y}%" title="${esc(o.p.sp)} – ${esc(o.st)}"><i>${o.i+1}</i><span>${esc(o.p.sp)}</span></span>`).join("");
  const legend=`<div class="fpl dfm-leg">${["Overdue","Due","Up to Date","Scheduled","Not Scheduled"].map(t=>`<span class="${k(t)}"><i></i>${t}</span>`).join("")}</div>`;
  return`<section class="dcard dfm-card">
   <div class="dch dfm-hd">
    <div class="dfm-hl"><span class="dct">LOCATION FLOOR MAP</span><span class="dfm-tag">${n} Sampling Point${n==1?"":"s"}</span></div>
    <div class="dfm-ctl">
     <label for="dfm_sel" class="dfm-lbl">Location</label>
     <select id="dfm_sel" class="i dfm-sel">${locs.map(l=>`<option value="${esc(l.id)}" ${l.id==selLoc.id?"selected":""}>${esc(l.id)} – ${esc(l.r)}</option>`).join("")}</select>
     <button type="button" class="btn sm o" data-openloc="${esc(selLoc.id)}">Open Location →</button>
    </div>
   </div>
   <div class="dcb dfm-bd">
    <div class="dfm-meta">
     <div><b>${esc(selLoc.id)}</b> · ${esc(selLoc.b)} › ${esc(selLoc.dept)} › <b>${esc(selLoc.r)}</b></div>
     <div class="dfm-mr">${sp(selLoc.st)}${hasCfg?`<span class="dfm-cfg">Custom layout configured</span>`:""}</div>
    </div>
    ${legend}
    <div class="dfm-grid">
     <div class="fri ${k(rmSt)} dfm-room" style="min-height:${Math.max(290,rows*112)}px" data-openloc="${esc(selLoc.id)}" role="button" tabindex="0" title="Click to open ${esc(selLoc.id)} in Monitoring Location" aria-label="Open floor map for ${esc(selLoc.id)} in Monitoring Location">
      ${pins||`<div class="dfm-empty">No sampling points configured for this location.</div>`}
      <span class="fre"></span><span>Entrance</span>
      <span class="dfm-cta">${ic("map")} Click to open Monitoring Location</span>
     </div>
     <div class="dfm-side">
      <div class="tblw fpz"><table class="hxn"><thead><tr><th style="width:36px">#</th><th>Sampling Point</th><th>Grade/ISO</th><th>Status</th></tr></thead><tbody>${ptInf.map(o=>`<tr data-openloc="${esc(selLoc.id)}" style="cursor:pointer" title="Open ${esc(selLoc.id)} in Monitoring Location"><td>${o.i+1}</td><td><b>${esc(o.p.sp)}</b></td><td>${esc(o.p.g||"--")}</td><td>${lhPb(o.st)}</td></tr>`).join("")||`<tr><td colspan="4" class="empty">No sampling points</td></tr>`}</tbody></table></div>
     </div>
    </div>
   </div>
  </section>`;
 };
 const activeFltCnt=[DASH.fFrom,DASH.fTo,DASH.fGrade,DASH.fLoc,DASH.fAsg].filter(Boolean).length;
 const dashExportData=()=>{
  if(DASH.idx=="inc"){
   const now=Date.now();
   return{
    title:"Exposure / Incubation Report",
    hdrs:["Schedule ID","Sample ID","Location / Point","Assigned To","Phase","Elapsed / Target","Progress %","Status"],
    rows:ganttShown.map(g=>{const el=Math.max(0,(g.end||now)-g.start),pct=g.plan?Math.min(100,Math.round(el/g.plan*100)):0,over=!g.end&&g.plan&&el>=g.plan;return[dashSchedLbl(g.s),g.s.ar||"--",PI(g.s.loc).loc+" / "+g.s.loc.split("/").pop(),dashAssigned(g.s),g.lbl,fmtHrs(Math.min(el,g.plan||el))+" / "+fmtHrs(g.plan),pct+"%",g.end?"Completed":over?"Ready to End":"In Progress"]}),
    sum:[["Total Tasks",ganttShown.length],["Exposure",expRows.length],["Incubation",incRows.length],["Ready to End",readyToEndCnt]]
   };
  }
  if(DASH.idx=="col"){
   return{
    title:"Collection Index Report",
    hdrs:["Schedule ID","Sample ID","Location / Point","Method","Assigned To","Status"],
    rows:colPending.map(s=>[dashSchedLbl(s),s.ar||"--",PI(s.loc).loc+" / "+s.loc.split("/").pop(),s.m||"--",dashAssigned(s),"Pending"]),
    sum:[["Total Pending",colPending.length]]
   };
  }
  return{
   title:"Sampling Index Report",
   hdrs:["Schedule ID","Sample ID","Due Date","Location / Point","Grade/ISO","Method","Assigned To","Stage / Status"],
   rows:[...sDueArr,...sSampArr,...filtSamples.filter(s=>s.stage=="Not Performed"||s.stage=="Terminated")].map(s=>[dashSchedLbl(s),s.ar||"--",D(s.due),PI(s.loc).loc+" / "+s.loc.split("/").pop(),s.g||"--",s.m||"--",dashAssigned(s),s.stage=="Due"?tstat(s):s.stage]),
   sum:[["Due",sDue],["Overdue",sOverdue],["In-Progress",sSamp],["Not Performed",sNP]]
  };
 };
 $("#pg").innerHTML=`<div class="pt"><h1>Dashboard</h1><div class="pb"><button type="button" class="btn o sm" id="d_pp">${ic("print")}Print Preview</button><button type="button" class="btn o sm" id="d_csv">${ic("dl")}Export CSV</button><button type="button" class="dtb-ic rd ${DASH.so?"on":""}" id="ds_t" title="Search dashboard reports" aria-label="Search dashboard reports">${ic("search")}</button><button type="button" class="dtb-ic sq ${DASH.one?"on":""}" id="dg_t" title="${DASH.one?"Switch to 2-column grid":"Switch to 1-column view"}" aria-label="Toggle report layout">${ic("grid")}</button></div></div>
 <div class="d-flt">
  <div class="df-it"><label for="df_from">From</label><input type="date" class="i" id="df_from" value="${esc(DASH.fFrom)}"></div>
  <div class="df-it"><label for="df_to">To</label><input type="date" class="i" id="df_to" value="${esc(DASH.fTo)}"></div>
  <div class="df-it"><label for="df_gr">Grade/ISO</label><select class="i" id="df_gr"><option value="">All Grades</option>${allGrades.map(g=>`<option value="${esc(g)}" ${DASH.fGrade==g?"selected":""}>${esc(g)}</option>`).join("")}</select></div>
  <div class="df-it"><label for="df_loc">Location</label><select class="i" id="df_loc"><option value="">All Locations</option>${allLocs.map(l=>`<option value="${esc(l)}" ${DASH.fLoc==l?"selected":""}>${esc(l)}</option>`).join("")}</select></div>
  <div class="df-it"><label for="df_asg">Assigned To</label><select class="i" id="df_asg"><option value="">All Assignees</option>${allAsg.map(a=>`<option value="${esc(a)}" ${DASH.fAsg==a?"selected":""}>${esc(a)}</option>`).join("")}</select></div>
  ${activeFltCnt?`<button type="button" class="btn g sm" id="df_clr">Clear Filters (${activeFltCnt})</button>`:""}
 </div>
 ${DASH.so?`<div class="d-srch"><div class="sw">${ic("search")}<input id="ds_q" placeholder="Filter dashboard reports..." value="${esc(DASH.q)}"></div><button type="button" class="btn o sm" id="ds_c">Clear</button></div>`:""}
 <div class="dgrid ${DASH.one?"one":""}">${(showIdx||showCoa||showSip||showFm)?(showIdx?buildIdxCard():"")+(showCoa?buildCoaCard():"")+(showSip?buildSipCard():"")+(showFm?buildFmCard():""):`<div class="dc-ebox" style="grid-column:1/-1">No matching dashboard reports.</div>`}</div>`;
 $("#d_pp").onclick=()=>{const d=dashExportData();openPrintPreview(d.title,dashFilterLabel()||"All active records",d.hdrs,d.rows,d.sum)};
 $("#d_csv").onclick=()=>{const d=dashExportData();exportCsvFile(d.title.replace(/\W+/g,"_")+".csv",d.hdrs,d.rows)};
 $("#df_from").onchange=e=>{DASH.fFrom=e.target.value;if(DASH.fTo&&DASH.fFrom&&DASH.fFrom>DASH.fTo)DASH.fTo="";render()};
 $("#df_to").onchange=e=>{DASH.fTo=e.target.value;if(DASH.fFrom&&DASH.fTo&&DASH.fTo<DASH.fFrom)DASH.fFrom="";render()};
 $("#df_gr").onchange=e=>{DASH.fGrade=e.target.value;render()};
 $("#df_loc").onchange=e=>{DASH.fLoc=e.target.value;render()};
 $("#df_asg").onchange=e=>{DASH.fAsg=e.target.value;render()};
 {const cBtn=$("#df_clr");if(cBtn)cBtn.onclick=()=>{DASH.fFrom="";DASH.fTo="";DASH.fGrade="";DASH.fLoc="";DASH.fAsg="";render()}}
 $("#ds_t").onclick=()=>{DASH.so=!DASH.so;if(!DASH.so)DASH.q="";render();if(DASH.so){const el=$("#ds_q");if(el)el.focus()}};
 $("#dg_t").onclick=()=>{DASH.one=!DASH.one;render()};
 if(DASH.so){const el=$("#ds_q");el.oninput=e=>{DASH.q=e.target.value;const pos=e.target.selectionStart;render();const q2=$("#ds_q");if(q2){q2.focus();q2.setSelectionRange(pos,pos)}};$("#ds_c").onclick=()=>{DASH.q="";DASH.so=false;render()}}
 const idxSel=$("#didx_sel");if(idxSel)idxSel.onchange=()=>{DASH.idx=idxSel.value;if(DASH.idx!="samp")DASH.duePop="";render()};
 document.querySelectorAll("[data-dgf]").forEach(b=>b.onclick=()=>{DASH.gf=b.dataset.dgf;render()});
 document.querySelectorAll("[data-dm]").forEach(b=>b.onclick=()=>{const[id,m]=b.dataset.dm.split(":");DASH.mode[id]=m;render()});
 document.querySelectorAll("[data-dd]").forEach(b=>b.onclick=()=>{const[id,d]=b.dataset.dd.split(":");DASH.dim[id]=d;render()});
 document.querySelectorAll("[data-dref]").forEach(b=>b.onclick=()=>{toast("Report data refreshed");render()});
 const dactTab={due:"due",inprog:"sub",np:"np"};
 document.querySelectorAll("[data-dact]").forEach(el=>{
  const fn=()=>{const a=el.dataset.dact,tab=dactTab[a];if(tab){DASH.duePop=a;render();const pb=$("#ddue_pop_btn");if(pb)pb.scrollIntoView({behavior:"smooth",block:"nearest"});openDueDetailsModal(tab)}};
  el.onclick=fn;
  el.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();fn()}};
 });
 const dpBtn=$("#ddue_pop_btn");if(dpBtn)dpBtn.onclick=()=>openDueDetailsModal(dactTab[DASH.duePop]||"due");
 const dpX=$("#ddue_pop_x");if(dpX)dpX.onclick=()=>{DASH.duePop="";render()};
 document.querySelectorAll("[data-dopenact]").forEach(el=>{
  const fn=e=>{if(e)e.stopPropagation();const[idx,ph]=el.dataset.dopenact.split("|"),s=db.samples[+idx];if(s)openAct(s,ph,true)};
  el.onclick=fn;
  el.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();fn(e)}};
 });
 document.querySelectorAll("[data-dnav]").forEach(el=>{
  const navFn=()=>{const[r,t]=el.dataset.dnav.split(":");goTab(r,+t)};
  el.onclick=navFn;
  el.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();navFn()}};
 });
 document.querySelectorAll("[data-sipopen]").forEach(el=>{
  const openSip=()=>{const[id,due,tab]=el.dataset.sipopen.split("|");goTab("sip",+tab);const f=cycles().find(z=>z.id==id&&z.due==due);if(f)cycDetail(f)};
  el.onclick=openSip;
  el.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();openSip()}};
 });
 const fmSel=$("#dfm_sel");if(fmSel)fmSel.onchange=()=>{DASH.loc=fmSel.value;render()};
 document.querySelectorAll("[data-openloc]").forEach(el=>{
  const openFn=()=>{const id=el.dataset.openloc;if(!db.locs.some(l=>l.id==id))return;SV={id:"",edit:false};RD=null;LV={id,edit:false};route="loc";isNew=false;ui={tab:0,q:"",rev:false};try{history.replaceState(null,"","#loc")}catch(e){try{location.hash="loc"}catch(e2){}}render()};
  el.onclick=openFn;
  if(el.getAttribute("role")=="button")el.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();openFn()}};
 });
};
/* Grade: name, ID, description, one acceptance limit */
PAGES.grade=()=>isNew?gradeForm():list({title:"Grade/ISO",btn:["New Grade/ISO","grade"],tabs:ST4,key:g=>g.st,cols:["Grade/ISO Name","Grade/ISO ID","Created On","Status"],data:db.grades,row:g=>[`<b>${g.n}</b>`,g.id,g.c,sp(g.st)],click:g=>g.st=="Pending Approval"?approve(g):modal(g.n,kv([["Grade/ISO ID",g.id],["Status",sp(g.st)]]),[])});
function gradeForm(){$("#pg").innerHTML=`<h1 class="ttl">Grade/ISO</h1><div class="sec"><h2>Grade/ISO Details</h2></div>${fld("Grade/ISO Name",`<input class="i" id="gn" maxlength="250" placeholder="Enter Grade/ISO Name (max 250 characters)">`)}${fld("Grade/ISO ID",`<input class="i" id="gi" maxlength="50" placeholder="Enter Grade/ISO ID (max 50 characters)">`)}
<div class="acts"><button class="btn g" id="cn">Cancel</button><button class="btn" id="sv">Create Grade/ISO</button></div>`;
$("#cn").onclick=()=>go("grade");$("#sv").onclick=()=>{clearFErrs($("#pg"));const gn=$("#gn"),gi=$("#gi"),n=gn.value.trim(),i=gi.value.trim();let ok=true;
if(!n){setFErr(gn,"Please enter Grade/ISO Name (max 250 chars, alphanumeric/special chars).");ok=false}
else if(db.grades.some(g=>g.st!="Reverted"&&g.n.toLowerCase()==n.toLowerCase())){setFErr(gn,"Grade/ISO Name already exists.");ok=false}
if(!i){setFErr(gi,"Please enter Grade/ISO ID (max 50 chars, alphanumeric/special chars).");ok=false}
else if(db.grades.some(g=>g.st!="Reverted"&&g.id.toLowerCase()==i.toLowerCase())){setFErr(gi,"Grade/ISO ID already exists.");ok=false}
if(!ok)return focusFirstErr($("#pg"));
askConfirm({title:"Electronic Signature",msg:`Create Grade/ISO <b>${esc(n)}</b> (${esc(i)})?`,ok:()=>{db.grades.push({n,id:i,st:"Pending Approval",c:fmt()});aud("Setup","Created Grade/ISO "+n);toast("Grade/ISO <b>"+esc(n)+"</b> has been created.");go("grade")}})}}
/* Location: Site > Building > Department > Room, sampling points, methods per point */
let METH=["Air Sampling","Compressed Air","Finger Dab","MD8 Air Sampler","Machine Swab","Particle Count","Petri Air Sampler","Settle Plate","Surface Monitoring"];const ADD="+ Add new method…";
const SCOPE=["Air","Surfaces","Water","Compressed gases","Personnel","Raw materials","Finished products"],DS=["EM-DS-001 Air Sampling","EM-DS-002 Surface Sampling","EM-DS-003 Personnel Monitoring","EM-DS-004 Water Sampling"],LIM=["Alert Limit","Action Limit","Alert & Action","Qualitative"];
const OPS=["&lt;","&le;","&gt;","&ge;","="],JOIN=["And","Or"],UOM=["CFU/m³","CFU/plate","CFU/swab","CFU/glove","CFU/mL","CFU/100 mL","Particles/m³","EU/mL","ppm","%"];
const esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const limCond=r=>esc(r.c1.op)+" "+esc(r.c1.v)+(r.c2&&r.c2.op?" "+esc((r.j||"").toLowerCase())+" "+esc(r.c2.op)+" "+esc(r.c2.v):"")+(r.uom?" "+esc(r.uom):"");
const limSum=x=>x.pass?"Pass: "+x.pass.map(esc).join(", ")+" | Fail: "+x.fail.map(esc).join(", "):x.limits?Object.entries(x.limits).map(([k,rs])=>(k=="alert"?"Alert":"Action")+": "+rs.map(limCond).join("; ")).join(" | "):"";
const SS={"General":["At Rest","In Operation"],"Pharmaceutical":["At Rest","In Operation","Post-operation"],"Food & Beverage":["Before Production","During Production","After Cleaning"],"Cosmetics & Personal Care":["At Rest","In Operation"],"Medical Devices":["At Rest","In Operation"],"Water & Environmental":["Normal Operation","After Maintenance"]};
PAGES.loc=()=>isNew?locForm():LV.id&&db.locs.find(x=>x.id==LV.id)?(LV.edit?locForm(db.locs.find(x=>x.id==LV.id)):locView(db.locs.find(x=>x.id==LV.id))):list({title:"Monitoring Location",btn:["New Monitoring Location","loc"],tabs:ST4,key:l=>l.st,cols:["Monitoring Location ID","Building/Block Name(ID)","Department Name(ID)","Room Name(ID)","No. of Sampling Points","Created On","Last Activity On","Status"],data:db.locs,row:l=>[lk(l.id),l.b,l.dept,l.r,l.pts.length,l.c,l.la||"--",sp(l.st)],click:l=>l.st=="Pending Approval"?approve(l):(LV={id:l.id,edit:false},render())});

function locView(l){const ml=p=>p.methods.map(x=>esc(x.m)+" · "+esc(x.ss)+" · "+esc(x.lt)+(limSum(x)?`<br><span class="sm2">${limSum(x)}</span>`:"")).join("<br>")||"--",
rows=[["Monitoring Location ID",esc(l.id)],["Site Name","Lab Iconics"],["Building / Block Name(ID)",esc(l.b)],["Department Name(ID)",esc(l.dept)],["Room Name(ID)",esc(l.r)],["No. of Sampling Points",l.pts.length],["Created On",esc(l.c)],["Last Activity On",esc(l.la||"--")]];
$("#pg").innerHTML=`<div class="sv-bar"><span class="sv-tab">Monitoring Location</span><span><button class="btn o" id="lvb">Back</button> <button class="btn o" id="lpp">${ic("print")}Print</button></span></div>
<div class="sv-card"><div class="sv-ch"><span>Monitoring Location</span><span class="sv-r2">Current Status: ${sp(l.st)} <button class="btn sm o" id="lve">Edit</button></span></div>${rows.map(([k,v])=>`<div class="sv-r"><span>${k}</span><b>${v}</b></div>`).join("")}</div>
<div class="sv-card"><div class="sv-ch"><span>Sampling Points (${l.pts.length})</span></div><div style="overflow-x:auto"><table class="sv-t"><thead><tr><th>S.No.</th><th>Sampling Point ID</th><th>Grade/ISO</th><th>Monitoring Scope</th><th>Datasheet</th><th>Description</th><th>Monitoring Methods</th></tr></thead><tbody>${l.pts.map((p,i)=>`<tr><td>${i+1}</td><td><b>${esc(p.sp)}</b></td><td>${esc(p.g)}</td><td>${esc(p.scope)}</td><td>${esc(p.ds)}</td><td>${esc(p.d||"--")}</td><td>${ml(p)}</td></tr>`).join("")}</tbody></table></div></div>`;
$("#lvb").onclick=()=>{LV={id:"",edit:false};render()};$("#lpp").onclick=()=>doPrint();$("#lve").onclick=()=>{LV.edit=true;render()}}
/* Edit location: deleted sampling points / methods take effect only for schedules generated from now on.
   Not-yet-submitted tasks in current cycles lose the deleted sampling point IDs; submitted / closed tasks are untouched. */
function saveLocEdit(l,out){const rem=[];l.pts.forEach(p=>{const n=out.find(o=>o.o==p.sp),nm=n?n.methods.map(x=>x.m):[];p.methods.forEach(x=>{if(!nm.includes(x.m))rem.push({pid:l.id+"/"+p.sp,sp:p.sp,m:x.m,pt:!n})})});
 const cy=cycles(),imp=[],sub=[];rem.forEach(r=>db.samples.filter(x=>x.sch&&x.loc==r.pid&&x.m==r.m).forEach(x=>(nin(x)?imp:sub).push(x)));
 const lab=x=>{const c=cy.find(z=>z.id==x.sch&&z.due==x.due);return x.sch+"/"+(c?c.no:"?")+" (due "+D(x.due)+")"},g={};imp.forEach(x=>{(g[lab(x)]=g[lab(x)]||[]).push(x.loc.split("/").pop()+" – "+x.m)});
 const pts=[...new Set(rem.filter(r=>r.pt).map(r=>r.sp))],mo=rem.filter(r=>!r.pt).map(r=>r.sp+" – "+r.m);
 const apply=()=>{db.samples=db.samples.filter(x=>!imp.includes(x));
  db.scheds.forEach(sc=>{let ch=0;(sc.items||[]).forEach(it=>{if(!it.del&&rem.some(r=>r.pid==it.loc&&r.m==it.m)){it.del=true;it.dis=true;ch=1}});if(ch){sc.locs=[...new Set(sc.items.filter(i=>!i.del).map(i=>i.loc))];sc.next=db.samples.filter(x=>x.sch==sc.id&&x.stage=="Due").map(x=>x.due).sort()[0]||""}});
  l.pts=out.map(({o,...p})=>({...p,m:p.methods.map(x=>x.m).join(", ")}));l.la=fmt();
  aud("Setup","Edited monitoring location "+l.id+" – "+out.length+" sampling point(s) now; deleted "+pts.length+" point(s), "+mo.length+" method(s); "+imp.length+" pending schedule task(s) removed");
  toast("Monitoring Location <b>"+esc(l.id)+"</b> has been updated."+(imp.length?" "+imp.length+" pending task(s) removed from current schedules.":""));LV={id:l.id,edit:false};render()};
 if(!rem.length)return askConfirm({title:"Electronic Signature",msg:"Save changes to Monitoring Location <b>"+esc(l.id)+"</b>?",ok:apply});
 let msg="Confirm changes to <b>"+esc(l.id)+"</b>.";if(pts.length)msg+="<br>Sampling point(s) deleted: <b>"+pts.map(esc).join(", ")+"</b>";if(mo.length)msg+="<br>Method(s) deleted: <b>"+mo.map(esc).join(", ")+"</b>";
 msg+='<span class="cfs">Applies to schedules generated from now on. '+(imp.length?imp.length+" not-yet-submitted task(s) in "+Object.keys(g).length+" current cycle(s) lose these sampling point IDs: "+Object.entries(g).map(([k,v])=>"<b>"+esc(k)+"</b> – "+v.map(esc).join("; ")).join(" · ")+". ":"No current schedule cycle is affected. ")+(sub.length?sub.length+" already submitted / closed task(s) stay unchanged.":"")+"</span>";
 askConfirm({title:"Electronic Signature",msg,ok:apply})}
function locForm(ed){const act=db.grades.filter(g=>g.st=="Active").map(g=>g.n),I=IN(),ss=SS[ind];
$("#pg").innerHTML=`<h1 class="ttl">Monitoring Location</h1>${ed?`<div class="flow"><b>Deleting a sampling point or method applies only to schedules generated from now on.</b> Tasks already submitted are not affected; tasks not yet submitted in current cycles lose the deleted sampling point IDs.</div>`:""}<div class="sec"><h2>Location Details</h2><button type="button" class="btn o" id="fm" disabled title="Add sampling points to enable the floor map">${ic("map")} Floor Map</button></div>${fld("Site Name",`<input class="i" readonly value="Lab Iconics">`)}${fld("Building / Block Name(ID)",`<select class="i" id="lb">${opts(Object.keys(BL),"Select Building")}</select>`)}${fld("Department",`<select class="i" id="ld">${opts(DEPT,"Select Department")}</select>`)}${fld("Room Name(ID)",`<select class="i" id="lr">${opts([],"Select Room")}</select>`)}
<div class="sec"><h2>Sampling Points</h2></div><div class="f"><label>No. of Sampling Points</label><input class="i n" type="number" min="1" max="50" id="ln" value="1"><button class="btn" style="margin-left:10px;flex:none" id="ad">Add</button></div>
<div style="overflow-x:auto"><table class="gt"><thead><tr>${["S.No.","Sampling Point ID","Grade/ISO","Monitoring Scope","Datasheet","Sampling Point Description","Monitoring Method"].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody id="gb"></tbody></table></div>
<div class="acts"><button class="btn g" id="cn">Cancel</button><button class="btn" id="sv">${ed?"Save Changes":"Create Monitoring Location"}</button></div>`;
const limRow=()=>`<div class="lm-r"><div class="lm-c"><select class="i lm-op">${opts(OPS,"Op")}</select><input class="i lm-v" type="number" step="any" placeholder="Value"><select class="i lm-j">${opts(JOIN,"Join")}</select><select class="i lm-op">${opts(OPS,"Op")}</select><input class="i lm-v" type="number" step="any" placeholder="Value"></div><input class="i lm-dec" type="number" min="0" max="6" step="1" placeholder="0"><select class="i lm-uom">${opts(UOM,"Select")}</select><textarea class="i lm-desc" rows="2" placeholder="Pass limit description"></textarea><button type="button" class="btn sm rd lm-rm">Remove</button></div>`;
const limPanel=(k,t)=>`<div class="lm-panel" data-k="${k}"><div class="lm-t"><span class="dot ${k}"></span>${t}</div><div class="lm-h"><span>Limit</span><span>No. of Decimals</span><span>UOM</span><span>Pass Limit Description</span><span></span></div><div class="lm-body">${limRow()}</div></div>`;
const qBox=(k,t)=>`<div class="ql-box" data-k="${k}"><div class="ql-t"><span class="dot ${k}"></span>${t}</div><div class="tg-row"><label>Fields</label><div class="tgi"><input class="tg-in" type="text" maxlength="50"></div></div><div class="hint">Please enter comma(,) after the value.</div></div>`;
const qualHtml=()=>`<div class="ql" data-k="qual">${qBox("pass","Pass Parameter")}${qBox("fail","Fail Parameter")}</div>`;
const mkPanel=k=>{const t=document.createElement("template");t.innerHTML=(k=="qual"?qualHtml():limPanel(k,k=="alert"?"Alert Limit":"Action Limit")).trim();return t.content.firstElementChild};
const applyLt=row=>{const det=row.nextElementSibling,w=det.querySelector(".lm-wrap"),v=row.querySelector(".ltsel").value,want=v=="Alert Limit"?["alert"]:v=="Action Limit"?["action"]:v=="Alert & Action"?["alert","action"]:v=="Qualitative"?["qual"]:[],have={};[...w.children].forEach(p=>have[p.dataset.k]=p);w.replaceChildren(...want.map(k=>have[k]||mkPanel(k)));det.hidden=!want.length};
const addChip=(inp,v)=>{const w=inp.closest(".lm-wrap");if([...w.querySelectorAll(".ct")].some(c=>c.textContent.toLowerCase()==v.toLowerCase()))return toast('"'+v+'" is already added');const c=document.createElement("span");c.className="chip";const x=document.createElement("span");x.className="ct";x.textContent=v;const b=document.createElement("button");b.type="button";b.className="cx";b.title="Remove";b.textContent="×";c.append(x,b);inp.before(c)};
const addTags=(inp,fin)=>{const p=inp.value.split(","),rest=fin?"":p.pop();p.map(x=>x.trim()).filter(Boolean).forEach(v=>addChip(inp,v));inp.value=rest};
const readLim=p=>[...p.querySelectorAll(".lm-r")].map(r=>{const c=r.querySelectorAll(".lm-op"),v=r.querySelectorAll(".lm-v");return{c1:{op:c[0].value,v:v[0].value},j:r.querySelector(".lm-j").value,c2:{op:c[1].value,v:v[1].value},dec:r.querySelector(".lm-dec").value,uom:r.querySelector(".lm-uom").value,desc:r.querySelector(".lm-desc").value.trim()}});
const limErr=(rows,t)=>{for(const r of rows){if(!r.c1.op||r.c1.v==="")return t+": enter operator and value";const a=[r.c2.op,r.c2.v,r.j].filter(x=>x!=="").length;if(a&&a<3)return t+": complete the second condition (join, operator and value)";if(!r.uom)return t+": select UOM";if(r.dec!==""&&(!(+r.dec>=0)||+r.dec>6||!Number.isInteger(+r.dec)))return t+": decimals must be a whole number from 0 to 6"}return""};
const readDet=(row,lt)=>{const w=row.nextElementSibling.querySelector(".lm-wrap");if(lt=="Qualitative"){const g=k=>[...w.querySelectorAll('.ql-box[data-k="'+k+'"] .ct')].map(x=>x.textContent),p=g("pass"),f=g("fail");if(!p.length)return{err:"add at least one Pass parameter field"};if(!f.length)return{err:"add at least one Fail parameter field"};return{v:{pass:p,fail:f}}}const v={limits:{}};for(const k of lt=="Alert Limit"?["alert"]:lt=="Action Limit"?["action"]:["alert","action"]){const rows=readLim(w.querySelector('.lm-panel[data-k="'+k+'"]')),e=limErr(rows,k=="alert"?"Alert Limit":"Action Limit");if(e)return{err:e};v.limits[k]=rows}return{v}};
const mrow=()=>`<tr class="mrw"><td></td><td><div class="ind"><span class="tw">└</span><select class="i msel">${opts([...METH,ADD],"Select Monitoring Method")}</select></div></td><td><select class="i">${opts(ss,"Select Sampling State")}</select></td><td><select class="i ltsel">${opts(LIM,"Select Limit Type")}</select></td><td><button class="btn sm rd rm" title="Remove method">×</button></td><td></td><td></td></tr><tr class="lmt" hidden><td></td><td colspan="6"><div class="lm-wrap"></div></td></tr>`;
const FM={},ptsNow=()=>[...$("#gb").querySelectorAll("tr.ptr")].map(t=>({sp:t.querySelector("input").value.trim(),g:t.querySelectorAll("select")[0].value})).filter(p=>p.sp),fmSync=()=>{const b=$("#fm");if(b){b.disabled=!ptsNow().length;b.title=b.disabled?"Add sampling points to enable the floor map":"Open floor map"}};const renum=()=>{const r=[...$("#gb").querySelectorAll("tr.ptr")];r.forEach((t,i)=>t.cells[0].textContent=i+1);$("#ln").value=r.length;fmSync()};const rowsH=(n,app)=>{let h="";for(let i=1;i<=n;i++)h+=`<tr class="ptr"><td>${i}</td><td><input class="i" placeholder="Enter Sampling Point ID"></td><td><select class="i">${opts(act,"Select Grade/ISO")}</select></td><td><select class="i">${opts(SCOPE,"Select Scope")}</select></td><td><select class="i">${opts(DS,"Select Datasheet")}</select></td><td><input class="i" placeholder="Enter description"></td><td><button class="btn sm am">+ Add Method</button> <button class="btn sm rd dpt" type="button" title="Delete sampling point">Delete</button></td></tr><tr class="mhd"><td></td><td class="ih"><span class="tw">└</span>Monitoring Method</td><td>Sampling State</td><td>Limit Type</td><td>Action</td><td></td><td></td></tr>${mrow()}`;app?$("#gb").insertAdjacentHTML("beforeend",h):$("#gb").innerHTML=h;renum()};if(!ed)rowsH(1);
const grp=tr=>{const o=[];let x=tr.nextElementSibling;while(x&&!x.classList.contains("ptr")){if(x.classList.contains("mrw"))o.push(x);x=x.nextElementSibling}return o};
const setSel=(x,v)=>{if(v&&![...x.options].some(o=>o.value==v))x.add(new Option(v,v));x.value=v||""};
const fillLim=(mr,m)=>{const w=mr.nextElementSibling.querySelector(".lm-wrap");if(!w)return;if(m.lt=="Qualitative"){["pass","fail"].forEach(k=>{const inp=w.querySelector('.ql-box[data-k="'+k+'"] .tg-in');if(inp)(m[k]||[]).forEach(v=>addChip(inp,v))});return}
 ["alert","action"].forEach(k=>{const rs=m.limits&&m.limits[k],pn=w.querySelector('.lm-panel[data-k="'+k+'"]');if(!pn||!rs)return;const body=pn.querySelector(".lm-body");rs.forEach((r,i)=>{if(i)body.insertAdjacentHTML("beforeend",limRow());const row=body.querySelectorAll(".lm-r")[i],op=row.querySelectorAll(".lm-op"),v=row.querySelectorAll(".lm-v");setSel(op[0],r.c1.op);v[0].value=r.c1.v;setSel(row.querySelector(".lm-j"),r.j);setSel(op[1],r.c2&&r.c2.op);v[1].value=(r.c2&&r.c2.v)||"";row.querySelector(".lm-dec").value=r.dec||"";setSel(row.querySelector(".lm-uom"),r.uom);row.querySelector(".lm-desc").value=r.desc||""})})};
const fillPt=p=>{rowsH(1,true);const tr=[...$("#gb").querySelectorAll("tr.ptr")].pop(),f=tr.querySelectorAll("input,select");tr.dataset.o=p.sp;f[0].value=p.sp;f[0].readOnly=true;setSel(f[1],p.g);setSel(f[2],p.scope);setSel(f[3],p.ds);f[4].value=p.d||"";
 p.methods.forEach((m,k)=>{if(k){const ms=grp(tr);ms[ms.length-1].nextElementSibling.insertAdjacentHTML("afterend",mrow())}const mr=grp(tr)[k],q=mr.querySelectorAll("select");mr.dataset.o=m.m;setSel(q[0],m.m);setSel(q[1],m.ss);setSel(q[2],m.lt);applyLt(mr);fillLim(mr,m)})};
if(ed){$("#lb").value=ed.b;$("#ld").value=ed.dept;$("#lr").innerHTML=opts(BL[ed.b]||[ed.r],"Select Room");$("#lr").value=ed.r;["#lb","#ld","#lr"].forEach(x=>$(x).disabled=true);$("#gb").innerHTML="";ed.pts.forEach(fillPt);renum()}
if(ed)ed.pts.forEach(p=>{if(p.pos)FM[p.sp]=p.pos});
$("#gb").addEventListener("input",e=>{if(e.target.closest("tr.ptr")&&e.target.tagName=="INPUT")fmSync()});
/* Floor map: default plan generated for the room; sampling points can be dragged to any spot. Saved with the location, shown in Location History > Floor Map. */
$("#fm").onclick=()=>{const P=ptsNow();if(!P.length)return;const n=P.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),def=i=>({x:+((i%cols+.5)/cols*100).toFixed(1),y:+((Math.floor(i/cols)+.5)/rows*100).toFixed(1)});
 let pos=P.map((p,i)=>FM[p.sp]?{...FM[p.sp]}:def(i));const room=$("#lr").value||"Room not selected",path=[$("#lb").value,$("#ld").value].filter(Boolean).join(" › ");
 modal("Floor Map – "+esc(room),`<div class="sm2" style="margin-bottom:8px">${esc(path)||"Building / department not selected"} · ${n} sampling point${n==1?"":"s"}</div><div class="flow" style="display:block;margin-bottom:10px">Drag a sampling point anywhere inside the room, or pick it from the list. The layout is saved with the location and appears in the Location History report floor map.</div>
 <div class="frx fme"><div><div class="fri s-mu" id="fmr" style="min-height:${Math.max(320,rows*125)}px;touch-action:none">${P.map((p,i)=>`<button type="button" class="fpn s-mu" data-i="${i}" style="left:${pos[i].x}%;top:${pos[i].y}%;cursor:grab;touch-action:none" title="${esc(p.sp)}"><i>${i+1}</i><span>${esc(p.sp)}</span></button>`).join("")}<span class="fre"></span><span>Entrance</span></div></div>
 <div><div class="tblw fpz"><table class="hxn"><thead><tr><th>#</th><th>Sampling Point</th><th>Grade/ISO</th></tr></thead><tbody>${P.map((p,i)=>`<tr data-i="${i}" style="cursor:pointer"><td>${i+1}</td><td><b>${esc(p.sp)}</b></td><td>${esc(p.g||"--")}</td></tr>`).join("")}</tbody></table></div></div></div>`,
 [{t:"Reset Layout",c:"g",f:()=>{pos=P.map((p,i)=>def(i));put();return false}},{t:"Save Layout",f:()=>{P.forEach((p,i)=>FM[p.sp]=pos[i]);toast("Floor map layout saved – applied when you save the location")}}]);
 const ov=[...document.querySelectorAll(".ov")].pop(),box=ov.querySelector("#fmr"),pins=[...box.querySelectorAll(".fpn")],rws=[...ov.querySelectorAll("tbody tr")];ov.querySelector(".md").style.width="min(920px,96vw)";
 const pick=i=>{pins.forEach((b,k)=>b.classList.toggle("on",k==i));rws.forEach((r,k)=>r.classList.toggle("on",k==i))},put=()=>pins.forEach((b,i)=>{b.style.left=pos[i].x+"%";b.style.top=pos[i].y+"%"});
 rws.forEach((r,i)=>r.onclick=()=>pick(i));
 pins.forEach((b,i)=>{b.onpointerdown=e=>{e.preventDefault();pick(i);b.setPointerCapture(e.pointerId);b.style.cursor="grabbing";const mv=ev=>{const r=box.getBoundingClientRect();pos[i]={x:+Math.min(96,Math.max(4,(ev.clientX-r.left)/r.width*100)).toFixed(1),y:+Math.min(94,Math.max(6,(ev.clientY-r.top)/r.height*100)).toFixed(1)};put()},up=()=>{b.style.cursor="grab";b.removeEventListener("pointermove",mv);b.removeEventListener("pointerup",up)};b.addEventListener("pointermove",mv);b.addEventListener("pointerup",up)}})};
$("#gb").onclick=e=>{const t=e.target,cl=n=>t.classList.contains(n);if(cl("am")){const ms=grp(t.closest("tr.ptr"));ms[ms.length-1].nextElementSibling.insertAdjacentHTML("afterend",mrow())}else if(cl("dpt")){const tr=t.closest("tr.ptr");if($("#gb").querySelectorAll("tr.ptr").length<2)return toast("At least one sampling point is required");let x=tr.nextElementSibling;while(x&&!x.classList.contains("ptr")){const n=x.nextElementSibling;x.remove();x=n}tr.remove();renum()}else if(cl("rm")){const r=t.closest("tr.mrw");let p=r.previousElementSibling;while(!p.classList.contains("ptr"))p=p.previousElementSibling;if(grp(p).length>1){r.nextElementSibling.remove();r.remove()}else toast("At least one method is required")}else if(cl("lm-rm")){const b=t.closest(".lm-body");if(b.children.length>1)t.closest(".lm-r").remove();else toast("At least one limit is required")}else if(cl("cx")){t.closest(".chip").remove()}else{const g=t.closest(".tgi");if(g)g.querySelector(".tg-in").focus()}};
$("#gb").addEventListener("change",e=>{if(e.target.classList.contains("ltsel"))applyLt(e.target.closest("tr.mrw"))});
$("#gb").addEventListener("input",e=>{if(e.target.classList.contains("tg-in")&&e.target.value.includes(","))addTags(e.target,false)});
$("#gb").addEventListener("keydown",e=>{const t=e.target;if(!t.classList.contains("tg-in"))return;if(e.key==","||e.key=="Enter"){e.preventDefault();addTags(t,true)}else if(e.key=="Backspace"&&!t.value){const c=t.parentElement.querySelectorAll(".chip");if(c.length)c[c.length-1].remove()}});
$("#gb").addEventListener("focusout",e=>{if(e.target.classList.contains("tg-in"))addTags(e.target,true)});
$("#gb").onchange=e=>{const t=e.target;if(!t.classList.contains("msel")||t.value!=ADD)return;t.value="";modal("Add Monitoring Method",fld("Method Name",`<input class="i" id="nm" maxlength="100" placeholder="Enter monitoring method name">`),[{t:"Add",f:o=>{clearFErrs(o);const ne=o.querySelector("#nm"),nm=ne.value.trim();if(!nm){setFErr(ne,"Please enter Monitoring Method Name (max 100 chars).");focusFirstErr(o);return false}const ex=METH.find(x=>x.toLowerCase()==nm.toLowerCase()),use=ex||nm;if(!ex){METH.push(nm);METH.sort((a,b)=>a.localeCompare(b));aud("Setup","Added monitoring method "+nm)}
 document.querySelectorAll("#gb .msel").forEach(x=>{const v=x.value;x.innerHTML=opts([...METH,ADD],"Select Monitoring Method");x.value=v});t.value=use;toast(ex?"Method already exists – selected":"Monitoring method added")}}])};
$("#lb").onchange=e=>$("#lr").innerHTML=opts(BL[e.target.value]||[],"Select Room");$("#ad").onclick=()=>{const want=Math.max(1,Math.min(50,+$("#ln").value||1)),have=$("#gb").querySelectorAll("tr.ptr").length;if(want>have)rowsH(want-have,true);else if(want<have){toast("Use Delete on a sampling point row to remove it");renum()}};$("#cn").onclick=()=>{if(ed){LV.edit=false;render()}else go("loc")};
$("#sv").onclick=()=>{clearFErrs($("#pg"));document.querySelectorAll("#gb .tg-in").forEach(i=>addTags(i,true));const lb=$("#lb"),ld=$("#ld"),lr=$("#lr"),b=lb.value,d=ld.value,r=lr.value;let ok=true;
if(!b){setFErr(lb,"Please select Building / Block Name(ID).");ok=false}
if(!d){setFErr(ld,"Please select Department.");ok=false}
if(!r){setFErr(lr,"Please select Room Name(ID).");ok=false}
const pts=[...$("#gb").querySelectorAll("tr.ptr")],ids=[],out=[];
for(const tr of pts){const f=[...tr.querySelectorAll("input,select")],n=tr.cells[0].textContent,lbls=["Sampling Point ID","Grade/ISO","Monitoring Scope","Datasheet"];
 for(let j=0;j<4;j++){if(!f[j].value.trim()){setFErr(f[j],"Please "+(j===0?"enter ":"select ")+lbls[j]+".");ok=false}}
 const mr=grp(tr),ms=mr.map(m=>[...m.querySelectorAll("select")].map(x=>x.value)),seenM=new Set(),md=[];
 for(let k=0;k<mr.length;k++){
  const sels=[...mr[k].querySelectorAll("select")],ml=["Monitoring Method","Sampling State","Limit Type"];
  for(let j=0;j<3;j++){if(!ms[k][j]){setFErr(sels[j],"Please select "+ml[j]+".");ok=false}}
  if(ms[k][0]&&seenM.has(ms[k][0])){setFErr(sels[0],"Duplicate monitoring method in row "+n+".");ok=false}
  if(ms[k][0])seenM.add(ms[k][0]);
  if(ms[k].every(Boolean)){
   const orig=ed&&tr.dataset.o&&(ed.pts.find(p=>p.sp==tr.dataset.o)||{methods:[]}).methods.find(x=>x.m==mr[k].dataset.o),det=orig&&!orig.limits&&!orig.pass&&orig.m==ms[k][0]&&orig.lt==ms[k][2]?{v:{}}:readDet(mr[k],ms[k][2]);
   if(det.err){setBlkErr(mr[k].nextElementSibling||mr[k],det.err);ok=false}
   md.push(det.v||{});
  }else md.push({});
 }
 const pidV=f[0].value.trim();
 if(pidV&&ids.some(x=>x.toLowerCase()==pidV.toLowerCase())){setFErr(f[0],"Sampling Point ID must be unique.");ok=false}
 ids.push(pidV);
 out.push({o:tr.dataset.o||"",...(FM[pidV]?{pos:FM[pidV]}:{}),sp:pidV,g:f[1].value,scope:f[2].value,ds:f[3].value,d:f[4].value.trim(),methods:ms.map((m,k)=>({m:m[0],ss:m[1],lt:m[2],...md[k]}))})}
if(!ok)return focusFirstErr($("#pg"));
if(ed)return saveLocEdit(ed,out);const id=`${code(b)}/${code(d)}/${code(r)}`;if(db.locs.some(l=>l.id==id)){setFErr(lr,"Monitoring location already exists: "+id);return focusFirstErr($("#pg"))}
askConfirm({title:"Electronic Signature",msg:`Create Monitoring Location <b>${esc(id)}</b> with ${out.length} sampling point(s)?`,ok:()=>{db.locs.push({id,b,dept:d,r,pts:out.map(o=>({...o,m:o.methods.map(x=>x.m).join(", ")})),st:"Pending Approval",c:fmt(),la:""});aud("Setup","Created monitoring location "+id+" with "+out.length+" sampling point(s)");toast("Monitoring Location <b>"+esc(id)+"</b> has been created.");go("loc")}})}}
/* Schedule: pick active points, frequency, first due date */
PAGES.sched=()=>isNew?schedForm():SV.id?(SV.edit?schedForm(db.scheds.find(x=>x.id==SV.id)):schedView(db.scheds.find(x=>x.id==SV.id))):list({click:x=>{SV={id:x.id,edit:false};render()},title:"Monitoring Schedule",btn:["New Schedule","sched"],tabs:["All","Active","On Hold","Disabled"],key:s=>s.st=="Terminated"?"Disabled":s.st,cols:["Schedule ID","Schedule Name","Sampling Points","Frequency","Tolerance","Next Due","Status","Action"],data:db.scheds.filter(s=>!s.uns),row:s=>{const off=s.st=="Disabled"||s.st=="Terminated";return[`<b>${s.id}</b>`,esc(s.name||"--"),s.locs.length,"Every "+s.freq,(s.tol??0)+" Days",off?"--":D(s.next),sp(off?"Disabled":s.st)+(!off&&s.reason?` <span class="sm2">(${esc(s.reason)})</span>`:""),off?`<button class="btn sm rd" disabled title="Schedule is disabled">Hold</button>`:(s.st=="Active"?btn("hold","Hold","rd"):btn("rel","Release"))]},empty:"No schedules"});
function schedView(sc){const off=sc.st=="Disabled"||sc.st=="Terminated",typ=sc.fu=="Days"&&sc.fn==1?"Daily":sc.fu=="Days"&&sc.fn==7?"Weekly":sc.fu=="Months"&&sc.fn==1?"Monthly":sc.fu=="Years"&&sc.fn==1?"Yearly":"Custom",
starts=sc.items.filter(i=>!i.del).map(i=>i.due).sort(),ends=sc.items.filter(i=>!i.del).map(i=>i.end).filter(Boolean).sort(),pg=pid=>{const l=db.locs.find(z=>pid.startsWith(z.id+"/")),p=l&&l.pts.find(q=>l.id+"/"+q.sp==pid);return p?p.g:"--"},
nextOf=i=>{const d=db.samples.filter(x=>x.sch==sc.id&&x.loc==i.loc&&x.m==i.m&&x.stage=="Due").map(x=>x.due).sort()[0];return d?D(d):"--"},
kvs=[["Monitoring Schedule ID",`<b>${esc(sc.id)}</b>`],["Schedule Name",`<b>${esc(sc.name||"--")}</b>`],["Frequency",`<b>${sc.fn}</b>`],["Frequency Unit",`<b>${esc(sc.fu)}</b>`],["Schedule Type",`<b>${typ}</b>`],["Tolerance Period",`<b>${sc.tol??0} Days</b>`],["Schedule Start Date",`<b>${starts[0]?D(starts[0]):"--"}</b>`],["Schedule End Date",`<b>${ends.length?D(ends[ends.length-1]):"--"}</b>`],["Next Schedule Date",`<b>${sc.next&&!off?D(sc.next):"--"}</b>`],["No. of Monitoring Locations",`<b>${new Set(sc.items.filter(i=>!i.del).map(i=>PI(i.loc).loc)).size}</b>`],["No. of Sampling Points",`<b>${new Set(sc.items.filter(i=>!i.del).map(i=>i.loc)).size}</b>`],["Created by",`<b>Vishnu Ajith</b>`],["Created On",`<b>${esc(sc.c||"--")}</b>`]].concat(sc.reason?[["Reason",`<b>${esc(sc.reason)}</b>`]]:[]),
log=[{t:"CREATE",on:sc.c||"--",r:"Created"}].concat(db.audit.filter(a=>a.ty=="Schedule"&&/^(Edited|Held|Released|Disabled|Terminated) /.test(a.d)&&a.d.includes(sc.id+" ")||a.ty=="Schedule"&&/^(Edited|Held|Released|Disabled|Terminated) /.test(a.d)&&a.d.endsWith(sc.id)).map(a=>({t:a.d.split(" ")[0].toUpperCase().replace("HELD","HOLD").replace("RELEASED","RELEASE").replace("EDITED","EDIT").replace("DISABLED","DISABLE").replace("TERMINATED","DISABLE"),on:a.t,r:a.d})));
$("#pg").innerHTML=`<div class="sv-bar"><span class="sv-tab">Monitoring Schedule</span><span><button class="btn o" id="vb">Back</button> <button class="btn o" id="pp">${ic("print")}Print</button></span></div>
<div class="sv-card"><div class="sv-ch"><span>Monitoring Schedule</span><span class="sv-r2">Current Status: ${sp(off?"Disabled":sc.st)} ${!off?'<button class="btn sm o" id="ve">Edit</button> <button class="btn sm rd" id="vd">Disable</button>':""}</span></div>${kvs.map(([k,v])=>`<div class="sv-r"><span>${k}</span>${v}</div>`).join("")}</div>
<div class="sv-card"><div class="sv-ch"><span>Monitoring Location</span></div><div style="overflow-x:auto"><table class="sv-t"><thead><tr><th>Monitoring Location ID</th><th>Grade/ISO</th><th>Monitoring Method</th><th>Status</th><th>Start Due Date</th><th>Next Due Date</th><th>End Date</th></tr></thead><tbody>${sc.items.map(i=>`<tr><td>${lk(PI(i.loc).loc,esc(i.loc))}</td><td>${esc(pg(i.loc))}</td><td>${esc(i.m)}</td><td>${i.del?'<b style="color:var(--rd)">Removed from location</b>':i.dis||off?'<b style="color:var(--rd)">Disabled</b>':'<b style="color:var(--ok)">Enabled</b>'}</td><td>${D(i.due)}</td><td>${i.dis||off?"--":nextOf(i)}</td><td>${i.end?D(i.end):"--"}</td></tr>`).join("")}</tbody></table></div></div>
<h2 class="sv-h2">Event Log</h2><div class="sv-card"><div style="overflow-x:auto"><table class="sv-t"><thead><tr><th>Action Type</th><th>Action By</th><th>Action On</th><th>Remark</th><th>Version</th></tr></thead><tbody>${log.map((e,n)=>`<tr><td><b>${esc(e.t)}</b></td><td>Vishnu Ajith</td><td>${esc(e.on)}</td><td>${esc(e.r)}</td><td>V${n+1}</td></tr>`).join("")}</tbody></table></div></div>`;
$("#vb").onclick=()=>{SV={id:"",edit:false};render()};$("#pp").onclick=()=>doPrint();if(!off){$("#ve").onclick=()=>{SV.edit=true;render()};$("#vd").onclick=()=>ACT.disable(sc)}}
function schedForm(ed){const added=ed?[...new Set(ed.items.filter(i=>!i.del).map(i=>PI(i.loc).loc))].map(id=>db.locs.find(l=>l.id==id)).filter(Boolean):[],UN=["Hours","Days","Months","Years"],avail=()=>db.locs.filter(l=>l.st=="Active"&&!added.some(a=>a.id==l.id));
$("#pg").innerHTML=`<h1 class="ttl">Monitoring Schedule</h1>
<div class="sec"><h2>Schedule</h2></div>${fld("Schedule Name",`<input class="i" id="sn" maxlength="100" placeholder="Enter Schedule Name" ${ed?`readonly value="${esc(ed.name||"")}"`:""}>`).replace('class="f"','class="f h"')}${fld("Schedule ID",`<input class="i" id="sid" maxlength="30" placeholder="Enter Schedule ID" ${ed?"readonly":""} value="${ed?esc(ed.id):"SCH-"+String(seq.s+1).padStart(4,"0")}">`).replace('class="f"','class="f h"')}${fld("Frequency",`<input class="i" id="sq" type="number" min="1" step="1" placeholder="Enter Frequency" ${ed?`disabled value="${ed.fn}"`:""}><select class="i" id="su" ${ed?"disabled":""}>${opts(UN,"Select Frequency Unit")}</select>`)}${fld("Tolerance Period",`<input class="i" id="stl" type="number" min="0" step="1" placeholder="Enter Tolerance Period in Days" ${ed?`disabled value="${ed.tol}"`:""}><span class="sfx">Days</span>`).replace('class="f"','class="f h"')}${fld("Batch / Campaign ID",`<input class="i" id="s_bt" maxlength="60" placeholder="Optional – default Batch, Lot or Campaign ID" value="${ed?esc(ed.batch||""):""}">`).replace('class="f"','class="f h"')}
<div class="sec"><h2>Optional Rules &amp; Hold Times <span class="sm2" style="font-weight:400">(skippable defaults)</span></h2></div>
<div class="em-opt-grid">
 <div class="em-opt-card"><label><input type="checkbox" id="s_opt_nc" ${ed&&ed.optNC?"checked":""}> Suggest Negative Control</label><small>Prompts QA to include a blank plate per cycle (always skippable).</small></div>
 <div class="em-opt-card"><label><input type="checkbox" id="s_opt_skds" ${ed&&ed.allowSkipDS?"checked":""}> Allow Skip / N/A on Datasheet</label><small>Enables one-click N/A on non-applicable datasheet steps.</small></div>
 <div class="em-opt-card"><label>Max Pre-Incubation Hold (hrs)</label><input type="number" min="0" step="0.5" class="i" id="s_ht_pre" style="margin-top:4px;height:30px" placeholder="Leave blank to skip" value="${ed&&ed.htPre!=null?esc(ed.htPre):""}"><small>Sampling End → Incubation Start warning limit.</small></div>
 <div class="em-opt-card"><label>Max Post-Incubation Hold (hrs)</label><input type="number" min="0" step="0.5" class="i" id="s_ht_post" style="margin-top:4px;height:30px" placeholder="Leave blank to skip" value="${ed&&ed.htPost!=null?esc(ed.htPost):""}"><small>Incubation End → Result Logging warning limit.</small></div>
</div>
<div class="sec"><h2>Schedule Creation</h2><button class="btn" id="al" type="button">Add Monitoring Location</button></div>
<div id="lg"><div class="nr">No records available.</div></div>
<div class="acts"><button class="btn g" id="cn">Cancel</button><button class="btn" id="sv">${ed?"Save Changes":"Create Schedule"}</button></div>`;
const isMethodSub=(scId,pid,m)=>db.samples.some(x=>x.sch==scId&&x.loc==pid&&x.m==m&&(x.sub||INI.includes(x.stage)||x.stage=="Not Performed"));
const blk=(l,ex)=>{const pts=pointsOf(l).map(p=>({p,ms:ex?p.ms.filter(m=>ex.some(i=>i.loc==p.id&&i.m==m)):p.ms})).filter(x=>x.ms.length),nextOf=(pid,m)=>{const d=db.samples.filter(x=>ed&&x.sch==ed.id&&x.loc==pid&&x.m==m&&x.stage=="Due"&&!x.sub).map(x=>x.due).sort()[0];return d?D(d):"--"};
return`<div class="lb" data-l="${esc(l.id)}"><div class="lbh"><span>${lk(l.id)} &nbsp;·&nbsp; ${esc(l.b)} &nbsp;·&nbsp; ${esc(l.dept)} &nbsp;·&nbsp; ${esc(l.r)} <span class="lst"></span></span><span class="lbb"><button class="btn sm rd lrm" type="button">Remove</button></span></div><table class="sgt"><thead><tr><th style="width:44px"></th><th>Sampling Point ID</th><th>Grade/ISO</th><th colspan="2">Monitoring Scope</th></tr></thead>${pts.map(({p,ms})=>{const pon=!ex||ex.some(i=>i.loc==p.id&&!i.dis),ptLkd=!!(ed&&ex&&ms.some(m=>isMethodSub(ed.id,p.id,m)));return`<tbody data-p="${esc(p.id)}"><tr class="sph"><td><input type="checkbox" class="pk" ${pon?"checked":""} ${ptLkd?'disabled title="Cannot uncheck – a method is already submitted for sampling"':""}></td><td><b>${esc(p.sp)}</b></td><td>${esc(p.g)}</td><td colspan="2"><div class="sph-r"><span>${esc(p.scope)}</span><button class="btn sm rd prm" type="button"${ptLkd?' disabled title="Cannot remove – a method on this sampling point is already submitted for sampling"':""}>Remove</button></div></td></tr><tr class="spm"><td></td><td>Method Name</td><td>Start Due Date</td><td>Next Due Date</td><td>End Date</td></tr>${ms.map(m=>{const it=ex&&ex.find(i=>i.loc==p.id&&i.m==m),lkd=!!(ed&&it&&isMethodSub(ed.id,p.id,m));return`<tr class="spr" data-m="${esc(m)}" ${it?'data-ex="1"':""} ${lkd?'data-locked="1"':""}><td><input type="checkbox" class="mk" ${!it||!it.dis?"checked":""}></td><td>${esc(m)}${lkd?' <span class="sub-lk">Submitted</span>':""}</td><td>${dpk("","dd",it?it.due:TODAY,lkd?"":TODAY)}</td><td><input class="i nd" disabled placeholder="--" ${it?`value="${nextOf(p.id,m)}"`:""}></td><td>${dpk("","ed",it?(it.end||""):addF(TODAY,12,"Months"),TODAY)}</td></tr>`}).join("")}</tbody>`}).join("")}</table></div>`};
const nx=()=>{const n=+$("#sq").value,u=$("#su").value;$("#lg").querySelectorAll(".spr").forEach(r=>{const due=dget(r.querySelector(".dd")),end=dget(r.querySelector(".ed")),o=r.querySelector(".nd");if(!due||!(n>=1)||!u){o.value="";o.placeholder="Set frequency";return}const x=addF(due,n,u);o.value=end&&x>end?"--":D(x)})};
const sync=()=>{$("#lg").querySelectorAll("tbody[data-p]").forEach(t=>{const on=t.querySelector(".pk").checked;t.querySelectorAll(".spr").forEach(r=>{const m=r.querySelector(".mk"),lkd=!!r.dataset.locked;m.disabled=!on||lkd;r.classList.toggle("dis",!on||!m.checked);const dd=r.querySelector(".dd"),en=r.querySelector(".ed");if(dd)dd.disabled=!on||!m.checked||lkd;if(en)en.disabled=!on||!m.checked})})};
if(ed){$("#su").value=ed.fu;$("#lg").innerHTML=added.map(l=>blk(l,ed.items.filter(i=>!i.del&&i.loc.startsWith(l.id+"/")))).join("");sync();nx()}
$("#al").onclick=()=>{const L=avail();if(!L.length)return toast(db.locs.some(l=>l.st=="Active")?"All active monitoring locations are already added":"No active monitoring locations available");
modal("Add Monitoring Location",`<div id="ml_blk"><table><thead><tr><th style="width:36px"></th><th>Monitoring Location ID</th><th>Building/Block</th><th>Department</th><th>Room</th><th>No. of Sampling Points</th></tr></thead><tbody>${L.map(l=>`<tr><td><input type="checkbox" class="lk" data-id="${esc(l.id)}"></td><td>${lk(l.id)}</td><td>${esc(l.b)}</td><td>${esc(l.dept)}</td><td>${esc(l.r)}</td><td>${l.pts.length}</td></tr>`).join("")}</tbody></table></div>`,[{t:"Add",f:o=>{clearFErrs(o);const ids=[...o.querySelectorAll(".lk:checked")].map(c=>c.dataset.id);if(!ids.length){setBlkErr(o.querySelector("#ml_blk"),"Please select at least one Monitoring Location.");focusFirstErr(o);return false}
if(!added.length)$("#lg").innerHTML="";ids.forEach(id=>{const l=db.locs.find(x=>x.id==id);added.push(l);$("#lg").insertAdjacentHTML("beforeend",blk(l))});sync();nx()}}]);document.querySelector(".md").style.width="min(960px,96vw)"};
$("#lg").onchange=e=>{const c=e.target.classList;if(c.contains("pk")||c.contains("mk"))sync();if(c.contains("dd")||c.contains("ed"))nx()};$("#sq").oninput=nx;$("#su").onchange=nx;
$("#lg").onclick=e=>{if(e.target.classList.contains("prm")){const t=e.target.closest("tbody[data-p]");if(!t)return;if(t.querySelector("[data-locked]"))return toast("Cannot remove sampling point – one or more methods are already submitted for sampling");const b=t.closest(".lb");t.remove();if(!b.querySelector("tbody[data-p]")){const i=added.findIndex(a=>a.id==b.dataset.l);if(i>=0)added.splice(i,1);b.remove()}if(!added.length)$("#lg").innerHTML='<div class="nr">No records available.</div>';toast("Sampling point removed – click Save Changes to apply");return}if(!e.target.classList.contains("lrm"))return;const b=e.target.closest(".lb");if(b.querySelector("[data-locked]"))return toast("Cannot remove location – one or more methods are already submitted for sampling. Remove unsubmitted sampling points instead.");const i=added.findIndex(a=>a.id==b.dataset.l);if(i>=0)added.splice(i,1);b.remove();if(!added.length)$("#lg").innerHTML='<div class="nr">No records available.</div>'};
$("#cn").onclick=()=>{if(ed){SV.edit=false;render()}else go("sched")};
const saveEdit=()=>{clearFErrs($("#pg"));if(!added.length){setBlkErr($("#lg"),"Please add at least one Monitoring Location.");return focusFirstErr($("#pg"))}
const keep=[],nw=[],pts=Object.fromEntries(added.flatMap(pointsOf).map(p=>[p.id,p])),origMap=new Map(ed.items.filter(i=>!i.del).map(i=>[i.loc+"|"+i.m,i]));let resched=0,ok=true;
for(const t of $("#lg").querySelectorAll("tbody[data-p]")){const pid=t.dataset.p,pon=t.querySelector(".pk").checked;for(const r of t.querySelectorAll(".spr")){const m=r.dataset.m,on=pon&&r.querySelector(".mk").checked;
if(r.dataset.ex){const it=origMap.get(pid+"|"+m);if(!it)continue;const lkd=isMethodSub(ed.id,pid,m);
if(lkd){const ee=r.querySelector(".ed"),end=dget(ee)||it.end||"";if(end&&end<it.due){setFErr(ee,"End date cannot be before start due date.");ok=false}else keep.push({...it,end,dis:false});continue}
const de=r.querySelector(".dd"),ee=r.querySelector(".ed"),due=dget(de),end=dget(ee);
if(on){if(!due){setFErr(de,"Please select Start Due Date.");ok=false}else if(due!=it.due&&due<TODAY){setFErr(de,"Due date cannot be in the past.");ok=false}if(!end){setFErr(ee,"Please select End Date.");ok=false}else if(due&&end<due){setFErr(ee,"End date cannot be before due date.");ok=false}if(due&&end&&end>=due&&(due==it.due||due>=TODAY)){if(due!=it.due)resched++;keep.push({...it,due,end,nxt:addF(due,ed.fn,ed.fu),dis:false})}}
else{keep.push({...it,due:due||it.due,end:end||it.end||"",dis:true})}}
else if(on){const de=r.querySelector(".dd"),ee=r.querySelector(".ed"),due=dget(de),end=dget(ee);if(!due){setFErr(de,"Please select Start Due Date.");ok=false}else if(due<TODAY){setFErr(de,"Due date cannot be in the past.");ok=false}if(!end){setFErr(ee,"Please select End Date.");ok=false}else if(due&&end<due){setFErr(ee,"End date cannot be before due date.");ok=false}if(due&&end&&due>=TODAY&&end>=due)nw.push({loc:pid,m,due,end,nxt:addF(due,ed.fn,ed.fu)})}}}
if(!ok)return focusFirstErr($("#pg"));
ed.items.filter(i=>!i.del&&isMethodSub(ed.id,i.loc,i.m)&&!keep.some(k=>k.loc==i.loc&&k.m==i.m)).forEach(i=>keep.push({...i,dis:false}));
if(!keep.length&&!nw.length){setBlkErr($("#lg"),"Please select at least one sampling point and method.");return focusFirstErr($("#pg"))}
const removed=ed.items.filter(i=>!i.del&&!keep.some(k=>k.loc==i.loc&&k.m==i.m)&&!isMethodSub(ed.id,i.loc,i.m)),oldPts=new Set(ed.items.filter(i=>!i.del).map(i=>i.loc)),newPts=new Set([...keep,...nw].map(i=>i.loc)),oldLocs=new Set(ed.items.filter(i=>!i.del).map(i=>PI(i.loc).loc)),newLocs=new Set([...keep,...nw].map(i=>PI(i.loc).loc)),off=keep.filter(k=>k.dis).length,touchedDues=new Set();
askConfirm({title:"Electronic Signature",msg:`Save changes to schedule <b>${esc(ed.id)}</b>?`,ok:()=>{
removed.forEach(i=>{db.samples.filter(x=>x.sch==ed.id&&x.loc==i.loc&&x.m==i.m&&x.stage=="Due"&&!x.sub).forEach(x=>touchedDues.add(x.due));db.samples=db.samples.filter(x=>!(x.sch==ed.id&&x.loc==i.loc&&x.m==i.m&&x.stage=="Due"&&!x.sub))});
keep.forEach(k=>{if(isMethodSub(ed.id,k.loc,k.m))return;const orig=origMap.get(k.loc+"|"+k.m),dueRows=db.samples.filter(x=>x.sch==ed.id&&x.loc==k.loc&&x.m==k.m&&x.stage=="Due"&&!x.sub);if(orig&&orig.due!=k.due){touchedDues.add(orig.due);const lid=PI(k.loc).loc,oldK=ed.id+"|"+orig.due+"|"+lid,newK=ed.id+"|"+k.due+"|"+lid;if(db.incharge[oldK]&&!db.incharge[newK])db.incharge[newK]=db.incharge[oldK]}if(!k.dis){if(dueRows.length){const target=dueRows.find(x=>orig&&x.due==orig.due)||dueRows[0];target.due=k.due;target.end=k.end||"";const extra=dueRows.filter(x=>x!==target&&x.due==k.due);if(extra.length)db.samples=db.samples.filter(x=>!extra.includes(x))}else{const gr=(pts[k.loc]&&pts[k.loc].g)||(db.samples.find(x=>x.loc==k.loc)||{}).g||"--";mkSample(ed,{id:k.loc,g:gr,m:k.m},k.due,k.end)}}else if(orig&&!orig.dis){touchedDues.add(orig.due)}});
ed.items=[...keep,...nw,...ed.items.filter(i=>i.del)];ed.locs=[...new Set(ed.items.filter(i=>!i.del).map(x=>x.loc))];
ed.batch=$("#s_bt").value.trim();ed.optNC=$("#s_opt_nc").checked;ed.allowSkipDS=$("#s_opt_skds").checked;ed.htPre=$("#s_ht_pre").value===""?null:+$("#s_ht_pre").value;ed.htPost=$("#s_ht_post").value===""?null:+$("#s_ht_post").value;
nw.forEach(x=>mkSample(ed,{id:x.loc,g:pts[x.loc].g,m:x.m},x.due,x.end));
touchedDues.forEach(d=>{if(!db.samples.some(x=>x.sch==ed.id&&x.due==d))Object.keys(db.incharge).forEach(key=>{if(key.startsWith(ed.id+"|"+d+"|"))delete db.incharge[key]})});
ed.next=db.samples.filter(x=>x.sch==ed.id&&x.stage=="Due"&&!x.sub&&!itemOff(x)).map(x=>x.due).sort()[0]||"";
const rl=[...oldLocs].filter(l=>!newLocs.has(l)).length,al=[...newLocs].filter(l=>!oldLocs.has(l)).length,rp=[...oldPts].filter(p=>!newPts.has(p)).length;
aud("Schedule","Edited "+ed.id+" – "+al+" location(s) added, "+rl+" removed, "+rp+" sampling point(s) removed, "+resched+" due date(s) changed, "+off+" method(s) disabled");toast("Schedule <b>"+esc(ed.id)+"</b> has been updated.");SV.edit=false;render()}})};
$("#sv").onclick=()=>{if(ed)return saveEdit();clearFErrs($("#pg"));const sn=$("#sn"),se=$("#sid"),sq=$("#sq"),su=$("#su"),stl=$("#stl"),name=sn.value.trim(),sid=se.value.trim(),n=sq.value,u=su.value,tl=stl.value;let ok=true;
if(!name){setFErr(sn,"Please enter Schedule Name (max 100 chars).");ok=false}
if(!sid){setFErr(se,"Please enter Schedule ID (max 30 chars, letters/numbers/./-/_).");ok=false}
else if(!/^[A-Za-z0-9._-]+$/.test(sid)){setFErr(se,"Schedule ID can contain only letters, numbers, dot, hyphen and underscore.");ok=false}
else if(db.scheds.some(z=>z.id.toLowerCase()==sid.toLowerCase())){setFErr(se,"Schedule ID "+sid+" already exists.");ok=false}
if(n===""||!(+n>=1)||!Number.isInteger(+n)){setFErr(sq,"Please enter Frequency as a whole number (1 or more).");ok=false}
if(!u){setFErr(su,"Please select Frequency Unit.");ok=false}
if(tl===""||!(+tl>=0)||!Number.isInteger(+tl)){setFErr(stl,"Please enter Tolerance Period as a whole number of days (0 or more).");ok=false}
else if(n!==""&&+n>=1&&Number.isInteger(+n)&&u){const iv=Math.round((new Date(addF(TODAY,+n,u))-new Date(TODAY))/864e5);if(+tl>=iv){setFErr(stl,"Tolerance Period must be less than the frequency interval ("+iv+" day"+(iv==1?"":"s")+").");ok=false}}
if(!added.length){setBlkErr($("#lg"),"Please add at least one Monitoring Location.");ok=false}
const items=[];for(const t of $("#lg").querySelectorAll("tbody[data-p]")){if(!t.querySelector(".pk").checked)continue;const pid=t.dataset.p,ms=[...t.querySelectorAll(".spr")].filter(r=>r.querySelector(".mk").checked);if(!ms.length){setBlkErr(t,"Please select at least one method for "+pid.split("/").pop()+".");ok=false;continue}
for(const r of ms){const de=r.querySelector(".dd"),ee=r.querySelector(".ed"),due=dget(de),end=dget(ee);if(!due){setFErr(de,"Please select Start Due Date.");ok=false}else if(due<TODAY){setFErr(de,"Due date cannot be in the past.");ok=false}if(!end){setFErr(ee,"Please select End Date.");ok=false}else if(due&&end<due){setFErr(ee,"End date cannot be before due date.");ok=false}if(due&&end&&due>=TODAY&&end>=due)items.push({loc:pid,m:r.dataset.m,due,end,nxt:addF(due,+n,u)})}}
if(added.length&&!items.length&&ok){setBlkErr($("#lg"),"Please select at least one sampling point and method.");ok=false}
if(!ok)return focusFirstErr($("#pg"));
const pts=Object.fromEntries(added.flatMap(pointsOf).map(p=>[p.id,p])),sc={id:sid,name,fn:+n,fu:u,freq:n+" "+(+n==1?u.slice(0,-1):u),tol:+tl,batch:$("#s_bt").value.trim(),optNC:$("#s_opt_nc").checked,allowSkipDS:$("#s_opt_skds").checked,htPre:$("#s_ht_pre").value===""?null:+$("#s_ht_pre").value,htPost:$("#s_ht_post").value===""?null:+$("#s_ht_post").value,locs:[...new Set(items.map(x=>x.loc))],items,next:items.map(x=>x.due).sort()[0],st:"Active",reason:"",c:fmt()};
const nd=noDS(sc.locs);if(nd.length)return toast("Cannot release schedule: no datasheet configured for "+nd.map(x=>x.split("/").pop()).join(", "));
askConfirm({title:"Electronic Signature",msg:`Create Schedule <b>${esc(sc.id)}</b> – ${esc(name)} (${items.length} sampling task(s))?`,ok:()=>{if(sid=="SCH-"+String(seq.s+1).padStart(4,"0"))seq.s++;db.scheds.push(sc);items.forEach(x=>mkSample(sc,{id:x.loc,g:pts[x.loc].g,m:x.m},x.due,x.end));aud("Schedule","Created "+sc.id+" – "+name);toast("Schedule <b>"+esc(sc.id)+"</b> has been created.");go("sched")}})}}
/* Schedule In Process: one row per schedule cycle (schedule + due date), Assignment = initiated / not initiated */
const SIPT=["Due Date","Tolerance","Due Date Crossed"];
const cycles=()=>{const m={};db.samples.filter(x=>x.sch).forEach(x=>{const k=x.sch+"|"+x.due;(m[k]=m[k]||{id:x.sch,due:x.due,rows:[]}).rows.push(x)});
const dues={};Object.values(m).forEach(c=>(dues[c.id]=dues[c.id]||[]).push(c.due));Object.values(dues).forEach(a=>a.sort());
return Object.values(m).map(c=>{const sc=db.scheds.find(s=>s.id==c.id)||{items:[],st:"Active"},r=c.rows.filter(x=>!itemOff(x)&&x.stage!="Terminated"),ni=r.filter(x=>x.stage=="Due"&&!x.sub).length,np=r.filter(x=>x.stage=="Not Performed").length,
 starts=(sc.items||[]).map(i=>i.due).sort(),ends=(sc.items||[]).map(i=>i.end).filter(Boolean).sort(),en=ends[ends.length-1]||"",nx=sc.fn?addF(c.due,sc.fn,sc.fu):"";
 const raw=ni==0&&np>0?"Not Performed":ni==0?"Completed":sc.st=="On Hold"?"On Hold":tst(c.due,sc.tol,false);
 return{id:c.id,name:sc.name||"--",start:starts[0]||c.due,due:c.due,end:en,freq:sc.freq||"--",tol:(sc.tol??0)+" Days",next:nx&&(!en||nx<=en)?nx:"",
  locs:new Set(r.map(x=>PI(x.loc).loc)).size,sps:new Set(r.map(x=>x.loc)).size,lsp:(()=>{const g={};r.forEach(x=>{const l=PI(x.loc).loc;(g[l]=g[l]||new Set()).add(x.loc.split("/").pop())});return Object.keys(g).map(l=>`<div class="lsp">${lk(l)} – ${[...g[l]].map(esc).join(", ")}</div>`).join("")})(),tot:r.length,ni,np,ini:r.length-ni-np,no:dues[c.id].indexOf(c.due)+1,sst:sc.st,uns:!!sc.uns,rows:r,st:raw=="Scheduled"?"Pending":raw}})};
const asg=c=>`<div class="asgw"><span class="asg">Initiated<b class="g">${c.ini}</b></span><span class="asg">Not Initiated<b class="o">${c.ni}</b></span><span class="asg">Not Performed<b class="p">${c.np}</b></span></div>`;
const nin=x=>x.stage=="Due"&&!x.sub,INI=["Sampling","Incubation","Collection","Collected","Analysed","Validated","Investigation","Approved","COA Generated"];
const MH='<tr class="dth"><th></th><th>Monitoring Method</th><th>Status</th><th>Sample ID</th><th>Submitted On / Reason</th><th>Action</th></tr>';
const reopen=c=>{document.querySelectorAll(".ov").forEach(o=>o.remove());render();const f=cycles().find(z=>z.id==c.id&&z.due==c.due);if(f)cycDetail(f)};
const mAct=(c,x)=>{if(x.stage=="Not Performed")return'<b style="color:#7c3aed">Not Performed</b>';if(x.sub||INI.includes(x.stage))return'<b style="color:var(--ok)">Submitted</b>';return`<button class="btn sm" data-sub="${c.rows.indexOf(x)}">Submit</button> <button class="btn sm" style="background:#7c3aed" data-np="${c.rows.indexOf(x)}">Not Perform</button>`};
const mSub=(c,x)=>{const sc=db.scheds.find(z=>z.id==c.id)||{};if(sc.st=="On Hold")return toast("Schedule is on hold – release it first");if(!db.incharge[icKey(c,PI(x.loc).loc)])return toast("Assign a Monitoring In-charge for "+PI(x.loc).loc+" before submitting");askConfirm({msg:`Submit <b>${esc(x.m)}</b> at <b>${esc(x.loc.split("/").pop())}</b> (${esc(c.id+"/"+c.no)}) for sampling?<span class="cfs">A Sample ID is generated and the method moves to Sampling / Incubation.</span>`,ok:()=>{x.sub=1;x.stage="Sampling";x.ar=x.ar||nextSampleId();x.subOn=D(TODAY);trl(x,"Submitted for sampling",ME);aud("Schedule","Submitted "+x.loc+" – "+x.m+" ("+c.id+"/"+c.no+") for sampling – "+x.ar);toast(x.m+" submitted for sampling – Sample ID "+x.ar);reopen(c)}})};
const mNP=(c,x)=>modal("Not Perform Monitoring Method – "+esc(x.m),kv([["Schedule",c.id+"/"+c.no+" – "+esc(c.name)],["Sampling Point",esc(x.loc)],["Monitoring Method",esc(x.m)],["Due Date",D(c.due)]])+fld("Reason for Not Performing",ta("mtr","Enter reason for not performing")),[{t:"Not Perform",c:"rd",pre:o=>{clearFErrs(o);if(!o.querySelector("#mtr").value.trim()){setFErr(o.querySelector("#mtr"),"Please enter Reason for Not Performing.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#mtr").value.trim();if(!v)return false;x.stage="Not Performed";x.termOn=D(TODAY);x.reason=v;aud("Schedule","Not performed "+x.loc+" – "+x.m+" ("+c.id+"/"+c.no+") – "+v);toast("Method <b>"+esc(x.m)+"</b> has been marked as Not Performed.");reopen(c)}}]);
const mTermCycle=c=>{const pend=c.rows.filter(nin);if(!pend.length)return toast("No unsubmitted methods left to terminate in this cycle");modal("Terminate Schedule Cycle – "+esc(c.id+"/"+c.no),kv([["Schedule",esc(c.id+"/"+c.no)+" – "+esc(c.name)],["Due Date",D(c.due)],["Unsubmitted Methods",pend.length]])+'<div class="flow">All unsubmitted methods in this cycle will be marked <b>Not Performed</b> with the termination reason below. Already-submitted methods and future cycles of this schedule are not affected.</div>'+fld("Reason for Termination",ta("tcr","Enter reason for terminating this schedule cycle")),[{t:"Terminate",c:"rd",pre:o=>{clearFErrs(o);if(!o.querySelector("#tcr").value.trim()){setFErr(o.querySelector("#tcr"),"Please enter Reason for Termination.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#tcr").value.trim();if(!v)return false;pend.forEach(x=>{x.stage="Not Performed";x.term=1;x.termOn=D(TODAY);x.reason="Terminated – "+v});aud("Schedule","Terminated cycle "+c.id+"/"+c.no+" ("+pend.length+" unsubmitted method(s) marked not performed) – "+v);toast("Schedule <b>"+esc(c.id+"/"+c.no)+"</b> has been terminated.");document.querySelectorAll(".ov").forEach(ov=>ov.remove());render()}}])};
const GRP={"QA Team":["Anita Rao","Vishnu Ajith"],"Microbiology Team":["Vishnu Ajith","Priya Nair","Suresh Kumar"],"Production Team":["Rahul Sharma","Meena Iyer"],"QC Reviewers":["Priya Nair","Meena Iyer"]};
const isGrp=v=>!!(v&&GRP[v]),isMine=v=>v==ME||(isGrp(v)&&GRP[v].includes(ME)),icLbl=v=>isGrp(v)?v+" (Group)":(v||"");
const icOpts=(type,v)=>{const list=type=="Group"?Object.keys(GRP):[...(APP_USERS.length?APP_USERS:__SEED_USERS)];if(v&&((type=="Group")===isGrp(v))&&!list.includes(v))list.unshift(v);return`<option value="">Select ${type}</option>`+list.map(x=>`<option value="${esc(x)}" ${v==x?"selected":""}>${esc(x)}</option>`).join("")};
const icCtl=(c,lid,idx,dis)=>{const k=icKey(c,lid);let v=db.incharge[k]||"";if(!v){const alt=Object.entries(db.incharge).find(([ek,ev])=>ev&&ek.startsWith(c.id+"|")&&ek.endsWith("|"+lid));v=(alt&&alt[1])||db.incharge[icKey(c,"")]||(APP_USERS[0]||__SEED_USERS[0]||ME);if(v)db.incharge[k]=v}const t=isGrp(v)?"Group":"User",d=dis?"disabled":"";
 return`<div class="lhi"><label>Monitoring In-charge</label>${["User","Group"].map(x=>`<label class="isl"><input type="radio" name="ict${idx}" data-ict="${esc(lid)}" value="${x}" ${t==x?"checked":""} ${d}>${x}</label>`).join("")}<select class="i" data-ic="${esc(lid)}" ${d}>${icOpts(t,v)}</select></div>`};
const mBulkSub=(c,rs)=>{
 const sc=db.scheds.find(z=>z.id==c.id)||{};
 if(sc.st=="On Hold")return toast("Schedule is on hold – release it first");
 if(!rs.length)return toast("Select at least one unsubmitted method");
 const miss=[...new Set(rs.map(x=>PI(x.loc).loc).filter(l=>!db.incharge[icKey(c,l)]))];
 if(miss.length)return toast("Assign a Monitoring In-charge for "+miss.join(", ")+" before bulk submitting");
 askConfirm({title:"Bulk Submit – Electronic Signature",msg:`Submit <b>${rs.length}</b> selected method${rs.length==1?"":"s"} in <b>${esc(c.id+"/"+c.no)}</b> for sampling?<span class="cfs">A Sample ID will be generated for each method and moved to Sampling / Incubation.</span>`,ok:()=>{
  rs.forEach(x=>{x.sub=1;x.stage="Sampling";x.ar=x.ar||nextSampleId();x.subOn=D(TODAY);trl(x,"Submitted for sampling (bulk submit)",ME)});
  aud("Schedule","Bulk submitted "+rs.length+" method(s) in "+c.id+"/"+c.no+" for sampling");
  toast("<b>"+rs.length+"</b> method"+(rs.length==1?"":"s")+" submitted for sampling.");
  reopen(c);
 }});
};
const cycDetail=c=>{const L={},pend={},selSub=new Set(),cur=lid=>db.incharge[icKey(c,lid)]||"",chg=()=>Object.keys(pend).filter(l=>pend[l]!==cur(l));c.rows.forEach(x=>{const l=PI(x.loc).loc;L[l]=L[l]||{};(L[l][x.loc]=L[l][x.loc]||[]).push(x)});
 const allNin=c.rows.filter(nin),canBulk=c.sst!="Disabled"&&c.sst!="Terminated"&&allNin.length>0,locIds=Object.keys(L);
 const hasNC=c.rows.some(x=>x.isNC),scObj=db.scheds.find(z=>z.id==c.id)||{};
 const ncHint=(scObj.optNC&&!hasNC&&c.sst!="Disabled"&&c.sst!="Terminated")?`<div class="note-a" style="background:#f5f3ff;border-color:#ddd6fe;color:#5b21b6;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><span><b>Optional Reminder:</b> This schedule suggests including a Negative Control (blank plate). You can add one now or skip it.</span><button type="button" class="btn sm o" id="cyc_add_nc_h">+ Add NC Plate</button></div>`:"";
 const bulkBar=ncHint+((c.sst!="Disabled"&&c.sst!="Terminated")?`<div class="cyc-bbar">
  ${locIds.length>1?`<div class="cyc-ba"><label>Apply In-charge to all ${locIds.length} locations:</label><select class="i" id="cyc_ic_ty" style="width:92px"><option value="User">User</option><option value="Group">Group</option></select><select class="i" id="cyc_ic_all" style="min-width:170px">${icOpts("User","")}</select><button type="button" class="btn sm o" id="cyc_ic_apply">Apply All</button></div>`:""}
  <button type="button" class="btn sm o" id="cyc_add_nc" title="Add an unexposed Negative Control / Blank Plate to this cycle">+ Add Negative Control</button>
  ${canBulk?`<div class="cyc-bs"><label class="chk-lbl"><input type="checkbox" id="cyc_sub_all"> Select all unsubmitted (${allNin.length})</label><button type="button" class="btn sm" id="cyc_sub_btn" disabled>Submit Selected (0)</button></div>`:""}
 </div>`:"");
 const body=locIds.map((lid,idx)=>{const l=db.locs.find(z=>z.id==lid)||{},pts=Object.keys(L[lid]),all=pts.flatMap(p=>L[lid][p]),ni=all.filter(x=>nin(x)).length,ini=all.filter(x=>x.sub||INI.includes(x.stage)).length;
  return`<tr class="lh"><td colspan="6"><div class="lhd"><div class="lhl">${lk(lid)}${[l.b,l.dept,l.r].filter(Boolean).map(v=>`<span class="lht">${esc(v)}</span>`).join("")}</div><div class="lhc"><span>${pts.length} sampling point(s)</span><span class="c-ok">${ini} initiated</span><span class="c-wa">${ni} not initiated</span><span class="c-np">${all.filter(x=>x.stage=="Not Performed").length} not performed</span></div>${icCtl(c,lid,idx,c.sst=="Disabled")}</div></td></tr>`+MH+
  pts.map(p=>{const ms=L[lid][p],pi=ms.filter(x=>x.sub||INI.includes(x.stage)).length;return`<tr class="ph"><td colspan="6">${ic("pin")} <b>${esc(p.split("/").pop())}</b> <span class="sm2">${esc(p)} · ${esc(ms[0].g)} · ${esc(PI(p).ds)} · ${pi}/${ms.length} methods initiated</span></td></tr>`+
   ms.map(x=>{const rIdx=c.rows.indexOf(x),isNin=nin(x)&&c.sst!="Disabled"&&c.sst!="Terminated";return`<tr><td style="text-align:center">${isNin?`<input type="checkbox" class="cyc-subck" data-ri="${rIdx}" title="Select for bulk submit">`:""}</td><td>${esc(x.m)}${x.isNC?` <span class="em-tag nc">Negative Control</span>`:""}</td><td>${sp(tstat(x))}${isNin&&c.due<TODAY?` <span class="ovb">Overdue</span>`:""}</td><td>${x.ar?esc(x.ar):"--"}</td><td>${x.stage=="Not Performed"?esc(x.reason||"--"):x.subOn?esc(x.subOn):x.on?esc(x.on):x.reason?esc(x.reason):"--"}</td><td>${mAct(c,x)}</td></tr>`}).join("")}).join("")}).join("");
 modal(c.id+"/"+c.no+" – "+esc(c.name)+" · Due "+D(c.due),kv([["Schedule Start Date",D(c.start)],["Due Date",D(c.due)],["Frequency",c.freq],...(c.uns?[]:[["Tolerance",c.tol]]),["Next Due Date",c.next?D(c.next):"--"],["End Date",c.end?D(c.end):"--"],["Status",sp(c.st)],["Assignment",`${c.ini} initiated · ${c.ni} not initiated`+(c.np?` · ${c.np} not performed`:"")]])+bulkBar+
 `<div class="tblw"><table class="dt"><colgroup><col style="width:32px"><col style="width:22%"><col style="width:16%"><col style="width:15%"><col><col style="width:176px"></colgroup><tbody>${body}</tbody></table></div>`,[...(c.sst!="Disabled"&&c.sst!="Terminated"?[{t:"Update",cf:{title:"Electronic Signature",get msg(){return"Update the Monitoring In-charge for schedule <b>"+esc(c.id+"/"+c.no)+"</b>?<span class=\"cfs\">"+chg().map(l=>esc(l)+": "+esc(icLbl(cur(l))||"Not assigned")+" → <b>"+esc(icLbl(pend[l])||"Not assigned")+"</b>").join("<br>")+"</span>"}},f:()=>{const ch=chg();ch.forEach(l=>{db.incharge[icKey(c,l)]=pend[l];aud("Schedule","Monitoring In-charge for "+l+" ("+c.id+"/"+c.no+") set to "+(pend[l]||"none"))});toast("Monitoring In-charge updated for "+ch.length+" location(s)");reopen(c)}}]:[]),...(c.sst!="Disabled"&&c.sst!="Terminated"&&c.ni>0?[{t:"Terminate",c:"rd",cf:false,f:()=>{mTermCycle(c);return false}}]:[])]);const md=document.querySelector(".md");md.classList.add("wide");
 md.querySelectorAll("[data-sub]").forEach(b=>b.onclick=()=>mSub(c,c.rows[+b.dataset.sub]));md.querySelectorAll("[data-np]").forEach(b=>b.onclick=()=>mNP(c,c.rows[+b.dataset.np]));
 const ub=[...md.querySelectorAll(".ft .btn")].find(b=>b.textContent=="Update");if(ub)ub.disabled=true;
 const syncSub=()=>{const sb=md.querySelector("#cyc_sub_btn"),sa=md.querySelector("#cyc_sub_all");if(sb){sb.disabled=!selSub.size;sb.textContent=`Submit Selected (${selSub.size})`}if(sa){const total=md.querySelectorAll(".cyc-subck").length;sa.checked=total>0&&selSub.size===total;sa.indeterminate=selSub.size>0&&selSub.size<total}};
 md.querySelectorAll(".cyc-subck").forEach(ck=>ck.onchange=()=>{const ri=+ck.dataset.ri;if(ck.checked)selSub.add(ri);else selSub.delete(ri);syncSub()});
 {const sa=md.querySelector("#cyc_sub_all");if(sa)sa.onchange=()=>{md.querySelectorAll(".cyc-subck").forEach(ck=>{ck.checked=sa.checked;const ri=+ck.dataset.ri;if(sa.checked)selSub.add(ri);else selSub.delete(ri)});syncSub()}}
 {const sb=md.querySelector("#cyc_sub_btn");if(sb)sb.onclick=()=>mBulkSub(c,[...selSub].map(i=>c.rows[i]).filter(Boolean))}
 {const ncb=md.querySelector("#cyc_add_nc");if(ncb)ncb.onclick=()=>openNegCtrlModal(c,locIds)}
 {const nch=md.querySelector("#cyc_add_nc_h");if(nch)nch.onclick=()=>openNegCtrlModal(c,locIds)}
 {const ty=md.querySelector("#cyc_ic_ty"),allSel=md.querySelector("#cyc_ic_all"),ap=md.querySelector("#cyc_ic_apply");
  if(ty&&allSel)ty.onchange=()=>{allSel.innerHTML=icOpts(ty.value,"")};
  if(ap&&allSel&&ty)ap.onclick=()=>{const v=allSel.value;if(!v)return toast("Select a "+ty.value+" first");locIds.forEach(lid=>{pend[lid]=v;const sel=[...md.querySelectorAll("[data-ic]")].find(x=>x.dataset.ic===lid);if(sel){sel.innerHTML=icOpts(ty.value,v);sel.value=v}md.querySelectorAll(`[data-ict="${CSS.escape(lid)}"]`).forEach(r=>r.checked=r.value==ty.value)});if(ub)ub.disabled=!chg().length;toast("Applied <b>"+esc(icLbl(v))+"</b> to "+locIds.length+" locations – click <b>Update</b> to save.")}}
 md.querySelectorAll("[data-ic]").forEach(sel=>sel.onchange=()=>{if(sel.value)pend[sel.dataset.ic]=sel.value;else delete pend[sel.dataset.ic];if(ub)ub.disabled=!chg().length});
 md.querySelectorAll("[data-ict]").forEach(r=>r.onchange=()=>{const lid=r.dataset.ict,sel=[...md.querySelectorAll("[data-ic]")].find(x=>x.dataset.ic===lid);delete pend[lid];sel.innerHTML=icOpts(r.value,cur(lid));if(ub)ub.disabled=!chg().length})};
function openNegCtrlModal(c,locIds){
 const ms=[...new Set(c.rows.map(x=>x.m).filter(Boolean))];if(!ms.length)ms.push("Settle Plate (Negative Control)");
 modal("Add Negative Control / Blank Plate – "+esc(c.id+"/"+c.no),
  `<div class="note-a" style="background:#f5f3ff;border-color:#ddd6fe;color:#5b21b6">Adds an unexposed <b>Negative Control (Blank Plate)</b> linked to this schedule cycle to verify media sterility and aseptic handling. It is tagged <b>NC</b> across Sample Logging, Review, and COA.</div>`
  +fld("Monitoring Location",`<select class="i" id="nc_loc">${locIds.map(l=>`<option value="${esc(l)}">${esc(l)}</option>`).join("")}</select>`).replace('class="f"','class="f rq"')
  +fld("Monitoring Method",`<select class="i" id="nc_m">${ms.map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join("")}</select>`).replace('class="f"','class="f rq"')
  +fld("Media Batch (optional)",`<input class="i" id="nc_med" placeholder="e.g. MP-1045">`),
  [{t:"Add Negative Control",f:m=>{
   const lid=m.querySelector("#nc_loc").value,mt=m.querySelector("#nc_m").value,med=m.querySelector("#nc_med").value.trim();
   const existing=c.rows.filter(x=>x.isNC&&PI(x.loc).loc==lid).length;
   const pt=lid+"/NC"+(existing?existing+1:"");
   const g=(c.rows.find(x=>PI(x.loc).loc==lid)||{}).g||"Grade A";
   const s={sch:c.id,loc:pt,g,m:mt,due:c.due,end:c.end||"",sub:0,stage:"Due",isNC:1,media:med,trail:[{a:"Negative Control / Blank Plate added to cycle "+c.id+"/"+c.no,u:ME,t:fmt()}]};
   db.samples.push(s);
   aud("Negative Control","Added NC plate "+pt+" ("+mt+") to "+c.id+"/"+c.no);
   toast("Negative Control plate added to <b>"+esc(lid)+"</b>.");
   reopen(c);
  }}]);
}
const locSpCols=c=>{const g={};c.rows.forEach(x=>{const l=PI(x.loc).loc;(g[l]=g[l]||new Set()).add(x.loc.split("/").pop())});const ls=Object.keys(g);
 return[`<div class="lsp"><b>${c.locs} ${c.locs==1?"Location":"Locations"}</b></div>`+ls.map(l=>`<div class="lsp">${lk(l)}</div>`).join(""),`<div class="lsp"><b>${c.sps} ${c.sps==1?"Sampling Point":"Sampling Points"}</b></div>`+ls.map(l=>`<div class="lsp">${[...g[l]].map(esc).join(", ")}</div>`).join("")]};
PAGES.sip=()=>list({title:"Schedule In Process",tabs:["All",...SIPT,UNT],key:c=>c.uns?UNT:c.st,cols:["Schedule ID","Schedule Name","Frequency","Monitoring Location","Sampling Points","Schedule Start Date","Due Date","Next Due Date","Assignment","Status"],data:cycles().filter(c=>c.uns?UNSIP.includes(c.st):SIPT.includes(c.st)).sort((a,b)=>a.id<b.id?1:a.id>b.id?-1:b.no-a.no),
 row:c=>[`<b>${c.id}/${c.no}</b>`,esc(c.name),c.freq,...locSpCols(c),D(c.start),D(c.due),c.next?D(c.next):"--",asg(c),sp(c.st)],click:cycDetail,empty:"No schedules in process"});
/* Schedules Initiated: only schedule cycles with at least one submitted method (c.ini > 0) – Initiated Status shows initiated / total methods; detail modal shows ONLY initiated records (no Submit/Not Perform) with analyst/group reassignment and per-record Terminate */
const SINT=["Completed","Not Performed"],siniSt=c=>c.ni>0?"Pending":"Completed",iniStat=c=>{const done=c.ni===0,pct=c.tot?Math.round((c.ini/c.tot)*100):0;return`<div class="istat ${done?"done":"pend"}"><span class="istat-v"><b>${c.ini} / ${c.tot}</b></span><span class="istat-bar"><i style="width:${pct}%"></i></span></div>`};
const reopenSini=c=>{document.querySelectorAll(".ov").forEach(o=>o.remove());render();const f=cycles().find(z=>z.id==c.id&&z.due==c.due);if(f&&f.ini>0)siniDetail(f)};
const mTermRec=(c,x)=>{modal("Terminate Initiated Record – "+esc(x.ar||x.m),kv([["Schedule",esc(c.id+"/"+c.no)+" – "+esc(c.name)],["Sampling Point",esc(x.loc)],["Monitoring Method",esc(x.m)],["Sample ID",x.ar?esc(x.ar):"--"],["Current Stage",sp(x.stage||"Sampling")]])+'<div class="flow">Terminating this submitted record removes it from Sampling, Sample Logging, Review/Approval, and downstream stages, and moves it to <b>Schedules Not Performed</b>.</div>'+fld("Reason for Termination",ta("trr","Enter reason for terminating this record")),[{t:"Terminate",c:"rd",pre:o=>{clearFErrs(o);if(!o.querySelector("#trr").value.trim()){setFErr(o.querySelector("#trr"),"Please enter Reason for Termination.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#trr").value.trim();if(!v)return false;x.stage="Not Performed";x.sub=0;x.term=1;x.termOn=D(TODAY);x.reason="Terminated – "+v;trl(x,"Terminated from Schedules Initiated – "+v,ME);aud("Schedule","Terminated initiated record "+(x.ar||x.loc+" – "+x.m)+" ("+c.id+"/"+c.no+") – "+v);toast("Record <b>"+esc(x.ar||x.m)+"</b> has been terminated and removed from downstream stages.");reopenSini(c)}}])};
const siniDetail=c=>{const iniRows=c.rows.filter(x=>x.sub||INI.includes(x.stage)),L={},pend={},cur=lid=>db.incharge[icKey(c,lid)]||"",chg=()=>Object.keys(pend).filter(l=>pend[l]!==cur(l));
 iniRows.forEach(x=>{const l=PI(x.loc).loc;L[l]=L[l]||{};(L[l][x.loc]=L[l][x.loc]||[]).push(x)});
 const body=Object.keys(L).map((lid,idx)=>{const l=db.locs.find(z=>z.id==lid)||{},pts=Object.keys(L[lid]),cntL=pts.reduce((a,p)=>a+L[lid][p].length,0);
  return`<tr class="lh"><td colspan="6"><div class="lhd"><div class="lhl">${lk(lid)}${[l.b,l.dept,l.r].filter(Boolean).map(v=>`<span class="lht">${esc(v)}</span>`).join("")}</div><div class="lhc"><span>${pts.length} sampling point(s)</span><span class="c-ok">${cntL} initiated</span></div>${icCtl(c,lid,idx,c.sst=="Disabled")}</div></td></tr>`+MH+
  pts.map(p=>{const ms=L[lid][p];return`<tr class="ph"><td colspan="6">${ic("pin")} <b>${esc(p.split("/").pop())}</b> <span class="sm2">${esc(p)} · ${esc(ms[0].g)} · ${esc(PI(p).ds)} · ${ms.length} initiated record(s)</span></td></tr>`+
   ms.map(x=>{const hasCoa=x.stage=="COA Generated"||!!x.coa;return`<tr><td></td><td>${esc(x.m)}</td><td>${sp(x.stage||"Sampling")}</td><td>${x.ar?esc(x.ar):"--"}</td><td>${x.subOn?esc(x.subOn):x.on?esc(x.on):"--"}</td><td>${hasCoa?'<b style="color:var(--ok)">COA Generated</b>':`<button class="btn sm rd" data-trm="${iniRows.indexOf(x)}">Terminate</button>`}</td></tr>`}).join("")}).join("")}).join("");
 modal(c.id+"/"+c.no+" – "+esc(c.name)+" · Initiated Records",kv([["Schedule Start Date",D(c.start)],["Due Date",D(c.due)],["Frequency",c.freq],...(c.uns?[]:[["Tolerance",c.tol]]),["Next Due Date",c.next?D(c.next):"--"],["End Date",c.end?D(c.end):"--"],["Initiated Status",`<b>${c.ini} / ${c.tot}</b>`]])+
 `<div class="cprev">Initiated records view only. To submit or mark uninitiated methods as not performed, open this cycle in <b>Schedule In Process</b>. You can reassign the Monitoring In-charge (User or Group) or terminate a submitted record below.</div>`+
 `<div class="tblw"><table class="dt"><colgroup><col style="width:14px"><col style="width:23%"><col style="width:16%"><col style="width:15%"><col><col style="width:128px"></colgroup><tbody>${body||`<tr><td colspan="6" class="empty">No initiated records remaining</td></tr>`}</tbody></table></div>`,[...(c.sst!="Disabled"&&c.sst!="Terminated"?[{t:"Update",cf:{title:"Electronic Signature",get msg(){return"Update the Monitoring In-charge for schedule <b>"+esc(c.id+"/"+c.no)+"</b>?<span class=\"cfs\">"+chg().map(l=>esc(l)+": "+esc(icLbl(cur(l))||"Not assigned")+" → <b>"+esc(icLbl(pend[l])||"Not assigned")+"</b>").join("<br>")+"</span>"}},f:()=>{const ch=chg();ch.forEach(l=>{db.incharge[icKey(c,l)]=pend[l];aud("Schedule","Monitoring In-charge for "+l+" ("+c.id+"/"+c.no+") set to "+(pend[l]||"none"))});toast("Monitoring In-charge updated for <b>"+ch.length+"</b> location(s).");reopenSini(c)}}]:[])]);const md=document.querySelector(".md");md.classList.add("wide");
 md.querySelectorAll("[data-trm]").forEach(b=>b.onclick=()=>mTermRec(c,iniRows[+b.dataset.trm]));
 const ub=[...md.querySelectorAll(".ft .btn")].find(b=>b.textContent=="Update");if(ub)ub.disabled=true;
 md.querySelectorAll("[data-ic]").forEach(sel=>sel.onchange=()=>{if(sel.value)pend[sel.dataset.ic]=sel.value;else delete pend[sel.dataset.ic];if(ub)ub.disabled=!chg().length});
 md.querySelectorAll("[data-ict]").forEach(r=>r.onchange=()=>{const lid=r.dataset.ict,sel=[...md.querySelectorAll("[data-ic]")].find(x=>x.dataset.ic===lid);delete pend[lid];sel.innerHTML=icOpts(r.value,cur(lid));if(ub)ub.disabled=!chg().length})};
PAGES.sini=()=>list({title:"Schedules Initiated",tabs:["All","Pending","Completed"],key:siniSt,cols:["Schedule ID","Schedule Name","Frequency","Monitoring Location","Sampling Points","Schedule Start Date","Due Date","Next Due Date","Initiated Status"],data:cycles().filter(c=>c.tot>0&&c.ini>0&&c.sst!="Disabled"&&c.sst!="Terminated").sort((a,b)=>a.id<b.id?1:a.id>b.id?-1:b.no-a.no),
 row:c=>[`<b>${c.id}/${c.no}</b>`,esc(c.name),c.freq,...locSpCols(c),D(c.start),D(c.due),c.next&&c.sst!="Disabled"?D(c.next):"--",iniStat(c)],click:siniDetail,empty:"No schedules initiated yet – submit a method from Schedule In Process to see it here"});
/* Schedules Not Performed: matches Schedule In Process columns, with Not Performed Status showing not-performed / total methods */
const npStat=(npCnt,tot)=>{const pct=tot?Math.round((npCnt/tot)*100):0;return`<div class="istat np"><span class="istat-v"><b>${npCnt} / ${tot}</b></span><span class="istat-bar"><i style="width:${pct}%"></i></span></div>`};
const npLocSpCols=r=>{const ls=Object.keys(r.byL),ptCnt=new Set(r.np.map(x=>x.loc)).size;return[`<div class="lsp"><b>${ls.length} ${ls.length==1?"Location":"Locations"}</b></div>`+ls.map(l=>`<div class="lsp">${lk(l)}</div>`).join(""),`<div class="lsp"><b>${ptCnt} ${ptCnt==1?"Sampling Point":"Sampling Points"}</b></div>`+ls.map(l=>`<div class="lsp">${[...new Set(r.byL[l].map(x=>x.loc.split("/").pop()))].map(esc).join(", ")}</div>`).join("")]};
const snpDetail=r=>{modal("Not Performed – "+esc(r.c.id+"/"+r.c.no+" – "+r.c.name),kv([["Schedule ID",`<b>${esc(r.c.id+"/"+r.c.no)}</b>`],["Schedule Name",esc(r.c.name)],["Frequency",esc(r.c.freq)],["Schedule Start Date",D(r.c.start)],["Due Date",D(r.c.due)],["Not Performed Status",`<b>${r.np.length} / ${r.c.tot}</b>`]])+`<div class="tblw"><table class="cdt"><thead><tr><th>Monitoring Location</th><th>Sampling Point ID</th><th>Method Name</th><th>Status</th><th>Date</th><th>Reason</th></tr></thead><tbody>${r.np.map(x=>`<tr><td>${lk(PI(x.loc).loc)}</td><td><b>${esc(x.loc.split("/").pop())}</b></td><td>${esc(x.m)}</td><td>${sp(tstat(x))}</td><td>${x.termOn?esc(x.termOn):"--"}</td><td>${esc(x.reason||"--")}</td></tr>`).join("")}</tbody></table></div>`,[{t:"View Schedule",f:()=>{document.querySelectorAll(".ov").forEach(o=>o.remove());cycDetail(r.c)}}]);widen()};
PAGES.snp=()=>{const data=cycles().map(c=>{const np=c.rows.filter(x=>x.stage=="Not Performed");if(!np.length)return null;const byL={};np.forEach(x=>{const l=PI(x.loc).loc;(byL[l]=byL[l]||[]).push(x)});const locs=Object.keys(byL),reasons=[...new Set(np.map(x=>(x.reason||"").trim()).filter(Boolean))],sts=[...new Set(np.map(tstat))];return{c,np,byL,locs,reasons,sts}}).filter(Boolean).sort((a,b)=>a.c.due<b.c.due?1:a.c.due>b.c.due?-1:a.c.id<b.c.id?-1:1);
 list({title:"Schedules Not Performed",tabs:["All","Terminated","Not Performed"],key:r=>r.sts,cols:["Schedule ID","Schedule Name","Frequency","Monitoring Location","Sampling Points","Schedule Start Date","Due Date","Not Performed Status"],data,
  row:r=>[`<b>${esc(r.c.id)}/${r.c.no}</b>`,esc(r.c.name),esc(r.c.freq),...npLocSpCols(r),D(r.c.start),D(r.c.due),npStat(r.np.length,r.c.tot)],
  fields:[["Schedule ID",r=>r.c.id+"/"+r.c.no],["Schedule Name",r=>r.c.name],["Frequency",r=>r.c.freq],["Monitoring Location",r=>r.locs.join(" ")],["Sampling Points",r=>r.np.map(x=>x.loc+" "+x.m+" "+(x.ar||"")).join(" ")],["Schedule Start Date",r=>D(r.c.start)],["Due Date",r=>D(r.c.due)],["Not Performed On",r=>r.np.map(x=>x.termOn||"").join(" ")],["Status",r=>r.sts.join(" ")],["Reason",r=>r.reasons.join(" ")]],
  gdates:[{l:"Not Performed / Terminated On",f:r=>r.np.map(x=>pD((x.termOn||"").slice(0,11))||x.due).filter(Boolean)},{l:"Schedule Start Date",f:r=>r.c.start||""},{l:"Due Date",f:r=>r.c.due||""}],
  click:snpDetail,empty:"No not-performed schedules found"})};
/* Schedule Calendar */
const MN=["January","February","March","April","May","June","July","August","September","October","November","December"],SBC={"Scheduled":"var(--th)","Due Date":"var(--pe)","Tolerance":"#d4a017","Due Date Crossed":"var(--rd)","Sampling":"var(--ok)","Not Performed":"#7c3aed","Terminated":"#9b1c1c","On Hold":"#8b95a1","Disabled":"#8b95a1"};let cs={y:+TODAY.slice(0,4),m:+TODAY.slice(5,7)-1,f:"",t:0,hideOff:true};
const hasCycleCoa=(scId,due)=>db.coas.some(r=>r.sid==scId&&r.due==due)||db.samples.some(x=>x.sch==scId&&x.due==due&&(x.stage=="COA Generated"||!!x.coa));
const occs=(f,includeOff=!cs.hideOff)=>{const o=[];db.scheds.filter(sc=>sc.st!="Terminated"&&(includeOff||sc.st!="Disabled")&&(!f||sc.id==f)).forEach(sc=>{const scOff=sc.st=="Disabled";(sc.items||[]).filter(it=>!it.dis).forEach(it=>{let d=it.due,k=0;while(d&&k<400&&(!it.end||d<=it.end)){if(!hasCycleCoa(sc.id,d)){const sm=db.samples.find(x=>x.sch==sc.id&&x.loc==it.loc&&x.m==it.m&&x.due==d);o.push({sc,it,loc:it.loc,m:it.m,date:d,sm,stage:scOff?"Disabled":sm?tstat(sm):tst(d,sc.tol,sc.st=="On Hold")});if(!scOff&&sc.tol>0&&sc.st=="Active"&&sm&&sm.stage=="Due"&&!sm.sub&&TODAY>=addD(d,-sc.tol)&&TODAY<d)for(let q=1;q<=sc.tol;q++)if(addD(d,-q)>=TODAY)o.push({sc,it,loc:it.loc,m:it.m,date:addD(d,-q),due:d,tw:1,act:TODAY>=addD(d,-sc.tol)&&TODAY<d,stage:"Tolerance"})}if(!sc.fn)break;d=addF(d,sc.fn,sc.fu);k++}})});return o};
const SMEAN={"Scheduled":"Upcoming – not due yet","Due Date":"Due today","Tolerance":"Inside tolerance window, before due date","Due Date Crossed":"Overdue – due date passed","Sampling":"Submitted – sampling / incubation / collection in progress","Not Performed":"Marked not performed","Terminated":"Terminated after initiation or in cycle","On Hold":"Schedule on hold","Disabled":"Schedule disabled"},SPRI=["Due Date Crossed","Tolerance","Due Date","Scheduled","On Hold","Terminated","Not Performed","Sampling","Disabled"];let cv="m",calH=null;
PAGES.scal=()=>{let _cy=null;if(cs.f&&!occs(cs.f).length)cs.f="";const cno=(id,due)=>{_cy=_cy||cycles();const c=_cy.find(z=>z.id==id&&z.due==due);return c?id+"/"+c.no:id};const gid=g=>cno(g.sc.id,g.tw?g.due:g.date);const WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],DL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
$("#pg").innerHTML=`<div class="pt"><h1>Schedule Calendar</h1><div class="pb"><button class="btn o" id="pp">${ic("print")}Print</button></div></div><div class="cbar"><div class="cnav"><button class="btn o" id="cp" title="Previous month">${ic("cr","ic flip")}</button><button class="btn o" id="ct">Today</button><button class="btn o" id="cx" title="Next month">${ic("cr")}</button><h2 id="cm"></h2></div><div class="cflt"><div class="cvw"><button class="btn o" data-v="m">Month</button><button class="btn o" data-v="a">Agenda</button></div><label class="ctog" title="Instantly hide disabled schedule IDs from the calendar"><input type="checkbox" id="chd" ${cs.hideOff?"checked":""}><span>Hide Disabled</span></label><select class="i" id="cf"><option value="">All Schedules</option>${db.scheds.filter(x=>occs(x.id).length).map(x=>`<option value="${x.id}">${x.id} – ${esc(x.name||"")}</option>`).join("")}</select></div></div><div class="tabs" id="cts"></div><div class="ctn" id="ctn"></div><div id="cg"></div>`;
const groups=ev=>{const m={};ev.forEach(e=>{const k=e.sc.id+"|"+e.date+"|"+(e.tw?e.due:"");(m[k]=m[k]||{sc:e.sc,date:e.date,tw:!!e.tw,due:e.due||"",ev:[]}).ev.push(e)});return Object.values(m).map(g=>({...g,st:SPRI.find(t=>g.ev.some(e=>e.stage==t))||g.ev[0].stage,n:g.ev.length,pts:new Set(g.ev.map(e=>e.loc)).size,locs:new Set(g.ev.map(e=>PI(e.loc).loc)).size})).sort((a,b)=>(a.tw-b.tw)||(a.sc.id<b.sc.id?-1:1))};
const gk=g=>g.sc.id+"|"+g.date+"|"+(g.tw?g.due:"");
const cnt=g=>[...SB,"Disabled"].map(t=>[t,g.ev.filter(e=>e.stage==t).length]).filter(x=>x[1]);
const chip=g=>g.tw?`<button class="ev Tolerance tw" data-g="${gk(g)}" title="${esc(g.sc.id+" – "+(g.sc.name||""))}\nTolerance window – due on ${D(g.due)}\n${g.n} method(s) · ${g.pts} sampling point(s)"><span class="evt">⏳ <b>${gid(g)}</b> due ${D(g.due).slice(0,6)}</span><span class="evn">${g.n}</span></button>`:`<button class="ev ${cls(g.st)}" data-g="${gk(g)}" title="${esc(g.sc.id+" – "+(g.sc.name||""))}\n${g.n} method(s) · ${g.pts} sampling point(s)\nStatus: ${g.st}${g.st=="Tolerance"?"\nTolerance window started "+D(addD(g.date,-g.sc.tol)):""}"><span class="evt"><b>${gid(g)}</b> ${esc(g.sc.name||"")}</span><span class="evn">${g.n}</span></button>`;
const tabNow=()=>["All",...SB][cs.t];
const detail=(sc,date,fl,due)=>{const tw=!!due,ev=occs(sc.id,!cs.hideOff).filter(e=>e.date==date&&(tw?e.tw&&e.due==due:!e.tw&&(fl=="All"||e.stage==fl))),g=groups(ev)[0];if(!g)return;const byP={};ev.forEach(e=>(byP[e.loc]=byP[e.loc]||[]).push(e));const hasTerm=ev.some(e=>e.stage=="Terminated"||e.stage=="Not Performed"),cyc=cycles().find(z=>z.id==sc.id&&z.due==(due||date)),to=cyc&&(SIPT.includes(cyc.st)?"sip":cyc.tot>0&&SINT.includes(cyc.st)?"sini":""),dest=to=="sip"?"Schedule In Process":to=="sini"?"Schedules Initiated":"Schedule Creation",en=ev[0].it.end,nx=sc.fn?addF(tw?due:date,sc.fn,sc.fu):"",wl=tw?`<div class="flow">Tolerance window: sampling is allowed from <b>${D(addD(due,-sc.tol))}</b> up to the day before the due date. Due date: <b>${D(due)}</b> (in ${Math.round((new Date(due)-new Date(date))/864e5)} day(s)).</div>`:"";
modal("Preview – "+esc(cno(sc.id,tw?due:date)+" – "+(sc.name||""))+" · "+(tw?"Tolerance window":D(date)),`<div class="cprev">Preview only. <b>View Schedule</b> opens this schedule in <b>${dest}</b>${to=="sip"?", where you can submit or mark methods as not performed":""}.</div>`+wl+`<div class="cdsum">${cnt(g).map(([t,n])=>`<span class="cds"><i class="tdot" style="background:${SBC[t]}"></i>${t}<b>${n}</b></span>`).join("")}</div>`+kv([["Due Date",D(tw?due:date)],["Frequency",sc.freq||"--"],["Tolerance",(sc.tol??0)+" Days"],["Next Due Date",nx&&(!en||nx<=en)?D(nx):"--"],["End Date",en?D(en):"--"],["Schedule Status",sp(sc.st=="Terminated"?"Disabled":sc.st)]])+`<div class="tblw"><table class="cdt cdt-pv"><colgroup><col style="width:${hasTerm?"30%":"40%"}"><col style="width:${hasTerm?"11%":"12%"}"><col style="width:${hasTerm?"21%":"26%"}"><col style="width:${hasTerm?"16%":"22%"}">${hasTerm?'<col style="width:22%">':""}</colgroup><thead><tr><th>Sampling Point ID</th><th>Grade/ISO</th><th>Monitoring Method</th><th>Status</th>${hasTerm?"<th>Terminated / Reason</th>":""}</tr></thead><tbody>${Object.keys(byP).map(l=>{const a=byP[l],gr=(db.samples.find(x=>x.loc==l)||{}).g||"--";return a.map((e,k)=>`<tr>${k?"":`<td rowspan="${a.length}">${lk(l)}</td><td rowspan="${a.length}">${esc(gr)}</td>`}<td>${esc(e.m)}</td><td>${sp(e.stage)}</td>${hasTerm?`<td>${e.sm&&(e.stage=="Terminated"||e.stage=="Not Performed")?(e.sm.termOn?`<b>${esc(e.sm.termOn)}</b><br>`:"")+esc(e.sm.reason||"--"):"--"}</td>`:""}</tr>`).join("")}).join("")}</tbody></table></div>`,[{t:"View Schedule",f:()=>{const c=cycles().find(z=>z.id==sc.id&&z.due==(due||date)),t=c&&(SIPT.includes(c.st)?"sip":c.tot>0&&SINT.includes(c.st)?"sini":"");if(t){go(t);cycDetail(c)}else{go("sched");SV={id:sc.id,edit:false};render()}}}])};
const dayModal=(k,fl)=>{const gs=groups(occs(cs.f,!cs.hideOff).filter(e=>e.date==k&&(fl=="All"||e.stage==fl))),d=new Date(k+"T00:00:00Z");modal(DL[d.getUTCDay()]+", "+D(k)+(k==TODAY?" (Today)":"")+" – "+gs.length+" schedule(s)",`<div class="tblw"><table class="cdt"><thead><tr><th>Schedule</th><th>Name</th><th>Locations / Points</th><th>Methods</th><th>Status</th></tr></thead><tbody>${gs.map(g=>`<tr class="clk" data-g="${gk(g)}"><td><b>${gid(g)}</b></td><td>${esc(g.sc.name||"")}${g.tw?` <em>(tolerance window · due ${D(g.due)})</em>`:""}</td><td>${g.locs} loc · ${g.pts} pt</td><td>${g.n}</td><td>${sp(g.st)}</td></tr>`).join("")}</tbody></table></div><div class="chint">Click a row for method-level details.</div>`,[])};
const draw=()=>{_cy=null;const inc=!cs.hideOff,selOpts=db.scheds.filter(x=>occs(x.id,inc).length);if(cs.f&&!selOpts.some(x=>x.id==cs.f))cs.f="";$("#cf").innerHTML=`<option value="">All Schedules</option>`+selOpts.map(x=>`<option value="${x.id}">${x.id} – ${esc(x.name||"")}${x.st=="Disabled"||x.st=="Terminated"?" (Disabled)":""}</option>`).join("");$("#cf").value=cs.f;$("#chd").checked=cs.hideOff;const first=new Date(Date.UTC(cs.y,cs.m,1)),lead=first.getUTCDay(),dim=new Date(Date.UTC(cs.y,cs.m+1,0)).getUTCDate(),weeks=Math.ceil((lead+dim)/7),start=new Date(Date.UTC(cs.y,cs.m,1-lead)),a=iso(start),b=iso(new Date(start.getTime()+(weeks*7-1)*864e5)),mA=iso(first),mB=iso(new Date(Date.UTC(cs.y,cs.m,dim))),vis=occs(cs.f,inc).filter(e=>e.date>=a&&e.date<=b),visM=vis.filter(e=>e.date>=mA&&e.date<=mB&&!e.tw),tab=tabNow(),all=tab=="All"?vis:vis.filter(e=>e.stage==tab&&(!e.tw||e.act));
$("#cm").textContent=MN[cs.m]+" "+cs.y;document.querySelectorAll(".cvw .btn").forEach(x=>x.classList.toggle("on",x.dataset.v==cv));
$("#cts").innerHTML=["All",...SB].map((t,i)=>`<div class="tab ${i==cs.t?"on":""}" data-t="${i}" title="${SMEAN[t]||"All statuses"}">${SBC[t]?`<span class="tdot" style="background:${SBC[t]}"></span>`:""}${t}<i>${new Set(visM.filter(e=>!i||e.stage==t).map(e=>e.sc.id+"|"+e.date)).size}</i></div>`).join("");
{const n=$("#ctn");if(tab=="Tolerance"){const rows=cycles().filter(c=>c.st=="Tolerance"&&(!cs.hideOff||(c.sst!="Disabled"&&c.sst!="Terminated"))&&(!cs.f||c.id==cs.f)).sort((x,y)=>x.due<y.due?-1:1);n.style.display="block";n.innerHTML=rows.length?`<b>${rows.length} schedule${rows.length==1?"":"s"} currently in Tolerance</b> – same as <i>Schedule In Process › Tolerance</i>. The hatched days run from today to the day before the due date; the solid bar is the due date. Click any bar for a preview.<div class="ctl">${rows.map(c=>`<span class="ctc"><b>${c.id}/${c.no}</b> ${esc(c.name)} · window ${D((w=>w<TODAY?TODAY:w)(addD(c.due,-parseInt(c.tol))))} → ${D(c.due)}</span>`).join("")}</div>`:"No schedules are currently in Tolerance.";}else{n.style.display="none";n.innerHTML=""}}
if(cv=="a"){const inM=all.filter(e=>e.date>=mA&&e.date<=mB&&!e.tw),days=[...new Set(inM.map(e=>e.date))].sort();$("#cg").innerHTML=days.length?days.map(k=>{const gs=groups(inM.filter(e=>e.date==k)),d=new Date(k+"T00:00:00Z");return`<div class="ag"><div class="agd ${k==TODAY?"t":""}"><b>${d.getUTCDate()}</b><span>${WD[d.getUTCDay()]}</span>${k==TODAY?"<em>Today</em>":""}</div><div class="agl">${gs.map(g=>`<button class="agr ${cls(g.st)}" data-g="${gk(g)}"><span class="agi"><b>${gid(g)}</b> ${esc(g.sc.name||"")}</span><span class="agm">${g.st=="Tolerance"?"Tolerance from "+D(addD(g.date,-g.sc.tol))+" · ":""}${g.locs} ${g.locs==1?"location":"locations"} · ${g.pts} sampling ${g.pts==1?"point":"points"} · ${g.n} ${g.n==1?"method":"methods"}</span>${sp(g.st)}</button>`).join("")}</div></div>`}).join(""):`<div class="cempty">No scheduled sampling in ${MN[cs.m]} ${cs.y}${tab=="All"?"":" with status "+tab}.</div>`;return}
let h=WD.map((d,i)=>`<div class="ch ${i%6?"":"wk"}">${d}</div>`).join("");for(let i=0;i<weeks*7;i++){const d=new Date(start.getTime()+i*864e5),k=iso(d),gs=groups(all.filter(e=>e.date==k)),wk=d.getUTCDay()%6==0;h+=`<div class="cd ${d.getUTCMonth()!=cs.m?"o":""} ${k==TODAY?"t":""} ${wk?"w":""}"><span class="dn">${d.getUTCDate()}</span>${gs.slice(0,3).map(chip).join("")}${gs.length>3?`<button class="more" data-d="${k}">+${gs.length-3} more</button>`:""}</div>`}
$("#cg").innerHTML=`<div class="cal">${h}</div>`};
$("#pp").onclick=()=>doPrint();$("#cp").onclick=()=>{cs.m--;if(cs.m<0){cs.m=11;cs.y--}draw()};$("#cx").onclick=()=>{cs.m++;if(cs.m>11){cs.m=0;cs.y++}draw()};$("#ct").onclick=()=>{cs.y=+TODAY.slice(0,4);cs.m=+TODAY.slice(5,7)-1;draw()};$("#cf").onchange=e=>{cs.f=e.target.value;draw()};$("#chd").onchange=e=>{cs.hideOff=e.target.checked;draw()};
document.querySelectorAll(".cvw .btn").forEach(x=>x.onclick=()=>{cv=x.dataset.v;draw()});
$("#cts").onclick=e=>{const t=e.target.closest(".tab");if(t){cs.t=+t.dataset.t;draw()}};
if(calH)document.removeEventListener("click",calH);calH=e=>{if(!document.querySelector("#cg .cal,#cg .ag,#cg .cempty"))return;const r=e.target.closest("[data-g]");if(!r||!(r.closest("#cg")||r.closest(".ov")))return;const[id,date,due]=r.dataset.g.split("|"),sc=db.scheds.find(x=>x.id==id);if(!sc)return;if(r.closest(".ov"))document.querySelectorAll(".ov").forEach(o=>o.remove());detail(sc,date,tabNow(),due)};document.addEventListener("click",calH);
$("#cg").onclick=e=>{const m=e.target.closest("[data-d]");if(m)dayModal(m.dataset.d,tabNow())};
draw()};
/* ===== Sampling workflow: Collection > Incubation > Logging > Validation > (OOS) > QA Approval > COA ===== */
let ME="User",ME_ID="user";seq.dev=seq.dev||0;
const MEDIA=[{b:"MP-1045",n:"TSA 90 mm settle plate",exp:"2027-02-15"},{b:"MP-1046",n:"TSA 55 mm contact plate",exp:"2027-01-20"},{b:"MP-1047",n:"SDA 90 mm plate",exp:"2026-12-31"},{b:"MP-0988",n:"TSA 90 mm settle plate",exp:"2026-10-31"}];
const INCUB=[{id:"INC-04",n:"Microbiology (TSA)",temp:"30–35 °C",hrs:72},{id:"INC-05",n:"Fungal (SDA)",temp:"20–25 °C",hrs:120},{id:"INC-06",n:"Microbiology (TSA)",temp:"30–35 °C",hrs:72}];
const SHELF=["Shelf A1","Shelf A2","Shelf B1","Shelf B2","Shelf C1","Shelf C2"];
const STO_LOCS=["Microbiology Lab – MBL-01","Incubation Room – QCL-01","Sterility Suite – QCL-02","Cleanroom Prep Area – SMB-01"];
const STO_RACKS=["Rack R1","Rack R2","Rack R3","Rack R4","Rack R5"];
const STO_POS=["Position 01","Position 02","Position 03","Position 04","Position 05","Position 06","Position 07","Position 08","Position 09","Position 10","Position 11","Position 12"];
const stoText=st=>{if(!st)return"";return[st.loc,st.device?(st.device+(st.deviceName?" ("+st.deviceName+")":"")):"",st.rack,st.shelf,st.pos,st.well?"Well Plates: "+st.well:""].filter(Boolean).join(" · ")};
const openStorageModal=(cur,locked,onSave,modalTitle)=>{
 const st=Object.assign({type:"Selection",loc:"",device:"",deviceName:"",temp:"",hrs:0,rack:"",shelf:"",pos:"",well:""},cur||{});
 const devOpt=x=>`<option value="${esc(x.id)}" ${st.device==x.id?"selected":""}>${esc(x.id+" ("+x.n+") · "+x.temp+" · "+x.hrs+" h")}</option>`;
 const body=`<div class="sto-m">
  <div class="sto-r sto-ty"><label>Storage Type</label><div class="sto-rad"><label><input type="radio" name="sto_t" value="Selection" ${st.type!="Text"?"checked":""} ${locked?"disabled":""}> Selection</label><label><input type="radio" name="sto_t" value="Text" ${st.type=="Text"?"checked":""} ${locked?"disabled":""}> Text</label></div></div>
  <div id="sto_sel">
   <div class="sto-r"><label>Storage Location</label><select class="i" id="sto_l" ${locked?"disabled":""}><option value="">Storage Location</option>${STO_LOCS.map(v=>`<option ${st.loc==v?"selected":""}>${esc(v)}</option>`).join("")}</select></div>
   <div class="sto-r"><label>Storage Device</label><select class="i" id="sto_d" ${locked?"disabled":""}><option value="">Storage Device</option>${INCUB.map(devOpt).join("")}</select></div>
   <div class="sto-r"><label>Rack No.</label><select class="i" id="sto_rk" ${locked?"disabled":""}><option value="">Rack No.</option>${STO_RACKS.map(v=>`<option ${st.rack==v?"selected":""}>${esc(v)}</option>`).join("")}</select></div>
   <div class="sto-r"><label>Shelf No.</label><select class="i" id="sto_sh" ${locked?"disabled":""}><option value="">Shelf No.</option>${SHELF.map(v=>`<option ${st.shelf==v?"selected":""}>${esc(v)}</option>`).join("")}</select></div>
   <div class="sto-r"><label>Position No.</label><select class="i" id="sto_p" ${locked?"disabled":""}><option value="">Position No.</option>${STO_POS.map(v=>`<option ${st.pos==v?"selected":""}>${esc(v)}</option>`).join("")}</select></div>
   <div class="sto-r"><label>Well Plates</label><input type="text" class="i" id="sto_w" placeholder="Well Plates" value="${esc(st.well||"")}" ${locked?"disabled":""}></div>
  </div>
  <div id="sto_txt" style="display:none">
   <div class="sto-r"><label>Storage Location</label><input type="text" class="i" id="stot_l" placeholder="Enter Storage Location" value="${esc(st.loc||"")}" ${locked?"disabled":""}></div>
   <div class="sto-r"><label>Storage Device</label><input type="text" class="i" id="stot_d" placeholder="Enter Storage Device (e.g. INC-04)" value="${esc(st.device||"")}" ${locked?"disabled":""}></div>
   <div class="sto-r"><label>Rack No.</label><input type="text" class="i" id="stot_rk" placeholder="Enter Rack No." value="${esc(st.rack||"")}" ${locked?"disabled":""}></div>
   <div class="sto-r"><label>Shelf No.</label><input type="text" class="i" id="stot_sh" placeholder="Enter Shelf No." value="${esc(st.shelf||"")}" ${locked?"disabled":""}></div>
   <div class="sto-r"><label>Position No.</label><input type="text" class="i" id="stot_p" placeholder="Enter Position No." value="${esc(st.pos||"")}" ${locked?"disabled":""}></div>
   <div class="sto-r"><label>Well Plates</label><input type="text" class="i" id="stot_w" placeholder="Well Plates" value="${esc(st.well||"")}" ${locked?"disabled":""}></div>
  </div>
 </div>`;
 modal(modalTitle||"Incubation – Storage",body,locked?[]:[{t:"Save",f:o=>{
  clearFErrs(o);
  const ty=o.querySelector('input[name="sto_t"]:checked').value;
  const g=id=>o.querySelector(id).value.trim();
  const isT=ty=="Text";
  const le=o.querySelector(isT?"#stot_l":"#sto_l"),de=o.querySelector(isT?"#stot_d":"#sto_d"),rke=o.querySelector(isT?"#stot_rk":"#sto_rk"),she=o.querySelector(isT?"#stot_sh":"#sto_sh"),pe=o.querySelector(isT?"#stot_p":"#sto_p"),we=o.querySelector(isT?"#stot_w":"#sto_w");
  const loc=le.value.trim(),dev=de.value.trim(),rack=rke.value.trim(),shelf=she.value.trim(),pos=pe.value.trim(),well=we.value.trim();
  let ok=true;
  if(!loc){setFErr(le,isT?"Please enter Storage Location.":"Please select Storage Location.");ok=false}
  if(!dev){setFErr(de,isT?"Please enter Storage Device.":"Please select Storage Device.");ok=false}
  if(!isT&&!rack){setFErr(rke,"Please select Rack No.");ok=false}
  if(!isT&&!shelf){setFErr(she,"Please select Shelf No.");ok=false}
  if(!ok){focusFirstErr(o);return false}
  const inc=INCUB.find(x=>x.id==dev);
  onSave({type:ty,loc,device:dev,deviceName:inc?inc.n:(st.device==dev?st.deviceName:""),temp:inc?inc.temp:(st.temp||"30–35 °C"),hrs:inc?inc.hrs:(st.hrs||INCUB[0].hrs),rack,shelf,pos,well});
 }}]);
 const o=lastModal();
 const sync=()=>{const isT=o.querySelector('input[name="sto_t"]:checked').value=="Text";o.querySelector("#sto_sel").style.display=isT?"none":"";o.querySelector("#sto_txt").style.display=isT?"":"none"};
 o.querySelectorAll('input[name="sto_t"]').forEach(r=>r.onchange=sync);sync();
};
const RC=["Personnel / Gowning Failure","HVAC / Airflow Disruption","Media / Equipment Issue","Cleaning / Disinfection Gap","Material / Equipment Transfer","Laboratory Handling Error","Unknown – under investigation"];
const CAPA=[["Re-training","Operator to undergo gowning / aseptic technique requalification."],["Enhanced Monitoring","Increase sampling frequency at this point for 7 days."],["Batch Impact Assessment","Review batch records for lots processed in the affected period."],["Cleaning / Disinfection","Perform special cleaning and re-sample after disinfection."]];
const nowT=()=>{const d=new Date();return p2(d.getHours())+":"+p2(d.getMinutes())};
const tms=(iso,t)=>new Date(iso+"T"+(t||"00:00")+":00").getTime();
const fT=ms=>fmt(new Date(ms));
const trl=(s,a,u,ms)=>{(s.trail=s.trail||[]).push({a:a+(CONF.remark&&u!="System"?" · Remark: "+CONF.remark:""),u:u||ME,t:ms?fT(ms):fmt()})};
const usel=(id,def)=>{const l=def&&!APP_USERS.includes(def)?[def,...APP_USERS]:APP_USERS;return`<select class="i" id="${id}">${l.map(u=>`<option ${u==def?"selected":""}>${esc(u)}</option>`).join("")}</select>`};
const lastModal=()=>[...document.querySelectorAll(".ov")].pop();
const widen=()=>{const m=[...document.querySelectorAll(".md")].pop();if(m)m.classList.add("wide")};

/* limits: method-level limits if defined, otherwise default alert/action by Grade/ISO (exceeds = value greater than limit) */
const mdef=s=>{const l=db.locs.find(x=>s.loc.startsWith(x.id+"/")),p=l&&l.pts.find(q=>l.id+"/"+q.sp==s.loc);return(p&&p.methods.find(x=>x.m==s.m))||{}};
const DEFLIM={"ISO 5":[null,0],"Grade A":[null,0],"ISO 6":[3,5],"ISO 7":[5,10],"Grade B":[5,10],"Grade C":[25,50],"ISO 8":[50,100],"Grade D":[50,100],"ISO NA":[50,100]};
const cmp=(v,op,x)=>{x=+x;op=String(op).replace("&lt;","<").replace("&le;","≤").replace("&gt;",">").replace("&ge;","≥");return op=="<"?v<x:op=="≤"?v<=x:op==">"?v>x:op=="≥"?v>=x:v==x};
const ruleHit=(v,r)=>{const a=cmp(v,r.c1.op,r.c1.v);if(r.c2&&r.c2.op&&r.c2.v!==""&&r.c2.v!=null){const b=cmp(v,r.c2.op,r.c2.v);return(r.j||"").toLowerCase()=="or"?a||b:a&&b}return a};
const limInfo=s=>{const md=mdef(s);if(md.pass)return{q:1,txt:limSum(md)};if(md.limits)return{custom:1,txt:limSum(md)||"--",md};let[al,ac]=DEFLIM[s.g]||[50,100];if(md.lt=="Alert Limit")ac=null;if(md.lt=="Action Limit")al=null;return{al,ac,txt:(al!=null?"Alert: &gt; "+al:"")+(al!=null&&ac!=null?" | ":"")+(ac!=null?"Action: &gt; "+ac:"")+" CFU"}};
const isTNTC=v=>typeof v=="string"&&/^tntc$/i.test(v.trim());
const limEval=(s,v)=>{if(isTNTC(v))return"Action Limit";const md0=mdef(s);if(md0.pass)return typeof v!="string"||md0.pass.includes(v)?"Within Limit":"Action Limit";const L=limInfo(s);if(L.custom){const lm=L.md.limits;if((lm.action||[]).some(r=>ruleHit(v,r)))return"Action Limit";if((lm.alert||[]).some(r=>ruleHit(v,r)))return"Alert Limit";return"Within Limit"}if(L.ac!=null&&v>L.ac)return"Action Limit";if(L.al!=null&&v>L.al)return"Alert Limit";return"Within Limit"};
const stLabel=s=>s.stage=="Due"?"Due":s.stage=="Collected"?"Pending Logging":s.stage=="Analysed"?(s.oos?"OOS Investigation":"Pending Validation"):s.stage=="Validated"?"Pending Review":s.stage=="Investigation"?(s.oos&&s.oos.rc&&!s.oos.dec?"Outcome Pending":"Under Investigation"):s.stage;

/* =====================================================================
   SAMPLING  →  INCUBATION  →  COLLECTION  (one shared datasheet)  →  SAMPLE LOGGING
   Everything before "Sampling/Incubation" (Grade … Schedule Calendar) is untouched,
   except that a submitted method now shows the status "Sampling".
   ===================================================================== */
IC.clip='<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>';
seq.usg=seq.usg||0;const H1=36e5,MI=6e4,p4=n=>String(n).padStart(4,"0");
const d8=ms=>{const d=new Date(ms);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())},hhmm=ms=>{const d=new Date(ms);return p2(d.getHours())+":"+p2(d.getMinutes())};
const hms=ms=>{ms=Math.max(0,Math.round(ms/1000));return p2(Math.floor(ms/3600))+":"+p2(Math.floor(ms%3600/60))+":"+p2(ms%60)};
const dur=ms=>{const m=Math.round(ms/MI),h=Math.floor(m/60),r=m%60;return h?h+" h"+(r?" "+r+" min":""):r+" min"};
const PHN={sam:"Sampling",inc:"Incubation",col:"Collection"},PHI={sam:0,inc:1,col:2},S2P={Sampling:"sam",Incubation:"inc",Collection:"col"};
const stIdx=s=>s.stage=="Sampling"?0:s.stage=="Incubation"?1:s.stage=="Collection"?2:3;
const rcOf=(s,ph)=>ph=="sam"?s.sm:ph=="inc"?s.inc:s.cn;
const running=(s,ph)=>{const r=rcOf(s,ph);return !!(r&&r.start&&!r.aend)&&PHI[ph]==stIdx(s)&&ph!="col"};
const defExp=s=>s.m=="Settle Plate"?240:/particle/i.test(s.m||"")?10:60;
const dsEdit=s=>!SENT.includes(s.stage);
const ensureDS=s=>{s.ds=s.ds||{rec:{},inv:[],v:0,log:[],audit:[]};s.ds.log=s.ds.log||[];s.ds.audit=s.ds.audit||[];return s.ds};
const dsName=s=>{const l=db.locs.find(x=>s.loc.startsWith(x.id+"/")),p=l&&l.pts.find(q=>l.id+"/"+q.sp==s.loc);return(p&&p.ds)||"EM-DS-001 Air Sampling"};
/* k = what the instrument is used for (pc = particle counter, as = active air sampler); due = calibration due date – an instrument past its due date cannot be selected for sampling */
const INSTR=[{id:"INS-MD8-01",n:"MD8 Air Sampler",cal:"CAL-26-0141",k:"as",due:addD(TODAY,150)},{id:"INS-AS-03",n:"Active Air Sampler (Petri)",cal:"CAL-26-0120",k:"as",due:addD(TODAY,95)},{id:"INS-LAF-02",n:"Laminar Air Flow Unit",cal:"CAL-26-0098",k:"lf",due:addD(TODAY,200)},{id:"INS-INC-04",n:"Incubator INC-04",cal:"CAL-26-0112",k:"inc",due:addD(TODAY,120)},{id:"INS-INC-05",n:"Incubator INC-05",cal:"CAL-26-0113",k:"inc",due:addD(TODAY,120)},{id:"INS-PC-01",n:"Particle Counter",cal:"CAL-26-0077",k:"pc",due:addD(TODAY,180)},{id:"INS-PC-02",n:"Portable Particle Counter",cal:"CAL-26-0188",k:"pc",due:addD(TODAY,75)},{id:"INS-PC-03",n:"Particle Counter (spare)",cal:"CAL-26-0031",k:"pc",due:addD(TODAY,-20)},{id:"INS-INC-06",n:"Incubator INC-06",cal:"CAL-26-0114",k:"inc",due:addD(TODAY,120)},{id:"INS-CC-01",n:"Colony Counter",cal:"CAL-26-0150",k:"cc",due:addD(TODAY,160)}];
const isPC=s=>/particle/i.test((s&&s.m)||"");
/* instruments that can be picked in the Sampling activity for a method */
const instFor=s=>isPC(s)?INSTR.filter(x=>x.k=="pc"):/md8|air|petri|compressed/i.test(s.m||"")?INSTR.filter(x=>x.k=="as"):[];
const dtl=ms=>d8(ms)+"T"+hhmm(ms);
/* writes the instrument chosen in Sampling into the datasheet's Use of Inventory so the worksheet and the activity always agree */
const syncInstr=(s,I,st,en)=>{const ds=ensureDS(s);ds.inv=ds.inv||[];let it=ds.inv.find(x=>x.t=="ins"&&x.src=="sam");if(!it){it={t:"ins",ph:"sam",id:"EM/INS/"+(ds.inv.filter(x=>x.t=="ins").length+1),src:"sam",n:"",cal:"",usg:"",ref:"",uf:"Sample Analysis",s:"",e:""};ds.inv.push(it)}it.n=I.id;it.cal=I.cal;if(st)it.s=dtl(st);if(en)it.e=dtl(en)};
/* the incubator used in Incubation is registered in the datasheet's Use of Inventory; once started it is locked and cannot be removed */
/* ---------- multi-stage incubation & pause/resume helpers ---------- */
const incElapsed=(r,now=Date.now())=>{if(!r||!r.start)return 0;const ref=r.aend||(r.paused&&r.pausedAt?r.pausedAt:now);return Math.max(0,ref-r.start-(r.totalPaused||0))};
const ensureIncStages=inc=>{
 if(!inc)return[];
 if(!Array.isArray(inc.stages)||!inc.stages.length){
  if(inc.id||inc.start)inc.stages=[{num:1,storage:inc.storage||null,id:inc.id||"",n:inc.n||"",temp:inc.temp||"",hrs:inc.hrs||INCUB[0].hrs,shelf:inc.shelf||"",start:inc.start||0,plan:inc.plan||INCUB[0].hrs*H1,end:inc.end||0,aend:inc.aend||0,paused:!!inc.paused,pausedAt:inc.pausedAt||0,totalPaused:inc.totalPaused||0,by:inc.by||"",rem:inc.rem||"",status:inc.aend?"completed":inc.paused?"paused":inc.start?"running":"pending"}];
  else inc.stages=[];
 }
 return inc.stages;
};
const incTotalElapsed=(inc,now=Date.now())=>{if(!inc)return 0;const stg=inc.stages;if(Array.isArray(stg)&&stg.length)return stg.reduce((a,x)=>a+incElapsed(x,now),0);return incElapsed(inc,now)};
const syncIncStageToTop=inc=>{
 const stg=ensureIncStages(inc);if(!stg.length)return inc;
 const cur=stg[stg.length-1];
 Object.assign(inc,{id:cur.id,n:cur.n,temp:cur.temp,hrs:cur.hrs,shelf:cur.shelf,storage:cur.storage||inc.storage,start:cur.start||0,plan:cur.plan||cur.hrs*H1,end:cur.end||0,aend:cur.aend||0,paused:!!cur.paused,pausedAt:cur.pausedAt||0,totalPaused:cur.totalPaused||0,activeStage:cur.num});
 return inc;
};
const syncInc=(s,R,stageNum)=>{const I=INSTR.find(x=>x.id=="INS-"+R.id);if(!I||!R.start)return;const ds=ensureDS(s);ds.inv=ds.inv||[];const srcKey=stageNum&&stageNum>1?"inc_"+stageNum:"inc";let it=ds.inv.find(x=>x.t=="ins"&&x.src==srcKey);if(!it){it={t:"ins",ph:"inc",id:"EM/INS/"+(ds.inv.filter(x=>x.t=="ins").length+1),src:srcKey,n:"",cal:"",usg:"",ref:"",uf:"Sample Analysis",s:"",e:""};ds.inv.push(it)}it.n=I.id;it.cal=I.cal;it.usg=it.usg||"USG-INS-"+p4(++seq.usg);it.s=dtl(R.start);if(R.aend)it.e=dtl(R.aend);it.lk=1};
/* reference documents: one list per worksheet (ds.refs), shared by the Sampling, Incubation and Collection screens and the worksheet */
const REF_EXT=["pdf","doc","docx","xls","xlsx","csv","txt","png","jpg","jpeg"];
const refSz=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
const refTable=(RD,ph,edit)=>RD.length?`<table class="mini"><thead><tr><th>Reference ID</th><th>Document</th><th>Size</th><th>Uploaded By / On</th><th>Activity</th>${edit?"<th></th>":""}</tr></thead><tbody>${RD.map((r,i)=>`<tr><td>${esc(r.id)}</td><td><a href="${r.data}" download="${esc(r.name)}">${esc(r.name)}</a></td><td>${refSz(r.size)}</td><td>${esc(r.by)} · ${esc(r.at)}</td><td>${esc(PHN[r.ph]||"")}</td>${edit?`<td>${r.ph==ph?`<button type="button" class="btn sm rd" data-rr="${i}">Remove</button>`:'<span class="sm2">Locked</span>'}</td>`:""}</tr>`).join("")}</tbody></table>`:`<div class="sm2">No reference documents uploaded.</div>`;
const refUpload=(files,RD,ph,cb)=>files.forEach(f=>{const ext=(f.name.split(".").pop()||"").toLowerCase();if(!REF_EXT.includes(ext))return toast(f.name+" – file type not allowed");if(f.size>5*1048576)return toast(f.name+" – exceeds 5 MB");const rd=new FileReader();rd.onload=()=>{seq.ref=(seq.ref||0)+1;RD.push({id:"REF-"+p4(seq.ref),name:f.name,size:f.size,data:rd.result,by:ME,at:fmt(),ph});cb()};rd.readAsDataURL(f)});
const refCommit=(s,RA)=>{const ds=ensureDS(s),oi=(ds.refs||[]).map(r=>r.id),ni=RA.map(r=>r.id);if(JSON.stringify(oi)===JSON.stringify(ni))return;RA.filter(r=>!oi.includes(r.id)).forEach(r=>aud("Datasheet","Reference document "+r.name+" uploaded for "+s.ar));(ds.refs||[]).filter(r=>!ni.includes(r.id)).forEach(r=>aud("Datasheet","Reference document "+r.name+" removed for "+s.ar));ds.refs=RA};
const muom=s=>{const l=mdef(s).limits||{},r=(l.action||[])[0]||(l.alert||[])[0];return(r&&r.uom)||(isPC(s)?"Particles/m³":"")};
const CKL={sam:[{id:"EM-CL-001",n:"Aseptic Sampling Checklist",items:["Operator gowned as per the grade of the area","Plate integrity and expiry verified","Sampling location matches the sampling plan","Plate lid removed aseptically","Exposure start time recorded"]},{id:"EM-CL-002",n:"Surface / Personnel Sampling Checklist",items:["Contact area identified and cleared","Plate pressed with uniform pressure","Sampled surface cleaned after contact","Plate labelled with Sample ID"]}],
 inc:[{id:"EM-CL-011",n:"Incubator Loading Checklist",items:["Incubator calibration status verified","Set temperature verified","Plates inverted and labelled","Shelf / rack position recorded"]}],
 col:[{id:"EM-CL-021",n:"Plate Collection Checklist",items:["Incubation period completed","Plate label legible","No leakage, cracks or damage","Plates handed over to the reading station"]}]};
const nextCycle=s=>{const sc=sch(s);if(!sc.fn||sc.st!="Active"||itemOff(s)||itemDel(s))return;const nd=addF(s.due,sc.fn,sc.fu);if(s.end&&nd>s.end)return;if(!db.samples.some(x=>x.sch==sc.id&&x.loc==s.loc&&x.m==s.m&&x.due==nd))db.samples.push({sch:sc.id,loc:s.loc,g:s.g,m:s.m,due:nd,end:s.end,stage:"Due",ar:""});sc.next=db.samples.filter(x=>x.sch==sc.id&&x.stage=="Due").map(x=>x.due).sort()[0]||""};

/* ---------- live timers (ring clock in pop-ups, progress bar in the grid) ---------- */
function tick2(){const now=Date.now();document.querySelectorAll("[data-tp]").forEach(n=>{const a=+n.dataset.ts||0,p=+n.dataset.tp||0,e=n.dataset.te?+n.dataset.te:0,pz=n.dataset.pz=="1",pza=+n.dataset.pza||0,pzt=+n.dataset.pzt||0,ref=e||(pz&&pza?pza:now),el=a?Math.max(0,ref-a-pzt):0,pc=p?Math.min(1,el/p):0,left=p-el,fin=!!e;
 if(n.classList.contains("tmr")){n.classList.toggle("ok",!!a&&left<=0&&!pz);n.classList.toggle("paused",pz&&!fin);n.querySelector(".tm-p").style.strokeDashoffset=326.73*(1-pc);n.querySelector(".tm-t").textContent=hms(a?left:p);n.querySelector(".tm-s").textContent=!a?"NOT STARTED":fin?"COMPLETED":pz?"PAUSED":left>0?"REMAINING":"TIME ELAPSED";const i=n.parentElement.querySelector(".tinfo");if(i)i.innerHTML=a?`Elapsed <b>${hms(el)}</b> of ${dur(p)} · <b>${Math.round(pc*100)}%</b>${pz&&!fin?`<br><span class="tpz-lbl">Paused – click Resume Incubation to continue</span>`:left<0&&!fin?`<br><span class="tover">+${dur(-left)} beyond the planned time</span>`:""}`:`Planned total: <b>${dur(p)}</b>`}
 else{n.classList.toggle("ok",!!a&&left<=0&&!fin&&!pz);n.classList.toggle("paused",pz&&!fin);n.querySelector("i").style.width=Math.round(pc*100)+"%";n.querySelector(".tbt").textContent=!a?"":fin?"Completed":pz?"Paused · "+hms(el)+" elapsed":left>0?hms(left)+" left · "+Math.round(pc*100)+"%":"Planned time elapsed – ready to end"}});
 document.querySelectorAll("[data-gantt-ts]").forEach(n=>{const a=+n.dataset.ganttTs||0,p=+n.dataset.ganttTp||0,e=n.dataset.ganttTe?+n.dataset.ganttTe:0;if(!a||e)return;const el=Math.max(0,now-a),pc=p?Math.min(100,Math.round(el/p*100)):0,over=p&&el>=p;n.querySelector("i").style.width=pc+"%";n.querySelector("span").textContent=`${fmtHrs(Math.min(el,p||el))} / ${fmtHrs(p)} (${pc}%)`;if(over){n.classList.remove("exp","inc");n.classList.add("over");const st=n.parentElement&&n.parentElement.querySelector(".dg-st");if(st){st.className="dg-st over";st.textContent="Ready to End"}}})}
setInterval(tick2,1000);
const ringH=(kind,a,p,e,pz,pza,pzt)=>`<div class="tmr-w"><svg class="tmr${pz&&!e?" paused":""}" viewBox="0 0 120 120" data-ts="${a||0}" data-tp="${p}"${e?` data-te="${e}"`:""}${pz?` data-pz="1" data-pza="${pza||0}"`:""}${pzt?` data-pzt="${pzt}"`:""}><circle class="tm-b" cx="60" cy="60" r="52"/><circle class="tm-p" cx="60" cy="60" r="52" transform="rotate(-90 60 60)" stroke-dasharray="326.73" stroke-dashoffset="326.73"/><text class="tm-t" x="60" y="58" text-anchor="middle"></text><text class="tm-l" x="60" y="75" text-anchor="middle">${kind}</text><text class="tm-s" x="60" y="89" text-anchor="middle"></text></svg><div class="tinfo"></div></div>`;
const bar=(a,p,e,pz,pza,pzt)=>`<span class="tb2${pz&&!e?" paused":""}" data-ts="${a}" data-tp="${p}"${e?` data-te="${e}"`:""}${pz?` data-pz="1" data-pza="${pza||0}"`:""}${pzt?` data-pzt="${pzt}"`:""}><span class="tbr"><i></i></span><small class="tbt"></small></span>`;

/* ---------- grid cells ---------- */
const stg=(k,t,sub)=>`<span class="stg ${k}"><i></i><span>${t}${sub?`<small>${sub}</small>`:""}</span></span>`;
const sIdx=s=>db.samples.indexOf(s);
const sBtn=(a,t,s,c="")=>`<button class="btn sm ${c}" data-sa="${a}" data-i="${sIdx(s)}">${t}</button>`;
const dsId=s=>dsName(s).split(" ")[0];
const dsDesc=s=>dsName(s).split(" ").slice(1).join(" ")||"Datasheet";
const dsBtn=s=>`<button class="ib dsb" title="${dsEdit(s)?"Open datasheet":"View datasheet (read-only)"} – ${esc(dsName(s))}" data-sa="ds" data-i="${sIdx(s)}">${ic("clip")}</button>`;
const dsCell=s=>`${dsBtn(s)}<span class="ds-meta"><b>${esc(dsId(s))}</b><small>${esc(dsDesc(s))}</small></span>`;
const resCls=v=>{const s=String(v||"").toLowerCase();return/fail|action|exceed/.test(s)?"fail":/alert/.test(s)?"alert":/pass|within/.test(s)?"pass":""};
const resVal=(val,pf)=>`<b class="rval ${resCls(pf)}">${val}</b>`;
const resStat=v=>{const t=v||"Pass",k=resCls(t)||"pass";return`<span class="rbadge ${k}">${t=="Fail"?`${ic("alert")}Fail`:esc(t)}</span>`};
const SSTATES=["At Rest","In Operation"],stOf=s=>(s&&s.sm&&s.sm.state)||"",sstc=s=>{const v=typeof s=="string"?s:stOf(s);return v?esc(v):""};
const isTimerReady=(s,ph)=>{const r=ph=="sam"?s.sm:s.inc;if(!r||!r.start||r.aend||r.skipped||r.paused||!r.plan)return false;return (ph=="inc"?incElapsed(r):(Date.now()-r.start))>=r.plan};
const stChip=s=>{if(s.stage=="Voided")return sp("Voided");const k=stIdx(s),rte=(k==0&&isTimerReady(s,"sam"))||(k==1&&isTimerReady(s,"inc"));return`<span class="cn cn-${["sa","in","co","cl"][k]}">${["Sampling","Incubation","Collection","Collected"][k]}</span>${s.stage=="Incubation"&&s.inc&&s.inc.paused?` <span class="inc-pzb">Paused</span>`:""}${s.inc&&s.inc.stages&&s.inc.stages.length>1?` <span class="inc-stgb">Stage ${s.inc.stages.length}</span>`:""}${rte?` <span class="rteb" title="Target duration elapsed – ready to end">Ready to End</span>`:""}${s.stage!="Collected"&&s.due&&s.due<TODAY?` <span class="ovb" title="Schedule due date crossed">Overdue</span>`:""}`};
const sCell=s=>{const k=stIdx(s),r=s.sm||{};if(k==0)return running(s,"sam")?stg("b","Exposing",esc(r.loc||"")+bar(r.start,r.plan)):stg("p","Not started","Start the exposure");return stg("d","Completed",esc(fT(r.start))+" → "+esc(fT(r.aend))+"<br>Total "+dur(r.aend-r.start))};
const iCell=s=>{const k=stIdx(s),r=s.inc||{};if(r.skipped)return stg("n","Skipped",esc(r.reason||""));if(k==0)return stg("n","--");const nStg=r.stages&&r.stages.length>1?r.stages.length:0,stTag=nStg?` (Stage ${nStg})`:"";if(k==1){if(running(s,"inc"))return r.paused?stg("p","Paused"+stTag,esc(r.id+" · "+(r.temp||"")+(r.shelf?" · "+r.shelf:""))+bar(r.start,r.plan,0,1,r.pausedAt,r.totalPaused)):stg("a","Incubating"+stTag,esc(r.id+" · "+(r.temp||"")+(r.shelf?" · "+r.shelf:""))+bar(r.start,r.plan,0,0,0,r.totalPaused));return nStg?stg("p","Stage "+nStg+" Pending",esc(r.id+" · "+(r.temp||"")+" · Previous paused")):stg("p","Not started","Pending start")}const tot=incTotalElapsed(r);return stg("d","Completed"+(nStg?` (${nStg} stages)`:""),esc(r.id+" · "+(r.shelf||""))+"<br>"+esc(fT(r.start))+" → "+esc(fT(r.aend))+"<br>Total "+dur(tot||Math.max(0,(r.aend||0)-(r.start||0))))};
const cCell=s=>{if(s.stage=="Voided")return stg("n","Voided",esc(s.voidReason||"Voided during collection"));const k=stIdx(s);if(k<2)return stg("n","--");if(k==2)return stg("p","Ready for collection",s.inc&&s.inc.skipped?"Incubation skipped":"Incubation completed");return stg("d","Collected",esc((s.on||"--")+(s.ctime?" "+s.ctime:""))+(s.by?"<br>"+esc(s.by):""))};
const actBtn=s=>{const k=stIdx(s);let b;if(k==0)b=sBtn("act",running(s,"sam")?"Open Sampling":"Start Sampling",s);else if(k==1)b=sBtn("act",running(s,"inc")?(s.inc&&s.inc.paused?"Resume Incubation":"Open Incubation"):"Start Incubation",s)+(running(s,"inc")?"":sBtn("skipinc","Skip Incubation",s,"o"));else if(k==2)b=sBtn("act","Collect",s);else b=sBtn("view","View",s,"g");return b+(k==0&&!running(s,"sam")?sBtn("np","Not Perform",s,"rd"):"")};
const SAMT=["All","Sampling","Incubation","Collection"];
const skey=s=>["Sampling","Incubation","Collection","Collected"][stIdx(s)];
const SEL=new Set();
const bulkCollectModal=rs=>{
 if(!rs.length)return toast("Select at least one sample ready for collection");
 const grpOpts=Object.keys(GRP).map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join("");
 modal("Bulk Collect – "+rs.length+" Sample"+(rs.length==1?"":"s"),
  `<div class="tblw" style="max-height:240px;overflow:auto;margin-bottom:10px"><table class="mini"><thead><tr><th>Sample ID</th><th>Schedule</th><th>Sampling Point</th><th>Method</th></tr></thead><tbody>${rs.map(x=>`<tr><td><b>${esc(x.ar||"--")}</b></td><td>${esc(dashSchedLbl(x))}</td><td>${esc(x.loc.split("/").pop())}</td><td>${esc(x.m)}</td></tr>`).join("")}</tbody></table></div>`+
  fld("Hand over to Team",`<select class="i" id="bcol_to">${grpOpts}</select>`),
  [{t:"Collect "+rs.length+" & Sign",cf:{title:"Electronic Signature",msg:`Mark <b>${rs.length}</b> sample${rs.length==1?"":"s"} as Collected and move to Sample Logging?`},f:o=>{
   const to=o.querySelector("#bcol_to").value||"Microbiology Team",dt=Date.now();
   rs.forEach(s=>{s.cn={by:ME,at:dt,to,ck:null,rem:"Bulk collected"};s.by=ME;s.on=D(d8(dt));s.ctime=hhmm(dt);s.cAt=dt;s.stage="Collected";trl(s,"Sample collected (bulk) – assigned to "+icLbl(to),ME,dt);SEL.delete(s.ar)});
   aud("Collection","Bulk collected "+rs.length+" sample(s): "+rs.map(x=>x.ar).join(", "));
   toast("<b>"+rs.length+"</b> sample"+(rs.length==1?"":"s")+" collected and moved to Sample Logging");render();
  }}]
 );widen();
};

PAGES.samp=()=>{
 const mine=new Set();cycles().forEach(c=>c.rows.forEach(x=>{if(isMine(db.incharge[icKey(c,PI(x.loc).loc)]))mine.add(x)}));
 const vis=db.samples.filter(s=>mine.has(s)&&["Sampling","Incubation","Collection"].includes(s.stage)&&sch(s).st!="Disabled"&&sch(s).st!="Terminated");
 const q=(ui.q||"").toLowerCase(),tab=SAMT[ui.tab]||"All";
 const rows=vis.filter(s=>(tab=="All"||skey(s)==tab)&&sgHit(s));
 const cnt=SAMT.map(t=>t=="All"?vis.length:vis.filter(s=>skey(s)==t).length);
 const colRows=rows.filter(s=>s.stage=="Collection"&&s.ar);
 const selCol=colRows.filter(s=>SEL.has(s.ar));
 const groups=cycles().map(c=>({c,rs:c.rows.filter(x=>rows.includes(x))})).filter(g=>g.rs.length).sort((a,b)=>a.c.due<b.c.due?1:a.c.due>b.c.due?-1:a.c.id<b.c.id?-1:1);
 const isOpen=g=>{const k=g.c.id+"|"+g.c.due;return ui.sgo&&k in ui.sgo?ui.sgo[k]:ui.sgd!=null?ui.sgd:false};
 const sampExpData=()=>({
  hdrs:["Schedule","Due Date","Location","Sampling Point","Method","Grade/ISO","Sample ID","Stage","Exposure Start","Exposure End","Incubation Start","Incubation End","Collected On"],
  rows:groups.flatMap(g=>g.rs.map(x=>[g.c.id+"/"+g.c.no,D(g.c.due),PI(x.loc).loc,x.loc.split("/").pop(),x.m,x.g,x.ar||"",skey(x),x.sm&&x.sm.start?fT(x.sm.start):"",x.sm&&x.sm.aend?fT(x.sm.aend):"",x.inc&&x.inc.skipped?"Skipped":x.inc&&x.inc.start?fT(x.inc.start):"",x.inc&&x.inc.aend?fT(x.inc.aend):"",x.on?x.on+" "+(x.ctime||""):""]))
 });
 const card=g=>{const key=g.c.id+"|"+g.c.due,op=isOpen(g),c=g.c,L={};g.rs.forEach(x=>{const l=PI(x.loc).loc;L[l]=L[l]||{};(L[l][x.loc]=L[l][x.loc]||[]).push(x)});
  const n=k=>g.rs.filter(x=>skey(x)==k).length,locs=Object.keys(L),subD=a=>{const v=a.map(x=>x.subOn?pD(x.subOn):x.due).filter(Boolean).sort();return v.length?D(v[v.length-1]):"--"};
  const head=`<div class="sgc-h" data-sg="${key}"><div class="sh-c sh-id">${ic(op?"cd":"cr","chv")}<div><b>${esc(c.id)}/${c.no}</b><span>${esc(c.name)}</span></div></div><div class="sh-c"><label>Monitoring Locations · ${locs.length}</label><div class="sh-chips">${locs.map(l=>`<span class="lchip" data-lid="${esc(l)}" role="button" tabindex="0" title="View location hierarchy" style="cursor:pointer">${ic("pin")}${esc(l)}</span>`).join("")}</div></div><div class="sh-c"><label>Submitted for Sampling On</label><b>${subD(g.rs)}</b></div><div class="sh-c sh-cn"><span class="cn cn-sa">Sampling <b>${n("Sampling")}</b></span><span class="cn cn-in">Incubation <b>${n("Incubation")}</b></span><span class="cn cn-co">Collection <b>${n("Collection")}</b></span></div></div>`;
  const body=Object.keys(L).map(lid=>{const l=db.locs.find(z=>z.id==lid)||{},pts=Object.keys(L[lid]),all=pts.flatMap(p=>L[lid][p]),inch=db.incharge[icKey(c,lid)];
   return`<div class="sgl"><div class="sgl-h"><div class="lhd"><div class="lhl">${lk(lid)}${[l.b,l.dept,l.r].filter(Boolean).map(v=>`<span class="lht">${esc(v)}</span>`).join("")}</div><div class="lhc"><span>${pts.length} sampling point(s)</span></div><div class="lhi"><label>Monitoring In-charge</label><b>${inch?esc(icLbl(inch)):"Not assigned"}</b></div></div></div>
<div class="sgw"><table class="sgt2"><colgroup>${[12,6,9,7,9,9,10,9,9,9,11].map(w=>`<col style="width:${w}%">`).join("")}</colgroup><thead><tr><th>Sampling Point ID</th><th>Grade/ISO</th><th>Monitoring Method</th><th>Sampling State</th><th>Sample ID</th><th>Current Stage</th><th>1 · Sampling</th><th>2 · Incubation</th><th>3 · Collection</th><th class="dsh2">Datasheet</th><th>Action</th></tr></thead><tbody>${pts.map(p=>{const ms=L[lid][p];return ms.map(x=>`<tr><td class="pc">${x.stage=="Collection"&&x.ar?`<input type="checkbox" class="scol-ck" data-ar="${esc(x.ar)}" ${SEL.has(x.ar)?"checked":""} title="Select for bulk collection" style="margin-right:6px">`:""}${ic("pin")} ${esc(p.split("/").pop())}<span class="sm2">Location: ${lk(lid)}</span></td><td>${esc(x.g)}</td><td>${esc(x.m)}</td><td>${sstc(x)||`<span class="sm2">Not recorded</span>`}</td><td>${x.ar?`<b>${esc(x.ar)}</b>`:"--"}</td><td>${stChip(x)}</td><td>${sCell(x)}</td><td>${iCell(x)}</td><td>${cCell(x)}</td><td class="dsc">${dsCell(x)}</td><td class="ac">${actBtn(x)}</td></tr>`).join("")}).join("")}</tbody></table></div></div>`}).join("");
  return`<div class="sgc fit ${op?"":"cl"}">${head}${body}</div>`};
 const bulkColBar=colRows.length?`<div class="sbulk-bar"><span><b>${colRows.length}</b> sample${colRows.length==1?"":"s"} ready for collection</span><div class="sbulk-r"><button type="button" class="btn sm o" id="scol_all">${selCol.length===colRows.length?"Deselect All":"Select All Ready"}</button><button type="button" class="btn sm" id="scol_go" ${selCol.length?"":"disabled"}>Bulk Collect Selected${selCol.length?" ("+selCol.length+")":""}</button></div></div>`:"";
 $("#pg").innerHTML=`<div class="pt"><h1>Sampling/Incubation</h1><div class="pb"><button class="btn o" id="pp">${ic("print")}Print Preview</button><button class="btn o" id="pd">${ic("dl")}Export CSV</button></div></div>
<div class="tabs">${SAMT.map((t,i)=>`<div class="tab ${i==ui.tab?"on":""}" data-t="${i}">${t}<i>${cnt[i]}</i></div>`).join("")}</div>
<div class="tb"><div class="sr">${ic("search")}<input id="q" placeholder="Enter Search Param" value="${esc(ui.q||"")}"></div>${sgSel()}<button class="btn o" id="sgx">${groups.some(g=>!isOpen(g))?"Expand all":"Collapse all"}</button><button class="btn g" id="rs">Reset</button><button class="ib" id="mf" title="More filters">${ic("dch")}</button></div>${advHtml(SGD)}${bulkColBar}
${groups.length?groups.map(card).join(""):`<div class="empty">No sampling tasks</div>`}`;
 document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{ui.tab=+t.dataset.t;render()});
 $("#q").oninput=e=>{ui.q=e.target.value;const p=e.target.selectionStart;render();const x=$("#q");x.focus();x.setSelectionRange(p,p)};
 $("#rs").onclick=()=>{ui={tab:0,q:"",rev:false};SEL.clear();render()};advWire(SGD);
 $("#sgx").onclick=()=>{ui.sgd=groups.some(g=>!isOpen(g));ui.sgo={};render()};
 document.querySelectorAll(".scol-ck").forEach(ck=>ck.onchange=()=>{if(ck.checked)SEL.add(ck.dataset.ar);else SEL.delete(ck.dataset.ar);render()});
 {const sa=$("#scol_all");if(sa)sa.onclick=()=>{if(selCol.length===colRows.length)colRows.forEach(s=>SEL.delete(s.ar));else colRows.forEach(s=>SEL.add(s.ar));render()}}
 {const goB=$("#scol_go");if(goB)goB.onclick=()=>bulkCollectModal(selCol)}
 $("#pp").onclick=()=>{const d=sampExpData();openPrintPreview("Sampling / Incubation Report",`Tab: ${tab} · ${d.rows.length} task(s)`,d.hdrs,d.rows,[["Sampling",cnt[1]],["Incubation",cnt[2]],["Collection",cnt[3]]])};
 $("#pd").onclick=()=>{const d=sampExpData();exportCsvFile("Sampling_Incubation.csv",d.hdrs,d.rows)};
 tick2();
};
const SA={};
document.addEventListener("click",e=>{const h=e.target.closest(".sgc-h");if(h&&!e.target.closest("button,input,label")){const k=h.dataset.sg;ui.sgo=ui.sgo||{};ui.sgo[k]=h.parentElement.classList.contains("cl");render();return}const b=e.target.closest("[data-sa]");if(b){e.stopPropagation();SA[b.dataset.sa](db.samples[+b.dataset.i])}});

/* ---------- activity pop-up: Sampling / Incubation / Collection ---------- */
const d8s=ms=>ms?d8(ms):"",dtRow=(id,label,ms,cls="")=>fld(label,`<div class="dtr">${dpk(id+"d","",d8s(ms),"")}<input type="time" class="i" id="${id}t" value="${ms?hhmm(ms):""}"><button type="button" class="btn cur" data-cur="${id}">Current Date &amp; Time</button><label class="tgl" title="Capture the live date &amp; time"><input type="checkbox" data-tg="${id}"><i></i></label></div>`).replace('class="f"','class="f '+cls+'"');
const durRow=(id,label,min)=>fld(label,`<div class="dtr"><input type="number" min="0" class="i" id="${id}h" value="${Math.floor(min/60)}"><span>h</span><input type="number" min="0" max="59" class="i" id="${id}m" value="${min%60}"><span>min</span></div>`).replace('class="f"','class="f rq"');
const rdt=(o,id)=>{const d=dget(o.querySelector("#"+id+"d")),t=o.querySelector("#"+id+"t").value;return d&&t?tms(d,t):0};
const rdur=(o,id)=>((+o.querySelector("#"+id+"h").value||0)*60+(+o.querySelector("#"+id+"m").value||0));
const setNow=(o,id)=>{const n=Date.now(),t=o.querySelector("#"+id+"d");t.value=D(d8(n));t.nextElementSibling.value=d8(n);o.querySelector("#"+id+"t").value=hhmm(n)};
const setDis=(o,id,v)=>{["d","t"].forEach(x=>o.querySelector("#"+id+x).disabled=v);const b=o.querySelector('[data-cur="'+id+'"]'),g=o.querySelector('[data-tg="'+id+'"]');b.disabled=v;g.disabled=v};
const ckRow=ph=>fld(PHN[ph]+" Checklist",`<div style="flex:1;min-width:0"><select class="i" id="a_ck"><option value="">Select checklist (optional)</option>${CKL[ph].map(c=>`<option value="${c.id}">${c.id} · ${esc(c.n)}</option>`).join("")}</select><div id="a_cki"></div></div>`);
const ckPaint=(o,ph,rec,dis)=>{const id=o.querySelector("#a_ck").value,c=CKL[ph].find(x=>x.id==id),k=rec.ck&&rec.ck.id==id?rec.ck:{},ans=k.ans||Object.fromEntries((k.done||[]).map(i=>[i,"Yes"])),rm=k.rem||{};
 o.querySelector("#a_cki").innerHTML=c?`<div class="ckh"><span>Checkpoint</span><span>Response</span><span>Remarks</span></div>`+c.items.map((t,i)=>`<div class="ckr"><span class="ckq">${esc(t)}</span><div class="ckyn">${[["Yes","Yes","y"],["No","No","n"],["Not Applicable","N/A","na"]].map(([v,l,cl])=>`<label class="ckrd ${cl}" title="${v}"><input type="radio" name="ckr${i}" value="${v}" data-ckx="${i}" ${ans[i]==v?"checked":""} ${dis?"disabled":""}>${l}</label>`).join("")}</div><input type="text" class="i ckm" data-ckm="${i}" maxlength="200" placeholder="Remarks (if any)" value="${esc(rm[i]||"")}" ${dis?"disabled":""}></div>`).join("")+`<div class="sm2">Checklist is optional and does not block submission.</div>`:""};
const ckRead=o=>{const id=o.querySelector("#a_ck").value;if(!id)return null;const ans={},rem={};o.querySelectorAll("[data-ckx]:checked").forEach(x=>ans[+x.dataset.ckx]=x.value);o.querySelectorAll("[data-ckm]").forEach(x=>{const v=x.value.trim();if(v)rem[+x.dataset.ckm]=v});return{id,done:Object.keys(ans).filter(i=>ans[i]=="Yes").map(Number),ans,rem}};
/* ---------- facility hierarchy pop-up (Building > Department > Room > Sampling point) ---------- */
const hierBtn=(s,t)=>`<button type="button" class="hlink" data-hier="${sIdx(s)}" title="View facility hierarchy">${t}</button>`;
const lk=(lid,t)=>`<button type="button" class="hlink" data-lid="${esc(lid)}" title="View location hierarchy">${t==null?esc(lid):t}</button>`;
/* Facility hierarchy of a monitoring location: Building > Department > Room > all its sampling points (hl = sampling point to highlight) */
const locHier=(lid,hl)=>{const l=db.locs.find(x=>x.id==lid);if(!l)return toast("Monitoring location "+lid+" not found");const lv=[[l.b,"Building / Block"],[l.dept,"Department"],[l.r,"Room"]].filter(x=>x[0]);
 const nodes=lv.map((x,i)=>`<div class="ht-n" style="--d:${i}"><b>${esc(x[0])}</b><span class="ht-k">${x[1]}</span></div>`).join("")+l.pts.map(p=>`<div class="ht-n ht-leaf" style="--d:${lv.length}"><b>${esc(p.sp)}</b>${p.sp==hl?' <span class="ht-k">selected</span>':'<span class="ht-k">Sampling Point</span>'}<span class="ht-m"> · ${esc(p.g)} (${esc(p.scope)}) · ${p.methods.map(x=>esc(x.m)).join(", ")||"--"}</span></div>`).join("");
 modal("Facility Hierarchy – "+esc(l.id),`<div class="ht"><div class="ht-t">FACILITY HIERARCHY</div>${nodes}</div><div class="sm2" style="margin-top:10px">Monitoring Location ID: <b>${esc(l.id)}</b> · ${l.pts.length} sampling point${l.pts.length==1?"":"s"}</div>`,[])};
const openHier=s=>locHier(PI(s.loc).loc,s.loc.split("/").pop());
document.addEventListener("keydown",e=>{if(e.key!="Enter")return;const b=e.target.closest&&e.target.closest(".lchip[data-lid]");if(b)locHier(b.dataset.lid)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-lid]");if(b){e.stopPropagation();locHier(b.dataset.lid)}},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-hier]");if(b){const x=db.samples[+b.dataset.hier];if(x)openHier(x)}});
const sumKV=(s,ph)=>kv([["Sample ID",`<b>${esc(s.ar)}</b>`],["Schedule",esc(s.sch)+" · Due "+D(s.due)],["Monitoring Location",lk(PI(s.loc).loc)],["Sampling Point",hierBtn(s,esc(s.loc.split("/").pop())+" · "+esc(s.g))],["Monitoring Method",esc(s.m)],["Sampling State",sstc(s)||"--"],["Datasheet",`<b>${esc(dsId(s))}</b><span class="sm2" style="display:block">${esc(dsDesc(s))}</span>`]]);
const stepper=(s,curPh)=>{
 const i=stIdx(s),sk=isPC(s)||(s.inc&&s.inc.skipped);
 const steps=[["sam","Sampling",0],["inc","Incubation",1],["col","Collection",2]].filter(z=>!(z[0]=="inc"&&sk));
 return`<div class="stp" role="navigation" aria-label="Activity steps">${steps.map(([ph,n,idx],pos)=>{
  const isDone=idx<i,isAct=idx==i,isCur=curPh===ph,isLk=idx>i;
  const cls=["stp-i",isDone?"d":isAct?"a":"",isCur?"cur":"",isLk?"lk":""].filter(Boolean).join(" ");
  const title=isLk?"Complete the previous activity first":isCur?"Currently viewing "+n:"Open "+n+" details";
  return`${pos?"<em></em>":""}<button type="button" class="${cls}" data-stp="${ph}" title="${title}"><b>${isDone?"✓":pos+1}</b><span>${n}</span></button>`;
 }).join("")}</div>`;
};
const wireStepper=(o,s,curPh,replaceSelf,forceRO)=>o.querySelectorAll("[data-stp]").forEach(b=>b.onclick=()=>{
 const ph=b.dataset.stp;
 if(PHI[ph]>stIdx(s)){toast("Complete the previous activity first");return}
 if(replaceSelf){if(ph===curPh)return;o.remove()}
 openAct(s,ph,forceRO);
});
const dsCount=s=>{const d=s.ds;if(!d)return 0;return Object.values(d.rec||{}).filter(v=>v!=="").length+(d.inv||[]).length};

function openAct(s,ph0,forceRO){
 const k=stIdx(s),ph=ph0||S2P[s.stage]||"col",pi=PHI[ph];
 if(ph=="inc"&&s.inc&&s.inc.skipped)return toast("Incubation was skipped for "+s.ar+" – "+(s.inc.reason||""));
 if(pi>k)return toast("Complete the previous activity first");
 if(!forceRO&&pi==k&&sch(s).st=="On Hold")return toast("Schedule is on hold – release it first");
 const done=pi<k,rec=rcOf(s,ph)||{},timed=ph!="col",run=!!(rec.start&&!rec.aend),isPaused=ph=="inc"&&run&&!!rec.paused,ro=done||!!forceRO,L=ph=="sam"?"Exposure":"Incubation",KIND=ph=="sam"?"EXPOSURE":"INCUBATION";
 const incStages=ph=="inc"?ensureIncStages(rec):[];
 const curStgObj=ph=="inc"&&incStages.length?incStages[incStages.length-1]:null;
 const curStgNum=curStgObj?curStgObj.num:1;
 const c=cycles().find(z=>z.id==s.sch&&z.due==s.due),lid=PI(s.loc).loc,pt=s.loc.split("/").pop(),by0=rec.by||(c&&db.incharge[icKey(c,lid)])||ME;
 const plan0=rec.plan||(ph=="sam"?defExp(s)*MI:INCUB[0].hrs*H1);
 let sto=ph=="inc"?(rec.storage?Object.assign({},rec.storage):(rec.id?{type:"Selection",loc:STO_LOCS[0],device:rec.id,deviceName:rec.n||"",temp:rec.temp||"",hrs:rec.hrs||INCUB[0].hrs,rack:STO_RACKS[0],shelf:rec.shelf||"",pos:"",well:""}:null)):null;
 const stagesHtml=ph=="inc"&&(incStages.length>1||isPaused)?`<div class="inc-stgs"><div class="inc-stgs-h">Incubation Stages (${incStages.length}) ${rec.aend||done?`<span class="sm2">· Combined ${dur(incTotalElapsed(rec))}</span>`:""}</div><div class="inc-stgs-l">${incStages.map((sg,si)=>{
  const isAct=!done&&!ro&&si===incStages.length-1,stCls=sg.status=="completed"?"done":sg.status=="paused"?"pz":sg.status=="running"?"run":"pend",stLbl=sg.status=="completed"?"Completed":sg.status=="paused"?"Paused":sg.status=="running"?"Running":"Pending Start";
  return`<div class="inc-stg ${stCls}"><span class="inc-sn">Stage ${sg.num}</span><span class="inc-sd"><b>${esc(sg.id||"--")}</b>${sg.temp?` · ${esc(sg.temp)}`:""}${sg.shelf?` · ${esc(sg.shelf)}`:""}<small>${sg.start?`Elapsed ${dur(incElapsed(sg))} of ${dur(sg.plan||INCUB[0].hrs*H1)}`:"Planned "+dur(sg.plan||INCUB[0].hrs*H1)+" – not started yet"}</small></span><span class="inc-ss ${stCls}">${stLbl}</span>${!ro&&sg.status=="paused"&&!isAct?`<button type="button" class="btn sm o" data-inc-sw="${si}">Resume</button>`:""}</div>`;
 }).join("")}</div></div>`:"";
 let form="";
 const bt0=s.batch||(sch(s)&&sch(s).batch)||"";
 if(ph=="sam")form=fld("Sampled By",usel("a_by",by0)).replace('class="f"','class="f rq"')+fld("Sampling State",`<select class="i" id="a_ss"><option value="">${ro?"Not recorded":"Select sampling state"}</option>${SSTATES.map(x=>`<option ${rec.state==x?"selected":""}>${x}</option>`).join("")}</select>`).replace('class="f"','class="f rq"')+fld("Batch / Campaign ID",`<div style="display:flex;gap:8px;align-items:center;flex:1;min-width:0;flex-wrap:wrap"><input type="text" maxlength="60" class="i" id="a_bt" style="flex:1;min-width:160px" placeholder="${ro?"--":"Optional – Batch, Lot or Campaign ID"}" value="${esc(ro?(bt0||"--"):bt0)}">${ro?"":`<label class="sm2" style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;cursor:pointer"><input type="checkbox" id="a_bt_all"> Apply to cycle</label>`}</div>`)+ckRow("sam");
 else if(ph=="inc")form=stagesHtml+fld(incStages.length>1?`Storage (Stage ${curStgNum})`:"Storage",`<div class="sto-pick"><button type="button" class="btn o sto-btn" id="a_sto" ${ro?"disabled":""} title="${ro?"View storage details":"Select storage location, device, rack, shelf & position"}">${ic("archive")} ${sto?"Change Storage":"Select Storage"}</button>${!ro?`<button type="button" class="btn o sto-add-btn" id="a_inc_add" title="Add next incubation stage (automatically pauses current stage)" aria-label="Add next incubation stage">+</button>`:""}<div class="sto-sum" id="a_stos">${sto?`<b>${esc(sto.loc||"")}</b><span>${esc([sto.device+(sto.deviceName?" ("+sto.deviceName+")":""),sto.temp||"",sto.rack,sto.shelf,sto.pos,sto.well?"Well Plates: "+sto.well:""].filter(Boolean).join(" · "))}</span>`:`<span class="sm2">${ro?"No storage recorded.":"No storage selected – click the storage icon to choose location, device, rack, shelf &amp; position."}</span>`}</div></div>`).replace('class="f"','class="f rq"')
  +fld("Incubated By",usel("a_by",by0)).replace('class="f"','class="f rq"')+ckRow("inc");
 else form=fld("Collected By",usel("a_by",by0)).replace('class="f"','class="f rq"')+dtRow("co","Collection Date &amp; Time",rec.at||0,"rq")
  +(()=>{const v=rec.to||"",g=isGrp(v),ty=g?"Group":"User";return fld("Assigned To",`<div style="display:flex;flex-direction:column;gap:6px;flex:1;min-width:0"><div>${["User","Group"].map(x=>`<label class="isl" style="margin-right:14px"><input type="radio" name="a_ty" value="${x}" ${ty==x?"checked":""}>${x}</label>`).join("")}</div><select class="i" id="a_to_u" style="${g?"display:none":""}">${icOpts("User",g?"":v)}</select><select class="i" id="a_to_g" style="${g?"":"display:none"}">${icOpts("Group",g?v:"")}</select></div>`)})()+ckRow("col");
 let timing="";
 if(timed)timing=dtRow("st",L+" Start Time",rec.start||0,"rq")+durRow("pl","Total "+L+" Time",Math.round(plan0/MI))+dtRow("en",L+" End Time",rec.aend||0)
  +fld("Actual "+L,`<b id="atot">--</b> <span class="sm2" id="pend" style="margin-left:10px"></span>`)+`<div id="early" style="display:none"><div class="note-a">Ended before the planned time – a reason is mandatory.</div>${fld("Reason for Early End",ta("a_early",ro?"--":"Enter reason"))}</div>`;
 if(ph=="sam")timing+=fld("Env. Temp",`<input type="text" maxlength="30" class="i" id="a_tp" placeholder="${ro?"--":"Optional – enter value with unit"}" value="${esc(ro?(rec.temp??"--"):(rec.temp??""))}">`)+fld("Relative Humidity",`<input type="text" maxlength="30" class="i" id="a_hu" placeholder="${ro?"--":"Optional – enter value with unit"}" value="${esc(ro?(rec.hum??"--"):(rec.hum??""))}">`);
 const rem=fld("Remarks",ta("a_rem",ro?"--":"Optional")),RA=JSON.parse(JSON.stringify(ensureDS(s).refs||[])),
  refUI=fld("Reference Documents",`<div style="flex:1;min-width:0">${ro?"":`<input type="file" id="a_rf" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.png,.jpg,.jpeg"><div class="sm2" style="margin-top:3px">Optional · PDF, Word, Excel, CSV, text or image · up to 5 MB each</div>`}<div id="a_refs" style="margin-top:6px"></div></div>`);
 const dsB=`<button type="button" class="btn dsb2" id="a_ds">${ic("clip")} ${!ro&&dsEdit(s)?"Open Datasheet":"View Datasheet"} <span class="bg">${dsEdit(s)?"In Progress":"Completed"}</span></button>`;
 const right=timed?`<div class="act-r"><div class="eb">0${pi+1} — ${KIND}${incStages.length>1?` (STAGE ${curStgNum})`:""} ${ro?"DETAILS":"CONTROL"}</div>${ringH(KIND,rec.start,plan0,rec.aend,isPaused,rec.pausedAt,rec.totalPaused)}<span class="sm2" id="rinfo"></span>${dsB}<span class="sm2">${ph=="inc"?"Click <b>+</b> next to Storage to pause this stage and add a second incubation stage (e.g. dual-temperature transfer).":"The same datasheet is shared by Sampling, Incubation and Collection. Inventories can be used from it."}</span></div>`
  :`<div class="act-r"><div class="eb">03 — COLLECTION ${ro?"DETAILS":""}</div><div style="font-size:42px;color:var(--th);margin:8px 0">${ic("tube","ic")}</div><div class="tinfo">${s.inc&&s.inc.skipped?"Incubation skipped<br><b>Sampling ended "+(s.sm&&s.sm.aend?esc(fT(s.sm.aend)):"--")+"</b>":"Incubation completed<br><b>"+(s.inc?esc(fT(s.inc.aend)):"--")+"</b>"}</div>${dsB}<span class="sm2">${ro?"Read-only summary of the recorded collection details.":"Fields marked * are mandatory. Submitting moves the sample to Sample Logging. Use Void Sample if a plate is damaged or invalid."}</span></div>`;
 const title=(ro?"View – ":"")+PHN[ph]+(ph=="inc"&&incStages.length>1?` (Stage ${curStgNum})`:"")+" – "+esc(pt)+" · "+esc(s.m);
 const btns=[];
 if(!ro){
  if(timed&&!run)btns.push({t:ph=="inc"&&incStages.length>1?`Start Stage ${curStgNum}`:"Start "+L,f:o=>commit(o,"start")});
  if(timed&&run){
   if(ph=="inc"){
    if(isPaused)btns.push({t:"Resume Incubation",c:"o",f:()=>incResume(s)});
    else btns.push({t:"Pause Incubation",c:"o",f:()=>incPause(s)});
   }
   btns.push({t:"Save Changes",f:o=>commit(o,"save")});
   btns.push({t:"End "+L,pre:o=>chkAct(o,"end"),cf:{msg:`End the ${L.toLowerCase()} of <b>${esc(s.ar)}</b> and submit?<span class="cfs">The sample moves to ${ph=="sam"&&!isPC(s)?"Incubation":"Collection"}${ph=="sam"&&isPC(s)?" (incubation is not applicable for a particle count)":""}.</span>`},f:o=>commit(o,"end")});
  }
  if(!timed){
   btns.push({t:"Void Sample",c:"rd",f:()=>{openVoidModal(s);return false}});
   btns.push({t:"Submit Collection",pre:o=>chkAct(o,"col"),cf:{msg:`Submit the collection of <b>${esc(s.ar)}</b> (${esc(s.m)})?<span class="cfs">The sample leaves Sampling / Incubation and moves to Sample Logging.</span>`},f:o=>commit(o,"col")});
  }
 }
 const rawIncharge=(c&&db.incharge&&db.incharge[icKey(c,lid)])||"";
 const asgRaw=(ph=="col"&&rec.to)||rawIncharge||rec.by||"";
 const asgName=asgRaw?icLbl(asgRaw):"Not assigned";
 const asgType=asgRaw?(isGrp(asgRaw)?"Group":"User"):"";
 const subT=dashSubTime(s);
 const asgBanner=`<div class="act-assign"><div class="aa-item"><span class="aa-lbl">Assigned To</span><b class="aa-val">${esc(asgName)}${asgType?` <span class="aa-ty">${asgType}</span>`:""}</b></div><div class="aa-item"><span class="aa-lbl">Submitted for Sampling</span><b class="aa-val">${esc(subT)}</b></div><div class="aa-item"><span class="aa-lbl">Current Stage</span><b class="aa-val">${esc(s.stage=="Collection"?"Pending Collection":isPaused?"Incubation (Paused)":s.stage||"--")}</b></div></div>`;
 const ht=holdFlags(s);
 const htBanner=(ph=="inc"&&ht.pre)?`<div class="note-a" style="margin-bottom:8px"><b>Pre-Incubation Hold Time Exceeded</b> – ${esc(ht.pre.txt)} (limit ${esc(ht.pre.lim)} h). Non-blocking warning; add justification in Remarks if needed.</div>`:(ph=="col"&&ht.post)?`<div class="note-a" style="margin-bottom:8px"><b>Post-Incubation Hold Time Exceeded</b> – ${esc(ht.post.txt)} (limit ${esc(ht.post.lim)} h). Non-blocking warning; add justification in Remarks if needed.</div>`:"";
 modal(title,asgBanner+htBanner+stepper(s,ph)+sumKV(s,ph)+(ro?`<div class="ro-note">${done?"This activity is completed – details are shown read-only.":"Preview mode – details are shown read-only."}</div>`:"")+`<div class="act-g${ro?" act-ro":""}"><div class="act-f">${form}${timing}${rem}${refUI}</div>${right}</div>`,btns);
 widen();const o=lastModal();wireStepper(o,s,ph,true,forceRO);
 /* restore saved values */
 o.querySelector("#a_rem").value=rec.rem||(ro?"--":"");
 if(rec.early&&o.querySelector("#a_early"))o.querySelector("#a_early").value=rec.early;

 const ckS=o.querySelector("#a_ck");if(ckS){if(ro&&!rec.ck&&ckS.options[0])ckS.options[0].textContent="None";if(rec.ck)ckS.value=rec.ck.id;ckS.onchange=()=>ckPaint(o,ph,rec,ro);ckPaint(o,ph,rec,ro)}
 if(timed&&run&&!rec.aend&&!ro&&!isPaused){setNow(o,"en")}
 const ring=o.querySelector(".tmr");
 const refresh=()=>{if(!timed)return;const st=rdt(o,"st"),pl=rdur(o,"pl")*MI,en=rdt(o,"en"),pzt=ph=="inc"?(rec.totalPaused||0):0,refEn=isPaused&&rec.pausedAt?rec.pausedAt:en,at=st&&refEn&&refEn>=st?Math.max(0,refEn-st-pzt):0;o.querySelector("#pend").textContent=st&&pl?"Planned end: "+fT(st+pl+pzt):"";o.querySelector("#atot").textContent=at?dur(at)+(pl?" (planned "+dur(pl)+")":""):"--";
  const ea=o.querySelector("#early");ea.style.display=run&&!isPaused&&at&&pl&&at<pl-MI?"block":"none";if(!rec.start&&ring)ring.dataset.tp=pl||0;tick2()};
 if(timed)setDis(o,"en",!run||ro||isPaused);
 if(ro){o.querySelectorAll(".act-f input,.act-f select,.act-f textarea,.act-f button").forEach(x=>x.disabled=true);if(timed)["st","en"].forEach(x=>setDis(o,x,true));o.querySelectorAll(".act-f .dp input.i").forEach(x=>{if(!x.value)x.placeholder="--"});o.querySelectorAll(".act-f input[type=time]").forEach(x=>{if(!x.value)x.placeholder="--:--"})}
 else if(run){setDis(o,"st",false)}
 if(ph=="col"&&!ro&&!rec.at){setNow(o,"co")}
 if(ph=="inc"&&!ro&&!rec.start&&!o.querySelector("#std").value){setNow(o,"st")}
 o.addEventListener("click",e=>{const b=e.target.closest("[data-cur]");if(b&&!b.disabled){setNow(o,b.dataset.cur);clearFieldErr(o.querySelector("#"+b.dataset.cur+"d"));clearFieldErr(o.querySelector("#"+b.dataset.cur+"t"));refresh()}});
 o.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.tg){const id=t.dataset.tg;if(t.checked){setNow(o,id);clearFieldErr(o.querySelector("#"+id+"d"));clearFieldErr(o.querySelector("#"+id+"t"));["d","t"].forEach(x=>o.querySelector("#"+id+x).disabled=true)}else["d","t"].forEach(x=>o.querySelector("#"+id+x).disabled=false);refresh();return}refresh()});
 o.addEventListener("input",refresh);
 if(ph=="inc"){
  const sb=o.querySelector("#a_sto"),addB=o.querySelector("#a_inc_add");
  const paintSto=()=>{const bx=o.querySelector("#a_stos");if(!bx)return;bx.innerHTML=sto?`<b>${esc(sto.loc||"")}</b><span>${esc([sto.device+(sto.deviceName?" ("+sto.deviceName+")":""),sto.temp||"",sto.rack,sto.shelf,sto.pos,sto.well?"Well Plates: "+sto.well:""].filter(Boolean).join(" · "))}</span>`:`<span class="sm2">${ro?"No storage recorded.":"No storage selected – click the storage icon to choose location, device, rack, shelf &amp; position."}</span>`;if(sb)sb.innerHTML=`${ic("archive")} ${sto?"Change Storage":"Select Storage"}`};
  if(sb)sb.onclick=()=>openStorageModal(sto,ro||!!rec.start,next=>{sto=next;clearFieldErr(sb);paintSto();if(!rec.start&&next.hrs){o.querySelector("#plh").value=next.hrs;o.querySelector("#plm").value=0;refresh()}});
  if(addB)addB.onclick=()=>{
   if(!rec.start){toast("Start the current incubation stage first before adding the next stage.");return}
   const otherInc=INCUB.find(x=>sto&&x.id!==sto.device)||INCUB[1]||INCUB[0];
   const nextSeed={type:"Selection",loc:(sto&&sto.loc)||STO_LOCS[0],device:otherInc.id,deviceName:otherInc.n,temp:otherInc.temp,hrs:otherInc.hrs,rack:(sto&&sto.rack)||STO_RACKS[0],shelf:(sto&&sto.shelf)||SHELF[0],pos:(sto&&sto.pos)||"",well:(sto&&sto.well)||""};
   openStorageModal(nextSeed,false,next=>{
    const now=Date.now();
    s.inc=s.inc||{};const stgs=ensureIncStages(s.inc);
    const prev=stgs[stgs.length-1];
    if(prev&&!prev.aend&&!prev.paused){
     prev.paused=true;prev.pausedAt=now;prev.status="paused";
     trl(s,`Incubation Stage ${prev.num} paused automatically (switching to Stage ${stgs.length+1})`,ME,now);
     aud("Incubation",`Stage ${prev.num} auto-paused for ${s.ar} to start Stage ${stgs.length+1}`);
    }
    const newNum=stgs.length+1,shLbl=[next.rack,next.shelf,next.pos].filter(Boolean).join(" · ")||next.shelf||"";
    stgs.push({num:newNum,storage:next,id:next.device,n:next.deviceName||next.device,temp:next.temp||"",hrs:next.hrs||INCUB[0].hrs,shelf:shLbl,start:0,plan:(next.hrs||INCUB[0].hrs)*H1,end:0,aend:0,paused:false,pausedAt:0,totalPaused:0,by:ME,rem:"",status:"pending"});
    syncIncStageToTop(s.inc);
    trl(s,`Incubation Stage ${newNum} added – ${next.device} (${next.temp||"--"})`,ME,now);
    aud("Incubation",`Stage ${newNum} added for ${s.ar}: ${next.device} (${next.temp||"--"})`);
    toast(`Previous stage paused – Stage ${newNum} added (${esc(next.device)} · ${esc(next.temp||"--")}). Click <b>Start Stage ${newNum}</b> to begin.`);
    o.remove();render();setTimeout(()=>openAct(s,"inc"),0);
   },`Add Stage ${incStages.length+1} – Incubation Storage`);
  };
  o.querySelectorAll("[data-inc-sw]").forEach(swBtn=>swBtn.onclick=()=>{
   const targetIdx=+swBtn.dataset.incSw,now=Date.now();
   const stgs=ensureIncStages(s.inc);
   const target=stgs[targetIdx];if(!target)return;
   stgs.forEach((sg,si)=>{if(si!==targetIdx&&sg.status=="running"){sg.paused=true;sg.pausedAt=now;sg.status="paused";trl(s,`Incubation Stage ${sg.num} paused (resuming Stage ${target.num})`,ME,now)}});
   if(target.paused&&target.pausedAt){target.totalPaused=(target.totalPaused||0)+Math.max(0,now-target.pausedAt)}
   target.paused=false;target.pausedAt=0;target.status=target.start?"running":"pending";
   stgs.splice(targetIdx,1);stgs.push(target);
   syncIncStageToTop(s.inc);
   trl(s,`Incubation Stage ${target.num} resumed – ${target.id} (${target.temp||"--"})`,ME,now);
   aud("Incubation",`Stage ${target.num} resumed for ${s.ar}`);
   toast(`Resumed Stage ${target.num} (${esc(target.id)}).`);
   o.remove();render();setTimeout(()=>openAct(s,"inc"),0);
  });
  if(ro&&sto&&sb){sb.disabled=false;sb.innerHTML=`${ic("archive")} View Storage`}
 }
 o.querySelector("#a_ds").onclick=()=>openDS(s,ro?false:dsEdit(s));
 {const paintA=()=>{o.querySelector("#a_refs").innerHTML=refTable(RA,ph,!ro)};paintA();
  const fi=o.querySelector("#a_rf");if(fi)fi.onchange=e=>{refUpload([...e.target.files],RA,ph,paintA);e.target.value=""};
  o.addEventListener("click",e=>{const r=e.target.closest("[data-rr]");if(!r||ro)return;const i=+r.dataset.rr;if(RA[i]&&RA[i].ph==ph){RA.splice(i,1);paintA()}})}
 o.querySelectorAll('input[name="a_ty"]').forEach(r=>r.onchange=()=>{const g=o.querySelector('input[name="a_ty"]:checked').value=="Group";o.querySelector("#a_to_u").style.display=g?"none":"";o.querySelector("#a_to_g").style.display=g?"":"none"});
 {const si=o.querySelector("#a_ins");if(si){const pn=()=>{const x=INSTR.find(i=>i.id==si.value);o.querySelector("#a_insn").innerHTML=x?(x.due<TODAY?`<span style="color:var(--rd);font-weight:600">Calibration overdue since ${D(x.due)} – this instrument cannot be used</span>`:`Calibration ${esc(x.cal)} · valid till <b>${D(x.due)}</b>`):""};si.onchange=pn;pn()}}
 refresh();tick2();
 /* ---- pause / resume / void helpers ---- */
 function incPause(smp){
  const now=Date.now();smp.inc=smp.inc||{};const stgs=ensureIncStages(smp.inc);const cur=stgs[stgs.length-1];
  if(!cur||!cur.start||cur.aend)return false;
  cur.paused=true;cur.pausedAt=now;cur.status="paused";
  syncIncStageToTop(smp.inc);
  trl(smp,`Incubation${stgs.length>1?" Stage "+cur.num:""} paused – ${cur.id} (${cur.temp||"--"})`,ME,now);
  aud("Incubation",`Incubation paused for ${smp.ar}`+(stgs.length>1?` (Stage ${cur.num})`:""));
  toast(`Incubation${stgs.length>1?" Stage "+cur.num:""} paused for ${esc(smp.ar)}.`);
  render();setTimeout(()=>openAct(smp,"inc"),0);
 }
 function incResume(smp){
  const now=Date.now();smp.inc=smp.inc||{};const stgs=ensureIncStages(smp.inc);const cur=stgs[stgs.length-1];
  if(!cur||!cur.paused)return false;
  if(cur.pausedAt)cur.totalPaused=(cur.totalPaused||0)+Math.max(0,now-cur.pausedAt);
  cur.paused=false;cur.pausedAt=0;cur.status="running";
  syncIncStageToTop(smp.inc);
  trl(smp,`Incubation${stgs.length>1?" Stage "+cur.num:""} resumed – ${cur.id} (${cur.temp||"--"})`,ME,now);
  aud("Incubation",`Incubation resumed for ${smp.ar}`+(stgs.length>1?` (Stage ${cur.num})`:""));
  toast(`Incubation${stgs.length>1?" Stage "+cur.num:""} resumed for ${esc(smp.ar)}.`);
  render();setTimeout(()=>openAct(smp,"inc"),0);
 }
 function openVoidModal(smp){
  const VRS=["Plate broken / damaged during collection","Plate contaminated during handling","Label unreadable / lost","Sample dropped / spilled","Other"];
  modal("Void Sample – "+esc(smp.ar),`<div class="note-r">Voiding <b>${esc(smp.ar)}</b> removes it from <b>Sample Logging</b> and excludes it from <b>COA/Report</b>. The schedule's COA can still be <b>fully generated</b> without this sample.</div>`
   +fld("Void Reason",`<select class="i" id="vd_r">${opts(VRS,"Select reason")}</select>`).replace('class="f"','class="f rq"')
   +fld("Remarks",ta("vd_m","Additional details (required if Other)")),
   [{t:"Confirm Void Sample",c:"rd",pre:m=>{clearFErrs(m);const r=m.querySelector("#vd_r"),rm=m.querySelector("#vd_m");let ok=true;if(!r.value){setFErr(r,"Please select a Void Reason.");ok=false}if(r.value=="Other"&&!rm.value.trim()){setFErr(rm,"Please enter remarks explaining why the sample is voided.");ok=false}if(!ok)focusFirstErr(m);return ok},cf:{title:"Electronic Signature – Void Sample",msg:`Void sample <b>${esc(smp.ar)}</b> during collection?<span class="cfs">It will not proceed to Sample Logging and will be excluded from COA generation.</span>`},f:m=>{
    const rv=m.querySelector("#vd_r").value,rm=m.querySelector("#vd_m").value.trim(),now=Date.now();
    if(!rv||(rv=="Other"&&!rm))return false;
    const reason=rv+(rm?" – "+rm:"");
    smp.stage="Voided";smp.voided=1;smp.voidReason=reason;smp.voidBy=ME;smp.voidOn=fmt();smp.voidAt=now;
    smp.cn={by:ME,at:now,voided:1,rem:reason};
    trl(smp,"Sample voided during collection – "+reason,ME,now);
    aud("Collection","Sample "+smp.ar+" voided during collection – "+reason);
    toast("Sample <b>"+esc(smp.ar)+"</b> voided – excluded from Sample Logging and COA.");
    if(o&&o.isConnected)o.remove();
    render();
    setTimeout(()=>askConfirm({title:"Trigger Linked Re-Sample?",msg:`Would you like to create a linked <b>Re-Sample</b> for voided sample <b>${esc(smp.ar)}</b> (${esc(smp.loc.split("/").pop())} – ${esc(smp.m)})?<span class="cfs">You can also trigger this later from Sample Collection Report › Voided.</span>`,ok:()=>openResampleModal(smp,"Voided during collection – "+reason)}),120);
   }}]);
 }
 /* ---- commit ---- */
 function chkAct(o,mode){
  clearFErrs(o);
  const now=Date.now();let ok=true;
  const byEl=o.querySelector("#a_by");
  if(!byEl||!byEl.value){setFErr(byEl,"Please select "+(ph=="sam"?"Sampled By":ph=="inc"?"Incubated By":"Collected By")+".");ok=false}
  if(mode=="col"){
   const dt=rdt(o,"co"),coD=o.querySelector("#cod"),coT=o.querySelector("#cot");
   if(!dt){setFErr(!dget(coD)?coD:coT,"Please enter Collection Date & Time.");ok=false}
   else if(dt>now+MI){setFErr(coD,"Collection date/time cannot be in the future.");ok=false}
   else if(s.inc&&s.inc.aend&&dt<s.inc.aend){setFErr(coD,"Collection cannot be before incubation ended ("+fT(s.inc.aend)+").");ok=false}
   else if(s.inc&&s.inc.skipped&&s.sm&&s.sm.aend&&dt<s.sm.aend){setFErr(coD,"Collection cannot be before sampling ended ("+fT(s.sm.aend)+").");ok=false}
   if(!ok)focusFirstErr(o);
   return ok;
  }
  const st=rdt(o,"st"),stD=o.querySelector("#std"),stT=o.querySelector("#stt"),pl=rdur(o,"pl")*MI,plH=o.querySelector("#plh"),en=rdt(o,"en"),enD=o.querySelector("#end"),enT=o.querySelector("#ent");
  if(!st){setFErr(!dget(stD)?stD:stT,"Please enter "+L+" Start Time.");ok=false}
  else if(st>now+MI){setFErr(stD,L+" start cannot be in the future.");ok=false}
  if(!(pl>0)){setFErr(plH,"Please enter Total "+L+" Time (greater than 0).");ok=false}
  if(ph=="sam"){const ssEl=o.querySelector("#a_ss");if(!ssEl.value){setFErr(ssEl,"Please select Sampling State (At Rest or In Operation).");ok=false}}
  else{
   if(!sto||!sto.device){setFErr(o.querySelector("#a_sto"),"Please select Storage location and device using the Storage icon.");ok=false}
   if(st&&s.sm&&s.sm.aend&&st<s.sm.aend){setFErr(stD,"Incubation cannot start before sampling ended ("+fT(s.sm.aend)+").");ok=false}
  }
  if(mode=="end"){
   if(!en){setFErr(!dget(enD)?enD:enT,"Please enter "+L+" End Time.");ok=false}
   else if(st&&en<st){setFErr(enD,L+" end cannot be before the start time.");ok=false}
   else if(en>now+MI){setFErr(enD,L+" end cannot be in the future.");ok=false}
   else if(st&&pl>0&&!isPaused&&Math.max(0,en-st-(rec.totalPaused||0))<pl-MI){const ea=o.querySelector("#a_early");if(!ea||!ea.value.trim()){setFErr(ea,"Please enter Reason for Early End.");ok=false}}
  }
  if(!ok)focusFirstErr(o);
  return ok;
 }
 function commit(o,mode){
  if(!chkAct(o,mode))return false;
  const now=Date.now(),by=o.querySelector("#a_by").value,rm=o.querySelector("#a_rem").value.trim(),ck=ckRead(o);
  if(mode=="col"){const dt=rdt(o,"co");
   const gt=o.querySelector('input[name="a_ty"]:checked').value=="Group",to=o.querySelector(gt?"#a_to_g":"#a_to_u").value;s.cn={by,at:dt,to,ck,rem:rm};refCommit(s,RA);s.by=by;s.on=D(d8(dt));s.ctime=hhmm(dt);s.cAt=dt;s.stage="Collected";
   trl(s,"Sample collected"+(to?" – assigned to "+icLbl(to):""),by,dt);aud("Collection","Sample "+s.ar+" collected at "+s.loc);toast("Sample "+s.ar+" collected – moved to Sample Logging");render();return}
  const st=rdt(o,"st"),pl=rdur(o,"pl")*MI,en=rdt(o,"en");
  let extra;
  if(ph=="sam"){const tp=o.querySelector("#a_tp").value,hu=o.querySelector("#a_hu").value,ss=o.querySelector("#a_ss").value,btEl=o.querySelector("#a_bt"),btAll=o.querySelector("#a_bt_all"),bt=btEl?btEl.value.trim():"";const I=null;s.batch=bt;if(bt&&btAll&&btAll.checked)db.samples.filter(x=>x.sch==s.sch&&x.due==s.due).forEach(x=>{x.batch=bt});extra={loc:lid+" / "+pt,temp:tp.trim()===""?null:tp.trim(),hum:hu.trim()===""?null:hu.trim(),state:ss,batch:bt,instr:I?{id:I.id,n:I.n,cal:I.cal,due:I.due}:null}}
  else{const shLbl=[sto.rack,sto.shelf,sto.pos].filter(Boolean).join(" · ")||sto.shelf||"";extra={id:sto.device,n:sto.deviceName||sto.device,temp:sto.temp||"",hrs:sto.hrs||INCUB[0].hrs,shelf:shLbl,storage:sto}}
  const R=Object.assign({},rec,extra,{by,ck,rem:rm,start:st,plan:pl,end:st+pl});
  if(mode=="end"){
   const actDur=ph=="inc"?incElapsed(Object.assign({},R,{aend:en})):en-st;
   const early=actDur<pl-MI?o.querySelector("#a_early").value.trim():"";
   R.aend=en;R.end=en;R.paused=false;R.pausedAt=0;if(early)R.early=early}
  if(ph=="sam"){s.sm=R;if(R.mb)s.media=R.mb;s.temp=R.temp;s.hum=R.hum;if(R.instr)syncInstr(s,R.instr,R.start,R.aend)}
  else{
   const stgs=ensureIncStages(R);
   if(!stgs.length)stgs.push({num:1,storage:R.storage,id:R.id,n:R.n,temp:R.temp,hrs:R.hrs,shelf:R.shelf,start:R.start,plan:R.plan,end:R.end,aend:R.aend||0,paused:false,pausedAt:0,totalPaused:0,by:R.by,rem:R.rem,status:mode=="end"?"completed":"running"});
   else{
    const cur=stgs[stgs.length-1];
    Object.assign(cur,{storage:R.storage,id:R.id,n:R.n,temp:R.temp,hrs:R.hrs,shelf:R.shelf,start:R.start,plan:R.plan,end:R.end,by:R.by,rem:R.rem});
    if(mode=="end"){cur.aend=en;cur.paused=false;cur.pausedAt=0;cur.status="completed";stgs.forEach(sg=>{if(sg.status=="paused"){sg.aend=sg.pausedAt||en;sg.status="completed"}})}
    else if(!cur.paused)cur.status="running";
   }
   R.stages=stgs;
   s.inc=R;syncInc(s,R,stgs.length);
  }
  refCommit(s,RA);
  const stgTxt=ph=="inc"&&R.stages&&R.stages.length>1?" (Stage "+R.stages.length+")":"";
  const verb=mode=="start"?L+stgTxt+" started":mode=="save"?L+stgTxt+" details updated":L+" completed";
  trl(s,verb+" – "+(ph=="sam"?R.loc+" · "+R.state+(R.instr?" · Instrument "+R.instr.id+" ("+R.instr.n+")":""):R.id+" / "+R.shelf)+(mode=="end"?" · total "+dur(ph=="inc"?incTotalElapsed(R):(R.aend-R.start))+(R.early?" (ended early: "+R.early+")":""):" · planned "+dur(pl)),by);aud(PHN[ph],verb+" for "+s.ar);
  if(mode=="end"){if(ph=="sam"){if(isPC(s)){s.inc={skipped:1,auto:1,reason:"Not applicable – non-viable particle count",by,at:en};s.stage="Collection";trl(s,"Incubation not applicable – skipped automatically (particle count)",by,en)}else s.stage="Incubation";nextCycle(s)}else s.stage="Collection";toast(PHN[ph]+" completed for "+s.ar+" – moved to "+(ph=="sam"&&!isPC(s)?"Incubation":"Collection"))}
  else toast(verb+" for "+s.ar);
  render();if(mode!="end")setTimeout(()=>openAct(s,ph),0)}
}
SA.act=s=>openAct(s);SA.np=s=>ACT.np(s);
/* Skip Incubation: the sample goes straight from Sampling to Collection. Reason is mandatory and audit-trailed. */
SA.skipinc=s=>{
 if(s.stage!="Incubation"||running(s,"inc"))return toast("Incubation can be skipped only before it has been started");
 if(sch(s).st=="On Hold")return toast("Schedule is on hold – release it first");
 const RS=["Non-viable particle count – incubation not applicable","Not required as per SOP / monitoring method","Other (give details in remarks)"];
 modal("Skip Incubation – "+esc(s.ar),sumKV(s,"inc")+`<div class="flow">Skipping incubation sends <b>${esc(s.ar)}</b> straight to <b>Collection</b>. The skip is recorded in the audit trail and the Incubation section of the datasheet is marked Not Applicable.</div>`
  +fld("Reason for Skipping",`<select class="i" id="sk_rs"><option value="">Select reason</option>${RS.map(x=>`<option>${esc(x)}</option>`).join("")}</select>`).replace('class="f"','class="f rq"')
  +fld("Skipped By",usel("sk_by",ME)).replace('class="f"','class="f rq"')
  +fld("Remarks",ta("sk_rem","Required when the reason is Other")),
  [{t:"Skip Incubation",pre:o=>{clearFErrs(o);const rEl=o.querySelector("#sk_rs"),mEl=o.querySelector("#sk_rem"),rs=rEl.value,rm=mEl.value.trim();let ok=true;if(!rs){setFErr(rEl,"Please select Reason for Skipping.");ok=false}else if(rs.startsWith("Other")&&!rm){setFErr(mEl,"Please enter Remarks when the reason is Other.");ok=false}if(!ok)focusFirstErr(o);return ok},cf:{msg:`Skip the incubation of <b>${esc(s.ar)}</b> (${esc(s.m)}) and move it to Collection?<span class="cfs">This cannot be undone.</span>`},f:o=>{
   const rs=o.querySelector("#sk_rs").value,by=o.querySelector("#sk_by").value,rm=o.querySelector("#sk_rem").value.trim();
   if(!rs||(rs.startsWith("Other")&&!rm))return false;
   s.inc={skipped:1,reason:rs,rem:rm,by,at:Date.now()};s.stage="Collection";
   trl(s,"Incubation skipped – "+rs+(rm?" · "+rm:""),by);aud("Incubation","Incubation skipped for "+s.ar+" – "+rs);
   toast("Incubation skipped for "+s.ar+" – moved to Collection");render()}}]);widen()};

/* ---------- shared datasheet (configured per sampling point; same sheet for all 3 activities) ---------- */
/* Datasheet = the procedure of the monitoring METHOD. Each method has its own sampling procedure (and, where it differs, its own incubation / collection steps). */
const SAMSTEPS={
 part:[["Verify the sampling location against the approved sampling plan.","ck"],["Verify the particle counter ID, calibration status and cleaning of the probe.","ck"],["Perform the zero-count (filter) check and record the count (particles).","nm"],["Record the sample volume set on the counter (L).","nm"],["Record the flow rate (L/min).","nm"],["Position the probe at the sampling height / location as per the plan.","ck"],["Start counting and record the sampling start time.","tm"],["Record the particle count ≥ 0.5 µm (particles/m³).","nm"],["Record the particle count ≥ 5.0 µm (particles/m³).","nm"],["Record any interruption, alarm or door opening during counting (observations).","tx"],["Stop counting and record the sampling end time.","tm"],["Print / save the instrument record and label it with the Sample ID.","ck"]],
 settle:[["Verify the sampling location against the approved sampling plan.","ck"],["Verify the sterility and integrity of the settle plate.","ck"],["Disinfect the external plate container using approved disinfectant.","ck"],["Transfer the plate to the designated sampling location.","ck"],["Place the plate on the designated sampling stand.","ck"],["Remove the plate lid aseptically and record the exposure start time.","tm"],["Expose the plate for the defined exposure period (observations).","tx"],["Replace the lid aseptically and record the exposure end time.","tm"],["Label the plate with the Sample ID.","ck"]],
 air:[["Verify the sampling location against the approved sampling plan.","ck"],["Verify the active air sampler ID and calibration status.","ck"],["Disinfect the sampler head and the external plate container.","ck"],["Load the sterile media plate into the sampler head.","ck"],["Set the sample volume and flow rate as per the method (observations).","tx"],["Start the sampler and record the sampling start time.","tm"],["Record the volume of air sampled and any interruption (observations).","tx"],["Stop the sampler and record the sampling end time.","tm"],["Remove the plate, replace the lid aseptically and label it with the Sample ID.","ck"]],
 md8:[["Verify the sampling location against the approved sampling plan.","ck"],["Verify the MD8 Airscan unit ID and calibration status.","ck"],["Disinfect the sampler head and the work surface.","ck"],["Load a sterile gelatine membrane filter into the filter holder.","ck"],["Set the sample volume and flow rate on the MD8 unit (observations).","tx"],["Start the sampler and record the sampling start time.","tm"],["Record the total air volume sampled (observations).","tx"],["Stop the sampler and record the sampling end time.","tm"],["Transfer the gelatine filter aseptically onto the media plate and label it with the Sample ID.","ck"]],
 petri:[["Verify the sampling location against the approved sampling plan.","ck"],["Verify the Petri air sampler ID and calibration status.","ck"],["Disinfect the sampler and the external plate container.","ck"],["Place the open Petri dish in the sampler holder.","ck"],["Set the sample volume as per the method (observations).","tx"],["Start the sampler and record the sampling start time.","tm"],["Stop the sampler and record the sampling end time.","tm"],["Replace the lid aseptically and label the plate with the Sample ID.","ck"]],
 comp:[["Verify the sampling outlet against the approved sampling plan.","ck"],["Verify the compressed-gas sampler ID and calibration status.","ck"],["Disinfect the outlet and flush it for the defined time.","ck"],["Connect the sterile tubing and sampler to the outlet.","ck"],["Record the line pressure and flow rate (observations).","tx"],["Start sampling and record the sampling start time.","tm"],["Record the volume of gas sampled (observations).","tx"],["Stop sampling and record the sampling end time.","tm"],["Remove the plate, replace the lid and label it with the Sample ID.","ck"]],
 swab:[["Verify the surface location and area against the approved sampling plan.","ck"],["Verify the sterility and expiry of the swab and the neutralising diluent.","ck"],["Moisten the swab with the neutralising diluent.","ck"],["Swab the defined area using the prescribed stroke pattern.","ck"],["Record the swabbing start time.","tm"],["Place the swab tip into the diluent tube and record the end time.","tm"],["Clean the sampled surface to remove diluent residue.","ck"],["Label the swab tube with the Sample ID.","ck"]],
 surf:[["Verify the surface location and area against the approved sampling plan.","ck"],["Verify the sterility and integrity of the contact plate.","ck"],["Disinfect the external plate container using approved disinfectant.","ck"],["Press the contact plate on the surface with uniform pressure for the defined time.","ck"],["Record the contact start time.","tm"],["Replace the lid and record the contact end time.","tm"],["Clean the sampled surface to remove media residue.","ck"],["Label the plate with the Sample ID.","ck"]],
 pers:[["Verify the operator identity and gowning against the sampling plan.","ck"],["Verify the sterility and integrity of the contact plate.","ck"],["Press all five fingertips on the plate for the defined time.","ck"],["Record the sampling start time.","tm"],["Replace the lid and record the end time.","tm"],["Re-sanitise the gloves after sampling.","ck"],["Label the plate with the Sample ID.","ck"]],
 wat:[["Verify the sampling outlet against the approved sampling plan.","ck"],["Disinfect the outlet and flush for the defined time.","ck"],["Collect the sample aseptically into the sterile container.","ck"],["Record the sampling start time.","tm"],["Record the sampling end time.","tm"],["Label the container with the Sample ID.","ck"]]};
const INCSTEPS=[["Verify the incubator ID, calibration status and set temperature.","ck"],["Record the incubator temperature at start (°C).","nm"],["Invert the plates and arrange them on the designated shelf.","ck"],["Record the incubation start time.","tm"],["Record observations during incubation (temperature excursions, if any).","tx"],["Record the incubation end time.","tm"]];
const PCOLSTEPS=[["Verify that the instrument printout / data file is complete and legible.","ck"],["Verify the Sample ID on the printout / data file.","ck"],["Record the collection time.","tm"],["Hand over the record to QC data review.","ck"]];
const INCSPEC={
 swab:[["Verify the incubator ID, calibration status and set temperature.","ck"],["Record the incubator temperature at start (°C).","nm"],["Plate the swab diluent (pour / spread plate) on the prescribed media.","ck"],["Invert the plates and arrange them on the designated shelf.","ck"],["Record the incubation start time.","tm"],["Record observations during incubation (temperature excursions, if any).","tx"],["Record the incubation end time.","tm"]],
 md8:[["Verify the incubator ID, calibration status and set temperature.","ck"],["Record the incubator temperature at start (°C).","nm"],["Confirm the gelatine filter has dissolved and is in full contact with the media.","ck"],["Invert the plates and arrange them on the designated shelf.","ck"],["Record the incubation start time.","tm"],["Record observations during incubation (temperature excursions, if any).","tx"],["Record the incubation end time.","tm"]],
 wat:[["Verify the incubator ID, calibration status and set temperature.","ck"],["Record the incubator temperature at start (°C).","nm"],["Filter the water sample through the membrane and place it on the media.","ck"],["Invert the plates and arrange them on the designated shelf.","ck"],["Record the incubation start time.","tm"],["Record observations during incubation (temperature excursions, if any).","tx"],["Record the incubation end time.","tm"]]};
const COLSTEPS=[["Verify that the incubation period is completed before removal.","ck"],["Remove the plates from the incubator.","ck"],["Inspect plate integrity (cracks, condensation, leakage).","tx"],["Verify the Sample ID label on the plate.","ck"],["Record the collection time.","tm"],["Transfer the plates to the reading station / microbiology lab.","ck"]];
/* which method procedure applies: by monitoring method name; a Water-scope datasheet always uses the water procedure; unknown methods fall back to the point's datasheet type */
const METHK=(m,dk)=>{m=String(m||"");return dk=="wat"?"wat":/particle/i.test(m)?"part":/settle/i.test(m)?"settle":/md8/i.test(m)?"md8":/petri/i.test(m)?"petri":/compressed/i.test(m)?"comp":/swab/i.test(m)?"swab":/finger|glove|personnel/i.test(m)?"pers":/contact|surface/i.test(m)?"surf":/air/i.test(m)?"air":dk};
const dsTpl=s=>{const dn=dsName(s),id=dn.split(" ")[0],dk={"EM-DS-001":"air","EM-DS-002":"surf","EM-DS-003":"pers","EM-DS-004":"wat"}[id]||"air",k=METHK(s.m,dk),nm=(s.m||dn)+" – Datasheet";
 const det={part:[["Instrument","Calibrated optical particle counter"],["Particle sizes","≥ 0.5 µm and ≥ 5.0 µm"],["Sample volume / flow rate","As per approved sampling plan"],["Incubation","Not applicable"]],settle:[["Plate diameter","90 mm"],["Maximum exposure","4 hours (settle plate)"]],air:[["Sampler","Active air sampler"],["Sample volume","As per method"]],md8:[["Sampler","MD8 Airscan"],["Filter","Sterile gelatine membrane"],["Sample volume","As per method"]],petri:[["Plate diameter","90 mm"],["Sampler","Petri air sampler"]],comp:[["Sample volume","As per method"],["Sampling outlet","As per sampling plan"]],swab:[["Swabbed area","25 cm²"],["Diluent","Neutralising diluent"]],surf:[["Contact plate diameter","55 mm"],["Sampled area","25 cm²"]],pers:[["Contact plate diameter","55 mm"],["Sampling site","Five fingertips – both hands"]],wat:[["Sample volume","100 mL"],["Sampling outlet","As per sampling plan"]]}[k]||[];
 return{nm,id,k,det,steps:{sam:SAMSTEPS[k]||SAMSTEPS.air,inc:k=="part"?[]:INCSPEC[k]||INCSTEPS,col:k=="part"?PCOLSTEPS:COLSTEPS}}};
/* Inventory defined at worksheet creation: each method's worksheet carries these inventory slots (ins = Instrument Management, med = Media Management).
   Slots are pre-added, cannot be removed, and every field in them is mandatory before the result can be submitted. Adjust per worksheet as needed. */
const INVTPL={part:["ins"],settle:["med"],air:["ins","med"],md8:["ins","med"],petri:["ins","med"],comp:["ins","med"],swab:["med"],surf:["med"],pers:["med"],wat:["med"]};
const applyTpl=s=>{const ds=ensureDS(s);if(ds.tpl)return;ds.tpl=1;ds.inv=ds.inv||[];(INVTPL[dsTpl(s).k]||[]).forEach(ty=>{if(ds.inv.some(x=>x.t==ty&&x.src!="inc"))return;const n=ds.inv.filter(x=>x.t==ty).length+1;ds.inv.push(ty=="med"?{t:"med",req:1,ph:"",id:"EM/MED/"+n,b:"",prep:"",inw:"",usg:"",qty:"1"}:{t:"ins",req:1,ph:"",id:"EM/INS/"+n,n:"",cal:"",usg:"",ref:"",uf:"Sample Analysis",s:"",e:""})})};
const rin=(t,key,v,dis)=>{const a=`data-k="${key}" class="i" ${dis?"disabled":""}`;v=v==null?"":v;return t=="ck"?`<select ${a}><option value=""></option>${["Done","Not Applicable"].map(x=>`<option ${v==x?"selected":""}>${x}</option>`).join("")}</select>`:t=="tm"?`<input type="time" ${a} value="${esc(v)}">`:t=="nm"?`<input type="number" step="any" ${a} value="${esc(v)}">`:`<input type="text" ${a} value="${esc(v)}" placeholder="Record observation">`};
const nowLocal=()=>{const n=Date.now();return d8(n)+"T"+hhmm(n)};

const INV_TYPES=[
 {k:"med",m:"Media Management",t:"Media Management",p:"USG-MED-",inw:["INW-MP-1045","INW-MP-1046","INW-MP-1047","INW-MP-0988"],iss:["ISS-MED-2026-01","ISS-MED-2026-02","ISS-MED-2026-03"],items:()=>MEDIA.map(x=>({v:x.b,l:x.b+" · "+x.n}))},
 {k:"chem",m:"Chemical/Reagent",t:"Chemical/Reagent",p:"USG-CHM-",inw:["INW-CHM-2601","INW-CHM-2602","INW-CHM-2603"],iss:["ISS-CHM-2601","ISS-CHM-2602","ISS-CHM-2603"],items:()=>[{v:"IPA-70",l:"Isopropyl Alcohol 70%"},{v:"ETH-70",l:"Ethanol 70% (Disinfectant)"},{v:"SAL-09",l:"Sterile Normal Saline 0.9%"},{v:"PW-STER",l:"Purified Water – Sterile"}]},
 {k:"mat",m:"Material Mngt",t:"Material Management",p:"USG-MAT-",inw:["INW-MAT-2601","INW-MAT-2602","INW-MAT-2603"],iss:["ISS-MAT-2601","ISS-MAT-2602","ISS-MAT-2603"],items:()=>[{v:"SWB-ST",l:"Sterile Sampling Swabs"},{v:"GLV-NT",l:"Sterile Nitrile Gloves"},{v:"FLT-47",l:"Membrane Filter 0.45 µm (47 mm)"},{v:"TUB-DL",l:"Neutralising Diluent Tubes"}]},
 {k:"ins",m:"Instrument Mngt",t:"Instrument Management",p:"USG-INS-",inw:[],iss:[],items:()=>INSTR.map(x=>({v:x.id,l:x.n+" ("+x.id+")"}))},
 {k:"col",m:"Column Mngt",t:"Column Management",p:"USG-COL-",inw:["INW-COL-2601","INW-COL-2602"],iss:["ISS-COL-2601","ISS-COL-2602"],items:()=>[{v:"COL-C18",l:"C18 Analytical Column"},{v:"COL-C8",l:"C8 Guard Column"},{v:"COL-SEC",l:"SEC Column"}]},
 {k:"vol",m:"Volumetric Sol",t:"Volumetric Solution",p:"USG-VOL-",inw:["INW-VOL-2601","INW-VOL-2602"],iss:["ISS-VOL-2601","ISS-VOL-2602"],items:()=>[{v:"VS-NAOH-01",l:"0.1N Sodium Hydroxide"},{v:"VS-HCL-01",l:"0.1N Hydrochloric Acid"},{v:"VS-EDTA",l:"0.05M Disodium EDTA"}]},
 {k:"sol",m:"Solution Mngt",t:"Solution Management",p:"USG-SOL-",inw:["INW-SOL-2601","INW-SOL-2602"],iss:["ISS-SOL-2601","ISS-SOL-2602"],items:()=>[{v:"SOL-BUF7",l:"Phosphate Buffer pH 7.0"},{v:"SOL-RINS",l:"Fluid A Rinse Solution"},{v:"SOL-NEUT",l:"Letheen Broth Neutraliser"}]},
 {k:"ref",m:"Reference Stds",t:"Reference Standards",p:"USG-REF-",inw:["INW-REF-2601","INW-REF-2602"],iss:["ISS-REF-2601","ISS-REF-2602"],items:()=>[{v:"RS-END",l:"Endotoxin Reference Std"},{v:"RS-GLU",l:"Glucose Reference Std"}]},
 {k:"wrk",m:"Working Stds",t:"Working Standards",p:"USG-WRK-",inw:["INW-WRK-2601","INW-WRK-2602"],iss:["ISS-WRK-2601","ISS-WRK-2602"],items:()=>[{v:"WS-CTRL",l:"Positive Control Std"},{v:"WS-BLK",l:"Blank Control Std"}]},
 {k:"cul",m:"Culture Usage",t:"Culture Usage",p:"USG-CUL-",inw:["INW-CUL-2601","INW-CUL-2602"],iss:["ISS-CUL-2601","ISS-CUL-2602"],items:()=>[{v:"ATCC-6538",l:"S. aureus (ATCC 6538)"},{v:"ATCC-6633",l:"B. subtilis (ATCC 6633)"},{v:"ATCC-10231",l:"C. albicans (ATCC 10231)"},{v:"ATCC-16404",l:"A. brasiliensis (ATCC 16404)"}]}
];
const invMeta=k=>INV_TYPES.find(x=>x.k==k)||INV_TYPES[0];
const insTypeOf=id=>{const m=INSTR.find(x=>x.id==id);return!m?"--":m.k=="as"?"Air Sampler":m.k=="lf"?"Laminar Air Flow":m.k=="inc"?"Incubator":m.k=="pc"?"Particle Counter":m.k=="cc"?"Colony Counter":"Analytical Instrument"};
const isInvSubmitted=it=>{if(!it)return false;if(it.submitted)return true;if(it.t=="med")return!!(it.b&&String(it.qty??"").trim()!=="");if(it.t=="ins")return!!(it.n&&it.uf&&it.s&&it.e);return!!(it.name&&String(it.qty??"").trim()!=="")};
const INV_FOR=["Instrument Management","Sample Analysis","Test Analysis","Experiment Execution","Other Purposes"];
const INV_ICO=`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
function openInvUsageModal(s,it,ro,onSave){
 const meta=invMeta(it.t),isIns=it.t=="ins",isMed=it.t=="med",cat=it.cat||"New",cFor=it.uf||"Sample Analysis",today=TODAY;
 const row=(lbl,ctrl,req)=>`<div class="f iu-f${req?" rq":""}"><label>${lbl}</label><div class="iu-ctrl">${ctrl}</div></div>`;
 const items=meta.items(),curVal=isMed?it.b:isIns?it.n:(it.name||"");
 const nameSel=`<select class="i" id="iu_name" ${ro?"disabled":""}><option value="">${esc(meta.t)} Name</option>${items.map(x=>`<option value="${esc(x.v)}" ${curVal==x.v?"selected":""}>${esc(x.l)}</option>`).join("")}</select>`;
 const inwSel=`<select class="i" id="iu_inw" ${ro?"disabled":""}><option value="">${esc(meta.t)} Inward ID</option>${(isMed?MEDIA.map(x=>"INW-"+x.b):meta.inw).map(x=>`<option value="${esc(x)}" ${it.inw==x?"selected":""}>${esc(x)}</option>`).join("")}</select>`;
 const issSel=`<select class="i" id="iu_iss" ${ro?"disabled":""}><option value="">${esc(meta.t)} Issuance ID</option>${meta.iss.map(x=>`<option value="${esc(x)}" ${it.iss==x?"selected":""}>${esc(x)}</option>`).join("")}</select>`;
 const cu=(id,v)=>`<div class="cu"><input type="datetime-local" class="i" id="${id}" value="${esc(v||"")}" ${ro?"disabled":""}>${ro?"":`<button type="button" class="btn sm o" data-iucu="${id}">Current Date &amp; Time</button>`}</div>`;
 const body=`<div class="iu-dlg">
  <div class="iu-dlg-title">${esc(meta.t)} Usage</div>
  ${row("Usage Category",`<div class="iu-rads">${["New","Existing"].map(x=>`<label><input type="radio" name="iu_cat" value="${x}" ${cat==x?"checked":""} ${ro?"disabled":""}><span>${x}</span></label>`).join("")}</div>`)}
  ${row(meta.t+" Name",nameSel,1)}
  ${isMed?row("Media Prep. ID",`<input class="i" id="iu_prep" readonly value="${esc(it.prep||"")}" placeholder="Auto-populated">`)+row("Media Inward ID",`<input class="i" id="iu_inw" readonly value="${esc(it.inw||"")}" placeholder="Auto-populated">`):""}
  ${!isMed&&!isIns?row(meta.t+" Inward ID",inwSel)+row(meta.t+" Issuance ID",issSel):""}
  ${isIns?row("Instrument Type",`<input class="i" id="iu_itype" readonly value="${esc(insTypeOf(it.n))}">`)+row("Calibration ID",`<input class="i" id="iu_cal" readonly value="${esc(it.cal||"")}" placeholder="Auto-populated">`)+row("Reference Report ID",`<input class="i" id="iu_ref" value="${esc(it.ref||"")}" placeholder="Enter Reference Report ID" ${ro?"disabled":""}>`):""}
  ${row("Instrument Connectivity",`<label class="iu-chk"><input type="checkbox" id="iu_conn" ${it.conn?"checked":""} ${ro?"disabled":""}></label>`)}
  ${isIns?row("Instrument Start Usage",cu("iu_s",it.s),1)+row("Instrument End Usage",cu("iu_e",it.e),1):row(isMed?"Quantity Consumed (plates)":"Quantity Consumed",`<input type="number" min="0" step="any" class="i" id="iu_qty" value="${esc(it.qty??"")}" placeholder="Enter Quantity Consumed." ${ro?"disabled":""}>`,1)+row("Consumed On",dpk("iu_on","",it.on||today,""),1)}
  ${row("Consumed By",usel("iu_by",it.by||ME))}
  <div class="f iu-f iu-top rq"><label>Consumed For</label><div class="iu-ctrl"><div class="iu-for">${INV_FOR.map(x=>`<label><input type="radio" name="iu_for" value="${x}" ${cFor==x?"checked":""} ${ro?"disabled":""}><span>${x}</span></label>`).join("")}</div></div></div>
  ${row("Schedule ID",`<input class="i" readonly value="${esc(s.sch||"--")}">`)}
  ${row("A.R. No. (Sample ID)",`<input class="i" readonly value="${esc(s.ar||"--")}">`)}
 </div>`;
 const ov=document.createElement("div");ov.className="ov iu-ov";
 ov.innerHTML=`<div class="md iu-md"><h3>InventoryUsage</h3><div class="bd iu-bd">${body}</div><div class="ft iu-ft"><button type="button" class="btn g" id="iu_cn">Cancel</button>${ro?"":`<button type="button" class="btn" id="iu_sv">Submit</button>`}</div></div>`;
 document.body.append(ov);
 if(ro){const by=ov.querySelector("#iu_by");if(by)by.disabled=true;const d=ov.querySelector("#iu_on");if(d)d.disabled=true}
 const close=()=>ov.remove();
 ov.querySelector("#iu_cn").onclick=close;
 ov.querySelectorAll("[data-iucu]").forEach(b=>b.onclick=()=>{const inp=ov.querySelector("#"+b.dataset.iucu);inp.value=nowLocal();clearFieldErr(inp)});
 const nm=ov.querySelector("#iu_name");
 if(nm&&isMed)nm.onchange=()=>{const v=nm.value;ov.querySelector("#iu_prep").value=v?"MPR-"+v.slice(3):"";ov.querySelector("#iu_inw").value=v?"INW-"+v:""};
 if(nm&&isIns)nm.onchange=()=>{const v=nm.value,m=INSTR.find(x=>x.id==v);ov.querySelector("#iu_cal").value=m?m.cal:"";ov.querySelector("#iu_itype").value=insTypeOf(v)};
 const sv=ov.querySelector("#iu_sv");
 if(sv)sv.onclick=()=>{
  clearFErrs(ov);let ok=true;
  const nEl=ov.querySelector("#iu_name"),v=nEl.value;
  if(!v){setFErr(nEl,"Please select "+meta.t+" Name.");ok=false}
  if(isIns){
   const sEl=ov.querySelector("#iu_s"),eEl=ov.querySelector("#iu_e");
   if(!sEl.value){setFErr(sEl,"Please enter Instrument Start Usage.");ok=false}
   if(!eEl.value){setFErr(eEl,"Please enter Instrument End Usage.");ok=false}
   else if(sEl.value&&eEl.value<sEl.value){setFErr(eEl,"Instrument End Usage cannot be before Start Usage.");ok=false}
  }else{
   const qEl=ov.querySelector("#iu_qty"),qv=qEl.value.trim();
   if(qv===""||isNaN(+qv)||+qv<=0){setFErr(qEl,"Please enter a valid Quantity Consumed.");ok=false}
   const oEl=ov.querySelector("#iu_on");if(!dget(oEl)){setFErr(oEl,"Please select Consumed On date.");ok=false}
  }
  const forEl=ov.querySelector('input[name="iu_for"]:checked');
  if(!forEl){setFErr(ov.querySelector(".iu-for"),"Please select Consumed For.");ok=false}
  if(!ok){focusFirstErr(ov);return}
  const next=Object.assign({},it,{
   cat:(ov.querySelector('input[name="iu_cat"]:checked')||{}).value||"New",
   conn:!!ov.querySelector("#iu_conn").checked,
   by:ov.querySelector("#iu_by").value||ME,
   uf:forEl.value,
   usg:it.usg||(meta.p+p4(++seq.usg)),
   submitted:true,
   subAt:fmt()
  });
  if(isMed){next.b=v;next.prep=ov.querySelector("#iu_prep").value;next.inw=ov.querySelector("#iu_inw").value;next.qty=ov.querySelector("#iu_qty").value.trim();next.on=dget(ov.querySelector("#iu_on"))}
  else if(isIns){next.n=v;next.cal=ov.querySelector("#iu_cal").value;next.ref=ov.querySelector("#iu_ref").value.trim();next.s=ov.querySelector("#iu_s").value;next.e=ov.querySelector("#iu_e").value;next.lk=1}
  else{next.name=v;next.nameLbl=(items.find(x=>x.v==v)||{}).l||v;next.inw=ov.querySelector("#iu_inw").value;next.iss=ov.querySelector("#iu_iss").value;next.qty=ov.querySelector("#iu_qty").value.trim();next.on=dget(ov.querySelector("#iu_on"))}
  onSave(next);close()
 };
}

const fmtUp=(d=new Date())=>fmt(d).replace(/-([A-Za-z]{3})-/,(m,x)=>"-"+x.toUpperCase()+"-");
const upMon=v=>v?String(v).replace(/-([A-Za-z]{3})-/,(m,x)=>"-"+x.toUpperCase()+"-"):"--";
const dsFieldId=k=>{const m=/^(sam|inc|col)(\d+)$/.exec(String(k||""));if(!m)return String(k||"--");return({sam:"B",inc:"C",col:"D"}[m[1]]||m[1].toUpperCase())+"."+(+m[2]+1)};
const ensureDsAudit=(s,ds)=>{
 ds.audit=ds.audit||[];
 if(!ds.audit.length&&ds.rec){
  const T=dsTpl(s),by=s.rdBy||(s.sm&&s.sm.by)||s.by||ME,on=upMon((ds.log&&ds.log[0]&&ds.log[0].t)||s.logOn||fmtUp());
  ["sam","inc","col"].forEach(ph=>(T.steps[ph]||[]).forEach((r,i)=>{const v=ds.rec[ph+i];if(v!=null&&String(v).trim()!=="")ds.audit.push({fid:dsFieldId(ph+i),oldV:"--",newV:String(v),reason:"--",by,on})}));
 }
 return ds.audit;
};
const invAuditDiff=(ds,prev,next,reason)=>{
 ds.audit=ds.audit||[];
 const fields=next.t=="ins"?[["n","Instrument"],["ref","Ref Report ID"],["uf","Consumed For"],["s","Start Usage"],["e","End Usage"],["cat","Category"]]
  :next.t=="med"?[["b","Media Name"],["prep","Prep ID"],["inw","Inward ID"],["qty","Qty Consumed"],["on","Consumed On"],["uf","Consumed For"],["cat","Category"]]
  :[["name","Name"],["inw","Inward ID"],["iss","Issuance ID"],["qty","Qty Consumed"],["on","Consumed On"],["uf","Consumed For"],["cat","Category"]];
 const on=fmtUp(),isNew=!prev||!prev.submitted;
 fields.forEach(([k,lbl])=>{
  const ov=prev&&prev[k]!=null?String(prev[k]).trim():"",nv=next[k]!=null?String(next[k]).trim():"";
  if(ov!==nv&&(nv!==""||ov!==""))ds.audit.push({fid:next.id+" · "+lbl,oldV:ov===""||isNew?"--":ov,newV:nv===""?"--":nv,reason:isNew||ov===""?"--":(reason||"Updated"),by:ME,on});
 });
};
const eventLogRows=(s,ds)=>{
 const rows=[];
 if(s.sm&&s.sm.by&&s.sm.start)rows.push({ev:"Sampled By",sig:"--",nm:s.sm.by,dt:upMon(fT(s.sm.aend||s.sm.start)),dec:"Submitted",com:s.sm.rem||"Sampling Completed"});
 if(s.inc&&s.inc.by&&s.inc.start&&!s.inc.skipped)rows.push({ev:"Incubated By",sig:"--",nm:s.inc.by,dt:upMon(fT(s.inc.aend||s.inc.start)),dec:"Submitted",com:"Incubation Completed"});
 if(s.rdBy)rows.push({ev:"Submitted By",sig:"--",nm:s.rdBy,dt:upMon(s.logOn||(s.cn&&s.cn.at?fT(s.cn.at):"")),dec:"Submitted",com:"Submitted By Analyst"});
 else if(s.cn&&s.cn.by)rows.push({ev:"Submitted By",sig:"--",nm:s.cn.by,dt:upMon(s.cn.at?fT(s.cn.at):""),dec:"Submitted",com:"Submitted By Analyst"});
 if(s.valBy)rows.push({ev:"Reviewed by",sig:"--",nm:s.valBy,dt:upMon(s.valOn||""),dec:"Approved",com:"Approved"});
 if(s.appBy)rows.push({ev:"Approved By",sig:"--",nm:s.appBy,dt:upMon(s.appOn||""),dec:"Approved",com:"Approved"});
 (ds.log||[]).forEach(r=>{
  const a=String(r.a||""),dec=a==="Printed"?"Printed":/submitted/i.test(a)?"Submitted":/modified/i.test(a)?"Modified":"Saved";
  const ev=a==="Printed"?"Printed By":/usage/i.test(a)?"Inventory Updated":/modified/i.test(a)?"Modified By":"Saved By";
  rows.push({ev,sig:"--",nm:r.u||"--",dt:upMon(r.t||""),dec,com:a||"--"});
 });
 return rows;
};

function openDS(s,edit){
 applyTpl(s);
 if(edit&&SENT.includes(s.stage))edit=false; /* once logged and sent to review, the datasheet is locked for everyone downstream */
 const CP=S2P[s.stage]||"col",CI=PHI[CP],isLK=q=>!!(q.lk||q.src||(PHI[q.ph||"sam"]<CI&&!(q.req&&!q.ph&&!(q.b||q.n||q.name)))),T=dsTpl(s),ds=ensureDS(s),k=stIdx(s),W=JSON.parse(JSON.stringify(ds.inv||[])),RD=JSON.parse(JSON.stringify(ds.refs||[])),cnt=t=>W.filter(x=>x.t==t).length;
 ensureDsAudit(s,ds);
 const allowSkip=!!(sch(s)&&sch(s).allowSkipDS);
 const sec=(ph,title)=>{const en=edit;if(ph=="inc"&&(!T.steps.inc.length||(s.inc&&s.inc.skipped)))return`<h4 class="dsh">${title}:</h4><div class="ds-note">Not applicable – ${s.inc&&s.inc.skipped?"incubation was skipped"+(s.inc.reason?" ("+esc(s.inc.reason)+")":""):"this method is not incubated"}.</div>`;const sub=ph=="sam"?`Monitoring Method: <span class="ds-ibox">${esc(s.m||"--")}</span> &nbsp;·&nbsp; Sample ID: <span class="ds-ibox">${esc(s.ar||"--")}</span>`:ph=="inc"?`Incubation Record &nbsp;·&nbsp; Sample ID: <span class="ds-ibox">${esc(s.ar||"--")}</span>`:`Collection Record &nbsp;·&nbsp; Sample ID: <span class="ds-ibox">${esc(s.ar||"--")}</span>`;return`<h4 class="dsh">${title}:</h4><table class="dst ds-tbl"><thead><tr><th style="width:56px">Step</th><th>Activity</th><th style="width:36%">Observation / Record</th></tr></thead><tbody><tr class="ds-subrow"><td colspan="3">${sub}${allowSkip&&en?` &nbsp;·&nbsp; <span class="em-tag sk">Skip / N/A enabled</span>`:""}</td></tr>${T.steps[ph].map((r,i)=>`<tr><td>${i+1}.</td><td>${esc(r[0])}</td><td class="ds-valc"><div style="display:flex;align-items:center;gap:4px">${rin(r[1],ph+i,ds.rec[ph+i],!en)}${en&&(allowSkip||r[1]=="tx")?`<button type="button" class="skip-na" data-skk="${ph+i}" data-skt="${r[1]}" title="Mark this step Not Applicable / Skip">N/A</button>`:""}</div></td></tr>`).join("")}</tbody></table>`};
 const invCard=(it,i)=>{
  const meta=invMeta(it.t),subm=isInvSubmitted(it),LK=isLK(it),cat=it.cat||"New",fDT=v=>v?fT(new Date(v).getTime()):"--";
  let rows="";
  if(it.t=="ins"){
   const nm=(INSTR.find(x=>x.id==it.n)||{}).n;
   rows=`<tr><td class="iu-k">Instrument Usage ID</td><td class="iu-v">${esc(it.usg||"--")}</td><td class="iu-k">Instrument Type</td><td class="iu-v">${esc(insTypeOf(it.n))}</td></tr>
    <tr><td class="iu-k">Instrument Name (ID)</td><td class="iu-v">${esc(nm?nm+"("+it.n+")":it.n||"--")}</td><td class="iu-k">Reference Report ID</td><td class="iu-v">${esc(it.ref||"--")}</td></tr>
    <tr><td class="iu-k">Used For</td><td class="iu-v">${esc(it.uf||"--")}</td><td class="iu-k">Instrument Start Usage</td><td class="iu-v">${esc(fDT(it.s))}</td></tr>
    <tr><td class="iu-k">Instrument End Usage</td><td class="iu-v">${esc(fDT(it.e))}</td><td class="iu-k">A.R. No.</td><td class="iu-v">${esc(s.ar||"--")}</td></tr>`;
  }else if(it.t=="med"){
   const md=MEDIA.find(x=>x.b==it.b);
   rows=`<tr><td class="iu-k">Media Usage ID</td><td class="iu-v">${esc(it.usg||"--")}</td><td class="iu-k">Media Name</td><td class="iu-v">${esc(md?md.b+" · "+md.n:it.b||"--")}</td></tr>
    <tr><td class="iu-k">Media Prep. ID</td><td class="iu-v">${esc(it.prep||"--")}</td><td class="iu-k">Inward ID</td><td class="iu-v">${esc(it.inw||"--")}</td></tr>
    <tr><td class="iu-k">Quantity Consumed (plates)</td><td class="iu-v">${esc(it.qty??"--")}</td><td class="iu-k">Consumed On</td><td class="iu-v">${esc(it.on?D(it.on):"--")}</td></tr>
    <tr><td class="iu-k">Consumed By</td><td class="iu-v">${esc(it.by||"--")}</td><td class="iu-k">A.R. No.</td><td class="iu-v">${esc(s.ar||"--")}</td></tr>`;
  }else{
   rows=`<tr><td class="iu-k">${esc(meta.t)} Usage ID</td><td class="iu-v">${esc(it.usg||"--")}</td><td class="iu-k">Inward ID</td><td class="iu-v">${esc(it.inw||"--")}</td></tr>
    <tr><td class="iu-k">${esc(meta.t)} Name</td><td class="iu-v">${esc(it.nameLbl||it.name||"--")}</td><td class="iu-k">Issuance ID</td><td class="iu-v">${esc(it.iss||"--")}</td></tr>
    <tr><td class="iu-k">Quantity Consumed</td><td class="iu-v">${esc(it.qty??"--")}</td><td class="iu-k">Consumed On</td><td class="iu-v">${esc(it.on?D(it.on):"--")}</td></tr>
    <tr><td class="iu-k">Consumed For</td><td class="iu-v">${esc(it.uf||"--")}</td><td class="iu-k">A.R. No.</td><td class="iu-v">${esc(s.ar||"--")}</td></tr>`;
  }
  return`<div class="iu-card" data-ix="${i}"><div class="iu-hd"><span class="iu-ttl">${esc(meta.t)} (${esc(cat)})</span><span class="iu-col">:</span><button type="button" class="iu-open" data-iuo="${i}" title="${edit?"Open "+esc(meta.t)+" Usage":"View "+esc(meta.t)+" Usage"}">${INV_ICO}</button><span class="iu-st ${subm?"sub":"pend"}">${subm?"Submitted":"Pending Approval"}</span>${edit&&!LK&&!it.req?`<button type="button" class="btn sm rd iu-rm" data-rm="${i}">Remove</button>`:""}</div><table class="iu-tbl"><tbody>${rows}</tbody></table></div>`;
 };
 const invMenu=edit?`<div class="iu-ddw"><button type="button" class="iu-ddbtn" id="iu_ddbtn">Inventories ${ic("cd")}</button><div class="iu-menu" id="iu_menu" hidden>${INV_TYPES.map(x=>`<button type="button" class="iu-mitem" data-addk="${x.k}">${esc(x.m)}</button>`).join("")}</div></div>`:"";
 const body=`<div class="ds-sheet"><div class="dsd ds-paper"><div class="dsprn"></div>
<div class="ds-doc-hd"><div class="ds-doc-title">${esc(T.nm)}:</div><div class="ds-doc-meta"><span>Datasheet ID: <span class="ds-ibox">${esc(T.id)}</span></span><span>Sample ID: <span class="ds-ibox">${esc(s.ar)}</span></span><span>Access: <span class="ds-ibox">${edit?"Editable (audit-trailed)":"Read-only"}</span></span></div><div class="ds-doc-desc">${esc(dsDesc(s))}</div></div>
<h4 class="dsh">A. Details:</h4><table class="dst ds-tbl ds-det"><thead><tr><th style="width:32%">Parameter</th><th style="width:38%">Value</th><th style="width:30%">Reference / Note</th></tr></thead><tbody><tr class="ds-subrow"><td colspan="3">Sampling Point: <span class="ds-ibox">${hierBtn(s,esc(s.loc))}</span> &nbsp;·&nbsp; Grade/ISO: <span class="ds-ibox">${esc(s.g)}</span></td></tr><tr><td>Monitoring Location</td><td class="ds-valc"><span class="ds-box">${lk(PI(s.loc).loc)}</span></td><td>Approved monitoring area</td></tr><tr><td>Monitoring Method</td><td class="ds-valc"><span class="ds-box">${esc(s.m)}</span></td><td>As per schedule</td></tr>${T.det.map(x=>`<tr><td>${esc(x[0])}</td><td class="ds-valc"><span class="ds-box">${esc(x[1])}</span></td><td>Method requirement</td></tr>`).join("")}</tbody></table>
${sec("sam","B. Sampling and exposure procedure")}${sec("inc","C. Incubation procedure")}${sec("col","D. Collection procedure")}
<div class="iu-sec"><div class="iu-sec-hd"><h4 class="dsh iu-h4">Inventory Usage</h4>${invMenu}</div><div id="ds_inv"></div></div>
<h4 class="dsh">Reference Documents:</h4>${edit?`<div class="dsa"><input type="file" id="ds_rf" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.png,.jpg,.jpeg"><span class="sm2">Optional · PDF, Word, Excel, CSV, text or image · up to 5 MB each</span></div>`:""}<div id="ds_refs"></div>
<details class="ds-alog"><summary><span class="ds-alog-t">Results Audit Log <span class="ds-alog-cnt" id="ds_alog_cnt">(0)</span></span><svg class="ds-alog-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary><div class="ds-alog-bd" id="ds_alog"></div></details>
<div class="ds-elog"><h4 class="ds-elog-h">Event Log</h4><div class="ds-elog-wrap" id="ds_log"></div></div></div></div>`;
 const prBtn={t:"Print Datasheet",f:o=>{const pb=o.querySelector(".dsprn");if(pb)pb.textContent="Printed by "+ME+" on "+fmt();ds.log.push({a:"Printed",u:ME,t:fmt()});paintLog();aud("Datasheet","Datasheet "+T.id+" printed for "+s.ar);o.classList.add("pdsx");document.body.classList.add("pds");try{doPrint()}finally{document.body.classList.remove("pds");o.classList.remove("pdsx")}return false}};
 modal("Datasheet – "+esc(T.id)+" ("+esc(dsDesc(s))+") · "+esc(s.ar),(edit?"":`<div class="flow dsro">Read-only view. Every value here was entered during Sampling, Incubation and Sample Logging; nothing can be entered, updated or submitted from this screen.</div>`)+body,edit?[{t:"Save Datasheet",f:o=>{
  clearFErrs(o);let invOk=true;W.forEach((it,ix)=>{if(it.t=="ins"&&it.s&&it.e&&it.e<it.s){setBlkErr(o.querySelector('.iu-card[data-ix="'+ix+'"]'),"Instrument end usage cannot be before start usage.");invOk=false}});if(!invOk){focusFirstErr(o);return false} /* nothing is mandatory while saving – completeness is enforced only when the result is submitted in Sample Logging */
  W.forEach(it=>{if(it.t=="ins"&&it.s)it.lk=1});
  const phLabel=S2P[s.stage]?PHN[S2P[s.stage]]:"Collection",nowA=fmtUp();
  let ch=0;o.querySelectorAll("[data-k]").forEach(x=>{if(x.disabled)return;const prev=ds.rec[x.dataset.k]||"";if(prev!==x.value){ds.audit.push({fid:dsFieldId(x.dataset.k),oldV:prev===""?"--":String(prev),newV:x.value===""?"--":String(x.value),reason:prev===""?"--":"Modified during "+phLabel,by:ME,on:nowA});ds.rec[x.dataset.k]=x.value;ch++}});
  if(JSON.stringify(ds.inv||[])!==JSON.stringify(W)){ds.inv=W;ch++}
  {const oi=(ds.refs||[]).map(r=>r.id),ni=RD.map(r=>r.id);if(JSON.stringify(oi)!==JSON.stringify(ni)){RD.filter(r=>!oi.includes(r.id)).forEach(r=>aud("Datasheet","Reference document "+r.name+" uploaded for "+s.ar));(ds.refs||[]).filter(r=>!ni.includes(r.id)).forEach(r=>aud("Datasheet","Reference document "+r.name+" removed for "+s.ar));ds.refs=RD;ch++}}
  if(!ch){toast("No changes to save");return false}
  ds.v++;ds.log.push({a:(ds.v==1?"Entries saved":"Modified")+" during "+phLabel,u:ME,t:fmt()});trl(s,"Datasheet "+T.id+" "+(ds.v==1?"entries saved":"modified")+" ("+phLabel+")",ME);aud("Datasheet","Datasheet "+T.id+" updated for "+s.ar);toast("Datasheet saved");document.dispatchEvent(new Event("dssaved"));render()}},{t:"Quick Fill Pending",c:"g",f:o=>{
  let filled=0;
  o.querySelectorAll("[data-k]:not(:disabled)").forEach(el=>{if(String(el.value==null?"":el.value).trim()===""){const k=el.dataset.k;const m=/^(sam|inc|col)(\d+)$/.exec(k||"");const tp=m&&T.steps[m[1]]&&T.steps[m[1]][+m[2]]?T.steps[m[1]][+m[2]][1]:"tx";el.value=tp=="ck"?"Done":tp=="tm"?"09:15":tp=="nm"?"32.5":"No abnormality observed";el.classList.remove("miss");filled++}});
  W.forEach(it=>{if(it.t=="med"){if(!String(it.b||"").trim()){it.b="MP-1045";filled++}if(!String(it.qty||"").trim()){it.qty="1";filled++}}else if(it.t=="ins"){if(!String(it.n||"").trim()){it.n="INS-INC-04";filled++}if(!String(it.ref||"").trim()){it.ref="REF-INS-0112";filled++}if(!String(it.uf||"").trim()){it.uf="Sample Analysis";filled++}if(!String(it.s||"").trim()){it.s="08:00";filled++}if(!String(it.e||"").trim()){it.e="12:00";filled++}}else{if(!String(it.name||"").trim()){it.name="Standard Item";filled++}if(!String(it.qty||"").trim()){it.qty="1";filled++}}});
  if(filled){paint();toast("Filled "+filled+" pending field(s) – review and click Save Datasheet.")}else toast("No empty fields left to fill.");
  return false;
 }},prBtn]:[prBtn]);
 widen();const o=lastModal();
 o.addEventListener("click",e=>{const sk=e.target.closest("[data-skk]");if(!sk)return;const inp=o.querySelector(`[data-k="${sk.dataset.skk}"]`);if(!inp||inp.disabled)return;inp.value=sk.dataset.skt=="ck"?"Not Applicable":sk.dataset.skt=="tm"?"00:00":sk.dataset.skt=="nm"?"0":"N/A – Skipped";inp.classList.remove("miss");toast("Marked <b>"+esc(sk.dataset.skt=="ck"?"Not Applicable":"N/A – Skipped")+"</b> – click Save Datasheet to keep.")});
 const paintLog=()=>{const er=eventLogRows(s,ds);o.querySelector("#ds_log").innerHTML=`<table class="ds-elog-tbl"><thead><tr><th>Event</th><th>Digital Signature</th><th>Name</th><th>Date &amp; Time</th><th>Decision</th><th>Comments</th></tr></thead><tbody>${er.map(r=>`<tr><td>${esc(r.ev)}</td><td>${esc(r.sig)}</td><td>${esc(r.nm)}</td><td>${esc(r.dt)}</td><td>${esc(r.dec)}</td><td>${esc(r.com)}</td></tr>`).join("")||`<tr><td colspan="6" class="empty">No events recorded yet</td></tr>`}</tbody></table>`};
 const paintAudit=()=>{const ar=ds.audit||[];const cntEl=o.querySelector("#ds_alog_cnt");if(cntEl)cntEl.textContent="("+ar.length+")";o.querySelector("#ds_alog").innerHTML=`<table class="ds-alog-tbl"><thead><tr><th>Field ID</th><th>Old Value</th><th>New Value</th><th>Reasons for Change</th><th>Submitted By</th><th>Submitted On</th></tr></thead><tbody>${ar.map(r=>`<tr><td>${esc(r.fid)}</td><td>${esc(r.oldV)}</td><td>${esc(r.newV)}</td><td>${esc(r.reason)}</td><td>${esc(r.by)}</td><td>${esc(r.on)}</td></tr>`).join("")||`<tr><td colspan="6" class="empty">No field changes recorded yet</td></tr>`}</tbody></table>`};
 const paint=()=>{o.querySelector("#ds_inv").innerHTML=W.length?W.map(invCard).join(""):`<div class="ds-note">No inventory added.</div>`};
 paint();
 paintLog();
 paintAudit();
 const fsz=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
 const paintRefs=()=>{o.querySelector("#ds_refs").innerHTML=RD.length?`<table class="mini ds-tbl"><thead><tr><th>Reference ID</th><th>Document</th><th>Size</th><th>Uploaded By / On</th><th>Activity</th>${edit?"<th></th>":""}</tr></thead><tbody>${RD.map((r,i)=>`<tr><td>${esc(r.id)}</td><td><a href="${r.data}" download="${esc(r.name)}">${esc(r.name)}</a></td><td>${fsz(r.size)}</td><td>${esc(r.by)} · ${esc(r.at)}</td><td>${esc(PHN[r.ph]||"")}</td>${edit?`<td>${PHI[r.ph]<CI?'<span class="sm2">Locked</span>':`<button type="button" class="btn sm rd" data-rr="${i}">Remove</button>`}</td>`:""}</tr>`).join("")}</tbody></table>`:`<div class="ds-note">No reference documents uploaded.</div>`};
 paintRefs();
 const syncInvNow=(msg)=>{ds.inv=JSON.parse(JSON.stringify(W));ds.v++;ds.log.push({a:msg,u:ME,t:fmt()});aud("Datasheet",msg+" for "+s.ar);paint();paintLog();paintAudit();document.dispatchEvent(new Event("dssaved"));render()};
 o.addEventListener("click",e=>{
  const op=e.target.closest("[data-iuo]");
  if(op){const ix=+op.dataset.iuo,cur=W[ix];if(!cur)return;openInvUsageModal(s,cur,!edit,next=>{if(!next.ph)next.ph=CP;invAuditDiff(ds,cur,next,"Modified in Inventory Usage");W[ix]=next;syncInvNow(invMeta(next.t).t+" usage submitted ["+next.id+"]");toast(invMeta(next.t).t+" usage submitted.")});return}
  const dd=o.querySelector("#iu_menu");
  if(dd&&!dd.hidden&&!e.target.closest(".iu-ddw"))dd.hidden=true;
 });
 if(!edit)return;
 const ddb=o.querySelector("#iu_ddbtn"),ddm=o.querySelector("#iu_menu");
 if(ddb&&ddm){
  ddb.onclick=e=>{e.stopPropagation();ddm.hidden=!ddm.hidden};
  ddm.querySelectorAll("[data-addk]").forEach(btn=>btn.onclick=()=>{
   ddm.hidden=true;
   const t=btn.dataset.addk,pfx=invMeta(t).t.split(/[\s/]/)[0].slice(0,3).toUpperCase();
   const draft=t=="med"?{t,ph:CP,id:"EM/MED/"+(cnt("med")+1),b:"",prep:"",inw:"",usg:"",qty:"1",cat:"New",uf:"Sample Analysis",on:TODAY}
    :t=="ins"?{t,ph:CP,id:"EM/INS/"+(cnt("ins")+1),n:"",cal:"",usg:"",ref:"",uf:"Sample Analysis",s:"",e:"",cat:"New"}
    :{t,ph:CP,id:"EM/"+pfx+"/"+(cnt(t)+1),name:"",nameLbl:"",inw:"",iss:"",usg:"",qty:"",on:TODAY,uf:"Sample Analysis",cat:"New"};
   openInvUsageModal(s,draft,false,next=>{invAuditDiff(ds,null,next,"");W.push(next);syncInvNow(invMeta(t).t+" usage added & submitted ["+next.id+"]");toast(invMeta(t).t+" usage added and submitted.")});
  });
 }
 o.querySelector("#ds_rf").onchange=e=>{[...e.target.files].forEach(f=>{const ext=(f.name.split(".").pop()||"").toLowerCase();if(!["pdf","doc","docx","xls","xlsx","csv","txt","png","jpg","jpeg"].includes(ext))return toast(f.name+" – file type not allowed");if(f.size>5*1048576)return toast(f.name+" – exceeds 5 MB");const rd=new FileReader();rd.onload=()=>{seq.ref=(seq.ref||0)+1;RD.push({id:"REF-"+p4(seq.ref),name:f.name,size:f.size,data:rd.result,by:ME,at:fmt(),ph:CP});paintRefs()};rd.readAsDataURL(f)});e.target.value=""};
 o.addEventListener("click",e=>{const r=e.target.closest("[data-rr]");if(!r)return;const q=RD[+r.dataset.rr];if(q&&!(PHI[q.ph]<CI)){RD.splice(+r.dataset.rr,1);paintRefs()}else toast("Documents uploaded in an earlier activity cannot be removed")});
 /* highlight every entry field that is still empty (same fields the submit check looks at) */
 const mark=()=>{o.querySelectorAll("[data-k]:not(:disabled)").forEach(x=>x.classList.toggle("miss",!String(x.value==null?"":x.value).trim()))};mark();["input","change","click"].forEach(ev=>o.addEventListener(ev,()=>setTimeout(mark,0)));
 o.addEventListener("click",e=>{const r=e.target.closest("[data-rm]");if(r){const q=W[+r.dataset.rm];if(q&&(isLK(q)||q.req)){toast("Inventory submitted in Sampling / Incubation or already started cannot be removed");return}W.splice(+r.dataset.rm,1);paint()}});
}
SA.ds=s=>openDS(s,dsEdit(s));

/* ---------- shared detail pieces ---------- */
const pfOf=lim=>lim=="Action Limit"?"Fail":lim=="Alert Limit"?"Under Alert Limit":"Pass";
const actTbl=(s,lean)=>{const r=[["sam","Sampling",s.sm,"Exposure"],["inc","Incubation",s.inc,"Incubation"],["col","Collection",s.cn,""]].filter(z=>!(z[0]=="inc"&&s.inc&&s.inc.skipped));
 return`<table class="mini"><thead><tr><th>Activity</th><th>Start</th><th>End</th><th>Total</th><th>Done By</th><th>Details</th></tr></thead><tbody>${r.map(([ph,n,x])=>{x=x||{};const nStg=ph=="inc"&&x.stages&&x.stages.length>1?x.stages.length:0;return`<tr><td><b>${n}</b>${ph=="inc"&&x.skipped?`<br><span class="sm2">Skipped – ${esc(x.reason||"")}</span>`:""}${ph=="inc"&&nStg?`<br><span class="sm2">${nStg} stages (${x.stages.map(sg=>esc(sg.temp||sg.id)).join(" → ")})</span>`:""}${ph=="inc"&&x.paused?`<br><span class="inc-pzb">Paused</span>`:""}${ph=="col"&&x.voided?`<br><span class="st Voided">Voided</span> <span class="sm2">${esc(x.rem||"")}</span>`:""}${lean&&ph=="inc"&&x.id?`<br><span class="sm2">${esc(x.id+" · "+(x.shelf||"")+" · "+(x.temp||""))}</span>`:""}</td><td>${ph=="col"?"--":x.start?esc(fT(x.start)):"--"}</td><td>${ph=="col"?(x.at?esc(fT(x.at)):"--"):x.aend?esc(fT(x.aend)):"--"}</td><td>${ph=="col"?"--":x.aend?dur(ph=="inc"?incTotalElapsed(x):(x.aend-x.start)):"--"}${x.early?`<br><span class="sm2">Ended early: ${esc(x.early)}</span>`:""}</td><td>${esc(x.by||"--")}</td><td>${ph=="inc"&&x.skipped?"--":`<button class="btn sm g" data-v="${ph}">View</button>`}</td></tr>`}).join("")}</tbody></table>`};
const wireWS=(o,s)=>{wireStepper(o,s,"",false,true);o.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>openAct(s,b.dataset.v,true));const d=o.querySelector("[data-wsds]");if(d)d.onclick=()=>openDS(s,false)};
const openResampleModal=parent=>{
 if(!parent)return;
 const defWhy=parent.stage=="Voided"?"Re-sample for voided sample "+parent.ar+(parent.voidReason?" ("+parent.voidReason+")":""):parent.pf=="Fail"?"Re-sample / Retest for Action Limit excursion on "+parent.ar:"Re-sample triggered from "+parent.ar;
 const sugId="RS-"+String(parent.ar||"SMP").replace(/[^A-Za-z0-9]/g,"").slice(-8)+"-"+((parent.resamples||[]).length+1);
 modal("Trigger Linked Re-Sample – "+esc(parent.ar),
  `<div class="note-a" style="background:#f0f9ff;border-color:#bae6fd;color:#0c4a6e">Creates a linked <b>Unscheduled Monitoring</b> cycle for <b>${esc(parent.loc.split("/").pop())}</b> (${esc(PI(parent.loc).loc)}) · <b>${esc(parent.m)}</b>. Parent sample <b>${esc(parent.ar)}</b> remains unchanged and linked for audit traceability.</div>`
  +fld("Re-Sample ID",`<div style="display:flex;align-items:center;gap:6px"><b>${UNP}</b><input class="i" id="rs_id" maxlength="30" value="${esc(sugId)}"></div>`).replace('class="f"','class="f rq"')
  +fld("Reason / Justification",ta("rs_why","",defWhy)).replace('class="f"','class="f rq"')
  +`<div class="row2">${fld("Due Date",dpk("rs_due","",TODAY,TODAY)).replace('class="f"','class="f rq"')}${fld("Monitoring In-charge",usel("rs_ic",ME)).replace('class="f"','class="f rq"')}</div>`
  +fld("Batch / Lot / Campaign ID",`<input class="i" id="rs_bt" value="${esc(parent.batch||"")}" placeholder="Optional – carried from parent sample">`),
  [{t:"Create Linked Re-Sample",pre:m=>{clearFErrs(m);const idEl=m.querySelector("#rs_id"),wEl=m.querySelector("#rs_why"),dEl=m.querySelector("#rs_due"),iEl=m.querySelector("#rs_ic"),raw=idEl.value.trim();let ok=true;if(!raw||!/^[A-Za-z0-9._-]+$/.test(raw)){setFErr(idEl,"Enter a valid ID (letters, numbers, dot, hyphen, underscore).");ok=false}else if(unsUsed(UNP+raw)){setFErr(idEl,UNP+raw+" is already used.");ok=false}if(!wEl.value.trim()){setFErr(wEl,"Please enter the reason for re-sampling.");ok=false}if(!dget(dEl)){setFErr(dEl,"Please select a Due Date.");ok=false}if(!iEl.value){setFErr(iEl,"Please select Monitoring In-charge.");ok=false}if(!ok)focusFirstErr(m);return ok},
    cf:{title:"Electronic Signature – Linked Re-Sample",msg:`Create linked re-sample for <b>${esc(parent.ar)}</b>?<span class="cfs">It will appear under Schedule In Process › ${UNT} and link back to ${esc(parent.ar)}.</span>`},
    f:m=>{
     const raw=m.querySelector("#rs_id").value.trim(),why=m.querySelector("#rs_why").value.trim(),due=dget(m.querySelector("#rs_due")),inch=m.querySelector("#rs_ic").value,bt=m.querySelector("#rs_bt").value.trim();
     if(!raw||!/^[A-Za-z0-9._-]+$/.test(raw)||unsUsed(UNP+raw)||!why||!due||!inch)return false;
     const id=UNP+raw,sc={id,name:"Re-Sample of "+parent.ar,purpose:why,uns:true,parentAr:parent.ar,batch:bt,fn:0,fu:"Days",freq:"One-time",tol:0,locs:[parent.loc],items:[{loc:parent.loc,m:parent.m,due,end:"",nxt:""}],next:due,st:"Active",reason:"",c:fmt()};
     db.scheds.push(sc);
     const before=db.samples.length;
     mkSample(sc,{id:parent.loc,g:parent.g,m:parent.m},due,"");
     const ns=db.samples[before];
     if(ns){
      ns.parentAr=parent.ar;ns.parentSch=parent.sch;if(bt)ns.batch=bt;
      parent.resamples=parent.resamples||[];parent.resamples.push(ns.ar||id);
      trl(ns,"Linked re-sample created from parent sample "+parent.ar+" ("+why+")",ME);
      trl(parent,"Linked re-sample triggered: "+id+(ns.ar?" ("+ns.ar+")":""),ME);
     }
     db.incharge[id+"|"+due+"|"+PI(parent.loc).loc]=inch;
     aud("Re-Sample","Linked re-sample "+id+" created from "+parent.ar+" – "+why);
     toast("Linked re-sample <b>"+esc(id)+"</b> created under Unscheduled Monitoring.");
     render();
    }}]);
 const o=lastModal(),wEl=o&&o.querySelector("#rs_why");if(wEl)wEl.value=defWhy;
};
document.addEventListener("click",e=>{
 const rb=e.target.closest("[data-rsmp]");
 if(rb){const s=db.samples.find(x=>x.ar==rb.dataset.rsmp);if(s)openResampleModal(s);return}
 const ro=e.target.closest("[data-rsopen]");
 if(ro){const key=ro.dataset.rsopen,s=db.samples.find(x=>x.ar==key||x.sch==key);if(s){SA.view(s)}else{const c=cycles().find(z=>z.id==key);if(c)cycDetail(c)}return}
});
const rsLinksHtml=s=>{
 const p=s.parentAr?`<span class="em-tag rs">Re-sample of <button type="button" class="lnk-btn" data-rsopen="${esc(s.parentAr)}">${esc(s.parentAr)}</button></span>`:"";
 const ch=(s.resamples&&s.resamples.length)?s.resamples.map(id=>`<span class="em-tag rs">Re-sample: <button type="button" class="lnk-btn" data-rsopen="${esc(id)}">${esc(id)}</button></span>`).join(" "):"";
 return [p,ch].filter(Boolean).join(" ");
};
const holdFlags=s=>{
 const sc=sch(s)||{},now=Date.now(),out={pre:null,post:null};
 if(sc.htPre!=null&&sc.htPre>0&&s.sm&&s.sm.aend&&!(s.inc&&s.inc.skipped)){
  const t1=(s.inc&&s.inc.start)||now,hrs=(t1-s.sm.aend)/H1;
  if(hrs>sc.htPre)out.pre={hrs,lim:sc.htPre,txt:hrs.toFixed(1)+" h delay"};
 }
 const ie=s.inc&&!s.inc.skipped?incEnd(s):0;
 if(sc.htPost!=null&&sc.htPost>0&&ie){
  const t2=s.logAt||now,hrs=(t2-ie)/H1;
  if(hrs>sc.htPost)out.post={hrs,lim:sc.htPost,txt:hrs.toFixed(1)+" h delay"};
 }
 return out;
};
const holdTagsHtml=s=>{const h=holdFlags(s);return[h.pre?`<span class="em-tag ht" title="Pre-incubation hold time exceeded (limit ${esc(h.pre.lim)} h)">Pre-Inc Hold ${esc(h.pre.hrs.toFixed(1))}h</span>`:"",h.post?`<span class="em-tag ht" title="Post-incubation hold time exceeded (limit ${esc(h.post.lim)} h)">Post-Inc Hold ${esc(h.post.hrs.toFixed(1))}h</span>`:""].filter(Boolean).join(" ")};
const inf=(s,lean)=>{const i=s.inc,m=s.sm,bt=s.batch||(sch(s)&&sch(s).batch)||"",ht=holdTagsHtml(s),DUP=["Exposure Location","Exposure","Collected","Incubation"];return kv(([["Sample ID",`<b>${esc(s.ar)}</b>`+(s.isNC?` <span class="em-tag nc">Negative Control</span>`:"")+(bt?` <span class="em-tag bt">Batch: ${esc(bt)}</span>`:"")+(ht?" "+ht:"")+(rsLinksHtml(s)?" "+rsLinksHtml(s):"")],["Schedule",esc(s.sch)+" · Due "+D(s.due)],["Sampling Point",hierBtn(s,esc(s.loc))],["Monitoring Method",esc(s.m)],["Datasheet",`<b>${esc(dsId(s))}</b><span class="sm2" style="display:block">${esc(dsDesc(s))}</span>`],["Sampling State",sstc(s)||"--"],["Grade/ISO",esc(s.g)],["Exposure Location",m&&m.loc?esc(m.loc):"--"],["Exposure",m&&m.start?esc(fT(m.start))+(m.aend?" → "+esc(fT(m.aend))+" · "+dur(m.aend-m.start):" (running)"):"--"],["Collected",s.stage=="Voided"?`<b>Voided</b> – ${esc(s.voidReason||"--")}`:s.on?esc(s.on+(s.ctime?" "+s.ctime:"")+" · "+(s.by||"")):"--"],["Media Batch",s.media?esc(s.media):"--"],["Env. Temp / Humidity",s.temp!=null||s.hum!=null?esc((s.temp??"--")+" / "+(s.hum??"--")):"--"],["Incubation",i&&i.skipped?"Skipped – "+esc(i.reason||""):i&&i.stages&&i.stages.length>1?i.stages.map(sg=>`Stage ${sg.num}: ${esc(sg.id||"--")} (${esc(sg.temp||"--")}) · ${sg.status}${sg.start?" · "+dur(incElapsed(sg)):""}`).join("<br>"):i&&i.id?esc(i.id+" · "+(i.shelf||"")+" · "+(i.temp||""))+"<br>"+fT(i.start)+(i.aend?" → "+fT(i.aend):i.paused?" (paused)":""):"--"]].concat(s.val!=null?[["Result",resVal(esc(s.val+(s.u?" "+s.u:"")),s.pf||pfOf(s.lim))],["Result Status",resStat(s.pf||pfOf(s.lim))],["Limit Status",sp(s.lim||"Within Limit")],["Limits",limInfo(s).txt]]:[]).concat(s.valBy?[["Validated By / On",esc(s.valBy+" · "+(s.valOn||""))]]:[]).concat(s.oos?[["Deviation",`<b>${esc(s.oos.dev)}</b> · ${esc(s.oos.st)}`]]:[])).filter(r=>!lean||!(DUP.includes(r[0])||(lean==2&&r[0]=="Monitoring Method"))))};
const trailBox=s=>`<details class="atg"><summary><span>Audit Trail <span class="sm2">(${(s.trail||[]).length})</span></span><svg class="ic atc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>${trailTbl(s)}</details>`;
const trailTbl=s=>`<table class="mini"><thead><tr><th>Action</th><th>User</th><th>Date / Time</th></tr></thead><tbody>${(s.trail||[]).map(r=>`<tr><td>${esc(r.a)}</td><td>${esc(r.u)}</td><td>${esc(r.t)}</td></tr>`).join("")||`<tr><td colspan="3" class="empty">No events</td></tr>`}</tbody></table>`;
SA.view=s=>{const canRS=s.stage=="Voided"||s.pf=="Fail"||s.oos;modal("Sample "+esc(s.ar)+" – "+esc(stLabel(s)),stepper(s)+inf(s,1)+`<h4 style="margin:10px 0 4px">Activity Details <span class="sm2">(view only)</span></h4>`+actTbl(s,1)+`<div class="wsl"><button class="btn o" data-wsds="1">${ic("clip")} View Datasheet (${esc(dsId(s))})</button><span class="ds-inl">${esc(dsName(s))}</span>${canRS?`<button class="btn sm o" type="button" data-rsmp="${esc(s.ar)}" style="margin-left:auto">Trigger Re-Sample</button>`:""}</div>`,[]);widen();wireWS(lastModal(),s)};

/* ---------- Sample Logging: result entry with Calculate → Pass / Fail ---------- */
/* datasheet completeness: every step of B/C/D and every added inventory entry must be filled */
const dsMissing=s=>{applyTpl(s);const T=dsTpl(s),ds=ensureDS(s),m=[],emp=v=>String(v==null?"":v).trim()==="";
 [["sam","B. Sampling"],["inc","C. Incubation"],["col","D. Collection"]].forEach(([ph,n])=>(ph=="inc"&&s.inc&&s.inc.skipped?[]:T.steps[ph]).forEach((r,i)=>{if(emp(ds.rec[ph+i]))m.push(n+" – step "+(i+1))}));
 (ds.inv||[]).forEach(it=>{if(it.t=="med"){const n="Media Management ["+it.id+"]";if(emp(it.b))m.push(n+" – media name");if(emp(it.qty))m.push(n+" – usage quantity")}
  else if(it.t=="ins"){const n="Instrument Management ["+it.id+"]";if(emp(it.n))m.push(n+" – instrument");if(emp(it.ref))m.push(n+" – reference report ID");if(emp(it.uf))m.push(n+" – used for");if(emp(it.s))m.push(n+" – start usage");if(emp(it.e))m.push(n+" – end usage")}
  else{const n=invMeta(it.t).t+" ["+it.id+"]";if(emp(it.name))m.push(n+" – name");if(emp(it.qty))m.push(n+" – quantity consumed")}});return m};
SA.log=s=>{const QD=mdef(s).pass?mdef(s):null,u=QD?"":(muom(s)||IN().u);let calc=null;
 const readV=o=>{const tz=o.querySelector("#lg_tntc");if(tz&&tz.checked)return{raw:"TNTC",val:"TNTC",isT:1,u:""};const v=o.querySelector("#lgv").value;return{raw:v,val:QD?v:+v,isT:0,u}};
 const chk=o=>{
  clearFErrs(o);let ok=true;
  const vEl=o.querySelector("#lgv"),rv=readV(o);
  if(!rv.isT&&(rv.raw===""||(!QD&&(isNaN(+rv.raw)||+rv.raw<0)))){setFErr(vEl,"Please enter a valid Result or mark TNTC.");ok=false}
  else if(!calc||calc.v!==rv.val){setFErr(vEl,"Please click Calculate to evaluate the result against the limits.");ok=false}
  const m=dsMissing(s);if(m.length){setBlkErr(o.querySelector("#lgds"),"Datasheet incomplete – "+m.length+" field(s) pending (first: "+m[0]+").");ok=false}
  if(!ok)focusFirstErr(o);
  return ok;
 };
 modal("Enter Result – "+esc(s.ar),stepper(s)+inf(s,2)+`<h4 style="margin:8px 0 4px">Activity Details <span class="sm2">(view only)</span></h4>`+actTbl(s,1)
  +(s.rej?`<div class="note-a">Re-log requested by reviewer: ${esc(s.rej)}</div>`:"")
  +`<h4 style="margin:16px 0 8px">${esc(s.m)} – Result Entry</h4><div class="sm2" style="margin-bottom:8px">Limits: <b>${limInfo(s).txt}</b></div><div class="rlr">${fld(QD?"Result":"Result ("+esc(u)+")",QD?`<select class="i" id="lgv"><option value="">Select result</option>${[...QD.pass,...QD.fail].map(x=>`<option>${esc(x)}</option>`).join("")}</select>`:`<input type="number" min="0" step="1" class="i" id="lgv" placeholder="Enter result">`).replace('class="f"','class="f rq"')}${QD?"":`<label class="tntc-ck" title="Too Numerous To Count – automatically flagged as Action Limit"><input type="checkbox" id="lg_tntc"> TNTC</label>`}<button type="button" class="btn" id="lgcalc">Calculate</button><button type="button" class="btn o" id="lgdse">${ic("clip")} Enter / Update Datasheet (${esc(dsId(s))})</button></div><div id="lgres"></div><div id="lgds" style="margin-top:10px"></div>`,
 [{t:"Submit Result",pre:chk,cf:{msg:`Submit the result for <b>${esc(s.ar)}</b> (${esc(s.m)})?<span class="cfs">The sample leaves Sample Logging and moves to Review / Approval under schedule ${esc(s.sch)}.</span>`},f:o=>{if(!chk(o))return false;
  const ru=isTNTC(calc.v)?"":u;
  s.val=calc.v;s.u=ru;s.rdBy=ME;s.lim=calc.lim;s.pf=calc.pf;delete s.rej;delete s.valBy;delete s.valOn;delete s.invReason;s.stage="Validated";s.logOn=fmt();s.logAt=Date.now();
  trl(s,"Result entered: "+s.val+(ru?" "+ru:"")+" – "+s.pf+" ("+s.lim+")",ME);trl(s,"Submitted to Review / Approval – schedule "+s.sch+" · sample "+s.ar,ME);aud("Result","Result "+s.val+(ru?" "+ru:"")+" entered for "+s.ar+" – "+s.pf+" ("+s.lim+")");
  if(s.pf=="Fail")toast("FAIL – action limit crossed – sent to Review / Approval; raise a deviation there");
  else toast("Result submitted – "+s.pf+" – sent to Review / Approval");render()}}]);
 widen();const o=lastModal();wireWS(o,s);
 const inp=o.querySelector("#lgv"),tntc=o.querySelector("#lg_tntc"),res=o.querySelector("#lgres"),sub=o.querySelector(".ft .btn");sub.disabled=true;
 const resetCalc=()=>{calc=null;sub.disabled=true;res.innerHTML="";clearFieldErr(inp)};
 const paintDs=()=>{const m=dsMissing(s),dsH=`<b>${esc(dsId(s))}</b> <span class="sm2">(${esc(dsDesc(s))})</span> · `,dsBox=o.querySelector("#lgds");if(!m.length){dsBox.classList.remove("ferr-blk");const er=dsBox.querySelector(":scope>.ferr");if(er)er.remove()}dsBox.innerHTML=m.length?`<div class="note-a">${dsH}<b>Datasheet incomplete</b> – ${m.length} field(s) pending – the result cannot be submitted until every datasheet field is filled.<ul class="dsmiss">${m.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:`<div class="note-g">${dsH}<b>Datasheet complete</b> – all entry fields are filled.</div>`};
 const onDs=()=>{if(!o.isConnected){document.removeEventListener("dssaved",onDs);return}paintDs()};document.addEventListener("dssaved",onDs);paintDs();
 inp.oninput=inp.onchange=resetCalc;
 if(tntc)tntc.onchange=()=>{inp.disabled=tntc.checked;if(tntc.checked){inp.value=""}resetCalc()};
 o.querySelector("#lgcalc").onclick=()=>{clearFieldErr(inp);const rv=readV(o);if(!rv.isT&&(rv.raw===""||(!QD&&(isNaN(+rv.raw)||+rv.raw<0)))){setFErr(inp,"Please enter a valid Result or check TNTC to calculate.");focusFirstErr(o);return}
  const lim=limEval(s,rv.val),pf=pfOf(lim),cl=pf=="Pass"?"pass":pf=="Fail"?"fail":"alert",msg=rv.isT?"Too Numerous To Count (TNTC) automatically exceeds the Action Limit – a deviation can be raised from Review / Approval.":pf=="Pass"?(QD?"Result matches the pass parameter.":"Within the alert and action limits."):pf=="Fail"?(QD?"Result matches a fail parameter":"Action limit crossed")+" – a deviation can be raised from Review / Approval.":"Alert limit exceeded – action limit not crossed. The result goes to review flagged as under alert limit.";
  calc={v:rv.val,lim,pf};sub.disabled=false;res.innerHTML=`<div class="cres ${cl}"><div class="vd">${pf.toUpperCase()}</div><div>Result <b>${esc(rv.val)}${rv.u?" "+esc(rv.u):""}</b> · ${limInfo(s).txt}</div><div class="sm2">${msg}</div></div>`};
 o.querySelector("#lgdse").onclick=()=>openDS(s,true)};
ACT.log=SA.log;ACT.view=SA.view;

/* ---------- Sample Logging list ---------- */
const inch=s=>db.incharge[s.sch+"|"+s.due+"|"+PI(s.loc).loc];
const aKey=s=>s.stage=="Collected"?"Pending Logging":s.stage=="Analysed"?(s.oos?"OOS Investigation":"Pending Validation"):"Validated";
const locCell=s=>`${esc(PI(s.loc).loc)}<br><span class="sm2">${esc(s.loc.split("/").pop())}</span>`;
const devCell=s=>s.oos?`${esc(s.oos.dev)}<br><span class="sm2">${esc(s.oos.st)}</span>`:"--";
/* ---------- shared schedule-wise tree: Schedule > Monitoring Location > Sampling Point > Method / Sample ID ---------- */
const NYS=["Due","Sampling","Incubation","Collection"],SENT=["Analysed","Validated","Investigation","Approved","COA Generated"];
const sgOpen=(pg,g)=>{const k=pg+"|"+g.c.id+"|"+g.c.due;return{k,op:ui.sgo&&k in ui.sgo?ui.sgo[k]:ui.sgd!=null?ui.sgd:false}};
const selAll=(rows,o,scope,tip)=>{const el=rows.filter(o.sel.ok),k=el.filter(o.sel.on).length;return`<input type="checkbox" class="rsel-all" data-scope="${scope}" title="${tip}" ${el.length?"":"disabled"} ${el.length&&k==el.length?"checked":""} ${k&&k<el.length?"data-ind":""}>`};
const sgCard=(g,o)=>{const{k,op}=sgOpen(o.pg,g),c=g.c,L={};g.rs.forEach(x=>{const l=PI(x.loc).loc;L[l]=L[l]||{};(L[l][x.loc]=L[l][x.loc]||[]).push(x)});const locs=Object.keys(L);
 const head=`<div class="sgc-h${o.hx?" hx":""}${o.cnc?" cnx":""}" data-sg="${k}"><div class="sh-c sh-id">${ic(op?"cd":"cr","chv")}<div>${o.appr||o.pg=="anl"?`<button type="button" class="sid" data-appr="${esc(c.id)}|${c.due}" title="View approval status of ${esc(c.id)}/${c.no}">${esc(c.id)}/${c.no}</button>`:`<b>${esc(c.id)}/${c.no}</b>`}<span>${esc(c.name)}</span></div>${o.appr?`<button type="button" class="ib dsb" data-appr="${esc(c.id)}|${c.due}" title="Approval status / sign-off levels">${ic("cert")}</button>`:""}</div>${o.lean?`<div class="sh-c"><label>Monitoring Locations</label><b>${locs.length}</b></div>`:`<div class="sh-c"><label>Monitoring Locations · ${locs.length}</label><div class="sh-chips">${locs.map(l=>`<span class="lchip" data-lid="${esc(l)}" role="button" tabindex="0" title="View location hierarchy" style="cursor:pointer">${ic("pin")}${esc(l)}</span>`).join("")}</div></div>`}<div class="sh-c"><label>Due Date</label><b>${D(c.due)}</b></div>${o.hx?o.hx(g):""}${o.cnc?o.cnc(g).map(([t,n,c])=>`<div class="sh-c sh-mc"><label>${t}</label><span class="cn mn cn-${c}${n?"":" z"}">${n}</span></div>`).join("")+`<div class="sh-c sh-cn">${o.selHd?o.selHd(g):""}</div>`:`<div class="sh-c sh-cn">${o.chips(g)}${o.selHd?o.selHd(g):""}</div>`}</div>`;
 const body=locs.map(lid=>{const l=db.locs.find(z=>z.id==lid)||{},pts=Object.keys(L[lid]),inch=db.incharge[icKey(c,lid)],la=g.all.filter(x=>PI(x.loc).loc==lid);
  return`<div class="sgl"><div class="sgl-h"><div class="lhd"><div class="lhl">${lk(lid)}${o.lean?"":[l.b,l.dept,l.r].filter(Boolean).map(v=>`<span class="lht">${esc(v)}</span>`).join("")}</div><div class="lhc"><span>${pts.length} sampling point(s)</span>${o.lean||o.pg=="rev"?"":o.lsum(la)}</div>${o.lean?"":`<div class="lhi"><label>Monitoring In-charge</label><b>${inch?esc(icLbl(inch)):"Not assigned"}</b></div>`}</div></div>
<div class="sgw"><table class="sgt2"${o.minw?` style="min-width:${o.minw}px"`:""}><colgroup>${(a=>o.sel?a.slice(0,2).concat([4],a.slice(2)):a)(o.w||[16,8,14].concat(o.cols.map(()=>62/o.cols.length))).map(w=>`<col style="width:${w}%">`).join("")}</colgroup><thead><tr><th>Sampling Point ID</th><th>Grade/ISO</th>${o.sel?`<th class="selh">${selAll(g.rs.filter(z=>PI(z.loc).loc==lid),o,"loc","Select all methods in this location")}</th>`:""}<th>Monitoring Method</th>${o.cols.map(t=>`<th${t=="Datasheet"?` class="dsh2"`:t=="Result Status"?` class="rsh"`:""}>${t}</th>`).join("")}</tr></thead><tbody>${pts.map(p=>{const ms=L[lid][p],pa=g.all.filter(z=>z.loc==p);return ms.map((x,i)=>`<tr><td class="pc">${ic("pin")} ${esc(p.split("/").pop())}${o.lean?"":`<span class="sm2">${esc(p)}</span><span class="sm2">${o.psum(pa)}</span>`}</td><td>${esc(x.g)}</td>${o.sel?`<td class="selc">${o.sel.cb(x)}</td>`:""}<td>${esc(x.m)}</td>${o.tds(x)}</tr>`).join("")}).join("")}</tbody></table></div></div>`}).join("");
 return`<div class="sgc fit ${o.pg?"sg-"+o.pg:""} ${op?"":"cl"}">${head}${body}</div>`};
/* ---------- shared search-by-header + date-range filter for the schedule-wise card pages ---------- */
const SGF=[["Schedule ID",x=>x.sch],["Schedule Name",x=>(db.scheds.find(z=>z.id==x.sch)||{}).name||""],["Monitoring Location",x=>PI(x.loc).loc],["Sampling Point",x=>x.loc.split("/").pop()],["Monitoring Method",x=>x.m],["Grade/ISO",x=>x.g],["Sampling State",x=>stOf(x)],["Sample ID",x=>x.ar||""],["Batch / Campaign ID",x=>x.batch||(sch(x)&&sch(x).batch)||""],["Current Stage",x=>stLabel(x)],["Due Date",x=>D(x.due)]];
const SGD=[{l:"Due Date",f:x=>x.due},{l:"Submitted for Sampling On",f:x=>x.subOn?pD(x.subOn):""},{l:"Exposure Start Time",f:x=>lDay((x.sm||{}).start)},{l:"Incubation Start Time",f:x=>lDay((x.inc||{}).start)},{l:"Collected On",f:x=>lDay(colAt(x))}];
const sgHit=x=>{const q=(ui.q||"").toLowerCase(),fd=ui.f?SGF[ui.f-1]:null;
 if(q&&!(fd?String(fd[1](x)||"").toLowerCase().includes(q):(JSON.stringify(x)+x.sch+((db.scheds.find(z=>z.id==x.sch)||{}).name||"")).toLowerCase().includes(q)))return false;
 return SGD.every((g,i)=>{const R=(ui.d||{})[i];return !R||(!R.f&&!R.t)||[].concat(g.f(x)).some(d=>d&&(!R.f||d>=R.f)&&(!R.t||d<=R.t))})};
const sgSel=()=>`<div class="ss">${ic("sort")}<select id="sfld"><option value="0">Created On</option>${SGF.map((f,i)=>`<option value="${i+1}" ${ui.f==i+1?"selected":""}>${f[0]}</option>`).join("")}</select>${ic("cd","cvd")}</div>`;
const advHtml=dts=>dts&&ui.adv?`<div class="flow" id="advp" style="display:flex;flex-direction:column;gap:10px"><b>Advanced Filter</b>${dts.map((g,i)=>{const R=(ui.d||{})[i]||{},de=(ui.de||{})[i]||"";return`<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span style="min-width:200px"><b>${g.l}</b></span><span>From ${dpk("adf"+i,"",R.f||"")}</span><span>To ${dpk("adt"+i,"",R.t||"")}</span>${de?`<div class="ferr" style="flex:0 0 100%;margin:-4px 0 0 214px">${esc(de)}</div>`:""}</div>`}).join("")}</div>`:"";
const advWire=dts=>{const m=$("#mf");if(m)m.onclick=()=>{ui.adv=!ui.adv;render()};const sf=$("#sfld");if(sf)sf.onchange=()=>{ui.f=+sf.value;render()};
 if(dts&&ui.adv)dts.forEach((g,i)=>{const f=$("#adf"+i),t=$("#adt"+i);[f,t].forEach(el=>el.onchange=()=>{const a=dget(f),b=dget(t);ui.d=ui.d||{};ui.de=ui.de||{};if(a&&b&&a>b){ui.d[i]={f:a,t:""};ui.de[i]="From date cannot be after To date."}else{ui.d[i]={f:a,t:b};delete ui.de[i]}render()})})};
const sgPage=o=>{
 const sgExp=()=>({
  hdrs:["Schedule","Due Date","Location","Sampling Point","Method","Grade/ISO","Sample ID","Status"].concat(o.lastCsv?["Last Sample Logged On"]:[]),
  rows:o.groups.flatMap(g=>g.rs.map(x=>[g.c.id+"/"+g.c.no,D(g.c.due),PI(x.loc).loc,x.loc.split("/").pop(),x.m,x.g,x.ar||"",o.stat(x)].concat(o.lastCsv?[o.lastCsv(g)]:[])))
 });
 $("#pg").innerHTML=`<div class="pt"><h1>${o.title}</h1><div class="pb"><button class="btn o" id="pp">${ic("print")}Print Preview</button><button class="btn o" id="pd">${ic("dl")}Export CSV</button></div></div>
<div class="tabs">${o.tabs.map((t,i)=>`<div class="tab ${i==ui.tab?"on":""}" data-t="${i}">${t}<i>${o.cnt[i]}</i></div>`).join("")}</div>
<div class="tb"><div class="sr">${ic("search")}<input id="q" placeholder="Enter Search Param" value="${esc(ui.q||"")}"></div>${sgSel()}<button class="btn o" id="sgx">${o.groups.some(g=>!sgOpen(o.pg,g).op)?"Expand all":"Collapse all"}</button><button class="btn g" id="rs">Reset</button><button class="ib" id="mf" title="More filters">${ic("dch")}</button></div>${advHtml(SGD)}${o.topBar||""}
${o.groups.length?o.groups.map(g=>sgCard(g,o)).join(""):`<div class="empty">${o.empty}</div>`}`;
 document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{ui.tab=+t.dataset.t;render()});
 $("#q").oninput=e=>{ui.q=e.target.value;const p=e.target.selectionStart;render();const x=$("#q");x.focus();x.setSelectionRange(p,p)};
 $("#rs").onclick=()=>{ui={tab:0,q:"",rev:false};render()};advWire(SGD);
 $("#sgx").onclick=()=>{ui.sgd=o.groups.some(g=>!sgOpen(o.pg,g).op);ui.sgo={};render()};
 document.querySelectorAll("input[data-ind]").forEach(i=>i.indeterminate=true);
 if(o.onWire)o.onWire();
 $("#pp").onclick=()=>{const d=sgExp();openPrintPreview(o.title,`Tab: ${o.tabs[ui.tab]||"All"} · ${d.rows.length} row(s)`,d.hdrs,d.rows)};
 $("#pd").onclick=()=>{const d=sgExp();exportCsvFile(o.title.replace(/\W+/g,"_")+".csv",d.hdrs,d.rows)}};
const byDue=(a,b)=>a.c.due<b.c.due?1:a.c.due>b.c.due?-1:a.c.id<b.c.id?-1:1;

/* ---------- Sample Logging: result entry, schedule-wise ---------- */
const lgKey=x=>x.stage=="Collected"?"Pending Result Entry":"Not Yet Submitted";
const lgVis=x=>x.stage=="Collected"||NYS.includes(x.stage);
const lgStat=x=>x.stage=="Collected"?sp("Pending Result Entry")+(x.rej?`<span class="sm2" style="display:block;max-width:260px;white-space:normal">Re-log: ${esc(x.rej)}</span>`:""):stg("p","Not Yet Submitted",x.stage=="Due"?"Not initiated":x.stage=="Collection"?"Ready for collection":x.stage=="Incubation"?"In incubation":"In sampling");
const dsMissingItems=s=>{
 applyTpl(s);const T=dsTpl(s),ds=ensureDS(s),out=[],emp=v=>String(v==null?"":v).trim()==="";
 [["sam","B. Sampling"],["inc","C. Incubation"],["col","D. Collection"]].forEach(([ph,n])=>{
  (ph=="inc"&&s.inc&&s.inc.skipped?[]:T.steps[ph]).forEach((r,i)=>{
   const k=ph+i;if(emp(ds.rec[k]))out.push({kind:"step",key:k,label:n+" – Step "+(i+1)+": "+r[0],type:r[1],def:r[1]=="ck"?"Done":r[1]=="tm"?"09:15":r[1]=="nm"?"32.5":"No abnormality observed"});
  });
 });
 (ds.inv||[]).forEach((it,ix)=>{
  if(it.t=="med"){const n="Media ["+it.id+"]";if(emp(it.b))out.push({kind:"inv",ix,field:"b",label:n+" – Media Name",type:"tx",def:"MP-1045"});if(emp(it.qty))out.push({kind:"inv",ix,field:"qty",label:n+" – Usage Qty",type:"tx",def:"1"})}
  else if(it.t=="ins"){const n="Instrument ["+it.id+"]";if(emp(it.n))out.push({kind:"inv",ix,field:"n",label:n+" – Instrument",type:"tx",def:"INS-INC-04"});if(emp(it.ref))out.push({kind:"inv",ix,field:"ref",label:n+" – Reference Report ID",type:"tx",def:"REF-INS-0112"});if(emp(it.uf))out.push({kind:"inv",ix,field:"uf",label:n+" – Used For",type:"tx",def:"Sample Analysis"});if(emp(it.s))out.push({kind:"inv",ix,field:"s",label:n+" – Start Usage",type:"tm",def:"08:00"});if(emp(it.e))out.push({kind:"inv",ix,field:"e",label:n+" – End Usage",type:"tm",def:"12:00"})}
  else{const n=invMeta(it.t).t+" ["+it.id+"]";if(emp(it.name))out.push({kind:"inv",ix,field:"name",label:n+" – Name",type:"tx",def:"Standard Item"});if(emp(it.qty))out.push({kind:"inv",ix,field:"qty",label:n+" – Qty Consumed",type:"tx",def:"1"})}
 });
 return out;
};
const quickFillDsModal=(samples,onDone)=>{
 const packs=samples.map(s=>({s,items:dsMissingItems(s)})).filter(p=>p.items.length);
 if(!packs.length)return toast("All selected datasheets are already complete.");
 const total=packs.reduce((a,p)=>a+p.items.length,0);
 const body=`<div class="flow">Review or edit the pre-filled defaults for the <b>${total}</b> missing field${total==1?"":"s"} across <b>${packs.length}</b> sample${packs.length==1?"":"s"}. Saving marks each datasheet <b>DS Ready</b> immediately.</div>`+
  packs.map((p,pi)=>`<div class="qds-grp"><div class="qds-hd"><b>${esc(p.s.ar||"--")}</b> <span class="sm2">${esc(dashSchedLbl(p.s))} · ${esc(p.s.m)} · ${p.items.length} missing</span></div><div class="tblw"><table class="mini qds-tbl"><thead><tr><th>Pending Field</th><th style="width:220px">Value</th></tr></thead><tbody>${p.items.map((it,ii)=>{
   const inp=it.type=="ck"
    ?`<select class="i qds-inp" data-qp="${pi}" data-qi="${ii}"><option value="Done" selected>Done</option><option value="N/A">N/A</option></select>`
    :it.type=="tm"
    ?`<input type="time" class="i qds-inp" data-qp="${pi}" data-qi="${ii}" value="${esc(it.def)}">`
    :`<input type="text" class="i qds-inp" data-qp="${pi}" data-qi="${ii}" value="${esc(it.def)}">`;
   return`<tr><td>${esc(it.label)}</td><td>${inp}</td></tr>`;
  }).join("")}</tbody></table></div></div>`).join("");
 modal("Complete Missing Datasheet Fields – "+packs.length+" Sample"+(packs.length==1?"":"s"),body,
  [{t:"Save & Mark DS Ready",f:o=>{
   let savedFields=0,ok=true;
   packs.forEach((p,pi)=>{
    const ds=ensureDS(p.s),T=dsTpl(p.s);ensureDsAudit(p.s,ds);const nowA=fmtUp();let ch=0;
    p.items.forEach((it,ii)=>{
     const el=o.querySelector(`.qds-inp[data-qp="${pi}"][data-qi="${ii}"]`),val=el?String(el.value||"").trim():"";
     if(!val){if(el)setFErr(el,"Value is required.");ok=false;return}
     if(it.kind=="step"){ds.rec[it.key]=val;ds.audit.push({fid:dsFieldId(it.key),oldV:"--",newV:val,reason:"Quick-filled via Bulk Entry",by:ME,on:nowA});ch++}
     else if(ds.inv&&ds.inv[it.ix]){const prev=ds.inv[it.ix][it.field]||"";ds.inv[it.ix][it.field]=val;ds.audit.push({fid:ds.inv[it.ix].id+" · "+it.field,oldV:prev===""?"--":String(prev),newV:val,reason:"Quick-filled via Bulk Entry",by:ME,on:nowA});ch++}
    });
    if(ch&&ok){ds.tpl=1;ds.v=(ds.v||0)+1;ds.log.push({a:"Quick-filled "+ch+" missing datasheet field(s)",u:ME,t:fmt()});trl(p.s,"Datasheet "+T.id+" quick-filled ("+ch+" field(s))",ME);aud("Datasheet","Quick-filled "+ch+" missing field(s) for "+p.s.ar);savedFields+=ch}
   });
   if(!ok){focusFirstErr(o);return false}
   document.dispatchEvent(new Event("dssaved"));
   toast("Saved <b>"+savedFields+"</b> field"+(savedFields==1?"":"s")+" – datasheet(s) marked <b>DS Ready</b>.");
   if(onDone)onDone();
   render();
  }}]);
 widen();const o=lastModal();if(o&&o.querySelector(".md"))o.querySelector(".md").classList.add("qds-md");
};
const bulkLogModal=rows=>{
 if(!rows.length)return toast("No samples pending result entry");
 const state=rows.map(s=>{const qd=mdef(s).pass?mdef(s):null;return{s,qd,u:qd?"":(muom(s)||IN().u),val:s.val!=null?String(s.val):"",eval:null,miss:dsMissing(s).length}});
 const evalRow=st=>{
  if(isTNTC(st.val)){st.eval={v:"TNTC",lim:"Action Limit",pf:"Fail"};return}
  if(st.val===""||(!st.qd&&(isNaN(+st.val)||+st.val<0))){st.eval=null;return}
  const v=st.qd?st.val:+st.val,lim=limEval(st.s,v),pf=pfOf(lim);
  st.eval={v,lim,pf};
 };
 state.forEach(evalRow);
 const dsCellHtml=(st,i)=>st.miss
  ?`<span class="blk-dsw"><button type="button" class="ovb blk-ds" data-bds-q="${i}" title="Quick-fill missing datasheet fields">Fill ${st.miss} DS</button><button type="button" class="blk-dsl" data-bds="${i}" title="Open full datasheet">Full</button></span>`
  :`<span class="note-g-sm">DS Ready</span>`;
 const bodyRows=state.map((st,i)=>{
  const s=st.s,tnt=isTNTC(st.val),inp=st.qd
   ?`<select class="i blk-inp" data-bi="${i}"><option value="">Select...</option>${[...st.qd.pass,...st.qd.fail].map(x=>`<option ${st.val==x?"selected":""}>${esc(x)}</option>`).join("")}</select>`
   :`<input type="number" min="0" step="1" class="i blk-inp" data-bi="${i}" placeholder="${tnt?"TNTC":"Value"}" value="${tnt?"":esc(st.val)}" ${tnt?"disabled":""}>`;
  return`<tr data-br="${i}"><td><b>${esc(dashSchedLbl(s))}</b></td><td><b>${esc(s.ar||"--")}</b></td><td>${esc(s.loc.split("/").pop())} <span class="sm2">${esc(PI(s.loc).loc)}</span></td><td>${esc(s.m)}</td><td class="sm2">${esc(limInfo(s).txt)}</td><td class="blk-valc">${inp}${st.u&&!tnt?`<span class="blk-u">${esc(st.u)}</span>`:""}${st.qd?"":`<button type="button" class="tntc-btn${tnt?" on":""}" data-btntc="${i}" title="Mark Too Numerous To Count (Action Limit)">TNTC</button>`}</td><td class="blk-stc" id="bst_${i}"><span class="sm2">—</span></td><td id="bds_${i}">${dsCellHtml(st,i)}</td></tr>`;
 }).join("");
 modal("Bulk Result Entry – "+rows.length+" Pending Sample"+(rows.length==1?"":"s"),
  `<div class="blk-sum" id="blk_sum"></div>
   <div class="tblw blk-tw"><table class="mini blk-tbl"><thead><tr><th>Schedule</th><th>Sample ID</th><th>Point / Location</th><th>Method</th><th>Limits</th><th>Result Value</th><th>Live Status</th><th>Datasheet</th></tr></thead><tbody>${bodyRows}</tbody></table></div>
   <div class="sm2" style="margin-top:8px">Tip: Use <b>Enter</b> or <b>↓ / ↑</b> to move rapidly between rows. Click <b>TNTC</b> to flag Too Numerous To Count (automatically marked Fail / Action Limit).</div>`,
  [{t:"Save & Submit to Review",cf:{title:"Bulk Result Submission – Electronic Signature",get msg(){const ready=state.filter(st=>st.eval&&!st.miss);return`Submit <b>${ready.length}</b> evaluated result${ready.length==1?"":"s"} to Review / Approval?<span class="cfs">${ready.filter(x=>x.eval.pf=="Fail").length?ready.filter(x=>x.eval.pf=="Fail").length+" FAIL (action limit crossed) included. ":"All within Alert/Pass limits. "}One electronic signature commits every ready row.</span>`}},f:()=>{
   const ready=state.filter(st=>st.eval&&!st.miss);
   if(!ready.length){toast("Enter at least one valid result with a completed datasheet.");return false}
   let failCnt=0;
   ready.forEach(st=>{
    const s=st.s,ru=isTNTC(st.eval.v)?"":st.u;
    s.val=st.eval.v;s.u=ru;s.rdBy=ME;s.lim=st.eval.lim;s.pf=st.eval.pf;
    delete s.rej;delete s.valBy;delete s.valOn;delete s.invReason;
    s.stage="Validated";s.logOn=fmt();s.logAt=Date.now();
    if(s.pf=="Fail")failCnt++;
    trl(s,"Result entered (bulk): "+s.val+(ru?" "+ru:"")+" – "+s.pf+" ("+s.lim+")",ME);
    trl(s,"Submitted to Review / Approval – schedule "+s.sch+" · sample "+s.ar,ME);
   });
   aud("Result","Bulk result entry for "+ready.length+" sample(s): "+ready.map(x=>x.s.ar+"="+x.eval.v).join(", "));
   toast("<b>"+ready.length+"</b> result"+(ready.length==1?"":"s")+" submitted to Review / Approval"+(failCnt?" ("+failCnt+" FAIL – raise deviation in Review)":"")+".");
   render();
  }}]
 );
 widen();const o=lastModal();if(!o)return;
 const md=o.querySelector(".md");if(md)md.classList.add("blk-md");
 const subBtn=o.querySelector(".ft .btn");
 const syncDsCells=()=>{state.forEach((st,i)=>{st.miss=dsMissing(st.s).length;const c=o.querySelector("#bds_"+i);if(c)c.innerHTML=dsCellHtml(st,i)})};
 const paint=()=>{
  let filled=0,pass=0,alert=0,fail=0,ready=0,blkDs=0,totPendDs=0;
  state.forEach((st,i)=>{
   if(st.miss)totPendDs++;
   const cell=o.querySelector("#bst_"+i);
   if(!st.eval){if(cell)cell.innerHTML=`<span class="sm2">—</span>`;return}
   filled++;
   const pf=st.eval.pf,cls=pf=="Pass"?"pass":pf=="Fail"?"fail":"alert";
   if(pf=="Pass")pass++;else if(pf=="Fail")fail++;else alert++;
   if(st.miss)blkDs++;else ready++;
   if(cell)cell.innerHTML=`<span class="rbadge ${cls}">${pf=="Fail"?`${ic("alert")}Fail`:esc(pf)}</span>`;
  });
  const sum=o.querySelector("#blk_sum");
  if(sum)sum.innerHTML=`<span>Filled: <b>${filled}/${state.length}</b></span><span class="rbadge pass">Pass ${pass}</span><span class="rbadge alert">Alert ${alert}</span><span class="rbadge fail">Fail ${fail}</span><span class="blk-rdy">Ready to Submit: <b>${ready}</b>${blkDs?` · <span class="ovb">${blkDs} blocked by incomplete DS</span>`:""}${totPendDs?` <button type="button" class="btn sm o" id="blk_fill_all_ds">Fill All Pending DS (${totPendDs})</button>`:""}</span>`;
  if(subBtn){subBtn.disabled=!ready;subBtn.textContent=`Save & Submit ${ready} to Review`}
 };
 o.querySelectorAll(".blk-inp").forEach(el=>{
  const i=+el.dataset.bi,st=state[i];
  const upd=()=>{st.val=el.value;evalRow(st);paint()};
  el.oninput=upd;el.onchange=upd;
  el.onkeydown=e=>{
   if(e.key=="Enter"||e.key=="ArrowDown"){e.preventDefault();const nx=o.querySelector(`.blk-inp[data-bi="${i+1}"]`);if(nx){nx.focus();if(nx.select)nx.select()}}
   else if(e.key=="ArrowUp"){e.preventDefault();const pv=o.querySelector(`.blk-inp[data-bi="${i-1}"]`);if(pv){pv.focus();if(pv.select)pv.select()}}
  };
 });
 o.addEventListener("click",e=>{
  const tbtn=e.target.closest("[data-btntc]");
  if(tbtn){
   const i=+tbtn.dataset.btntc,st=state[i],inp=o.querySelector(`.blk-inp[data-bi="${i}"]`),was=isTNTC(st.val);
   st.val=was?"":"TNTC";tbtn.classList.toggle("on",!was);
   if(inp){inp.disabled=!was;inp.value="";inp.placeholder=!was?"TNTC":"Value"}
   evalRow(st);paint();return;
  }
  if(e.target.closest("#blk_fill_all_ds")){
   const pends=state.filter(st=>st.miss).map(st=>st.s);
   quickFillDsModal(pends,()=>{syncDsCells();paint()});
   return;
  }
  const qbtn=e.target.closest("[data-bds-q]");
  if(qbtn){
   const i=+qbtn.dataset.bdsQ,st=state[i];
   quickFillDsModal([st.s],()=>{syncDsCells();paint()});
   return;
  }
  const btn=e.target.closest("[data-bds]");if(!btn)return;
  const i=+btn.dataset.bds,st=state[i];
  openDS(st.s,true);
  const onDs=()=>{if(!o.isConnected){document.removeEventListener("dssaved",onDs);return}syncDsCells();paint()};
  document.addEventListener("dssaved",onDs);
 });
 paint();
 const first=o.querySelector('.blk-inp[data-bi="0"]');if(first)first.focus();
};
PAGES.anl=()=>{const LGT=["All","Pending Result Entry","Not Yet Submitted"],q=(ui.q||"").toLowerCase(),tab=LGT[ui.tab]||"All";
 const base=cycles().filter(c=>c.sst!="Disabled"&&c.st!="Terminated").map(c=>({c,all:c.rows.filter(x=>isMine(db.incharge[icKey(c,PI(x.loc).loc)])&&(lgVis(x)||SENT.includes(x.stage)))})).filter(g=>g.all.some(x=>x.stage=="Collected"));
 const groups=base.map(g=>({...g,rs:g.all.filter(x=>lgVis(x)&&(tab=="All"||lgKey(x)==tab)&&sgHit(x))})).filter(g=>g.rs.length).sort((a,b)=>(b.all.some(x=>x.stage=="Collected")-a.all.some(x=>x.stage=="Collected"))||byDue(a,b));
 const cnt=LGT.map(t=>base.reduce((a,g)=>a+g.all.filter(x=>lgVis(x)&&(t=="All"||lgKey(x)==t)).length,0));
 const pendRows=groups.flatMap(g=>g.rs.filter(x=>x.stage=="Collected"));
 const anlBar=pendRows.length?`<div class="sbulk-bar"><span><b>${pendRows.length}</b> sample${pendRows.length==1?"":"s"} ready for spreadsheet-style result entry</span><div class="sbulk-r"><button type="button" class="btn sm" id="anl_bulk_btn">Bulk Result Entry (${pendRows.length})</button></div></div>`:"";
 const n=(g,f)=>g.all.filter(f).length,P=x=>x.stage=="Collected",R=x=>SENT.includes(x.stage),W=x=>NYS.includes(x.stage);
 sgPage({pg:"anl",title:"Sample Logging",tabs:LGT,cnt,groups,empty:"No samples ready for logging",topBar:anlBar,onWire:()=>{const bb=$("#anl_bulk_btn");if(bb)bb.onclick=()=>bulkLogModal(pendRows)},stat:x=>lgVis(x)?lgKey(x):"Sent to Review",
  chips:g=>`<span class="cn cn-co">Submitted for Logging <b>${n(g,P)+n(g,R)}</b></span><span class="cn cn-ns">Not Yet Submitted <b>${n(g,W)}</b></span>`,
  lsum:a=>`<span class="c-pl">${a.filter(x=>P(x)||R(x)).length}/${a.length} submitted for logging</span><span class="c-ns">${a.filter(W).length} not yet submitted</span>`,
  psum:a=>`${a.filter(x=>P(x)||R(x)).length}/${a.length} methods submitted for logging`,
  w:[14,7,13,12,15,14,11,14],
  cols:["Sample ID","Logging Status","Collected On / By","Datasheet","Action"],
  tds:x=>{const ht=holdTagsHtml(x),bt=x.batch||(sch(x)&&sch(x).batch)||"";return`<td>${x.ar?`<b>${esc(x.ar)}</b>`:"--"}${x.isNC?` <span class="em-tag nc">NC</span>`:""}${bt?` <span class="em-tag bt">${esc(bt)}</span>`:""}${ht?` ${ht}`:""}<br>${sstc(x)}</td><td>${lgStat(x)}</td><td>${P(x)?esc((x.on||"--")+(x.ctime?" "+x.ctime:""))+(x.by?`<br><span class="sm2">${esc(x.by)}</span>`:""):"--"}</td><td class="dsc">${x.ar?dsCell(x):"--"}</td><td class="ac">${P(x)?sBtn("log",x.rej?"Re-enter Result":"Enter Result",x)+" "+sBtn("view","View",x,"g"):"--"}</td>`}});
};

/* ---------- 4. Validation (Sample Analysis) ---------- */
SA.dev=s=>askConfirm({title:"Raise Deviation",msg:`Raise a deviation for the failed result of <b>${esc(s.ar)}</b> (${esc(s.val+" "+s.u)})?<span class="cfs">A deviation ID is generated and the result must be investigated before approval.</span>`,ok:()=>{s.oos={dev:"DEV-26-"+p4(++seq.dev),st:"Open",at:fmt()};trl(s,"Deviation "+s.oos.dev+" raised for failed result",ME);aud("OOS","Deviation "+s.oos.dev+" raised for "+s.ar+" – "+s.val+" "+s.u);toast("Deviation "+s.oos.dev+" generated");render()}});
SA.validate=s=>{const ck=["Incubation time and temperature conditions were met","Media batch is valid and was within expiry","Plate reading and colony count verified against the plate","Result transcribed correctly and limit status confirmed"];
 const chkVal=o=>{clearFErrs(o);let ok=true;if(!ck.every((c,i)=>o.querySelector("#vk"+i).checked)){setBlkErr(o.querySelector("#vck_blk"),"Please complete every item on the validation checklist.");ok=false}const vb=o.querySelector("#vb");if(vb.value==s.rdBy){setFErr(vb,"Validator must be different from the analyst who logged the result.");ok=false}if(!ok)focusFirstErr(o);return ok};
 modal("Sample Validation – "+esc(s.ar),inf(s)+(s.rej?`<div class="flow">Previously returned by QA: ${esc(s.rej)}</div>`:"")+`<div class="mt" style="margin:8px 0 4px;font-weight:600">Validation Checklist</div><div id="vck_blk">`+ck.map((c,i)=>`<label class="capa"><input type="checkbox" id="vk${i}"><span>${c}</span></label>`).join("")+`</div>`+fld("Validated By",usel("vb",APP_USERS[1]||APP_USERS[0]||ME))+`<div class="sm2" style="margin:-8px 0 10px 160px">Must be a different person from the analyst who logged the result (${esc(s.rdBy||"--")}).</div>`+fld("Remarks / Return Reason",ta("vr","Required only when returning for re-logging")),
 [{t:"Validate",pre:chkVal,f:o=>{if(!chkVal(o))return false;const by=o.querySelector("#vb").value;
  s.stage="Validated";s.valBy=by;s.valOn=fmt();delete s.rej;trl(s,"Result validated",by);aud("Validation","Result validated for "+s.ar+" by "+by);toast("Validated – sent for QA approval");render()}},
 {t:"Return for Re-logging",c:"rd",pre:o=>{clearFErrs(o);const vr=o.querySelector("#vr");if(!vr.value.trim()){setFErr(vr,"Please enter Return Reason to return the result for re-logging.");focusFirstErr(o);return false}return true},f:o=>{const v=o.querySelector("#vr").value.trim();if(!v)return false;
  s.stage="Collected";s.rej=v;s.val=null;delete s.lim;delete s.pf;delete s.early;trl(s,"Result returned for re-logging – "+v,o.querySelector("#vb").value);aud("Validation","Returned "+s.ar+" – "+v);toast("Returned to Logging");render()}}]);widen()};

/* ---------- 5. OOS investigation ---------- */
/* ---------- 5. Investigation: checklist -> submit -> decide outcome (Pass / Fail + discrete value) ---------- */
const INVCK=["Sampling procedure and operator technique reviewed against the SOP","Gowning and personnel records of the operator reviewed","Media (plate) batch, expiry and growth-promotion status verified","Incubator temperature and incubation duration records verified","Area cleaning and disinfection records reviewed","HVAC / differential pressure and airflow data reviewed","Previous results and trend of the same sampling point reviewed","Material / equipment movement during sampling reviewed"];
SA.oos=s=>{const d=s.oos,invUser=ME,chk=o=>{clearFErrs(o);let ok=true;INVCK.forEach((c,i)=>{const el=o.querySelector("#ick"+i);if(!el.value){setFErr(el,"Please select a response.");ok=false}});const oc=o.querySelector("#oc"),od=o.querySelector("#od");if(!oc.value){setFErr(oc,"Please select Root Cause Category.");ok=false}if(!od.value.trim()){setFErr(od,"Please enter Investigation Findings.");ok=false}if(!CAPA.some((c,i)=>o.querySelector("#ck"+i).checked)){setBlkErr(o.querySelector("#capa_blk"),"Please select at least one corrective / preventive action.");ok=false}if(!ok)focusFirstErr(o);return ok};
 modal("Investigation – "+esc(d.dev),`<div class="note-r"><b>${esc(d.dev)}</b> – ${esc(s.ar)}: <b>${esc(s.val+" "+s.u)}</b> (${limInfo(s).txt}). Result is frozen pending the investigation outcome.</div>`+(s.invReason?`<div class="flow">Sent for investigation by reviewer: ${esc(s.invReason)}</div>`:"")+kv([["Location",lk(PI(s.loc).loc)+" / "+esc(s.loc.split("/").pop())],["Method",esc(s.m)],["Grade/ISO",esc(s.g)],["Investigation User",`<b>${esc(invUser)}</b> <span class="sm2">(recorded on submit)</span>`]])
  +`<div class="mt" style="margin:8px 0 4px;font-weight:600">Investigation Checklist</div><div class="tblw"><table class="mini" style="margin:0"><thead><tr><th style="width:40px">#</th><th>Checklist item</th><th style="width:150px">Response</th></tr></thead><tbody>${INVCK.map((c,i)=>`<tr><td>${i+1}</td><td>${esc(c)}</td><td><select class="i" id="ick${i}">${opts(["Yes","No","N/A"],"Select")}</select></td></tr>`).join("")}</tbody></table></div>`
  +`<div style="margin-top:12px"></div>`+fld("Root Cause Category",`<select class="i" id="oc">${opts(RC,"Select category")}</select>`).replace('class="f"','class="f rq"')+fld("Investigation Findings",ta("od","Describe the investigation findings…")).replace('class="f"','class="f rq"')
  +`<div class="mt" style="margin:8px 0 4px;font-weight:600">Corrective / Preventive Actions (CAPA) <span class="sm2">(select at least one)</span></div><div id="capa_blk">`+CAPA.map((c,i)=>`<label class="capa"><input type="checkbox" id="ck${i}"><span><b>${c[0]}</b><small>${c[1]}</small></span></label>`).join("")+`</div>`,
 [{t:"Submit Investigation",pre:chk,cf:{msg:`Submit the investigation checklist for <b>${esc(s.ar)}</b>?<span class="cfs">You can then decide the outcome (Pass / Fail) and enter the final result.</span>`},f:o=>{
  if(!chk(o))return false;
  const rc=o.querySelector("#oc").value,ds=o.querySelector("#od").value.trim(),cp=CAPA.filter((c,i)=>o.querySelector("#ck"+i).checked).map(c=>c[0]),by=invUser;
  Object.assign(d,{rc,desc:ds,capa:cp,by,ck:INVCK.map((c,i)=>({i:c,a:o.querySelector("#ick"+i).value})),st:"Investigation Completed",sub:fmt()});delete d.dec;
  trl(s,"Investigation checklist submitted – "+rc+" (by "+by+")",by);aud("OOS","Investigation checklist for "+d.dev+" submitted by "+by);toast("Investigation submitted – decide the outcome");render();setTimeout(()=>SA.outcome(s),0)}}]);widen()};
SA.outcome=s=>{const d=s.oos,QD=mdef(s).pass?mdef(s):null,u=QD?"":(s.u||muom(s)||IN().u);let calc=null;
 const mism=(dec,pf)=>dec=="Pass"?pf=="Fail":pf!="Fail",
 chk=o=>{
  clearFErrs(o);let ok=true;
  const decEl=o.querySelector("#oo_d"),vEl=o.querySelector("#oo_v"),tEl=o.querySelector("#oo_tntc"),rEl=o.querySelector("#oo_r"),dec=decEl.value,isT=!!(tEl&&tEl.checked),v=isT?"TNTC":vEl.value;
  if(!dec){setFErr(decEl,"Please select the investigation Decision (Pass or Fail).");ok=false}
  if(!isT&&(v===""||(!QD&&(isNaN(+v)||+v<0)))){setFErr(vEl,"Please enter the Final Result value or check TNTC.");ok=false}
  else if(!calc||calc.v!==(isT?"TNTC":QD?v:+v)){setFErr(vEl,"Please click Calculate to evaluate the final result against the limits.");ok=false}
  else if(dec&&mism(dec,calc.pf)&&!rEl.value.trim()){setFErr(rEl,"Decision differs from limit evaluation ("+calc.pf+") – please enter Remarks.");ok=false}
  if(!ok)focusFirstErr(o);
  return ok;
 };
 modal("Investigation Outcome – "+esc(d.dev),`<div class="note-r"><b>${esc(d.dev)}</b> – ${esc(s.ar)} · original result <b>${esc(s.val+(s.u?" "+s.u:""))}</b> (${limInfo(s).txt}).<br><b>Investigation User:</b> ${esc(d.by||ME)}${d.sub?` · <span class="sm2">${esc(d.sub)}</span>`:""}<br><b>Root cause:</b> ${esc(d.rc)}<br>${esc(d.desc)}<br><b>CAPA:</b> ${d.capa.map(esc).join(", ")}</div>`
  +fld("Decision",`<select class="i" id="oo_d">${opts(["Pass","Fail"],"Select decision")}</select>`).replace('class="f"','class="f rq"')
  +`<div class="rlr">${fld(QD?"Final Result":"Final Result ("+esc(u)+")",QD?`<select class="i" id="oo_v"><option value="">Select result</option>${[...QD.pass,...QD.fail].map(x=>`<option>${esc(x)}</option>`).join("")}</select>`:`<input type="number" min="0" step="1" class="i" id="oo_v" placeholder="Enter discrete value">`).replace('class="f"','class="f rq"')}${QD?"":`<label class="tntc-ck"><input type="checkbox" id="oo_tntc"> TNTC</label>`}<button type="button" class="btn" id="oo_c">Calculate</button></div><div id="oo_res"></div>`
  +fld("Remarks",ta("oo_r","Required if the decision differs from the limit evaluation")),
 [{t:"Submit Outcome",pre:chk,cf:{msg:`Submit the investigation outcome for <b>${esc(s.ar)}</b>?<span class="cfs">The result returns to Review / Approval for e-signature.</span>`},f:o=>{if(!chk(o))return false;
  const dec=o.querySelector("#oo_d").value,rem=o.querySelector("#oo_r").value.trim(),ru=isTNTC(calc.v)?"":u;
  d.orig={val:s.val,u:s.u,pf:s.pf,lim:s.lim};s.val=calc.v;s.u=ru;s.lim=calc.lim;s.pf=dec=="Pass"?(calc.pf=="Under Alert Limit"?"Under Alert Limit":"Pass"):"Fail";
  Object.assign(d,{dec,decBy:ME,decOn:fmt(),rem,st:"Outcome: "+dec});s.stage="Validated";s.valBy=(d.by||ME)+" (OOS investigation)";s.valOn=fmt();delete s.rej;
  trl(s,"Investigation outcome: "+dec+" – final result "+s.val+(ru?" "+ru:"")+" ("+calc.lim+")"+(rem?" · "+rem:""),ME);aud("OOS","Outcome "+dec+" decided for "+d.dev+" ("+s.ar+")");toast("Outcome "+dec+" submitted – sent for review & e-signature");render()}}]);widen();
 const o=lastModal(),inp=o.querySelector("#oo_v"),tEl=o.querySelector("#oo_tntc"),res=o.querySelector("#oo_res"),sub=o.querySelector(".ft .btn");sub.disabled=true;
 const rst=()=>{calc=null;sub.disabled=true;res.innerHTML="";clearFieldErr(inp)};
 inp.oninput=inp.onchange=rst;if(tEl)tEl.onchange=()=>{inp.disabled=tEl.checked;if(tEl.checked)inp.value="";rst()};
 o.querySelector("#oo_c").onclick=()=>{clearFieldErr(inp);const isT=!!(tEl&&tEl.checked),v=inp.value;if(!isT&&(v===""||(!QD&&(isNaN(+v)||+v<0)))){setFErr(inp,"Please enter a valid Final Result or check TNTC to calculate.");focusFirstErr(o);return}
  const val=isT?"TNTC":QD?v:+v,lim=limEval(s,val),pf=pfOf(lim),cl=pf=="Pass"?"pass":pf=="Fail"?"fail":"alert",ru=isT?"":u;calc={v:val,lim,pf};sub.disabled=false;
  res.innerHTML=`<div class="cres ${cl}"><div class="vd">${pf.toUpperCase()}</div><div>Final result <b>${esc(val)}${ru?" "+esc(ru):""}</b> · ${limInfo(s).txt}</div><div class="sm2">Limit evaluation only – the decision above (Pass / Fail) is yours to make.</div></div>`}};
/* ---------- approval status / sign-off levels pop-up (schedule or location header) ---------- */
const apprLv=x=>{const ap=x.stage=="Approved"||x.stage=="COA Generated",up=["Due","Sampling","Incubation","Collection"].includes(x.stage);
 if(x.stage=="Not Performed")return[stg("n","--"),stg("n","--"),stg("n","--"),"No sign-off – not performed"];
 if(x.stage=="Voided")return[stg("n","--"),stg("n","--"),stg("n","--"),"Voided during collection – "+(x.voidReason||"excluded from COA")];
 return[x.val!=null||ap?stg("d","Completed",esc((x.rdBy||"--")+" · "+(x.logOn||"--"))):stg("p","Pending",x.stage=="Collected"?"Result entry – Sample Logging":up?"Not yet submitted":"--"),
  ap?stg("d","Approved",esc((x.appBy||"--")+" · "+(x.appOn||"--"))):x.stage=="Validated"?stg("p","Pending","QA review & e-signature"):x.stage=="Investigation"?stg("a","On hold",x.oos&&x.oos.rc?"Investigation outcome decision":"Investigation in progress"):stg("n","--"),
  x.coa?stg("d","Generated",esc(x.coa)):ap?stg("p","Pending","COA generation"):stg("n","--"),
  ap?(x.coa?"Completed":"COA generation"):x.stage=="Validated"?"QA review & e-signature":x.stage=="Investigation"?(x.oos&&x.oos.rc?"Investigation outcome decision":"Investigation"):x.stage=="Collected"?"Result entry (Sample Logging)":"Submit for logging (sampling / incubation / collection)"]};
const apprPopup=(c,lid)=>{const rs=c.rows.filter(x=>x.stage!="Terminated"&&(!lid||PI(x.loc).loc==lid)),ap=x=>x.stage=="Approved"||x.stage=="COA Generated",n=f=>rs.filter(f).length;
 modal("Approval Status – "+esc(c.id+"/"+c.no)+(lid?" · "+esc(lid):""),kv([["Schedule",esc(c.id+"/"+c.no)+" – "+esc(c.name)],["Due Date",D(c.due)],["Scope",lid?esc(lid):"All monitoring locations"],["Methods",rs.length]])
  +`<div class="tblw"><table class="cdt" style="table-layout:fixed;width:100%"><colgroup><col style="width:12%"><col style="width:8%"><col style="width:12%"><col style="width:11%"><col style="width:9%"><col style="width:10%"><col style="width:11%"><col style="width:8%"><col style="width:9%"><col style="width:10%"></colgroup><thead><tr><th>Sampling Point</th><th>Sampling State</th><th>Monitoring Method</th><th>Sample ID</th><th>Result</th><th>Result Status</th><th>Data Sheet</th><th>Activity Datasheets</th><th>No. of Sign-offs</th><th>Result Entry</th></tr></thead><tbody>${rs.map(x=>{const v=apprLv(x),ap1=x.stage=="Approved"||x.stage=="COA Generated",done=x.stage=="Not Performed"?-1:(x.val!=null||ap1?1:0)+(ap1?1:0)+(x.coa?1:0),pf=x.val!=null?(x.pf||pfOf(x.lim)):"";return`<tr><td>${lid?"":`<span class="sm2">${lk(PI(x.loc).loc)}</span><br>`}<b>${esc(x.loc.split("/").pop())}</b></td><td>${sstc(x)||"--"}</td><td>${esc(x.m)}</td><td>${x.ar?`<b>${esc(x.ar)}</b>`:"--"}</td><td class="${x.val!=null?"rvc "+resCls(pf):""}">${x.val!=null?resVal(esc(x.val+" "+(x.u||"")),pf):"--"}</td><td>${x.val!=null?resStat(pf):"--"}</td><td class="dsc">${x.ar&&x.stage!="Not Performed"?dsCell(x):"--"}</td><td class="ac">${x.ar&&x.stage!="Not Performed"?`<button type="button" class="ib dsb" data-aws="${db.samples.indexOf(x)}" title="Preview activity datasheets">${ic("filec")}</button>`:"--"}</td><td>${done<0?"--":`<b>${done}</b> of 3`}</td><td>${v[0]}</td></tr>`}).join("")||`<tr><td colspan="10" class="empty">No methods</td></tr>`}</tbody></table></div>`,[]);widen();lastModal().querySelectorAll("[data-aws]").forEach(b=>b.onclick=()=>{const x=db.samples[+b.dataset.aws];modal("Activity Datasheets – "+esc(x.ar),`<h4 style="margin:0 0 8px">Activity Details <span class="sm2">(view only)</span></h4>`+actTbl(x,1),[]);widen();wireWS(lastModal(),x)})};
document.addEventListener("click",e=>{const b=e.target.closest("[data-appr]");if(!b)return;e.stopPropagation();const[id,due]=b.dataset.appr.split("|"),c=cycles().find(z=>z.id==id&&z.due==due);if(c)apprPopup(c,b.dataset.loc||"")});

/* ---------- 6. QA review & e-signature ---------- */
SA.rev=ACT.rev=s=>{const o=s.oos,openDev=!!(o&&!o.rc&&o.st!="Closed"),needDev=s.pf=="Fail"&&!o;
 const note=needDev?`<div class="note-r">Failed result – raise a deviation from the grid (<b>Raise Deviation</b>) before this result can be approved.</div>`:openDev?`<div class="note-r"><b>${esc(o.dev)}</b> was raised automatically (action limit exceeded). It must be investigated before this result can be approved.</div>`:o&&o.rc?`<div class="note-r"><b>${esc(o.dev)}</b> – ${esc(o.st)}<br><b>Root cause:</b> ${esc(o.rc)}<br>${esc(o.desc)}<br><b>CAPA:</b> ${o.capa.map(esc).join(", ")}${o.dec?`<br><b>Investigation outcome:</b> ${esc(o.dec)} · final result ${esc(s.val+" "+(s.u||""))}`+(o.orig?` (original ${esc(o.orig.val+" "+(o.orig.u||""))})`:"")+(o.rem?`<br>${esc(o.rem)}`:""):""}<br><span class="sm2">Investigation User: <b>${esc(o.by||"--")}</b>${o.sub?" · "+esc(o.sub):""}</span></div>`:"";
 const invDone=!!(o&&o.rc);
 const sig=m=>__uiHandlers.onConfirm?true:(m.querySelector("#ep")?m.querySelector("#ep").value:"ok");
 const B=[];
 if(!openDev&&!needDev)B.push({t:"Approve & Sign",cf:{title:"Electronic Signature",msg:`Approve the result of ${esc(s.ar)} (${esc(s.val+" "+s.u)}) · Schedule ${esc(s.sch)} · ${esc(s.loc.split("/").pop())} · ${esc(s.m)}`},f:m=>{if(!sig(m)){toast("Password is required to sign");return false}
  s.stage="Approved";s.appOn=fmt();s.appBy=ME;if(o){o.st="Closed";o.closed=fmt()}trl(s,"Approved – e-signed by "+ME_ID+(o?" (deviation "+o.dev+" closed)":""),ME);aud("E-Signature","Approved "+s.ar+" – signed by "+ME_ID);toast("Approved and signed"+(o?" – "+o.dev+" closed":""));render()}});
 B.push({t:"Re-log",c:"rd",cf:{title:"Electronic Signature",req:true,msg:`Send ${esc(s.ar)} back to Sample Logging for re-entry of the result.`},f:m=>{if(!sig(m)){toast("Password is required to sign");return false}
  const pv=s.val+" "+s.u+" – "+(s.pf||"");s.stage="Collected";s.rej=CONF.remark;s.relog=(s.relog||0)+1;s.val=null;delete s.lim;delete s.pf;delete s.early;
  if(o&&!o.rc){trl(s,"Deviation "+o.dev+" withdrawn – result sent for re-logging","System");aud("OOS","Deviation "+o.dev+" withdrawn for "+s.ar);delete s.oos}
  trl(s,"Sent back to Sample Logging for re-logging (previous result "+pv+")",ME);aud("Review","Re-log requested for "+s.ar);toast("Returned to Sample Logging for re-entry");render()}});
 if(!invDone)B.push({t:"Send for Investigation",c:"o",cf:{title:"Electronic Signature",req:true,msg:`Send ${esc(s.ar)} for investigation. A deviation is raised if none exists.`},f:m=>{if(!sig(m)){toast("Password is required to sign");return false}
  s.stage="Investigation";s.invReason=CONF.remark;s.invOn=fmt();let d=s.oos;if(!d){d=s.oos={dev:"DEV-26-"+p4(++seq.dev),st:"Open",at:fmt()};trl(s,"Deviation "+d.dev+" raised by reviewer","System")}
  trl(s,"Sent for investigation – "+d.dev,ME);aud("Review","Sent "+s.ar+" for investigation ("+d.dev+")");toast("Sent for investigation – "+d.dev);render();setTimeout(()=>SA.oos(s),0)}});
 modal("Review & Approval – "+esc(s.ar)+" · Schedule "+esc(s.sch),inf(s,1)+`<h4 style="margin:10px 0 4px">Activity Details <span class="sm2">(view only)</span></h4>`+actTbl(s,1)+note+trailBox(s)
  +`<div class="wsl"><button class="btn o" data-wsds="1">${ic("clip")} View Datasheet (${esc(dsId(s))})</button><span class="ds-inl">${esc(dsName(s))}</span></div><div class="sm2" style="margin-top:8px">${invDone?"Decide: <b>Approve</b> or send back for <b>Re-log</b>. You will be asked to sign electronically in the next step.":"Decide: <b>Approve</b>, send back for <b>Re-log</b>, or <b>Send for Investigation</b>. You will be asked to sign electronically in the next step."}</div>`,B);widen();wireWS(lastModal(),s)};
ACT.validate=SA.validate;ACT.oosi=SA.oos;ACT.log=SA.log;SA.oos=SA.oos;

/* ---------- list pages ---------- */
/* Last Sample Logged On: latest log date among the methods of a schedule cycle that have been logged and sent for review */
const logTs=v=>{const m=/(\d{1,2})-([A-Za-z]{3})-(\d{4})(?:\s+(\d{1,2}):(\d{2})(?:\s*([AP]M))?)?/i.exec(String(v||""));if(!m)return 0;let h=+(m[4]||0);if(m[6]){h=h%12;if(/^p/i.test(m[6]))h+=12}return new Date(+m[3],M.indexOf(m[2].toUpperCase()),+m[1],h,+(m[5]||0)).getTime()};
const lastLogged=g=>{let b=null,t=0;g.c.rows.forEach(x=>{const v=x.logOn||x.rdOn,k=logTs(v);if(k>t){t=k;b=v}});return b?{ts:t,d:String(b).match(/\d{1,2}-[A-Za-z]{3}-\d{4}/)[0],t:String(b).replace(/^.*?\d{4}\s*/,"")}:null};
/* open deviation blocks approval; everything else in Pending Review can be approved */
const revEL=x=>x.stage=="Validated"&&!(x.oos&&!x.oos.rc&&x.oos.st!="Closed")&&!(x.pf=="Fail"&&!x.oos);
PAGES.rev=()=>{const RVT=["All","Pending Review","Under Investigation"],RS=["Validated","Investigation"],q=(ui.q||"").toLowerCase(),tab=RVT[ui.tab]||"All";
 const rk=x=>x.stage=="Validated"?"Pending Review":"Under Investigation",apv=x=>x.stage=="Approved"||x.stage=="COA Generated";
 /* approved methods leave this grid (they are still visible from the approval-status icon and in COA) */
 const devAll=db.samples.filter(s=>s.oos);
 const devOpenRC=devAll.filter(s=>s.oos.st!="Closed"&&!s.oos.rc).length;
 const devWaitOut=devAll.filter(s=>s.oos.st!="Closed"&&s.oos.rc&&!s.oos.dec).length;
 const devClosed=devAll.filter(s=>s.oos.st=="Closed").length;
 const devBar=`<div class="dev-strip">
  <div class="dev-kpis">
   <span class="dev-k"><b>${devAll.length}</b> Total Deviations</span>
   <span class="dev-k cr"><b>${devOpenRC}</b> Pending Root Cause</span>
   <span class="dev-k wa"><b>${devWaitOut}</b> Awaiting Outcome</span>
   <span class="dev-k ok"><b>${devClosed}</b> Closed</span>
  </div>
  <button type="button" class="btn sm ${ui.devOnly?"":"o"}" id="rev_dev_tg">${ui.devOnly?"Showing Open Deviations Only ✓":"Open Deviations Only"}</button>
 </div>`;
 const base=cycles().filter(c=>c.sst!="Disabled"&&c.sst!="Terminated").map(c=>({c,all:c.rows.filter(x=>!apv(x)&&(RS.includes(x.stage)||x.stage=="Collected"||NYS.includes(x.stage)))})).filter(g=>g.all.some(x=>RS.includes(x.stage)));
 const devMatch=x=>!ui.devOnly||(x.oos&&x.oos.st!="Closed")||(x.pf=="Fail"&&!x.oos);
 const groups=base.map(g=>({...g,rs:g.all.filter(x=>RS.includes(x.stage)&&(tab=="All"||rk(x)==tab)&&devMatch(x)&&sgHit(x))})).filter(g=>g.rs.length).sort(byDue);
 const cnt=RVT.map(t=>base.reduce((a,g)=>a+g.all.filter(x=>RS.includes(x.stage)&&(t=="All"||rk(x)==t)&&devMatch(x)).length,0));
 const PR=x=>x.stage=="Validated",IV=x=>x.stage=="Investigation",UP=x=>!RS.includes(x.stage),n=(g,f)=>g.all.filter(f).length,OP=x=>IV(x)&&x.oos&&x.oos.rc&&!x.oos.dec;
 const allEl=groups.flatMap(g=>g.rs.filter(revEL));
 const selEl=allEl.filter(x=>ui.sel&&ui.sel[x.ar]);
 const revBar=devBar+(allEl.length?`<div class="sbulk-bar"><span><b>${allEl.length}</b> method${allEl.length==1?"":"s"} eligible for bulk approval</span><div class="sbulk-r"><button type="button" class="btn sm o" id="rev_sel_all">${selEl.length===allEl.length?"Clear Selection":"Select All ("+allEl.length+")"}</button><button type="button" class="btn sm" id="rev_bulk_all" ${selEl.length?"":"disabled"}>Approve All Selected${selEl.length?" ("+selEl.length+")":""}</button></div></div>`:"");
 sgPage({pg:"rev",title:"Review / Approval",tabs:RVT,cnt,groups,empty:ui.devOnly?"No open deviations matching this filter":"Nothing pending review",topBar:revBar,onWire:()=>{
  const dt=$("#rev_dev_tg");if(dt)dt.onclick=()=>{ui.devOnly=!ui.devOnly;render()};
  const sa=$("#rev_sel_all");if(sa)sa.onclick=()=>{ui.sel=ui.sel||{};if(selEl.length===allEl.length)allEl.forEach(x=>delete ui.sel[x.ar]);else allEl.forEach(x=>ui.sel[x.ar]=1);render()};
  const ba=$("#rev_bulk_all");if(ba)ba.onclick=()=>{if(!selEl.length)return;modal("Bulk Approval – "+selEl.length+" Method"+(selEl.length==1?"":"s"),`<div class="tblw" style="max-height:260px;overflow:auto"><table class="mini"><thead><tr><th>Schedule</th><th>Point</th><th>Method</th><th>Sample ID</th><th>Result</th><th>Status</th></tr></thead><tbody>${selEl.map(x=>{const pf=x.pf||pfOf(x.lim);return`<tr><td><b>${esc(dashSchedLbl(x))}</b></td><td>${esc(x.loc.split("/").pop())}</td><td>${esc(x.m)}</td><td>${esc(x.ar)}</td><td class="rvc ${resCls(pf)}">${resVal(esc(x.val+" "+(x.u||"")),pf)}</td><td>${resStat(pf)}</td></tr>`}).join("")}</tbody></table></div><div class="sm2" style="margin-top:8px">One electronic signature approves every method listed above across all schedules.</div>`,[{t:"Approve "+selEl.length+" & Sign",cf:{title:"Electronic Signature",msg:`Approve <b>${selEl.length}</b> selected method${selEl.length==1?"":"s"} across schedules and sign electronically?`},f:()=>{selEl.forEach(s=>{const o=s.oos;s.stage="Approved";s.appOn=fmt();s.appBy=ME;if(o){o.st="Closed";o.closed=fmt()}trl(s,"Approved – e-signed by "+ME_ID+(o?" (deviation "+o.dev+" closed)":"")+" · cross-schedule bulk approval",ME);delete ui.sel[s.ar]});aud("E-Signature","Cross-schedule bulk approval of "+selEl.length+" sample(s): "+selEl.map(x=>x.ar).join(", ")+" – signed by "+ME_ID);toast(selEl.length+" method(s) approved and signed");render()}}]);widen()};
 },hx:g=>{const l=lastLogged(g);return`<div class="sh-c"><label>Last Sample Logged On</label><b>${l?esc(l.d):"--"}</b>${l&&l.t?`<span class="sm2">${esc(l.t)}</span>`:""}</div>`},lastCsv:g=>{const l=lastLogged(g);return l?l.d+(l.t?" "+l.t:""):""},stat:x=>stLabel(x),appr:1,minw:1320,w:[13,6,11,11,8,10,12,11,14],
  sel:{ok:revEL,on:x=>!!(ui.sel&&ui.sel[x.ar]),cb:x=>PR(x)?(revEL(x)?`<input type="checkbox" class="rsel" data-ar="${esc(x.ar)}" ${ui.sel&&ui.sel[x.ar]?"checked":""} title="Select for bulk approval">`:`<input type="checkbox" class="rsel" disabled title="Open deviation – investigate before approval">`):""},
  selHd:g=>{const el=g.rs.filter(revEL);if(!el.length)return"";const k=el.filter(x=>ui.sel&&ui.sel[x.ar]).length;return`<span class="bsel">${selAll(g.rs,{sel:{ok:revEL,on:x=>!!(ui.sel&&ui.sel[x.ar])}},"sch","Select all pending methods in this schedule")}<button type="button" class="btn sm" data-bulk="${esc(g.c.id)}|${g.c.due}" ${k?"":"disabled"} title="Approve and e-sign the selected methods together">Approve Selected${k?" ("+k+")":""}</button></span>`},
  cnc:g=>[["Pending Review",n(g,PR),"pl"],["Under Investigation",n(g,IV),"iv"],["Not Yet Submitted",n(g,UP),"ns"]],
  chips:g=>`<span class="cn cn-pl">Pending Review <b>${n(g,PR)}</b></span><span class="cn cn-iv">Under Investigation <b>${n(g,IV)}</b></span><span class="cn cn-ns">Not Yet Submitted <b>${n(g,UP)}</b></span>`,
  lsum:a=>`<span class="c-wa">${a.filter(PR).length} pending review</span><span class="c-iv">${a.filter(IV).length} under investigation</span><span class="c-ns">${a.filter(UP).length} not yet submitted</span>`,
  psum:a=>`${a.filter(x=>!UP(x)).length}/${a.length} methods in review`,
  cols:["Sample ID","Result","Result Status","Logged By / On","Datasheet","Action"],
  tds:x=>{const pf=x.pf||pfOf(x.lim),rsl=rsLinksHtml(x),ht=holdTagsHtml(x),bt=x.batch||(sch(x)&&sch(x).batch)||"";return`<td><b>${esc(x.ar)}</b>${x.isNC?` <span class="em-tag nc">NC</span>`:""}${bt?` <span class="em-tag bt">${esc(bt)}</span>`:""}${ht?` ${ht}`:""}${rsl?`<div style="margin-top:2px">${rsl}</div>`:""}<br>${sstc(x)}</td><td class="rvc ${resCls(pf)}">${resVal(esc(x.val+(x.u?" "+x.u:"")),pf)}</td><td class="rsc">${resStat(pf)}</td><td>${esc(x.rdBy||"--")}<br><span class="sm2">${esc(x.logOn||x.rdOn||"--")}</span></td><td class="dsc">${dsCell(x)}</td><td class="ac">${IV(x)&&x.invReason?`<span class="sm2" style="display:block;max-width:240px;white-space:normal">${esc(x.invReason)}</span>`:""}${x.pf=="Fail"&&!UP(x)?(x.oos?`<div class="sm2">${esc(x.oos.dev)}</div>`:sBtn("dev","Raise Deviation",x,"rd")):""}${x.pf=="Fail"||x.oos?` <button type="button" class="btn sm o" data-rsmp="${esc(x.ar)}" title="Create linked re-sample">Re-Sample</button>`:""} ${PR(x)?sBtn("rev","Review",x):IV(x)?(OP(x)?sBtn("outcome","Decide Outcome",x):sBtn("oos","Investigate",x,"rd"))+" "+sBtn("view","View",x,"g"):sBtn("view","View",x,"g")}</td>`}});
};
/* ---------- bulk approval within a schedule ---------- */
document.addEventListener("change",e=>{const t=e.target;if(!t.classList)return;ui.sel=ui.sel||{};
 if(t.classList.contains("rsel")){if(t.checked)ui.sel[t.dataset.ar]=1;else delete ui.sel[t.dataset.ar];render();return}
 if(t.classList.contains("rsel-all")){const sc=t.closest(t.dataset.scope=="sch"?".sgc":".sgl");sc.querySelectorAll(".rsel:not(:disabled)").forEach(c=>{if(t.checked)ui.sel[c.dataset.ar]=1;else delete ui.sel[c.dataset.ar]});render()}});
const bulkAppr=(id,due)=>{const c=cycles().find(z=>z.id==id&&String(z.due)==due);if(!c)return;const rs=c.rows.filter(x=>ui.sel&&ui.sel[x.ar]&&revEL(x));if(!rs.length){toast("Select at least one method pending review");return}
 const pts=new Set(rs.map(x=>x.loc)).size;
 modal("Bulk Approval – "+esc(c.id+"/"+c.no)+" · "+esc(c.name),kv([["Schedule",esc(c.id+"/"+c.no)+" – "+esc(c.name)],["Due Date",D(c.due)],["Selected",`${rs.length} method(s) across ${pts} sampling point(s)`]])
  +`<div class="tblw"><table class="mini"><thead><tr><th>Sampling Point</th><th>Monitoring Method</th><th>Sample ID</th><th>Result</th><th>Result Status</th><th>Limit Status</th></tr></thead><tbody>${rs.map(x=>{const pf=x.pf||pfOf(x.lim);return`<tr><td><b>${esc(x.loc.split("/").pop())}</b></td><td>${esc(x.m)}</td><td>${esc(x.ar)}</td><td class="rvc ${resCls(pf)}">${resVal(esc(x.val+" "+(x.u||"")),pf)}</td><td>${resStat(pf)}</td><td>${sp(x.lim||"Within Limit")}</td></tr>`}).join("")}</tbody></table></div>`
  +`<div class="sm2" style="margin-top:8px">One electronic signature approves every method listed above. Methods with an open deviation cannot be selected.</div>`,
  [{t:"Approve "+rs.length+" & Sign",cf:{title:"Electronic Signature",msg:`Approve ${rs.length} method(s) of schedule ${esc(c.id+"/"+c.no)} and sign electronically.`},f:m=>{if(!__uiHandlers.onConfirm&&m.querySelector("#ep")&&!m.querySelector("#ep").value){toast("Password is required to sign");return false}
   rs.forEach(s=>{const o=s.oos;s.stage="Approved";s.appOn=fmt();s.appBy=ME;if(o){o.st="Closed";o.closed=fmt()}trl(s,"Approved – e-signed by "+ME_ID+(o?" (deviation "+o.dev+" closed)":"")+" · bulk approval",ME);delete ui.sel[s.ar]});
   aud("E-Signature","Bulk approval of "+rs.length+" sample(s) in "+c.id+"/"+c.no+" – "+rs.map(x=>x.ar).join(", ")+" – signed by "+ME_ID);toast(rs.length+" method(s) approved and signed");render()}}]);widen()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-bulk]");if(!b)return;e.stopPropagation();const[id,due]=b.dataset.bulk.split("|");bulkAppr(id,due)});
/* ===== COA: one certificate per schedule cycle (schedule + due date), built from the approved results ===== */
db.coaCfg=db.coaCfg||{title:"CERTIFICATE OF ANALYSIS – ENVIRONMENTAL MONITORING",docNo:"EM/COA/001",ver:"1.0",
 hdr:{sid:1,name:1,freq:1,tol:1,due:1,period:1,locs:1,pts:1,meth:1,state:1,gen:1,start:0,end:0,ind:0},
 ftr:{legend:1,prep:1,appr:1,note:1,stamp:1},
 note:"This certificate is system generated from reviewed and approved environmental monitoring results. Results relate only to the samples monitored in this schedule cycle.",
 ftxt:"Lab Iconics · Quality Control – Microbiology"};
const HF=[["sid","Schedule ID"],["name","Schedule Name"],["freq","Schedule Frequency"],["tol","Tolerance Period"],["due","Due Date"],["start","Schedule Start Date"],["end","Schedule End Date"],["period","Sampling Period"],["locs","Monitoring Locations"],["pts","Sampling Points"],["meth","Monitoring Methods"],["state","Sampling State"],["ind","Industry"],["gen","Generated On / By"]];
const FF=[["legend","Result status legend"],["prep","Prepared By (signature block)"],["appr","Reviewed / Approved By (signature block)"],["note","Disclaimer note"],["stamp","Footer text and system stamp"]];
const hv=(k,r)=>({sid:esc(r.sid+"/"+r.cno),name:esc(r.name),freq:esc(r.freq),tol:r.tol+" Days",due:D(r.due),start:r.start?D(r.start):"--",end:r.end?D(r.end):"--",period:esc(r.period||"--"),locs:r.nloc,pts:r.npt,meth:r.nm,state:esc([...new Set(r.rows.map(x=>x.state).filter(Boolean))].join(", ")||"--"),ind:esc(r.ind),gen:esc(r.genOn+" · "+r.genBy)})[k];
/* limit columns for one method, taken from what was entered at Monitoring Location registration */
const qlim=s=>{const md=mdef(s);
 if(md.pass)return{q:1,al:"",ac:"",desc:md.pass.map(esc).join(", ")};
 if(md.limits){const L=md.limits,t=k=>(L[k]||[]).map(limCond).join("; ")||"--",d=k=>(L[k]||[]).map(r=>esc(r.desc||"")).filter(Boolean).join("; "),parts=["alert","action"].filter(k=>d(k));
  return{q:0,al:t("alert"),ac:t("action"),desc:parts.length==1?d(parts[0]):parts.map(k=>(k=="alert"?"Alert: ":"Action: ")+d(k)).join("<br>")||"--"}}
 const L=limInfo(s);return{q:0,al:L.al!=null?"&gt; "+L.al+" CFU":"--",ac:L.ac!=null?"&gt; "+L.ac+" CFU":"--",desc:"Default limits for "+esc(s.g)}};
const coaApproved=x=>x.stage=="Approved"||x.stage=="COA Generated";
const coaPending=c=>c.rows.filter(x=>!coaApproved(x)&&x.stage!="Not Performed"&&x.stage!="Terminated"&&x.stage!="Voided");
const coaReady=c=>c.rows.some(coaApproved); /* a COA/Report can be generated as soon as at least one method is approved – voided samples are excluded and never block a full COA */
/* a schedule cycle can have several COA/Reports: one full COA, or partial COAs (xxxx-1P, xxxx-2P ...) issued as methods are certified */
const coasOf=c=>db.coas.filter(r=>r.sid==c.id&&r.due==c.due);
const coaOf=c=>coasOf(c)[0];
const coaDone=c=>new Set(coasOf(c).flatMap(r=>r.rows.map(x=>x.k)));
const coaLeft=c=>{const d=coaDone(c);return coaRowsOf(c).filter(r=>!d.has(r.k))};
/* Generate COA/Report stays available while any approved method of the cycle is still not covered by a generated COA */
const coaCanGen=c=>coaReady(c)&&coaLeft(c).some(r=>r.status!="Not Performed");
const coaStat=c=>coasOf(c).length?(coaCanGen(c)||coaPending(c).length?"Partially Generated":"COA Generated"):coaReady(c)?"Ready for COA":"Pending Approval";
/* number / label the next COA for a cycle: full COA when it covers every approved method in one go, otherwise partial COA <base>-<n>P */
const coaPlan=(c,chosen)=>{const prev=coasOf(c),ks=new Set(chosen.map(r=>r.k)),tot=coaRowsOf(c).filter(r=>r.status!="Not Performed").length+coaPending(c).length,
 rest=coaLeft(c).filter(r=>r.status!="Not Performed"&&!ks.has(r.k)).length+coaPending(c).length,partial=prev.length>0||rest>0,part=prev.length?Math.max(0,...prev.map(r=>r.part||0))+1:1,
 base=prev.length?(prev[0].base||prev[0].no):"COA-26-"+String(seq.coa+1).padStart(4,"0");
 return{base,part,partial,rest,tot,no:partial?base+"-"+part+"P":base}};
const coaRowsOf=c=>c.rows.filter(x=>coaApproved(x)||x.stage=="Not Performed").map(x=>{const l=db.locs.find(z=>z.id==PI(x.loc).loc)||{},q=qlim(x),np=x.stage=="Not Performed";
 return{k:db.samples.indexOf(x),isNC:!!x.isNC,state:stOf(x),lid:PI(x.loc).loc,b:l.b||"--",dept:l.dept||"--",room:l.r||"--",pt:x.loc.split("/").pop(),g:x.g,m:x.m,ar:x.ar||"--",...q,res:np?"--":typeof x.val=="number"?x.val+" "+x.u:esc(x.val),status:np?"Not Performed":(x.pf||pfOf(x.lim)),why:np?(x.reason||""):""}}).sort((a,b)=>a.lid<b.lid?-1:a.lid>b.lid?1:a.isNC-b.isNC||((a.pt<b.pt)?-1:a.pt>b.pt?1:0));
const coaSum=rows=>{const n=t=>rows.filter(r=>r.status==t).length,m=t=>rows.filter(r=>r.state==t).length;return`<div class="cd-sum"><span>Total methods <b>${rows.length}</b></span><span class="Pass">Pass <b>${n("Pass")}</b></span><span class="UnderAlertLimit">Under Alert Limit <b>${n("Under Alert Limit")}</b></span><span class="Fail">Fail <b>${n("Fail")}</b></span><span style="color:#7c3aed">Not Performed <b>${n("Not Performed")}</b></span><span class="cd-s2">${sstc("At Rest")} <b>${m("At Rest")}</b></span><span class="cd-s2">${sstc("In Operation")} <b>${m("In Operation")}</b></span></div>`};
/* body: location header row (building / department), then room + sampling point / method rows with the sampling state */
const coaBody=rows=>{const by={};rows.forEach(r=>{(by[r.lid]=by[r.lid]||[]).push(r)});
 return`<table class="cdb"><colgroup>${[11,19,10,8,8,18,12,14].map(w=>`<col style="width:${w}%">`).join("")}</colgroup><thead><tr><th rowspan="2">Area</th><th rowspan="2">Sampling Point / Method</th><th rowspan="2">Sampling State</th><th colspan="2">Limit</th><th rowspan="2">Limit Description</th><th rowspan="2">Result</th><th rowspan="2">Status</th></tr><tr><th>Alert</th><th>Action</th></tr></thead><tbody>${Object.keys(by).map(lid=>{const a=by[lid],h=a[0];
  return`<tr class="cd-loc"><td colspan="8"><b>${esc(lid)}</b> &nbsp;·&nbsp; Building: <b>${esc(h.b)}</b> &nbsp;·&nbsp; Department: <b>${esc(h.dept)}</b></td></tr>`+a.map((r,i)=>`<tr>${i?"":`<td rowspan="${a.length}" class="cd-room"><b>${esc(h.room)}</b></td>`}<td class="cd-pm"><b>${esc(r.pt)}</b>${r.isNC?` <span class="em-tag nc">NC</span>`:""} – ${esc(r.m)}<span>${esc(r.ar)} · ${esc(r.g)}</span></td><td>${sstc(r.state)||"--"}</td>${r.q?`<td colspan="2" class="cd-q">Qualitative</td>`:`<td>${r.al}</td><td>${r.ac}</td>`}<td class="cd-d">${r.desc}</td><td class="${r.status=="Not Performed"?"":"rvc "+resCls(r.status)}">${r.status=="Not Performed"?"<b>--</b>":resVal(r.res,r.status)}</td><td>${sp(r.status)}${r.why?`<span class="cd-w">${esc(r.why)}</span>`:""}</td></tr>`).join("")}).join("")}</tbody></table>`};
const COALOGO='<svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true"><rect x="1" y="1" width="32" height="32" fill="#0b4560" stroke="#2aa5d8" stroke-width="2"/><rect x="1" y="17" width="16" height="16" fill="#f5a623"/><path d="M11 6v17h13" stroke="#fff" stroke-width="4" fill="none"/></svg>';
const partBanner=r=>{const n=r.rows.filter(x=>x.status!="Not Performed").length;return`<div class="cd-part">PARTIAL COA – Part ${r.part}P <span>· certifies ${n} of ${r.tot} method(s) of this schedule cycle. The remaining methods are certified in the other part(s) of ${esc(r.base)}.</span></div>`};
const coaDoc=r=>{const c=r.cfg,h=c.hdr,f=c.ftr,btList=[...new Set((r.rows||[]).map(x=>{const sm=db.samples[x.k];return sm&&(sm.batch||(sch(sm)&&sch(sm).batch))||""}).filter(Boolean))],flds=[["COA No.",`<b>${esc(r.no)}</b>`]].concat(btList.length?[["Batch / Campaign",esc(btList.join(", "))]]:[]).concat(HF.filter(([k])=>h[k]).map(([k,l])=>[l,hv(k,r)])),
 ncFail=r.rows.some(x=>x.isNC&&x.status=="Fail"),
 ap=r.approvers.length?r.approvers.map(a=>`${esc(a.n)}<span>${esc(a.on)}</span>`).join(""):"--";
 return`<div class="cd"><div class="cd-top"><div class="cd-brand">${COALOGO}<div><b>Lab Iconics</b><span>Environmental Monitoring</span></div></div><div class="cd-ttl">${esc(c.title)}</div><div class="cd-doc">Doc. No.: <b>${esc(c.docNo)}</b><br>Version: <b>${esc(c.ver)}</b></div></div>
${r.partial?partBanner(r):""}${ncFail?`<div class="note-r" style="margin:8px 0"><b>Negative Control Alert:</b> A blank/control plate in this cycle showed growth (Fail). QA review of media sterility and handling is advised.</div>`:""}<div class="cd-kv">${flds.map(([k,v])=>`<div><label>${k}</label><b>${v}</b></div>`).join("")}</div>${coaBody(r.rows)}
<div class="cd-ft">${f.legend?`<div class="cd-lg"><b>Result status:</b> <span class="Pass">Pass</span> – within the registered limits · <span class="UnderAlertLimit">Under Alert Limit</span> – alert limit crossed, action limit not crossed · <span class="Fail">Fail</span> – action limit crossed (deviation raised). For qualitative tests only the pass limit description applies.</div>`:""}${f.prep||f.appr?`<div class="cd-sg">${f.prep?`<div><label>Prepared By</label><b>${esc(r.genBy)}<span>${esc(r.genOn)}</span></b></div>`:""}${f.appr?`<div><label>Reviewed / Approved By</label><b>${ap}</b></div>`:""}</div>`:""}${f.note&&c.note?`<div class="cd-nt">${esc(c.note)}</div>`:""}${f.stamp?`<div class="cd-st"><span>${esc(c.ftxt||"")}</span><span>${esc(r.no)} · Generated ${esc(r.genOn)}</span></div>`:""}<div class="cd-pr"></div></div></div>`};
/* printing: every print is logged against the COA/Report (printed copy no., by whom, when, reprint reason) */
const coaLogOf=r=>{
 if(Array.isArray(r.printLog)&&r.printLog.length)return r.printLog;
 if(r.prints>0){
  const parts=(r.lastPrint||"").split(" · "),on=parts[0]||"--",by=parts[1]||"--",a=[];
  for(let i=1;i<=r.prints;i++)a.push({copy:i,by:i==r.prints?by:"--",on:i==r.prints?on:"--",reason:i>1?"Not recorded (prior print)":""});
  return a;
 }
 return [];
};
const coaPrintLogHtml=r=>{
 const log=coaLogOf(r),n=r.prints||log.length;
 const badge=n?`<span class="coa-plog-b on">Printed ${n} ${n==1?"time":"times"}</span>`:`<span class="coa-plog-b">Not printed yet</span>`;
 const body=log.length
  ? `<div class="tblw"><table class="coa-plog-t"><thead><tr><th>Copy #</th><th>Printed By</th><th>Date / Time</th><th>Print Type</th><th>Reason for Reprint</th></tr></thead><tbody>${log.map(e=>`<tr><td><b>Copy ${e.copy}</b></td><td>${esc(e.by||"--")}</td><td>${esc(e.on||"--")}</td><td><span class="coa-ptag ${e.copy>1?"rep":"ini"}">${e.copy>1?"Reprint":"Initial Print"}</span></td><td>${e.copy>1?esc(e.reason||"Not provided"):`<span class="sm2">—</span>`}</td></tr>`).join("")}</tbody></table></div>`
  : `<div class="coa-plog-e">This COA/Report has not been printed yet. Every print will be recorded here with who printed it, date/time, and reason for reprinting.</div>`;
 return `<div class="coa-plog"><div class="coa-plog-h"><b>Print Log</b>${badge}</div>${body}</div>`;
};
const printNow=(r,o,reason)=>{
 const now=fmt(),rmk=String(reason!=null?reason:(CONF.remark||"")).trim();
 r.prints=(r.prints||0)+1;r.lastPrint=now+" · "+ME;
 r.printLog=coaLogOf(r).slice();
 r.printLog.push({copy:r.prints,by:ME,on:now,reason:r.prints>1?rmk:""});
 const pr=o.querySelector(".cd-pr");if(pr)pr.textContent="Printed copy "+r.prints+" · printed by "+ME+" on "+now;
 const pl=o.querySelector(".coa-plog");if(pl)pl.outerHTML=coaPrintLogHtml(r);
 aud("COA","Printed "+r.no+" – copy "+r.prints+(r.prints>1&&rmk?" (Reason: "+rmk+")":""));
 document.body.classList.add("pcoa");try{doPrint()}finally{document.body.classList.remove("pcoa")}render()};
const coaPick=(c,prev)=>{const rs=coasOf(c);modal((prev?"Print – ":"View – ")+esc(c.id+"/"+c.no)+" – COA/Report parts",`<div class="flow">This schedule cycle has <b>${rs.length}</b> generated COA/Reports. Select the one to ${prev?"print":"view"}.</div><div class="tblw"><table class="cdt"><thead><tr><th>COA No.</th><th>Type</th><th>Methods</th><th>Generated On / By</th><th>Print Status</th><th>Action</th></tr></thead><tbody>${rs.map((r,i)=>`<tr><td><b>${esc(r.no)}</b></td><td>${r.partial?"Partial – "+r.part+"P":"Full"}</td><td>${r.nm}</td><td>${esc(r.genOn)}<div class="sm2">${esc(r.genBy)}</div></td><td>${r.prints?"Printed ×"+r.prints:"Not Printed"}</td><td><button type="button" class="btn sm" data-pk="${i}">${prev?"Print Preview":"View"}</button></td></tr>`).join("")}</tbody></table></div>`,[]);widen();lastModal().querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>ACT.vcoa(rs[+b.dataset.pk],prev))};
ACT.vcoa=(x,prev)=>{let r=x.cfg?x:null;if(!r){const a=coasOf(x);if(!a.length)return;if(a.length>1)return coaPick(x,prev);r=a[0]}
 modal((prev?"Print Preview – ":"")+esc(r.no)+" – "+esc(r.name),(prev?`<div class="flow">Check the layout, then click <b>Print</b>. Every print is recorded against this COA/Report.</div>`:"")+coaDoc(r)+coaPrintLogHtml(r),[{t:"Print",cf:{get title(){return (r.prints||0)>=1?"Reprint COA/Report":"Print COA/Report"},req:true,get msg(){const n=(r.prints||0)+1;return`Print <b>${esc(r.no)}</b>?<span class="cfs">This will be recorded as printed copy ${n}${n>1?" (Reprint – enter reason for reprinting in the Remark field above).":"."}</span>`}},f:o=>{printNow(r,o,CONF.remark);return false}}]);widen()};
ACT.pcoa=x=>ACT.vcoa(x,1);
const coaRec=(c,rows,no,pl)=>{pl=pl||{};const pick=new Set(rows.map(r=>r.k)),smp=c.rows.filter(x=>pick.has(db.samples.indexOf(x))),am={},ms=smp.flatMap(x=>[x.sm&&x.sm.start,x.cAt]).filter(Boolean);
  smp.filter(coaApproved).forEach(x=>{if(x.appBy)am[x.appBy]=x.appOn||""});
  return{no,base:pl.base||no,part:pl.partial?pl.part:0,partial:!!pl.partial,tot:pl.tot||rows.filter(r=>r.status!="Not Performed").length,sid:c.id,cno:c.no,due:c.due,name:c.name,freq:"Every "+c.freq,tol:parseInt(c.tol),start:c.start,end:c.end,nloc:new Set(rows.map(r=>r.lid)).size,npt:new Set(rows.map(r=>r.lid+"/"+r.pt)).size,nm:rows.length,ind,period:ms.length?fT(Math.min(...ms))+" → "+fT(Math.max(...ms)):"--",genOn:fmt(),genBy:ME,approvers:Object.keys(am).map(n=>({n,on:am[n]})),rows,printLog:[],cfg:JSON.parse(JSON.stringify(db.coaCfg)),smp}};
const issueCOA=(c,chosen)=>{const pl=coaPlan(c,chosen),no=pl.no;if(!coasOf(c).length)seq.coa++;const rec=coaRec(c,chosen,no,pl),smp=rec.smp;delete rec.smp;
 db.coas.push(rec);smp.filter(coaApproved).forEach(x=>{x.stage="COA Generated";x.coa=no;trl(x,"COA "+no+" generated for schedule cycle "+c.id+"/"+c.no,ME)});
 aud("COA","Generated "+(pl.partial?"partial COA ":"")+no+" for "+c.id+"/"+c.no+" ("+chosen.length+" methods)");return rec};
ACT.gcoa=c=>{if(coasOf(c).length&&!coaCanGen(c))return ACT.vcoa(c);
 if(!coaReady(c))return toast("No method is approved yet – the COA/Report can be generated once at least one method is approved");
 const all=coaLeft(c),lids=[...new Set(all.map(r=>r.lid))],ck=r=>`<input type="checkbox" class="cs-m" data-k="${r.k}" data-l="${esc(r.lid)}" checked>`;
 const sel=`<div class="flow">Select the monitoring locations and methods to certify. The preview updates as you select. Methods you leave unticked stay pending: the COA/Report is then issued as a <b>partial COA</b> (<b>1P</b>, <b>2P</b> …) and <b>Generate COA/Report</b> stays enabled until every approved method of this schedule cycle is covered by a generated COA (methods still in progress can be certified later in a further partial COA). Generated COA/Reports are available under <b>View COA</b>.</div>
<div class="tblw" style="max-height:230px;overflow:auto;margin-bottom:10px"><table class="gt cs-t"><thead><tr><th style="width:34px"><input type="checkbox" id="cs_all" checked title="Select all"></th><th>Monitoring Location / Sampling Point</th><th>Method</th><th>Sampling State</th><th>Sample ID</th><th>Result</th><th>Status</th></tr></thead><tbody>${lids.map(l=>`<tr style="background:var(--sub)"><td><input type="checkbox" class="cs-l" data-l="${esc(l)}" checked></td><td colspan="6">${lk(l)} <span class="sm2">· ${all.filter(r=>r.lid==l).length} method(s)</span></td></tr>`+all.filter(r=>r.lid==l).map(r=>`<tr><td>${ck(r)}</td><td>${esc(r.pt)}</td><td>${esc(r.m)}</td><td>${sstc(r.state)||"--"}</td><td>${esc(r.ar)}</td><td class="${r.status=="Not Performed"?"":"rvc "+resCls(r.status)}">${r.status=="Not Performed"?"--":resVal(r.res,r.status)}</td><td>${sp(r.status)}</td></tr>`).join("")).join("")}</tbody></table></div>
<div id="cs_msg" class="sm2" style="margin-bottom:8px"></div><div class="sec"><h2>Preview</h2></div><div class="flow" style="margin-bottom:8px">PREVIEW – not yet issued. The COA No. is assigned when you generate.</div><div id="cs_pv" style="max-height:52vh;overflow:auto"></div>`;
 let chosen=all;
 modal("Generate Environmental COA/Report – "+esc(c.id+"/"+c.no),kv([["Schedule",esc(c.id+"/"+c.no)+" – "+esc(c.name)],["Due Date",D(c.due)],["Methods available for this COA",all.length],["Monitoring Locations",lids.length]].concat(coasOf(c).length?[["COA/Reports already generated",coasOf(c).map(r=>esc(r.no)).join(", ")]]:[]))+sel,
 [{t:"Generate COA/Report",cf:{title:"Confirm COA/Report Generation",get msg(){return`Generate the COA/Report for schedule <b>${esc(c.id+"/"+c.no)}</b>?<span class="cfs">${chosen.length} method(s) across ${new Set(chosen.map(r=>r.lid)).size} location(s) will be certified. ${(()=>{const p=coaPlan(c,chosen);return p.partial?"It will be issued as <b>partial COA "+p.part+"P</b>"+(p.rest?"; the remaining "+p.rest+" method(s) (still in progress or approved later) can be certified in a further partial COA.":" and completes this schedule cycle."):"This covers every approved method of the cycle."})()}</span>`}},f:()=>{
  if(!chosen.some(r=>r.status!="Not Performed")){toast("Select at least one approved method to generate the COA/Report");return false}
  const rec=issueCOA(c,chosen);toast("COA/Report "+rec.no+" generated – available under Reports › COA Reports");render();ACT.vcoa(rec)}}]);
 widen();const o=lastModal(),pv=o.querySelector("#cs_pv"),msg=o.querySelector("#cs_msg"),gb=[...o.querySelectorAll(".ft .btn")][0];
 const upd=()=>{const ks=new Set([...o.querySelectorAll(".cs-m:checked")].map(x=>+x.dataset.k));chosen=all.filter(r=>ks.has(r.k));
  o.querySelectorAll(".cs-l").forEach(l=>{const m=[...o.querySelectorAll(".cs-m")].filter(x=>x.dataset.l==l.dataset.l),n=m.filter(x=>x.checked).length;l.checked=n==m.length;l.indeterminate=n>0&&n<m.length});
  const A=o.querySelector("#cs_all"),t=o.querySelectorAll(".cs-m").length;A.checked=chosen.length==t;A.indeterminate=chosen.length>0&&chosen.length<t;
  const ok=chosen.some(r=>r.status!="Not Performed");gb.disabled=!ok;
  msg.innerHTML=`<b>${chosen.length}</b> of ${all.length} method(s) selected · <b>${new Set(chosen.map(r=>r.lid)).size}</b> of ${lids.length} location(s)`+(ok?(()=>{const p=coaPlan(c,chosen);return p.partial?` <span class="Pending">– will be issued as <b>partial COA ${p.part}P</b>`+(p.rest?`; ${p.rest} method(s) stay pending for a further COA</span>`:`; completes this schedule cycle</span>`):""})():` <span class="Rejected">– select at least one approved method</span>`);
  pv.innerHTML=chosen.length?(()=>{const p=coaPlan(c,chosen);return coaDoc(coaRec(c,chosen,"DRAFT"+(p.partial?"-"+p.part+"P":""),p))})():'<div class="empty">Nothing selected – no preview</div>'};
 o.addEventListener("change",e=>{const t=e.target;if(t.id=="cs_all")o.querySelectorAll(".cs-m").forEach(x=>x.checked=t.checked);else if(t.classList.contains("cs-l"))o.querySelectorAll(".cs-m").forEach(x=>{if(x.dataset.l==t.dataset.l)x.checked=t.checked});else if(!t.classList.contains("cs-m"))return;upd()});
 upd()};
const coaCfgUI=()=>{const c=db.coaCfg;
 modal("COA Header / Footer Configuration",`<div class="flow">Header and footer are saved with each COA when it is generated; changing them does not alter COAs already issued. The body (areas, limits, results and status) is always generated from the approved results.</div>
<div class="sec"><h2>Header</h2></div>${fld("Report Title",`<input class="i" id="cg_t" maxlength="120" value="${esc(c.title)}">`)}${fld("Document No.",`<input class="i" id="cg_d" maxlength="40" value="${esc(c.docNo)}">`)}${fld("Version",`<input class="i" id="cg_v" maxlength="10" value="${esc(c.ver)}">`)}
<div class="f"><label>Header Fields</label><div class="cg-g">${HF.map(([k,l])=>`<label class="cg-i"><input type="checkbox" data-h="${k}" ${c.hdr[k]?"checked":""}> ${l}</label>`).join("")}</div></div>
<div class="sec"><h2>Footer</h2></div><div class="f"><label>Footer Sections</label><div class="cg-g">${FF.map(([k,l])=>`<label class="cg-i"><input type="checkbox" data-f="${k}" ${c.ftr[k]?"checked":""}> ${l}</label>`).join("")}</div></div>${fld("Disclaimer Note",ta("cg_n"))}${fld("Footer Text",`<input class="i" id="cg_x" maxlength="150" value="${esc(c.ftxt)}">`)}<div class="sm2">COA No. is always shown in the header.</div>`,
 [{t:"Save Configuration",pre:o=>{clearFErrs(o);const tEl=o.querySelector("#cg_t");if(!tEl.value.trim()){setFErr(tEl,"Please enter Report Title (max 120 chars).");focusFirstErr(o);return false}return true},f:o=>{const tEl=o.querySelector("#cg_t"),t=tEl.value.trim();if(!t){setFErr(tEl,"Please enter Report Title (max 120 chars).");focusFirstErr(o);return false}
  c.title=t;c.docNo=o.querySelector("#cg_d").value.trim();c.ver=o.querySelector("#cg_v").value.trim();c.note=o.querySelector("#cg_n").value.trim();c.ftxt=o.querySelector("#cg_x").value.trim();
  o.querySelectorAll("[data-h]").forEach(x=>c.hdr[x.dataset.h]=x.checked?1:0);o.querySelectorAll("[data-f]").forEach(x=>c.ftr[x.dataset.f]=x.checked?1:0);
  aud("COA","COA header / footer configuration updated");toast("COA header / footer configuration saved")}}]);
 lastModal().querySelector("#cg_n").value=c.note};
/* a schedule cycle appears in Environmental COA/Report only when no method is still in progress:
   every method is Approved, Not Performed or Terminated (and at least one is Approved) */
const coaListed=c=>!!coaOf(c)||coaReady(c);
const lcell=c=>{const g={};c.rows.filter(x=>x.stage!="Terminated"&&x.stage!="Voided").forEach(x=>{const l=PI(x.loc).loc;(g[l]=g[l]||new Set()).add(x.loc.split("/").pop())});return Object.keys(g).map(l=>`<div class="lsp">${lk(l)} – ${[...g[l]].map(esc).join(", ")}</div>`).join("")};
const relOf=r=>r.partial?"Partially Released":"Fully Released";
const coaDraftPreview=c=>{
 const chosen=coaLeft(c);if(!chosen.some(r=>r.status!="Not Performed"))return ACT.vcoa(c);
 const pl=coaPlan(c,chosen),draft=coaRec(c,chosen,"PREVIEW"+(pl.partial?"-"+pl.part+"P":""),pl);
 modal("COA Quick Preview – "+esc(c.id+"/"+c.no),`<div class="flow">One-click preview of all approved methods ready for release. ${pl.partial?`This will issue as <b>partial COA ${pl.part}P</b>.`:`This covers the entire schedule cycle.`}</div>`+coaDoc(draft),
  [{t:"Generate & Release COA",cf:{title:"Confirm COA Release",msg:`Generate and release COA/Report for <b>${esc(c.id+"/"+c.no)}</b> (${chosen.length} method(s))?`},f:()=>{const rec=issueCOA(c,chosen);toast("COA/Report <b>"+esc(rec.no)+"</b> released – available under Reports › COA Reports");render();ACT.vcoa(rec)}}]);
 widen();
};
const coaBatchReleaseModal=listCycles=>{
 const ready=listCycles.filter(c=>coaCanGen(c)&&coaLeft(c).some(r=>r.status!="Not Performed"));
 if(!ready.length)return toast("No ready schedules selected for batch COA release.");
 const body=`<div class="flow">Review the selected schedule cycles below. Click <b>Preview</b> on any row to inspect the full certificate before releasing all <b>${ready.length}</b> COA/Reports with one electronic signature.</div>
  <div class="tblw"><table class="mini"><thead><tr><th>Schedule ID</th><th>Schedule Name</th><th>Due Date</th><th>Methods</th><th>Release Type</th><th>Preview</th></tr></thead><tbody>${ready.map((c,i)=>{const ch=coaLeft(c),pl=coaPlan(c,ch);return`<tr><td><b>${esc(c.id+"/"+c.no)}</b></td><td>${esc(c.name)}</td><td>${D(c.due)}</td><td><b>${ch.filter(r=>r.status!="Not Performed").length}</b> approved</td><td>${pl.partial?sp("Partial COA "+pl.part+"P"):sp("Full Release")}</td><td><button type="button" class="btn sm g" data-bcp="${i}">Preview</button></td></tr>`}).join("")}</tbody></table></div>`;
 modal("Batch COA Preview & Release – "+ready.length+" Schedule"+(ready.length==1?"":"s"),body,
  [{t:`Release All ${ready.length} COAs`,cf:{title:"Batch COA Release – Electronic Signature",msg:`Release <b>${ready.length}</b> COA/Report${ready.length==1?"":"s"} in one batch?<span class="cfs">One electronic signature generates and archives every selected certificate under Reports › COA Reports.</span>`},f:()=>{
   const issued=[];ready.forEach(c=>{const ch=coaLeft(c);if(ch.some(r=>r.status!="Not Performed"))issued.push(issueCOA(c,ch))});
   if(ui.coaSel)ui.coaSel.clear();
   aud("COA","Batch released "+issued.length+" COA(s): "+issued.map(r=>r.no).join(", "));
   toast("Batch released <b>"+issued.length+"</b> COA/Report"+(issued.length==1?"":"s")+": "+issued.slice(0,3).map(r=>esc(r.no)).join(", ")+(issued.length>3?"…":""));
   render();
  }}]);
 widen();const o=lastModal();if(o)o.querySelectorAll("[data-bcp]").forEach(b=>b.onclick=()=>coaDraftPreview(ready[+b.dataset.bcp]));
};
PAGES.coa=()=>{
 const data=cycles().filter(coaListed).sort((a,b)=>a.due<b.due?1:a.due>b.due?-1:a.id<b.id?-1:1);
 const ckOf=c=>c.id+"|"+c.due;
 const sel=ui.coaSel instanceof Set?ui.coaSel:(ui.coaSel=new Set());
 const elig=data.filter(c=>coaCanGen(c)&&coaLeft(c).some(r=>r.status!="Not Performed"));
 const eligSet=new Set(elig.map(ckOf));
 [...sel].forEach(k=>{if(!eligSet.has(k))sel.delete(k)});
 list({title:"Environmental COA/Report",tabs:["All","Ready for COA","Partially Generated","COA Generated"],key:coaStat,cols:[`<input type="checkbox" id="coa_all" title="Select all ready for COA" ${elig.length&&elig.every(c=>sel.has(ckOf(c)))?"checked":""}>`,"Schedule ID","Schedule Name","Due Date","Monitoring Location - Sampling Points","Methods Approved","COA No.","Status","Action"],data,
  row:c=>{const ap=c.rows.filter(coaApproved).length,np=c.rows.filter(x=>x.stage=="Not Performed").length,vd=c.rows.filter(x=>x.stage=="Voided").length,rs=coasOf(c),can=coaCanGen(c),gen=c.rows.filter(x=>x.stage=="COA Generated").length,k=ckOf(c),ok=eligSet.has(k);
   return[ok?`<input type="checkbox" class="coa-ck" data-ck="${esc(k)}" ${sel.has(k)?"checked":""}>`:`<span class="sm2">—</span>`,`<b>${c.id}/${c.no}</b>`,esc(c.name),D(c.due),lcell(c),`${ap} / ${c.rows.length-np-vd}`+(np?` <span class="sm2">(+${np} not performed)</span>`:"")+(vd?` <span class="sm2">(+${vd} voided)</span>`:"")+(rs.length?`<div class="sm2">COA generated: <b>${gen}</b> of ${ap}</div>`:""),rs.length?rs.map(r=>`<b>${esc(r.no)}</b>`).join("<br>"):"--",sp(coaStat(c)),
   `<div class="acts2">${ok?`<button class="btn sm g" data-cprev="${esc(k)}">Preview</button> `:""}<button class="btn sm" data-a="gcoa" ${can||!rs.length?"":'disabled title="Every approved method is already covered by a generated COA/Report"'}>Generate COA/Report</button> <button class="btn sm g" data-a="vcoa" ${rs.length?"":"disabled"}>View COA</button> <button class="btn sm g" data-a="pcoa" ${rs.length?"":"disabled"}>Print</button></div>`]},
  click:c=>coasOf(c).length?ACT.vcoa(c):coaDraftPreview(c),fields:[["Schedule ID",c=>c.id+"/"+c.no],["Schedule Name",c=>c.name],["Due Date",c=>D(c.due)],["Monitoring Location - Sampling Points",c=>c.rows.map(x=>x.loc).join(" ")],["Methods Approved",c=>c.rows.filter(coaApproved).length+" / "+c.rows.filter(x=>x.stage!="Not Performed"&&x.stage!="Voided").length],["COA No.",c=>coasOf(c).map(r=>r.no).join(" ")],["Status",c=>coaStat(c)]],
  gdates:[{l:"Release Generated On",f:c=>coasOf(c).map(r=>pD((r.genOn||"").slice(0,11)))},{l:"Due Date",f:c=>c.due}],
  empty:"No schedule is ready yet – a schedule is listed here as soon as at least one of its methods is approved"});
 const pg=$("#pg");if(!pg)return;
 const tw=pg.querySelector(".tblw");
 if(tw&&elig.length){
  tw.insertAdjacentHTML("beforebegin",`<div class="sbulk-bar" id="coa_bbar"><span><b id="coa_sel_n">${sel.size}</b> of <b>${elig.length}</b> ready schedule${elig.length==1?"":"s"} selected for batch COA release</span><div class="sbulk-r"><button type="button" class="btn sm g" id="coa_sel_all">${elig.every(c=>sel.has(ckOf(c)))?"Clear Selection":"Select All Ready ("+elig.length+")"}</button><button type="button" class="btn sm" id="coa_batch_btn" ${sel.size?"":"disabled"}>Batch Preview & Release (${sel.size})</button></div></div>`);
 }
 const syncBar=()=>{
  const nEl=pg.querySelector("#coa_sel_n"),bBtn=pg.querySelector("#coa_batch_btn"),aBtn=pg.querySelector("#coa_sel_all"),allCk=pg.querySelector("#coa_all");
  const allOn=elig.length>0&&elig.every(c=>sel.has(ckOf(c)));
  if(nEl)nEl.textContent=String(sel.size);
  if(bBtn){bBtn.disabled=!sel.size;bBtn.textContent=`Batch Preview & Release (${sel.size})`}
  if(aBtn)aBtn.textContent=allOn?"Clear Selection":`Select All Ready (${elig.length})`;
  if(allCk){allCk.checked=allOn;allCk.indeterminate=sel.size>0&&!allOn}
 };
 pg.querySelectorAll(".coa-ck").forEach(el=>el.addEventListener("change",e=>{e.stopPropagation();if(el.checked)sel.add(el.dataset.ck);else sel.delete(el.dataset.ck);syncBar()}));
 pg.querySelectorAll(".coa-ck").forEach(el=>el.addEventListener("click",e=>e.stopPropagation()));
 const allCk=pg.querySelector("#coa_all");if(allCk)allCk.addEventListener("change",e=>{e.stopPropagation();if(allCk.checked)elig.forEach(c=>sel.add(ckOf(c)));else sel.clear();pg.querySelectorAll(".coa-ck").forEach(x=>x.checked=sel.has(x.dataset.ck));syncBar()});
 const saBtn=pg.querySelector("#coa_sel_all");if(saBtn)saBtn.onclick=()=>{const allOn=elig.every(c=>sel.has(ckOf(c)));if(allOn)sel.clear();else elig.forEach(c=>sel.add(ckOf(c)));pg.querySelectorAll(".coa-ck").forEach(x=>x.checked=sel.has(x.dataset.ck));syncBar()};
 const brBtn=pg.querySelector("#coa_batch_btn");if(brBtn)brBtn.onclick=()=>coaBatchReleaseModal(data.filter(c=>sel.has(ckOf(c))));
 pg.querySelectorAll("[data-cprev]").forEach(b=>b.onclick=e=>{e.stopPropagation();const c=data.find(x=>ckOf(x)==b.dataset.cprev);if(c)coaDraftPreview(c)});
 syncBar();
};

/* Reports › COA Reports: only the COA/Reports that have been generated */
PAGES.coar=()=>{const data=[...db.coas],cy=cycles();
 list({title:"COA Reports",tabs:["All","Partially Released","Fully Released","Not Printed","Printed"],key:r=>[relOf(r),r.prints?"Printed":"Not Printed"],cols:["COA No.","Schedule ID","Schedule Name","Due Date","Monitoring Locations","Methods","Release Status","Sampling State","Generated On / By","Print Status","Action"],data,
  row:r=>{const L=[...new Set(r.rows.map(x=>x.lid))],m=t=>r.rows.filter(x=>x.state==t).length;return[`<b>${esc(r.no)}</b>${r.partial?`<div class="sm2">Partial COA ${r.part}P of ${esc(r.base)}</div>`:""}`,esc(r.sid+"/"+r.cno),esc(r.name),D(r.due),`<b>${L.length}</b> ${L.length==1?"Location":"Locations"}<div class="sm2">${L.map(esc).join(", ")}</div>`,r.nm,sp(relOf(r))+(r.partial?(()=>{const c=cy.find(z=>z.id==r.sid&&z.due==r.due),pend=c?coaLeft(c).filter(x=>x.status!="Not Performed").length+coaPending(c).length:0;return`<div class="sm2">Part ${r.part}P · ${r.rows.filter(x=>x.status!="Not Performed").length} of ${r.tot} methods</div><div class="sm2">${pend?pend+" method(s) still pending COA":"All parts issued – cycle complete"}</div>`})():`<div class="sm2">All methods in one COA</div>`),[m("At Rest")?sstc("At Rest")+" "+m("At Rest"):"",m("In Operation")?sstc("In Operation")+" "+m("In Operation"):""].filter(Boolean).join("<br>")||"--",esc(r.genOn)+`<div class="sm2">${esc(r.genBy)}</div>`,r.prints?`<span class="Printed">Printed ×${r.prints}</span><div class="sm2">${esc(r.lastPrint)}</div>`:`<span class="NotPrinted">Not Printed</span>`,`<div class="acts2"><button class="btn sm g" data-a="vcoa">View</button> <button class="btn sm" data-a="pcoa">Print</button></div>`]},
  click:r=>ACT.vcoa(r),fields:[["COA No.",r=>r.no],["Schedule ID",r=>r.sid+"/"+r.cno],["Schedule Name",r=>r.name],["Due Date",r=>D(r.due)],["Monitoring Locations",r=>[...new Set(r.rows.map(x=>x.lid))].join(" ")],["Methods",r=>r.nm],["Release Status",r=>relOf(r)],["Sampling State",r=>[...new Set(r.rows.map(x=>x.state).filter(Boolean))].join(" ")],["Generated On / By",r=>r.genOn+" "+r.genBy],["Print Status",r=>r.prints?"Printed":"Not Printed"]],
  gdates:[{l:"Release Generated On",f:r=>pD((r.genOn||"").slice(0,11))},{l:"Due Date",f:r=>r.due}],
  empty:"No COA/Report has been generated yet – generate one from Environmental COA/Report"});
 $(".pt").insertAdjacentHTML("afterend",`<div class="flow">Only generated COA/Reports are listed. Open one to view the final certificate, or print it – each print is recorded.</div>`)};

/* ---------- demo data: spread existing samples across the new workflow stages ---------- */
(()=>{const now=Date.now(),U=__SEED_USERS,INC=INCUB[0],IH=INC.hrs*H1;
 const fillDS=(s,upto,full)=>{const ds=ensureDS(s),T=dsTpl(s);["sam","inc","col"].slice(0,upto).forEach(ph=>T.steps[ph].forEach((r,i)=>{ds.rec[ph+i]=r[1]=="ck"?"Done":r[1]=="tm"?"09:15":r[1]=="nm"?"32.5":"No abnormality observed"}));
  ds.inv=[{t:"med",id:"EM/MED/1",b:"MP-1045",prep:"MPR-1045",inw:"INW-MP-1045",usg:"USG-MED-"+p4(++seq.usg),qty:"1"}];if(upto>=1)ds.inv.push({t:"ins",id:"EM/INS/1",n:"INS-INC-04",cal:"CAL-26-0112",usg:"USG-INS-"+p4(++seq.usg),ref:full?"REF-INS-0112":"",uf:"Sample Analysis",s:full?"08:00":"",e:full?"12:00":""});if(full)ds.tpl=1;ds.v=upto;ds.log.push({a:"Entries saved during "+PHN[["sam","inc","col"][Math.max(0,upto-1)]],u:ME,t:fmt()})};
 /* build the history of a sample whose incubation ended <incEndAgoH> hours ago, up to completed phase <upto> (1 sampling, 2 incubation, 3 collection) */
 const hist=(s,incEndAgoH,upto,full)=>{const P=defExp(s)*MI,lid=PI(s.loc).loc,pt=s.loc.split("/").pop(),ie=now-incEndAgoH*H1,is=ie-IH,se=is-10*MI,ss=se-P;
  s.ar=s.ar||nextSampleId();s.sub=1;s.subOn=s.subOn||D(TODAY);s.media="MP-1045";s.temp=21.2;s.hum=44;
  s.sm={loc:lid+" / "+pt,mb:"MP-1045",by:ME,ck:null,rem:"",temp:21.2,hum:44,start:ss,plan:P,end:se,aend:se};trl(s,"Submitted for sampling",ME,ss-15*MI);trl(s,"Exposure started – "+s.sm.loc+" · planned "+dur(P),ME,ss);trl(s,"Exposure completed · total "+dur(P),ME,se);
  s.stage="Incubation";fillDS(s,1,full);if(upto<2)return;
  s.inc={id:INC.id,n:INC.n,shelf:"Shelf B2",temp:INC.temp,hrs:INC.hrs,by:U[3],ck:null,rem:"",start:is,plan:IH,end:ie,aend:ie};trl(s,"Incubation started – INC-04 / Shelf B2 · planned "+dur(IH),U[3],is);trl(s,"Incubation completed · total "+dur(IH),U[3],ie);s.stage="Collection";fillDS(s,2,full);if(upto<3)return;
  const ct=ie+20*MI;s.cn={by:ME,at:ct,to:"Microbiology Team",ck:null,rem:""};s.by=ME;s.on=D(d8(ct));s.ctime=hhmm(ct);s.cAt=ct;s.stage="Collected";trl(s,"Sample collected – plate intact",ME,ct);fillDS(s,3,full)};
 const res=(s,v)=>{s.val=v;s.u="CFU";s.obs="-";s.rdBy=U[3];s.logOn=D(TODAY)+" 10:30";s.lim=limEval(s,v);s.pf=pfOf(s.lim);s.stage="Analysed";trl(s,"Result logged: "+v+" CFU – "+s.pf+" ("+s.lim+")",U[3],now-6*H1);
  if(s.pf=="Fail"){s.oos={dev:"DEV-26-"+p4(++seq.dev),st:"Open",at:fmt()};trl(s,"Deviation "+s.oos.dev+" auto-generated (OOS) – result frozen pending QA","System",now-6*H1)}};
 const val=s=>{s.stage="Validated";s.valBy=U[1];s.valOn=fT(now-3*H1);trl(s,"Result validated",U[1],now-3*H1)};
 db.samples.filter(s=>s.stage=="Sampled").forEach((s,i)=>{
  if(i==0||i==1){hist(s,0,1);s.sm.start=now-(s.sm.plan+20*MI);s.sm.end=s.sm.aend=s.sm.start+s.sm.plan}   /* sampling done, incubation not started */
  else if(i==2||i==3){hist(s,0,1);const st=now-(i==2?5:30)*H1;s.inc={id:INC.id,n:INC.n,shelf:"Shelf B2",temp:INC.temp,hrs:INC.hrs,by:U[3],start:st,plan:IH,end:st+IH};trl(s,"Incubation started – INC-04 / Shelf B2 · planned "+dur(IH),U[3],st);s.sm.end=s.sm.aend=st-10*MI;s.sm.start=s.sm.aend-s.sm.plan}   /* incubation running */
  else if(i==4||i==5)hist(s,2,2)                         /* incubation completed – ready for collection */
  else if(i==6){hist(s,8,3);res(s,0)}
  else if(i==7){hist(s,8,3);res(s,150)}
  else if(i==8){hist(s,8,3);res(s,0);val(s)}
  else if(i==9){hist(s,8,3);res(s,150);Object.assign(s.oos,{rc:"Personnel / Gowning Failure",desc:"Review of gowning records indicates a gowning breach by the operator during the sampling shift.",capa:["Re-training","Enhanced Monitoring"],by:U[2],st:"Submitted to QA",sub:fmt()});s.stage="Validated";s.valBy=U[2]+" (OOS investigation)";s.valOn=fT(now-2*H1);trl(s,"Investigation submitted to QA – Personnel / Gowning Failure",U[2],now-2*H1)}
  else if(i==10){hist(s,8,3);res(s,0);val(s);s.stage="Approved";s.appOn=fT(now-1*H1);s.appBy=ME;trl(s,"Approved – e-signed by "+ME_ID,ME,now-1*H1)}
  else{const m=i%4;if(m==0)hist(s,0,1);else if(m==1)hist(s,2,2);else if(m==2)hist(s,5,3);else hist(s,30,2)}});
 /* demo data: extra Collected samples assigned to the logged-in user so Bulk Result Entry shows a rich multi-row spreadsheet */
 const earlySc=db.scheds.find(x=>x.id=="daily-PRD-oral-STR early-");
 if(earlySc){
  const eDue=addD(TODAY,-1),eEnd=addD(TODAY,90);
  [["OSD-01/PRD-OSD/GRN-01/PT-1","ISO 8","MD8 Air Sampler",true],
   ["OSD-01/PRD-OSD/GRN-01/PT-2","ISO 8","Machine Swab",true],
   ["OSD-01/PRD-OSD/GRN-01/PT-2","ISO 8","Surface Monitoring",false]].forEach(([loc,g,m,full],idx)=>{
   if(!earlySc.locs.includes(loc))earlySc.locs.push(loc);
   earlySc.items.push({loc,m,due:eDue,end:eEnd,nxt:TODAY});
   mkSample(earlySc,{id:loc,g,m},eDue,eEnd);
   hist(db.samples[db.samples.length-1],4+idx,3,full);
  });
 }
 {
  const bDue=addD(TODAY,-1),bEnd=addD(TODAY,90),bDefs=[
   ["SMB-01/PRD-ST/AFR-01/PT-1","ISO 5","Settle Plate"],
   ["SMB-01/PRD-ST/AFR-01/PT-1","ISO 5","Air Sampling"],
   ["SMB-01/PRD-ST/AFR-01/PT-2","ISO 5","Machine Swab"],
   ["SMB-01/PRD-ST/GWN-B01/PT-1","ISO 7","Finger Dab"],
   ["SMB-01/PRD-ST/GWN-B01/PT-1","ISO 7","Surface Monitoring"],
   ["SMB-01/PRD-ST/CMP-01/PT-1","ISO 7","Settle Plate"]];
  const bSc={id:"daily-SMB-sterile-BLK-",name:"Daily Aseptic Bulk Logging Batch",fn:1,fu:"Days",freq:"1 Day",tol:1,locs:[...new Set(bDefs.map(r=>r[0]))],items:bDefs.map(([loc,g,m])=>({loc,m,due:bDue,end:bEnd,nxt:TODAY})),next:bDue,st:"Active",reason:"",c:fmt()};
  db.scheds.push(bSc);
  bDefs.forEach(([loc,g,m],idx)=>{mkSample(bSc,{id:loc,g,m},bDue,bEnd);hist(db.samples[db.samples.length-1],3+idx,3,true)});
 }
})();

/* demo data: a few submitted methods that are in Sampling (one running with a live exposure clock) */
(()=>{const per={};let n=0;db.samples.filter(s=>s.stage=="Due"&&!s.sub&&!itemOff(s)&&s.due<=TODAY&&sch(s).st=="Active").forEach(s=>{per[s.sch]=(per[s.sch]||0)+1;if(per[s.sch]<=2){s.sub=1;s.stage="Sampling";s.ar=nextSampleId();s.subOn=D(TODAY);trl(s,"Submitted for sampling",ME,Date.now());
  if(n++%2==0&&!isPC(s)){const pl=defExp(s)*MI,st=Date.now()-Math.min(pl-20*MI,75*MI),lid=PI(s.loc).loc;s.sm={loc:lid+" / "+s.loc.split("/").pop(),mb:"MP-1045",by:ME,ck:null,rem:"",temp:21.2,hum:44,start:st,plan:pl,end:st+pl};s.media="MP-1045";trl(s,"Exposure started – "+s.sm.loc+" · planned "+dur(pl),ME,st);const ds=ensureDS(s),T=dsTpl(s);T.steps.sam.slice(0,3).forEach((r,i)=>{if(r[1]=="ck")ds.rec["sam"+i]="Done"});ds.v=1;ds.log.push({a:"Entries saved during Sampling",u:ME,t:fmt()})}}});
 cycles().forEach(c=>[...new Set(c.rows.map(x=>PI(x.loc).loc))].sort().forEach((lid,i)=>{db.incharge[icKey(c,lid)]=(+c.id.slice(-4)%4==0||(+c.id.slice(-4)==7&&i%2))?__SEED_USERS[1]:ME}))})();
db.samples.forEach(x=>{if(x.stage=="Analysed")x.stage="Validated"});
/* demo: schedule cycles fully reviewed & approved – multi-location, multi-method; some ready for COA generation, some already generated */
(()=>{const now=Date.now(),vals={"Finger Dab":4,"Surface Monitoring":"No growth"};
 const approve=(id,no,npLast)=>{const c=cycles().find(z=>z.id==id&&z.no==no);if(!c)return;const live=c.rows.filter(x=>x.stage!="Terminated");
  live.forEach((s,i)=>{s.ar=s.ar||nextSampleId();s.sub=1;
   if(npLast&&i==live.length-1){s.stage="Not Performed";s.reason="Sampling area under maintenance – not accessible during the schedule window";trl(s,"Marked Not Performed – "+s.reason,ME);return}
   const v=vals[s.m]??(mdef(s).pass?"No growth":[0,2,0,1,3,0,0][i%7]);delete s.oos;delete s.rej;delete s.invReason;s.val=v;s.u=typeof v=="number"?"CFU":"";s.lim=limEval(s,v);s.pf=pfOf(s.lim);s.rdBy=__SEED_USERS[3];s.logOn=fmt();s.valBy=__SEED_USERS[1];s.valOn=fmt();s.cAt=s.cAt||now-20*H1;
   s.sm=Object.assign({},s.sm||{start:s.cAt-5*H1,aend:s.cAt-4*H1,plan:H1,by:ME});s.sm.state=s.sm.state||SSTATES[(i+(PI(s.loc).loc.length))%2];
   s.by=s.by||ME;s.on=s.on||D(s.due);s.ctime=s.ctime||"10:00";s.stage="Approved";s.appBy=ME;s.appOn=fmt();trl(s,"Result "+v+(s.u?" "+s.u:"")+" – "+s.pf,__SEED_USERS[3]);trl(s,"Approved – e-signed by "+ME_ID,ME)});
  return c};
 [["SCH-0002",1],["SCH-0006",1],["SCH-0008",1,1],["SCH-0007",1],["SCH-0011",1]].forEach(a=>approve(...a));
 /* already generated: SCH-0007/1 (2 locations) and SCH-0011/1 (2 locations) */
 [["SCH-0007",1],["SCH-0011",1]].forEach(([id,no])=>{const c=cycles().find(z=>z.id==id&&z.no==no);if(c&&coaReady(c))issueCOA(c,coaRowsOf(c))});
 /* partially generated: SCH-0006/1 has 7 approved methods, only 2 certified so far (partial COA 1P) – Generate COA/Report stays enabled */
 {const c=cycles().find(z=>z.id=="SCH-0006"&&z.no==1);if(c&&coaReady(c)){const a=coaRowsOf(c);if(a.length>2)issueCOA(c,a.slice(0,2))}}
 /* every sample that has been sampled carries a sampling state */
 db.samples.forEach((s,i)=>{if(s.sm&&!s.sm.state)s.sm.state=SSTATES[i%2]})})();

/* demo data: long approved history for trend reporting (weekly / fortnightly cycles with rising, falling and spike patterns) + one pending cycle per schedule */
(()=>{const H=36e5;let n=Math.max(0,...db.scheds.map(z=>+z.id.slice(-4)||0));
 const mm=(pid,m)=>{const l=db.locs.find(x=>pid.startsWith(x.id+"/")),q=l&&l.pts.find(t=>l.id+"/"+t.sp==pid);return q&&q.methods.find(x=>x.m==m)||{}};
 const gr=pid=>{const l=db.locs.find(x=>pid.startsWith(x.id+"/")),q=l&&l.pts.find(t=>l.id+"/"+t.sp==pid);return q?q.g:"ISO 8"};
 const fill=x=>{};
 const mk=(name,fn,tol,pend,defs,pst)=>{const id="SCH-"+String(++n).padStart(4,"0"),len=defs[0][2].length,pdue=addD(TODAY,pend),first=addD(pdue,-fn*len),end=addF(TODAY,12,"Months");
  const sc={id,name,fn,fu:"Days",freq:fn+" Days",tol,locs:[...new Set(defs.map(d=>d[0]))],items:defs.map(([pid,m])=>({loc:pid,m,due:first,end,nxt:addD(pdue,fn)})),next:pdue,st:"Active",reason:"",c:fmt()};
  db.scheds.push(sc);seq.s=Math.max(seq.s,n);
  for(let k=0;k<=len;k++){const due=addD(first,fn*k);
   defs.forEach(([pid,m,vals])=>{mkSample(sc,{id:pid,g:gr(pid),m},due,end);const x=db.samples[db.samples.length-1];
    if(k<len){const v=vals[k],cAt=new Date(due+"T10:00:00").getTime();
     x.ar=nextSampleId();x.sub=1;x.subOn=D(due);x.val=v;x.u=typeof v=="number"?"CFU":"";x.obs="-";x.lim=limEval(x,v);x.pf=pfOf(x.lim);x.rdBy=__SEED_USERS[3];x.logOn=D(due)+" 14:00";x.valBy=__SEED_USERS[1];x.valOn=D(due)+" 03:00 PM";
     x.cAt=cAt;x.by=ME;x.on=D(due);x.ctime="10:00";x.sm={loc:PI(pid).loc+" / "+pid.split("/").pop(),mb:"MP-1045",by:ME,start:cAt-5*H,plan:H,end:cAt-4*H,aend:cAt-4*H,state:mm(pid,m).ss||"At Rest",temp:21.2,hum:44};
     x.stage="Approved";x.appBy=ME;x.appOn=D(addD(due,1))+" 10:45 AM"}
    else if(pst=="prog"){x.sub=1;x.stage="Sampling";x.ar=nextSampleId();x.subOn=D(TODAY);trl(x,"Submitted for sampling",ME,Date.now())}})}
  cycles().filter(c=>c.id==id).forEach(c=>{db.incharge[icKey(c,"")]=ME;[...new Set(c.rows.map(x=>PI(x.loc).loc))].forEach((lid,i)=>db.incharge[icKey(c,lid)]=i%2?__SEED_USERS[1]:ME);
   if(c.due<=addD(pdue,-fn*2)&&coaReady(c)){const r=issueCOA(c,coaRowsOf(c));r.genOn=D(addD(c.due,2))+" 11:30 AM"}});
  return sc};
 /* rising trend that crosses the alert limit, plus a one-off spike */
 mk("Weekly Compounding Room Trend Monitoring",7,1,2,[["SMB-01/PRD-ST/CMP-01/PT-1","Settle Plate",[1,0,2,1,3,2,4,3,5,6,7,6]],["SMB-01/PRD-ST/CMP-01/PT-1","MD8 Air Sampler",[2,1,1,3,2,1,2,12,3,2,1,2]]]);
 /* values falling after an action-limit excursion; second method rising but within limit */
 mk("Fortnightly Tablet Compression Trend Monitoring",14,3,5,[["OSD-01/PRD-OSD/TBC-01/PT-1","Settle Plate",[60,72,95,110,85,70,55,40]],["OSD-01/PRD-OSD/TBC-01/PT-1","Air Sampling",[20,25,30,34,40,47,55,63]]]);
 /* low stable counts with a single alert; cycle due today */
 mk("Weekly Microbiology Lab Trend Monitoring",7,2,0,[["QCL-01/MB/MBL-01/PT-1","Petri Air Sampler",[0,1,0,2,1,3,2,4,6,3,2,1]],["QCL-01/MB/MBL-01/PT-1","Settle Plate",[1,1,0,2,0,1,1,0,2,1,0,1]]]);
 /* ISO 5 – any growth is an action-limit result; latest cycle already in sampling */
 mk("Weekly Sterility Test Room Trend Monitoring",7,1,3,[["QCL-01/MB/STT-01/PT-1","Air Sampling",[0,0,0,0,0,0,0,0]],["QCL-01/MB/STT-01/PT-1","Settle Plate",[0,0,0,0,0,1,0,0]],["QCL-01/MB/STT-01/PT-2","Finger Dab",[0,0,1,0,0,0,0,0]],["QCL-01/MB/STT-01/PT-2","Machine Swab",[0,0,0,0,0,0,0,0]]],"prog");
 /* personnel monitoring with custom limits (alert > 3, action > 5) and a qualitative method; latest cycle overdue */
 mk("Weekly Gowning Personnel Trend Monitoring",7,1,-1,[["SMB-01/PRD-ST/GWN-B01/PT-1","Finger Dab",[0,1,2,1,3,4,2,3,5,6,3,2]],["SMB-01/PRD-ST/GWN-B01/PT-1","Surface Monitoring",["No growth","No growth","No growth","No growth","No growth","No growth","No growth","No growth","No growth","Growth observed","No growth","No growth"]]]);
 /* packaging hall – steady rise towards the alert limit */
 mk("Weekly Packaging Hall Trend Monitoring",7,2,4,[["PKG-01/PKG/SPH-01/PT-1","Settle Plate",[12,18,15,25,30,28,40,45,52,48]],["PKG-01/PKG/SPH-01/PT-1","Air Sampling",[45,40,38,35,30,28,25,20,18,15]],["PKG-01/PKG/SPH-01/PT-2","Machine Swab",[8,10,12,15,14,20,22,25,30,35]],["PKG-01/PKG/SPH-01/PT-2","Finger Dab",[5,5,6,8,7,9,12,11,14,15]]]);
})();
/* datasheet data must stay available after review and approval: give every approved / COA-issued demo sample its method-specific datasheet record */
(()=>{const INC=INCUB[0],IH=INC.hrs*H1,U=__SEED_USERS;
 db.samples.filter(s=>(s.stage=="Approved"||s.stage=="COA Generated")&&s.sm&&!s.ds).forEach(s=>{
  const T=dsTpl(s),ds=ensureDS(s),sm=s.sm,is=sm.aend+10*MI,ie=is+IH,ct=ie+20*MI;
  s.inc=s.inc||{id:INC.id,n:INC.n,shelf:"Shelf B2",temp:INC.temp,hrs:INC.hrs,by:U[3],ck:null,rem:"",start:is,plan:IH,end:ie,aend:ie};
  s.cn=s.cn||{by:ME,at:ct,cond:"Intact – no damage",lbl:"Yes",to:"Microbiology Lab – Reading Station",ck:null,rem:""};
  const tms={sam:[sm.start,sm.aend],inc:[is,ie],col:[ct]};
  ["sam","inc","col"].forEach(ph=>{let t=0;T.steps[ph].forEach((r,i)=>{ds.rec[ph+i]=r[1]=="ck"?"Done":r[1]=="tm"?hhmm(tms[ph][t++]||tms[ph][0]):r[1]=="nm"?"32.5":"No abnormality observed"})});
  ds.inv=[{t:"med",id:"EM/MED/1",b:"MP-1045",prep:"MPR-1045",inw:"INW-MP-1045",usg:"USG-MED-"+p4(++seq.usg),qty:"1"},{t:"ins",id:"EM/INS/1",n:"INS-INC-04",cal:"CAL-26-0112",usg:"USG-INS-"+p4(++seq.usg),ref:"",uf:"Sample Analysis",s:"",e:""}];
  ds.v=3;ds.log.push({a:"Entries saved during Sampling",u:ME,t:fT(sm.aend)},{a:"Entries saved during Incubation",u:U[3],t:fT(ie)},{a:"Entries saved during Collection",u:ME,t:fT(ct)});
  if(!(s.trail||[]).length){trl(s,"Submitted for sampling",ME,sm.start-15*MI);trl(s,"Exposure started – "+sm.loc+" · planned "+dur(sm.plan),ME,sm.start);trl(s,"Exposure completed · total "+dur(sm.plan),ME,sm.aend);trl(s,"Incubation started – INC-04 / Shelf B2 · planned "+dur(IH),U[3],is);trl(s,"Incubation completed · total "+dur(IH),U[3],ie);trl(s,"Sample collected – plate intact",ME,ct);trl(s,"Result logged: "+s.val+(s.u?" "+s.u:"")+" – "+(s.pf||"")+" ("+(s.lim||"")+")",s.rdBy||U[3]);trl(s,"Result validated",s.valBy||U[1]);trl(s,"Approved – e-signed by "+ME_ID,s.appBy||ME)}
 })})();
/* Reports › Sampling Point Report: every sampling point, its monitoring location, the schedules it belongs to and its current stage */
const SPFIN=["Approved","COA Generated","Not Performed","Terminated"],SPPRG=["Sampling","Incubation","Collection","Collected","Analysed","Validated","Investigation"];
const sprRows=()=>{const cy=cycles(),out=[];
 db.locs.forEach(l=>l.pts.forEach(p=>{const pid=l.id+"/"+p.sp,scs=db.scheds.filter(sc=>(sc.locs||[]).includes(pid)||(sc.items||[]).some(i=>i.loc==pid)),base={pid,sp:p.sp,loc:l,p};
  if(!scs.length)return out.push({...base,sc:null,no:"",due:"",ms:[],st:"Not Scheduled"});
  scs.forEach(sc=>{const all=db.samples.filter(x=>x.loc==pid&&x.sch==sc.id&&!itemOff(x));
   if(!all.length)return out.push({...base,sc,no:"",due:"",ms:[],st:"Due"});
   const dues=[...new Set(all.map(x=>x.due))].sort(),open=dues.find(d=>all.some(x=>x.due==d&&!SPFIN.includes(x.stage))),due=open||dues[dues.length-1],cur=all.filter(x=>x.due==due).sort((a,b)=>a.m<b.m?-1:1),c=cy.find(z=>z.id==sc.id&&z.due==due);
   const unf=cur.filter(x=>!SPFIN.includes(x.stage)),st=!unf.length?"Completed":(unf.some(x=>SPPRG.includes(x.stage))||unf.length<cur.length)?"In Progress":"Due";
   out.push({...base,sc,no:c?c.no:"",due,ms:cur,st})})}));
 return out};
/* click on a sampling point: plain (non-hyperlinked) summary of the schedules this point belongs to – no cycle-by-cycle history */
const sprDetail=r=>{const scs=db.scheds.filter(sc=>(sc.locs||[]).includes(r.pid)||(sc.items||[]).some(i=>i.loc==r.pid));
 modal("Sampling Point – "+esc(r.pid),kv([["Monitoring Location - Sampling Point ID",`<b>${esc(r.pid)}</b>`],["Building",esc(r.loc.b)],["Department",esc(r.loc.dept)],["Room",esc(r.loc.r)],["Grade/ISO",esc(r.p.g)],["Sampling Scope",esc(r.p.scope||"--")],["Datasheet",esc(r.p.ds||"--")],["Registered Methods",esc(r.p.m||"--")]])
  +`<div class="sec"><h2>Schedules for this sampling point (${scs.length})</h2></div><div class="tblw"><table class="cdt"><thead><tr><th>Schedule ID</th><th>Schedule Name</th><th>Status</th><th>Frequency</th><th>Methods in Schedule</th></tr></thead><tbody>${scs.map(sc=>{const ms=[...new Set((sc.items||[]).filter(i=>i.loc==r.pid&&!i.dis).map(i=>i.m))];return`<tr><td><b>${esc(sc.id)}</b></td><td>${esc(sc.name||"--")}</td><td>${esc(sc.st||"Active")}</td><td>${esc(sc.freq?"Every "+sc.freq:"--")}</td><td>${ms.length?ms.map(esc).join(", "):"--"}</td></tr>`}).join("")||`<tr><td colspan="5" class="empty">Not part of any schedule</td></tr>`}</tbody></table></div>`,[]);widen()};
PAGES.spr=()=>{const data=sprRows();
 list({title:"Sampling Point Report",tabs:["All","In Progress","Due","Completed","Not Scheduled"],key:r=>r.st,cols:["Monitoring Location - Sampling Point ID","Building / Department / Room","Grade/ISO","Schedule","Due Date","Method – Current Stage","Current Stage"],data,
  row:r=>[`<b>${esc(r.pid)}</b>`,`<div class="spl">${esc(r.loc.b)}<br>${esc(r.loc.dept)}<br>${esc(r.loc.r)}</div>`,esc(r.p.g),r.sc?`<b>${esc(r.sc.id)}${r.no?"/"+r.no:""}</b><div class="sm2">${esc(r.sc.name||"")}</div>`:`<span class="sm2">Not in any schedule</span>`,r.due?D(r.due):"--",r.ms.length?r.ms.map(x=>`<span class="spm">${esc(x.m)} – ${sp(stLabel(x))}</span>`).join(""):"--",sp(r.st)],
  click:sprDetail,fields:[["Monitoring Location - Sampling Point ID",r=>r.pid],["Building / Department / Room",r=>[r.loc.b,r.loc.dept,r.loc.r].join(" ")],["Grade/ISO",r=>r.p.g],["Schedule",r=>r.sc?r.sc.id+(r.no?"/"+r.no:"")+" "+(r.sc.name||""):"Not in any schedule"],["Due Date",r=>r.due?D(r.due):""],["Method – Current Stage",r=>r.ms.map(x=>x.m+" "+stLabel(x)).join(" ")],["Current Stage",r=>r.st]],
  gdates:[{l:"Due Date",f:r=>r.due||""}],empty:"No sampling points registered"})};

/* ===== Reports › Sampling / Exposure, Incubation and Sample Collection: one row per Sample ID (sampling point + monitoring method) ===== */
const lDay=ms=>{if(!ms)return"";const d=new Date(ms);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())},tmv=ms=>ms?fT(ms):"--",pastStg=x=>!["Due","Sampling","Incubation","Collection"].includes(x.stage);
const incEnd=x=>{const i=x.inc||{};return i.aend||(i.start&&pastStg(x)?i.end:0)||0},colAt=x=>(x.cn&&x.cn.at)||(pastStg(x)?x.cAt:0)||0;
const actRep=({title,filt,tabs,status,cols,dates,empty})=>{const cy=cycles(),data=db.samples.filter(x=>x.ar&&filt(x)).sort((a,b)=>a.ar<b.ar?-1:1).map(x=>{const c=cy.find(z=>z.id==x.sch&&z.due==x.due);return{x,pid:x.loc,sch:x.sch+(c?"/"+c.no:""),sn:(db.scheds.find(z=>z.id==x.sch)||{}).name||"",st:status(x)}});
 list({title,tabs:["All",...tabs],key:r=>r.st,cols:["Sample ID","Schedule / Cycle","Monitoring Location - Sampling Point ID","Method",...cols.map(c=>c[0]),"Status"],data,
  row:r=>[`<b>${esc(r.x.ar)}</b>`,`<b>${esc(r.sch)}</b><div class="sm2">${esc(r.sn)}</div>`,esc(r.pid),esc(r.x.m),...cols.map(c=>c[1](r.x)),sp(r.st)],
  fields:[["Sample ID",r=>r.x.ar],["Schedule / Cycle",r=>r.sch+" "+r.sn],["Monitoring Location - Sampling Point ID",r=>r.pid],["Method",r=>r.x.m],...cols.map(c=>[c[0],r=>c[1](r.x)]),["Status",r=>r.st]],
  gdates:dates.map(([l,f])=>({l,f:r=>lDay(f(r.x))})),empty})};
PAGES.expr=()=>actRep({title:"Sampling / Exposure Report",filt:x=>x.sm&&(x.sm.start||x.stage=="Sampling"),tabs:["In Progress","Completed","Ended Early","Pending Start"],
 status:x=>{const m=x.sm||{};return m.aend?(m.early?"Ended Early":"Completed"):m.start?"In Progress":"Pending Start"},
 cols:[["Sampling State",x=>sstc(x)||"--"],["Sampled By",x=>esc((x.sm||{}).by||"--")],["Exposure Start Time",x=>tmv((x.sm||{}).start)],["Exposure End Time",x=>tmv((x.sm||{}).aend)],["Planned Exposure Time",x=>(x.sm||{}).plan?dur(x.sm.plan):"--"],["Total Exposure Time",x=>{const m=x.sm||{};return m.aend&&m.start?`<b>${dur(m.aend-m.start)}</b>`:"--"}]],
 dates:[["Exposure Start Time",x=>(x.sm||{}).start],["Exposure End Time",x=>(x.sm||{}).aend]],empty:"No sampling / exposure activity recorded yet"});
PAGES.incr=()=>actRep({title:"Incubation Report",filt:x=>x.inc&&(x.inc.start||x.inc.skipped||x.stage=="Incubation"),tabs:["In Progress","Paused","Completed","Ended Early","Pending Start","Skipped"],
 status:x=>{const i=x.inc||{};return i.skipped?"Skipped":incEnd(x)?(i.early?"Ended Early":"Completed"):i.paused?"Paused":i.start?"In Progress":"Pending Start"},
 cols:[["Stages",x=>{const i=x.inc||{};return i.stages&&i.stages.length>1?`<b>${i.stages.length} stages</b><div class="sm2">${i.stages.map(sg=>esc(sg.temp||sg.id)).join(" → ")}</div>`:"1 stage"}],["Incubation Start Time",x=>tmv((x.inc||{}).start)],["Incubation End Time",x=>tmv(incEnd(x))],["Planned Incubation Time",x=>(x.inc||{}).plan?dur(x.inc.plan):"--"],["Total Incubation Time",x=>{const i=x.inc||{},e=incEnd(x);return e&&i.start?`<b>${dur(incTotalElapsed(i))}</b>`:i.start?esc(dur(incTotalElapsed(i))+(i.paused?" (paused)":"")):"--"}]],
 dates:[["Incubation Start Time",x=>(x.inc||{}).start],["Incubation End Time",x=>incEnd(x)]],empty:"No incubation activity recorded yet"});
PAGES.colr=()=>actRep({title:"Sample Collection Report",filt:x=>colAt(x)||x.stage=="Collection"||x.stage=="Voided",tabs:["Completed","Pending Collection","Voided"],
 status:x=>x.stage=="Voided"?"Voided":colAt(x)?"Completed":"Pending Collection",
 cols:[["Collected On",x=>x.stage=="Voided"?tmv(x.voidAt):tmv(colAt(x))],["Collected / Voided By",x=>esc(x.stage=="Voided"?(x.voidBy||"--"):(x.cn||{}).by||"--")],["Reason / Action",x=>x.stage=="Voided"?`<span class="sm2">${esc(x.voidReason||"--")}</span>${x.resamples&&x.resamples.length?` <span class="em-tag rs">Re-sampled</span>`:` <button type="button" class="btn sm o" data-rsmp="${esc(x.ar)}" style="margin-left:6px">Re-Sample</button>`}`:tmv(incEnd(x))]],
 dates:[["Collected On",x=>x.stage=="Voided"?x.voidAt:colAt(x)],["Incubation End Time",x=>incEnd(x)]],empty:"No sample collection recorded yet"});

/* ===== Reports › Raw Data Report: schedule-wise, Schedule ID > activity-wise raw data with collapsible audit logs ===== */
const RDA=[["sam","Sampling"],["exp","Exposure"],["inc","Incubation"],["col","Collection"],["log","Sample Logging"],["rev","Review & Approval"]];
const rdF=(l,v)=>`<div><label>${l}</label><span>${v==null||v===""?"--":esc(v)}</span></div>`,rdH=(l,h)=>`<div><label>${l}</label><span>${h}</span></div>`;
const rdTrail=s=>{const o={sam:[],exp:[],inc:[],col:[],log:[],rev:[],ws:[]};
 (s.trail||[]).forEach(r=>{const a=r.a,k=/^Submitted for sampling/.test(a)?"sam":/^Exposure/.test(a)?"exp":/^Incubation (started|completed)/.test(a)?"inc":/^Sample collected/.test(a)?"col":/^Datasheet/.test(a)?"ws":/^Result (entered|logged)|^Submitted to Review|^Marked Not Performed|auto-generated|raised for failed/.test(a)?"log":"rev";o[k].push(r)});
 ((s.ds&&s.ds.log)||[]).forEach(r=>{if(!o.ws.some(x=>x.u==r.u&&x.t==r.t))o.ws.push({a:"Datasheet – "+r.a,u:r.u,t:r.t})});return o};
const rdFl=(s,k)=>{const f=re=>{const a=(s.trail||[]).filter(r=>re.test(r.a));return a[a.length-1]||{}},sm=s.sm||{},i2=s.inc||{},cn=s.cn||{},o=s.oos||{},ss=f(/^Submitted for sampling/),es=f(/^Exposure started/),ee=f(/^Exposure completed/),is=f(/^Incubation started/),ie=f(/^Incubation completed/),sc=f(/^Sample collected/),rl=f(/^Result (entered|logged)/),vl=f(/^Result validated/),ap=f(/^Approved/),
 R=(fl,v,by,on)=>v==null||v===""||v===false?null:[fl,String(v),by||"--",on||"--"],T=ms=>ms?fT(ms):"";
 const hf=holdFlags(s);
 const A={
 sam:[R("Sample ID",s.ar,ss.u,ss.t||s.subOn),R("Batch / Campaign ID",s.batch||(sch(s)&&sch(s).batch)||"",sm.by,es.t||T(sm.start)),R("Sample Type",s.isNC?"Negative Control (Blank Plate)":s.parentAr?"Re-Sample of "+s.parentAr:"",ss.u,ss.t||s.subOn),R("Linked Re-Samples",(s.resamples||[]).join(", "),ss.u,ss.t||s.subOn),R("Sampling Point",s.loc.split("/").pop(),ss.u,ss.t||s.subOn),R("Sampled By",sm.by,sm.by,es.t||T(sm.start)),R("Sampling State",stOf(s),sm.by,es.t||T(sm.start)),R("Media Batch",s.media||sm.mb,sm.by,es.t||T(sm.start)),R("Environment Temperature",sm.temp!=null?sm.temp+" °C":"",sm.by,es.t),R("Environment Humidity",sm.hum!=null?sm.hum+" %":"",sm.by,es.t),R("Datasheet Checklist",sm.ck&&sm.ck.id,sm.by,es.t)],
 exp:[R("Exposure Start",T(sm.start),sm.by,es.t),R("Planned Exposure Time",sm.plan&&dur(sm.plan),sm.by,es.t),R("Exposure End",T(sm.aend),sm.by,ee.t),R("Total Exposure Time",sm.aend&&sm.start&&dur(sm.aend-sm.start),sm.by,ee.t),R("Ended Early – Reason",sm.early,sm.by,ee.t),R("Remarks",sm.rem,sm.by,ee.t||es.t)],
 inc:[R("Storage Location",i2.storage&&i2.storage.loc,i2.by,is.t||T(i2.start)),R("Storage Device / Incubator",i2.n?i2.n+(i2.id?" ("+i2.id+")":""):i2.id,i2.by,is.t||T(i2.start)),R("Rack / Shelf / Position",i2.storage?[i2.storage.rack,i2.storage.shelf,i2.storage.pos].filter(Boolean).join(" · "):i2.shelf,i2.by,is.t||T(i2.start)),R("Well Plates",i2.storage&&i2.storage.well,i2.by,is.t||T(i2.start)),R("Set Temperature",i2.temp,i2.by,is.t||T(i2.start)),...(i2.stages&&i2.stages.length>1?i2.stages.map(sg=>R("Stage "+sg.num+" Summary",`${sg.id||"--"} (${sg.temp||"--"}) · ${sg.status}${sg.start?" · "+dur(incElapsed(sg)):""}`,sg.by||i2.by,T(sg.start))):[]),R("Pre-Incubation Hold",hf.pre?`EXCEEDED: ${hf.pre.hrs.toFixed(1)} h (limit ${hf.pre.lim} h)`:"",i2.by,is.t),R("Incubation Start",T(i2.start),i2.by,is.t),R("Planned Incubation Time",i2.plan&&dur(i2.plan),i2.by,is.t),R("Incubation End",T(i2.aend),i2.by,ie.t),R("Total Incubation Time",i2.aend&&i2.start&&dur(incTotalElapsed(i2)),i2.by,ie.t),R("Post-Incubation Hold",hf.post?`EXCEEDED: ${hf.post.hrs.toFixed(1)} h (limit ${hf.post.lim} h)`:"",s.rdBy,s.logOn),R("Ended Early – Reason",i2.early,i2.by,ie.t),R("Datasheet Checklist",i2.ck&&i2.ck.id,i2.by,is.t)],
 col:s.stage=="Voided"?[R("Collection Status","Voided during collection",s.voidBy,s.voidOn),R("Void Reason",s.voidReason,s.voidBy,s.voidOn)]:[R("Collected By",cn.by,cn.by,sc.t),R("Collected On",T(cn.at),cn.by,sc.t),R("Assigned To",icLbl(cn.to),cn.by,sc.t),R("Remarks",cn.rem,cn.by,sc.t),R("Datasheet Checklist",cn.ck&&cn.ck.id,cn.by,sc.t)],
 log:[R("Result",s.val!=null?s.val+" "+(s.u||""):"",s.rdBy||rl.u,s.logOn||rl.t),R("Result Status",s.val!=null?(s.pf||pfOf(s.lim)):"",s.rdBy||rl.u,s.logOn||rl.t),R("Limit Status",s.lim,s.rdBy||rl.u,s.logOn||rl.t),R("Observation",s.obs,s.rdBy||rl.u,s.logOn||rl.t),R("Test Date",s.tdt,s.rdBy||rl.u,s.logOn||rl.t)],
 rev:[R("Reviewed (Validated)",s.valBy,s.valBy,s.valOn||vl.t),R("Approved (E-signed)",s.appBy,s.appBy,s.appOn||ap.t),R("Deviation",o.dev,"System",o.at),R("Investigation Root Cause",o.rc,o.by,o.sub),R("Investigation Decision",o.dec,o.decBy,o.decOn)]};
 return(A[k]||[]).filter(Boolean)};
const rdLog=(a,fl)=>{fl=fl||[];return`<details class="atg"><summary><span>Audit Log <span class="sm2">(${fl.length+a.length})</span></span><svg class="ic atc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>${fl.length?rdTb("Field-wise Entries (what was entered, by whom, and when)",["Field","Value","Entered By","Entered On"],fl.map(r=>r.map(esc))):""}<div class="rdx"><div class="rdxt">Event Log</div><table class="mini"><thead><tr><th>Action</th><th>User</th><th>Date / Time</th></tr></thead><tbody>${a.map(r=>`<tr><td>${esc(r.a)}</td><td>${esc(r.u)}</td><td>${esc(r.t)}</td></tr>`).join("")||`<tr><td colspan="3" class="empty">No audit log entries</td></tr>`}</tbody></table></div></details>`};
const rdWs=x=>{x=x.filter(Boolean);return x.length?`<details class="atg"><summary><span>Activity Datasheet</span><svg class="ic atc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>${x.join("")}</details>`:""};
const rdTb=(t,h,rows)=>`<div class="rdx"><div class="rdxt">${t}</div><div class="tblw"><table class="mini"><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`,rdN=t=>`<div class="rdn">${t}</div>`;
const rdCk=(ph,rec)=>{const k=rec&&rec.ck;if(!k||!k.id)return rdN("No checklist was filled in the activity datasheet.");const c=(CKL[ph]||[]).find(x=>x.id==k.id),ans=k.ans||Object.fromEntries((k.done||[]).map(i=>[i,"Yes"])),rm=k.rem||{};
 return rdTb("Activity Datasheet Checklist – "+esc(k.id+(c?" · "+c.n:"")),["#","Checkpoint","Response","Remarks"],(c?c.items:[]).map((t,i)=>[i+1,esc(t),esc(ans[i]||"--"),esc(rm[i]||"--")]))};
const rdDs=(s,ph)=>{if(!s.ds)return rdN("No datasheet entries recorded.");const T=dsTpl(s),ds=s.ds;return rdTb("Datasheet Checklist – "+esc(T.id)+" ("+esc(dsDesc(s))+") · "+esc(T.nm),["Step","Activity","Observation / Record"],T.steps[ph].map((r,i)=>[i+1,esc(r[0]),esc(ds.rec[ph+i]||"--")]))};
const rdInv=(s,t)=>{const a=((s.ds&&s.ds.inv)||[]).filter(x=>x.t==t);if(!a.length)return"";return t=="med"?rdTb("Media Used (Datasheet)",["ID","Media","Prep. ID","Inward ID","Usage ID","Qty (plates)"],a.map(x=>{const m=MEDIA.find(z=>z.b==x.b);return[esc(x.id||""),esc((x.b||"--")+(m?" · "+m.n:"")),esc(x.prep||"--"),esc(x.inw||"--"),esc(x.usg||"--"),esc(x.qty||"--")]})):rdTb("Instruments Used (Datasheet)",["ID","Instrument","Calibration ID","Usage ID","Used For","From","To"],a.map(x=>[esc(x.id||""),esc(x.n||"--"),esc(x.cal||"--"),esc(x.usg||"--"),esc(x.uf||"--"),esc(x.s||"--"),esc(x.e||"--")]))};
const rdAct=(s,k)=>{const f=re=>{const a=(s.trail||[]).filter(r=>re.test(r.a));return a[a.length-1]||{}},sm=s.sm||{},ic2=s.inc||{},cn=s.cn||{},RV=ok=>ok?[rdF("Reviewed By",s.valBy),rdF("Reviewed On",s.valOn)]:[rdF("Reviewed By",""),rdF("Reviewed On","")],sb=(re,by)=>{const x=f(re);return[rdF("Submitted By",x.u||by),rdF("Submitted On",x.t)]},dn=(ok,run)=>ok?stg("d","Completed"):run?stg("b","In progress"):stg("p","Not yet performed"),tot=r=>r.aend&&r.start?dur(r.aend-r.start):"";
 if(k=="sam"){const x=f(/^Submitted for sampling/),m=MEDIA.find(z=>z.b==(s.media||sm.mb));return{st:dn(s.sub||x.u),r:[rdF("Sample ID",s.ar),rdF("Sampling Point",s.loc.split("/").pop()),rdF("Sampled By",sm.by),rdF("Sampling State",stOf(s)),rdF("Media Batch",(s.media||sm.mb)?(s.media||sm.mb)+(m?" · "+m.n:""):""),rdF("Submitted By",x.u||sm.by),rdF("Submitted On",x.t||s.subOn),...RV(s.sub||x.u)],wx:[rdCk("sam",sm),rdDs(s,"sam"),rdInv(s,"med")]}}
 if(k=="exp")return{st:dn(sm.aend,sm.start),r:[rdF("Performed By",sm.by),rdF("Exposure Location",sm.loc),rdF("Exposure Start",sm.start?fT(sm.start):""),rdF("Exposure End",sm.aend?fT(sm.aend):""),rdF("Planned Exposure Time",sm.plan?dur(sm.plan):""),rdF("Total (Actual) Exposure Time",tot(sm)),rdF("Ended Early – Reason",sm.early),rdF("Temperature",sm.temp!=null?sm.temp+" °C":""),rdF("Humidity",sm.hum!=null?sm.hum+" %":""),rdF("Remarks",sm.rem),...sb(/^Exposure completed/,sm.aend?sm.by:""),...RV(sm.aend)],x:[]};
 if(k=="inc"&&ic2.skipped)return{st:stg("n","Skipped"),r:[rdF("Incubation","Skipped"),rdF("Reason",ic2.reason),rdF("Skipped By",ic2.by),rdF("Skipped On",ic2.at?fT(ic2.at):""),rdF("Remarks",ic2.rem)],wx:[]};if(k=="inc")return{st:dn(ic2.aend,ic2.start),r:[rdF("Incubated By",ic2.by),rdF("Storage Location",ic2.storage&&ic2.storage.loc),rdF("Storage Device / Incubator",ic2.n?ic2.n+(ic2.id?" ("+ic2.id+")":""):ic2.id),rdF("Rack / Shelf / Position",ic2.storage?[ic2.storage.rack,ic2.storage.shelf,ic2.storage.pos].filter(Boolean).join(" · "):ic2.shelf),rdF("Well Plates",ic2.storage&&ic2.storage.well),rdF("Set Temperature",ic2.temp!=null?(/°/.test(ic2.temp)?ic2.temp:ic2.temp+" °C"):""),rdF("Incubation Start",ic2.start?fT(ic2.start):""),rdF("Incubation End",ic2.aend?fT(ic2.aend):""),rdF("Planned Incubation Time",ic2.plan?dur(ic2.plan):""),rdF("Total (Actual) Incubation Time",tot(ic2)),rdF("Ended Early – Reason",ic2.early),rdF("Remarks",ic2.rem),...sb(/^Incubation completed/,ic2.aend?ic2.by:""),...RV(ic2.aend)],wx:[rdCk("inc",ic2),rdDs(s,"inc"),rdInv(s,"ins")]};
 if(k=="col")return{st:dn(cn.by),r:[rdF("Collected By",cn.by),rdF("Collected On",cn.at?fT(cn.at):""),rdF("Assigned To",icLbl(cn.to)),rdF("Remarks",cn.rem),...sb(/^Sample collected/,cn.by),...RV(cn.by)],wx:[rdCk("col",cn),rdDs(s,"col")]};
 const o=s.oos;
 if(k=="log"){const e=f(/^Result (entered|logged)/),og=o&&o.orig;return{st:dn(s.val!=null),r:[rdF("Result Entered By",s.rdBy||e.u),rdF("Result Entered On",s.logOn||e.t),rdF("Test Date",s.tdt?(/^\d{4}-/.test(s.tdt)?D(s.tdt):s.tdt):""),rdH("Result",s.val!=null?resVal(esc(s.val+" "+(s.u||"")),s.pf||pfOf(s.lim)):"--"),rdH("Result Status",s.val!=null?resStat(s.pf||pfOf(s.lim)):"--"),rdF("Limit Status",s.lim),rdH("Limits",s.val!=null?limInfo(s).txt:"--"),rdF("Observation",s.obs),rdF("Re-log Requested – Reason",s.rej),rdF("Deviation Raised",o&&o.dev),...(og?[rdF("Original Result (before investigation)",og.val+" "+(og.u||"")+" – "+(og.pf||""))]:[]),...sb(/^Submitted to Review|^Result (entered|logged)/,s.rdBy),...RV(s.val!=null)],x:[]}}
 const ap=s.stage=="Approved"||s.stage=="COA Generated",x=[];
 if(o)x.push(`<div class="rdx"><div class="rdxt">Deviation / Investigation – ${esc(o.dev)}</div><div class="rdg">${[rdF("Deviation Status",o.st),rdF("Raised On",o.at),rdF("Investigator",o.by),rdF("Investigation Submitted On",o.sub),rdF("Root Cause Category",o.rc),rdF("Investigation Findings",o.desc),rdF("CAPA",(o.capa||[]).join(", ")),rdF("Decision",o.dec),rdF("Decided By",o.decBy),rdF("Decided On",o.decOn),rdF("Decision Remarks",o.rem),rdF("Deviation Closed On",o.closed)].join("")}</div></div>`),o.ck&&o.ck.length&&x.push(rdTb("Investigation Checklist",["#","Checklist item","Response"],o.ck.map((c,i)=>[i+1,esc(c.i),esc(c.a||"--")])));
 return{st:ap?stg("d","Approved"):s.stage=="Validated"?stg("p","Pending approval"):s.stage=="Investigation"?stg("a","Under investigation"):stg("p","Not yet reviewed"),r:[rdF("Reviewed (Validated) By",s.valBy),rdF("Reviewed (Validated) On",s.valOn),rdF("Approved (E-signed) By",s.appBy),rdF("Approved On",s.appOn),rdF("Current Status",SENT.includes(s.stage)?stLabel(s):""),rdF("Sent for Investigation – Reason",s.invReason),rdF("Returned for Re-logging – Reason",s.rej)],x}};
const rdBlk=(s,k,T)=>{const t=(RDA.find(z=>z[0]==k)||[])[1],a=rdAct(s,k);if(/Not yet (performed|reviewed)/.test(a.st))return"";return`<div class="rda"><div class="rdh"><h4>${t}</h4>${a.st}</div><div class="rdg">${a.r.join("")}</div>${(a.x||[]).join("")}${rdLog(T[k],rdFl(s,k))}</div>`};
const rdDoc=s=>{const sm=s.sm||{},i2=s.inc||{},cn=s.cn||{},ds=s.ds,did={sam:!!(s.sub||sm.start),inc:!!i2.start,col:!!cn.by},cks=[["sam",sm],["inc",i2],["col",cn]].filter(([k,r])=>did[k]&&r.ck&&r.ck.id),H={sam:"Sampling &amp; Exposure",inc:"Incubation",col:"Sample Collection"},T=dsTpl(s),rec=(ds&&ds.rec)||{},
 fin=s.val!=null,rv=s.valBy||s.appBy,lk=SENT.includes(s.stage),
 st=k=>did[k]?"":" – not yet performed";
 /* the datasheet is common to Sampling, Exposure, Incubation, Collection, Review and post-Sample-Logging: it is always part of the raw data report */
 return`<div class="rdds"><div class="rddh"><div><b>${esc(T.id)}</b> · ${esc(T.nm)}<div class="sm2">${esc(dsDesc(s))}</div></div><span class="sm2">${esc(s.ar)} · ${esc(s.loc.split("/").pop())} · ${esc(s.m)}</span></div><div class="rdg">${rdF("Datasheet ID",T.id)}${T.det.map(([l,v])=>rdF(l,v)).join("")}${rdF("Grade/ISO",s.g)}${rdF("Sampling State",stOf(s))}${rdF("Datasheet Status",ds&&ds.v?"Entries recorded (v"+ds.v+")":"Available – no entries recorded")}${rdF("Datasheet Applies To","Sampling, Exposure, Incubation, Collection, Sample Logging, Review")}</div>`
 +["sam","inc","col"].map(k=>rdTb(H[k]+st(k),["Step","Activity","Observation / Record"],(k=="inc"&&s.inc&&s.inc.skipped?[]:T.steps[k]).map((r,i)=>[i+1,esc(r[0]),esc(rec[k+i]||"--")]))).join("")
 +rdInv(s,"med")+rdInv(s,"ins")
 +cks.map(([k,r])=>rdCk(k,r)).join("")
 +rdTb("Datasheet – Sample Logging, Review &amp; Approval",["Stage","Status","By","On"],[
   ["Sample Logging",fin?"Result logged":"Not yet logged",esc(s.rdBy||"--"),esc(s.logOn||"--")],
   ["Datasheet Lock",lk?"Locked – sent to review":"Open for entry","--","--"],
   ["Review (Validated)",s.valBy?"Reviewed":"Pending",esc(s.valBy||"--"),esc(s.valOn||"--")],
   ["Approval (E-signed)",s.appBy?"Approved":"Pending",esc(s.appBy||"--"),esc(s.appOn||"--")]])
 +`</div>`};
const rdCard=(s,open)=>{const T=rdTrail(s),chev='<svg class="ic atc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
 sec=(n,h)=>h.trim()?`<div class="rdsh">${n}</div>${h}`:"",
 ws=rdDoc(s)+(T.ws.length?rdLog(T.ws):"");
 return`<details class="rdc" ${open?"open":""}><summary><span class="rdt"><b>${esc(s.ar)}</b> · ${esc(s.loc.split("/").pop())} · ${esc(s.m)}</span><span class="rds">${esc(s.g)}${stOf(s)?" · "+esc(stOf(s)):""} · ${sp(stLabel(s))}</span>${ic("cd","atc")}</summary><div class="rdb">${sec("1. Sampling &amp; Incubation Data",["sam","exp","inc","col"].map(k=>rdBlk(s,k,T)).join(""))}${sec("2. Sample Logging Data",rdBlk(s,"log",T))}${sec("3. Review &amp; Approval Data",rdBlk(s,"rev",T))}${sec("4. Datasheet Data",ws?`<div class="rda">${ws}</div>`:"")}</div></details>`};
PAGES.rdr=()=>{
 const all=cycles().filter(c=>coaOf(c)&&c.rows.some(x=>x.stage=="COA Generated"));
 if(RD){const c=all.find(z=>z.id==RD.id&&z.due==RD.due);if(!c){RD=null}else{const rs=c.rows.filter(x=>x.stage=="COA Generated").sort((a,b)=>(a.loc+a.m)<(b.loc+b.m)?-1:1),L=new Set(rs.map(x=>PI(x.loc).loc)).size,co=coasOf(c),cl=co[co.length-1];
  $("#pg").innerHTML=`<div class="pt"><h1>Raw Data Report – ${esc(c.id+"/"+c.no)}</h1><div class="pb"><button class="btn o" id="rdb">Back to Raw Data Report</button><button class="btn o" id="pp">${ic("print")}Print</button></div></div>
<div class="rdg rdsum"><div><label>Schedule ID</label><b>${esc(c.id+"/"+c.no)}</b></div><div><label>Schedule Name</label><b>${esc(c.name)}</b></div><div><label>Due Date</label><b>${D(c.due)}</b></div><div><label>Frequency</label><b>${esc(c.freq)}</b></div><div><label>Monitoring Locations</label><b>${L}</b></div><div><label>Completed Methods</label><b>${rs.length}</b></div><div><label>COA No.</label><b>${co.map(z=>esc(z.no)).join(", ")}</b></div><div><label>COA Generated On / By</label><b>${esc(cl.genOn+" · "+cl.genBy)}</b></div></div>
${rs.map((s,i)=>rdCard(s,i==0)).join("")}`;
  $("#rdb").onclick=()=>{RD=null;render()};$("#pp").onclick=()=>doPrint();return}}
 list({title:"Raw Data Report",cols:["Schedule ID","Schedule Name","Due Date","Frequency","Monitoring Locations","Completed Methods","COA No.","COA Generated On"],data:all,
  row:c=>[`<button type="button" class="hlink">${esc(c.id+"/"+c.no)}</button>`,esc(c.name),D(c.due),esc(c.freq),new Set(c.rows.filter(x=>x.stage=="COA Generated").map(x=>PI(x.loc).loc)).size,c.rows.filter(x=>x.stage=="COA Generated").length,`<b>${coasOf(c).map(z=>esc(z.no)).join(", ")}</b>`,esc(coasOf(c).slice(-1)[0].genOn)],
  click:c=>{RD={id:c.id,due:c.due,no:c.no};render()},
  fields:[["Schedule ID",c=>c.id+"/"+c.no],["Schedule Name",c=>c.name],["Due Date",c=>D(c.due)],["Frequency",c=>c.freq],["Monitoring Locations",c=>[...new Set(c.rows.filter(x=>x.stage=="COA Generated").map(x=>PI(x.loc).loc))].join(" ")],["Completed Methods",c=>c.rows.filter(x=>x.stage=="COA Generated").length],["COA No.",c=>coasOf(c).map(r=>r.no).join(" ")],["COA Generated On",c=>coasOf(c).map(r=>r.genOn).join(" ")]],
  gdates:[{l:"Due Date",f:c=>c.due},{l:"COA Generated On",f:c=>coasOf(c).map(r=>pD((r.genOn||"").slice(0,11)))}],empty:"No schedules have a generated COA yet"})};

/* Reports › Trend Report: Location → Sampling Point → Monitoring Method (→ Schedule), last N schedule cycles, charts + detail table */
const TR=db.trd={loc:"",pt:"",ms:[],sch:"",st:"",dk:"coa",df:"",dt:"",n:10,stg:"all",go:false,mo:false,adv:false,tried:false,cust:false};
const TRN=[5,10,15,20,30];
const trCoaDate=x=>{const r=x.coa&&db.coas.find(z=>z.no==x.coa);return r?pD((r.genOn||"").slice(0,11)):""};
const trDt=x=>{if(!TR.df&&!TR.dt)return true;const d=TR.dk=="coa"?trCoaDate(x):x.due;return !!d&&(!TR.df||d>=TR.df)&&(!TR.dt||d<=TR.dt)};
const trSts=()=>[...new Set([...SSTATES,...trBase().filter(x=>PI(x.loc).loc==TR.loc&&(!TR.pt||x.loc==TR.pt)).map(x=>stOf(x)).filter(Boolean)])].sort();
const TRSTG={all:"All stages (results entered so far)",done:"Completed only (Approved / COA generated)",prog:"In progress / pending only"};
const trDone=x=>x.stage=="Approved"||x.stage=="COA Generated";
const trBase=()=>db.samples.filter(x=>x.sch&&!itemOff(x));
const trLocs=()=>[...new Set(trBase().map(x=>PI(x.loc).loc))].sort();
const trPts=()=>[...new Set(trBase().filter(x=>PI(x.loc).loc==TR.loc).map(x=>x.loc))].sort();
const trMs=()=>[...new Set(trBase().filter(x=>PI(x.loc).loc==TR.loc&&(!TR.pt||x.loc==TR.pt)).map(x=>x.m))].sort();
const trScs=()=>[...new Set(trBase().filter(x=>PI(x.loc).loc==TR.loc&&(!TR.pt||x.loc==TR.pt)&&(!TR.ms.length||TR.ms.includes(x.m))).map(x=>x.sch))].sort();
const trPtL=pid=>{const l=db.locs.find(z=>pid.startsWith(z.id+"/")),sp=pid.split("/").pop(),p=l&&l.pts.find(q=>q.sp==sp);return sp+(p?" · "+(p.scope?p.scope+" · ":"")+p.g:"")};
const trLim=s=>{const md=mdef(s);if(md.pass)return{q:1};if(md.limits){const f=k=>{const r=(md.limits[k]||[]).find(r=>r.c1&&r.c1.v!==""&&/^(&gt;|&ge;|>|≥)$/.test(r.c1.op));return r?+r.c1.v:null};return{al:f("alert"),ac:f("action")}}const L=limInfo(s);return{al:L.al,ac:L.ac}};
const trPf=x=>x.stage=="Not Performed"?"Not Performed":x.val==null?"--":(x.pf||pfOf(x.lim||limEval(x,x.val)));
const trVal=x=>x.stage=="Not Performed"?"--":x.val==null?"--":typeof x.val=="number"?x.val+" "+(x.u||"CFU"):esc(x.val);
const trShort=i=>D(i).slice(0,6);
function trData(){
 const cy=cycles(),no={};cy.forEach(c=>no[c.id+"|"+c.due]=c.no);
 const rows=trBase().filter(x=>PI(x.loc).loc==TR.loc&&(!TR.pt||x.loc==TR.pt)&&(!TR.ms.length||TR.ms.includes(x.m))&&(!TR.sch||x.sch==TR.sch)&&(!TR.st||stOf(x)==TR.st)&&trDt(x)&&(TR.stg=="all"||(TR.stg=="done"?trDone(x):!trDone(x))));
 const g={};rows.forEach(x=>{const k=x.sch+"|"+x.due;(g[k]=g[k]||{k,sch:x.sch,due:x.due,rows:[]}).rows.push(x)});
 const all=Object.values(g).filter(c=>c.due<=TODAY||c.rows.some(x=>x.stage!="Due")).sort((a,b)=>a.due<b.due?1:a.due>b.due?-1:a.sch<b.sch?1:-1);
 const cs=all.slice(0,Math.max(1,TR.n||10)).reverse();
 cs.forEach(c=>{c.no=no[c.k];c.lbl=c.sch+(c.no?"/"+c.no:"")});
 return{cs,avail:all.length}}
function trChart(pid,m,cs){
 const pts=cs.map((c,i)=>({i,c,x:c.rows.filter(r=>r.loc==pid&&r.m==m).pop()})),s0=(pts.find(p=>p.x)||{}).x;if(!s0)return"";
 const L=trLim(s0),head=`<h4>${esc(trPtL(pid))} – ${esc(m)}</h4><span class="sm2">${esc(pid)} · ${limInfo(s0).txt||"--"}</span>`;
 const cl=p=>{const f=trPf(p.x);return f=="Pass"?"var(--ok)":f=="Fail"?"var(--rd)":f=="Under Alert Limit"?"var(--pe)":"#9aa5b1"};
 if(L.q)return`<div class="trc">${head}<div class="trq">${pts.map(p=>{const f=p.x?trPf(p.x):"--";return`<div class="trqc ${f=="Pass"?"ok":f=="Fail"?"bad":"na"}" title="${esc(p.c.lbl)}">${p.x&&p.x.val!=null&&p.x.stage!="Not Performed"?trVal(p.x):esc(p.x&&p.x.stage=="Not Performed"?"Not performed":"No result")}<i>${esc(p.c.lbl)} · ${trShort(p.c.due)}</i></div>`}).join("")}</div></div>`;
 const vs=pts.filter(p=>p.x&&typeof p.x.val=="number"),tntcs=pts.filter(p=>p.x&&isTNTC(p.x.val)),n=pts.length;
 if(!vs.length&&!tntcs.length)return`<div class="trc">${head}<div class="empty">No results entered yet for the selected schedules</div></div>`;
 const W=560,H=215,ml=42,mr=64,mt=14,mb=46,iw=W-ml-mr,ih=H-mt-mb,vals=vs.map(p=>p.x.val);
 const raw=Math.max(...vals,L.al??0,L.ac??0,1)*1.1,mg=10**Math.floor(Math.log10(raw)),top=[1,2,2.5,4,5,10].map(k=>k*mg).find(v=>v>=raw),X=i=>n==1?ml+iw/2:ml+iw*i/(n-1),Y=v=>mt+ih-v/top*ih,step=Math.max(1,Math.ceil(n/Math.floor(iw/52)));
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend of ${esc(m)} at ${esc(trPtL(pid))}">`;
 for(let k=0;k<=4;k++){const v=top*k/4;s+=`<line class="gl" x1="${ml}" x2="${W-mr}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${ml-6}" y="${Y(v)+3}" text-anchor="end">${top>=8?Math.round(v):v.toFixed(1)}</text>`}
 if(L.al!=null)s+=`<line class="al" x1="${ml}" x2="${W-mr}" y1="${Y(L.al)}" y2="${Y(L.al)}"/><text class="tal" x="${W-mr+4}" y="${Y(L.al)+(L.ac!=null&&Math.abs(Y(L.al)-Y(L.ac))<11?-3:3)}">Alert ${L.al}</text>`;
 if(L.ac!=null)s+=`<line class="ac" x1="${ml}" x2="${W-mr}" y1="${Y(L.ac)}" y2="${Y(L.ac)}"/><text class="tac" x="${W-mr+4}" y="${Y(L.ac)+(L.al!=null&&Math.abs(Y(L.al)-Y(L.ac))<11?9:3)}">Action ${L.ac}</text>`;
 pts.forEach(p=>{if(p.i%step==0||p.i==n-1)s+=`<text x="${X(p.i)}" y="${H-mb+14}" text-anchor="middle">${esc(p.c.lbl.replace("SCH-",""))}</text><text x="${X(p.i)}" y="${H-mb+26}" text-anchor="middle">${trShort(p.c.due)}</text>`});
 if(vs.length)s+=`<path class="ln" d="${vs.map((p,k)=>(k?"L":"M")+X(p.i).toFixed(1)+" "+Y(p.x.val).toFixed(1)).join(" ")}"/>`;
 vs.forEach(p=>{s+=`<circle cx="${X(p.i).toFixed(1)}" cy="${Y(p.x.val).toFixed(1)}" r="4.5" fill="${cl(p)}" stroke="#fff" stroke-width="1.2"><title>${esc(p.c.lbl)} · ${D(p.c.due)} · ${p.x.val} ${esc(p.x.u||"CFU")} · ${esc(trPf(p.x))}</title></circle>`});
 tntcs.forEach(p=>{s+=`<rect x="${(X(p.i)-5).toFixed(1)}" y="${mt-3}" width="10" height="10" rx="2" fill="var(--rd)" stroke="#fff" stroke-width="1.2"><title>${esc(p.c.lbl)} · ${D(p.c.due)} · TNTC · Action Limit</title></rect>`});
 s+="</svg>";
 const avg=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;let tr="Not enough data";
 if(vals.length>=3){const xs=vs.map(p=>p.i),mx=xs.reduce((a,b)=>a+b,0)/xs.length,sl=xs.reduce((a,x,k)=>a+(x-mx)*(vals[k]-avg),0)/xs.reduce((a,x)=>a+(x-mx)**2,0),ch=sl*(xs[xs.length-1]-xs[0]),th=Math.max(avg,1)*.25;tr=ch>th?"▲ Rising":ch<-th?"▼ Falling":"► Stable"}
 return`<div class="trc">${head}${s}<div class="trs"><span>Results <b>${vals.length+tntcs.length}</b></span><span>Average <b>${vals.length?avg.toFixed(1):"--"}</b></span><span>Maximum <b>${tntcs.length?"TNTC":Math.max(...vals)}</b></span><span>Latest <b>${trVal((pts.filter(p=>p.x&&p.x.val!=null).pop()||{}).x||{})}</b></span>${tntcs.length?`<span style="color:var(--rd)">TNTC <b>${tntcs.length}</b></span>`:""}<span>Trend <b>${tr}</b></span></div></div>`}
document.addEventListener("click",e=>{const d=document.getElementById("tmd");if(d&&d.open&&!d.contains(e.target)){d.open=false;TR.mo=false}});
PAGES.trd=()=>{
 const T=TR,locs=trLocs();if(T.loc&&!locs.includes(T.loc)){T.loc=T.pt=T.sch=T.st="";T.ms=[];T.go=false}
 const sel=(id,val,arr,ph,lab,dis)=>`<select class="i" id="${id}" ${dis?"disabled":""}><option value="">${ph}</option>${arr.map(a=>`<option value="${esc(a)}" ${a==val?"selected":""}>${esc(lab?lab(a):a)}</option>`).join("")}</select>`;
 const pts=T.loc?trPts():[],ms=T.loc?trMs():[],scs=T.loc?trScs():[];
 if(T.pt&&!pts.includes(T.pt))T.pt="";T.ms=T.ms.filter(m=>ms.includes(m));const sts=T.loc?trSts():[];if(T.st&&!sts.includes(T.st))T.st="";if(T.sch&&!scs.includes(T.sch))T.sch="";
 const advN=[T.st,T.sch,T.df||T.dt,T.stg!="all"].filter(Boolean).length;
 const scl=id=>{const s=db.scheds.find(z=>z.id==id);return id+(s&&s.name?" – "+s.name:"")};
 $("#pg").innerHTML=`<div class="pt"><h1>Trend Report</h1><div class="pb"><button class="btn o" id="pp">${ic("print")}Print</button><button class="btn o" id="pd" ${T.go?"":"disabled"}>${ic("dl")}Download</button></div></div>
 <div class="trf"><div class="trf-b">
  <div class="trf-i ${T.tried&&!T.loc?"bad":""}"><label><b>1</b>Monitoring Location <em class="rq">*</em></label>${sel("tl",T.loc,locs,"Select location")}${T.tried&&!T.loc?`<div class="ferr">Please select Monitoring Location.</div>`:""}</div>
  <div class="trf-i ${T.tried&&T.loc&&!T.pt?"bad":""}"><label><b>2</b>Sampling Point <em class="rq">*</em></label>${sel("tp",T.pt,pts,"Select sampling point",trPtL,!T.loc)}${T.tried&&T.loc&&!T.pt?`<div class="ferr">Please select Sampling Point.</div>`:""}</div>
  <div class="trf-i ${T.tried&&T.pt&&!T.ms.length?"bad":""}"><label><b>3</b>Monitoring Methods <em class="rq">*</em></label><details class="trm ${T.pt?"":"dis"}" id="tmd" ${T.mo&&T.pt?"open":""}><summary>${T.ms.length?T.ms.length==1?esc(T.ms[0]):T.ms.length+" methods selected":"Select method(s)"}</summary><div class="trml">${ms.map(m=>`<label><input type="checkbox" value="${esc(m)}" ${T.ms.includes(m)?"checked":""}>${esc(m)}</label>`).join("")}<div class="trmb"><button type="button" class="btn sm g" id="tma">Select all</button><button type="button" class="btn sm g" id="tmc">Clear</button></div></div></details>${T.tried&&T.pt&&!T.ms.length?`<div class="ferr">Please select at least one Monitoring Method.</div>`:""}</div>
  <div class="trf-i"><label>Last schedules / reports</label><div class="trn2"><select class="i" id="tnp">${TRN.map(n=>`<option value="${n}" ${!T.cust&&T.n==n?"selected":""}>Last ${n}</option>`).join("")}<option value="c" ${T.cust||!TRN.includes(T.n)?"selected":""}>Custom…</option></select>${T.cust||!TRN.includes(T.n)?`<input class="i" id="tn" type="number" min="1" max="200" step="1" value="${T.n}" title="Number of previous schedules">`:""}</div></div>
  <div class="trf-a"><button class="btn" id="tgo">Generate Report</button><button class="btn g" id="trs">Reset</button></div>
 </div>
 <button type="button" class="tra ${T.adv?"on":""}" id="tadv" aria-expanded="${T.adv}">${ic("cd","ic tch")}Advanced Filters${advN?`<i>${advN}</i>`:""}</button>
 ${T.adv?`<div class="trf-g">
  <div class="trf-i"><label>Sampling State</label>${sel("tst",T.st,sts,"All states",null,!T.loc)}</div>
  <div class="trf-i"><label>Schedule</label>${sel("ts",T.sch,scs,"All schedules",scl,!T.loc)}</div>
  <div class="trf-i"><label>Date based on</label><select class="i" id="tdk"><option value="coa" ${T.dk=="coa"?"selected":""}>COA / Report generated date</option><option value="due" ${T.dk=="due"?"selected":""}>Schedule due date</option></select></div>
  <div class="trf-i ${T.df&&T.dt&&T.df>T.dt?"bad":""}"><label>From date</label>${dpk("tdf","",T.df,"")}${T.df&&T.dt&&T.df>T.dt?`<div class="ferr">From date cannot be after To date.</div>`:""}</div>
  <div class="trf-i ${T.df&&T.dt&&T.df>T.dt?"bad":""}"><label>To date</label>${dpk("tdt","",T.dt,"")}</div>
  <div class="trf-i"><label>Result stage</label><select class="i" id="tg">${Object.entries(TRSTG).map(([k,v])=>`<option value="${k}" ${k==T.stg?"selected":""}>${v}</option>`).join("")}</select></div>
 </div>`:""}</div><div id="tro"></div>`;
 const rr=()=>{T.go=false;render()},on=(id,f)=>{const e=$(id);if(e)e.onchange=f};
 $("#tl").onchange=e=>{T.loc=e.target.value;T.pt=T.sch=T.st="";T.ms=[];T.mo=false;T.tried=false;rr()};
 $("#tp").onchange=e=>{T.pt=e.target.value;T.ms=[];T.sch="";T.mo=!!T.pt;T.tried=false;rr()};
 $("#tmd").ontoggle=e=>{T.mo=e.target.open};
 const mset=a=>{T.ms=a;T.sch="";T.mo=true;if(!a.length)T.go=false;else T.tried=false;render()};
 document.querySelectorAll("#tmd input[type=checkbox]").forEach(c=>c.onchange=()=>mset([...document.querySelectorAll("#tmd input:checked")].map(i=>i.value)));
 $("#tma").onclick=()=>mset(ms.slice());$("#tmc").onclick=()=>mset([]);
 $("#tadv").onclick=()=>{T.adv=!T.adv;render()};
 on("#tst",e=>{T.st=e.target.value;render()});on("#tdk",e=>{T.dk=e.target.value;render()});
 on("#tdf",e=>{T.df=dget(e.target);render()});on("#tdt",e=>{T.dt=dget(e.target);render()});
 on("#ts",e=>{T.sch=e.target.value;render()});
 on("#tnp",e=>{if(e.target.value=="c"){T.cust=true}else{T.cust=false;T.n=+e.target.value}render()});
 on("#tn",e=>{const v=Math.floor(+e.target.value);T.n=v>=1?Math.min(v,200):10;render()});
 on("#tg",e=>{T.stg=e.target.value;render()});
 $("#tgo").onclick=()=>{if(!T.loc||!T.pt||!T.ms.length){T.tried=true;render();focusFirstErr($("#pg"));return}if(T.df&&T.dt&&T.df>T.dt){T.adv=true;render();focusFirstErr($("#pg"));return}T.go=true;render()};
 $("#trs").onclick=()=>{Object.assign(T,{loc:"",pt:"",ms:[],sch:"",st:"",dk:"coa",df:"",dt:"",n:10,stg:"all",go:false,mo:false,adv:false,tried:false,cust:false});render()};
 $("#pp").onclick=()=>doPrint();
 const out=$("#tro");
 if(!T.go){out.innerHTML=`<div class="flow">Select the mandatory filters – <b>Monitoring Location</b>, <b>Sampling Point</b> and <b>Monitoring Method(s)</b> – and click <b>Generate Report</b>. Open <b>Advanced Filters</b> to narrow by sampling state, schedule, COA / report generated date range, number of previous schedules (default 10) and result stage.</div>`;return}
 const{cs,avail}=trData(),rows=cs.flatMap(c=>c.rows.map(x=>({c,x}))).sort((a,b)=>a.c.due<b.c.due?1:a.c.due>b.c.due?-1:a.x.loc<b.x.loc?-1:a.x.loc>b.x.loc?1:a.x.m<b.x.m?-1:1);
 const cnt=f=>rows.filter(r=>f(trPf(r.x))).length;
 const combos=[...new Set(rows.map(r=>r.x.loc+"\u0001"+r.x.m))].sort().map(k=>k.split("\u0001"));
 out.innerHTML=`<div class="trh"><span>Location <b>${esc(T.loc)}</b></span><span>Sampling point <b>${esc(trPtL(T.pt))}</b></span><span>Methods <b>${T.ms.map(esc).join(", ")}</b></span><span>Range <b>Last ${T.n} schedules</b></span><span>Sampling state <b>${T.st?esc(T.st):"All"}</b></span>${T.df||T.dt?`<span>${T.dk=="coa"?"COA generated":"Due date"} <b>${T.df?D(T.df):"…"} to ${T.dt?D(T.dt):"…"}</b></span>`:""}<span>Schedule <b>${T.sch?esc(T.sch):"All"}</b></span><span>Stage <b>${esc(TRSTG[T.stg].split(" (")[0])}</b></span><span>Generated <b>${fmt()}</b></span></div>
 ${!cs.length?`<div class="empty">No schedule cycles with samples match these filters</div>`:`
 ${avail<T.n?`<div class="trn">Only ${avail} schedule cycle${avail==1?"":"s"} available for these filters – you asked for ${T.n}.</div>`:""}
 <div class="cards"><div class="card"><b>${cs.length}</b>Schedule cycles shown</div><div class="card"><b>${rows.filter(r=>r.x.val!=null&&r.x.stage!="Not Performed").length}</b>Results</div><div class="card"><b style="color:var(--ok)">${cnt(f=>f=="Pass")}</b>Pass</div><div class="card"><b style="color:var(--pe)">${cnt(f=>f=="Under Alert Limit")}</b>Under Alert Limit</div><div class="card"><b style="color:var(--rd)">${cnt(f=>f=="Fail")}</b>Fail (Action)</div><div class="card"><b>${cnt(f=>f=="Not Performed")}</b>Not Performed</div><div class="card"><b>${rows.filter(r=>r.x.val==null&&r.x.stage!="Not Performed").length}</b>Awaiting result</div></div>
 <div class="trk"><span style="--c:var(--ok)">Within limit</span><span style="--c:var(--pe)">Alert limit</span><span style="--c:var(--rd)">Action limit</span><span style="--c:#9aa5b1">No result</span></div>
 <div class="trg">${combos.map(([p,m])=>trChart(p,m,cs)).join("")}</div>
 <h3>Schedule-wise results (latest first)</h3>
 <div class="tblw"><table class="trt"><thead><tr><th>Schedule / Cycle</th><th>Due Date</th><th>Sampling Point</th><th>Method</th><th>Sample ID</th><th>Sampling State</th><th>Result</th><th>Limit Status</th><th>Current Stage</th><th>COA No. / Generated</th></tr></thead><tbody>${rows.map(({c,x})=>{const rv=trVal(x),rp=trPf(x);return`<tr><td><b>${esc(c.lbl)}</b></td><td>${D(c.due)}</td><td>${esc(x.loc.split("/").pop())}</td><td>${esc(x.m)}</td><td>${x.ar?esc(x.ar):"--"}</td><td>${esc(stOf(x)||"--")}</td><td class="${rv=="--"?"":"rvc "+resCls(rp)}">${rv=="--"?"--":resVal(rv,rp)}</td><td>${sp(rp)}</td><td>${sp(stLabel(x))}</td><td>${x.coa?esc(x.coa)+(trCoaDate(x)?`<div class="sm2">${D(trCoaDate(x))}</div>`:""):"--"}</td></tr>`}).join("")}</tbody></table></div>`}`;
 $("#pd").onclick=()=>{const t=out.querySelector(".trt");if(!t)return toast("Nothing to download");const q=v=>'"'+v.replace(/\s+/g," ").trim().replace(/"/g,'""')+'"',csv=[...t.rows].map(r=>[...r.cells].map(c=>q(c.textContent)).join(",")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="Trend_Report_"+T.loc.replace(/\W+/g,"_")+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)};
};

/* Reports › Location History Report: one row per monitoring location – schedule status summary; the pop-up icon opens the location's schedule history (Completed / Due Date / Tolerance / Due Date Crossed cycles only – future schedules are not listed) */
const LH={tab:0,q:""},LHTAB=["All","Overdue","Due","Up to Date","Scheduled","Not Scheduled"],lhFin=["Approved","COA Generated","Not Performed","Terminated"],LHSHOW=["Due Date Crossed","Due Date","Tolerance","Completed"];
const lhStage=c=>{const sc=db.scheds.find(z=>z.id==c.sch)||{},r=c.rows;if(r.every(x=>lhFin.includes(x.stage)))return"Completed";if(r.some(x=>x.stage!="Due"||x.sub))return"In Progress";return tst(c.due,sc.tol,sc.st=="On Hold")};
const lhK=t=>t=="Completed"||t=="Up to Date"?"ok":t=="Due Date Crossed"||t=="Overdue"?"bad":["Due Date","Tolerance","Due"].includes(t)?"warn":t=="Not Scheduled"?"mu":"info";
const lhc=t=>`<span class="hxc k-${lhK(t)}">${esc(t)}</span>`;
function lhRows(){const cy=cycles(),no={};cy.forEach(c=>no[c.id+"|"+c.due]=c.no);
 return db.locs.map(l=>{const g={};db.samples.filter(x=>x.sch&&!itemOff(x)&&PI(x.loc).loc==l.id).forEach(x=>{const k=x.sch+"|"+x.due;(g[k]=g[k]||{sch:x.sch,due:x.due,rows:[]}).rows.push(x)});
  const all=Object.values(g).sort((a,b)=>a.due<b.due?1:a.due>b.due?-1:a.sch<b.sch?1:-1);
  all.forEach(c=>{const sc=db.scheds.find(z=>z.id==c.sch)||{},f=t=>c.rows.filter(x=>trPf(x)==t).length;c.no=no[c.sch+"|"+c.due];c.lbl=c.sch+(c.no?"/"+c.no:"");c.name=sc.name||"";c.freq=sc.freq||"--";c.stage=lhStage(c);
   c.pass=f("Pass");c.alert=f("Under Alert Limit");c.fail=f("Fail");c.np=f("Not Performed");c.aw=c.rows.filter(x=>x.val==null&&x.stage!="Not Performed"&&x.stage!="Terminated").length;c.sps=new Set(c.rows.map(x=>x.loc)).size;c.ms=c.rows.length;c.coa=[...new Set(c.rows.map(x=>x.coa).filter(Boolean))].join(", ")});
  const cs=all.filter(c=>LHSHOW.includes(c.stage)),done=cs.filter(c=>c.stage=="Completed"),n=t=>cs.filter(c=>c.stage==t).length,scIds=[...new Set(cs.map(c=>c.sch))].sort();
  return{l,cs,done,scIds,n,latest:done[0],st:!all.length?"Not Scheduled":!cs.length?"Scheduled":n("Due Date Crossed")?"Overdue":(n("Due Date")+n("Tolerance"))?"Due":"Up to Date"}})}
const lhRes=c=>`<span class="Pass">${c.pass} pass</span>${c.alert?` · <span class="UnderAlertLimit">${c.alert} alert</span>`:""}${c.fail?` · <span class="Fail">${c.fail} fail</span>`:""}`;
function lhTrend(lid){TR.loc=lid;TR.pt=trPts()[0]||"";TR.ms=TR.pt?trMs():[];TR.sch=TR.st="";TR.df=TR.dt="";TR.n=10;TR.cust=false;TR.stg="all";TR.adv=false;TR.mo=false;TR.go=!!TR.ms.length;go("trd")}
function lhCsv(rows){const q=v=>'"'+String(v).replace(/\s+/g," ").trim().replace(/"/g,'""')+'"',h=["Monitoring Location","Building","Department","Room","Schedule / Cycle","Schedule Name","Frequency","Due Date","Schedule Status","Sampling Points","Methods","Pass","Under Alert Limit","Fail","Not Performed","Awaiting Result","COA No."],o=[h.map(q).join(",")];
 rows.forEach(r=>r.cs.forEach(c=>o.push([r.l.id,r.l.b,r.l.dept,r.l.r,c.lbl,c.name,c.freq,D(c.due),c.stage,c.sps,c.ms,c.pass,c.alert,c.fail,c.np,c.aw,c.coa||"--"].map(q).join(","))));
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([o.join("\n")],{type:"text/csv"}));a.download="Location_History_Report.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
function lhPop(r){const L=r.l;
 modal("Schedule History – "+esc(L.id),kv([["Monitoring Location",`<b>${esc(L.id)}</b>`],["Building",esc(L.b)],["Department",esc(L.dept)],["Room",esc(L.r)],["Schedules",r.scIds.length?esc(r.scIds.join(", ")):"--"]])
  +`<div class="hxs">${LHSHOW.map(t=>r.n(t)?`<span>${lhc(t)} <b>${r.n(t)}</b></span>`:"").join("")}</div>`
  +`<div class="tblw" style="margin-top:10px"><table class="hxn"><thead><tr><th>Schedule / Cycle</th><th>Schedule Name</th><th>Frequency</th><th>Due Date</th><th>Sampling Points</th><th>Methods</th><th>Pass</th><th>Alert</th><th>Fail</th><th>Not Performed</th><th>Awaiting</th><th>Schedule Status</th><th>COA No.</th></tr></thead><tbody>${r.cs.map(c=>`<tr class="${c.stage!="Completed"?"hxq":""}"><td><b>${esc(c.lbl)}</b>${c===r.latest?` <span class="hxc k-info">Latest completed</span>`:""}</td><td>${esc(c.name)}</td><td>${esc(c.freq)}</td><td>${D(c.due)}</td><td>${c.sps}</td><td>${c.ms}</td><td class="Pass">${c.pass||"--"}</td><td class="UnderAlertLimit">${c.alert||"--"}</td><td class="Fail">${c.fail||"--"}</td><td>${c.np||"--"}</td><td>${c.aw||"--"}</td><td>${lhc(c.stage)}</td><td>${c.coa?esc(c.coa):"--"}</td></tr>`).join("")||`<tr><td colspan="13" class="empty">No completed, due or crossed schedules yet</td></tr>`}</tbody></table></div>`,
  [{t:"View Trend Report",c:"",f:()=>{lhTrend(L.id)}}]);widen()}
const LHFC={"Overdue":"bad","Due":"warn","Up to Date":"ok","Scheduled":"info","Not Scheduled":"mu"};
const lhPtSt=(r,loc)=>{const cs=r.cs.filter(c=>c.rows.some(x=>x.loc==loc));return cs.some(c=>c.stage=="Due Date Crossed")?"Overdue":cs.some(c=>c.stage=="Due Date"||c.stage=="Tolerance")?"Due":cs.length?"Up to Date":r.st=="Scheduled"?"Scheduled":"No history yet"};
const LHSEV=["Overdue","Due","Scheduled","Up to Date","Not Scheduled"];
const lhPb=t=>`<span class="hxc k-${LHFC[t]||"mu"}">${esc(t)}</span>`;
/* click a Monitoring Location in the report: facility hierarchy of that location and its sampling points (same tree as the rest of the application) */
function lhHier(r,all){const L=r.l,lv=[[L.b,"Building / Block"],[L.dept,"Department"],[L.r,"Room"]].filter(x=>x[0]);
 const nodes=lv.map((x,i)=>`<div class="ht-n" style="--d:${i}"><b>${esc(x[0])}</b><span class="ht-k">${x[1]}</span></div>`).join("")+L.pts.map(p=>`<div class="ht-n ht-leaf" style="--d:${lv.length}"><b>${esc(p.sp)}</b><span class="ht-k">Sampling Point</span><span class="ht-m"> · ${esc(p.g)} (${esc(p.scope)}) · ${p.methods.map(x=>esc(x.m)).join(", ")||"--"}</span> ${lhPb(lhPtSt(r,L.id+"/"+p.sp))}</div>`).join("");
 modal("Facility Hierarchy – "+esc(L.id),`<div class="ht"><div class="ht-t">FACILITY HIERARCHY</div>${nodes}</div><div class="sm2" style="margin-top:10px">Monitoring Location ID: <b>${esc(L.id)}</b> · ${L.pts.length} sampling point${L.pts.length>1?"s":""}</div>`,[{t:"View on Floor Map",f:()=>{lhFloor(all,r)}}])}
function lhFloor(all,start){const bl={},bs=[];all.forEach((r,i)=>{r.fi=i;if(!bl[r.l.b]){bl[r.l.b]=[];bs.push(r.l.b)}bl[r.l.b].push(r)});
 const k=t=>"s-"+(LHFC[t]||"mu"),worst=a=>LHSEV.find(t=>a.some(r=>r.st==t))||"Not Scheduled",npt=a=>a.reduce((n,r)=>n+r.l.pts.length,0),
  code=r=>{const m=/\(([^)]+)\)\s*$/.exec(r.l.r);return m?m[1]:r.l.r},
  depts=b=>{const g={};bl[b].forEach(r=>(g[r.l.dept]=g[r.l.dept]||[]).push(r));return g},
  nOv=a=>a.reduce((n,r)=>n+r.n("Due Date Crossed"),0),nDu=a=>a.reduce((n,r)=>n+r.n("Due Date")+r.n("Tolerance"),0),
  ptS=(r,p)=>lhPtSt(r,r.l.id+"/"+p.sp),pl=(n,w)=>n+" "+w+(n==1?"":"s");
 modal("Floor Map – Location Heat Map",'<div id="fpv"></div>',[]);widen();
 const ov=[...document.querySelectorAll(".ov")].pop(),v=ov.querySelector("#fpv");ov.querySelector(".md").classList.add("fpm2");
 let S={b:null,d:null,r:null,p:null};const OPEN=new Set();
 const openPath=()=>{if(S.b)OPEN.add("b:"+S.b);if(S.d)OPEN.add("d:"+S.b+"|"+S.d);if(S.r)OPEN.add("r:"+S.r.fi)};
 if(start){S={b:start.l.b,d:start.l.dept,r:start,p:null};openPath()}
 const legend=`<div class="fpl">${["Overdue","Due","Up to Date","Scheduled","Not Scheduled"].map(t=>`<span class="${k(t)}"><i></i>${t}</span>`).join("")}</div>`;
 const tree=()=>{let h=`<div class="ft-h">HIERARCHY</div><div class="ft-n root ${!S.b?"on":""}" data-nav="site"><span class="ft-t"></span><b>All Buildings</b><span class="ft-c">${bs.length}</span></div>`;
  bs.forEach((b,i)=>{const a=bl[b],ob=OPEN.has("b:"+b),ds=depts(b);
   h+=`<div class="ft-n ${S.b==b&&!S.d&&!S.r?"on":""}" style="--d:1" data-nav="b" data-b="${i}"><span class="ft-t" data-tg="b:${esc(b)}">${ob?"▾":"▸"}</span><i class="fpd ${k(worst(a))}"></i><span>${esc(b)}</span></div>`;
   if(ob)Object.keys(ds).forEach((d,j)=>{const od=OPEN.has("d:"+b+"|"+d);
    h+=`<div class="ft-n ${S.b==b&&S.d==d&&!S.r?"on":""}" style="--d:2" data-nav="d" data-b="${i}" data-d="${j}"><span class="ft-t" data-tg="d:${esc(b)}|${esc(d)}">${od?"▾":"▸"}</span><span>${esc(d)}</span><span class="ft-c">${ds[d].length}</span></div>`;
    if(od)ds[d].forEach(r=>{const or=OPEN.has("r:"+r.fi);
     h+=`<div class="ft-n ${S.r===r&&S.p==null?"on":""}" style="--d:3" data-nav="r" data-r="${r.fi}"><span class="ft-t" data-tg="r:${r.fi}">${or?"▾":"▸"}</span><i class="fpd ${k(r.st)}"></i><span>${esc(r.l.r)}</span></div>`;
     if(or)r.l.pts.forEach((p,pi)=>{h+=`<div class="ft-n ${S.r===r&&S.p===pi?"on":""}" style="--d:4" data-nav="r" data-r="${r.fi}" data-p="${pi}"><span class="ft-t"></span><i class="fpd ${k(ptS(r,p))}"></i><span>${esc(p.sp)}</span></div>`})})})});
  return h};
 const crumbs=()=>{const up=S.r?"b":"site";return`<div class="fpc"><a data-nav="site">All Buildings</a>${S.b?` › <a data-nav="b" data-b="${bs.indexOf(S.b)}">${esc(S.b)}</a>`:""}${S.r?` › <b>${esc(S.r.l.r)}</b>`:S.d?` › <b>${esc(S.d)}</b>`:""}${S.b?`<button type="button" class="btn o" data-nav="${up}" data-b="${bs.indexOf(S.b)}">← Back</button>`:""}</div>`};
 const site=()=>`<div class="fsg">${bs.map((b,i)=>{const a=bl[b],w=worst(a),ds=depts(b);return`<div class="fsb ${k(w)}" data-nav="b" data-b="${i}" role="button" tabindex="0" title="Open ${esc(b)}"><div class="fsh"><div><b>${esc(b)}</b><div class="sm2">${pl(a.length,"room")} · ${pl(npt(a),"sampling point")}</div></div>${lhc(w)}</div><div class="fsp">${Object.keys(ds).map(d=>`<div class="fsz"><div class="fsz-t">${esc(d)}</div><div class="fsz-g">${ds[d].map(r=>`<div class="fsc ${k(r.st)}" data-nav="r" data-r="${r.fi}" title="${esc(r.l.r)} – ${esc(r.st)}"><b>${esc(code(r))}</b><span class="fsd">${r.l.pts.map(p=>`<i class="fpd ${k(ptS(r,p))}" style="width:9px;height:9px"></i>`).join("")}</span></div>`).join("")}</div></div>`).join("")}</div><div class="fsf">${nOv(a)?`<span class="Rejected">${nOv(a)} overdue</span>`:""}${nDu(a)?`<span class="Pending">${nDu(a)} due / tolerance</span>`:""}<span class="go">Open building ›</span></div></div>`}).join("")}</div>`;
 const cub=r=>{const g=[...new Set(r.l.pts.map(p=>p.g))];return`<div class="fcb ${k(r.st)}" data-nav="r" data-r="${r.fi}" role="button" tabindex="0" title="Open ${esc(r.l.r)}"><div class="fcb-bar"></div><div class="fcb-h"><b>${esc(r.l.r)}</b><span class="sm2">${esc(r.l.id)}</span></div><div class="fcb-g">${g.map(x=>`<span class="fcb-chip">${esc(x)}</span>`).join("")}</div><div class="fcb-pts">${r.l.pts.map(p=>{const s=ptS(r,p);return`<span class="fcb-pt" title="${esc(p.sp)} – ${esc(s)}"><i class="fpd ${k(s)}"></i>${esc(p.sp)}</span>`}).join("")}</div><div class="fcb-f">${lhc(r.st)}<span class="sm2">${r.done.length} completed</span></div><span class="fcb-door"></span></div>`};
 const bld=()=>{const a=bl[S.b],ds=depts(S.b);
  return`<div class="fbh"><div><b>${esc(S.b)}</b><div class="sm2">${pl(Object.keys(ds).length,"department")} · ${pl(a.length,"room")} · ${pl(npt(a),"sampling point")}</div></div><div class="fbc">${LHSEV.map(t=>({t,n:a.filter(r=>r.st==t).length})).filter(x=>x.n).map(x=>`<span class="hxc k-${LHFC[x.t]}">${x.t} ${x.n}</span>`).join("")}</div></div>`+Object.keys(ds).map(d=>`<section class="fz ${S.d==d?"hl":""}"><div class="fzh">${ic("layers")}<b>${esc(d)}</b><span class="sm2">${pl(ds[d].length,"room")}</span></div><div class="fzg">${ds[d].map(cub).join("")}</div></section>`).join("")};
 const room=()=>{const r=S.r,pts=r.l.pts,n=pts.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
  const inf=pts.map((p,i)=>{const loc=r.l.id+"/"+p.sp,cs=r.cs.filter(c=>c.rows.some(x=>x.loc==loc));return{p,i,s:lhPtSt(r,loc),cr:cs.filter(c=>c.stage=="Due Date Crossed").length,du:cs.filter(c=>c.stage=="Due Date"||c.stage=="Tolerance").length,dn:cs.filter(c=>c.stage=="Completed").length}});
  const sel=S.p!=null?inf[S.p]:null;
  const pins=inf.map(o=>`<button type="button" class="fpn ${k(o.s)} ${S.p===o.i?"on":""}" data-p="${o.i}" style="left:${o.p.pos?o.p.pos.x:((o.i%cols+.5)/cols*100).toFixed(1)}%;top:${o.p.pos?o.p.pos.y:((Math.floor(o.i/cols)+.5)/rows*100).toFixed(1)}%" title="${esc(o.p.sp)} – ${esc(o.s)}"><i>${o.i+1}</i><span>${esc(o.p.sp)}</span></button>`).join("");
  return`<div class="frh"><div><b>${esc(r.l.r)}</b><div class="sm2">${esc(r.l.id)} · ${esc(r.l.dept)}</div></div><div>${lhc(r.st)} <button type="button" class="btn o" data-sh="1" ${r.cs.length?"":"disabled"}>Schedule History</button></div></div>
  <div class="frx"><div><div class="fri ${k(r.st)}" style="min-height:${Math.max(300,rows*125)}px">${pins}<span class="fre"></span><span>Entrance</span></div></div>
  <div><div class="tblw fpz"><table class="hxn"><thead><tr><th>#</th><th>Sampling Point</th><th>Grade/ISO</th><th>Scope</th><th>Status</th><th>Cycles</th></tr></thead><tbody>${inf.map(o=>`<tr data-p="${o.i}" class="${S.p===o.i?"on":""}"><td>${o.i+1}</td><td><b>${esc(o.p.sp)}</b></td><td>${esc(o.p.g)}</td><td>${esc(o.p.scope)}</td><td>${lhPb(o.s)}</td><td>${o.cr?`<div class="Rejected">${o.cr} crossed</div>`:""}${o.du?`<div class="Pending">${o.du} due/tolerance</div>`:""}<div class="sm2">${o.dn} completed</div></td></tr>`).join("")}</tbody></table></div>
  ${sel?`<div class="fdt ${k(sel.s)}"><b>${esc(sel.p.sp)}</b> ${lhPb(sel.s)}<div class="sm2" style="margin-top:4px">${esc(sel.p.g)} · ${esc(sel.p.scope)} · ${esc(sel.p.ds||"--")}</div>${sel.p.d?`<div style="margin-top:4px">${esc(sel.p.d)}</div>`:""}<ul>${sel.p.methods.map(x=>`<li>${esc(x.m)} · ${esc(x.ss)} · ${esc(x.lt)}</li>`).join("")}</ul></div>`:`<div class="sm2" style="margin-top:10px">Select a sampling point to see its details.</div>`}</div></div>`};
 const nav=(t,d)=>{if(t=="site")S={b:null,d:null,r:null,p:null};else if(t=="b")S={b:bs[+d.b],d:null,r:null,p:null};else if(t=="d"){const b=bs[+d.b];S={b,d:Object.keys(depts(b))[+d.d],r:null,p:null}}else if(t=="r"){const r=all[+d.r];S={b:r.l.b,d:r.l.dept,r,p:d.p!=null&&d.p!==""?+d.p:null}}openPath();paint()};
 const paint=()=>{v.innerHTML=`<div class="fpl2"><aside class="ftr">${tree()}</aside><div class="fcv">${crumbs()}${legend}${S.r?room():S.b?bld():site()}</div></div>`;
  v.querySelectorAll("[data-tg]").forEach(t=>t.onclick=e=>{e.stopPropagation();const key=t.dataset.tg;OPEN.has(key)?OPEN.delete(key):OPEN.add(key);paint()});
  v.querySelectorAll("[data-nav]").forEach(t=>{const f=e=>{e.stopPropagation();nav(t.dataset.nav,t.dataset)};t.onclick=f;if(t.getAttribute("role")=="button")t.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();f(e)}}});
  v.querySelectorAll(".fpn[data-p],.fpz tr[data-p]").forEach(t=>t.onclick=()=>{S.p=+t.dataset.p;paint()});
  const sh=v.querySelector("[data-sh]");if(sh)sh.onclick=()=>{ov.remove();lhPop(S.r)};
  const hl=v.querySelector(".fz.hl");if(hl&&!S.r)hl.scrollIntoView({block:"nearest"})};
 paint()}
PAGES.lhr=()=>{const all=lhRows(),q=LH.q.toLowerCase(),cnt=i=>i?all.filter(r=>r.st==LHTAB[i]).length:all.length;
 let rows=LH.tab?all.filter(r=>r.st==LHTAB[LH.tab]):all;if(q)rows=rows.filter(r=>(r.l.id+" "+r.l.b+" "+r.l.dept+" "+r.l.r+" "+r.scIds.join(" ")+" "+r.cs.map(c=>c.name).join(" ")).toLowerCase().includes(q));
 const body=rows.map((r,i)=>{const grades=[...new Set(r.l.pts.map(p=>p.g))].join(", "),lat=r.latest;
  return`<tr><td><button type="button" class="hlink" data-lhh="${all.indexOf(r)}" title="View facility hierarchy of ${esc(r.l.id)}">${esc(r.l.id)}</button></td><td><div class="spl">${esc(r.l.b)}<br>${esc(r.l.dept)}<br>${esc(r.l.r)}</div></td><td>${esc(grades)}</td><td>${(()=>{const g={};r.scIds.forEach(id=>{const c=r.cs.find(z=>z.sch==id),f=c&&c.freq&&c.freq!="--"?c.freq:"--";(g[f]=g[f]||[]).push(id)});const ks=Object.keys(g);return ks.length?ks.map(f=>`<div class="hxp"><b>${esc(f)}</b><div class="sm2">${g[f].map(esc).join(", ")}</div></div>`).join(""):"--"})()}</td><td>${r.done.length}<div class="sm2">of ${r.cs.length} listed cycles</div></td>
   <td>${lat?`<b>${esc(lat.lbl)}</b><div class="sm2">${D(lat.due)}${lat.coa?" · "+esc(lat.coa):""}</div><div class="sm2">${lhRes(lat)}</div>`:"--"}</td>
   <td><div class="hxw"><div>${LHSHOW.map(t=>r.n(t)?`<div class="hxp">${lhc(t)} <b>${r.n(t)}</b></div>`:"").join("")||`<span class="sm2">None</span>`}</div><button class="hxi" data-pop="${all.indexOf(r)}" ${r.cs.length?"":"disabled"} title="${r.cs.length?"View schedule history":"No schedule history yet"}" aria-label="View schedule history of ${esc(r.l.id)}">${ic("filec")}</button></div></td><td>${lhc(r.st)}</td></tr>`}).join("");
 $("#pg").innerHTML=`<div class="pt"><h1>Location History Report</h1><div class="pb"><button class="btn o" id="fm">${ic("map")}Floor Map</button><button class="btn o" id="pp">${ic("print")}Print</button><button class="btn o" id="pd">${ic("dl")}Download</button></div></div>
 <div class="tabs">${LHTAB.map((t,i)=>`<div class="tab ${i==LH.tab?"on":""}" data-t="${i}">${t}<i>${cnt(i)}</i></div>`).join("")}</div>
 <div class="tb"><div class="sr">${ic("search")}<input id="q" placeholder="Search location, building, department, room or schedule" value="${esc(LH.q)}"></div><button class="btn g" id="rs">Reset</button></div>
 <div class="tblw lst-w"><table class="hxt2"><thead><tr><th>Monitoring Location</th><th>Building / Department / Room</th><th>Grade/ISO</th><th>Frequency</th><th>Completed Cycles</th><th>Latest Completed Schedule</th><th>Schedule Status</th><th>Status</th></tr></thead><tbody>${body||`<tr><td class="empty" colspan="8">No locations match</td></tr>`}</tbody></table></div>
 <div class="flow" style="margin-top:12px"><b>Schedule Status</b> counts the cycles that are Completed, at Due Date, within Tolerance or Due Date Crossed. Click the icon to open the location's schedule history – future schedules are not listed.</div>`;
 document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{LH.tab=+t.dataset.t;render()});
 $("#q").oninput=e=>{LH.q=e.target.value;const pos=e.target.selectionStart;render();const i=$("#q");i.focus();i.setSelectionRange(pos,pos)};
 $("#rs").onclick=()=>{LH.tab=0;LH.q="";render()};$("#fm").onclick=()=>lhFloor(all);$("#pp").onclick=()=>doPrint();$("#pd").onclick=()=>lhCsv(rows);
 document.querySelectorAll("[data-lhh]").forEach(b=>b.onclick=e=>{e.stopPropagation();lhHier(all[+b.dataset.lhh],all)});
 document.querySelectorAll("[data-pop]").forEach(b=>b.onclick=e=>{e.stopPropagation();lhPop(all[+b.dataset.pop])})};

/* ===== Unscheduled Environmental Monitoring: ad-hoc monitoring outside the regular schedules.
   Each submission becomes a one-time schedule cycle (UNS-0001/1) that flows through the same
   Schedule In Process (Due Date / Tolerance / Due Date Crossed) > Sampling > Logging > Review > COA process. ===== */
const UNT="Unscheduled Monitoring",UNSIP=["Pending","Due Date","Tolerance","Due Date Crossed","On Hold"],UNST=["All","Pending","Due Date","Tolerance","Due Date Crossed","Completed","Not Performed"];
const unsReason=c=>((db.scheds.find(s=>s.id==c.id)||{}).purpose)||"--";
PAGES.uns=()=>isNew?unsForm():list({title:"Unscheduled Environmental Monitoring",btn:["Unscheduled Monitoring Location","uns"],
 cols:["Unscheduled ID","Monitoring Name","Reason","Monitoring Location","Sampling Points","Due Date","Assignment","Status"],
 data:cycles().filter(c=>c.uns).sort((a,b)=>a.id<b.id?1:a.id>b.id?-1:0),
 row:c=>[`<b>${esc(c.id)}/${c.no}</b>`,esc(c.name),esc(unsReason(c)),...locSpCols(c),D(c.due),asg(c),sp(c.st)],
 click:cycDetail,empty:"No unscheduled monitoring initiated yet – click Unscheduled Monitoring Location to start one"});
const UNP="UNSC/",unsUsed=id=>db.scheds.some(s=>s.uns&&s.id.toLowerCase()==id.toLowerCase());
function unsForm(){const added=[],rq=h=>h.replace('class="f"','class="f h rq"');
 $("#pg").innerHTML=`<h1 class="ttl">Unscheduled Environmental Monitoring</h1><div class="flow">Start monitoring outside the regular schedules: choose the monitoring locations, sampling points and methods. After submission the record appears in <b>Schedule In Process › ${UNT}</b> and follows the same Due Date / Tolerance / Due Date Crossed process, and the same submit / not-perform steps, as a scheduled cycle.</div>
<div class="sec"><h2>Unscheduled Monitoring Details</h2></div>
${rq(fld("Unscheduled ID",`<div style="flex:0 1 calc(50% - 6px);min-width:0"><div style="display:flex;align-items:center;gap:6px"><b>${UNP}</b><input class="i" id="uid" maxlength="30" autocomplete="off" placeholder="Enter your ID, e.g. HVAC-001"></div><div class="sm2" id="uidh" style="margin-top:3px">Saved as ${UNP}&lt;your ID&gt;. Once used, the same ID cannot be given to another unscheduled monitoring.</div></div>`))}${rq(fld("Monitoring Name",`<input class="i" id="un" maxlength="100" placeholder="Enter monitoring name">`))}${rq(fld("Reason",`<input class="i" id="ur" maxlength="250" placeholder="Enter reason for unscheduled monitoring">`))}${rq(fld("Due Date",dpk("udd","",TODAY,TODAY)))}${rq(fld("Monitoring In-charge",usel("uin",ME)))}
<div class="sec"><h2>Unscheduled Monitoring Location</h2><button class="btn" id="al" type="button">Add Monitoring Location</button></div>
<div id="lg"><div class="nr">No records available.</div></div>
<div class="acts"><button class="btn g" id="cn">Cancel</button><button class="btn" id="sv">Submit Unscheduled Monitoring</button></div>`;
 const blk=l=>`<div class="lb" data-l="${esc(l.id)}"><div class="lbh"><span>${lk(l.id)} &nbsp;·&nbsp; ${esc(l.b)} &nbsp;·&nbsp; ${esc(l.dept)} &nbsp;·&nbsp; ${esc(l.r)}</span><span class="lbb"><button class="btn sm rd lrm" type="button">Remove</button></span></div><table class="sgt"><thead><tr><th style="width:44px"></th><th>Sampling Point ID</th><th>Grade/ISO</th><th colspan="2">Monitoring Scope</th></tr></thead>${pointsOf(l).map(p=>{const q=(l.pts.find(t=>t.sp==p.sp)||{methods:[]}).methods;return`<tbody data-p="${esc(p.id)}"><tr class="sph"><td><input type="checkbox" class="pk" checked></td><td><b>${esc(p.sp)}</b></td><td>${esc(p.g)}</td><td colspan="2">${esc(p.scope)}</td></tr><tr class="spm"><td></td><td>Monitoring Method</td><td>Sampling State</td><td colspan="2">Limit Type</td></tr>${q.map(m=>`<tr class="spr" data-m="${esc(m.m)}"><td><input type="checkbox" class="mk" checked></td><td>${esc(m.m)}</td><td>${esc(m.ss||"--")}</td><td colspan="2">${esc(m.lt||"--")}</td></tr>`).join("")}</tbody>`}).join("")}</table></div>`;
 const sync=()=>$("#lg").querySelectorAll("tbody[data-p]").forEach(t=>{const on=t.querySelector(".pk").checked;t.querySelectorAll(".spr").forEach(r=>{const m=r.querySelector(".mk");m.disabled=!on;r.classList.toggle("dis",!on||!m.checked)})});
 $("#al").onclick=()=>{const L=db.locs.filter(l=>l.st=="Active"&&!added.some(a=>a.id==l.id));if(!L.length)return toast(db.locs.some(l=>l.st=="Active")?"All active monitoring locations are already added":"No active monitoring locations available");
  modal("Add Monitoring Location",`<div id="ml_blk"><table><thead><tr><th style="width:36px"></th><th>Monitoring Location ID</th><th>Building/Block</th><th>Department</th><th>Room</th><th>No. of Sampling Points</th></tr></thead><tbody>${L.map(l=>`<tr><td><input type="checkbox" class="lk" data-id="${esc(l.id)}"></td><td>${lk(l.id)}</td><td>${esc(l.b)}</td><td>${esc(l.dept)}</td><td>${esc(l.r)}</td><td>${l.pts.length}</td></tr>`).join("")}</tbody></table></div>`,
  [{t:"Add",f:o=>{clearFErrs(o);const ids=[...o.querySelectorAll(".lk:checked")].map(c=>c.dataset.id);if(!ids.length){setBlkErr(o.querySelector("#ml_blk"),"Please select at least one Monitoring Location.");focusFirstErr(o);return false}
   if(!added.length)$("#lg").innerHTML="";ids.forEach(id=>{const l=db.locs.find(x=>x.id==id);added.push(l);$("#lg").insertAdjacentHTML("beforeend",blk(l))});sync()}}]);document.querySelector(".md").style.width="min(960px,96vw)"};
 $("#lg").onchange=e=>{if(e.target.classList.contains("pk")||e.target.classList.contains("mk"))sync()};
 $("#lg").onclick=e=>{if(!e.target.classList.contains("lrm"))return;const b=e.target.closest(".lb");added.splice(added.findIndex(a=>a.id==b.dataset.l),1);b.remove();if(!added.length)$("#lg").innerHTML='<div class="nr">No records available.</div>'};
 $("#cn").onclick=()=>go("uns");
 $("#uid").oninput=e=>{const v=e.target.value.trim(),h=$("#uidh");if(v&&unsUsed(UNP+v)){h.innerHTML=`<span style="color:var(--rd)"><b>${esc(UNP+v)}</b> is already used – enter a different ID.</span>`}else h.innerHTML=v?`Will be saved as <b>${esc(UNP+v)}</b>`:`Saved as ${UNP}&lt;your ID&gt;. Once used, the same ID cannot be given to another unscheduled monitoring.`};
 $("#sv").onclick=()=>{clearFErrs($("#pg"));const uEl=$("#uid"),nEl=$("#un"),rEl=$("#ur"),dEl=$("#udd"),iEl=$("#uin"),raw=uEl.value.trim(),name=nEl.value.trim(),why=rEl.value.trim(),due=dget(dEl),inch=iEl.value;let ok=true;
  if(!raw){setFErr(uEl,"Please enter Unscheduled ID (max 30 chars, letters, numbers, dot, hyphen, underscore).");ok=false}
  else if(!/^[A-Za-z0-9._-]+$/.test(raw)){setFErr(uEl,"Unscheduled ID can contain only letters, numbers, dot, hyphen and underscore.");ok=false}
  else if(unsUsed(UNP+raw)){setFErr(uEl,UNP+raw+" is already used – enter a different ID.");ok=false}
  if(!name){setFErr(nEl,"Please enter Monitoring Name (max 100 chars).");ok=false}
  if(!why){setFErr(rEl,"Please enter Reason for unscheduled monitoring (max 250 chars).");ok=false}
  if(!due){setFErr(dEl,"Please select Due Date.");ok=false}
  else if(due<TODAY){setFErr(dEl,"Due date cannot be in the past.");ok=false}
  if(!inch){setFErr(iEl,"Please select Monitoring In-charge.");ok=false}
  if(!added.length){setBlkErr($("#lg"),"Please add at least one Monitoring Location.");ok=false}
  const items=[];for(const t of $("#lg").querySelectorAll("tbody[data-p]")){if(!t.querySelector(".pk").checked)continue;const pid=t.dataset.p,ms=[...t.querySelectorAll(".spr")].filter(r=>r.querySelector(".mk").checked);if(!ms.length){setBlkErr(t,"Please select at least one method for "+pid.split("/").pop()+".");ok=false;continue}ms.forEach(r=>items.push({loc:pid,m:r.dataset.m}))}
  if(added.length&&!items.length&&ok){setBlkErr($("#lg"),"Please select at least one sampling point and method.");ok=false}
  if(!ok){focusFirstErr($("#pg"));return}
  const nd=noDS([...new Set(items.map(x=>x.loc))]);if(nd.length){setBlkErr($("#lg"),"Cannot initiate: no datasheet configured for "+nd.map(x=>x.split("/").pop()).join(", ")+".");focusFirstErr($("#pg"));return}
  askConfirm({title:"Electronic Signature",msg:`Initiate unscheduled monitoring <b>${esc(name)}</b> with <b>${items.length}</b> method(s) across <b>${new Set(items.map(x=>x.loc)).size}</b> sampling point(s), due <b>${D(due)}</b>?<span class="cfs">It will appear in Schedule In Process › ${UNT}.</span>`,ok:()=>{
   if(unsUsed(UNP+raw)){toast(UNP+raw+" is already used – enter a different ID");return}
   const id=UNP+raw,pts=Object.fromEntries(added.flatMap(pointsOf).map(p=>[p.id,p])),
    sc={id,name,purpose:why,uns:true,fn:0,fu:"Days",freq:"One-time",tol:0,locs:[...new Set(items.map(x=>x.loc))],items:items.map(x=>({loc:x.loc,m:x.m,due,end:"",nxt:""})),next:due,st:"Active",reason:"",c:fmt()};
   db.scheds.push(sc);items.forEach(x=>mkSample(sc,{id:x.loc,g:pts[x.loc].g,m:x.m},due,""));
   [...new Set(items.map(x=>PI(x.loc).loc))].forEach(l=>db.incharge[id+"|"+due+"|"+l]=inch);
   aud("Schedule","Unscheduled monitoring "+id+" initiated – "+name+" ("+why+")");toast("Unscheduled Monitoring <b>"+esc(id)+"</b> has been created.");
   go("sip");ui.tab=SIPT.length+1;render()}})}}
ACT.disable=o=>{const sc=db.scheds.find(s=>s.id==o.id);if(!sc||sc.st=="Disabled"||sc.st=="Terminated")return;const removable=db.samples.filter(x=>x.sch==sc.id&&x.stage!="COA Generated"&&!x.coa).length;modal("Disable Schedule – "+esc(sc.id),kv([["Schedule",esc(sc.id)+" – "+esc(sc.name||"")],["Frequency",sc.uns?"One-time (unscheduled)":"Every "+sc.freq],["Scheduled / In-progress tasks to remove",removable]])+'<div class="flow">Disabling this schedule stops future cycles and removes all generated Schedule IDs that are currently scheduled, in sampling, or in any in-between stage before COA generation.</div>'+fld("Reason",ta("dsr","Enter reason for disabling")),[{t:"Disable Schedule",c:"rd",pre:m=>{clearFErrs(m);const el=m.querySelector("#dsr");if(!el.value.trim()){setFErr(el,"Please enter Reason for Disabling.");focusFirstErr(m);return false}return true},f:m=>{const el=m.querySelector("#dsr"),v=el.value.trim();if(!v){setFErr(el,"Please enter Reason for Disabling.");focusFirstErr(m);return false}sc.st="Disabled";sc.reason=v;sc.next="";const removed=purgeScheduleSamples(sc.id);aud("Schedule","Disabled "+sc.id+" – "+v+" ("+removed+" task(s) removed)");toast("Schedule <b>"+esc(sc.id)+"</b> has been disabled.");render()}}])};
function __crumbs(){const t=TITLE[route]||["Grade/ISO"];return ["Environmental Monitoring",...t,...(isNew?["New"]:[]),...(route=="sched"&&SV.id?[SV.id,...(SV.edit?["Edit"]:[])]:[]),...(route=="loc"&&LV.id?[LV.id,...(LV.edit?["Edit"]:[])]:[]),...(route=="rdr"&&RD?[RD.id+"/"+RD.no]:[])];}
function render(){const pg=$("#pg");if(!pg){__emit();return;}nav();const __bc=$("#bc");if(__bc&&!__reactShell)__bc.innerHTML=__crumbs().map(x=>`<span>${x}</span>`).join("");try{const fn=PAGES[route]||PAGES.dash;fn()}catch(e){pg.innerHTML=`<div class="note r" style="padding:12px;border-left:4px solid var(--rd)"><b>Error:</b> ${e.message}<br><small>${(e.stack||"").split("\n").slice(0,3).join("<br>")}</small></div>`}__emit();}
{const __in=$("#ind");if(__in&&!__reactShell){__in.innerHTML=Object.keys(IND).map(k=>`<option>${k}</option>`).join("");__in.onchange=e=>{ind=e.target.value;toast("Industry profile: "+ind);render()};}}
addEventListener("hashchange",()=>{const h=location.hash.slice(1);route=h.replace("-new","");isNew=/-new$/.test(h);if(!PAGES[route])route="dash";SV={id:"",edit:false};LV={id:"",edit:false};RD=null;ui={tab:0,q:"",rev:false};render()});
/* Monitoring In-charge: every schedule cycle is assigned to someone other than the logged-in user, so nothing reaches "my" Sampling/Incubation
   (or Sample Logging) until the user is set as the in-charge. The ONLY exception is the schedule whose ID is "daily-PRD-oral-STR early-"
   (matched ignoring case, spaces and dashes); it stays assigned to the logged-in user. */
const KEEP_KEYS=["dailyprdoralstrearly","dailysmbsterileblk"],keepMe=id=>KEEP_KEYS.includes(String(id).toLowerCase().replace(/[^a-z0-9]/g,""));
const icOthers=()=>{const src=APP_USERS.length?APP_USERS:__SEED_USERS;return src.filter(u=>u!==ME)};
const icAssign=force=>{const oth=icOthers();cycles().forEach(c=>{const keep=keepMe(c.id);[...new Set(c.rows.map(x=>PI(x.loc).loc)),""].forEach(lid=>{const k=icKey(c,lid);if(force||!db.incharge[k])db.incharge[k]=keep||!oth.length?ME:oth[(+String(c.id).slice(-4)||String(c.id).length)%oth.length]})})};
icAssign(true);
{const _r=render;render=function(){icAssign(false);return _r.apply(this,arguments)}}
/* keep dates and schedule IDs on one line in list tables */
let __obsPg=null,__obs=null;
function __attachObserver(){const pg=document.querySelector("#pg");if(!pg||__obsPg===pg)return;if(__obs)__obs.disconnect();__obsPg=pg;const fix=()=>pg.querySelectorAll("table:not(.gt):not(.sgt) td:not(.nw)").forEach(td=>{const t=td.textContent.trim();if(/^\d{2}-[A-Za-z]{3}-\d{4}$/.test(t)||/^SCH-\d+\/\d+$/.test(t))td.classList.add("nw")});__obs=new MutationObserver(fix);__obs.observe(pg,{childList:true,subtree:true});fix();}
if(!PAGES[route])route="dash";
__api={
  go,
  render,
  attachObserver:__attachObserver,
  toggleGroup:(g)=>{open[g]=!open[g];nav();},
  setIndustry:(v)=>{if(IND[v]){ind=v;toast("Industry profile: "+ind);render();}},
  getIndustries:()=>Object.keys(IND),
  toast:(m)=>toast(m),
  setUiHandlers:(h)=>{__uiHandlers={...__uiHandlers,...(h||{})};},
  setUsers:(names,currentName,currentId)=>{
    const clean=[...new Set((Array.isArray(names)?names:[]).map(x=>String(x||"").trim()).filter(Boolean))];
    if(currentName&&!clean.includes(currentName))clean.unshift(currentName);
    APP_USERS=clean;
    if(currentName)ME=String(currentName);
    if(currentId)ME_ID=String(currentId);
  },
  syncRoute:(r,n)=>{
    const nr=PAGES[r]?r:"dash";
    if(route!==nr||isNew!==!!n){
      route=nr;isNew=!!n;SV={id:"",edit:false};LV={id:"",edit:false};RD=null;ui={tab:0,q:"",rev:false};
    }
    render();
  },
  getSnapshot:()=>({route,isNew,industry:ind,industries:Object.keys(IND),openGroups:{...open},breadcrumbs:__crumbs()}),
  getMenu:()=>MENU,
  getTitles:()=>TITLE,
  getCounts:()=>({grades:db.grades.length,locations:db.locs.length,schedules:db.scheds.length,samples:db.samples.length,coas:db.coas.length,audit:db.audit.length}),
  getNotifications:()=>{
    const now=Date.now(),out=[];
    const isSampleMine=s=>{const c=dashCycleOf(s),lid=PI(s.loc).loc;return c?isMine(db.incharge[icKey(c,lid)]):false};
    // 1. Ready-to-end exposure / incubation timers
    db.samples.filter(isInSampMenu).forEach(s=>{
      const mine=isSampleMine(s);
      if(s.stage=="Sampling"&&s.sm&&s.sm.start&&!s.sm.aend&&s.sm.plan&&(now-s.sm.start)>=s.sm.plan){
        out.push({id:"rte-sam-"+sIdx(s),kind:"timer",sev:"high",mine,title:"Exposure Timer Elapsed",sub:`${dashSchedLbl(s)} · ${s.ar||s.loc.split("/").pop()} (${s.m})`,meta:"Assigned: "+dashAssigned(s),idx:sIdx(s),ph:"sam"});
      }
      if(s.stage=="Incubation"&&s.inc&&!s.inc.skipped&&s.inc.start&&!s.inc.aend&&s.inc.plan&&(now-s.inc.start)>=s.inc.plan){
        out.push({id:"rte-inc-"+sIdx(s),kind:"timer",sev:"high",mine,title:"Incubation Timer Elapsed",sub:`${dashSchedLbl(s)} · ${s.ar||s.loc.split("/").pop()} (${s.m})`,meta:"Assigned: "+dashAssigned(s),idx:sIdx(s),ph:"inc"});
      }
    });
    // 2. Overdue / Due Date Crossed schedule cycles
    cycles().filter(c=>SIPT.includes(c.st)&&c.ni>0).forEach(c=>{
      const mine=c.rows.some(x=>isMine(db.incharge[icKey(c,PI(x.loc).loc)]));
      if(c.st=="Due Date Crossed"||c.due<TODAY){
        out.push({id:"ov-"+c.id+"-"+c.due,kind:"overdue",sev:"high",mine,title:"Due Date Crossed",sub:`${c.id}/${c.no} – ${c.name}`,meta:`Due ${D(c.due)} · ${c.ni} unsubmitted`,sch:c.id,due:c.due});
      }else if(c.st=="Due Date"||c.st=="Tolerance"){
        out.push({id:"due-"+c.id+"-"+c.due,kind:"due",sev:"med",mine,title:c.st,sub:`${c.id}/${c.no} – ${c.name}`,meta:`Due ${D(c.due)} · ${c.ni} unsubmitted`,sch:c.id,due:c.due});
      }
    });
    // 3. Pending Collection samples
    const colP=db.samples.filter(s=>s.stage=="Collection"&&isInSampMenu(s));
    if(colP.length){
      const colMine=colP.some(isSampleMine);
      out.push({id:"col-pend-"+colP.length,kind:"col",sev:"low",mine:colMine,title:`${colP.length} Sample${colP.length==1?"":"s"} Pending Collection`,sub:"Ready to collect and move to Sample Logging",meta:"Click to open Collection Index Report",colIdx:true});
    }
    const rank={high:0,med:1,low:2};
    return out.sort((a,b)=>(rank[a.sev]??9)-(rank[b.sev]??9));
  },
  openNotification:(n)=>{
    if(!n)return;
    if(n.colIdx){DASH.idx="col";go("dash");return}
    if(typeof n.idx=="number"&&db.samples[n.idx]){openAct(db.samples[n.idx],n.ph||"sam",true);return}
    if(n.sch&&n.due){const c=cycles().find(z=>z.id==n.sch&&z.due==n.due);if(c){goTab("sip",c.st=="Due Date"?1:c.st=="Tolerance"?2:3);cycDetail(c);return}}
    go("dash");
  },
  quickSearch:(raw)=>{
    const q=String(raw||"").trim().toLowerCase(),res=[];
    const lim=28;
    // Schedules
    cycles().forEach(c=>{
      if(res.length>=lim)return;
      const lbl=`${c.id}/${c.no}`,txt=`${lbl} ${c.name} ${c.st}`.toLowerCase();
      if(!q||txt.includes(q))res.push({id:"sch-"+lbl,kind:"Schedule",title:`${lbl} – ${c.name}`,sub:`Due ${D(c.due)} · ${c.st}`,sch:c.id,due:c.due});
    });
    // Samples
    db.samples.forEach((s,idx)=>{
      if(res.length>=lim)return;
      if(!q&&!s.ar)return;
      const lbl=s.ar||dashSchedLbl(s),txt=`${lbl} ${s.sch} ${s.loc} ${s.m} ${s.stage}`.toLowerCase();
      if(!q||txt.includes(q))res.push({id:"smp-"+idx,kind:"Sample",title:`${lbl} (${s.m})`,sub:`${s.loc} · ${s.stage}`,idx});
    });
    // Locations
    db.locs.forEach(l=>{
      if(res.length>=lim)return;
      const pts=(l.pts||[]).map(p=>p.sp).join(" "),txt=`${l.id} ${l.b} ${l.dept} ${l.r} ${pts}`.toLowerCase();
      if(!q||txt.includes(q))res.push({id:"loc-"+l.id,kind:"Location",title:`${l.id} – ${l.r}`,sub:`${l.b} › ${l.dept} · ${(l.pts||[]).length} points`,locId:l.id});
    });
    // COAs
    db.coas.forEach(r=>{
      if(res.length>=lim)return;
      const txt=`${r.no} ${r.sid} ${r.name}`.toLowerCase();
      if(!q||txt.includes(q))res.push({id:"coa-"+r.no,kind:"COA",title:`${r.no} – ${r.sid}/${r.cno}`,sub:`${r.name} · ${relOf(r)}`,coaNo:r.no});
    });
    return res.slice(0,lim);
  },
  openQuickResult:(item)=>{
    if(!item)return;
    if(item.sch&&item.due){const c=cycles().find(z=>z.id==item.sch&&z.due==item.due);if(c){goTab(SIPT.includes(c.st)?"sip":"sini",0);cycDetail(c);return}}
    if(typeof item.idx=="number"&&db.samples[item.idx]){const s=db.samples[item.idx];if(isInSampMenu(s))openAct(s,S2P[s.stage]||"sam",true);else openDashTaskModal(s);return}
    if(item.locId){SV={id:"",edit:false};RD=null;LV={id:item.locId,edit:false};route="loc";isNew=false;ui={tab:0,q:"",rev:false};render();return}
    if(item.coaNo){go("coar");const r=db.coas.find(x=>x.no==item.coaNo);if(r&&ACT.vcoa)ACT.vcoa(r,false);return}
  },
  exportState:()=>({
    industry:ind,
    grades:db.grades.map(g=>({...g})),
    locs:db.locs.map(l=>({...l})),
    scheds:db.scheds.map(s=>({...s})),
    samples:db.samples.map(s=>({...s})),
    coas:db.coas.map(c=>({...c})),
    audit:db.audit.map(a=>({...a})),
    incharge:{...(db.incharge||{})},
    coaCfg:{...(db.coaCfg||{})}
  }),
  importState:(partial)=>{
    if(!partial||typeof partial!=="object")return;
    if(partial.industry&&IND[partial.industry])ind=partial.industry;
    if(Array.isArray(partial.grades)&&partial.grades.length){
      const byId=new Map(db.grades.map(g=>[g.id,g]));
      partial.grades.forEach(g=>{if(g&&g.id)byId.set(g.id,g);});
      db.grades=[...byId.values()];
    }
    if(Array.isArray(partial.locs)&&partial.locs.length){
      const byId=new Map(db.locs.map(l=>[l.id,l]));
      partial.locs.forEach(l=>{if(l&&l.id)byId.set(l.id,l);});
      db.locs=[...byId.values()];
    }
    if(Array.isArray(partial.scheds)&&partial.scheds.length){
      const byId=new Map(db.scheds.map(s=>[s.id,s]));
      partial.scheds.forEach(s=>{if(s&&s.id)byId.set(s.id,s);});
      db.scheds=[...byId.values()];
      db.scheds.filter(s=>s.st=="Disabled"||s.st=="Terminated").forEach(s=>purgeScheduleSamples(s.id));
    }
    if(partial.incharge&&typeof partial.incharge==="object"){
      db.incharge={...(db.incharge||{}),...partial.incharge};
    }
    if(partial.coaCfg&&typeof partial.coaCfg==="object"){
      db.coaCfg={...(db.coaCfg||{}),...partial.coaCfg};
    }
    render();
  },
  removeRecord:(col,recordId)=>{
    if(!recordId)return;
    if(col==="emGrades")db.grades=db.grades.filter(g=>g.id!==recordId);
    else if(col==="emLocations")db.locs=db.locs.filter(l=>l.id!==recordId);
    else if(col==="emSchedules")db.scheds=db.scheds.filter(s=>s.id!==recordId);
    render();
  }
};
__attachObserver();
__emit();
if($("#pg"))render();

  return __api;
}

export function getLimsEngine() {
  return __api || initLimsEngine();
}

export function subscribeLims(listener) {
  __listeners.add(listener);
  const api = getLimsEngine();
  if (api) listener(api.getSnapshot());
  return () => __listeners.delete(listener);
}

export function mountLimsPage(route, isNew = false) {
  const api = getLimsEngine();
  if (!api) return;
  api.attachObserver();
  api.syncRoute(route, isNew);
}

