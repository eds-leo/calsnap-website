"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";

export function CircleInviteActions({ token }: { token: string }) {
  const [copyState, setCopyState] = useState<"copied" | "manual" | null>(null);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(token);
      setCopyState("copied");
    } catch {
      const previousFocus = document.activeElement as HTMLElement | null;
      const input = document.createElement("textarea");
      input.value = token;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      let copied = false;
      try {
        input.select();
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        input.remove();
        previousFocus?.focus();
      }
      setCopyState(copied ? "copied" : "manual");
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
        <button type="button" onClick={copyCode} aria-label="Copy friend invitation code">
          {copyState === "copied" ? <Check size={19} aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
          <span>{copyState === "copied" ? "Copied" : "Copy"}</span>
        </button>
      </div>
      {copyState === "manual" && (
        <p className="referral-copy-note" role="status">
          Copy isn’t available in this browser. Select the code above instead.
        </p>
      )}
      <p className="auth-return-note">
        If the app does not open, copy the code. In CalSnap, open Profile’s Share &amp; invite menu → Scan a friend’s QR → Use a link instead.
      </p>
    </div>
  );
}
