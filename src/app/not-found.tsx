import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/content";
import { Mark, Message } from "@/lib/components/ui";
export const metadata: Metadata = { title: "Page not found | " + brand };
export default function NotFound() {
  return (
    <section className="hero blue">
      <div>
        <h1>Page not found</h1>
        <Mark />
        <p>This link may be old or mistyped. The gallery and Cindy are still a message away.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Message />
          <Link className="path" href="/">
            Home →
          </Link>
        </div>
      </div>
    </section>
  );
}
