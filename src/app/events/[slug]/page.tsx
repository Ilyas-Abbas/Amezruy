import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Outline, project } from "@/components/MapOutline";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { eraById, eventBySlug, events } from "@/data/history";
import outline from "@/data/dza-outline.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const e = eventBySlug((await params).slug);
  if (!e) return {};
  return {
    title: `${e.title}, ${e.when} | Amezruy`,
    description: e.summary,
    openGraph: { title: `${e.title} (${e.when})`, description: e.summary },
  };
}

function MiniMap({ at, label }: { at: [number, number]; label: string }) {
  const p = project(at);
  return (
    <div className="ev-map" role="img" aria-label={`Map of Algeria with ${label} marked`}>
      <Outline>
        <g className="map__dot is-on" transform={`translate(${(p.x / 100) * outline.w} ${(p.y / 100) * outline.h})`}>
          <circle className="map__ring" r={24} />
          <circle className="map__pin" r={12} />
        </g>
      </Outline>
    </div>
  );
}

export default async function EventPage({ params }: Params) {
  const e = eventBySlug((await params).slug);
  if (!e) notFound();
  const era = eraById(e.era);
  const i = events.indexOf(e);
  const prev = events[i - 1];
  const next = events[i + 1];
  const closePhoto = e.photo === "f126837721" ? { photo: "f4426597", alt: "The bay of Cherchell under Mount Chenoua" } : {};

  return (
    <>
      <main id="top" className="ev">
        <section className="ev-head" aria-labelledby="ev-h">
          <div className="wrap grid grid--top">
            <div className="span-6 stack-5 ev-head__text">
              <p className="t-label">
                <a className="link" href={`/timeline/#${era.id}`}>
                  {era.name}
                </a>
              </p>
              <h1 id="ev-h">{e.title}</h1>
              <p className="t-lead">{e.summary}</p>
              <dl className="ev-facts">
                <div>
                  <dt>When</dt>
                  <dd>{e.when}</dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>{e.place}</dd>
                </div>
              </dl>
              <p>
                <a className="link" href={`/timeline/#${e.slug}`}>
                  See it on the timeline
                </a>
              </p>
            </div>
            <div className="span-6 start-7">
              {e.photo ? (
                <div className="frame frame--photo ev-photo">
                  <Photo id={e.photo} alt={e.alt ?? ""} className="frame__img" sizes="(max-width: 1023px) 100vw, 628px" eager />
                </div>
              ) : e.at ? (
                <MiniMap at={e.at} label={e.place} />
              ) : (
                <div className="ev-year" aria-hidden="true">
                  {e.when}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="ev-story" aria-labelledby="story-h">
          <div className="wrap grid grid--top">
            <div className="span-6 stack-5">
              <h2 id="story-h">What happened</h2>
              {e.body.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <div className="span-5 start-8 stack-6">
              {e.people && (
                <div className="stack-4">
                  <h3>People</h3>
                  <ul className="rows">
                    {e.people.map((p) => (
                      <li key={p.name}>
                        <span className="rows__name">{p.name}</span>
                        <p className="t-small muted">{p.role}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {e.photo && e.at && (
                <div className="stack-4">
                  <h3>Where</h3>
                  <MiniMap at={e.at} label={e.place} />
                </div>
              )}
            </div>
          </div>
        </section>

        <nav className="ev-pager" aria-label="Neighbouring events">
          <div className="wrap grid">
            {prev ? (
              <a className="card ev-pager__card span-6" href={`/events/${prev.slug}/`}>
                <span className="t-label muted">Before · {prev.when}</span>
                <span className="t-card">{prev.title}</span>
              </a>
            ) : (
              <span className="span-6" />
            )}
            {next && (
              <a className="card ev-pager__card ev-pager__card--next span-6 start-7" href={`/events/${next.slug}/`}>
                <span className="t-label muted">After · {next.when}</span>
                <span className="t-card">{next.title}</span>
              </a>
            )}
          </div>
        </nav>
      </main>
      <SiteFooter {...closePhoto} />
    </>
  );
}
