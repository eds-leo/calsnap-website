import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Support | CalSnap",
  description: "Find the right way to get help with your CalSnap account, meals, and privacy choices.",
};

export default function ContactPage() {
  return (
    <main className="support-page">
      <section className="support-hero">
        <div className="support-hero-copy">
          <p className="legal-eyebrow">CALSNAP / HERE TO HELP</p>
          <h1>Good care starts with a clear answer.</h1>
          <p>Get help with your account, meal journal, or privacy choices. Signed-in users can send feedback in CalSnap and follow the response there.</p>
          <div className="support-path">
            <span>01</span><strong>Open CalSnap</strong>
            <span>02</span><strong>Go to Profile</strong>
            <span>03</span><strong>Choose Help &amp; feedback</strong>
          </div>
        </div>
        <div className="support-hero-image">
          <Image src="/coach-editorial.png" alt="A calm table set for a balanced meal" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      </section>
      <section className="support-options" aria-label="Support topics">
        <div className="support-section-heading">
          <p className="legal-eyebrow">FIND YOUR NEXT STEP</p>
          <h2>What can we help with?</h2>
        </div>
        <div className="support-option-grid">
          <article className="support-option"><MessageCircle aria-hidden="true" /><h3>App &amp; account</h3><p>Send a request in Profile → Help &amp; feedback. You can track replies under My feedback.</p></article>
          <article className="support-option"><ShieldCheck aria-hidden="true" /><h3>Data &amp; privacy</h3><p>Review sharing controls and account actions in Settings. Send a privacy request through Help &amp; feedback.</p><Link href="/privacy">Read our privacy policy <ArrowRight size={16} aria-hidden="true" /></Link></article>
          <article className="support-option"><Sparkles aria-hidden="true" /><h3>AI meal estimates</h3><p>Nutrition estimates can vary. Review the food details before saving a meal and send corrections through the app.</p></article>
        </div>
        <p className="support-access-note">Can’t sign in, or need help with a privacy request? Email <a href="mailto:support@mail.calsnap.me">support@mail.calsnap.me</a>. Please do not include passwords or payment details.</p>
      </section>
    </main>
  );
}
