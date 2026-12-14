import { Review } from "@/lib/components/review";
import { c, pending, pages, press } from "@/lib/content";
import { Message, Mark, meta } from "@/lib/components/ui";
export const metadata = meta("community");
export default function Community() {
  return (
    <>
      <section className="red outreach">
        <h1>{pages.community[0]}</h1>
        <Mark />
        <p>{c.help}</p>
        <Message />
      </section>
      <section className="quote">
        <blockquote>“{c.quote}”</blockquote>
        <p>{c.who}</p>
      </section>
      <section className="blue feature">
        <h2 className="h3">{c.press}</h2>
        <div>
          {press.map(([url, title]) => (
            <a key={url} href={url}>
              {title}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2>{c.helpTitle}</h2>
        <p>{c.supportAction}</p>
        <Message />
      </section>
      <Review
        notes={[pending.work, pending.volunteer, pending.patrol, pending.bully]}
      />
    </>
  );
}
