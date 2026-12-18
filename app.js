"use strict";
/* Wyrd Home — five studio areas, one home. Plain JS, hash routing, sample data. */

const AREAS = [
  { id: "home",     label: "Home",     icon: "⌂", colour: "var(--accent)" },
  { id: "projects", label: "Projects", icon: "🎬", colour: "var(--teal)" },
  { id: "clients",  label: "Clients",  icon: "🤝", colour: "var(--mustard)" },
  { id: "finance",  label: "Finance",  icon: "₹",  colour: "var(--green)" },
  { id: "hiring",   label: "Hiring",   icon: "🧑‍🎨", colour: "var(--violet)" },
  { id: "sales",    label: "Sales",    icon: "📈", colour: "var(--blue)" },
];
const PERSONAS = {
  all:    { label: "Producer", areas: ["projects","clients","finance","hiring","sales"],
            note: "You can see all five areas." },
  editor: { label: "Editor",   areas: ["projects","clients"],
            note: "Editor view: only Projects + Clients. Finance, Hiring and Sales are hidden, not deleted." },
  ops:    { label: "Ops",      areas: ["finance","hiring"],
            note: "Ops view: only Finance + Hiring." },
};

const DATA = {
  projects: [
    { name:"Bloom Glow — hero film 60s", client:"Bloom Skincare", stage:"Client review", owner:"SD", due:"Today", waiting:"client", progress:80, note:"Colour grade v3 sent yesterday 6:40 pm" },
    { name:"Kestrel EV — launch film", client:"Kestrel Motors", stage:"Edit", owner:"PS", due:"Tomorrow", waiting:"us", progress:55, note:"Online cut v2 needs sound mix before review" },
    { name:"Sunrise Chai — 30s TVC", client:"Sunrise Foods", stage:"Shoot prep", owner:"RM", due:"Fri", waiting:"us", progress:30, note:"Location list approved; props still to lock" },
    { name:"Northwind 5G — offline cut v3", client:"Northwind Telecom", stage:"Edit", owner:"SD", due:"Today", waiting:"us", progress:65, note:"Client notes from Tuesday not yet applied" },
    { name:"Halo Bridal — reels x6", client:"Halo Jewellers", stage:"Blocked", owner:"JT", due:"Mon", waiting:"client", progress:40, note:"Waiting on jewellery pieces for reshoot" },
    { name:"Bloom Men — delivery pack", client:"Bloom Skincare", stage:"Delivery", owner:"AK", due:"Thu", waiting:"us", progress:92, note:"Exports done; captions file missing" },
  ],
  clients: [
    { name:"Bloom Skincare", contact:"Meera Kapoor, Brand Head", health:"Needs attention", last:"“Grade looks great. Can we see a warmer version before Friday?”", when:"Yesterday, 7:12 pm", open:3 },
    { name:"Kestrel Motors", contact:"Rohan D'Souza, Marketing Lead", health:"Healthy", last:"“Launch date moved to the 28th — no rush on the cut.”", when:"Mon, 11:03 am", open:2 },
    { name:"Sunrise Foods", contact:"Anita Rao, CMO", health:"Healthy", last:"“Shoot location approved. See you on set.”", when:"Tue, 9:41 am", open:2 },
    { name:"Northwind Telecom", contact:"Vikram Sethi, Digital Head", health:"At risk", last:"“This is the second slip. Need a firm date today.”", when:"Today, 8:15 am", open:2 },
    { name:"Halo Jewellers", contact:"Sara Thomas, Founder", health:"Waiting on them", last:"“Pieces will reach the studio by Monday.”", when:"Wed, 4:20 pm", open:1 },
  ],
  finance: [
    { id:"INV-2041", client:"Bloom Skincare", what:"Hero film — 50% advance", amount:"₹4,50,000", status:"Overdue 6 days", waiting:"client" },
    { id:"INV-2044", client:"Kestrel Motors", what:"Launch film — milestone 2", amount:"₹3,20,000", status:"Due Fri", waiting:"client" },
    { id:"EXP-118", client:"Studio", what:"Colourist day rate — approve", amount:"₹35,000", status:"Needs approval", waiting:"us" },
    { id:"INV-2038", client:"Sunrise Foods", what:"Chai TVC — advance", amount:"₹2,75,000", status:"Paid ✓", waiting:"done" },
    { id:"EXP-121", client:"Studio", what:"Location recce travel — reimburse", amount:"₹12,400", status:"Needs approval", waiting:"us" },
  ],
  hiring: [
    { role:"Motion designer", name:"Kabir Anand", stage:"Portfolio review", waiting:"us", note:"Strong type work; reel is 90 seconds, worth watching" },
    { role:"Editor (freelance)", name:"Lena D'Cruz", stage:"Trial task sent", waiting:"client", note:"Trial cut due Thursday; brief shared Monday" },
    { role:"Producer", name:"Farhan Iqbal", stage:"Interview Thu 3 pm", waiting:"us", note:"Panel: Riya + Arjun. Send calendar invite" },
    { role:"Colourist (freelance)", name:"Devika Nair", stage:"Offer discussion", waiting:"client", note:"Day rate quoted; awaiting her confirmation" },
  ],
  sales: [
    { deal:"Bloom — festive campaign retainer", value:"₹18,00,000", stage:"Proposal sent", waiting:"client", note:"Meera asked for a warmer grade first — linked to today's call" },
    { deal:"Kestrel — dealer films x12", value:"₹9,60,000", stage:"Discovery call done", waiting:"us", note:"Send scope + timeline by tomorrow" },
    { deal:"Northwind — Q1 social retainer", value:"₹12,00,000", stage:"At risk", waiting:"us", note:"Delivery slip is hurting this. Fix date first" },
    { deal:"Halo — wedding season series", value:"₹6,50,000", stage:"Qualified", waiting:"client", note:"Sara reviewing budget with her partner" },
  ],
};

