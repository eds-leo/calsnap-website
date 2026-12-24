import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, Keyboard, Moon, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Accessibility | CalSnap",
  description: "Learn about accessibility options in CalSnap and how to share feedback.",
};

export default function AccessibilityPage() {
  return (
    <main className="access-page">
      <header className="access-header">
        <p className="legal-eyebrow">CALSNAP / FOR EVERY BODY</p>
        <h1>Nutrition should feel easier to use.</h1>
        <p>We’re working to make CalSnap clear, readable, and usable with the accessibility settings on your device. If something gets in your way, tell us.</p>
      </header>
      <section className="access-grid" aria-label="Accessibility options">
        <article><Eye aria-hidden="true" /><h2>Readable by design</h2><p>Light and dark appearances follow your choice in the app. Clear labels and contrast help make daily information easier to scan.</p></article>
        <article><Keyboard aria-hidden="true" /><h2>Device assistance</h2><p>Use iPhone accessibility features such as VoiceOver, Voice Control, and text size controls. Some experiences may still need improvement.</p></article>
        <article><Moon aria-hidden="true" /><h2>Comfortable viewing</h2><p>Choose Light, Dark, or System in Appearance. The System option follows your device setting automatically.</p></article>
        <article><MessageCircle aria-hidden="true" /><h2>Help us improve</h2><p>In CalSnap, open Profile → Help &amp; feedback to report an accessibility barrier. Include the screen and device setting that caused trouble.</p></article>
      </section>
      <div className="access-feedback"><div><p className="legal-eyebrow">WE’RE LISTENING</p><h2>Found something we can make clearer?</h2><p>We review accessibility feedback alongside other app issues.</p></div><Link href="/contact">How to get support <ArrowRight size={17} aria-hidden="true" /></Link></div>
    </main>
  );
}
