import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UsersRound } from "lucide-react";

import { CircleInviteActions } from "./circle-invite-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your CalSnap Circle invitation",
  description: "Review a private Circle invitation in CalSnap.",
  robots: { index: false, follow: false },
};

type Preview =
  | { status: "ready"; circleName: string }
  | { status: "invalid" }
  | { status: "unavailable" };

async function previewCircle(token: string): Promise<Preview> {
  const anonKey = process.env.CALSNAP_SUPABASE_ANON_KEY;
  if (!anonKey) return { status: "unavailable" };

  const baseUrl = process.env.CALSNAP_SUPABASE_URL || "https://api.calsnap.me";
  try {
    const response = await fetch(
      `${baseUrl.replace(/\/$/, "")}/rest/v1/rpc/preview_circle_invite`,
      {
        method: "POST",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ p_token: token }),
        cache: "no-store",
        signal: AbortSignal.timeout(3500),
      },
    );
    if (!response.ok) return { status: "unavailable" };
    const data: unknown = await response.json();
    if (!Array.isArray(data) || data.length === 0) return { status: "invalid" };
    const name = data[0]?.circle_name;
    return typeof name === "string" && name.length > 0
      ? { status: "ready", circleName: name }
      : { status: "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}

export default async function CircleInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token: rawToken } = await params;
  const token = rawToken.toLowerCase();
  const validToken = /^[a-f0-9]{32}$/.test(token);
  const preview = validToken
    ? await previewCircle(token)
    : ({ status: "invalid" } as const);
  const canOpenApp = validToken && preview.status !== "invalid";

  return (
    <main className="auth-return-page">
      <section className="auth-return-shell" aria-labelledby="circle-invite-title">
        <div className="auth-return-copy">
          <p className="auth-return-eyebrow">CALSNAP / PRIVATE CIRCLE</p>
          <div className="referral-mark" aria-hidden="true">
            <UsersRound size={29} strokeWidth={1.8} />
          </div>
          <h1 id="circle-invite-title">
            {preview.status === "ready"
              ? `You’re invited to ${preview.circleName}.`
              : preview.status === "invalid"
                ? "This invitation is no longer available."
                : "There’s room for you at the table."}
          </h1>
          <p className="auth-return-lead">
            {preview.status === "invalid"
              ? "This Circle link has expired or been withdrawn. Ask your friend for a new invitation."
              : "Open CalSnap to preview the Circle. You decide whether to join after signing in; your meals and health details stay private."}
          </p>
          {canOpenApp && <CircleInviteActions token={token} />}
          {preview.status === "unavailable" && validToken && (
            <p className="auth-return-note">
              The Circle preview is temporarily unavailable here. CalSnap will check the invitation before you join.
            </p>
          )}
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
          <div className="auth-return-art-caption">GOOD FOOD, SHARED BY CHOICE</div>
        </div>
      </section>
    </main>
  );
}
