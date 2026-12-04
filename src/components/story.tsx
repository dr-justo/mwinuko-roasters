import Image from "next/image";

import { StoryMotion } from "@/components/story-motion";
import { CHAPTERS } from "@/content/story";

export function Story() {
  return (
    <section id="story" aria-labelledby="story-title">
      <div className="wrap story-head">
        <p className="label text-[var(--ochre)]">From the slope to the cup</p>
        <h2 id="story-title" className="display story-title mt-4">
          Four steps, and a number for <em>each</em>.
        </h2>
      </div>

      <div className="chapters">
        <div className="rail" aria-hidden="true">
          <ol>
            {CHAPTERS.map((chapter, i) => (
              <li key={chapter.id} className="label" data-rail data-on={i === 0}>
                {String(i + 1).padStart(2, "0")} {chapter.name}
              </li>
            ))}
          </ol>
        </div>

        {CHAPTERS.map((chapter, i) => (
          <article
            key={chapter.id}
            className="chapter"
            data-chapter
            aria-labelledby={`chapter-${chapter.id}`}
          >
            <Image
              className="chapter-photo"
              src={chapter.photo}
              alt={chapter.alt}
              placeholder="blur"
              sizes="100vw"
              style={{ objectPosition: chapter.focus }}
            />
            <div className="wrap chapter-inner">
              <div className="chapter-copy">
                <p className="label text-[var(--ochre)]">
                  {String(i + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")} {chapter.name}
                </p>
                <p className="chapter-number num mt-4">
                  {chapter.number}
                  <small>{chapter.unit}</small>
                </p>
                <p className="label mt-3 text-[var(--cream-soft)]">{chapter.measure}</p>
                <h3 id={`chapter-${chapter.id}`} className="chapter-title mt-6">
                  {chapter.title}
                </h3>
                <p className="chapter-text mt-3">{chapter.text}</p>
              </div>
            </div>
          </article>
        ))}
        <StoryMotion />
      </div>
    </section>
  );
}
