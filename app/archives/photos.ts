export type ArchivePlacement =
  | "band1-feature"
  | "band1-tall"
  | "band1-right"
  | "band1-strip"
  | "band2-portrait"
  | "band2-wide"
  | "band2-top"
  | "band2-bottom"
  | "band3-left"
  | "band3-feature"
  | "band3-strip"
  | "band4-left"
  | "band4-mid-top"
  | "band4-mid-bottom"
  | "band4-right"
  | "band5-panorama"
  | "band5-top"
  | "band5-bottom";

export interface ArchivePhoto {
  id: string;
  /** Path under /public, e.g. "/archives/montreal-01.jpg". Leave empty for a Bauhaus placeholder block. */
  src?: string;
  alt: string;
  /** Placeholder fill color from the site's Bauhaus palette when `src` is not set. */
  color: string;
  /** Text contrast for the index marker on placeholder tiles. */
  labelTone?: "light" | "dark";
  /** Desktop 12-column poster grid placement. */
  placement: ArchivePlacement;
  /** Optional mobile aspect ratio for placeholder tiles. */
  mobileAspect: string;
  /** Optional subtle Bauhaus inner motif for placeholder blocks only (disappears once `src` is set). */
  motif?: "quarter-tl" | "quarter-br" | "circle" | "split-v" | "split-h";
  /** Optional motif color matching the site palette. */
  motifColor?: string;
  caption?: string;
  location?: string;
  date?: string;
}

/**
 * Add your photos to `public/archives/` and reference them here via `src: "/archives/filename.jpg"`.
 * Each photo fills its framed Bauhaus poster slot using `object-cover` and opens full-size in the lightbox.
 */
export const archivePhotos: ArchivePhoto[] = [
  { id: "01", src: "/archives/P1030451.JPG", alt: "Archive frame 01", color: "#a3a3a3", placement: "band1-feature", mobileAspect: "aspect-[4/3]" },
  { id: "02", src: "/archives/P1030294.JPG", alt: "Archive frame 02", color: "#a3a3a3", placement: "band1-tall", mobileAspect: "aspect-[3/4]" },
  { id: "03", src: "/archives/P1030288-1.JPG", alt: "Archive frame 03", color: "#a3a3a3", placement: "band1-right", mobileAspect: "aspect-[3/4]" },
  { id: "04", src: "/archives/P1030261.JPG", alt: "Archive frame 04", color: "#a3a3a3", placement: "band1-strip", mobileAspect: "aspect-[16/9]" },
  { id: "05", src: "/archives/P1030241.JPG", alt: "Archive frame 05", color: "#a3a3a3", placement: "band2-portrait", mobileAspect: "aspect-[3/4]" },
  { id: "06", src: "/archives/IMG_4755.jpg", alt: "Archive frame 06", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "07", src: "/archives/vsco_080416.jpg", alt: "Archive frame 07", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "08", src: "/archives/mail.google.jpg", alt: "Archive frame 08", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "09", src: "/archives/IMG-2627.jpeg", alt: "Archive frame 09", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "10", src: "/archives/IMG-2640.jpeg", alt: "Archive frame 10", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "11", src: "/archives/IMG-2638-2.jpeg", alt: "Archive frame 11", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "12", src: "/archives/IMG-6378.jpeg", alt: "Archive frame 12", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "13", src: "/archives/IMG-2566.jpeg", alt: "Archive frame 13", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "14", src: "/archives/IMG-8268.jpeg", alt: "Archive frame 14", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "15", src: "/archives/IMG-9386.jpeg", alt: "Archive frame 15", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "16", src: "/archives/IMG-9355.jpeg", alt: "Archive frame 16", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "17", src: "/archives/IMG-9410-2.jpeg", alt: "Archive frame 17", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "18", src: "/archives/IMG-6589.jpeg", alt: "Archive frame 18", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "19", src: "/archives/IMG-9017.jpeg", alt: "Archive frame 19", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "20", src: "/archives/IMG-8937.jpeg", alt: "Archive frame 20", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "21", src: "/archives/vsco_081316.jpg", alt: "Archive frame 21", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
];
