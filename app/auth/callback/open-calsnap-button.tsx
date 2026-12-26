"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CALLBACK_PATH = "kalsnap://auth/callback";
const CALLBACK_FIELDS = ["code", "token_hash", "access_token", "error"];

export function OpenCalSnapButton() {
  const callbackUrl = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const query = new URLSearchParams(window.location.search);
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      const hasCallback = CALLBACK_FIELDS.some(
        (field) => query.has(field) || fragment.has(field)
      );

      if (hasCallback) {
        callbackUrl.current =
          CALLBACK_PATH + window.location.search + window.location.hash;
        setReady(true);
      }

      // Remove short-lived codes and tokens from the browser address bar and history.
      if (window.location.search || window.location.hash) {
        window.history.replaceState(window.history.state, "", "/auth/callback");
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!ready) {
    return (
      <p className="auth-return-empty" role="status">
        Open your CalSnap account email on your phone and tap its link to continue.
      </p>
    );
  }

  return (
    <button
      className="auth-return-action"
      type="button"
      onClick={() => {
        if (callbackUrl.current) window.location.assign(callbackUrl.current);
      }}
    >
      Open CalSnap <ArrowRight size={20} aria-hidden="true" />
    </button>
  );
}