/* Home: one attention list across all five areas. waiting: "us" | "client" */
const ATTENTION = [
  { area:"clients",  title:"Northwind wants a firm delivery date today", detail:"Vikram, 8:15 am: “This is the second slip. Need a firm date today.”", waiting:"us", due:"Today", late:true },
  { area:"projects", title:"Northwind offline cut v3 — apply Tuesday's notes", detail:"Sana owns it. This is the date Vikram is asking about.", waiting:"us", due:"Today", late:true },
  { area:"finance",  title:"Approve colourist day rate ₹35,000", detail:"EXP-118. Grade session can't be booked until approved.", waiting:"us", due:"Today" },
  { area:"projects", title:"Bloom Glow grade v3 is with the client", detail:"Meera replied yesterday: warmer version before Friday.", waiting:"client", due:"Fri" },
  { area:"finance",  title:"Bloom advance INV-2041 overdue 6 days — ₹4,50,000", detail:"Reminder sent Monday. Raise gently on today's call, after the grade.", waiting:"client", due:"6d late", late:true },
  { area:"hiring",   title:"Watch Kabir Anand's reel (90 seconds)", detail:"Motion designer. Portfolio review is the only step left.", waiting:"us", due:"Tomorrow" },
  { area:"sales",    title:"Send Kestrel dealer-films scope", detail:"₹9.6L deal. Discovery done; scope promised by tomorrow.", waiting:"us", due:"Tomorrow" },
  { area:"hiring",   title:"Lena's trial cut due Thursday", detail:"Freelance editor trial. Nothing to do until it lands.", waiting:"client", due:"Thu" },
  { area:"sales",    title:"Bloom festive retainer proposal is with Meera", detail:"₹18L. Today's call is the moment to nudge it.", waiting:"client", due:"This week" },
];

const $ = (s, el=document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let persona = localStorage.getItem("wyrd-persona") || "all";
if (!PERSONAS[persona]) persona = "all";
let route = "home";
let projectTab = "All";

const visibleAreas = () => PERSONAS[persona].areas;
const areaLabel = id => (AREAS.find(a => a.id === id) || {}).label || id;
const waitingTag = w => w === "us"
  ? '<span class="tag tag-us">Waiting on us</span>'
  : w === "client" ? '<span class="tag tag-client">Waiting on client</span>'
  : '<span class="tag tag-ok">Done</span>';
const areaTag = id => `<span class="tag tag-neutral">${esc(areaLabel(id))}</span>`;

function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),2600); }

