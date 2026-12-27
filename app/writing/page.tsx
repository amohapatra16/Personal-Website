import Link from "next/link";
import ArchitecturalRule from "@/components/ArchitecturalRule";
import { posts } from "./posts";

export default function WritingPage() {
  return (
    <section
      aria-labelledby="writing-title"
      className="w-full max-w-[957px] pb-24 lg:-mt-[39px]"
    >
      <header className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <div className="space-y-2">
          <span className="block font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.6px] text-[#a6290d]">
            INDEX / 03
          </span>
          <h1
            id="writing-title"
            className="font-['Archivo',sans-serif] text-4xl font-black leading-none tracking-tight text-[#261d11] sm:text-5xl"
          >
            WRITING
          </h1>
        </div>

        <p className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.6px] text-[#666159]">
          Selected stories &amp; essays
        </p>
      </header>

      <ArchitecturalRule className="mb-10" />

      <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[85px]">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            aria-label={`Read ${post.title}`}
            className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6290d]"
          >
            <article>
              <div
                aria-hidden="true"
                className={`aspect-[1.24835] w-full border-[3px] border-black ${post.color}`}
              />
              <p className="mt-5 text-center font-['Archivo',sans-serif] text-[16px] font-normal leading-[23px] tracking-[0.3px] text-[#211f1a]">
                {post.label}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
