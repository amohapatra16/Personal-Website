import Link from "next/link";
import { posts } from "./posts";

export default function WritingPage() {
  return (
    <section
      aria-labelledby="writing-title"
      className="box-border w-full border-[3px] border-black bg-[#f7f6f2] px-6 py-8 sm:px-10 lg:-ml-[6px] lg:-mt-[39px] lg:w-[calc(100vw-507px)] lg:max-w-[957px] lg:px-[61px] lg:pb-[40px] lg:pt-[40px]"
    >
      <header>
        <h1
          id="writing-title"
          className="font-['Archivo',sans-serif] text-[24px] font-extrabold leading-[1.45] text-[#211f1a]"
        >
          WRITING
        </h1>
        <p className="font-['Archivo',sans-serif] text-[14px] font-medium leading-[20px] text-[#211f1a]/65">
          Selected stories &amp; essays
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-[43px] lg:grid-cols-3 lg:gap-y-[85px]">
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
                className={`aspect-[1.24835] w-full ${post.color}`}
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
