import type { Metadata } from "next";
import Link from "next/link";
import { brand, c, pages } from "@/lib/content";
import { Mark, Message } from "@/lib/components/ui";
export const metadata: Metadata = { title: c.missing + " | " + brand };
export default function NotFound() {
  return (
    <section className="missing blue">
      <div>
        <h1>{c.missing}</h1>
        <Mark />
        <p>{c.missingText}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Message />
          <Link className="path" href="/">
            {pages.home[0]} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
