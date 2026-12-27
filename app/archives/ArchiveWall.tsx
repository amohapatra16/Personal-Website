"use client";

import { useCallback, useEffect, useState } from "react";
import type { ArchivePhoto, ArchivePlacement } from "./photos";

interface ArchiveWallProps {
  photos: ArchivePhoto[];
}

const desktopPlacementClasses: Record<ArchivePlacement, string> = {
  // Band 1 (rows 1–3, 12 cols)
  "band1-feature": "lg:col-start-1 lg:col-span-6 lg:row-start-1 lg:row-span-3",
  "band1-tall": "lg:col-start-7 lg:col-span-3 lg:row-start-1 lg:row-span-2",
  "band1-right": "lg:col-start-10 lg:col-span-3 lg:row-start-2 lg:row-span-2",
  "band1-strip": "lg:col-start-7 lg:col-span-3 lg:row-start-3 lg:row-span-1",

  // Band 2 (rows 4–5, 12 cols)
  "band2-portrait": "lg:col-start-1 lg:col-span-2 lg:row-start-4 lg:row-span-2",
  "band2-wide": "lg:col-start-3 lg:col-span-5 lg:row-start-4 lg:row-span-2",
  "band2-top": "lg:col-start-10 lg:col-span-3 lg:row-start-4 lg:row-span-1",
  "band2-bottom": "lg:col-start-8 lg:col-span-5 lg:row-start-5 lg:row-span-1",

  // Band 3 (rows 6–8, 12 cols)
  "band3-left": "lg:col-start-1 lg:col-span-4 lg:row-start-6 lg:row-span-2",
  "band3-feature": "lg:col-start-7 lg:col-span-6 lg:row-start-6 lg:row-span-3",
  "band3-strip": "lg:col-start-1 lg:col-span-6 lg:row-start-8 lg:row-span-1",

  // Band 4 (rows 9–10, 12 cols)
  "band4-left": "lg:col-start-1 lg:col-span-3 lg:row-start-9 lg:row-span-2",
  "band4-mid-top": "lg:col-start-4 lg:col-span-4 lg:row-start-9 lg:row-span-1",
  "band4-mid-bottom": "lg:col-start-4 lg:col-span-4 lg:row-start-10 lg:row-span-1",
  "band4-right": "lg:col-start-10 lg:col-span-3 lg:row-start-9 lg:row-span-2",

  // Band 5 (rows 11–12, 12 cols)
  "band5-panorama": "lg:col-start-1 lg:col-span-7 lg:row-start-11 lg:row-span-2",
  "band5-top": "lg:col-start-8 lg:col-span-5 lg:row-start-11 lg:row-span-1",
  "band5-bottom": "lg:col-start-8 lg:col-span-3 lg:row-start-12 lg:row-span-1",
};

function PlaceholderMotif({
  motif,
  color,
}: {
  motif?: ArchivePhoto["motif"];
  color?: string;
}) {
  if (!motif || !color) return null;

  if (motif === "quarter-br") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[78%] w-[64%] rounded-tl-full"
        style={{ backgroundColor: color }}
      />
    );
  }

  if (motif === "quarter-tl") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[72%] w-[58%] rounded-br-full"
        style={{ backgroundColor: color }}
      />
    );
  }

  if (motif === "circle") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ backgroundColor: color }}
      />
    );
  }

  if (motif === "split-v") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/3"
        style={{ backgroundColor: color }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
      style={{ backgroundColor: color }}
    />
  );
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
      {/* 12-column asymmetrical Bauhaus poster photo wall */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:auto-rows-[132px] xl:auto-rows-[152px]">
        {photos.map((photo, index) => {
          const isLightText = photo.labelTone !== "dark";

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
              className={`group relative block w-full overflow-hidden border-[3px] border-black bg-[#e5e1d6] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a6290d] cursor-pointer ${
                desktopPlacementClasses[photo.placement]
              } ${photo.mobileAspect} lg:aspect-auto lg:h-full`}
            >
              {photo.src ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  className="relative h-full w-full"
                  style={{ backgroundColor: photo.color }}
                >
                  <PlaceholderMotif
                    motif={photo.motif}
                    color={photo.motifColor}
                  />
                  <span
                    className={`absolute left-2.5 top-2 z-10 font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.6px] ${
                      isLightText ? "text-[#f7f6f2]" : "text-[#261d11]"
                    }`}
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

        {/* Decorative Bauhaus geometric rhythm blocks (desktop poster wall) */}
        <div
          aria-hidden="true"
          className="relative hidden overflow-hidden border-[3px] border-black bg-[#a6290d] lg:col-start-10 lg:col-span-3 lg:row-start-1 lg:row-span-1 lg:block"
        >
          <div className="absolute bottom-0 right-0 h-full w-1/2 rounded-tl-full bg-[#f2b705]" />
          <div className="absolute left-3 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full border-[3px] border-black bg-[#f7f6f2]" />
        </div>

        <div
          aria-hidden="true"
          className="relative hidden overflow-hidden border-[3px] border-black bg-[#f2b705] lg:col-start-8 lg:col-span-2 lg:row-start-4 lg:row-span-1 lg:block"
        >
          <div className="absolute left-1/2 top-1/2 aspect-square h-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#261d11]" />
        </div>

        <div
          aria-hidden="true"
          className="relative hidden overflow-hidden border-[3px] border-black bg-[#2f80ed] lg:col-start-5 lg:col-span-2 lg:row-start-6 lg:row-span-2 lg:block"
        >
          <div className="absolute inset-x-0 top-0 h-1/2 bg-[#f7f6f2]" />
          <div className="absolute bottom-0 left-0 aspect-square w-full rounded-tr-full bg-[#a6290d]" />
        </div>

        <div
          aria-hidden="true"
          className="relative hidden overflow-hidden border-[3px] border-black bg-[#261d11] lg:col-start-8 lg:col-span-2 lg:row-start-9 lg:row-span-2 lg:flex lg:flex-col"
        >
          <div className="flex-1 border-b-[3px] border-black bg-[#f7f6f2]" />
          <div className="h-[34%] border-b-[3px] border-black bg-[#f2b705]" />
          <div className="h-[24%] bg-[#a6290d]" />
        </div>

        <div
          aria-hidden="true"
          className="relative hidden overflow-hidden border-[3px] border-black bg-[#f7f6f2] lg:col-start-11 lg:col-span-2 lg:row-start-12 lg:row-span-1 lg:grid lg:grid-cols-2"
        >
          <div className="border-r-[3px] border-black bg-[#a6290d]" />
          <div className="relative bg-[#f2b705]">
            <div className="absolute bottom-0 left-0 h-2/3 w-full rounded-tl-full bg-[#2f80ed]" />
          </div>
        </div>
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
                  style={{ backgroundColor: activePhoto.color }}
                >
                  <PlaceholderMotif
                    motif={activePhoto.motif}
                    color={activePhoto.motifColor}
                  />
                  <span
                    className={`relative z-10 font-['Archivo',sans-serif] text-6xl font-black tracking-tight ${
                      activePhoto.labelTone === "dark"
                        ? "text-[#261d11]"
                        : "text-[#f7f6f2]"
                    }`}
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
