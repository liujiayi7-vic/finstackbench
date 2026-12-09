/**
 * 集中式外链与 Affiliate 联盟链接配置表
 * -----------------------------------------------------------
 * 使用方法：
 * 1. 每当你申请通过一个外部 SaaS Affiliate 计划（如 GuruFocus / TradingView / DocuClipper / PartnerStack），
 *    只需把下面对应的 url 替换成你的专属跟踪链接，全站所有对比表与按钮会自动同步更新！
 * 2. 所有外部联盟链接自动附加 rel="sponsored noopener noreferrer" 符合 Google SEO 与 FTC 规范。
 */
window.FINSTACK_LINKS = {
  // === 1. 自有收美元产品（100% 利润直收，已上线） ===
  secsheet_web: {
    url: "https://secsheet.liujiayi.org/",
    sponsored: false,
  },
  secsheet_cws: {
    url: "https://chromewebstore.google.com/detail/jbmgjamjdfbnjipkoebmbbbaoeihiegi",
    sponsored: false,
  },
  snapsheet_cws: {
    url: "https://chromewebstore.google.com/detail/ibaaechofnkedpeknijmegbhkcmcfafn",
    sponsored: false,
  },
  sledshred_web: {
    url: "https://sledshred.liujiayi.org/",
    sponsored: false,
  },
  cashproof_web: {
    url: "https://cashproof.liujiayi.org/",
    sponsored: false,
  },

  // === 2. 高分佣海外财金/投研/B2B SaaS 联盟槽位（申请获批后直接替换此处 URL） ===
  // GuruFocus: 20% Lifetime Recurring + 10% client discount (LIVE affid=c2828d59aa6addfa86b49bf9b9dbefde)
  gurufocus: {
    url: "https://www.gurufocus.com/pricing?pmc=KRTPWMVXHJNQ425B&affid=c2828d59aa6addfa86b49bf9b9dbefde",
    sponsored: true,
  },
  // TradingView: up to $400 cash bounty per eligible referral (LIVE Affiliate ID 1177118)
  tradingview: {
    url: "https://www.tradingview.com/?aff_id=1177118",
    sponsored: true,
  },
  // Koyfin: 10%-20% user discount + partner payout
  koyfin: {
    url: "https://www.koyfin.com/",
    sponsored: true,
  },
  // Seeking Alpha: High CPA via Awin
  seekingalpha: {
    url: "https://seekingalpha.com/",
    sponsored: true,
  },
  // DocuClipper: 20% recurring for 12 months via FirstPromoter
  docuclipper: {
    url: "https://www.docuclipper.com/",
    sponsored: true,
  },
  // Docparser: 25% recurring subscription commission
  docparser: {
    url: "https://docparser.com/",
    sponsored: true,
  },
  // QuickBooks Online: High-intent CPA via PartnerStack
  quickbooks: {
    url: "https://quickbooks.intuit.com/",
    sponsored: true,
  },
  // FreshBooks: CPA per trial/paid signup
  freshbooks: {
    url: "https://www.freshbooks.com/",
    sponsored: true,
  },
  // Wise Business: High B2B account conversion bounty
  wise_business: {
    url: "https://wise.com/business/",
    sponsored: true,
  },
  // 基准参考大牌（无联盟直接链官网，保证评测客观性）
  bamsec: {
    url: "https://www.bamsec.com/",
    sponsored: false,
  },
  calcbench: {
    url: "https://www.calcbench.com/",
    sponsored: false,
  },
  govdash: {
    url: "https://www.govdash.com/",
    sponsored: false,
  },
  visiblethread: {
    url: "https://www.visiblethread.com/",
    sponsored: false,
  },
};

document.addEventListener("DOMContentLoaded", function () {
  var nodes = document.querySelectorAll("a[data-ref]");
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var key = el.getAttribute("data-ref");
    var cfg = window.FINSTACK_LINKS[key];
    if (!cfg) continue;
    el.setAttribute("href", cfg.url);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", cfg.sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer");
  }
  // Load lightweight 0-dollar first-party CTR beacon (tracks pageviews & data-ref outbound clicks; auto-skips bots & owner)
  if (!document.querySelector('script[data-project="finstackbench"]')) {
    var b = document.createElement("script");
    b.defer = true;
    b.src = "https://secsheet-api.liujiayi.org/api/t/beacon.js";
    b.setAttribute("data-project", "finstackbench");
    document.head.appendChild(b);
  }
});
