import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "ابعت ملاحظة أو تصحيح سعر أو اقتراح أداة جديدة. إيميل التواصل وطريقة الرد على الرسائل.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article>
      <div className="container page-head">
        <nav className="breadcrumbs" aria-label="مسار التصفح">
          <Link href="/">الرئيسية</Link>
          <span className="sep">/</span>
          <span style={{ color: "var(--text)" }}>تواصل معنا</span>
        </nav>
        <h1>تواصل معنا</h1>
        <p className="lead" style={{ marginTop: "14px" }}>
          الموقع بيديره شخص واحد، فالرد ممكن يتأخر يوم أو اتنين — لكن كل رسالة
          بتتقري.
        </p>
      </div>

      <div className="container">
        <div className="meta-grid content-block" style={{ marginTop: 0 }}>
          <div className="info-box">
            <h3>الإيميل</h3>
            <p>
              <a href={`mailto:${site.email}`} className="latin" style={{ color: "var(--amber)" }}>
                {site.email}
              </a>
            </p>
          </div>
          <div className="info-box">
            <h3>وقت الرد</h3>
            <p>عادةً خلال يومين عمل. لو الرسالة عن خطأ في سعر، بنراجعها بسرعة.</p>
          </div>
        </div>

        <div className="prose content-block">
          <h2>إيه اللي ينفع تبعته</h2>
          <ul>
            <li>
              <strong>تصحيح سعر أو حد مجاني:</strong> ابعت لينك الصفحة الرسمية
              اللي فيه السعر الجديد، وهنعدل الصفحة.
            </li>
            <li>
              <strong>اقتراح أداة:</strong> اكتب اسم الأداة، رابطها، وبتستخدمها
              في إيه. مش كل اقتراح هيتنشر، بس كلهم بيتقروا.
            </li>
            <li>
              <strong>استفسار عن إعلان:</strong> اكتب »إعلانات« في عنوان
              الرسالة.
            </li>
            <li>
              <strong>مشكلة في الموقع:</strong> ابعت لينك الصفحة ونوع الموبايل
              أو المتصفح، وهنصلحها.
            </li>
          </ul>

          <h2>اللي مش بنقدر نعمله</h2>
          <p>
            مش بنقدم دعم فني لأي أداة، ومش بنقدر نسترجع لك حساب أو فلوس دفعتهم
            لشركة تانية. للأسئلة دي تواصل مع الدعم الرسمي للأداة نفسها. كمان
            مش بنقبل محتوى مدفوع مخفي؛ لو حصل تعاون في المستقبل هيتكتب واضح.
          </p>
        </div>

        <AdSlot variant="middle" />

        <div className="cta-band">
          <h2>مستعجل ومحتاج تبدأ دلوقتي؟</h2>
          <p>
            يمكن دليل الساعة يجاوب على معظم أسئلتك من غير ما تنتظر رد.
          </p>
          <div className="btn-row">
            <Link href="/guide" className="btn">
              افتح دليل الساعة
            </Link>
            <Link href="/" className="btn btn--ghost">
              كل الأدوات
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
