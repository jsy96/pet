const FALLBACK_FEED = {
  updatedAt: "2026-07-03T00:00:00+08:00",
  generatedBy: "api-fallback",
  sections: [
    {
      id: "wuhan",
      number: "01",
      title: "武汉最新活动集锦",
      layout: "list",
      items: [
        {
          title: "武汉滨江天街宠物派对月",
          date: "2026-06-26 至 2026-06-28",
          status: "已发生",
          source: "武汉市商务局",
          url: "https://sw.wuhan.gov.cn/xwdt/gzdt/202606/t20260625_2781230.shtml",
          summary: "宠物世界杯、萌宠市集、造星屋；Petstar 造星屋持续至 2026-07-31。"
        },
        {
          title: "鸿威·世界宠物博览会武汉展",
          date: "2026-07-17 至 2026-07-19",
          status: "即将开始",
          source: "世界宠物博览会",
          url: "https://www.worldpetfair.com/",
          summary: "武汉国际会展中心，世宠会十城巡展武汉站。"
        },
        {
          title: "武汉宠博会门票与展会信息",
          date: "2026-07-17 至 2026-07-19",
          status: "即将开始",
          source: "聚展",
          url: "https://www.jufair.com/exhibition/9392.html",
          summary: "武汉国际会展中心，票务、展馆、展商和观众规模信息。"
        }
      ]
    },
    {
      id: "forecast",
      number: "02",
      title: "下月预报",
      layout: "list",
      items: [
        {
          title: "第 28 届亚洲宠物展 PFA2026",
          date: "2026-08-19 至 2026-08-23",
          status: "下月预报",
          source: "亚洲宠物展",
          url: "https://www.petfairasia.com/",
          summary: "上海新国际博览中心，官方公布 32 万㎡、2600+ 展商。"
        },
        {
          title: "亚洲宠物供应链展",
          date: "2026-08-19 至 2026-08-21",
          status: "下月预报",
          source: "亚洲宠物展",
          url: "https://www.petfairasia.com/exhibition/",
          summary: "上海新国际博览中心，与亚宠展同期。"
        },
        {
          title: "越南国际宠物博览会暨宠物节",
          date: "2026-08-28 至 2026-08-30",
          status: "下月预报",
          source: "InterPetFest",
          url: "https://interpetfest.com/zh/",
          summary: "胡志明市 SECC，适合关注海外宠物展趋势。"
        }
      ]
    },
    {
      id: "news",
      number: "03",
      title: "宠物友好相关新闻",
      layout: "list",
      items: [
        {
          title: "江城“它经济”升温",
          date: "2026-04-20",
          status: "新闻",
          source: "武汉市商务局",
          url: "https://sw.wuhan.gov.cn/xwdt/gzdt/202604/t20260420_2754785.shtml",
          summary: "武汉商务观察商业体如何打造宠物友好新范式。"
        },
        {
          title: "武汉商圈广场 next level",
          date: "2026-04-27",
          status: "新闻",
          source: "武汉市商务局",
          url: "https://sw.wuhan.gov.cn/xwdt/gzdt/202604/t20260427_2757438.shtml",
          summary: "武昌万象城宠物友好、滨江天街旷野公园等城市消费场景。"
        },
        {
          title: "“宠物友好”餐厅，两边不讨好",
          date: "2026-05-29",
          status: "新闻",
          source: "新华网",
          url: "https://www.news.cn/food/20260529/7317dcff712642e9a63813374aab5b3b/c.html",
          summary: "关注宠物友好餐饮的经营机会与规则冲突。"
        }
      ]
    },
    {
      id: "community",
      number: "04",
      title: "同城活动与豆瓣小组",
      layout: "links",
      items: [
        { title: "豆瓣同城武汉近期活动", url: "https://www.douban.com/location/wuhan/events/future-all" },
        { title: "武汉流浪宠物救助站", url: "https://m.douban.com/group/330833/" },
        { title: "豆瓣猫小组", url: "https://m.douban.com/group/634017/" },
        { title: "豆瓣狗组", url: "https://m.douban.com/group/716166/" },
        { title: "宠物领养小组", url: "https://m.douban.com/group/moeo/" },
        { title: "科学养猫研究会", url: "https://m.douban.com/group/678571/" },
        { title: "爱猫生活小组", url: "https://m.douban.com/group/656297/" },
        { title: "狗小组", url: "https://m.douban.com/group/41979/" }
      ]
    },
    {
      id: "booking",
      number: "05",
      title: "到店预约与服务入口",
      layout: "booking",
      items: [
        { title: "武汉希望动物医院", url: "https://whvet.cn/", summary: "官网与电话咨询" },
        { title: "武汉联合动物医院", url: "https://www.whunitedvet.com/", summary: "12 家分院信息" },
        { title: "犬证办理指引", url: "https://www.whvet.cn/ylfw_qzbl.html", summary: "武汉治安预约登记流程" },
        { title: "武汉兽医在线预约", url: "https://wh.csmz.com/shouyi/", summary: "门诊预约聚合页" },
        { title: "武汉宠物医院地图", url: "https://map.baidu.com/place/wuhan/6/32_4", summary: "百度地图检索" },
        { title: "武汉宠物寄养地图", url: "https://map.baidu.com/place/wuhan_1294/6/29", summary: "寄养门店检索" }
      ]
    }
  ]
};

