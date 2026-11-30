import { Arrow } from "@/components/Arrow";
import { EraMap } from "@/components/EraMap";
import { Photo } from "@/components/Photo";
import { Quiz, type Question } from "@/components/Quiz";
import { SiteFooter } from "@/components/SiteFooter";
import { eras, events } from "@/data/history";
import { photos } from "@/data/photos";
import { shortEra } from "@/data/short";

const short = shortEra;

const chapters = [
  {
    title: "202 BCE: Massinissa unites Numidia",
    text: "After the battle of Zama, Massinissa joined the two Numidian kingdoms and ruled them from Cirta, today's Constantine, for 54 years.",
    photo: "f126838032",
    alt: "A stone gateway and walls of the Numidian hill town of Tiddis, near Constantine",
  },
  {
    title: "1516: Algiers becomes a capital",
    text: "The Barbarossa brothers took the city and tied it to the Ottoman Empire. For three centuries it ruled a state close to today's borders.",
    photo: "f62087833",
    alt: "The twin towers of the Ketchaoua Mosque, built in the Casbah of Algiers in 1612",
  },
  {
    title: "1830: France lands at Sidi Fredj",
    text: "Algiers fell on 5 July 1830. Conquering the rest took more than forty years, against Abdelkader, Fatma N'Soumer and El Mokrani.",
    photo: "f132765581",
    alt: "A French print of 1830 showing warships bombarding Algiers and troops storming the city",
  },
  {
    title: "1962: Independence",
    text: "After seven and a half years of war, 99.72 percent voted yes on 1 July. Independence came on 5 July, 132 years after the fall of Algiers.",
    photo: "f98125025",
    alt: "The Martyrs' Memorial in Algiers seen through orange trees and palms",
  },
];

const questions: Question[] = [
  {
    q: "What do the oldest paintings of the Tassili n'Ajjer show?",
    options: ["Camel caravans", "A green Sahara with giraffes and cattle", "Roman soldiers", "Ships at sea"],
    answer: 1,
    why: "The earliest art shows wild animals and herds from when the Sahara was savanna. Camels come last.",
    slug: "tassili-rock-art",
    photo: "f47427525",
    alt: "Cattle engraved into a sandstone rock face in the Tassili n'Ajjer",
  },
  {
    q: "Which mathematician learned Hindu-Arabic numerals as a boy in Béjaïa?",
    options: ["Al-Khwarizmi", "Euclid", "Leonardo of Pisa, called Fibonacci", "Omar Khayyam"],
    answer: 2,
    why: "His father worked at the customs house there around 1190, and he took the numerals back to Europe in 1202.",
    slug: "bejaia",
    photo: "f78980141",
    alt: "The bay of Béjaïa and its port seen from Mount Gouraya",
  },
  {
    q: "Who is thought to be buried in the Royal Mausoleum of Mauretania?",
    options: ["Juba II and Cleopatra Selene", "Jugurtha", "Saint Augustine", "Hayreddin Barbarossa"],
    answer: 0,
    why: "The round tomb near Tipaza is traditionally linked to the king and queen who ruled from Cherchell.",
    slug: "juba-ii",
    photo: "f62087872",
    alt: "The round stone Royal Mausoleum of Mauretania on its hill near Tipaza",
  },
  {
    q: "Why was a whole walled city built next to Tlemcen around 1300?",
    options: ["As a summer palace", "To house pilgrims", "As a Roman colony", "As the camp of an eight-year siege"],
    answer: 3,
    why: "The Marinid sultan turned his siege camp into Mansourah, with walls, a palace and a mosque.",
    slug: "mansourah",
    photo: "f153565802",
    alt: "Half of the stone minaret of the Mansourah mosque against a blue sky",
  },
  {
    q: "When did Spain finally leave Oran?",
    options: ["1541", "1792", "1830", "1962"],
    answer: 1,
    why: "Spain held Oran on and off from 1509 and left for good in 1792, after an earthquake.",
    slug: "spanish-oran",
    photo: "f82552005",
    alt: "Fort Santa Cruz on its mountain above the port of Oran",
  },
  {
    q: "Which town of the M'zab valley was founded first?",
    options: ["Beni Isguen", "Ghardaïa", "El Atteuf", "Melika"],
    answer: 2,
    why: "El Atteuf dates from 1012. Beni Isguen, the youngest of the five, from 1347.",
    slug: "mzab",
    photo: "f144094655",
    alt: "The houses of the ksar of Beni Isguen climbing a hill in the M'zab valley",
  },
  {
    q: "What did Emir Abdelkader do in Damascus in 1860?",
    options: ["He sheltered thousands of Christians during riots", "He wrote the Muqaddimah", "He signed the Treaty of the Tafna", "He founded the FLN"],
    answer: 0,
    why: "In exile in Damascus, he and his men protected Christians from the mob, and the world honoured him for it.",
    slug: "abdelkader",
    photo: "f131532859",
    alt: "A 19th-century photograph of Emir Abdelkader in a white burnous",
  },
  {
    q: "What did the bombardment of Algiers in 1816 force the dey to do?",
    options: ["Hand over the city to France", "Free more than a thousand captives", "Leave the Ottoman Empire", "Give up Oran"],
    answer: 1,
    why: "Lord Exmouth's British and Dutch fleet shelled the harbour for a day until the dey agreed.",
    slug: "bombardment-1816",
    photo: "f84932593",
    alt: "An engraving of British and Dutch warships firing on Algiers in 1816",
  },
];

