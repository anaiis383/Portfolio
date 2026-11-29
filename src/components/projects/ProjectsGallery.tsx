"use client";

import { useState } from "react";
import ProjectTile from "./ProjectTile";

type Item = {
  slug: string;
  title: string;
  tech: string[];
  year: number | null;
  g: [string, string];
  cover: string | null;
};

type Props = {
  items: Item[];
  placeholder: string;
  labels: { all: string; tech: string; year: string; empty: string };
};

export default function ProjectsGallery({ items, placeholder, labels }: Props) {
  const [tech, setTech] = useState<string | null>(null);
  const [year, setYear] = useState<number | null>(null);

  const allTech = [...new Set(items.flatMap((i) => i.tech))].sort();
  const allYears = [
    ...new Set(items.flatMap((i) => (i.year ? [i.year] : []))),
  ].sort((a, b) => b - a);

  const shown = items.filter(
    (i) => (!tech || i.tech.includes(tech)) && (!year || i.year === year),
  );

  return (
    <>
      <div className="filters" role="group" aria-label={labels.tech}>
        <button
          type="button"
          className="fchip mono"
          aria-pressed={!tech && !year}
          onClick={() => {
            setTech(null);
            setYear(null);
          }}
        >
          {labels.all}
        </button>
        {allTech.map((x) => (
          <button
            key={x}
            type="button"
            className="fchip mono"
            aria-pressed={tech === x}
            onClick={() => setTech(tech === x ? null : x)}
          >
            {x}
          </button>
        ))}
        {allYears.map((y) => (
          <button
            key={y}
            type="button"
            className="fchip mono"
            aria-pressed={year === y}
            onClick={() => setYear(year === y ? null : y)}
          >
            {y}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="sub">{labels.empty}</p>
      ) : (
        <div className="bento">
          {shown.map((p) => (
            <ProjectTile
              key={p.slug}
              slug={p.slug}
              title={p.title}
              tech={p.tech}
              g={p.g}
              cover={p.cover}
              placeholder={placeholder}
            />
          ))}
        </div>
      )}
    </>
  );
}