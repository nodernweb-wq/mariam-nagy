// Shared (client + server): describes every editable field of Mariam's site (colors & fonts excluded on purpose).
// The dashboard UI is generated from it and the server uses it to sanitize whatever is saved.
const T = (k, l, o = {}) => ({ k, l, t: "text", ...o });
const A = (k, l, o = {}) => ({ k, l, t: "area", ...o });
const U = (k, l, o = {}) => ({ k, l, t: "url", ...o });
const M = (k, l, kind = "image", o = {}) => ({ k, l, t: "media", kind, ...o });
const S = (k, l, options, o = {}) => ({ k, l, t: "select", options, ...o });
const G = (k, l, fields) => ({ k, l, t: "group", fields });
const R = (k, l, fields, o = {}) => ({ k, l, t: "array", fields, ...o });
const ID = () => ({ k: "id", t: "id" });

const ICONS_QUICK = [
  ["compass", "بوصلة"],
  ["pen", "قلم"],
  ["doc", "مستند"],
  ["mega", "ميجافون"],
  ["calendar", "تقويم"],
];
const TONE2 = [
  ["brown", "بني"],
  ["wine", "عنابي"],
];
const PAPER = [
  ["white", "أبيض"],
  ["sand", "رملي"],
  ["cream", "كريمي"],
];
const TAPE = [
  ["gold", "ذهبي"],
  ["pink", "وردي"],
];
const LINE = [
  ["wine", "عنابي"],
  ["gold", "ذهبي"],
  ["brown", "بني"],
];
const DOT = [
  ["wine", "عنابي"],
  ["gold", "ذهبي"],
  ["clay", "طين"],
  ["brown", "بني"],
  ["gray", "رمادي"],
];
const CATS = [
  ["strategy", "Strategy"],
  ["calendars", "Calendars"],
  ["scripts", "Scripts"],
  ["campaigns", "Campaigns"],
];
const ICONS_ABOUT = [
  ["target", "هدف"],
  ["layers", "نوع الحملة"],
  ["users", "الجمهور"],
  ["bulb", "الفكرة"],
  ["chess", "الاستراتيجية"],
  ["clapper", "التنفيذ"],
  ["person", "دوري"],
  ["monitor", "المنصات"],
  ["chart", "النتائج"],
];
export const SECTION_LABELS = {
  hero: "الهيرو",
  brands: "البراندات",
  companies: "الشركات (Trusted by)",
  about: "عني",
  certs: "الشهادات",
  work: "الأعمال",
  services: "الخدمات",
  path: "المسار (My Path)",
  proof: "النتائج (Clients & Impact)",
  strategy: "الاستراتيجية",
  writing: "الكتابة والسكريبتات",
  process: "خطوات العمل",
  contact: "التواصل",
};
export const SECTION_IDS = Object.keys(SECTION_LABELS);