const SOURCES = [
  {
    id: "wuhan-commerce",
    source: "武汉市商务局",
    section: "news",
    url: "https://sw.wuhan.gov.cn/xwdt/gzdt/",
    baseUrl: "https://sw.wuhan.gov.cn"
  },
  {
    id: "wuhan-gov",
    source: "武汉市人民政府",
    section: "news",
    url: "https://www.wuhan.gov.cn/zwgk/tzgg/",
    baseUrl: "https://www.wuhan.gov.cn"
  },
  {
    id: "petfair-asia",
    source: "亚洲宠物展",
    section: "forecast",
    url: "https://www.petfairasia.com/",
    baseUrl: "https://www.petfairasia.com"
  },
  {
    id: "world-pet-fair",
    source: "世界宠物博览会",
    section: "wuhan",
    url: "https://www.worldpetfair.com/",
    baseUrl: "https://www.worldpetfair.com"
  }
];

const KEYWORDS = ["宠物", "宠物友好", "萌宠", "它经济", "猫", "狗", "犬", "宠物展", "领养", "动物医院"];

function decodeHtml(value = "") {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripTags(value = "") {
  return decodeHtml(value.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function absoluteUrl(href, baseUrl) {
  try {
    return new URL(href, baseUrl).toString();
  } catch {
    return null;
  }
}

function extractDate(text = "", url = "") {
  const combined = `${text} ${url}`;
  const direct = combined.match(/20\d{2}[-/.年]\d{1,2}[-/.月]\d{1,2}/);
  if (!direct) return "";
  return direct[0].replace(/[年月/.]/g, "-").replace(/日/g, "");
}

function classifyStatus(dateText, section) {
  if (section === "forecast") return "预报";
  if (!dateText) return section === "news" ? "新闻" : "更新";
  const firstDate = dateText.slice(0, 10);
  const time = Date.parse(firstDate);
  if (Number.isNaN(time)) return section === "news" ? "新闻" : "更新";
  const now = Date.now();
  if (time > now) return "即将开始";
  return section === "news" ? "新闻" : "已发布";
}

function extractLinks(html, source) {
  const items = [];
  const seen = new Set();
  const linkPattern = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = linkPattern.exec(html)) && items.length < 30) {
    const href = match[1];
    const text = stripTags(match[2]);
    if (!text || text.length < 4) continue;
    const haystack = `${text} ${href}`;
    if (!KEYWORDS.some((keyword) => haystack.includes(keyword))) continue;
    const url = absoluteUrl(href, source.baseUrl);
    if (!url || seen.has(url)) continue;
    seen.add(url);
    const date = extractDate(text, url);
    items.push({
      title: text.slice(0, 42),
      date,
      status: classifyStatus(date, source.section),
      source: source.source,
      url,
      summary: text.length > 42 ? text.slice(0, 84) : `来自${source.source}的宠物相关动态。`
    });
  }
  return items;
}

async function fetchSource(source) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(source.url, {
      signal: controller.signal,
      headers: {
        "user-agent": "Mozilla/5.0 PetFriendlyMapBot/1.0",
        "accept": "text/html,application/xhtml+xml"
      }
    });
    if (!response.ok) return [];
    const html = await response.text();
    return extractLinks(html, source);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

function mergeItems(sectionId, dynamicItems) {
  const fallbackSection = FALLBACK_FEED.sections.find((section) => section.id === sectionId);
  const merged = [];
  const seen = new Set();
  for (const item of [...dynamicItems, ...(fallbackSection?.items || [])]) {
    const key = item.url || item.title;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }
  return merged.slice(0, sectionId === "news" ? 8 : 6);
}

async function buildFeed() {
  const fetched = await Promise.all(SOURCES.map(fetchSource));
  const bySection = fetched.flat().reduce((acc, item) => {
    const source = SOURCES.find((entry) => entry.source === item.source);
    const sectionId = source?.section || "news";
    acc[sectionId] ||= [];
    acc[sectionId].push(item);
    return acc;
  }, {});

  return {
    updatedAt: new Date().toISOString(),
    generatedBy: "vercel-api-live",
    sections: FALLBACK_FEED.sections.map((section) => {
      if (["community", "booking"].includes(section.id)) return section;
      return {
        ...section,
        items: mergeItems(section.id, bySection[section.id] || [])
      };
    })
  };
}

export default async function handler(req, res) {
  const feed = await buildFeed();
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "s-maxage=1800, stale-while-revalidate=43200");
  res.status(200).json(feed);
}
