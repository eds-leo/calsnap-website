import Image from "next/image";
import Link from "next/link";

export function LegalAside({ current }: { current: "privacy" | "terms" | "delete-account" }) {
  return (
    <aside className="legal-aside" aria-label="Legal documents">
      <p className="legal-aside-label">CALSNAP / YOUR TRUST</p>
      <nav className="legal-aside-links" aria-label="Legal pages">
        <Link href="/privacy" aria-current={current === "privacy" ? "page" : undefined}>
          <span>01</span> Privacy policy
        </Link>
        <Link href="/terms" aria-current={current === "terms" ? "page" : undefined}>
          <span>02</span> Terms of service
        </Link>
        <Link href="/delete-account" aria-current={current === "delete-account" ? "page" : undefined}>
          <span>03</span> Delete your account
        </Link>
      </nav>
      <div className="legal-aside-photo">
        <Image
          src={current === "privacy" ? "/coach-editorial.png" : "/meal-editorial.png"}
          alt={current === "privacy" ? "A quiet table with a journal and breakfast" : "A balanced meal on a ceramic plate"}
          fill
          sizes="(max-width: 900px) 100vw, 240px"
        />
      </div>
      <p className="legal-aside-note">Questions about your data or account? <Link href="/contact">Contact us</Link> or email <a href="mailto:support@mail.calsnap.me">support@mail.calsnap.me</a>.</p>
    </aside>
  );
}
