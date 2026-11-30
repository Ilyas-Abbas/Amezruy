"use client";

import { useState } from "react";
import { Photo } from "./Photo";

export type Question = {
  q: string;
  options: string[];
  answer: number;
  why: string;
  slug: string;
  photo: string;
  alt: string;
};

/** One question at a time beside its photograph; the answer shows at once with a link to its event. */
export function Quiz({ questions }: { questions: Question[] }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = n >= questions.length;
  const item = questions[Math.min(n, questions.length - 1)];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === item.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setPicked(null);
    setN((x) => x + 1);
  };
  const restart = () => {
    setPicked(null);
    setScore(0);
    setN(0);
  };

  return (
    <div className="grid grid--top quiz">
      <div className="span-6 quiz__panel">
        {done ? (
          <div className="stack-4" aria-live="polite">
            <p className="t-label muted">Your score</p>
            <p className="quiz__score">
              {score} of {questions.length}
            </p>
            <p>
              {score === questions.length
                ? "Every answer right. Every other event on the timeline has its own page too."
                : "Each answer links to its event, so the ones you missed are one click away."}
            </p>
            <div className="btn-row">
              <button type="button" className="btn btn--secondary" onClick={restart}>
                Start the quiz again
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="t-label muted">
              Question {n + 1} of {questions.length} · {score} right so far
            </p>
            <p className="quiz__q" id="quiz-q">{item.q}</p>
            <ul className="quiz__options" aria-labelledby="quiz-q">
              {item.options.map((o, i) => {
                const state =
                  picked === null ? "" : i === item.answer ? "is-right" : i === picked ? "is-wrong" : "is-dim";
                return (
                  <li key={o}>
                    <button
                      type="button"
                      className={`quiz__option ${state}`}
                      onClick={() => choose(i)}
                      aria-disabled={picked !== null}
                    >
                      <span className="quiz__key" aria-hidden="true">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {o}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="quiz__result" aria-live="polite">
              {picked !== null && (
                <>
                  <p>
                    <strong>{picked === item.answer ? "Right." : "Not quite."}</strong> {item.why}{" "}
                    <a className="link" href={`/events/${item.slug}/`}>
                      Read the event
                    </a>
                  </p>
                  <button type="button" className="btn btn--secondary" onClick={next}>
                    {n + 1 === questions.length ? "See your score" : "Next question"}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
      <div className="span-6 start-7 frame frame--photo quiz__photo">
        <Photo
          key={item.photo}
          id={item.photo}
          alt={item.alt}
          className="frame__img"
          sizes="(max-width: 1023px) 100vw, 940px"
        />
        {/* once an answer is in, the next question's photograph starts loading out of sight */}
        {picked !== null && n + 1 < questions.length && (
          <Photo
            key={`next-${questions[n + 1].photo}`}
            id={questions[n + 1].photo}
            alt=""
            className="frame__img"
            sizes="(max-width: 1023px) 100vw, 940px"
            eager
            hidden
          />
        )}
      </div>
    </div>
  );
}