export default function Home() {
  const hero = photos.f62087295;
  return (
    <>
      <main id="top">
        <section className="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
          <picture className="hero__bg" data-phone-fill style={{ "--ly-pos": "62% 50%" } as React.CSSProperties}>
            {hero.phone && <source media="(max-width: 639px)" srcSet={`${hero.phone} 780w`} sizes="100vw" />}
            <img
              src={hero.srcs[hero.srcs.length - 1][1]}
              srcSet={hero.srcs.map(([w, s]) => `${s} ${w}w`).join(", ")}
              sizes="100vw"
              width={hero.w}
              height={hero.h}
              alt="The paved main street of Timgad, lined with Roman columns, running to Trajan's Arch"
              fetchPriority="high"
              decoding="async"
              data-source="stand-in"
              data-subject={hero.title}
            />
          </picture>
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h">Algerian history on one timeline</h1>
                <p className="hero__lead">
                  {events.length} events, from stone tools made near Sétif 2.4 million years ago to the Hirak of 2019. Each has its date, its place and the people in it.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="/timeline/">
                    See the timeline
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href="#quiz">
                    Start the quiz
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="eras" aria-labelledby="eras-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="eras-h">
                Eight eras of Algerian history. <span className="muted">Each opens on the timeline with its events.</span>
              </h2>
            </div>
            <div className="grid grid--top fill" data-peek>
              <ul className="rows span-6">
                {eras.map((era) => (
                  <li data-peek-to={era.id} key={era.id} tabIndex={0}>
                    <span className="rows__name">{era.name}</span>
                    <p className="eras__line">{era.line}</p>
                    <span className="rows__value muted">{era.span.replace(" to ", " – ").replace("About ", "c. ")}</span>
                  </li>
                ))}
                <li className="eras__more">
                  <a className="link" href="/timeline/">
                    See every era on the timeline
                  </a>
                </li>
              </ul>
              <div className="frame frame--photo frame--fill span-6 start-7">
                {eras.map((era, i) => (
                  <Photo
                    key={era.id}
                    id={era.photo}
                    alt={era.alt}
                    className="frame__img"
                    sizes={"(max-width: 639px) 100vw, (max-width: 1023px) 150vw, 940px"}
                    hidden={i > 0}
                    peek={era.id}
                    portrait
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="turning-points" data-moment="photo-chapters" aria-labelledby="turning-h">
          <div className="wrap mo-ph">
            <div className="mo-ph__head">
              <h2 id="turning-h">Four dates that made Algeria</h2>
              <p>From a Numidian kingdom to an independent republic, in about 2,200 years.</p>
            </div>
            <ol className="mo-ph__list">
              {chapters.map((c) => (
                <li className="mo-ph__ch" key={c.title}>
                  <figure className="mo-ph__pic">
                    <Photo id={c.photo} alt={c.alt} sizes="(max-width: 639px) 100vw, 1280px" portrait />
                  </figure>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section ground-inverse" id="map" aria-labelledby="map-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="map-h">Events on the map</h2>
            </div>
            <EraMap eras={eras} events={events} short={short} />
          </div>
        </section>

        <section className="section statement" id="statement" data-moment="word-highlight" aria-label="Algeria in one sentence">
          <div className="wrap">
            <p className="t-label">In one sentence</p>
            <p className="mo-wh__text">
              Numidian kings, Roman governors, Vandals, Byzantines, caliphs, Amazigh dynasties, Ottoman deys and French governors all ruled
              parts of this land. Since 5 July 1962 it has been <strong>one independent country</strong>.
            </p>
          </div>
        </section>

        <section className="section" id="quiz" aria-labelledby="quiz-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="quiz-h">
                Eight questions on Algerian history. <span className="muted">Each answer links to its event.</span>
              </h2>
            </div>
            <Quiz questions={questions} />
          </div>
        </section>

        <section className="section" id="sources" aria-labelledby="sources-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="sources-h">How this timeline was made</h2>
            </div>
            <div className="grid grid--top fill">
            <div className="faq span-6">
              <div className="faq__item">
                <h3>Dates from histories, UNESCO and digs</h3>
                <p>
                  From standard histories of North Africa and Algeria, UNESCO&rsquo;s World Heritage listings and published excavation reports. Where
                  historians disagree, the entry gives the range.
                </p>
              </div>
              <div className="faq__item">
                <h3>Approximate dates before 1000 BCE</h3>
                <p>Dates before writing come from lab methods with wide margins, and early chronicles often disagree by a few years. The timeline shows that.</p>
              </div>
              <div className="faq__item">
                <h3>Photos and their licences</h3>
                <p>
                  Each is a licensed file from Wikimedia Commons. The{" "}
                  <a className="link" href="/credits/">
                    credits page
                  </a>{" "}
                  names every photographer and licence.
                </p>
              </div>
              <div className="faq__item">
                <h3>Spellings of names in this history</h3>
                <p>The common English or French spelling, with the Amazigh or Arabic name beside it where it is well known, as in Kusaila (Aksel).</p>
              </div>
            </div>
            <div className="frame frame--photo frame--fill span-6 start-7">
              <Photo
                id="f48882308"
                alt="Stone blocks and columns of the ruins of Hippo Regius, Augustine's town, under green hills"
                className="frame__img"
                portrait
                sizes={"(max-width: 639px) 100vw, (max-width: 1023px) 150vw, 940px"}
              />
            </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
