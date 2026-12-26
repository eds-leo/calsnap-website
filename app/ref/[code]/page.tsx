import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gift } from "lucide-react";

import { ReferralActions } from "./referral-actions";

export const metadata: Metadata = {
  title: "Your CalSnap invitation",
  description: "Open a friend's invitation in CalSnap or keep the code for later.",
  robots: { index: false, follow: false },
};

export default async function ReferralPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code: rawCode } = await params;
  const code = rawCode.trim().toUpperCase();
  const valid = /^[A-Z0-9]{6,32}$/.test(code);

  return (
    <main className="auth-return-page">
      <section className="auth-return-shell" aria-labelledby="referral-title">
        <div className="auth-return-copy">
          <p className="auth-return-eyebrow">CALSNAP / YOUR INVITATION</p>
          <div className="referral-mark" aria-hidden="true">
            <Gift size={29} strokeWidth={1.8} />
          </div>
          <h1 id="referral-title">
            {valid ? "Good food is better shared." : "This link needs a second look."}
          </h1>
          <p className="auth-return-lead">
            {valid
              ? "A friend invited you to CalSnap. Open the app to review their invitation, or save the code and enter it there later."
              : "This invitation code is incomplete or invalid. Ask your friend to share the code again."}
          </p>
          {valid && <ReferralActions code={code} />}
          <p className="auth-return-note">
            {valid
              ? "You can sign in or create an account before deciding whether to apply this invitation."
              : "You can still explore CalSnap while you wait for a new code."}
          </p>
          <div className="auth-return-support">
            <ArrowUpRight size={19} aria-hidden="true" />
            <span>
              New to CalSnap? <Link href="/">Explore the app <ArrowUpRight size={15} aria-hidden="true" /></Link>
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
