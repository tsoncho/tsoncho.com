import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tsoncho.com"),
  title: {
    default: "Tsoncho",
    template: "%s — Tsoncho",
  },
  description: "Tsoncho Terziyski. AI, automation, and experiments.",
  authors: [{ name: "Tsoncho", url: "https://tsoncho.com" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Tsoncho",
    description: "Tsoncho Terziyski. AI, automation, and experiments.",
    url: "https://tsoncho.com",
    siteName: "tsoncho.com",
    locale: "en",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Tsoncho",
    description: "Tsoncho Terziyski. AI, automation, and experiments.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
