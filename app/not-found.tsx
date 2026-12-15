import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container page-head" style={{ paddingBlock: "80px" }}>
      <h1>الصفحة مش موجودة</h1>
      <p className="lead" style={{ marginTop: "12px" }}>
        يمكن اللينك قديم أو فيه حرف غلط. ارجع للرئيسية وشوف الأدوات من هناك.
      </p>
      <div className="btn-row">
        <Link href="/" className="btn">
          الرئيسية
        </Link>
        <Link href="/guide" className="btn btn--ghost">
          ابدأ في ساعة
        </Link>
      </div>
    </div>
  );
}
