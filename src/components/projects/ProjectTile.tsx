"use client";

import type { CSSProperties, PointerEvent } from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  slug: string;
  title: string;
  tech: string[];
  g: [string, string];
  placeholder: string;
};

export default function ProjectTile({ slug, title, tech, g, placeholder }: Props) {
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Link
      href={`/projects/${slug}`}
      className="tile"
      onPointerMove={onMove}
      style={{ "--g1": g[0], "--g2": g[1] } as CSSProperties}
    >
      <div className="shot" data-ph={placeholder} />
      <div className="cap">
        <div>
          <h3>{title}</h3>
          <small>{tech.join(" · ")}</small>
        </div>
        <span className="go" aria-hidden="true">→</span>
      </div>
    </Link>
  );
}