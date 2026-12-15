import Link from "next/link";
import { site, nav } from "@/data/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} — الصفحة الرئيسية`}>
          <span className="brand__mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand__text">
            <strong>{site.name}</strong>
            <small>دليل مبسّط بالعربي</small>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="التنقل الرئيسي">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <details className="nav-mobile">
          <summary aria-label="افتح القائمة">
            <span className="nav-mobile__bars" aria-hidden="true">
              <i />
              <i />
            </span>
            القائمة
          </summary>
          <div className="nav-mobile__panel">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/compare/chatgpt-vs-gemini">المقارنات</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
