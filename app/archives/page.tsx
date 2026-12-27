import ArchitecturalRule from "@/components/ArchitecturalRule";
import ArchiveWall from "./ArchiveWall";
import { archivePhotos } from "./photos";

export default function ArchivesPage() {
  return (
    <section
      aria-labelledby="archives-title"
      className="w-full pb-24 lg:-mt-[39px]"
    >
      <header className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <div className="space-y-2">
          <span className="block font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.6px] text-[#a6290d]">
            INDEX / 04
          </span>
          <h1
            id="archives-title"
            className="font-['Archivo',sans-serif] text-4xl font-black leading-none tracking-tight text-[#261d11] sm:text-5xl"
          >
            ARCHIVES
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Bauhaus primary triad bar */}
          <div aria-hidden="true" className="flex items-center">
            <span className="h-3.5 w-6 border-[2px] border-black bg-[#a6290d]" />
            <span className="-ml-[2px] h-3.5 w-6 border-[2px] border-black bg-[#f2b705]" />
            <span className="-ml-[2px] h-3.5 w-4 border-[2px] border-black bg-[#2f80ed]" />
          </div>
          <p className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.6px] text-[#261d11]">
            {String(archivePhotos.length).padStart(2, "0")} FRAMES
          </p>
        </div>
      </header>

      <ArchitecturalRule className="mb-6" />

      <ArchiveWall photos={archivePhotos} />
    </section>
  );
}
