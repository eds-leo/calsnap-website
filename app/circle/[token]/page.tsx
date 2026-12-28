import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UsersRound } from "lucide-react";

import { CircleInviteActions } from "./circle-invite-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your CalSnap friend invitation",
  description: "Review a private friend invitation in CalSnap.",
  robots: { index: false, follow: false },
};

type Preview =
  | { status: "ready"; inviterName: string }
  | { status: "invalid" }
  | { status: "unavailable" };

async function previewFriendInvite(token: string): Promise<Preview> {
  const apiKey = process.env.CALSNAP_SUPABASE_PUBLISHABLE_KEY || process.env.CALSNAP_SUPABASE_ANON_KEY;
  if (!apiKey) return { status: "unavailable" };

  const baseUrl = process.env.CALSNAP_SUPABASE_URL || "https://api.calsnap.me";
  try {
    const response = await fetch(
      `${baseUrl.replace(/\/$/, "")}/rest/v1/rpc/preview_circle_friend_invite`,
      {
        method: "POST",
        headers: {
          apikey: apiKey,
          // Legacy JWT keys need a bearer header. New publishable keys do not.
          ...(!apiKey.startsWith("sb_publishable_") ? { Authorization: `Bearer ${apiKey}` } : {}),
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
    const name = data[0]?.inviter_name;
    return typeof name === "string" && name.length > 0
      ? { status: "ready", inviterName: name }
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
    ? await previewFriendInvite(token)
    : ({ status: "invalid" } as const);
  const canOpenApp = validToken && preview.status !== "invalid";

  return (
    <main className="auth-return-page">
      <section className="auth-return-shell" aria-labelledby="circle-invite-title">
        <div className="auth-return-copy">
          <p className="auth-return-eyebrow">CALSNAP / FRIEND INVITATION</p>
          <div className="referral-mark" aria-hidden="true">
            <UsersRound size={29} strokeWidth={1.8} />
          </div>
          <h1 id="circle-invite-title">
            {preview.status === "ready"
              ? `${preview.inviterName} invited you to connect.`
              : preview.status === "invalid"
                ? "This invitation is no longer available."
                : "Good food is better shared."}
          </h1>
          <p className="auth-return-lead">
            {preview.status === "invalid"
              ? "This friend link has expired or been withdrawn. Ask your friend for a new invitation."
              : "Snap meals, see nutrition estimates, and share only the moments you choose. Open CalSnap to review the friend invitation. Your journal and health details stay private."}
          </p>
          {canOpenApp && <CircleInviteActions token={token} />}
          {preview.status === "unavailable" && validToken && (
            <p className="auth-return-note">
              We can’t preview the invitation here right now. CalSnap will check it before you send a friend request.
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
