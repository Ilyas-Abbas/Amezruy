"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Era, Event, Theme } from "@/data/history";
import { Photo } from "./Photo";

type Props = {
  eras: Era[];
  events: Event[];
  themes: { id: Theme; label: string }[];
  short: Record<string, string>;
};

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "")
    .toLowerCase();

/** Reads "202 BCE", "-202", "1830", "2.4 million" as a year on the timeline's scale. */
function parseYear(raw: string): number | null {
  const s = raw.trim().toLowerCase();
  if (!s) return null;
  const million = s.match(/([\d.,]+)\s*(million|m)\b/);
  if (million) return -parseFloat(million[1].replace(",", ".")) * 1_000_000;
  const n = s.match(/-?\d[\d,]*/);
  if (!n) return null;
  let y = parseInt(n[0].replace(/,/g, ""), 10);
  if (/bce|bc|av/.test(s) && y > 0) y = -y;
  return y;
}

export function TimelineExplorer({ eras, events, themes, short }: Props) {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<Theme | null>(null);
  const [yearText, setYearText] = useState("");
  const [yearError, setYearError] = useState("");
  const [flash, setFlash] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const q = fold(query.trim());
    return new Set(
      events
        .filter((e) => (theme ? e.themes.includes(theme) : true))
        .filter((e) =>
          q
            ? fold([e.title, e.place, e.when, e.summary, ...(e.people?.map((p) => p.name) ?? [])].join(" ")).includes(q)
            : true,
        )
        .map((e) => e.slug),
    );
  }, [events, query, theme]);

  // Open on the event or era named in the address (#bejaia, #regency), highlighted for a moment.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && events.some((e) => e.slug === id)) {
      const t = setTimeout(() => setFlash(id), 0);
      return () => clearTimeout(t);
    }
  }, [events]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2400);
    return () => clearTimeout(t);
  }, [flash]);

  const goTo = (slug: string) => {
    const el = document.getElementById(slug);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", `#${slug}`);
    el.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    setFlash(slug);
  };

  const jump = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const y = parseYear(yearText);
    if (y === null) {
      setYearError("Write a year as a number, such as 1830 or 202 BCE.");
      return;
    }
    setYearError("");
    setQuery("");
    setTheme(null);
    const nearest = events.reduce((best, ev) => (Math.abs(ev.year - y) < Math.abs(best.year - y) ? ev : best), events[0]);
    // wait one frame so a cleared filter has rendered every row
    requestAnimationFrame(() => goTo(nearest.slug));
  };

  // Arrow keys move between visible events once one of them has the focus.
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = [...(listRef.current?.querySelectorAll<HTMLAnchorElement>(".tl-event:not([hidden]) .tl-event__title a") ?? [])];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0) return;
    e.preventDefault();
    const next = links[Math.max(0, Math.min(links.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))];
    next.focus();
    next.closest("li")?.scrollIntoView({ block: "nearest" });
  };

  const total = matches.size;

  return (
    <>
      <div className="tl-tools">
        <div className="tl-tools__row">
          <div className="field">
            <label htmlFor="tl-search">Search events, places and people</label>
            <input
              id="tl-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              placeholder="Tlemcen, Dihya, 1957"
            />
          </div>
          <form className="field tl-jump" onSubmit={jump} noValidate>
            <label htmlFor="tl-year">Jump to a year</label>
            <div className="tl-jump__row">
              <input
                id="tl-year"
                type="text"
                inputMode="text"
                value={yearText}
                onChange={(e) => setYearText(e.target.value)}
                aria-invalid={yearError ? true : undefined}
                aria-describedby="tl-year-err"
                placeholder="1830 or 202 BCE"
                autoComplete="off"
              />
              <button className="btn btn--secondary" type="submit">
                Find the year
              </button>
            </div>
            <p className="field__error" id="tl-year-err" hidden={!yearError}>
              {yearError}
            </p>
          </form>
        </div>
        <div className="tl-themes" role="group" aria-label="Theme">
          <button type="button" className="tl-chip" aria-pressed={theme === null} onClick={() => setTheme(null)}>
            Every theme
          </button>
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tl-chip"
              aria-pressed={theme === t.id}
              onClick={() => setTheme(theme === t.id ? null : t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <nav className="tl-ribbon" aria-label="Eras">
          {eras.map((era) => {
            const list = events.filter((e) => e.era === era.id);
            return (
              <a key={era.id} className="tl-ribbon__era" href={`#${era.id}`} style={{ flexGrow: list.length }}>
                <span className="tl-ribbon__name">{short[era.id]}</span>
                <span className="tl-ribbon__ticks" aria-hidden="true">
                  {list.map((e) => (
                    <i key={e.slug} className={matches.has(e.slug) ? "is-on" : undefined} />
                  ))}
                </span>
              </a>
            );
          })}
        </nav>
        <p className="t-small muted" aria-live="polite">
          {total === events.length ? `All ${total} events` : `${total} of ${events.length} events match`}
        </p>
      </div>

      <div className="tl-list" ref={listRef} onKeyDown={onKey}>
        {total === 0 && (
          <p className="tl-empty">
            No event matches &ldquo;{query}&rdquo;{theme ? " in this theme" : ""}. Try a place, a person or a year.
          </p>
        )}
        {eras.map((era) => {
          const list = events.filter((e) => e.era === era.id);
          const shown = list.filter((e) => matches.has(e.slug)).length;
          return (
            <section key={era.id} id={era.id} className="tl-era" hidden={shown === 0} aria-labelledby={`${era.id}-h`}>
              <div className="tl-era__head grid grid--top">
                <div className="span-6 stack-4">
                  <p className="t-label muted">{era.span}</p>
                  <h2 id={`${era.id}-h`}>{era.name}</h2>
                  <p>{era.summary}</p>
                </div>
                <div className="span-6 start-7 frame frame--photo tl-era__photo">
                  <Photo id={era.photo} alt={era.alt} className="frame__img" sizes="(max-width: 1023px) 100vw, 628px" />
                </div>
              </div>
              <ol className="tl-events">
                {list.map((e) => (
                  <li
                    key={e.slug}
                    id={e.slug}
                    className={flash === e.slug ? "tl-event is-flash" : "tl-event"}
                    hidden={!matches.has(e.slug)}
                  >
                    <p className="tl-event__when">{e.when}</p>
                    <div className="tl-event__body">
                      <h3 className="tl-event__title">
                        <a href={`/events/${e.slug}/`}>{e.title}</a>
                      </h3>
                      <p className="t-small muted">{e.place}</p>
                      <p>{e.summary}</p>
                    </div>
                    {e.photo && e.photo !== era.photo ? (
                      <div className="tl-event__pic frame frame--photo">
                        <Photo id={e.photo} alt={e.alt ?? ""} className="frame__img" sizes="(max-width: 639px) 100vw, 302px" />
                      </div>
                    ) : (
                      <div className="tl-event__pic tl-event__pic--none" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
