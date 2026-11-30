import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { TimelineExplorer } from "@/components/TimelineExplorer";
import { eras, events, themes } from "@/data/history";
import { shortEra } from "@/data/short";

export const metadata: Metadata = {
  title: "Timeline of Algerian history, from prehistory to 2024 | Amezruy",
  description: `All ${events.length} events of Algerian history in eight eras, searchable by place, person, theme and year.`,
};

export default function TimelinePage() {
  return (
    <>
      <main id="top" className="tl">
        <section className="tl-head" aria-labelledby="tl-h">
          <div className="wrap">
            <h1 id="tl-h">Timeline of Algerian history</h1>
            <p className="t-lead measure">
              {events.length} events in eight eras, from 2.4 million years ago to 2024. Search a name or a place, filter by theme, or jump straight to a year.
            </p>
            <TimelineExplorer eras={eras} events={events} themes={themes} short={shortEra} />
          </div>
        </section>
      </main>
      <SiteFooter photo="f4426597" alt="The bay of Cherchell, ancient Caesarea, under Mount Chenoua" />
    </>
  );
}
