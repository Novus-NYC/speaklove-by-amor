import { Review } from "@/lib/components/review";
import Viewer from "@/lib/components/viewer";
import { works, c, pending } from "@/lib/content";
import { Picture, Message, meta, Mark } from "@/lib/components/ui";
export const metadata = meta("gallery");
function Piece({
  item,
  priority = false,
}: {
  item: (typeof works)[number];
  priority?: boolean;
}) {
  const { image, title, text } = item;
  return (
    <article className={image || "bags"}>
      {image ? (
        <Viewer id={image}>
          <Picture
            id={image}
            priority={priority}
            sizes={
              priority
                ? "(max-width:800px) 84vw, 43vw"
                : "(max-width:800px) 84vw, (max-width:1100px) 42vw, 28vw"
            }
          />
        </Viewer>
      ) : (
        <Mark />
      )}
      <h3>{title}</h3>
      <p>{text}</p>
      <Message piece={title} />
    </article>
  );
}
export default function Gallery() {
  const [flag, wall, hoodie, tee, bags] = works;
  return (
    <>
      <section className="exhibition blue">
        <h1>{c.art}</h1>
        <h2>{c.paintings}</h2>
        <div className="collection">
          <Piece item={wall} priority />
          <Piece item={flag} priority />
        </div>
      </section>
      <section className="merch">
        <h2>{c.merch}</h2>
        <div>
          <Piece item={hoodie} />
          <Piece item={tee} />
          <Piece item={bags} />
        </div>
      </section>
      <section className="red closing">
        <div>
          <h2>{c.message}</h2>
          <p>{c.support}</p>
        </div>
        <Message />
      </section>
      <Review
        notes={[pending.art, pending.merch, pending.hoodie, pending.bags]}
      />
    </>
  );
}
