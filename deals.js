/*
  ===========================================================
  DEALS.JS — this is the only file you need to edit.
  ===========================================================

  To add a new deal, copy one of the blocks below between { and },
  fill in your own info, and add a comma after it.

  FIELDS EXPLAINED:
  - brand:       store or brand name, e.g. "Nike"
  - title:       short product name, e.g. "Air Max 90 — Black/White"
  - category:    must be exactly "shoes" or "clothes"
  - priceWas:    original price as a number, no euro sign, e.g. 120.00
  - priceNow:    discounted price as a number, e.g. 72.00
  - discount:    the % off as a whole number, e.g. 40
                 (tip: discount = Math.round((1 - priceNow/priceWas) * 100))
  - size:        optional, e.g. "Sizes 38-45" or leave as ""
  - url:         the link to the real product page
  - dateFound:   when you found this deal, format "YYYY-MM-DD"
  - stockLevel:  "normal" or "low"  (controls the "Low stock" tag)

  Once you save this file, just refresh index.html in your browser
  to see the changes — no other steps needed.
*/

const SITE_META = {
  lastUpdated: "2026-06-28"
};

const DEALS = [
  {
    brand: "Nike",
    title: "Air Max 90 — Black / White",
    category: "shoes",
    priceWas: 139.99,
    priceNow: 83.99,
    discount: 40,
    size: "Sizes 36–45",
    url: "https://www.nike.com",
    dateFound: "2026-06-26",
    stockLevel: "low"
  },
  {
    brand: "Zara",
    title: "Oversized Wool-Blend Coat",
    category: "clothes",
    priceWas: 89.95,
    priceNow: 49.95,
    discount: 44,
    size: "XS–XL",
    url: "https://www.zara.com",
    dateFound: "2026-06-25",
    stockLevel: "normal"
  },
  {
    brand: "Adidas",
    title: "Samba OG — Cloud White",
    category: "shoes",
    priceWas: 110.00,
    priceNow: 66.00,
    discount: 40,
    size: "Sizes 38–46",
    url: "https://www.adidas.com",
    dateFound: "2026-06-24",
    stockLevel: "normal"
  },
  {
    brand: "H&M",
    title: "Relaxed Fit Hoodie",
    category: "clothes",
    priceWas: 29.99,
    priceNow: 12.99,
    discount: 57,
    size: "S–XXL",
    url: "https://www.hm.com",
    dateFound: "2026-06-27",
    stockLevel: "low"
  },
  {
    brand: "New Balance",
    title: "550 — Grey / Cream",
    category: "shoes",
    priceWas: 130.00,
    priceNow: 91.00,
    discount: 30,
    size: "Sizes 37–44",
    url: "https://www.newbalance.com",
    dateFound: "2026-06-20",
    stockLevel: "normal"
  },
  {
    brand: "Bershka",
    title: "Cargo Pants — Khaki",
    category: "clothes",
    priceWas: 35.99,
    priceNow: 17.99,
    discount: 50,
    size: "34–44",
    url: "https://www.bershka.com",
    dateFound: "2026-06-23",
    stockLevel: "normal"
  },
  {
    brand: "Puma",
    title: "Suede Classic XXI",
    category: "shoes",
    priceWas: 85.00,
    priceNow: 42.50,
    discount: 50,
    size: "Sizes 36–45",
    url: "https://www.puma.com",
    dateFound: "2026-06-22",
    stockLevel: "low"
  },
  {
    brand: "Pull&Bear",
    title: "Ribbed Knit Jumper",
    category: "clothes",
    priceWas: 25.99,
    priceNow: 15.99,
    discount: 38,
    size: "XS–XL",
    url: "https://www.pullandbear.com",
    dateFound: "2026-06-21",
    stockLevel: "normal"
  },
  {
    brand: "Converse",
    title: "Chuck 70 — Vintage Black",
    category: "shoes",
    priceWas: 95.00,
    priceNow: 57.00,
    discount: 40,
    size: "Sizes 36–46",
    url: "https://www.converse.com",
    dateFound: "2026-06-19",
    stockLevel: "normal"
  },
  {
    brand: "Mango",
    title: "Linen-Blend Shirt",
    category: "clothes",
    priceWas: 45.99,
    priceNow: 22.99,
    discount: 50,
    size: "S–XXL",
    url: "https://www.mango.com",
    dateFound: "2026-06-18",
    stockLevel: "normal"
  },
  {
    brand: "Vans",
    title: "Old Skool — Black/White",
    category: "shoes",
    priceWas: 75.00,
    priceNow: 52.50,
    discount: 30,
    size: "Sizes 35–45",
    url: "https://www.vans.com",
    dateFound: "2026-06-17",
    stockLevel: "normal"
  },
  {
    brand: "Stradivarius",
    title: "Denim Jacket — Light Wash",
    category: "clothes",
    priceWas: 39.99,
    priceNow: 19.99,
    discount: 50,
    size: "XS–L",
    url: "https://www.stradivarius.com",
    dateFound: "2026-06-15",
    stockLevel: "low"
  }
];
