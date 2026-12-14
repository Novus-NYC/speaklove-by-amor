import { links, c } from "@/lib/content";
import { Picture, Message, meta } from "@/lib/components/ui";
export const metadata = meta("contact");
export default function Contact() {
  return (
    <>
      <section className="contact blue">
        <div>
          <h1>{c.message}</h1>
          <p>{c.inquiry}</p>
          <Message />
          <a className="path" href={links.youtube[0]}>
            {links.youtube[1]} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <Picture id="hoodie" priority />
      </section>
    </>
  );
}