export const SCHEMA = [
  {
    k: "SITE",
    l: "بيانات الموقع",
    t: "group",
    fields: [
      T("name", "الاسم"),
      T("role", "الوظيفة"),
      T("title", "عنوان الصفحة (SEO)", { max: 120 }),
      A("description", "وصف الموقع (SEO)", { max: 300 }),
      { k: "keywords", l: "كلمات مفتاحية (افصل بفاصلة)", t: "tags" },
      M("ogImage", "صورة المشاركة (OG)", "image", { maxW: 1200 }),
      T("copyright", "حقوق النشر"),
    ],
  },
  {
    k: "CONTACT",
    l: "واتساب وإيميل",
    t: "group",
    fields: [
      U("whatsapp", "لينك واتساب (مثال https://wa.me/username)"),
      T("email", "الإيميل", { max: 120 }),
      U("drive", "لينك Google Drive"),
    ],
  },
  {
    k: "SOCIALS",
    l: "السوشيال ميديا",
    t: "array",
    max: 10,
    titleKey: "label",
    fields: [
      S("icon", "المنصة / الأيقونة", [
        ["facebook", "فيسبوك"],
        ["instagram", "إنستجرام"],
        ["tiktok", "تيك توك"],
        ["youtube", "يوتيوب"],
        ["x", "X (تويتر)"],
        ["linkedin", "لينكدإن"],
        ["snapchat", "سناب شات"],
        ["link", "لينك عام"],
      ]),
      T("label", "اسم الزر", { max: 24 }),
      M("iconImage", "أيقونة مخصصة (فاضي = الافتراضية)", "image", { maxW: 200 }),
      U("url", "اللينك"),
    ],
  },
  { k: "SECTIONS", l: "ترتيب الأقسام", t: "sections" },
  {
    k: "NAV",
    l: "قائمة التنقل",
    t: "array",
    max: 10,
    titleKey: "label",
    fields: [
      T("label", "الاسم"),
      T("href", "الرابط (مثال #work)", { max: 60 }),
    ],
  },
  {
    k: "HERO",
    l: "الهيرو",
    t: "group",
    fields: [
      M("image", "صورة الهيرو", "image", { maxW: 1400 }),
      T("alt", "وصف الصورة (SEO)"),
      A("title", "العنوان الرئيسي", { max: 160 }),
      A("text", "النص", { max: 300 }),
      G("primary", "الزر الأساسي", [
        T("label", "نص الزر"),
        T("href", "الرابط", { max: 60 }),
      ]),
      G("secondary", "الزر الثانوي (واتساب)", [T("label", "نص الزر")]),
      R(
        "quick",
        "الأيقونات الدائرية",
        [
          T("label", "الاسم"),
          S("icon", "الأيقونة", ICONS_QUICK),
          M("iconImage", "أيقونة مخصصة (فاضي = الافتراضية)", "image", {
            maxW: 200,
          }),
          T("href", "الرابط", { max: 60 }),
        ],
        { fixed: true, titleKey: "label" },
      ),
    ],
  },
  {
    k: "BRANDS",
    l: "البراندات",
    t: "group",
    fields: [
      T("label", "العنوان"),
      M("iconImage", "أيقونة القسم (فاضي = الافتراضية)", "image", { maxW: 200 }),
      R(
        "items",
        "البراندات",
        [T("name", "الاسم"), M("logo", "اللوجو", "image", { maxW: 300 })],
        { max: 60, titleKey: "name" },
      ),
    ],
  },
  {
    k: "COMPANIES",
    l: "الشركات (Selected Clients)",
    t: "group",
    fields: [
      R(
        "groups",
        "الشركات (كل شركة ليها عملاءها، أضف / احذف / رتّب)",
        [
          T(
            "label",
            "العنوان (مثال: Selected Clients at *ReachX*، الكلمة بين نجمتين بتبقى مائلة)",
            { max: 80 },
          ),
          M("iconImage", "أيقونة الشركة (فاضي = الافتراضية)", "image", { maxW: 200 }),
          R(
            "items",
            "لوجوهات العملاء",
            [
              T("name", "اسم العميل"),
              M("logo", "اللوجو", "image", { maxW: 300 }),
            ],
            { max: 60, titleKey: "name" },
          ),
        ],
        { max: 10, titleKey: "label" },
      ),
    ],
  },
  {
    k: "ABOUT",
    l: "عني",
    t: "group",
    fields: [
      T("title", "العنوان"),
      M("image", "الصورة", "image", { maxW: 600 }),
      T("alt", "وصف الصورة"),
      A("text", "النص", { max: 800 }),
      A("quote", "الاقتباس", { max: 300 }),
      R(
        "stats",
        "الأرقام (3)",
        [
          T("value", "الرقم", { max: 12 }),
          T("label", "الوصف"),
          S("tone", "اللون", TONE2),
        ],
        { fixed: true, titleKey: "label" },
      ),
    ],
  },
  {
    k: "CERTS",
    l: "الشهادات",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      A("text", "الجملة تحت العنوان", { max: 200 }),
      T("button", "نص الزر", { max: 30 }),
      R(
        "items",
        "الشهادات (أضف / احذف / رتّب)",
        [
          M("image", "صورة الشهادة", "image", { maxW: 1400 }),
          T("alt", "وصف الشهادة (SEO)", { max: 120 }),
          U("href", "لينك الشهادة الأصلية (فاضي = الزر مخفي)"),
        ],
        { max: 6, titleKey: "alt" },
      ),
    ],
  },
  {
    k: "WORK",
    l: "الأعمال",
    t: "group",
    fields: [
      T("title", "العنوان"),
      T("hint", "الجملة المكتوبة بخط اليد"),
      {
        k: "initial",
        l: "عدد الأعمال قبل Show more",
        t: "number",
        min: 2,
        max: 24,
      },
      T("more", "نص Show more", { max: 20 }),
      T("less", "نص Show less", { max: 20 }),
      T("aboutBtn", "نص زر About", { max: 30 }),
      T("aboutEyebrow", "العنوان الصغير في صفحة التفاصيل", { max: 40 }),
      T("aboutTitle", "عنوان صفحة التفاصيل", { max: 40 }),
      T("allLabel", "اسم الفلتر الأول (All)", { max: 20 }),
      R(
        "filters",
        "التصنيفات الرئيسية (أضف / احذف / رتّب)",
        [
          ID(),
          T("label", "اسم التصنيف", { max: 24 }),
          R(
            "subs",
            "التصنيفات الفرعية (تظهر تحت الرئيسي لما يتضغط)",
            [ID(), T("label", "اسم التصنيف الفرعي", { max: 24 })],
            { max: 12, titleKey: "label" },
          ),
        ],
        { max: 10, titleKey: "label" },
      ),
      R(
        "items",
        "الأعمال",
        [
          ID(),
          S("type", "نوع العمل", [
            ["image", "صورة"],
            ["video", "فيديو"],
          ]),
          M("cover", "الصورة (أو غلاف الفيديو)", "image", {
            maxW: 900,
            ratio: "ratio",
          }),
          M("video", "الفيديو (حتى 100MB، الغلاف بيتلقط تلقائياً)", "video", {
            cover: "cover",
            showIf: ["type", "video"],
          }),
          { k: "cat", l: "التصنيف", t: "cat" },
          { k: "sub", l: "التصنيف الفرعي (اختياري)", t: "sub" },
          T("label", "الكلمة الصغيرة (اختياري)", { max: 24 }),
          T("title", "العنوان (اختياري، لو فاضي مش بيظهر)"),
          A("text", "الوصف (اختياري)", { max: 300 }),
          T("ratio", "الأبعاد (مثال 9:16 أو 1080x1920، فاضي = تلقائي)", {
            max: 16,
          }),
          U("href", "لينك خارجي (اختياري)"),
          R(
            "details",
            "تفاصيل العمل (صفحة About، فاضي = الزر مخفي)",
            [
              S("icon", "الأيقونة", ICONS_ABOUT),
              M("iconImage", "أيقونة مخصصة (فاضي = الافتراضية)", "image", { maxW: 200 }),
              T("label", "العنوان (مثال: Campaign Objective)", { max: 40 }),
              A("value", "القيمة (كل سطر جديد = نقطة، سطر واحد = فقرة)", {
                max: 600,
              }),
            ],
            { max: 12, titleKey: "label" },
          ),
        ],
        { max: 40, titleKey: "title" },
      ),
    ],
  },
  {
    k: "SERVICES",
    l: "الخدمات",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      A("text", "النص"),
      R(
        "items",
        "الخدمات (الأفضل 6)",
        [
          T("title", "العنوان"),
          S("paper", "لون الورقة", PAPER),
          S("tape", "لون الشريط", TAPE),
        ],
        { max: 12, titleKey: "title" },
      ),
    ],
  },
  {
    k: "PATH",
    l: "المسار",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      T("current", "كلمة الوظيفة الحالية"),
      { k: "items", l: "المراحل (الأخيرة = الحالية)", t: "tags" },
    ],
  },
  {
    k: "PROOF",
    l: "النتائج",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      T("stamp", "الختم"),
      T("sub", "الجملة بخط اليد"),
      R(
        "tabs",
        "المنصات",
        [
          ID(),
          T("label", "الاسم"),
          R(
            "stats",
            "الأرقام (3)",
            [
              T("value", "الرقم", { max: 12 }),
              T("unit", "الوحدة"),
              T("note", "ملاحظة"),
            ],
            { fixed: true, titleKey: "value" },
          ),
          R(
            "shots",
            "صور السكرين شوت (3)",
            [
              M("image", "الصورة", "image", { maxW: 900 }),
              T("alt", "وصف الصورة (SEO)"),
            ],
            { fixed: true, titleKey: "alt" },
          ),
        ],
        { fixed: true, titleKey: "label" },
      ),
    ],
  },
  {
    k: "STRATEGY",
    l: "الاستراتيجية",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      G("plan", "كارت الخطة", [
        T("title", "العنوان"),
        T("status", "الحالة (DRAFT)", { max: 16 }),
        R("rows", "الصفوف", [T("k", "العنوان", { max: 20 }), T("v", "النص")], {
          fixed: true,
          titleKey: "k",
        }),
      ]),
      R(
        "week",
        "الأسبوع",
        [
          T("day", "اليوم", { max: 4 }),
          T("label", "النوع", { max: 12 }),
          S("dot", "لون النقطة", DOT),
        ],
        { fixed: true, titleKey: "day" },
      ),
    ],
  },
  {
    k: "WRITING",
    l: "الكتابة والسكريبتات",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      G("script", "كارت السكريبت", [
        T("label", "العنوان"),
        R(
          "lines",
          "السطور",
          [
            T("time", "الوقت", { max: 16 }),
            T("kind", "النوع (HOOK)", { max: 12 }),
            T("text", "النص"),
            S("tone", "اللون", LINE),
          ],
          { max: 6, titleKey: "kind" },
        ),
      ]),
      G("caption", "كارت الكابشن", [T("badge", "الشارة"), A("text", "النص")]),
      R("points", "النقاط", [T("left", "النص"), T("right", "الكلمة اليمين")], {
        max: 8,
        titleKey: "left",
      }),
    ],
  },
  {
    k: "PROCESS",
    l: "خطوات العمل",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      R("steps", "الخطوات", [T("lead", "العنوان"), T("text", "الوصف")], {
        max: 8,
        titleKey: "lead",
      }),
    ],
  },
  {
    k: "CTA",
    l: "قسم التواصل",
    t: "group",
    fields: [
      T("eyebrow", "العنوان الصغير"),
      T("title", "العنوان"),
      A("text", "النص"),
      T("whatsapp", "زر واتساب"),
      T("drive", "زر Drive"),
    ],
  },
  {
    k: "ROBOT",
    l: "الروبوت المساعد",
    t: "group",
    fields: [
      T("bubble", "السؤال اللي بيظهر (فاضي = بدون فقاعة)", { max: 60 }),
      T("hint", "الجملة الصغيرة (مثال tap me!)", { max: 24 }),
      T("title", "عنوان النافذة", { max: 60 }),
      M("image", "صورة الروبوت (فاضي = الشكل الافتراضي)", "image", {
        maxW: 300,
      }),
      R(
        "items",
        "الأقسام في النافذة (فاضي = الروبوت يختفي)",
        [
          T("label", "الاسم", { max: 30 }),
          T("text", "وصف قصير", { max: 60 }),
          T("href", "الرابط (مثال #work)", { max: 60 }),
        ],
        { max: 8, titleKey: "label" },
      ),
    ],
  },
    { k: "ICONS", l: "أيقونات الموقع", t: "group", fields: [
    M("whatsapp", "أيقونة واتساب (زر التواصل)", "image", { maxW: 200 }),
    M("mail", "أيقونة الإيميل", "image", { maxW: 200 }),
    M("drive", "أيقونة Google Drive", "image", { maxW: 200 }),
    M("arrow", "أيقونة السهم (الأزرار والروبوت)", "image", { maxW: 200 }),
    M("menu", "أيقونة القائمة (الموبايل)", "image", { maxW: 200 }),
    M("close", "أيقونة الإغلاق", "image", { maxW: 200 }),
    M("play", "أيقونة تشغيل الفيديو", "image", { maxW: 200 }),
  ] },
  { k: "FOOTER", l: "الفوتر", t: "group", fields: [T("text", "النص")] },
];
const ctrl = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const str = (v, max, d = "") =>
  typeof v === "string" ? v.replace(ctrl, "").slice(0, max) : d;
