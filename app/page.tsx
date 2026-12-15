import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import ToolCard from "@/components/ToolCard";
import CategoryIcon from "@/components/CategoryIcon";
import { categories } from "@/data/categories";
import { tools, toolsByCategory } from "@/data/tools";
import { comparisons } from "@/data/comparisons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "أدوات الذكاء الاصطناعي بالعربي — دليل مبسّط للمصريين",
  description:
    "دليل عربي لـ20 أداة ذكاء اصطناعي: شات جي بي تي، جيميناي، ميدجورني، فيو وغيرها. اعرف كل أداة بتعمل إيه، سعرها بالجنيه، وهل تشتغل بالعربي كويس.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero__eyebrow">دليل مبسّط · مكتوب بالعربي</span>
          <h1>
            أدوات الذكاء الاصطناعي، <em>من غير لف ودوران</em>
          </h1>
          <p className="lead">
            بنشرح لك أشهر أدوات AI بلغة سهلة: بتعمل إيه، تناسب مين، سعرها كام
            بالجنيه والدولار، وهل تشتغل بالعربي فعلاً. مفيش كلام من نوع
            »ثورة تقنية« — بنقول لك الأداة تنفعك في إيه النهارده، وإزاي تبدأ
            بيها في دقايق.
          </p>
          <div className="btn-row">
            <a href="#tools" className="btn">
              شوف الأدوات
            </a>
            <Link href="/guide" className="btn btn--ghost">
              ابدأ في ساعة
            </Link>
          </div>
          <div className="quick-links" style={{ marginTop: "22px" }}>
            <Link href="/compare/chatgpt-vs-gemini">ChatGPT ولا Gemini؟</Link>
            <span style={{ opacity: 0.3 }}>·</span>
            <Link href="/compare/free-ai-tools-arabic">أدوات مجانية بالعربي</Link>
            <span style={{ opacity: 0.3 }}>·</span>
            <Link href="/tools/nano-banana">تعديل الصور</Link>
          </div>
        </div>
      </section>

      <div id="tools">
        {categories.map((category, index) => {
          const list = toolsByCategory(category.id);
          if (list.length === 0) return null;
          return (
            <div key={category.id}>
              <section className="section">
                <div className="container">
                  <div className="cat-head">
                    <span className="cat-head__icon">
                      <CategoryIcon id={category.id} />
                    </span>
                    <h2>{category.title}</h2>
                  </div>
                  <p style={{ color: "var(--muted)", maxWidth: "62ch" }}>
                    {category.description}
                  </p>
                  <div className="grid-tools">
                    {list.map((tool) => (
                      <ToolCard key={tool.slug} tool={tool} />
                    ))}
                  </div>
                </div>
              </section>
              {index === 2 && <AdSlot variant="middle" />}
            </div>
          );
        })}
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>مقارنات تساعدك تختار</h2>
              <p>بدل ما تجرب كل حاجة، شوف الفرق في جدول واحد وقرار سريع.</p>
            </div>
          </div>
          <div className="grid-compare">
            {comparisons.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="compare-card">
                <span>مقارنة</span>
                <h3>{c.title}</h3>
                <p>{c.intro[0].slice(0, 110)}…</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="cta-band">
          <h2>معندكش وقت تتعلم كل حاجة؟</h2>
          <p>
            خد ساعة واحدة بس، وهتلاقي نفسك بتستخدم الذكاء الاصطناعي في شغلك
            اليومي. الخطة مقسمة بالدقيقة، من غير مصطلحات.
          </p>
          <div className="btn-row">
            <Link href="/guide" className="btn">
              افتح خطة الساعة
            </Link>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="about-snippet">
        <div className="container">
          <div className="prose" style={{ maxWidth: "68ch" }}>
            <h2 id="about-snippet">إزاي بنكتب المحتوى هنا</h2>
            <p>
              كل أداة في الموقع بنجربها بنفسنا قبل ما نكتب عنها، وبنقول الحدود
              الحقيقية للمجاني مش بس المميزات. الأسعار بنراجعها من الصفحات
              الرسمية، وآخر مراجعة كانت في {site.lastPriceCheck}. لو السعر مش
              مؤكد بنكتب »قد يتغير السعر« بدل ما نخترع رقم.
            </p>
            <p>
              الموقع فيه {tools.length} أداة و{comparisons.length} مقارنات،
              والعدد بيكبر. بتقدر تبدأ من{" "}
              <Link href="/guide">دليل الساعة</Link> لو محتاج تعرف تبدأ منين.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
