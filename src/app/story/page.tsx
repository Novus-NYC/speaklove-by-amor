import { Review } from "@/lib/components/review";
import { c, pending, pages, links } from "@/lib/content";
import { Path, Picture, Mark, meta } from "@/lib/components/ui";
export const metadata = meta("story");
export default function Story() {
  return (
    <>
      <section className="story">
        <div>
          <h1>{pages.story[0]}</h1>
          <Mark />
          <h2 className="h3">{c.who}</h2>
          <p>{c.history}</p>
          <blockquote>“{c.pride}”</blockquote>
        </div>
        <Picture id="light" priority />
      </section>
      <section className="blue prayer">
        <p>{c.therapy}</p>
        <blockquote>“{c.prayer}”</blockquote>
        <Path page="gallery" />
      </section>
      <section className="row">
        <h2>{c.movement}</h2>
        <div>
          <p>{c.origin}</p>
          <p>“{c.missionQuote}”</p>
          <p>“{c.change}”</p>
          <a className="path" href={links.youtube[0]}>
            {c.hear} <span aria-hidden="true">↗</span>
          </a>
          <Path page="community" />
        </div>
      </section>
      <Review notes={[pending.mission, pending.family, pending.video]} />
    </>
  );
}
