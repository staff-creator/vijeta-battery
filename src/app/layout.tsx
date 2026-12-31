import { PhoneBar } from "@/components/home/PhoneBar";
import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";
import { SiteMotion } from "@/components/site/SiteMotion";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { FloatingActions } from "@/components/site/FloatingActions";
import { ChargeBattery } from "@/components/site/ChargeScroll";
import { ChatWidget } from "@/components/site/ChatWidget";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const barlow = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowBody = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vijetabatteries.com"),
  title: {
    default: "Car, tractor and inverter batteries made in Indore | VIJETA Batteries",
    template: "%s · VIJETA Batteries",
  },
  description:
    "Lead-acid batteries for cars, tractors, trucks, auto rickshaws, home inverters and industry, made in Indore, Madhya Pradesh. Gold series with 36 months of warranty, Silver with 24.",
  keywords: [
    "VIJETA Batteries",
    "lead acid battery",
    "car battery India",
    "tractor battery",
    "truck battery",
    "auto rickshaw battery",
    "industrial battery",
    "Vijeta Accumulators and New Technologies battery manufacturer",
    "vijetabatteries.com",
  ],
  authors: [{ name: "VIJETA Batteries" }],
  creator: "VIJETA Batteries",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vijetabatteries.com",
    siteName: "VIJETA Batteries",
    title: "Car, tractor and inverter batteries made in Indore | VIJETA Batteries",
    description:
      "Batteries for cars, tractors, trucks, homes and industry, made in Indore. Up to 36 months of warranty.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "VIJETA Batteries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Car, tractor and inverter batteries made in Indore | VIJETA Batteries",
    description:
      "Batteries for cars, tractors, trucks, homes and industry, made in Indore. Up to 36 months of warranty.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "Automotive",
};

export const viewport: Viewport = {
  themeColor: "#081a44",
  width: "device-width",
  initialScale: 1,
};

// Inline script helper (Next.js 16 guide): avoids React's dev warning for <script>.
function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowBody.variable}`}
    >
      {/* ===== VIJETA PRELOADER : START (HEAD PART) ===== */}
      {/* Charging-battery loader drawn in CSS: five cells fill in light blue,
          the battery tops out with a bolt, then the screen slides away. */}
      <head>
      {/* Add ?colour=light to any address for the light version, ?colour=dark to go back. Remembered until the tab closes. */}
      <InlineScript html={`
  (function () {
    var pick = /[?&]colou?r=(light|dark)\\b/.exec(location.search), colour = pick && pick[1];
    try {
      if (colour) sessionStorage.setItem('vj-colour', colour);
      else colour = sessionStorage.getItem('vj-colour');
    } catch (e) {}
    if (colour === 'light' || colour === 'dark') document.documentElement.setAttribute('data-theme', colour);
  })();
