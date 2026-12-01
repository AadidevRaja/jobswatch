"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

// Fallback for visitors whose "email" links do nothing (no mail app set up).
export default function CopyEmail() {
  const [label, setLabel] = useState("Copy address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setLabel("Copied");
    } catch {
      setLabel("Select the address to copy");
    }
  }

  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <span className="select-all font-semibold">{SITE.email}</span>
      <button type="button" onClick={copy} className="cursor-pointer underline decoration-gold decoration-2 underline-offset-4" aria-live="polite">
        {label}
      </button>
    </p>
  );
}
