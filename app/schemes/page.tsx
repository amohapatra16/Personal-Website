import Link from "next/link";
import ArchitecturalRule from "@/components/ArchitecturalRule";
import { miscellaneous, projects, type MiscItem, type SchemeItem } from "./items";

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 fill-current"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="ml-0.5 h-3.5 w-3.5 shrink-0 fill-current"
    >
      <path d="M3 2l11 6-11 6V2z" />
    </svg>
  );
}

function ProjectCard({ item }: { item: SchemeItem }) {
  const accent = item.accent ?? "#261d11";

  return (
    <article className="flex h-full flex-col border-[3px] border-black bg-[#f7f6f2]">
      <div
        aria-hidden="true"
        className="h-3 w-full border-b-[3px] border-black"
        style={{ backgroundColor: accent }}
      />

      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.6px] text-[#666159]">
              {item.id}
            </span>
            <div className="flex items-center gap-2">
              {item.tag && (
                <span className="border border-black bg-[#e5e1d6] px-2 py-0.5 font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.2px] text-[#261d11]">
                  {item.tag}
                </span>
              )}
              {item.year && (
                <span className="font-['Inter',sans-serif] text-[10px] font-medium tracking-[1.2px] text-[#666159]">
                  {item.year}
                </span>
              )}
            </div>
          </div>

          <h3 className="font-['Archivo',sans-serif] text-2xl font-black leading-tight tracking-[-0.4px] text-[#261d11]">
            {item.title}
          </h3>

          {item.description && (
            <p className="font-['Inter',sans-serif] text-sm leading-6 text-[#666159]">
              {item.description}
            </p>
          )}
        </div>

        {/* Action icon links row */}
        <div className="flex items-center gap-2 border-t border-[rgba(38,29,17,0.2)] pt-4">
          {item.githubUrl ? (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title} on GitHub`}
              title="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center border-[2px] border-black bg-[#261d11] text-[#f7f6f2] transition-colors hover:bg-[#a6290d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a6290d]"
            >
              <GitHubIcon />
            </a>
          ) : (
            <span
              aria-disabled="true"
              title="GitHub link coming soon"
              className="inline-flex h-9 w-9 items-center justify-center border-[2px] border-dashed border-[rgba(38,29,17,0.4)] text-[#666159]"
            >
              <GitHubIcon />
            </span>
          )}

          {item.demoVideoUrl ? (
            <a
              href={item.demoVideoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Watch ${item.title} demo video`}
              title="Demo video"
              className="inline-flex h-9 w-9 items-center justify-center border-[2px] border-black bg-[#f2b705] text-[#261d11] transition-colors hover:bg-[#f7f6f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a6290d]"
            >
              <PlayIcon />
            </a>
          ) : (
            <span
              aria-disabled="true"
              title="Demo video link coming soon"
              className="inline-flex h-9 w-9 items-center justify-center border-[2px] border-dashed border-[rgba(38,29,17,0.4)] text-[#666159]"
            >
              <PlayIcon />
            </span>
          )}

          {item.href &&
            (isExternalHref(item.href) ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1 border-[2px] border-black bg-[#f7f6f2] px-3 font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.2px] text-[#261d11] transition-colors hover:bg-[#2f80ed] hover:text-[#f7f6f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a6290d]"
              >
                <span>Live</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link
                href={item.href}
                className="inline-flex h-9 items-center gap-1 border-[2px] border-black bg-[#f7f6f2] px-3 font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.2px] text-[#261d11] transition-colors hover:bg-[#2f80ed] hover:text-[#f7f6f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a6290d]"
              >
                <span>Live</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
        </div>
      </div>
    </article>
  );
}

function MiscRow({ item }: { item: MiscItem }) {
  const accent = item.accent ?? "#f2b705";

  return (
    <Link
      href={`/schemes/${item.slug}`}
      className="group block transition-colors hover:bg-[#261d11]/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a6290d]"
    >
      <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-5">
        <div className="flex min-w-0 items-baseline gap-4">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 translate-y-[1px] border border-black"
            style={{ backgroundColor: accent }}
          />
          <span className="shrink-0 font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.4px] text-[#666159]">
            {item.id}
          </span>
          <div className="min-w-0">
            <h3 className="font-['Archivo',sans-serif] text-lg font-extrabold leading-tight tracking-[-0.2px] text-[#261d11] transition-colors group-hover:text-[#a6290d]">
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-1 font-['Inter',sans-serif] text-sm text-[#666159]">
                {item.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3 pl-[34px] sm:pl-0">
          {item.tag && (
            <span className="border border-black bg-[#e5e1d6] px-2 py-0.5 font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.2px] text-[#261d11]">
              {item.tag}
            </span>
          )}
          {item.year && (
            <span className="font-['Inter',sans-serif] text-[10px] font-medium tracking-[1.2px] text-[#666159]">
              {item.year}
            </span>
          )}
          <span
            aria-hidden="true"
            className="text-lg font-medium text-[#f2b705] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a6290d]"
          >
            ↗
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function SchemesPage() {
  return (
    <section
      aria-labelledby="schemes-title"
      className="w-full max-w-[957px] pb-24 lg:-mt-[39px]"
    >
      <header className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <div className="space-y-2">
          <span className="block font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.6px] text-[#a6290d]">
            INDEX / 02
          </span>
          <h1
            id="schemes-title"
            className="font-['Archivo',sans-serif] text-4xl font-black leading-none tracking-tight text-[#261d11] sm:text-5xl"
          >
            SCHEMES
          </h1>
        </div>

        <nav aria-label="Schemes sections" className="flex items-center gap-5">
          <a
            href="#projects"
            className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.4px] text-[#261d11] underline decoration-[#a6290d] decoration-2 underline-offset-4 transition-colors hover:text-[#a6290d]"
          >
            01 Projects
          </a>
          <a
            href="#miscellaneous"
            className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.4px] text-[#261d11] underline decoration-[#f2b705] decoration-2 underline-offset-4 transition-colors hover:text-[#a6290d]"
          >
            02 Miscellaneous
          </a>
        </nav>
      </header>

      <ArchitecturalRule className="mb-10" />

      {/* Section 01: Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-24"
      >
        <div className="mb-4 flex items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-4 w-4 shrink-0 border-[2px] border-black bg-[#a6290d]"
            />
            <span className="font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.4px] text-[#666159]">
              01
            </span>
            <h2
              id="projects-heading"
              className="font-['Archivo',sans-serif] text-2xl font-black tracking-[-0.5px] text-[#261d11]"
            >
              PROJECTS
            </h2>
          </div>

          <span className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.6px] text-[#666159]">
            {String(projects.length).padStart(2, "0")} ENTRIES
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {projects.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Section 02: Miscellaneous */}
      <section
        id="miscellaneous"
        aria-labelledby="miscellaneous-heading"
        className="mt-14 scroll-mt-24"
      >
        <div className="mb-4 flex items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-4 w-4 shrink-0 border-[2px] border-black bg-[#f2b705]"
            />
            <span className="font-['Inter',sans-serif] text-[10px] font-semibold tracking-[1.4px] text-[#666159]">
              02
            </span>
            <h2
              id="miscellaneous-heading"
              className="font-['Archivo',sans-serif] text-2xl font-black tracking-[-0.5px] text-[#261d11]"
            >
              MISCELLANEOUS
            </h2>
          </div>

          <span className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.6px] text-[#666159]">
            {String(miscellaneous.length).padStart(2, "0")} ENTRIES
          </span>
        </div>

        <div className="border-[3px] border-black bg-[#f7f6f2]">
          <ul className="m-0 list-none p-0">
            {miscellaneous.map((item, index) => (
              <li key={item.id}>
                <MiscRow item={item} />
                {index < miscellaneous.length - 1 && <ArchitecturalRule />}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </section>
  );
}
