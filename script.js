/* ── Data ── */
const LOGOS = [
  { name: "Infosys", abbr: "IN" }, { name: "TCS", abbr: "TC" },
  { name: "Wipro", abbr: "WP" }, { name: "L&T", abbr: "LT" },
  { name: "BHEL", abbr: "BH" }, { name: "NTPC", abbr: "NT" },
  { name: "RITES", abbr: "RI" }, { name: "NMDC", abbr: "NM" },
];

const STATS = [
  { icon: "database", value: "100M+", label: "Tender Records", desc: "Indexed and searchable via API" },
  { icon: "globe", value: "1,000+", label: "Data Sources", desc: "Government portals and agencies" },
  { icon: "gauge", value: "99.95%", label: "API Uptime SLA", desc: "Guaranteed reliability" },
  { icon: "activity", value: "24/7", label: "Live Data Updates", desc: "Continuous ingestion pipeline" },
];

const PAINS = [
  { icon: "globe", title: "Hundreds of fragmented sources", desc: "Government tender data is scattered across 1,000+ portals with no unified access." },
  { icon: "refresh-cw", title: "Portals change without notice", desc: "Layout updates, URL changes, and auth barriers break scrapers constantly." },
  { icon: "file-x", title: "Unstructured, inconsistent formats", desc: "PDFs, HTML tables, and proprietary formats make programmatic parsing unreliable." },
  { icon: "trophy", title: "Award data is hard to find", desc: "Bid results and winner information are buried across separate announcement pages." },
  { icon: "clock", title: "Months of build time wasted", desc: "Engineering effort spent on data collection instead of your core product." },
  { icon: "dollar-sign", title: "Infrastructure is expensive", desc: "Maintaining a reliable scraping fleet costs more than building your actual product." },
];

const GAINS = [
  { icon: "plug", title: "Single REST endpoint", desc: "One API key, one base URL. Every source unified behind a consistent interface." },
  { icon: "shield-half", title: "Always-on maintenance", desc: "Our team handles all portal changes, parsing failures, and schema migrations for you." },
  { icon: "package", title: "Clean, structured JSON", desc: "Normalized fields across all sources. Same schema, every time, regardless of origin." },
  { icon: "award", title: "Award & bid result data", desc: "Corrigendums, amendments, and bid winner records included where available." },
  { icon: "rocket", title: "Live in hours, not months", desc: "Make your first API call within minutes of generating a key. Ship faster." },
  { icon: "sparkles", title: "Pay only for what you use", desc: "Usage-based credits with no wasted subscription cost. Scale up or down any time." },
];

const FEATURES = [
  { icon: "zap", badge: "Real-Time", title: "Live Tender Updates", desc: "Tender records ingested within minutes of publication. No polling delays, no stale data." },
  { icon: "archive", badge: "Archive", title: "10+ Years of History", desc: "Access historical procurement records, corrigendums, amendments, and complete bid trails." },
  { icon: "search", badge: "Search", title: "Advanced Filtering", desc: "Filter by keyword, department, state, sector, tender value, deadline, and 30+ more fields." },
  { icon: "bar-chart-2", badge: "Analytics", title: "Analytics-Ready Output", desc: "Normalized JSON schema drops directly into your BI stack, ML pipeline, or data warehouse." },
  { icon: "map-pin", badge: "Location", title: "Granular Location Filters", desc: "Query by state, district, or procurement authority. All 700+ administrative units covered." },
  { icon: "shield-check", badge: "Security", title: "Enterprise-Grade Security", desc: "API key auth, TLS 1.3, IP whitelisting, rate limiting, and per-key audit logs included." },
];

const STEPS = [
  { icon: "user-plus", title: "Create your account", desc: "Sign up in under 60 seconds. No credit card required to start on the free tier.", cta: "Sign up free" },
  { icon: "key-round", title: "Generate an API key", desc: "Provision a key instantly from your developer dashboard. Scope it to specific endpoints if needed.", cta: null },
  { icon: "terminal", title: "Make your first API call", desc: "A single GET request to /v1/tenders with your key and search parameters. That's it.", cta: "View docs" },
  { icon: "file-json", title: "Receive structured JSON", desc: "Clean, normalized tender data with consistent fields across every source and government portal.", cta: null },
  { icon: "area-chart", title: "Build and scale", desc: "Add credits as your usage grows. No renegotiation. No enterprise procurement cycle.", cta: null },
];

