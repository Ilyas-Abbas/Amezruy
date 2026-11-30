import { eras } from "@/data/history";
import { Photo } from "./Photo";
import { Logo } from "./Logo";

/** nav-mega: one fixed opaque bar; "Eras" opens a panel of era links and one picture card. */
export function SiteHeader() {
  const half = Math.ceil(eras.length / 2);
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/#eras">
              Eras{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {[eras.slice(0, half), eras.slice(half)].map((col, i) => (
                  <div className="menu-col span-4" key={i}>
                    <p className="t-label">{i === 0 ? "Before 1516" : "From 1516"}</p>
                    {col.map((era) => (
                      <a href={`/timeline/#${era.id}`} key={era.id}>
                        {era.name}
                        <span>{era.span}</span>
                      </a>
                    ))}
                  </div>
                ))}
                <a className="menu-card span-3 start-10" href="/events/juba-ii/">
                  <div className="panel">
                    <Photo id="f4426597" className="frame__img" alt="The bay of Cherchell under Mount Chenoua" sizes="300px" eager />
                  </div>
                  <span className="t-card">Juba II&rsquo;s capital</span>
                  <span className="t-small muted">Cherchell, 25 BCE</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/timeline/">Timeline</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/#map">Map</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/#quiz">Quiz</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="/#sources">Sources</a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/timeline/">
            See the timeline
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
