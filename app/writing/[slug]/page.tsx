import Link from "next/link";
import { notFound } from "next/navigation";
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
      className="box-border w-full border-[3px] border-black bg-[#f7f6f2] px-6 py-8 sm:px-10 lg:-ml-[6px] lg:-mt-[39px] lg:w-[calc(100vw-507px)] lg:max-w-[957px] lg:px-[61px] lg:pb-[40px] lg:pt-[20px]"
    >
      <Link
        href="/writing"
        className="inline-block font-['Archivo',sans-serif] text-[14px] leading-[1.55] text-[#211f1a] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6290d]"
      >
        ← All writing
      </Link>

      <p className="mt-[12px] font-['Archivo',sans-serif] text-[11px] font-semibold leading-[1.55] text-[#992e17]">
        {post.articleLabel}
      </p>
      <h1
        id="article-title"
        className="mt-[14px] font-['Archivo',sans-serif] text-[clamp(1.75rem,4vw,2.125rem)] font-semibold leading-[1.25] text-[#211f1a]"
      >
        {post.title}
      </h1>
      <p className="mt-3 font-['Archivo',sans-serif] text-[15px] leading-[1.55] text-[#666159]">
        {post.subtitle}
      </p>

      <div
        aria-hidden="true"
        className={`mt-5 h-[200px] w-full sm:h-[260px] ${post.color}`}
      />
      <p className="mt-7 max-w-[780px] whitespace-pre-wrap font-['Archivo',sans-serif] text-[18px] leading-[1.55] text-[#211f1a]">
        Article content coming soon.
      </p>
    </article>
  );
}
