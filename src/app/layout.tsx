import type { Metadata } from "next";
import { Inter_Tight, Poppins } from "next/font/google";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/site/footer";
import { site } from "@/lib/site";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  // Hapus setelah data mock di site.ts dan content/home.ts diganti dan klaim di CEK.md diperiksa.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${interTight.variable} ${poppins.variable} antialiased`}
    >
      <body className="overflow-x-clip font-sans">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
