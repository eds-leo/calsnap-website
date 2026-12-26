"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";

export function ReferralActions({ code }: { code: string }) {
  const [copyState, setCopyState] = useState<"copied" | "manual" | null>(null);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      // Some in-app browsers block the Clipboard API even after a tap.
      const previousFocus = document.activeElement as HTMLElement | null;
      const input = document.createElement("textarea");
      input.value = code;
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
      <div className="referral-code" aria-label={`Invitation code ${code}`}>
        <span className="referral-code-label">YOUR CODE</span>
        <span className="referral-code-value">{code}</span>
        <button
          type="button"
          onClick={copyCode}
          aria-label={copyState === "copied" ? "Invitation code copied" : "Copy invitation code"}
        >
          {copyState === "copied" ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
          <span>{copyState === "copied" ? "Copied" : "Copy"}</span>
        </button>
      </div>
      {copyState === "manual" && (
        <p className="referral-copy-note" role="status">
          Copy isn’t available in this browser. Select the code above instead.
        </p>
      )}
      <a className="auth-return-action" href={`kalsnap://ref/${encodeURIComponent(code)}`}>
        Open in CalSnap <ArrowRight size={20} aria-hidden="true" />
      </a>
    </div>
  );
}
