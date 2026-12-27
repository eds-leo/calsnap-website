"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";

export function CircleInviteActions({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="referral-actions">
      <a
        className="auth-return-action"
        href={`kalsnap://circles?token=${encodeURIComponent(token)}`}
      >
        Open in CalSnap <ArrowRight size={20} aria-hidden="true" />
      </a>
      <div className="referral-code circle-invite-code">
        <span className="referral-code-label">INVITATION CODE</span>
        <span className="referral-code-value circle-invite-code-value">
          {token.match(/.{1,8}/g)?.join(" ")}
        </span>
        <button type="button" onClick={copyCode} aria-label="Copy Circle invitation code">
          {copied ? <Check size={19} aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <p className="auth-return-note">
        If the app does not open, copy the code and enter it in Your Circles.
      </p>
    </div>
  );
}