`} />
      <style>{`
  html.vj-lock, html.vj-lock body { overflow: hidden; }
  #vj-loader {
    position: fixed; inset: 0; z-index: 2147483647;
    background: var(--color-paper, #081a44); color: var(--color-ink, #fff);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    font-family: var(--font-barlow), "Arial Narrow", sans-serif;
    transition: transform .65s cubic-bezier(.76, 0, .24, 1), visibility 0s linear .65s;
  }
  #vj-loader.vj-hide { transform: translate3d(0, -100%, 0); visibility: hidden; }

  .vj-batt { position: relative; display: flex; align-items: center; }
  .vj-shell {
    position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px;
    width: 168px; height: 80px; padding: 8px;
    border: 4px solid currentColor; border-radius: 10px;
  }
  .vj-nub { width: 9px; height: 30px; margin-left: 4px; background: currentColor; border-radius: 0 4px 4px 0; }
  .vj-cell {
    border-radius: 3px; background: color-mix(in srgb, currentColor 14%, transparent);
    animation: vj-cell .28s ease forwards;
  }
  .vj-cell:nth-child(1) { animation-delay: .25s; }
  .vj-cell:nth-child(2) { animation-delay: .5s; }
  .vj-cell:nth-child(3) { animation-delay: .75s; }
  .vj-cell:nth-child(4) { animation-delay: 1s; }
  .vj-cell:nth-child(5) { animation-delay: 1.25s; }
  .vj-full .vj-cell { animation: none; background: currentColor; }
  .vj-bolt {
    position: absolute; inset: 0; display: grid; place-items: center;
    opacity: 0; transform: scale(.6); transition: opacity .25s ease, transform .35s cubic-bezier(.2, 1.4, .4, 1);
  }
  .vj-full .vj-bolt { opacity: 1; transform: scale(1); }
  .vj-bolt path { fill: var(--color-paper, #081a44); stroke: var(--color-paper, #081a44); }

  .vj-word { margin-top: 30px; font-size: 46px; font-weight: 700; letter-spacing: .06em; line-height: 1; }
  .vj-sub {
    margin-top: 8px; font-size: 16px; font-weight: 600;
    opacity: .75;
  }
  @media (max-width: 639px) {
    .vj-cell { animation-duration: .16s; }
    .vj-cell:nth-child(1) { animation-delay: .08s; }
    .vj-cell:nth-child(2) { animation-delay: .2s; }
    .vj-cell:nth-child(3) { animation-delay: .32s; }
    .vj-cell:nth-child(4) { animation-delay: .44s; }
    .vj-cell:nth-child(5) { animation-delay: .56s; }
  }
  @keyframes vj-cell { to { background: var(--color-leaf, #5d9bff); } }
  @media (prefers-reduced-motion: reduce) {
    .vj-cell { animation-duration: .01s; animation-delay: 0s !important; }
    #vj-loader { transition: opacity .2s ease, visibility 0s linear .2s; }
    #vj-loader.vj-hide { transform: none; opacity: 0; }
  }
`}</style>
      </head>
      {/* ===== VIJETA PRELOADER : END (HEAD PART) ===== */}
      <body id="top" className="min-h-svh bg-paper font-sans text-ink">
        {/* ===== VIJETA PRELOADER : START (BODY PART) ===== */}
        {/* Rendered as raw HTML so React hydration never re-mounts it mid-animation. */}
        <div
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: `<div id="vj-loader" role="status" aria-label="Loading VIJETA Batteries"><div class="vj-batt" aria-hidden="true"><div class="vj-shell"><span class="vj-cell"></span><span class="vj-cell"></span><span class="vj-cell"></span><span class="vj-cell"></span><span class="vj-cell"></span><span class="vj-bolt"><svg width="34" height="44" viewBox="0 0 34 44" fill="none"><path d="M20.5 1 3 25.5h11.5L11 43l20-26.5H19L20.5 1Z" fill="#081a44" stroke="#081a44" stroke-width="2" stroke-linejoin="round"/></svg></span></div><span class="vj-nub"></span></div><p class="vj-word">VIJETA</p><p class="vj-sub">Batteries made in Indore</p></div>` }}
        />
        <InlineScript html={`
  (function () {
    var phone = window.matchMedia('(max-width: 639px)').matches;
    var MIN = phone ? 950 : 1900, MAX = phone ? 2000 : 3200, FILL = phone ? 750 : 1550, t0 = Date.now();
    var el = document.getElementById('vj-loader');
    // Once per visit: later page loads go straight to the content.
    try {
      if (sessionStorage.getItem('vj-seen')) { if (el) el.style.display = 'none'; return; }
      sessionStorage.setItem('vj-seen', '1');
    } catch (e) {}
    var batt = el && el.querySelector('.vj-batt'), done = false;
    document.documentElement.classList.add('vj-lock');
    function tick() {
      if (done) return;
      var p = Math.min(100, Math.round(((Date.now() - t0) / FILL) * 100));
      if (p >= 100) { if (batt) batt.classList.add('vj-full'); return; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    function hide() {
      if (done) return; done = true;
      if (batt) batt.classList.add('vj-full');
      el.classList.add('vj-hide');
      document.documentElement.classList.remove('vj-lock');
    }
    function onReady() { setTimeout(hide, Math.max(0, MIN - (Date.now() - t0))); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady, { once: true });
    else onReady();
    setTimeout(hide, MAX);          // safety: max 3.2s
  })();
`} />
        {/* ===== VIJETA PRELOADER : END (BODY PART) ===== */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-sm focus:bg-fill focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <SiteMotion />
        <Nav />
        {children}
        <Footer />
        <PhoneBar />
        <ChargeBattery />
        <FloatingActions />
        <ChatWidget />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}#vj-loader{display:none}`}</style>
        </noscript>
      </body>
    </html>
  );
}
