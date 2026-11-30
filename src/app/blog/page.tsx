import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = generateSEO({
  title: "Insights & Growth Playbooks",
  description:
    "Practical engineering architectures, AI digital marketing playbooks for Delhi NCR, Local SEO tactics, and conversion experiments from Vine B Digital.",
  path: "/blog",
});

export default function Blog() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mb-16 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            Insights &amp; Field Notes · Vine B Digital
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Practical playbooks on speed, search &amp; scale.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            No generic fluff—real engineering architectures, Delhi NCR local SEO strategies, and conversion experiments straight from client work.
          </p>
        </div>

        {/* Featured Editorial Playbook */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group block rounded-3xl overflow-hidden bg-[#0D111C] border border-white/10 hover:border-[#22D3EE]/40 transition-colors mb-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-[380px] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#06080F]/85 backdrop-blur-md border border-[#22D3EE]/35 text-[#22D3EE] px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider z-10">
                  Featured · {featured.category}
                </div>
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10 space-y-4">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-white/50">
                  <span>{featured.readTime}</span>
                  <span>·</span>
                  <span>{featured.market}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white group-hover:text-[#22D3EE] transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                  {featured.description}
                </p>
                <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE]">
                  Read Full Playbook{" "}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Rest of Playbooks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {rest.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="group cursor-pointer block">
              <div className="overflow-hidden rounded-2xl mb-6 bg-[#0D111C] border border-white/10 aspect-[16/10] relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#06080F]/85 backdrop-blur-md border border-white/15 text-[#22D3EE] px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider z-10">
                  {post.category}
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-white/45 mb-2">
                <span>{post.readTime}</span>
                <span>·</span>
                <span>{post.market}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3 group-hover:text-[#22D3EE] transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-4 line-clamp-2">
                {post.description}
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                Read Playbook <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