const MONTHLY_PLANS = [
  { name: "Free", price: "$0", period: "/month", credits: "100 credits", popular: false, cta: "Start for free", features: ["Live Tender API", "Historical Tender API", "Standard rate limits", "API documentation", "Developer dashboard"] },
  { name: "Starter", price: "$99", period: "/month", credits: "10,000 credits", popular: false, cta: "Get started", features: ["Everything in Free", "10K API credits/mo", "IP whitelisting", "Ticket support"] },
  { name: "Professional", price: "$499", period: "/month", credits: "60,000 credits", popular: true, cta: "Get started", features: ["Everything in Starter", "60K API credits/mo", "Advanced filters", "Ticket + Chat support", "Usage analytics"] },
  { name: "Business", price: "$999", period: "/month", credits: "130,000 credits", popular: false, cta: "Get started", features: ["Everything in Pro", "130K API credits/mo", "Dedicated endpoint", "Email support", "Audit logs", "SLA guarantee"] },
  { name: "Enterprise", price: "Custom", period: "", credits: "Unlimited", popular: false, cta: "Contact us", features: ["Unlimited credits", "Custom rate limits", "Redistribution rights", "Phone support", "Dedicated account manager", "On-premise option"] },
];

const YEARLY_PLANS = [
  { name: "Business Basic", originalPrice: "$1,188", price: "$1,069", period: "/year", credits: "120,000 credits", savings: "Save $119", popular: false, cta: "Get started" },
  { name: "Business Premium", originalPrice: "$5,988", price: "$5,389", period: "/year", credits: "720,000 credits", savings: "Save $599", popular: true, cta: "Get started" },
  { name: "Business Platinum", originalPrice: "$11,988", price: "$10,789", period: "/year", credits: "1,560,000 credits", savings: "Save $1,199", popular: false, cta: "Get started" },
  { name: "Enterprise Gold", originalPrice: null, price: "Custom", period: "", credits: "Unlimited", savings: null, popular: false, cta: "Contact us" },
];

const CREDIT_ROWS = [
  { endpoint: "Standard API Request", credits: 1, desc: "Searches, filters, pagination" },
  { endpoint: "Live Tenders API", credits: 2, desc: "Real-time fresh data" },
  { endpoint: "Archived Tenders API", credits: 3, desc: "Historical records" },
];

const USE_CASES = [
  { icon: "telescope", tag: "Aggregators", title: "Tender Aggregation Platforms", desc: "Build a multi-source tender portal that pulls live data from every government body in India. Filter, deduplicate, and alert users in real time.", flow: "Discover → Filter → Notify" },
  { icon: "factory", tag: "ERP", title: "ERP & Business Software", desc: "Embed procurement intelligence natively into SAP, Oracle, or your custom ERP. Replace manual data entry with automated tender ingestion.", flow: "SAP → ERP → Procurement" },
  { icon: "bot", tag: "AI/ML", title: "AI Procurement Tools", desc: "Train bid scoring models, opportunity classifiers, and win-probability engines on 100M+ normalized procurement records.", flow: "Data → AI → Intelligence" },
  { icon: "clipboard-list", tag: "Bid Management", title: "Bid Management Software", desc: "Automate the full tender lifecycle: discover, qualify, document, track deadlines, and analyze competitor awards automatically.", flow: "Discover → Analyze → Bid" },
  { icon: "line-chart", tag: "Intelligence", title: "Market Intelligence Platforms", desc: "Analyze government spending patterns by ministry, sector, state, and vendor. Deliver procurement analytics your clients can't get anywhere else.", flow: "Data → Reports → Decisions" },
  { icon: "building-2", tag: "Enterprise", title: "Enterprise Procurement Teams", desc: "Give large procurement teams a central, automated data layer. Monitor relevant categories, receive deadline alerts, and scale team output.", flow: "Monitor → Automate → Scale" },
];

const TESTIMONIALS = [
  { quote: "We replaced three months of scraper maintenance with a single API call. Our engineering team now focuses entirely on our product — not on keeping data pipelines alive.", name: "Rahul Mehta", role: "CTO, ProcureTrack", avatar: "RM" },
  { quote: "The normalized JSON schema is genuinely impressive. Every tender from every portal comes back in the same structure. We went from raw data to a working dashboard in a week.", name: "Priya Nair", role: "Lead Engineer, GovBidder", avatar: "PN" },
  { quote: "TendersAPI's historical data was critical for training our bid scoring model. 100M+ records with consistent schema — that's a dataset you simply can't build yourself in any reasonable timeframe.", name: "Arjun Singh", role: "AI Product Lead, ProcureAI", avatar: "AS" },
];