/* ---------- nav ---------- */
function renderNav(){
  const counts = { projects:DATA.projects.filter(p=>p.waiting==="us").length,
    clients:DATA.clients.filter(c=>c.health==="At risk"||c.health==="Needs attention").length,
    finance:DATA.finance.filter(f=>f.waiting==="us").length,
    hiring:DATA.hiring.filter(h=>h.waiting==="us").length,
    sales:DATA.sales.filter(s=>s.waiting==="us").length };
  const items = [{id:"home",label:"Home",icon:"⌂",colour:"var(--accent)"}]
    .concat(AREAS.filter(a => visibleAreas().includes(a.id)));
  $("#main-nav").innerHTML = items.map((a,i) => `
    <a class="nav-item ${route===a.id?"is-active":""}" href="#/${a.id}" ${route===a.id?'aria-current="page"':""}>
      <span class="dot" style="background:${a.colour}"></span><span aria-hidden="true">${a.icon}</span> ${a.label}
      ${counts[a.id] ? `<span class="count" title="${counts[a.id]} waiting on us">${counts[a.id]}</span>` : ""}
      <span class="nav-key">${i}</span></a>`).join("");
  $("#persona-note").textContent = PERSONAS[persona].note;
  $("#persona").value = persona;
}

/* ---------- shared bits ---------- */
const head = (eyebrow, title, lede, actions="") => `
  <div class="page-head"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>
  <p class="lede">${lede}</p></div><div class="spacer">${actions}</div></div>`;
const attnRow = a => `
  <div class="attn searchable"><div class="grow">
    <h3>${esc(a.title)}</h3><p>${esc(a.detail)}</p>
    <p>${areaTag(a.area)} ${waitingTag(a.waiting)}</p></div>
    <span class="due ${a.late?"late":a.due==="Today"?"today":""}">${esc(a.due)}</span></div>`;
const emptyState = (big, title, sub) =>
  `<div class="empty"><span class="big">${big}</span><h3>${title}</h3><p>${sub}</p></div>`;

/* ---------- Home ---------- */
function viewHome(){
  const mine = ATTENTION.filter(a => visibleAreas().includes(a.area));
  const us = mine.filter(a => a.waiting === "us");
  const them = mine.filter(a => a.waiting === "client");
  const areaCards = AREAS.filter(a => visibleAreas().includes(a.id)).map(a => {
    const n = mine.filter(x => x.area === a.id && x.waiting === "us").length;
    const lines = { projects:"6 live jobs · 1 blocked", clients:"5 clients · 1 at risk",
      finance:"₹7.7L awaiting payment", hiring:"4 candidates in play", sales:"₹46.1L open pipeline" };
    return `<a class="card area-card searchable" href="#/${a.id}">
      <div class="bar" style="background:${a.colour}"></div>
      <h3>${a.icon} ${a.label}</h3><p class="muted small">${lines[a.id]}</p>
      <strong>${n ? n + " waiting on us" : "Nothing waiting on us ✓"}</strong></a>`;
  }).join("");
  return `
  ${head("Friday · 10:00 am", "What needs you today",
    persona === "all"
      ? "One list across Projects, Clients, Finance, Hiring and Sales — split by who is blocking whom, so you never chase the wrong side."
      : `${PERSONAS[persona].label} view: only ${visibleAreas().map(areaLabel).join(" + ")}. Switch “Viewing as” in the rail to see everything.`,
    `<a class="btn btn-primary" href="#/client-call">☎ Before the client call</a>`)}
  <div class="grid grid-3">
    <div class="card stat"><div class="n" style="color:var(--red)">${us.length}</div><div class="l">waiting on <b>us</b> — start here</div></div>
    <div class="card stat"><div class="n" style="color:var(--mustard)">${them.length}</div><div class="l">waiting on <b>clients / others</b> — nudge, don't chase</div></div>
    <div class="card stat"><div class="n">10<span class="small"> min</span></div><div class="l">to the Bloom call with Meera Kapoor</div></div>
  </div>
  <section class="section"><div class="section-head"><h2>🔴 Waiting on us</h2>
    <span class="muted small">Do these first. Each one unblocks somebody else.</span></div>
    <div class="card attn-list">${us.length ? us.map(attnRow).join("") :
      emptyState("☕","Nothing is waiting on you","Every open item is with a client or candidate. Go make tea.")}</div></section>
  <section class="section"><div class="section-head"><h2>🟡 Waiting on them</h2>
    <span class="muted small">Already sent. A polite nudge is the only move.</span></div>
    <div class="card attn-list">${them.map(attnRow).join("")}</div></section>
  <section class="section"><div class="section-head"><h2>Your five areas</h2></div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">${areaCards}</div></section>`;
}

