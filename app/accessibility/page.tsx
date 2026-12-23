import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility | CalSnap",
  description: "How CalSnap supports accessible nutrition tracking and how to report a barrier.",
};

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EE] px-6 pb-24 pt-32 text-[#1C3447] sm:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#23786C]">
          Designed for more people
        </p>
        <h1 className="font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
          Accessibility
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#536970]">
          CalSnap should be easier to use with the settings that work best for
          you. We are continuing to review the app with assistive technology
          and larger text.
        </p>

        <div className="mt-12 grid gap-8 border-t border-[#D8E3E1] pt-10 sm:grid-cols-2">
          <section>
            <h2 className="font-serif text-2xl">Appearance</h2>
            <p className="mt-3 leading-relaxed text-[#536970]">
              Choose light, dark, or device-matched appearance in the app. Loading
              animation respects the system Reduce Motion setting.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl">Spoken controls</h2>
            <p className="mt-3 leading-relaxed text-[#536970]">
              Core meal, account, and progress actions include spoken labels.
              We are continuing to test screen-reader navigation across the
              full app.
            </p>
          </section>
        </div>

        <section className="mt-14 rounded-3xl border border-[#D8E3E1] bg-[#EFF5F2] p-7 sm:p-10">
          <h2 className="font-serif text-3xl">Tell us what is hard to use</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#536970]">
            Describe the screen, device, and assistive setting involved. Please
            do not include passwords or sensitive health details.
          </p>
          <a
            href="mailto:support@calsnap.me?subject=CalSnap%20accessibility"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-[#1C3447] px-6 font-semibold text-[#F8F5EE] hover:bg-[#294C5D] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#23786C]"
          >
            Email accessibility feedback
          </a>
        </section>

        <footer className="mt-16 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#D8E3E1] pt-7 text-sm font-semibold">
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </footer>
      </div>
    </main>
  );
}
