"use client";

import { useMemo, useState } from "react";
import outline from "@/data/dza-outline.json";
import { Outline, project } from "./MapOutline";
import type { Era, Event } from "@/data/history";

type Props = { eras: Era[]; events: Event[]; short: Record<string, string> };

/** The map section's interactive part: pick an era, step through its events, see each one placed on Algeria. */
export function EraMap({ eras, events, short }: Props) {
  const [eraId, setEraId] = useState(eras[2].id);
  const [index, setIndex] = useState(0);
  const inEra = useMemo(() => events.filter((e) => e.era === eraId && e.at), [events, eraId]);
  const current = inEra[Math.min(index, inEra.length - 1)];

  const pickEra = (id: string) => {
    setEraId(id);
    setIndex(0);
  };
  const step = (d: number) => setIndex((i) => (i + d + inEra.length) % inEra.length);

  return (
    <div className="grid grid--top map">
      <div className="span-6 map__panel">
        <p className="t-lead">Pick an era to place its events on the map of Algeria.</p>
        <div className="map__eras" role="group" aria-label="Era">
          {eras.map((era) => (
            <button
              key={era.id}
              type="button"
              className="map__era"
              aria-pressed={era.id === eraId}
              onClick={() => pickEra(era.id)}
            >
              {short[era.id]}
            </button>
          ))}
        </div>
        {current && (
          <article className="map__card" aria-live="polite">
            <p className="t-label muted">
              {current.when} · {current.place}
            </p>
            <p className="map__title">{current.title}</p>
            <p>{current.summary}</p>
            <a className="link" href={`/events/${current.slug}/`}>
              Read the full entry
            </a>
          </article>
        )}
        <div className="map__step">
          <button type="button" className="map__era" onClick={() => step(-1)}>
            ← Previous
          </button>
          <span className="t-small muted" aria-live="polite">
            {Math.min(index, inEra.length - 1) + 1} of {inEra.length} on the map
          </span>
          <button type="button" className="map__era" onClick={() => step(1)}>
            Next →
          </button>
        </div>
      </div>
      <div className="span-6 start-7 map__frame">
        <Outline>
          {inEra.map((e, i) => {
            const p = project(e.at!);
            const on = e === current;
            return (
              <g
                key={e.slug}
                className={on ? "map__dot is-on" : "map__dot"}
                transform={`translate(${(p.x / 100) * outline.w} ${(p.y / 100) * outline.h})`}
                onClick={() => setIndex(i)}
              >
                <circle className="map__hit" r={26} />
                <circle className="map__ring" r={on ? 22 : 0} />
                <circle className="map__pin" r={on ? 11 : 8} />
              </g>
            );
          })}
        </Outline>
      </div>
      {/* on a phone the dots are small to tap: the era's events as a list under the map */}
      <ul className="map__list span-12" aria-label="Events of this era">
        {inEra.map((e, i) => (
          <li key={e.slug}>
            <button type="button" className="map__pick" aria-pressed={e === current} onClick={() => setIndex(i)}>
              <span className="t-small muted">{e.when}</span>
              {e.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
