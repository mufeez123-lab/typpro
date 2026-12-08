import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  BLOG_POSTS_DATA,
  getAllBlogSlugs,
  getBlogBySlug,
} from "@/data/blogsData";

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return { title: "Article Not Found | TYPPRO" };
  }

  return {
    title: `${post.title} | TYPPRO Blogs`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogSlugPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS_DATA.filter((p) => p.slug !== post.slug).slice(
    0,
    3
  );

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white">
      <Navbar />
      <div className="pt-[86px]">
        <article className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#d70000] transition-opacity hover:opacity-80"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Blogs</span>
          </Link>

          <h1 className="mt-4 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111827] sm:text-[36px] lg:text-[42px]">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-[#e5e7eb] pb-5 text-[13px] font-medium text-[#6b7280]">
            <div className="inline-flex items-center gap-2">
              <span className="relative h-7 w-7 overflow-hidden rounded-full bg-[#e5e7eb]">
                <Image
                  src={post.authorAvatar}
                  alt={post.author}
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </span>
              <span className="text-[#111827]">{post.author}</span>
            </div>

            <span>{post.category}</span>
            <span>{post.readTime}</span>

            <div className="inline-flex items-center gap-1.5">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-[#d70000]"
                aria-hidden="true"
              >
                <path d="M20 2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h4l4 3 4-3h4a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
              </svg>
              <span>Comments ({post.commentsCount})</span>
            </div>
          </div>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-[#f3f4f6]">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-[#374151]">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 rounded-[8px] bg-[#f8f8f8] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[18px] font-bold text-[#111827]">
                Need personalized UAE business setup advice?
              </h2>
              <p className="mt-1 text-[13.5px] text-[#6b7280]">
                Speak with our Bur Dubai specialists for a transparent cost
                breakdown.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#d70000] px-6 py-3 text-[12.5px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#b50000]"
            >
              <span>Contact Us</span>
              <span aria-hidden="true">&gt;</span>
            </Link>
          </div>

          {/* Related Articles */}
          <section className="mt-14 border-t border-[#e5e7eb] pt-10">
            <h2 className="text-[20px] font-bold text-[#111827]">
              More Insights
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blogs/${rel.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#f3f4f6]">
                    <Image
                      src={rel.image}
                      alt={rel.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 text-[14.5px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#d70000]">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
      <Footer />
    </main>
  );
}
