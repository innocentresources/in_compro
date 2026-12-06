import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RevealInit from "@/components/RevealInit";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <RevealInit />
      {/* Vercel Web Analytics (cookieless). Public pages only, not admin. */}
      <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
    </>
  );
}
