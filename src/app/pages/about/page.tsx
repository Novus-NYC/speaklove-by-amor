import { Review } from "@/lib/components/review";
import { c, pending, pages } from "@/lib/content";
import { Path, Picture, Mark, meta } from "@/lib/components/ui";
export const metadata = meta("about");
export default function Story() {
  return (
    <>
      <section className="story">
        <Picture id="portrait" priority />
        <div>
          <h1>{pages.about[0]}</h1>
          <Mark />
          <h2 className="h3">{c.who}</h2>
          <p>{c.history}</p>
          <p>“{c.pride}”</p>
        </div>
      </section>
      <section className="blue">
        <h2>“{c.prayer}”</h2>
        <p>“{c.island}”</p>
        <Path page="gallery" />
      </section>
      <section className="row">
        <h2>{c.movement}</h2>
        <div>
          <p>{c.origin}</p>
          <p>“{c.change}”</p>
          <p>
            {c.kind} {c.love}
          </p>
          <Path page="community" />
        </div>
      </section>
      <Review notes={[pending.mission, pending.family, pending.video]} />
    </>
  );
}