const rid = () => "i" + Math.random().toString(36).slice(2, 9);
const safeLink = (v) =>
  v === "" ||
  (/^(\/|#|https:\/\/|http:\/\/)/.test(v) &&
    !v.startsWith("//") &&
    !/\s/.test(v));

export function clean(f, v, d, ctx = {}) {
  switch (f.t) {
    case "text": {
      const s = str(v, f.max || 200, d).trim();
      return f.digits ? s.replace(/\D/g, "") : s;
    }
    case "area":
      return str(v, f.max || 1000, d).trim();
    case "id":
      return typeof v === "string" && /^[a-z0-9_-]{1,24}$/.test(v)
        ? v
        : d || rid();
    case "url": {
      let s = str(v, 500, d).trim();
      if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s))
        s = "https://" + s;
      return safeLink(s) ? s : d || "";
    }
    case "media": {
      const s = str(v, 600, d).trim();
      const ok =
        s === "" ||
        (s.startsWith("/") && !s.startsWith("//") && !/\s\s/.test(s)) ||
        (ctx.mediaBase && s.startsWith(ctx.mediaBase + "/"));
      return ok ? s : d || "";
    }
    case "select":
      return f.options.some(([o]) => o === v) ? v : (d ?? f.options[0][0]);
    case "number": {
      const n = Math.round(Number(v));
      return Number.isFinite(n)
        ? Math.min(f.max ?? 1e6, Math.max(f.min ?? 0, n))
        : (d ?? f.min ?? 0);
    }
    case "cat":
    case "sub":
      return typeof v === "string" && /^[a-z0-9_-]{1,24}$/.test(v)
        ? v
        : d || "";
    case "bool":
      return !!v;
    case "tags":
      return Array.isArray(v)
        ? v
            .map((x) => str(x, 60).trim())
            .filter(Boolean)
            .slice(0, 20)
        : d || [];
    case "group": {
      const o = { ...(d || {}) };
      for (const s of f.fields) o[s.k] = clean(s, v?.[s.k], d?.[s.k], ctx);
      return o;
    }
    case "array": {
      if (!Array.isArray(v)) return d || [];
      const build = (it, base) => {
        const o = { ...(base || {}) };
        for (const s of f.fields)
          o[s.k] = clean(s, it?.[s.k], base?.[s.k], ctx);
        return o;
      };
      if (f.fixed && d) return d.map((base, i) => build(v[i], base));
      return v.slice(0, f.max || 60).map((it) => build(it, undefined));
    }
    case "sections": {
      const seen = new Set();
      const out = [];
      for (const s of Array.isArray(v) ? v : [])
        if (SECTION_IDS.includes(s?.id) && !seen.has(s.id)) {
          seen.add(s.id);
          out.push({ id: s.id, on: !!s.on });
        }
      // a section missing from saved data is inserted right after the section that precedes it by default (not at the end of the page)
      SECTION_IDS.forEach((id, n) => {
        if (seen.has(id)) return;
        let at = 0;
        for (let p = n - 1; p >= 0; p--) {
          const idx = out.findIndex((s) => s.id === SECTION_IDS[p]);
          if (idx >= 0) {
            at = idx + 1;
            break;
          }
        }
        out.splice(at, 0, { id, on: true });
        seen.add(id);
      });
      return out;
    }
    default:
      return d;
  }
}

export function sanitizeContent(input, defaults, mediaBase = "") {
  const out = { ...defaults };
  if (input && typeof input === "object")
    for (const f of SCHEMA)
      if (f.k in input)
        out[f.k] = clean(f, input[f.k], defaults[f.k], { mediaBase });
  out.SITE = { ...out.SITE, url: defaults.SITE.url };
  return out;
}

export function blank(fields) {
  const o = {};
  for (const f of fields) {
    o[f.k] =
      f.t === "select"
        ? f.options[0][0]
        : f.t === "group"
          ? blank(f.fields)
          : f.t === "array" || f.t === "tags"
            ? []
            : f.t === "number"
              ? (f.min ?? 0)
              : f.t === "id"
                ? rid()
                : "";
  }
  return o;
}
