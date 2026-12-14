import { Review } from "@/lib/components/review";
import { c, pending } from "@/lib/content";
import { Path, Picture, Message, Mark, meta } from "@/lib/components/ui";
export const metadata = meta("home");
export default function Home() {
  return (
    <>
      <section className="hero blue">
        <div>
          <h1>
            {c.kind}
            <br />
            {c.love}
          </h1>
          <Mark />
          <p>{c.intro}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Message />
            <Path page="gallery" />
          </div>
        </div>
        <div className="collage">
          <Picture id="flag" priority />
          <Picture id="portrait" priority />
        </div>
      </section>
      <section className="preview">
        <Picture id="wall" />
        <div>
          <h2>{c.island}</h2>
          <Path page="gallery" />
        </div>
      </section>
      <section className="red text-center">
        <h2>{c.bio}</h2>
        <p>“{c.prayer}”</p>
        <Path page="about" />
      </section>
      <section className="row">
        <h2>{c.movement}</h2>
        <div>
          <p className="lead">“{c.change}”</p>
          <p>{c.support}</p>
          <Path page="community" />
        </div>
      </section>
      <Review notes={[pending.bio]} />
    </>
  );
}
