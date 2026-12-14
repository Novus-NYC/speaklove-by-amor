import { Review } from "@/lib/components/review";
import Viewer from "@/lib/components/viewer";
import { works, c, pending } from "@/lib/content";
import { Picture, Message, meta } from "@/lib/components/ui";
export const metadata = meta("gallery");
export default function Gallery() {
  return (
    <>
      <section className="title">
        <h1>{c.art}</h1>
      </section>
      {works.map(({ title, image, text }, i) => (
        <section
          key={title}
          className={"work " + ["blue", "reverse", "dark", "reverse", "red"][i]}
        >
          {!image && i === 2 && <h2>{title}</h2>}
          {image && (
            <Viewer id={image}>
              <Picture priority={!i} id={image} />
            </Viewer>
          )}
          <div>
            {i !== 2 && <h2>{title}</h2>}
            <p>{text}</p>
            <Message piece={title} />
          </div>
        </section>
      ))}
      <section>
        <h3>{c.support}</h3>
      </section>
      <Review
        notes={[pending.art, pending.merch, pending.hoodie, pending.bags]}
      />
    </>
  );
}
