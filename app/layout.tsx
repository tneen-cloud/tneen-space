import type { Metadata } from "next";
import { JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tneen.space";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "TNEEN.SPACE — AI-Native Security Testing Platform",
  description:
    "The Double Agent. Dual-layered AI security intelligence for network recon, API fuzzing, identity probing, and code vulnerability scanning.",
  keywords: ["security", "AI", "penetration testing", "vulnerability scanning", "cyber"],
  authors: [{ name: "tneen.space" }],
  openGraph: {
    title: "TNEEN.SPACE",
    description: "AI-Native Security Testing Platform",
    type: "website",
    url: siteUrl,
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${jetbrainsMono.variable} ${orbitron.variable}`}>
      <body className="min-h-full antialiased noise-overlay">{children}</body>
    </html>
  );
}
