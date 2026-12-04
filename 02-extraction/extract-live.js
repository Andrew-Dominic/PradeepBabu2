async (page) => {
  const fs = require("fs");
  const selectors = [
    "html",
    "body",
    "main",
    "#header",
    "#section-intro",
    "#section-1",
    "#section-about",
    "#section-education",
    "#section-get-in-touch",
    "#modal-contact",
    ".styles_notice__13Xli"
  ];
  const props = [
    "backgroundColor",
    "color",
    "fontFamily",
    "fontWeight",
    "position",
    "display",
    "zIndex"
  ];
  const measured = {};
  for (const sel of selectors) {
    const res = await page.evaluate(({ sel, props }) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = window.getComputedStyle(el);
      const out = {};
      for (const p of props) out[p] = cs[p];
      return out;
    }, { sel, props });
    if (res) measured[sel] = res;
  }
  const rootVars = await page.evaluate(() => {
    const cs = window.getComputedStyle(document.documentElement);
    const vars = [
      "--almost-black", "--dark-grey", "--warm-sand", "--peach-cream",
      "--coral-red", "--sunset-orange", "--line-c-almost-black",
      "--line-c-warm-sand", "--bg-nav", "--c-activeNav",
      "--layout-columns-count", "--header-width", "--primary-ease"
    ];
    const out = {};
    for (const v of vars) out[v] = cs.getPropertyValue(v).trim();
    return out;
  });
  fs.writeFileSync("02-extraction/live-computed.json", JSON.stringify({ measured, rootVars }, null, 2));
}
