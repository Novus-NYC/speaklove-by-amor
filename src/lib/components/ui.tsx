import Image from "next/image";
import Link from "next/link";
import { brand, pages, photos, c, nav } from "../content";
export function meta(key: keyof typeof pages) {
  const [label, description] = pages[key],
    title = label + " | " + brand;
  return { title, description, openGraph: { title, description } };
}
export function Picture({
  id,
  priority = false,
}: {
  id: keyof typeof photos;
  priority?: boolean;
}) {
  const [file, width, height, alt] = photos[id];
  return (
    <Image
      priority={priority}
      className={id}
      width={width}
      height={height}
      alt={alt}
      sizes="(max-width: 800px) 91vw, 52vw"
      src={"/photos/" + file}
    />
  );
}
export function Message({ piece }: { piece?: string }) {
  return (
    <a
      className="btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={piece ? c.ask + " · " + piece : undefined}
      href={nav.href}
    >
      {piece ? c.ask : nav.cta} ↗
    </a>
  );
}
export function Path({ page }: { page: Exclude<keyof typeof pages, "home"> }) {
  return (
    <Link className="path" href={"/pages/" + page}>
      {page === "gallery" ? c.gallery : pages[page][0]} →
    </Link>
  );
}
export function Mark() {
  return (
    <svg
      viewBox="0 0 280 44"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 28Q24 6 40 23T74 22T111 21T146 20Q164 6 185 22L203 38C175 6 198 1 205 16C221-7 232 12 203 38Q228 11 239 21T274 17" />
    </svg>
  );
}