const FAQS = [
  { q: "How quickly can I integrate TendersAPI?", a: "Most developers make their first successful API call within 10 minutes of signing up. Our documentation covers every endpoint, parameter, and response field. Code examples are available in Python, Node.js, PHP, Java, C#, Go, and cURL." },
  { q: "Do you provide historical tender data?", a: "Yes. Historical procurement records going back 10+ years are available on paid plans. This includes corrigendums, amendments, and complete bid trails — not just the original tender notice." },
  { q: "Do you include bid winner and award information?", a: "Yes. Award information, including vendor name, contract value, and award date, is returned where the source portal has published results. Coverage varies by portal and government body." },
  { q: "How does API credit consumption work?", a: "Credits are consumed per API call based on the endpoint. Standard requests cost 1 credit. Live tender queries cost 2. Archived data costs 3. Unused credits do not roll over on monthly plans." },
  { q: "Is the API secure?", a: "Yes. All connections use TLS 1.3. Access is protected by API key authentication. Enterprise plans add IP whitelisting, per-key audit logs, and custom rate limits." },
  { q: "Which programming languages are supported?", a: "TendersAPI is a standard REST API. Any language that can make HTTP requests works. We maintain official code examples and SDKs for PHP, Python, Node.js, Java, C#, and Go." },
  { q: "Can I change my plan later?", a: "Yes. You can upgrade or downgrade at any time from your dashboard. Upgrades take effect immediately. Credits are prorated when upgrading mid-billing-cycle." },
];

const API_SNIPPET = `// Search live tenders in real-time
const response = await fetch(
  'https://api.tendersapi.com/v1/tenders?' +
  new URLSearchParams({
    keyword: 'solar panel',
    country: 'IN',
    status:  'open',
    page:    '1'
  }),
  { headers: { 'Authorization': 'Bearer YOUR_API_KEY' } }
);

const { total, data } = await response.json();
// → 154 tenders · 118ms`;

const JSON_PREVIEW = `{
  "status": "success",
  "total": 154,
  "page": 1,
  "data": [
    {
      "id": "TND-2024-GJ-047231",
      "title": "Solar Power Plant Installation",
      "department": "Gujarat Energy Dev. Agency",
      "state": "Gujarat",
      "deadline": "2024-12-08",
      "value_inr": 50000000,
      "status": "open"
    }
  ]
}`;

/* ── Helpers ── */
const $ = (sel) => document.querySelector(sel);

function highlightCode(line) {
  return line
    .replace(/(\/\/.*)/g, '<span class="cm">$1</span>')
    .replace(/('.*?'|".*?")/g, '<span class="str">$1</span>')
    .replace(/\b(const|await|new|fetch)\b/g, '<span class="kw">$1</span>')
    .replace(/\b(URLSearchParams|response|data|total)\b/g, '<span class="var">$1</span>');
}

function highlightJson(line) {
  return line
    .replace(/"([^"]+)":/g, '<span class="kw">"$1"</span>:')
    .replace(/: "([^"]+)"/g, ': <span class="str">"$1"</span>')
    .replace(/: (\d+)/g, ': <span class="num">$1</span>');
}

function icon(name) {
  return `<i data-lucide="${name}"></i>`;
}

function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}

/* ── Hero code panel ── */
let heroTab = "code";

function renderHeroCodePanel() {
  const panel = $("#heroCodePanel");
  if (!panel) return;

  const content = heroTab === "code" ? API_SNIPPET : JSON_PREVIEW;
  const highlight = heroTab === "code" ? highlightCode : highlightJson;
  const lines = content.split("\n").map(line => `<div>${highlight(line) || "&nbsp;"}</div>`).join("");

  panel.innerHTML = `
    <div class="code-panel-bar">
      <div class="window-dots"><span></span><span></span><span></span></div>
      <div class="code-tabs">
        <button type="button" class="code-tab ${heroTab === "code" ? "active" : ""}" data-tab="code">request.js</button>
        <button type="button" class="code-tab ${heroTab === "response" ? "active" : ""}" data-tab="response">response.json</button>
      </div>
      <div class="code-live"><span class="pulse-dot"></span>Live</div>
    </div>
    <div class="code-panel-body"><pre>${lines}</pre></div>
    <div class="code-panel-footer">
      <span class="endpoint">GET /v1/tenders · 200 OK</span>
      <span class="latency">118ms</span>
    </div>`;

  panel.querySelectorAll(".code-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      heroTab = btn.dataset.tab;
      renderHeroCodePanel();
    });
  });
}

/* ── Render sections ── */
function renderLogos() {
  $("#logoRow").innerHTML = LOGOS.map(l =>
    `<div class="logo-item"><span class="abbr">${l.abbr}</span><span>${l.name}</span></div>`
  ).join("");
}

