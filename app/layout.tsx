import type { Metadata } from "next";
import "./globals.css";
import { Navigation, SiteFooter } from "@/components/navigation";

export const metadata: Metadata = {
  title: "CalSnap - Your AI Nutrition Companion",
  description: "A calmer way to understand your meals. Snap a photo, explore nutrition insights, and follow your progress with CalSnap.",
  keywords: ["nutrition companion", "AI nutrition", "meal analysis", "health goals", "nutrition insights", "wellness", "fitness", "iOS", "Android", "app"],
  authors: [{ name: "CalSnap" }],
  openGraph: {
    title: "CalSnap - Your AI Nutrition Companion",
    description: "A calmer way to understand your meals and progress.",
    type: "website",
  },
  other: {
    'apple-itunes-app': 'app-id=6760557467',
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
