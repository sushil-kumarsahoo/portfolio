import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Kalam } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const interDisplay = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "500",
});

const kalamSignature = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: "300",
  preload: false,
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.summary,
  keywords: [
    "Sushil Kumar Sahoo",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "PostgreSQL",
    "MCA",
    "IGIT Sarang",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.headline,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.headline,
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

const scrollResetScript = `
(function() {
  try {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.pathname === '/') {
      var navEntries = performance.getEntriesByType && performance.getEntriesByType('navigation');
      var navType = navEntries && navEntries[0] && navEntries[0].type;
      if (navType !== 'back_forward') {
        sessionStorage.removeItem('portfolio:home-scroll');
        sessionStorage.removeItem('portfolio:left-home');
      }
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      if (navType !== 'back_forward') {
        window.scrollTo(0, 0);
      }
    }
  } catch (e) {}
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
      className={`${geistSans.variable} ${geistMono.variable} ${interDisplay.variable} ${kalamSignature.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: scrollResetScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-accent-soft">
        <MotionProvider>
          <ScrollManager />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