function renderStats() {
  $("#statGrid").innerHTML = STATS.map(s =>
    `<div class="stat-card">
      <div class="icon-wrap">${icon(s.icon)}</div>
      <div class="num">${s.value}</div>
      <div class="lbl">${s.label}</div>
      <small>${s.desc}</small>
    </div>`
  ).join("");
  refreshIcons();
}

function renderCompare() {
  const item = (row, variant) =>
    `<div class="compare-item">${icon(row.icon)}<div><strong>${row.title}</strong><p>${row.desc}</p></div></div>`;
  $("#badList").innerHTML = PAINS.map(p => item(p, "pain")).join("");
  $("#goodList").innerHTML = GAINS.map(g => item(g, "gain")).join("");
  refreshIcons();
}

function renderFeatures() {
  $("#featureGrid").innerHTML = FEATURES.map(f =>
    `<article class="feature-card">
      <div class="card-top">
        <div class="icon-box">${icon(f.icon)}</div>
        <span class="badge badge-slate">${f.badge}</span>
      </div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </article>`
  ).join("");
  refreshIcons();
}

function renderSteps() {
  $("#stepsList").innerHTML = STEPS.map((s, i) =>
    `<div class="step" data-step="${i}">
      <div class="icon-box">${icon(s.icon)}</div>
      <div>
        <h4>${s.title}</h4>
        <p>${s.desc}</p>
        ${s.cta ? `<a href="#">${s.cta} →</a>` : ""}
      </div>
    </div>`
  ).join("");

  document.querySelectorAll(".step").forEach(step => {
    step.addEventListener("mouseenter", () => {
      document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
      step.classList.add("active");
    });
    step.addEventListener("mouseleave", () => step.classList.remove("active"));
  });
  refreshIcons();
}

function renderPlan(p, compact) {
  const badge = p.popular ? `<span class="plan-badge">${compact ? "BEST VALUE" : "MOST POPULAR"}</span>` : "";
  const features = p.features ? `<ul>${p.features.map(f =>
    `<li>${icon("check")}${f}</li>`).join("")}</ul>` : "";
  const original = p.originalPrice ? `<div class="original-price">${p.originalPrice}</div>` : "";
  const savings = p.savings ? `<span class="badge badge-green">${p.savings}</span>` : "";

  return `<article class="plan ${p.popular ? "popular" : ""}">
    ${badge}
    <div class="tier">${p.name}</div>
    ${original}
    <div class="price-row"><span class="price">${p.price}</span><span class="period">${p.period || ""}</span></div>
    <div class="credits-row"><span class="credits">${p.credits}</span>${savings}</div>
    ${features}
    <button type="button" class="plan-btn">${p.cta}</button>
  </article>`;
}

let billing = "monthly";

function renderPricing() {
  const grid = $("#pricingGrid");
  const plans = billing === "monthly" ? MONTHLY_PLANS : YEARLY_PLANS;
  grid.classList.toggle("yearly", billing === "yearly");
  grid.innerHTML = plans.map(p => renderPlan(p, billing === "yearly")).join("");
  refreshIcons();
}

function renderCredits() {
  $("#creditBody").innerHTML = CREDIT_ROWS.map(r =>
    `<tr><td>${r.endpoint}</td><td><span class="credit-num">${r.credits}</span></td><td>${r.desc}</td></tr>`
  ).join("");
}

function renderUseCases() {
  $("#useCaseGrid").innerHTML = USE_CASES.map(uc =>
    `<article class="use-case-card">
      <div class="card-header">
        <div class="icon-box use-case-icon">${icon(uc.icon)}</div>
        <span class="badge badge-slate">${uc.tag}</span>
      </div>
      <h3>${uc.title}</h3>
      <p>${uc.desc}</p>
      <div class="flow-tag">${uc.flow}</div>
    </article>`
  ).join("");
  refreshIcons();
}

function renderTestimonials() {
  $("#testimonialGrid").innerHTML = TESTIMONIALS.map(t =>
    `<article class="t-card">
      <div class="stars">★★★★★</div>
      <blockquote>"${t.quote}"</blockquote>
      <div class="t-author">
        <span class="avatar">${t.avatar}</span>
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>
    </article>`
  ).join("");
}

