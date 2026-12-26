import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { OpenCalSnapButton } from "./open-calsnap-button";

export const metadata: Metadata = {
  title: "Continue in CalSnap",
  description: "Finish your CalSnap account action securely in the app.",
  robots: { index: false, follow: false },
};

export default function AuthCallbackPage() {
  return (
    <main className="auth-return-page">
      <section className="auth-return-shell" aria-labelledby="auth-return-title">
        <div className="auth-return-copy">
          <p className="auth-return-eyebrow">CALSNAP / ACCOUNT ACCESS</p>
          <h1 id="auth-return-title">Continue in CalSnap.</h1>
          <p className="auth-return-lead">
            Account changes finish in the app. Use the phone where CalSnap is
            installed to continue from your email.
          </p>
          <OpenCalSnapButton />
          <p className="auth-return-note">
            If you’re reading this on a computer, open the same email on your
            phone and tap the link there.
          </p>
          <div className="auth-return-support">
            <ShieldCheck size={19} aria-hidden="true" />
            <span>
              Need help with your account? <Link href="/contact">Contact support <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </span>
          </div>
        </div>
        <div className="auth-return-art">
          <Image
            src="/meal-editorial.png"
            alt="A colorful meal on a table"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 42vw"
          />
          <div className="auth-return-art-caption">A CLEARER PICTURE OF EVERY MEAL</div>
        </div>
      </section>
    </main>
  );
}
