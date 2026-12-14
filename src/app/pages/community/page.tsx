import { Review } from "@/lib/components/review";
import { c, pending, press, pages } from "@/lib/content";
import { Message, Mark, meta } from "@/lib/components/ui";
export const metadata = meta("community");
export default function Community() {
  return (
    <>
      <section className="red">
        <h1>{pages.community[0]}</h1>
        <Mark />
        <p>{c.help}</p>
        <Message />
      </section>
      <section className="row">
        <h2>“{c.quote}”</h2>
        <div>
          <h3>{c.press}</h3>
          {press.map(([url, label]) => (
            <a key={url} className="path" href={url}>
              {label} ↗
            </a>
          ))}
        </div>
      </section>

      <Review
        notes={[pending.work, pending.volunteer, pending.patrol, pending.bully]}
      />
    </>
  );
}
