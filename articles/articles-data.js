/* Single source of truth for articles.
   Add new articles at the top (or anywhere - lists sort by date, newest first).
   Fields: title, description, url (relative to site root), date (YYYY-MM-DD),
   tags (array), cover (short label), coverClass (a1/a2/a3). */
window.ARTICLES = [
  {
    title: "Many Sales Visits, Flat Revenue: Turn Activity Data into a Revenue Diagnosis",
    description: "When sales visits rise but revenue stays flat, build a visit-to-order funnel, find where orders leak, score sales force effectiveness to incentive \u2014 plus a free Excel demo.",
    url: "articles/sales-visits-flat-revenue.html",
    date: "2026-12-20",
    tags: ["Sales Planning", "FMCG", "Distribution", "Excel", "Data Analytics"],
    cover: "SFE",
    coverClass: "a2"
  },
  {
    title: "Machine-Learning-Style Forecasting in Excel That Updates Itself",
    description: "A self-refreshing sales forecast with Power Query, dynamic Tables and FORECAST.ETS \u2014 plus a free downloadable Excel demo and the FMCG business case behind it.",
    url: "articles/forecasting-excel-power-query.html",
    date: "2026-12-19",
    tags: ["Excel", "Power Query", "Forecasting", "Data Automation"],
    cover: "FX",
    coverClass: "a1"
  }
];
