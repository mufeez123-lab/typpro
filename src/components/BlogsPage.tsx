"use client";

import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS_DATA } from "@/data/blogsData";

export interface BlogsPageProps {
  extraClassName?: string;
}

export default function BlogsPage({ extraClassName = "" }: BlogsPageProps) {
  return (
    <div id="blogs" className={`w-full text-[#111827] ${extraClassName}`}>
      {/* =========================================================================
          SECTION 1: Top Hero Header (Same as About Us Page)
          ========================================================================= */}
      <section className="px-6 pt-10 pb-12 sm:px-22 sm:pt-14 h-auto min-h-[340px] sm:h-[58vh] bg-[#d70000] -mt-[120px]">
        {/* 2-Column Header Grid */}
        <div className="mt-28 sm:mt-38 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12 lg:items-start">
          {/* Main Large Headline */}
          <div className="relative lg:col-span-6">
            <Link
              href="#blogs-grid"
              className="inline-flex items-center mt-[-24px] group absolute gap-1.5 text-[12px] font-bold tracking-wider text-white uppercase hover:opacity-80 transition-opacity"
            >
              <span>BLOGS</span>
              <svg
                className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M17 7H9M17 7V15"
                />
              </svg>
            </Link>

            <h1 className="text-[26px] font-bold leading-[1.18] tracking-[-0.03em] text-white sm:text-[38px]">
              Insights, guides &amp; latest updates for your UAE business.
            </h1>
          </div>

          {/* Right Explanatory Paragraph */}
          <div className="lg:col-span-5 lg:pt-2 items-center">
            <p className="text-[13.5px] font-normal leading-[1.7] text-white sm:text-[14.5px] mt-1 sm:mt-5">
              Stay informed with practical articles on Dubai Mainland &amp; Free
              Zone setup, Golden Visas, corporate tax compliance, and PRO
              procedures.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: 3-Column Blog Grid (Reference Layout — Without Date/Month Badge)
          ========================================================================= */}
      <section
        id="blogs-grid"
        aria-label="Latest Blog Articles"
        className="w-full bg-white py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
            {BLOG_POSTS_DATA.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between bg-white"
              >
                <div>
                  {/* Top Rounded Image Card (No Date/Month Badge) */}
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="relative block aspect-[16/11] w-full overflow-hidden rounded-[8px] bg-[#f3f4f6]"
                  >
                    <Image
                      src={post.image}
                      alt={post.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </Link>

                  {/* Article Title */}
                  <h2 className="mt-5 text-[17.5px] font-bold leading-[1.38] tracking-[-0.015em] text-[#111827] transition-colors duration-200 group-hover:text-[#d70000] sm:text-[18.5px]">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h2>

                  {/* Author Avatar & Comments Meta Row */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-5 text-[12px] font-medium text-[#6b7280]">
                    <div className="inline-flex items-center gap-2">
                      <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#e5e7eb]">
                        <Image
                          src={post.authorAvatar}
                          alt={post.author}
                          fill
                          sizes="24px"
                          className="object-cover"
                        />
                      </span>
                      <span>{post.author}</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="shrink-0 text-[#d70000]"
                        aria-hidden="true"
                      >
                        <path d="M20 2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h4l4 3 4-3h4a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
                      </svg>
                      <span>Comments ({post.commentsCount})</span>
                    </div>
                  </div>

                  {/* Excerpt */}
                  <p className="mt-3.5 line-clamp-2 text-[13px] font-normal leading-[1.72] text-[#6b7280]">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read More Link */}
                <div className="mt-4 pt-1">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#111827] transition-colors duration-200 hover:text-[#d70000]"
                  >
                    <span>READ MORE</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &gt;
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
