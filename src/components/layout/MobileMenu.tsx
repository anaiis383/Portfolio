"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";

type Item = { href: string; label: string };

export default function MobileMenu({
  items,
  cta,
  openLabel,
  closeLabel,
}: {
  items: Item[];
  cta: Item;
  openLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);

  // La touche Échap ferme le menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="mmenu">
      <button
        type="button"
        className="tog burger"
        aria-expanded={open}
        aria-controls="mobile-panel"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <div id="mobile-panel" className="mpanel">
          {items.map((i) => (
            <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>
              {i.label}
            </Link>
          ))}
          <Link href={cta.href} className="btn" onClick={() => setOpen(false)}>
            {cta.label}
          </Link>
        </div>
      )}
    </div>
  );
}