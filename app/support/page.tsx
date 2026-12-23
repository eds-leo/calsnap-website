import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | CalSnap",
  description: "Get help with your CalSnap account, meals, privacy, or membership.",
};

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EE] px-6 pb-24 pt-32 text-[#1C3447] sm:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#23786C]">
          CalSnap care
        </p>
        <h1 className="font-serif text-6xl leading-none tracking-tight sm:text-7xl">
          Here to help.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#536970]">
          Questions about your account, a meal, or your membership? Tell us
          what happened and we’ll help you find the next step.
        </p>

        <section
          aria-labelledby="contact-title"
          className="mt-12 rounded-3xl border border-[#D8E3E1] bg-[#EFF5F2] p-7 sm:p-10"
        >
          <h2 id="contact-title" className="font-serif text-3xl">
            Contact support
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#536970]">
            Email <strong className="text-[#1C3447]">support@calsnap.me</strong>.
            Include the screen you were on and what you expected to happen.
            Please leave out passwords and sensitive health details.
          </p>
          <a
            href="mailto:support@calsnap.me?subject=CalSnap%20support"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1C3447] px-6 font-semibold text-[#F8F5EE] transition-colors hover:bg-[#294C5D] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#23786C]"
          >
            Email CalSnap support
          </a>
        </section>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          <section aria-labelledby="account-title">
            <h2 id="account-title" className="font-serif text-2xl">
              Account &amp; privacy
            </h2>
            <p className="mt-3 leading-relaxed text-[#536970]">
              Use Account settings in CalSnap to manage your data and request
              account deletion. If you cannot sign in, email us from the address
              on your account.
            </p>
          </section>
          <section aria-labelledby="billing-title">
            <h2 id="billing-title" className="font-serif text-2xl">
              Membership &amp; billing
            </h2>
            <p className="mt-3 leading-relaxed text-[#536970]">
              For a purchase or restore issue, tell us which store you used and
              the approximate purchase date. Do not send payment-card details.
            </p>
          </section>
        </div>

        <footer className="mt-16 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#D8E3E1] pt-7 text-sm font-semibold">
          <Link className="underline decoration-[#78C9B6] underline-offset-4" href="/privacy">
            Privacy
          </Link>
          <Link className="underline decoration-[#78C9B6] underline-offset-4" href="/terms">
            Terms
          </Link>
          <Link className="underline decoration-[#78C9B6] underline-offset-4" href="/">
            CalSnap
          </Link>
        </footer>
      </div>
    </main>
  );
}
