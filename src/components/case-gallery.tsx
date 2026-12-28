"use client";

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Visual } from "@/content";

export function CaseGallery({ images }: { images: Visual[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lastControl = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState(0);

  function open(index: number, control: HTMLButtonElement) {
    setActive(index);
    lastControl.current = control;
    dialog.current?.showModal();
  }
  const move = (offset: number) => setActive((current) => (current + offset + images.length) % images.length);
  function keys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }
  const current = images[active];
  return (
    <section id="gallery" className="case-gallery" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">Project gallery</h2>
      <div className="case-gallery-grid">
        {images.map((image, index) => (
          <figure key={image.src}>
            <button className="gallery-image" onClick={(event) => open(index, event.currentTarget)} type="button" aria-label={"Enlarge " + image.alt}>
              <img src={image.src.replace(/\.webp$/, "-small.webp")} alt={image.alt} loading="lazy" decoding="async" width={640} height={400} />
              <span className="gallery-expand"><Maximize2 size={19} /></span>
            </button>
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog className="gallery-dialog" ref={dialog} aria-label="Expanded project gallery" onKeyDown={keys}
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }} onClose={() => lastControl.current?.focus()}>
        <div className="gallery-dialog-inner">
          <div className="gallery-dialog-bar">
            <p className="micro" aria-live="polite">{active + 1} / {images.length}</p>
            <button autoFocus type="button" onClick={() => dialog.current?.close()} aria-label="Close gallery"><X size={22} /></button>
          </div>
          <figure>
            <img key={current.src} src={current.src} alt={current.alt} width={1240} height={775} loading="lazy" />
            <figcaption>{current.caption || current.alt}</figcaption>
          </figure>
          {images.length > 1 && <div className="gallery-dialog-actions">
            <button type="button" onClick={() => move(-1)} aria-label="Previous gallery image"><ArrowLeft size={21} /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next gallery image"><ArrowRight size={21} /></button>
          </div>}
        </div>
      </dialog>
    </section>
  );
}
