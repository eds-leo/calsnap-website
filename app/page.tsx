import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, ChartNoAxesColumnIncreasing, Sparkles } from "lucide-react";

const features = [
  { number: "01", icon: Camera, title: "Snap a meal", text: "Start with a photo, scan a barcode, or add a meal yourself." },
  { number: "02", icon: Sparkles, title: "Review the estimate", text: "Check and correct estimated calories and nutrients before they enter your journal." },
  { number: "03", icon: ChartNoAxesColumnIncreasing, title: "Find your rhythm", text: "Look back at your meals and progress across days and weeks." },
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-eyebrow"><span /> CALSNAP / NUTRITION, MADE CLEAR</p>
            <h1>A clearer picture of <em>every meal.</em></h1>
            <p className="home-hero-description">Snap what you eat, review the nutrition estimate, and see your patterns over time.</p>
            <div className="home-actions">
              <a className="home-primary-action" href="#how-it-works">See how it works <ArrowRight size={18} aria-hidden="true" /></a>
              <Link className="home-secondary-action" href="/privacy">How we handle your data</Link>
            </div>
            <p className="home-hero-note">Photo nutrition is an estimate you can review and correct.</p>
          </div>
          <div className="home-hero-media">
            <div className="home-hero-photo">
              <Image src="/hero-snap.png" alt="CalSnap camera preview beside a colorful meal" fill priority sizes="(max-width: 800px) 100vw, 560px" />
            </div>
            <div className="home-photo-caption"><span className="home-caption-line" /> THE MOMENT BEFORE A MEAL BECOMES A MEMORY</div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="home-features">
        <div className="home-section-heading">
          <p className="home-eyebrow">A MORE HUMAN WAY TO TRACK</p>
          <h2>Less effort. More understanding.</h2>
          <p>A simple path from the first photo to a more useful food journal.</p>
        </div>
        <div className="home-feature-grid">
          {features.map(({ number, icon: Icon, title, text }) => (
            <article key={number} className="home-feature">
              <div className="home-feature-top"><span>{number}</span><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-editorial">
        <div className="home-editorial-image"><Image src="/meal-editorial.png" alt="A balanced salmon meal with greens, grains, and citrus" fill sizes="(max-width: 800px) 100vw, 580px" /></div>
        <div className="home-editorial-copy">
          <p className="home-eyebrow">REAL LIFE IS THE STARTING POINT</p>
          <h2>Good food deserves a closer look.</h2>
          <p>Every meal has more to it than a number. CalSnap helps you notice the ingredients, patterns, and progress that matter to you.</p>
          <a href="#how-it-works">See how CalSnap works <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="home-trust">
        <div>
          <p className="home-eyebrow">YOUR DATA, YOUR CHOICE</p>
          <h2>Trust should be easy to find.</h2>
        </div>
        <div>
          <p>Read how we handle your information, what you can control, and how to reach us when you need help.</p>
          <div><Link href="/privacy">Privacy policy</Link><Link href="/contact">Contact support</Link></div>
        </div>
      </section>
    </main>
  );
}