/* ---------- area lists ---------- */
function viewProjects(){
  const tabs = ["All","Waiting on us","Waiting on client","Blocked"];
  const rows = DATA.projects.filter(p =>
    projectTab==="All" ? true :
    projectTab==="Waiting on us" ? p.waiting==="us" :
    projectTab==="Waiting on client" ? p.waiting==="client" : p.stage==="Blocked");
  return `${head("Projects","Live jobs","Every job shows who it's waiting on before it shows anything else.",
    `<button class="btn btn-dark" data-toast="New project flow would open here — sample data only.">+ New project</button>`)}
  <div class="tabs" role="tablist">${tabs.map(t =>
    `<button class="tab ${t===projectTab?"is-active":""}" role="tab" data-tab="${t}">${t}</button>`).join("")}</div>
  ${rows.length ? `<div class="grid grid-2">${rows.map(p => `
    <article class="card searchable"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <h3 style="flex:1">${esc(p.name)}</h3>${waitingTag(p.waiting)}</div>
      <p class="muted small">${esc(p.client)} · ${esc(p.stage)} · owner ${esc(p.owner)} · due <b>${esc(p.due)}</b></p>
      <p>${esc(p.note)}</p>
      <div class="progress" aria-label="${p.progress}% complete"><i style="width:${p.progress}%"></i></div>
      <p class="small muted">${p.progress}% there</p></article>`).join("")}</div>`
    : emptyState("🎬","No jobs in this view","Try another tab — nothing is hidden, it's just filtered.")}`;
}
function viewClients(){
  const tag = h => h==="Healthy" ? "tag-ok" : h==="At risk" ? "tag-us" : "tag-client";
  return `${head("Clients","Who said what, last","The last thing each client said is on the card — no digging through threads before a call.")}
  <div class="grid grid-2">${DATA.clients.map(c => `
    <article class="card searchable"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <h3 style="flex:1">${esc(c.name)}</h3><span class="tag ${tag(c.health)}">${esc(c.health)}</span></div>
      <p class="muted small">${esc(c.contact)} · ${c.open} open items</p>
      <p class="quote" style="font-size:19px">${esc(c.last)}</p>
      <p class="small muted">Last heard: ${esc(c.when)}</p>
      ${c.name==="Bloom Skincare" ? `<a class="btn btn-primary btn-sm" href="#/client-call">Prepare for the call →</a>` : ""}
    </article>`).join("")}</div>`;
}
function viewFinance(){
  return `${head("Finance","Money in, money out","Overdue first, approvals second, paid last — the order you'd actually work in.")}
  <div class="alert alert-warn" style="margin-bottom:16px">⚠️ <div><strong>₹4,50,000 overdue.</strong>
    Bloom's advance (INV-2041) is 6 days late. It's on today's call agenda — after the grade, not before.</div></div>
  <table class="table"><thead><tr><th>Ref</th><th>Client</th><th>What</th><th>Amount</th><th>Status</th><th></th></tr></thead>
  <tbody>${DATA.finance.map(f => `<tr class="searchable"><td class="mono">${f.id}</td><td>${esc(f.client)}</td>
    <td>${esc(f.what)}</td><td class="num"><strong>${f.amount}</strong></td>
    <td>${waitingTag(f.waiting)} <span class="small">${esc(f.status)}</span></td>
    <td>${f.waiting==="us" ? `<button class="btn btn-sm btn-dark" data-toast="Approved ${f.id} — sample data, nothing was charged.">Approve</button>`
        : f.waiting==="client" ? `<button class="btn btn-sm" data-toast="Polite reminder drafted for ${f.id}.">Nudge</button>` : ""}</td></tr>`).join("")}
  </tbody></table>`;
}
function viewHiring(){
  return `${head("Hiring","People in play","Candidates waiting on us are the ones who go cold. They come first.")}
  <div class="grid grid-2">${[...DATA.hiring].sort((a,b)=>(a.waiting==="us"?0:1)-(b.waiting==="us"?0:1)).map(h => `
    <article class="card searchable"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <span class="avatar sm">${esc(h.name.split(" ").map(w=>w[0]).join(""))}</span>
      <h3 style="flex:1">${esc(h.name)}</h3>${waitingTag(h.waiting)}</div>
      <p class="muted small">${esc(h.role)} · ${esc(h.stage)}</p><p>${esc(h.note)}</p></article>`).join("")}</div>`;
}
function viewSales(){
  return `${head("Sales","Pipeline, honestly","Deals waiting on us first — a proposal sitting in our drafts earns nothing.")}
  <table class="table"><thead><tr><th>Deal</th><th>Value</th><th>Stage</th><th>Waiting on</th><th>Next move</th></tr></thead>
  <tbody>${[...DATA.sales].sort((a,b)=>(a.waiting==="us"?0:1)-(b.waiting==="us"?0:1)).map(s => `
    <tr class="searchable"><td><strong>${esc(s.deal)}</strong></td><td class="num">${s.value}</td>
    <td>${esc(s.stage)}</td><td>${waitingTag(s.waiting)}</td><td class="small">${esc(s.note)}</td></tr>`).join("")}
  </tbody></table>`;
}

