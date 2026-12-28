import type { Metadata } from "next";
import "./globals.css";
import { Navigation, SiteFooter } from "@/components/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://calsnap.me"),
  title: "CalSnap | A clearer picture of every meal",
  description: "Snap a meal, review its nutrition estimate, and see your patterns over time with CalSnap.",
  keywords: ["CalSnap", "food journal", "meal photo", "nutrition estimates", "meal tracking", "nutrition progress", "iPhone app"],
  authors: [{ name: "CalSnap" }],
  openGraph: {
    title: "CalSnap | A clearer picture of every meal",
    description: "Snap a meal, review its nutrition estimate, and see your patterns over time.",
    type: "website",
    images: [{ url: "/meal-editorial.png", width: 1400, height: 788, alt: "A colorful meal with salmon, greens, grains, and citrus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CalSnap | A clearer picture of every meal",
    description: "Snap a meal, review its nutrition estimate, and see your patterns over time.",
    images: ["/meal-editorial.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        <Navigation />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
