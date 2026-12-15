import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — دليل أدوات الذكاء الاصطناعي بالعربي`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "أدوات الذكاء الاصطناعي",
    "AI بالعربي",
    "شات جي بي تي",
    "جيميناي",
    "أدوات مجانية",
    "الذكاء الاصطناعي في مصر",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: site.name,
    title: `${site.name} — دليل أدوات الذكاء الاصطناعي بالعربي`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — دليل أدوات الذكاء الاصطناعي بالعربي`,
    description: site.description,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: {
    google: "-aSzakqlARxJVyJJApJHE4ZryjUBednxMHM5ZlWzUS8",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1322",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <a href="#main" className="skip-link">
          انتقل للمحتوى
        </a>
        <Header />
        <AdSlot variant="top" />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
