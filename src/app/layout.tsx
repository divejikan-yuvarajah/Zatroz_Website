import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteJsonLd } from "@/components/seo/site-json-ld";
import { AppChrome } from "@/components/layout/app-chrome";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { buildRootMetadata } from "@/server/seo/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono-code",
});

export const metadata = buildRootMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-brand-soft selection:text-ink">
        <SiteJsonLd />
        <AppChrome
          marketingHeader={<SiteHeader />}
          marketingFooter={<SiteFooter />}
        >
          {children}
        </AppChrome>
      </body>
    </html>
  );
}
