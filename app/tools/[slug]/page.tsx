import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import { getTool, tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { comparisons } from "@/data/comparisons";
import { site } from "@/data/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  const title = `${tool.nameAr} (${tool.nameEn}): إيه هي وسعرها بالعربي`;
  return {
    title,
    description: `${tool.tagline}. ${tool.summary.slice(0, 140)}`,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: { title, description: tool.summary, url: `/tools/${tool.slug}` },
  };
}

export default async function ToolPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const category = categories.find((c) => c.id === tool.category);
  const relatedComparisons = comparisons.filter((c) => c.tools.includes(tool.slug));

  return (
    <article>
      <div className="container page-head">
        <nav className="breadcrumbs" aria-label="مسار التصفح">
          <Link href="/">الرئيسية</Link>
          <span className="sep">/</span>
          <span>{category?.title}</span>
          <span className="sep">/</span>
          <span style={{ color: "var(--text)" }}>{tool.nameAr}</span>
        </nav>

        <div className="tool-title">
          <h1>{tool.nameAr}</h1>
          <span className="latin">{tool.nameEn}</span>
        </div>
        <p className="tool-tagline">{tool.tagline}</p>

        <div className="pill-row">
          <span className="pill pill--amber">{category?.title}</span>
          <span className="pill">العربي: {tool.arabicLevel}</span>
          <span className="pill">
            {tool.freePlan.startsWith("مفيش") || tool.freePlan.startsWith("مش")
              ? "بدون نسخة مجانية"
              : "فيه نسخة مجانية"}
          </span>
        </div>
      </div>

      <div className="container">
        <div className="content-block">
          <p style={{ fontSize: "1.05rem" }}>{tool.summary}</p>
        </div>

        <div className="meta-grid content-block">
          <div className="info-box">
            <h3>تناسب مين</h3>
            <p>{tool.suits}</p>
          </div>
          <div className="info-box">
            <h3>هل تشتغل بالعربي؟</h3>
            <p>
              <strong style={{ color: "var(--amber-soft)" }}>{tool.arabicLevel}</strong> —{" "}
              {tool.arabicNote}
            </p>
          </div>
        </div>

        <div className="content-block">
          <h2>السعر والنسخة المجانية</h2>
          <div className="price-box">
            <div className="price-grid">
              <div className="price-item">
                <h3>النسخة المجانية</h3>
                <p>{tool.freePlan}</p>
              </div>
              <div className="price-item">
                <h3>السعر بالدولار</h3>
                <p className="latin" style={{ textAlign: "right" }}>
                  {tool.priceUsd}
                </p>
              </div>
              <div className="price-item">
                <h3>السعر بالجنيه (تقريبي)</h3>
                <p>{tool.priceEgp}</p>
              </div>
            </div>
            <p className="price-note">
              {tool.priceNote ? `${tool.priceNote} ` : ""}سعر الجنيه تقديري بسعر
              الصرف وقت المراجعة ({site.lastPriceCheck})، والدفع من البنك أو
              جوجل بلاي ممكن يفرق شوية.
            </p>
          </div>
        </div>

        <AdSlot variant="middle" />

        <div className="content-block">
          <h2>إزاي تعمل حساب</h2>
          <ol className="steps">
            {tool.signup.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="content-block">
          <h2>استخدامات عملية</h2>
          <div className="grid-uses">
            {tool.uses.map((use) => (
              <div className="use-card" key={use.title}>
                <h3>{use.title}</h3>
                <p>{use.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="content-block">
          <div className="callout">
            <p>
              <strong>قبل ما تدفع:</strong> استخدم النسخة المجانية أسبوع كامل
              وجرب المهام اللي بتشتغلها فعلاً. لو وصلت للحدود كل يوم، ساعتها
              الاشتراك هيوفر عليك وقت حقيقي. الموقع الرسمي للأداة:{" "}
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="latin"
                style={{ color: "var(--amber)" }}
              >
                {tool.nameEn}
              </a>
            </p>
          </div>
        </div>

        {relatedComparisons.length > 0 && (
          <div className="content-block">
            <h2>مقارنات فيها {tool.nameAr}</h2>
            <div className="related">
              {relatedComparisons.map((c) => (
                <Link key={c.slug} href={`/compare/${c.slug}`}>
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="content-block" style={{ paddingBottom: "10px" }}>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <Link href="/" className="btn btn--ghost">
              كل الأدوات
            </Link>
            <Link href="/guide" className="btn">
              ابدأ في ساعة
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
