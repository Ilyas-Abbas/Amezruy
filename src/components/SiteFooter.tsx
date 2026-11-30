import { eras, events } from "@/data/history";
import { Arrow } from "./Arrow";
import { Photo } from "./Photo";
import { Logo } from "./Logo";
import { shortEra } from "@/data/short";

type Props = { photo?: string; alt?: string };

/** footer.closing: close-photo (row 1) and footer-columns (row 2), one screen. */
export function SiteFooter({
  photo = "f126837721",
  alt = "Stone tombs and columns of ancient Tipasa on the shore, the Chenoua mountain across the bay",
}: Props) {
  return (
    <footer className="footer closing g2m" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--photo">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">All {events.length} events on one timeline</h2>
              <p className="t-lead">Filter by era or theme, or jump to any year from 2.4 million years ago to 2024.</p>
            </div>
            <a className="btn btn--primary" href="/timeline/">
              See the timeline
              <Arrow />
            </a>
          </div>
          <div className="close__media">
            <Photo id={photo} alt={alt} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 1280px" portrait />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo />
              <p className="footer__lede">Amezruy is the Kabyle word for history. This site tells Algeria&rsquo;s in {events.length} events.</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Before 1516</h3>
              <ul>
                {eras.slice(0, 4).map((e) => (
                  <li key={e.id}>
                    <a href={`/timeline/#${e.id}`}>{shortEra[e.id]}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Since 1516</h3>
              <ul>
                {eras.slice(4).map((e) => (
                  <li key={e.id}>
                    <a href={`/timeline/#${e.id}`}>{shortEra[e.id]}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Explore</h3>
              <ul>
                <li><a href="/#map">Map</a></li>
                <li><a href="/#quiz">Quiz</a></li>
                <li><a href="/#sources">Sources</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Amezruy</span>
            <span className="footer__made">
              Made by{" "}
              <a href="https://ilyas-abbas-portfolio.vercel.app/" target="_blank" rel="noopener">
                Ilyas .A
              </a>
            </span>
            <a className="credits" href="/credits/">
              Photographs via Wikimedia Commons
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