function renderFAQ() {
  const list = $("#faqList");
  list.innerHTML = FAQS.map((faq, i) =>
    `<div class="faq-item">
      <button type="button" class="faq-question" data-faq="${i}">
        <span>${faq.q}</span>
        <span class="faq-toggle">${icon("plus")}</span>
      </button>
      <div class="faq-answer"><div class="faq-answer-inner"><p>${faq.a}</p></div></div>
    </div>`
  ).join("");

  let openFaq = null;
  list.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.faq);
      const answer = btn.nextElementSibling;
      const isOpen = openFaq === idx;

      list.querySelectorAll(".faq-question").forEach(b => b.classList.remove("open"));
      list.querySelectorAll(".faq-answer").forEach(a => a.classList.remove("open"));

      if (!isOpen) {
        btn.classList.add("open");
        answer.classList.add("open");
        openFaq = idx;
      } else {
        openFaq = null;
      }
    });
  });
  refreshIcons();
}

/* ── Interactions ── */
function initHeaderScroll() {
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initBillingToggle() {
  $("#billingToggle").querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      billing = btn.dataset.billing;
      $("#billingToggle").querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPricing();
    });
  });
}

/* ── Init ── */
document.addEventListener("DOMContentLoaded", () => {
  renderHeroCodePanel();
  renderLogos();
  renderStats();
  renderCompare();
  renderFeatures();
  renderSteps();
  renderPricing();
  renderCredits();
  renderUseCases();
  renderTestimonials();
  renderFAQ();
  initHeaderScroll();
  initBillingToggle();
  refreshIcons();
});


    // Small number-animator and scroll-to-top behavior
    document.addEventListener('DOMContentLoaded', function(){
        const btn = document.getElementById('scrollTopBtn');
        const showOn = 300;
        function toggleBtn(){
            if(window.scrollY > showOn) btn.classList.add('visible'); else btn.classList.remove('visible');
        }
        window.addEventListener('scroll', toggleBtn);
        toggleBtn();
        btn.addEventListener('click', function(){
            window.scrollTo({top:0, behavior:'smooth'});
        });

        // Animate a numeric element's visible value from 0 to its target.
        function animateNumber(el, opts){
            opts = opts || {};
            const raw = (el.getAttribute('data-target') || el.textContent || '').trim();
            if(!raw) return;
            // detect percent or K/M suffix
            const percent = raw.indexOf('%') !== -1;
            const m = raw.match(/^([\d,.]+)\s*([KMkM%]*)$/);
            let base = 0, suffix = '';
            if(m){ base = m[1].replace(/,/g,''); suffix = m[2] || ''; }
            else { base = raw.replace(/[^0-9.]/g,''); }
            const isFloat = base.indexOf('.') !== -1;
            const target = parseFloat(base) || 0;
            const duration = opts.duration || 1500;
            const start = performance.now();
            function step(now){
                const t = Math.min(1, (now - start)/duration);
                // ease-out cubic
                const eased = 1 - Math.pow(1 - t, 3);
                const val = eased * target;
                if(percent || suffix.indexOf('%') !== -1){
                    el.textContent = val.toFixed(1) + '%';
                } else if(/k/i.test(suffix)){
                    el.textContent = Math.round(val) + 'K';
                } else if(/m/i.test(suffix)){
                    el.textContent = Math.round(val) + 'M';
                } else {
                    if(isFloat) el.textContent = val.toFixed(1);
                    else el.textContent = Math.round(val).toLocaleString();
                }
                if(t < 1) requestAnimationFrame(step);
                else {
                    // set exact final value
                    if(percent || suffix.indexOf('%') !== -1) el.textContent = target.toFixed(1) + '%';
                    else if(/k/i.test(suffix)) el.textContent = Math.round(target) + 'K';
                    else if(/m/i.test(suffix)) el.textContent = Math.round(target) + 'M';
                    else el.textContent = isFloat ? target.toFixed(1) : Math.round(target).toLocaleString();
                }
            }
            requestAnimationFrame(step);
        }

        // Find and animate hero values and stats
        const toAnimate = [];
        document.querySelectorAll('.hero-visual .dash-value, .dash-value, [data-animate-number], .stat-number').forEach(el => {
            // If element contains non-numeric text like '128K' that's fine - animator parses it
            toAnimate.push(el);
        });
        toAnimate.forEach(el => animateNumber(el, {duration: 1500}));

        // Observe stats grid for dynamically added nodes
        const statsGrid = document.getElementById('statGrid');
        if(statsGrid){
            const mo = new MutationObserver(muts => {
                muts.forEach(m => {
                    m.addedNodes.forEach(n => {
                        if(n.nodeType === 1){
                            n.querySelectorAll && n.querySelectorAll('.stat-number, [data-animate-number], .dash-value').forEach(a => animateNumber(a, {duration: 1200}));
                        }
                    });
                });
            });
            mo.observe(statsGrid, {childList: true, subtree: true});
        }
    });