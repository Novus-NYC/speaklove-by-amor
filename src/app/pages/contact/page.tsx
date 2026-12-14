import { Review } from "@/lib/components/review";
import { links, c, pending } from "@/lib/content";
import { Picture, Message, meta } from "@/lib/components/ui";
export const metadata = meta("contact");
export default function Contact() {
  return (
    <>
      <section className="contact blue">
        <div>
          <h1>{c.message}</h1>
          <p>{c.contact}</p>
          <Message />
          <a className="path" href={links.youtube[0]}>
            {links.youtube[1]} ↗
          </a>
        </div>
        <Picture id="portrait" priority />
      </section>
      <Review notes={[pending.contact]} />
    </>
  );
}
