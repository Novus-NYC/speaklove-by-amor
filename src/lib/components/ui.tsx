import { titles } from "../content";
import Image from "next/image";
import Link from "next/link";
import { brand, heart, newTab, pages, photos, c, nav } from "../content";
export function meta(key: keyof typeof pages) {
  const [, description] = pages[key],
    title = titles[key] + " | " + brand;
  return { title, description, openGraph: { title, description } };
}
export function Picture({
  id,
  priority = false,
  sizes = "(max-width:800px) 84vw, 42vw",
}: {
  id: keyof typeof photos;
  priority?: boolean;
  sizes?: string;
}) {
  const [file, width, height, alt] = photos[id];
  return (
    <Image
      priority={priority}
      loading={
        priority || id === "portrait" || id === "hoodie" ? "eager" : undefined
      }
      fetchPriority={priority ? "high" : undefined}
      className={id}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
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

      href={nav.href}
    >
      {piece ? c.ask : nav.cta}
      <span className="sr-only">
        {piece && " · " + piece}
        {newTab}
      </span>{" "}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
export function Path({ page }: { page: Exclude<keyof typeof pages, "home"> }) {
  return (
    <Link className="path" href={"/" + page}>
      {page === "gallery" ? c.gallery : pages[page][0]}{" "}
      <span aria-hidden="true">→</span>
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
      <path pathLength="1" d={heart} />
    </svg>
  );
}