/* ---------- Before the client call ---------- */
function viewClientCall(){
  const item = (t, d) => `<div class="wait-item searchable"><strong>${t}</strong><p>${d}</p></div>`;
  return `
  <div class="call-hero">
    <p class="eyebrow">Before the client call · Bloom Skincare</p>
    <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:end;justify-content:space-between">
      <div style="max-width:640px">
        <h1>Meera Kapoor, Brand Head</h1>
        <p class="muted">Last thing she said — yesterday, 7:12 pm, no scrolling needed:</p>
        <p class="quote">“Grade looks great. Can we see a warmer version before Friday?”</p>
        <p class="muted small">So the call is: show warmth options → confirm Friday → then, gently, the overdue advance and the festive retainer.</p>
      </div>
      <div style="text-align:right"><div class="countdown" id="countdown">10:00</div>
        <p class="muted small">until the call · video link in calendar</p>
        <button class="btn btn-primary" data-toast="Call link copied (sample). You're ready.">Copy call link</button></div>
    </div>
  </div>

  <div class="grid grid-2 section">
    <section class="card wait-col"><h3><span class="tag tag-us">Waiting on us</span> Bring these answers</h3>
      ${item("Warmer grade options (Projects)","Two warmth passes exported. Sana's pick: +8 warmth, skin tones protected.")}
      ${item("Friday delivery confirmation (Projects)","Hero film 60s + 15s cutdown. Captions file is the only missing piece.")}
      ${item("Festive retainer scope (Sales)","₹18L proposal sent. Have the 3-film vs 5-film split ready if she pushes on price.")}
    </section>
    <section class="card wait-col"><h3><span class="tag tag-client">Waiting on Bloom</span> Ask, don't chase</h3>
      ${item("Grade v3 approval (Clients)","With Meera since yesterday 6:40 pm. Her reply above is the current state.")}
      ${item("Advance INV-2041 — ₹4,50,000 (Finance)","6 days overdue. Raise last, after good news: “Accounts will need this to release the festive shoot.”")}
      ${item("Bloom Men product samples (Projects)","Needed for the delivery-pack reshoot. Courier was promised Monday.")}
    </section>
  </div>

  <section class="section"><div class="section-head"><h2>Everything Bloom, from all five areas</h2>
    <span class="muted small">One client, pulled together — this is the point of one home.</span></div>
  <div class="grid grid-3">
    <article class="card searchable"><p class="eyebrow">🎬 Projects</p><h3>2 live jobs</h3>
      <p class="muted small">Glow hero film (review, 80%) · Men delivery pack (92%, captions missing)</p></article>
    <article class="card searchable"><p class="eyebrow">🤝 Clients</p><h3>Needs attention</h3>
      <p class="muted small">Happy with the work, slow with payment. Relationship is warm, cash is not.</p></article>
    <article class="card searchable"><p class="eyebrow">₹ Finance</p><h3>₹4,50,000 overdue</h3>
      <p class="muted small">INV-2041, 6 days. Next invoice (delivery) not yet raised.</p></article>
    <article class="card searchable"><p class="eyebrow">🧑‍🎨 Hiring</p><h3>Colourist booked for Bloom</h3>
      <p class="muted small">Devika Nair's day rate is the approval waiting in Finance (EXP-118).</p></article>
    <article class="card searchable"><p class="eyebrow">📈 Sales</p><h3>₹18,00,000 retainer</h3>
      <p class="muted small">Festive campaign proposal with Meera. Today's warmth answer unblocks it.</p></article>
    <article class="card searchable"><p class="eyebrow">☎ The ask</p><h3>Leave with 3 yeses</h3>
      <p class="muted small">Warmer grade approved · Friday locked · advance date committed.</p></article>
  </div></section>`;
}

