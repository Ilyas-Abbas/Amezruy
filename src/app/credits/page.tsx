import type { Metadata } from "next";
import { photos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Photograph credits | Amezruy",
  description: "Every photograph on Amezruy, its photographer, its licence and its page on Wikimedia Commons.",
};

export default function CreditsPage() {
  const list = Object.entries(photos);
  return (
    <main id="top" className="credits-page">
      <section className="tl-head" aria-labelledby="credits-h">
        <div className="wrap stack-6">
          <h1 id="credits-h">Photograph credits</h1>
          <p className="t-lead measure">
            All {list.length} photographs are files from Wikimedia Commons, used under the licence each one carries. Some are resized or cropped.
          </p>
          <ul className="rows measure-wide">
            {list.map(([id, p]) => (
              <li key={id}>
                <span className="rows__name">
                  <a className="link" href={p.page}>
                    {p.title}
                  </a>
                </span>
                <p className="t-small muted">
                  {p.by} ·{" "}
                  {p.licenceUrl ? (
                    <a className="link" href={p.licenceUrl}>
                      {p.licence}
                    </a>
                  ) : (
                    p.licence
                  )}
                </p>
              </li>
            ))}
          </ul>
          <p>
            <a className="link" href="/">
              Back to the home page
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
