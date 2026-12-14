"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { photos, c } from "../content";
export default function Viewer({
  id,
  children,
}: {
  id: keyof typeof photos;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [file, width, height, alt] = photos[id];
  return (
    <>
      <button
        type="button"
        className="enlarge"
        aria-haspopup="dialog"
        aria-label={c.expand + " · " + alt}
        onClick={() => {
          setLoaded(true);
          dialog.current?.showModal();
          dialog.current?.querySelector("button")?.focus();
        }}
      >
        {children}
        <span>
          {c.expand} <span aria-hidden="true">⤢</span>
        </span>
      </button>
      <dialog
        className="viewer"
        role="dialog"
        aria-modal="true"
        onKeyDown={(e) => {
          if (e.key === "Tab") e.preventDefault();
        }}
        aria-label={alt}
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button onClick={() => dialog.current?.close()}>
          {c.closePhoto} <span aria-hidden="true">×</span>
        </button>
        {loaded && (
          <Image
            src={"/photos/" + file}
            width={width}
            height={height}
            sizes="100vw"
            loading="eager"
            alt={alt}
          />
        )}
      </dialog>
    </>
  );
}
