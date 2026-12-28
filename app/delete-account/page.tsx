import type { Metadata } from "next";
import Link from "next/link";

import { LegalAside } from "@/components/legal-aside";

export const metadata: Metadata = {
  title: "Delete your account | CalSnap",
  description: "How to permanently delete your CalSnap account and what happens to your data and subscription.",
};

export default function DeleteAccountPage() {
  return (
    <main className="legal-page min-h-screen">
      <div className="legal-container container mx-auto max-w-6xl px-4 pt-20 pb-20">
        <div className="legal-header mb-12">
          <p className="legal-eyebrow">YOUR ACCOUNT, YOUR CHOICE</p>
          <h1>Delete your account</h1>
          <p className="legal-lede">You can permanently remove your CalSnap account from the app.</p>
        </div>

        <div className="legal-grid">
          <LegalAside current="delete-account" />
          <article className="legal-article rounded-3xl p-8 md:p-12">
            <section>
              <h2>Delete in CalSnap</h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Open CalSnap and sign in.</li>
                <li>Go to <strong>Profile → Account settings → Delete account</strong>.</li>
                <li>Review what will be removed, type <strong>DELETE</strong>, then confirm.</li>
              </ol>
              <p className="mt-4">You can export your account records from Account settings before deleting your account.</p>
            </section>

            <section>
              <h2>What happens next</h2>
              <p>Your CalSnap account and app records are permanently removed. This includes your profile, meals, nutrition and health logs, Coach history, and shared Circle content. We may retain information only when required for legal, security, or transaction records, as described in our <Link href="/privacy">Privacy Policy</Link>.</p>
            </section>

            <section>
              <h2>Check your subscription</h2>
              <p>Deleting your CalSnap account does not cancel an App Store subscription. Cancel it in your Apple account&apos;s subscription settings if you do not want future charges.</p>
            </section>

            <section>
              <h2>Can&apos;t sign in?</h2>
              <p>Email <a href="mailto:support@mail.calsnap.me?subject=CalSnap%20account%20deletion">support@mail.calsnap.me</a> from the address associated with your account. We&apos;ll help verify your request. Please do not send a password or payment details.</p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
