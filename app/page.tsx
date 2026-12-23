import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Capture the moment",
    description: "Save a meal photo in a few taps. Your food journal stays useful even when you choose not to use AI analysis.",
  },
  {
    number: "02",
    title: "Make the estimate yours",
    description: "When you opt in, CalSnap estimates nutrition from a photo. Review the result and adjust the details before relying on it.",
  },
  {
    number: "03",
    title: "See the longer view",
    description: "Follow your recorded meals and nutrition over days, weeks, and months in a calm, readable progress journal.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F5EE] text-[#1C3447]">
      <section className="overflow-hidden px-6 pt-32 sm:px-10 lg:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="pb-12 lg:pb-20">
            <p className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[#23786C]">
              A thoughtful food journal
            </p>
            <h1 className="max-w-xl font-serif text-6xl leading-[1.04] tracking-tight sm:text-7xl lg:text-[5.4rem]">
              See your food in a new light.
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#536970]">
              Snap a meal, review the details, and build a clearer picture of
              your nutrition. CalSnap brings your meals and progress into one
              beautiful daily view.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center rounded-xl bg-[#1C3447] px-6 font-semibold text-[#F8F5EE] transition-colors hover:bg-[#294C5D] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#23786C]"
              >
                Explore CalSnap
              </a>
              <span className="text-sm font-medium text-[#536970]">
                Store links will appear when available.
              </span>
            </div>
          </div>
          <div className="relative min-h-[460px] overflow-hidden rounded-t-[2rem] lg:min-h-[650px] lg:rounded-t-[2.5rem]">
            <Image
              src="/hero-camera.png"
              alt="A meal photographed in the CalSnap camera view"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
            />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[#102A35] px-6 py-24 text-[#F8F5EE] sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#78C9B6]">
              Made for real life
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              A useful record, one meal at a time.
            </h2>
          </div>
          <div className="mt-14 grid gap-9 border-t border-[#385365] pt-10 md:grid-cols-3 md:gap-12">
            {steps.map((step) => (
              <article key={step.number}>
                <p className="text-sm font-bold text-[#78C9B6]">{step.number}</p>
                <h3 className="mt-7 font-serif text-2xl">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-[#B8C9CA]">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <p className="text-sm text-[#536970]">© 2026 CalSnap</p>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
