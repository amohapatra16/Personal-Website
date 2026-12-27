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
  {
    id: "01",
    src: "/archives/P1030451.JPG",
    alt: "Archive frame 01",
    color: "#333333",
    labelTone: "light",
    placement: "band1-feature",
    mobileAspect: "aspect-[4/3]",
    motif: "quarter-br",
    motifColor: "#a6290d",
  },
  {
    id: "02",
    src: "/archives/P1030294.JPG",
    alt: "Archive frame 02",
    color: "#e5e1d6",
    labelTone: "dark",
    placement: "band1-tall",
    mobileAspect: "aspect-[3/4]",
  },
  {
    id: "03",
    src: "/archives/P1030288-1.JPG",
    alt: "Archive frame 03",
    color: "#828282",
    labelTone: "light",
    placement: "band1-right",
    mobileAspect: "aspect-[3/4]",
  },
  {
    id: "04",
    src: "/archives/P1030261.JPG",
    alt: "Archive frame 04",
    color: "#f2c94c",
    labelTone: "dark",
    placement: "band1-strip",
    mobileAspect: "aspect-[16/9]",
  },
  {
    id: "05",
    src: "/archives/P1030241.JPG",
    alt: "Archive frame 05",
    color: "#a6290d",
    labelTone: "light",
    placement: "band2-portrait",
    mobileAspect: "aspect-[3/4]",
  },
  {
    id: "06",
    alt: "Archive frame 06",
    color: "#d8d4c8",
    labelTone: "dark",
    placement: "band2-wide",
    mobileAspect: "aspect-[4/3]",
    motif: "circle",
    motifColor: "#261d11",
  },
  {
    id: "07",
    alt: "Archive frame 07",
    color: "#2f80ed",
    labelTone: "light",
    placement: "band2-top",
    mobileAspect: "aspect-[16/10]",
  },
  {
    id: "08",
    alt: "Archive frame 08",
    color: "#261d11",
    labelTone: "light",
    placement: "band2-bottom",
    mobileAspect: "aspect-[16/7]",
  },
  {
    id: "09",
    alt: "Archive frame 09",
    color: "#666159",
    labelTone: "light",
    placement: "band3-left",
    mobileAspect: "aspect-[4/3]",
  },
  {
    id: "10",
    alt: "Archive frame 10",
    color: "#d8d4c8",
    labelTone: "dark",
    placement: "band3-feature",
    mobileAspect: "aspect-[4/3]",
    motif: "quarter-tl",
    motifColor: "#f2b705",
  },
  {
    id: "11",
    alt: "Archive frame 11",
    color: "#333333",
    labelTone: "light",
    placement: "band3-strip",
    mobileAspect: "aspect-[16/7]",
  },
  {
    id: "12",
    alt: "Archive frame 12",
    color: "#e5e1d6",
    labelTone: "dark",
    placement: "band4-left",
    mobileAspect: "aspect-[3/4]",
  },
  {
    id: "13",
    alt: "Archive frame 13",
    color: "#a6290d",
    labelTone: "light",
    placement: "band4-mid-top",
    mobileAspect: "aspect-[16/10]",
  },
  {
    id: "14",
    alt: "Archive frame 14",
    color: "#828282",
    labelTone: "light",
    placement: "band4-mid-bottom",
    mobileAspect: "aspect-[16/10]",
  },
  {
    id: "15",
    alt: "Archive frame 15",
    color: "#f2b705",
    labelTone: "dark",
    placement: "band4-right",
    mobileAspect: "aspect-[3/4]",
    motif: "split-h",
    motifColor: "#261d11",
  },
  {
    id: "16",
    alt: "Archive frame 16",
    color: "#261d11",
    labelTone: "light",
    placement: "band5-panorama",
    mobileAspect: "aspect-[16/10]",
    motif: "circle",
    motifColor: "#f7f6f2",
  },
  {
    id: "17",
    alt: "Archive frame 17",
    color: "#d8d4c8",
    labelTone: "dark",
    placement: "band5-top",
    mobileAspect: "aspect-[16/9]",
  },
  {
    id: "18",
    alt: "Archive frame 18",
    color: "#2f80ed",
    labelTone: "light",
    placement: "band5-bottom",
    mobileAspect: "aspect-[4/3]",
  },
  { id: "19", src: "/archives/IMG_4755.jpg", alt: "Archive frame 19", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "20", src: "/archives/IMG-2627-2.jpeg", alt: "Archive frame 20", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "21", src: "/archives/IMG-2638-3.jpeg", alt: "Archive frame 21", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "22", src: "/archives/IMG-2640-2.jpeg", alt: "Archive frame 22", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "23", src: "/archives/IMG-2627.jpeg", alt: "Archive frame 23", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "24", src: "/archives/IMG-2640.jpeg", alt: "Archive frame 24", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "25", src: "/archives/IMG-2638-2.jpeg", alt: "Archive frame 25", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "26", src: "/archives/IMG-6378.jpeg", alt: "Archive frame 26", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "27", src: "/archives/IMG-2566.jpeg", alt: "Archive frame 27", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "28", src: "/archives/IMG-8268.jpeg", alt: "Archive frame 28", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "29", src: "/archives/IMG-9386.jpeg", alt: "Archive frame 29", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "30", src: "/archives/IMG-9355.jpeg", alt: "Archive frame 30", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
  { id: "31", src: "/archives/IMG-9410-2.jpeg", alt: "Archive frame 31", color: "#a3a3a3", placement: "band5-bottom", mobileAspect: "aspect-[4/3]" },
];
