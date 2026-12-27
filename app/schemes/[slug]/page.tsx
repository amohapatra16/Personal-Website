import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitecturalRule from "@/components/ArchitecturalRule";
import { getMiscItem, miscellaneous } from "../items";

export function generateStaticParams() {
  return miscellaneous.map(({ slug }) => ({ slug }));
}

export default async function MiscDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getMiscItem(slug);

  if (!item) {
    notFound();
  }

  const accent = item.accent ?? "#f2b705";

  return (
    <article
      aria-labelledby="misc-title"
      className="w-full max-w-[957px] pb-24 lg:-mt-[39px]"
    >
      <header className="space-y-4 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 border border-black"
              style={{ backgroundColor: accent }}
            />
            <span className="font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.6px] text-[#a6290d]">
              INDEX / 02 · MISC {item.id}
            </span>
          </div>

          <Link
            href="/schemes#miscellaneous"
            className="inline-block font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.4px] text-[#261d11] underline underline-offset-4 transition-colors hover:text-[#a6290d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6290d]"
          >
            ← All schemes
          </Link>
        </div>

        <div className="space-y-2">
          <h1
            id="misc-title"
            className="font-['Archivo',sans-serif] text-4xl font-black leading-none tracking-tight text-[#261d11] sm:text-5xl"
          >
            {item.title}
          </h1>
          {item.description && (
            <p className="font-['Inter',sans-serif] text-[16px] font-normal leading-[1.55] text-[#666159]">
              {item.description}
            </p>
          )}
        </div>
      </header>

      <ArchitecturalRule className="mb-8" />

      <div className="max-w-[720px] space-y-5 font-['Inter',sans-serif] text-[17px] leading-[1.65] text-[#211f1a]">
        {item.body && item.body.length > 0 ? (
          item.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)
        ) : (
          <p className="italic text-[#666159]">More to come.</p>
        )}
      </div>

      {(item.githubUrl || item.demoVideoUrl || item.href) && (
        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[rgba(38,29,17,0.2)] pt-5">
          {item.githubUrl && (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border-[2px] border-black bg-[#261d11] px-3 py-1.5 font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.2px] text-[#f7f6f2] transition-colors hover:bg-[#a6290d]"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {item.demoVideoUrl && (
            <a
              href={item.demoVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border-[2px] border-black bg-[#f2b705] px-3 py-1.5 font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.2px] text-[#261d11] transition-colors hover:bg-[#f7f6f2]"
            >
              <span>Demo Video</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {item.href && (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border-[2px] border-black bg-[#f7f6f2] px-3 py-1.5 font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.2px] text-[#261d11] transition-colors hover:bg-[#2f80ed] hover:text-[#f7f6f2]"
            >
              <span>Link</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
