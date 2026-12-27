"use client";

import { useCallback, useEffect, useState } from "react";
import type { ArchivePhoto } from "./photos";

interface ArchiveWallProps {
  photos: ArchivePhoto[];
}

export default function ArchiveWall({ photos }: ArchiveWallProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const formatIndex = (index: number) => String(index + 1).padStart(2, "0");

  return (
    <>
      {/* Responsive masonry: portrait and landscape photos keep their natural formats. */}
      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {photos.map((photo, index) => {
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={
                photo.src
                  ? `Open ${photo.caption ?? photo.alt}`
                  : `Preview archive frame ${formatIndex(index)}`
              }
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden border-[3px] border-black bg-[#a3a3a3] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a6290d] sm:mb-4 cursor-pointer"
            >
              {photo.src ? (
                <>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-2.5 top-2 z-10 bg-[#f7f6f2] px-1.5 py-0.5 font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.6px] text-[#261d11]">
                    {formatIndex(index)}
                  </span>
                </>
              ) : (
                <div
                  className="relative aspect-[4/3] h-full w-full"
                  style={{ backgroundColor: "#a3a3a3" }}
                >
                  <span
                    className="absolute left-2.5 top-2 z-10 font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.6px] text-[#261d11]"
                  >
                    {formatIndex(index)}
                  </span>
                </div>
              )}

              {/* Sharp Bauhaus index tag on hover for real photos */}
              {photo.src && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t-[2px] border-black bg-[#f7f6f2] px-3 py-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  <span className="truncate font-['Archivo',sans-serif] text-[11px] font-bold uppercase tracking-wide text-[#261d11]">
                    {photo.caption ?? `Frame ${formatIndex(index)}`}
                  </span>
                  <span className="ml-2 shrink-0 font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.2px] text-[#a6290d]">
                    {photo.date ?? formatIndex(index)}
                  </span>
                </div>
              )}
            </button>
          );
        })}

      </div>

      {/* Bauhaus lightbox viewer */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption ?? activePhoto.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#1a1612]/95 p-4 sm:p-8"
        >
          {/* Top bar */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex items-center justify-between gap-4 text-[#f7f6f2]"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 border border-black bg-[#a6290d]"
              />
              <span className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.6px]">
                ARCHIVE / {formatIndex(activeIndex)} —{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              className="border-[2px] border-[#f7f6f2] bg-[#f7f6f2] px-3 py-1.5 font-['Archivo',sans-serif] text-[11px] font-black uppercase tracking-[1.2px] text-[#261d11] transition-colors hover:border-[#f2b705] hover:bg-[#f2b705] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b705] cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {/* Center stage */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative my-6 flex min-h-0 flex-1 items-center justify-center gap-5"
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="hidden h-12 w-12 shrink-0 items-center justify-center border-[2px] border-[#f7f6f2] text-xl font-bold text-[#f7f6f2] transition-colors hover:border-[#f2b705] hover:bg-[#f2b705] hover:text-[#261d11] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f2b705] sm:flex cursor-pointer"
            >
              ←
            </button>

            <div className="flex max-h-full w-full max-w-4xl items-center justify-center">
              {activePhoto.src ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[75vh] w-auto max-w-full border-[3px] border-black bg-[#f7f6f2] object-contain"
                />
              ) : (
                <div
                  className="relative flex aspect-[4/3] max-h-[70vh] w-full max-w-[600px] items-center justify-center overflow-hidden border-[3px] border-black"
                  style={{ backgroundColor: "#a3a3a3" }}
                >
                  <span
                    className="relative z-10 font-['Archivo',sans-serif] text-6xl font-black tracking-tight text-[#261d11]"
                  >
                    {formatIndex(activeIndex)}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="hidden h-12 w-12 shrink-0 items-center justify-center border-[2px] border-[#f7f6f2] text-xl font-bold text-[#f7f6f2] transition-colors hover:border-[#f2b705] hover:bg-[#f2b705] hover:text-[#261d11] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f2b705] sm:flex cursor-pointer"
            >
              →
            </button>
          </div>

          {/* Bottom metadata + mobile controls */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex flex-wrap items-center justify-between gap-4 border-t-[2px] border-[#f7f6f2]/25 pt-4 text-[#f7f6f2]"
          >
            <div className="min-w-0 space-y-1">
              {activePhoto.caption && (
                <p className="font-['Archivo',sans-serif] text-sm font-bold">
                  {activePhoto.caption}
                </p>
              )}
              {(activePhoto.location || activePhoto.date) && (
                <p className="font-['Inter',sans-serif] text-[10px] uppercase tracking-[1.4px] text-[#f7f6f2]/75">
                  {[activePhoto.location, activePhoto.date]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
              {!activePhoto.caption &&
                !activePhoto.location &&
                !activePhoto.date &&
                !activePhoto.src && (
                  <p className="font-['Inter',sans-serif] text-[10px] uppercase tracking-[1.4px] text-[#f7f6f2]/65">
                    Drop an image into public/archives/ and set src in
                    app/archives/photos.ts
                  </p>
                )}
            </div>

            <div className="flex items-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="border-[2px] border-[#f7f6f2] px-3 py-1.5 font-['Archivo',sans-serif] text-xs font-bold uppercase text-[#f7f6f2] cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="border-[2px] border-[#f7f6f2] px-3 py-1.5 font-['Archivo',sans-serif] text-xs font-bold uppercase text-[#f7f6f2] cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
