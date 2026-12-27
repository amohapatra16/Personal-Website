import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitecturalRule from "@/components/ArchitecturalRule";
import { getPost, posts } from "../posts";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article
      aria-labelledby="article-title"
      className="w-full max-w-[957px] pb-24 lg:-mt-[39px]"
    >
      <header className="space-y-4 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="block font-['Inter',sans-serif] text-[9px] font-semibold uppercase tracking-[1.6px] text-[#a6290d]">
            INDEX / 03 · {post.articleLabel}
          </span>

          <Link
            href="/writing"
            className="inline-block font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[1.4px] text-[#261d11] underline underline-offset-4 transition-colors hover:text-[#a6290d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6290d]"
          >
            ← All writing
          </Link>
        </div>

        <div className="space-y-2">
          <h1
            id="article-title"
            className="font-['Archivo',sans-serif] text-4xl font-black leading-none tracking-tight text-[#261d11] sm:text-5xl"
          >
            {post.title}
          </h1>
          <p className="font-['Archivo',sans-serif] text-[15px] leading-[1.55] text-[#666159]">
            {post.subtitle}
          </p>
        </div>
      </header>

      <ArchitecturalRule className="mb-8" />

      <div
        aria-hidden="true"
        className={`h-[200px] w-full sm:h-[260px] ${post.color}`}
      />
      <p className="mt-7 max-w-[780px] whitespace-pre-wrap font-['Archivo',sans-serif] text-[18px] leading-[1.55] text-[#211f1a]">
        Article content coming soon.
      </p>
    </article>
  );
}
