import type { Metadata, Viewport } from "next";
import LetterPortal from "@/components/motion/LetterPortal";
import { Space_Grotesk, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { KinesisScrollProgress } from "@/components/MotionPrimitives";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
});
// Italic serif for small section labels (Capabilities), as in the reference.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
});

// [CONFIRM] Live domain. Set NEXT_PUBLIC_SITE_URL at deploy if it differs.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://soft7.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "SOFT7 Technology", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  title: {
    default:
      "SOFT7 Technology | Global Software, AI Automation & Digital Services",
    template: "%s | SOFT7 Technology",
  },
  description:
    "Global technology and digital services partner specializing in custom software development, AI automation, web & mobile platforms, white-label SaaS, and enterprise system integration.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#081c15" },
    { media: "(prefers-color-scheme: light)", color: "#f3f2eb" },
  ],
};

// Plain inline <script> in <head>: the browser runs it while parsing, before
// first paint, so the stored / OS theme is set before anything renders.
// (next/script "beforeInteractive" only queues inline code for the runtime.)
const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('soft7-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.add('js');
    // Loading screen: once per visit, never with reduced motion.
    // ?intro in the URL always plays it (for reviewing).
    if (!new URLSearchParams(location.search).has('intro') && (sessionStorage.getItem('s7-portal') || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      document.documentElement.classList.add('s7-portal-skip');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.classList.add('js', 's7-portal-skip');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable} ${instrumentSerif.variable} antialiased`}
    >
      <head>
        <script
          id="soft7-theme-init"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-surface-0"
          >
            Skip to content
          </a>
          <LetterPortal />
          <KinesisScrollProgress />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
