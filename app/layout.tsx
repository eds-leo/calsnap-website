import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "CalSnap | A more thoughtful nutrition journal",
  description: "Capture meals, follow your nutrition, and build a clearer daily picture with CalSnap.",
  keywords: ["nutrition companion", "AI nutrition", "meal analysis", "health goals", "nutrition insights", "wellness", "fitness", "iOS", "Android", "app"],
  authors: [{ name: "CalSnap" }],
  openGraph: {
    title: "CalSnap | A more thoughtful nutrition journal",
    description: "Capture meals, follow your nutrition, and build a clearer daily picture with CalSnap.",
    type: "website",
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
      </body>
    </html>
  );
}
