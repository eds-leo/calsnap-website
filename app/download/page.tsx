import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Get CalSnap",
  description: "Open CalSnap or get the app to keep a clearer picture of every meal.",
  openGraph: {
    title: "Get CalSnap",
    description: "Open CalSnap or get the app.",
    url: "/download",
    type: "website",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Get CalSnap",
    description: "Open CalSnap or get the app.",
    images: [],
  },
};

export default function DownloadPage() {
  const storeIsLive = process.env.CALSNAP_APP_STORE_LIVE === "true";
  return (
    <main className="auth-return-page">
      <section className="auth-return-shell" aria-labelledby="download-title">
        <div className="auth-return-copy">
          <p className="auth-return-eyebrow">CALSNAP / GOOD FOOD, SHARED</p>
          <div className="referral-mark" aria-hidden="true">
            <Camera size={27} strokeWidth={1.8} />
          </div>
          <h1 id="download-title">A closer look at every meal.</h1>
          <p className="auth-return-lead">
            Someone shared a meal from CalSnap. Snap your own, review nutrition
            estimates, and keep a food journal that makes sense of your day.
          </p>
          <div className="download-actions">
            <a className="auth-return-action" href="kalsnap://">
              Open CalSnap <ArrowRight size={20} aria-hidden="true" />
            </a>
            {storeIsLive ? (
              <a
                className="auth-return-action download-store-action"
                href="https://apps.apple.com/app/id6760557467"
              >
                Get the iPhone app <ArrowRight size={20} aria-hidden="true" />
              </a>
            ) : (
              <p className="auth-return-note download-release-note">
                The iPhone app is preparing for its App Store release.
              </p>
            )}
          </div>
          <p className="auth-return-note">
            A shared journal meal is sent as a photo and summary. Your own meal
            photos stay private unless you choose to share them.
          </p>
          <div className="auth-return-support">
            <span>Learn more about <Link href="/privacy">photo privacy</Link>.</span>
          </div>
        </div>
        <div className="auth-return-art">
          <Image
            src="/meal-editorial.png"
            alt="A colorful meal with greens and grains"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 42vw"
          />
          <div className="auth-return-art-caption">GOOD FOOD, SHARED BY CHOICE</div>
        </div>
      </section>
    </main>
  );
}
