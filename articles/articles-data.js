/* Single source of truth for articles.
   Add new articles at the top (or anywhere - lists sort by date, newest first).
   Fields: title, description, url (relative to site root), date (YYYY-MM-DD),
   tags (array), cover (short label), coverClass (a1/a2/a3). */
window.ARTICLES = [
  {
    title: "Supply Chain Delivery Planner Excel Template: Days of Supply, Load Planning & Route Cost",
    description: "Plan deliveries in Excel: days of supply, fast/slow movers, replacement orders, warehouse replenishment, box-truck load planning, route arrival times and delivery cost — plus a free dummy demo.",
    url: "articles/supply-chain-delivery-planner.html", image: "/assets/og-supply-chain-delivery-planner.jpg",
    date: "2026-12-20",
    tags: ["Supply Chain", "Distribution", "FMCG", "Excel", "Logistics"],
    cover: "SC",
    coverClass: "a3"
  },
  {
    title: "Sales Force Effectiveness (SFE) Scorecard Excel Template: Why Visits Rise but Revenue Stays Flat",
    description: "When sales visits rise but revenue stays flat, build a visit-to-order funnel, find where orders leak, score sales force effectiveness to incentive \u2014 plus a free Excel demo.",
    url: "articles/sales-visits-flat-revenue.html", image: "/assets/og-sfe-scorecard-excel-template.jpg",
    date: "2026-12-13",
    tags: ["Sales Planning", "FMCG", "Distribution", "Excel", "Data Analytics"],
    cover: "SFE",
    coverClass: "a2"
  },
  {
    title: "Excel Forecasting Template That Updates Itself (Power Query + FORECAST.ETS)",
    description: "A self-refreshing sales forecast with Power Query, dynamic Tables and FORECAST.ETS \u2014 plus a free downloadable Excel demo and the FMCG business case behind it.",
    url: "articles/forecasting-excel-power-query.html", image: "/assets/og-forecasting-excel-template.jpg",
    date: "2026-12-06",
    tags: ["Excel", "Power Query", "Forecasting", "Data Automation"],
    cover: "FX",
    coverClass: "a1"
  },
  {
    title: "Planogram Excel Template: Space-to-Sales Ratio and 7-Day Moving Average",
    description: "A full shelf is not always a healthy shelf: space share vs sales share, 7-day moving average, Days of Supply and facing recommendations — plus the free full Excel template.",
    url: "articles/planogram-excel-template.html", image: "/assets/og-planogram-excel-template.jpg",
    date: "2026-11-29",
    tags: ["Excel", "Retail", "FMCG", "Data Analytics", "Distribution"],
    cover: "PG",
    coverClass: "a2"
  }
];
