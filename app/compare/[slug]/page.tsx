import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import ComparisonTable from "@/components/ComparisonTable";
import ToolCard from "@/components/ToolCard";
import { comparisons, getComparison } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { site } from "@/data/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) return {};
  return {
    title: comparison.metaTitle,
    description: comparison.description,
    alternates: { canonical: `/compare/${comparison.slug}` },
    openGraph: {
      title: comparison.metaTitle,
      description: comparison.description,
      url: `/compare/${comparison.slug}`,
    },
  };
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) notFound();

  const relatedTools = comparison.tools
    .map((slugName) => getTool(slugName))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  return (
    <article>
      <div className="container page-head">
        <nav className="breadcrumbs" aria-label="مسار التصفح">
          <Link href="/">الرئيسية</Link>
          <span className="sep">/</span>
          <span>مقارنات</span>
          <span className="sep">/</span>
          <span style={{ color: "var(--text)" }}>{comparison.title}</span>
        </nav>
        <h1>{comparison.title}</h1>
        <p className="tool-tagline">{comparison.description}</p>
      </div>

      <div className="container">
        <div className="content-block" style={{ marginTop: 0 }}>
          {comparison.intro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="content-block">
          <h2>الجدول</h2>
          <ComparisonTable comparison={comparison} />
        </div>

        <AdSlot variant="middle" />

        {comparison.analysis.map((block) => (
          <div className="content-block" key={block.title}>
            <h2>{block.title}</h2>
            {block.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ))}

        <div className="content-block">
          <div className="callout">
            <p>
              <strong>الخلاصة:</strong> {comparison.verdict}
            </p>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "10px" }}>
              الأسعار المذكورة اتفحصت في {site.lastPriceCheck} وقد تتغير. راجع
              الصفحة الرسمية قبل الاشتراك.
            </p>
          </div>
        </div>

        <div className="content-block">
          <h2>صفحات الأدوات</h2>
          <div className="grid-tools">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>

        <div className="content-block">
          <div className="related">
            {comparisons
              .filter((c) => c.slug !== comparison.slug)
              .map((c) => (
                <Link key={c.slug} href={`/compare/${c.slug}`}>
                  {c.title}
                </Link>
              ))}
            <Link href="/guide">ابدأ في ساعة</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
