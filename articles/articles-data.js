/* Single source of truth for articles.
   Add new articles at the top (or anywhere - lists sort by date, newest first).
   Fields: title, description, url (relative to site root), date (YYYY-MM-DD),
   tags (array), cover (short label), coverClass (a1/a2/a3), image (root-relative featured image). */
window.ARTICLES = [
  {
    title: "Power Query for Finance in Excel: Clean Actuals, Budget and Forecast Without Copy-Paste",
    description: "Month-end actuals, budget versions and variance tables that refresh themselves: connect, append, unpivot and merge with Power Query instead of copy-paste.",
    url: "articles/power-query-for-finance-excel.html",
    date: "2027-01-02",
    tags: ["Excel", "Power Query", "Finance", "Forecasting", "FMCG"],
    cover: "PQF",
    coverClass: "a1",
    image: "/assets/og-power-query-for-finance.jpg"
  },
  {
    title: "Excel Forecasting Techniques Compared: FORECAST.ETS, Trend, Moving Average and Seasonal Index",
    description: "Which Excel forecasting technique fits your data? FORECAST.ETS, moving average, linear trend and seasonal index compared, with MAPE, bias and honest limits.",
    url: "articles/excel-forecasting-techniques.html",
    date: "2027-01-02",
    tags: ["Excel", "Forecasting", "Power Query", "FMCG", "Data Analytics"],
    cover: "FT",
    coverClass: "a2",
    image: "/assets/og-excel-forecasting-techniques.jpg"
  },
  {
    title: "Fabric IQ in Excel: Ask Why the West Region Dropped, Get a Governed Answer",
    description: "Ask in plain language why a region dropped and get an answer grounded in governed Power BI semantic models, backed by a live Fabric-connected PivotTable \u2014 with honest limits for sales and distribution teams.",
    url: "articles/excel-fabric-iq-governed-sales-questions.html",
    date: "2026-12-31",
    tags: ["Excel", "Data Analytics", "Distribution", "FMCG", "AI"],
    cover: "FI",
    coverClass: "a3",
    image: "/assets/og-excel-fabric-iq.jpg"
  },
  {
    title: "Excel Copilot Skill Recorder: Show It Your Weekly Sales Report Once, Then Reuse It",
    description: "Show Copilot a recurring process once and save it as a reusable skill \u2014 or build one from instructions. A safe pilot for the weekly SFE report, sell-out recap, and target breakdown, with honest limits.",
    url: "articles/excel-copilot-skill-recorder-weekly-sales-report.html",
    date: "2026-12-30",
    tags: ["Excel", "Data Analytics", "Distribution", "FMCG", "AI"],
    cover: "SR",
    coverClass: "a2",
    image: "/assets/og-excel-copilot-skill-recorder.jpg"
  },
  {
    title: "Excel Copilot Change History: Who Changed the Sales Target — and How to Undo Only That Edit",
    description: "Ask who changed a sales target or forecast assumption, separate human edits from AI edits, and undo only the edit you reject — what Microsoft announced, and where the audit trail stops.",
    url: "articles/excel-copilot-change-history-sales-target-audit.html",
    date: "2026-12-29",
    tags: ["Excel", "Data Analytics", "Distribution", "FMCG", "AI"],
    cover: "CH",
    coverClass: "a3",
    image: "/assets/og-excel-copilot-change-history.jpg"
  },
  {
    title: "Inventory Days of Supply: How to Read Distributor Stock Before It Becomes Dead Stock",
    description: "Calculate Days of Supply from distributor stock and sell-out, spot fast, slow, and dead stock by SKU, and turn the number into replenishment and sales actions.",
    url: "articles/inventory-days-of-supply-distributor-stock.html",
    date: "2026-12-28",
    tags: ["Inventory", "Days of Supply", "Distribution", "Supply Chain", "Excel"],
    cover: "DOS",
    coverClass: "a3",
    image: "/assets/og-inventory-days-of-supply.jpg"
  },
  {
    title: "Excel ENTITY and Dot Functions: One Cell Holds One Store or SKU Record",
    description: "One cell holds a whole store or SKU record \u2014 region, channel, supplier and price behind the name. What ENTITY and dot functions mean for master data and lookup tables, and why they are still Insider Beta.",
    url: "articles/excel-entity-dot-functions-store-sku-master-data.html",
    date: "2026-12-28",
    tags: ["Excel", "Data Analytics", "Distribution", "FMCG", "Master Data"],
    cover: "EN",
    coverClass: "a2",
    image: "/assets/og-excel-entity-dot-functions.jpg"
  },
  {
    title: "Excel Copilot Clean Data: Fix Messy Distributor Sell-Out Data Before It Breaks Your Report",
    description: "Mixed currencies, duplicate outlets, text dates: Microsoft's clean data skill flags them and proposes fixes for your approval — what it means for distributor sell-out reporting, and where its limits are.",
    url: "articles/excel-copilot-clean-data-distributor-sell-out.html",
    date: "2026-12-24",
    tags: ["Excel", "Data Analytics", "Distribution", "FMCG", "AI"],
    cover: "CD",
    coverClass: "a1",
    image: "/assets/og-excel-copilot-clean-data.jpg"
  },
  {
    title: "Trade Promotion ROI Excel Template: Trade Spend, Incrementality and Cost-to-Sales by Salesman",
    description: "The promotion hit target — so why did the money disappear? Classify trade spend, set an honest baseline, calculate incremental profit, ROI and cost-to-sales, and read two years of history by salesman — plus the free full Excel template.",
    url: "articles/trade-promotion-roi-excel-template.html",
    date: "2026-10-23",
    tags: ["Sales Planning", "FMCG", "Distribution", "Excel", "Trade Promotion"],
    cover: "TP",
    coverClass: "a3",
    image: "/assets/og-trade-promotion-roi.jpg"
  },
  {
    title: "Sales Target Breakdown Excel Template: Historical Contribution and Adjustment from RSM to SKU",
    description: "The national target arrived — why does every salesman still call it unfair? Break it down by historical contribution from RSM to SKU, adjust month by month with sibling absorption, and keep every level balanced — plus the free full Excel template.",
    url: "articles/sales-target-breakdown-excel-template.html",
    date: "2026-11-12",
    tags: ["Sales Planning", "FMCG", "Distribution", "Excel", "Data Analytics"],
    cover: "ST",
    coverClass: "a2",
    image: "/assets/og-sales-target-breakdown.jpg"
  },
  {
    title: "Demand Planning and Replenishment Excel Template: Forecast Bias, Safety Stock and Reorder Point for FMCG Distributors",
    description: "The shelf empties days before it looks empty: clean demand history, measure forecast accuracy and bias, set safety stock and a reorder point per SKU-area \u2014 plus the free full Excel template.",
    url: "articles/demand-planning-replenishment-excel-template.html",
    date: "2026-11-22",
    tags: ["Supply Chain", "Distribution", "FMCG", "Excel", "Demand Planning"],
    cover: "DR",
    coverClass: "a1",
    image: "/assets/og-demand-planning-replenishment.jpg"
  },
  {
    title: "Supply Chain Delivery Planner Excel Template: Days of Supply, Load Planning & Route Cost",
    description: "Plan deliveries in Excel: days of supply, fast/slow movers, replacement orders, warehouse replenishment, box-truck load planning, route arrival times and delivery cost — plus a free dummy demo.",
    url: "articles/supply-chain-delivery-planner.html",
    date: "2026-12-20",
    tags: ["Supply Chain", "Distribution", "FMCG", "Excel", "Logistics"],
    cover: "SC",
    coverClass: "a3",
    image: "/assets/og-supply-chain-delivery-planner.jpg"
  },
  {
    title: "Sales Force Effectiveness (SFE) Scorecard Excel Template: Why Visits Rise but Revenue Stays Flat",
    description: "When sales visits rise but revenue stays flat, build a visit-to-order funnel, find where orders leak, score sales force effectiveness to incentive \u2014 plus a free Excel demo.",
    url: "articles/sales-visits-flat-revenue.html",
    date: "2026-12-13",
    tags: ["Sales Planning", "FMCG", "Distribution", "Excel", "Data Analytics"],
    cover: "SFE",
    coverClass: "a2",
    image: "/assets/og-sfe-scorecard-excel-template.jpg"
  },
  {
    title: "Power Query Forecasting in Excel: A Forecast Template That Updates Itself",
    description: "A self-refreshing sales forecast with Power Query, dynamic Tables and FORECAST.ETS \u2014 plus a free downloadable Excel demo and the FMCG business case behind it.",
    url: "articles/forecasting-excel-power-query.html",
    date: "2026-12-06",
    tags: ["Excel", "Power Query", "Forecasting", "Data Automation"],
    cover: "FX",
    coverClass: "a1",
    image: "/assets/og-forecasting-excel-template.jpg"
  },
  {
    title: "Planogram Excel Template: Space-to-Sales Ratio and 7-Day Moving Average",
    description: "A full shelf is not always a healthy shelf: space share vs sales share, 7-day moving average, Days of Supply and facing recommendations — plus the free full Excel template.",
    url: "articles/planogram-excel-template.html",
    date: "2026-11-29",
    tags: ["Excel", "Retail", "FMCG", "Data Analytics", "Distribution"],
    cover: "PG",
    coverClass: "a2",
    image: "/assets/og-planogram-excel-template.jpg"
  }
];
