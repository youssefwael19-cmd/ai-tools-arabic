// بيانات الموقع الأساسية.
// غيّر الإيميل والدومين هنا لو احتجت، ومش هتحتاج تلمس أي ملف تاني.

export const site = {
  name: "أدوات AI بالعربي",
  shortName: "أدوات AI",
  tagline: "دليل عربي مبسّط لأدوات الذكاء الاصطناعي",
  description:
    "دليل بالعربي لأفضل أدوات الذكاء الاصطناعي: بتعمل إيه، يناسبك إزاي، سعرها بكام بالجنيه والدولار، وهل تشتغل بالعربي كويس. مكتوب للمصريين والعرب اللي عايزين يستخدموا AI في الشغل والدراسة والكسب.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ai-tools-arabic.vercel.app",
  email: "youssefwael19@gmail.com",
  author: "يوسف",
  lastPriceCheck: "ديسمبر 2026",
};

export const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/guide", label: "ابدأ في ساعة" },
  { href: "/about", label: "عن الموقع" },
  { href: "/contact", label: "تواصل معنا" },
];
