import Link from "next/link";
import { site } from "@/data/site";
import { comparisons } from "@/data/comparisons";
import { tools } from "@/data/tools";

export default function Footer() {
  const featured = tools.slice(0, 6);
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p className="footer-note">
            بنشرح أدوات الذكاء الاصطناعي بعربي بسيط، عشان تعرف تستخدمها في شغلك
            ودراستك من غير ما تضيع وقت في تجربة كل حاجة.
          </p>
        </div>

        <div>
          <p className="footer-title">أدوات مشهورة</p>
          <ul className="footer-list">
            {featured.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/tools/${tool.slug}`}>{tool.nameAr}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-title">مقارنات</p>
          <ul className="footer-list">
            {comparisons.map((c) => (
              <li key={c.slug}>
                <Link href={`/compare/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-title">الموقع</p>
          <ul className="footer-list">
            <li>
              <Link href="/guide">ابدأ مع AI في ساعة</Link>
            </li>
            <li>
              <Link href="/about">عن الموقع</Link>
            </li>
            <li>
              <Link href="/contact">تواصل معنا</Link>
            </li>
            <li>
              <Link href="/privacy">سياسة الخصوصية</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. كل الحقوق محفوظة.
        </p>
        <p className="footer-small">
          الأسعار المذكورة اتفحصت في {site.lastPriceCheck} وقد تتغير. سعر
          الجنيه تقديري حسب سعر الصرف، والجهة اللي بتدفع من خلالها ممكن تحسب
          سعر مختلف.
        </p>
      </div>
    </footer>
  );
}