/* ---------- router + chrome ---------- */
const VIEWS = { home:viewHome, projects:viewProjects, clients:viewClients,
  finance:viewFinance, hiring:viewHiring, sales:viewSales, "client-call":viewClientCall };
let countdownTimer = null;

function render(){
  const hash = location.hash.replace("#/","") || "home";
  route = VIEWS[hash] ? hash : "home";
  if (route !== "home" && route !== "client-call" && !visibleAreas().includes(route)) route = "home";
  $("#app").innerHTML = VIEWS[route]();
  $("#crumbs").innerHTML = route === "home" ? "<b>Home</b> · today"
    : route === "client-call" ? `Home / <b>Before the client call</b>`
    : `Home / <b>${areaLabel(route)}</b>`;
  document.title = (route==="home" ? "Home" : route==="client-call" ? "Before the client call" : areaLabel(route)) + " · Wyrd Home";
  renderNav(); applySearch();
  clearInterval(countdownTimer);
  const cd = $("#countdown");
  if (cd){ let s = 600; countdownTimer = setInterval(() => { s = Math.max(0, s-1);
    cd.textContent = Math.floor(s/60) + ":" + String(s%60).padStart(2,"0"); }, 1000); }
}
function applySearch(){
  const q = $("#search").value.trim().toLowerCase();
  document.querySelectorAll(".searchable").forEach(el =>
    el.classList.toggle("hidden-by-search", !!q && !el.textContent.toLowerCase().includes(q)));
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-toast]"); if (t) toast(t.dataset.toast);
  const tab = e.target.closest("[data-tab]");
  if (tab){ projectTab = tab.dataset.tab; render(); }
});
$("#search").addEventListener("input", applySearch);
$("#persona").addEventListener("change", e => {
  persona = e.target.value; localStorage.setItem("wyrd-persona", persona);
  toast(PERSONAS[persona].note); render();
});
function syncThemeBtn(){
  const dark = document.documentElement.dataset.theme === "dark";
  const b = $("#theme-toggle");
  b.textContent = dark ? "☀️ Light theme" : "🌙 Dark theme";
  b.setAttribute("aria-pressed", String(dark));
}
$("#theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("wyrd-theme", next); syncThemeBtn();
});
document.addEventListener("keydown", e => {
  if (e.target.matches("input,select,textarea")) return;
  if (e.key === "/"){ e.preventDefault(); $("#search").focus(); }
  const n = Number(e.key);
  if (n >= 0 && n <= 5){
    const order = ["home"].concat(AREAS.slice(1).map(a=>a.id).filter(id=>visibleAreas().includes(id)));
    if (order[n]) location.hash = "#/" + order[n];
  }
});
window.addEventListener("hashchange", render);
syncThemeBtn(); render();
