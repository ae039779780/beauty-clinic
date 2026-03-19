import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "../posts";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "מאמר לא נמצא" };
  return {
    title: `${post.title} | ביוטי קליניק באר שבע`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-secondary py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="text-primary hover:underline text-sm mb-4 inline-block">&rarr; חזרה לבלוג</Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary/20 text-primary text-sm font-medium px-3 py-1 rounded-full">{post.category}</span>
            <span className="text-gray-400 text-sm">{post.readTime} דק&apos; קריאה</span>
            <span className="text-gray-400 text-sm">{post.date}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">{post.title}</h1>
          <p className="text-gray-300 mt-4">{post.excerpt}</p>
          <div className="flex items-center gap-3 mt-6">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold text-sm">ד</span>
            </div>
            <div>
              <p className="text-white font-medium text-sm">{post.author}</p>
              <p className="text-gray-400 text-xs">ביוטי קליניק באר שבע</p>
            </div>
          </div>
        </div>
      </section>

      <article className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          {post.content.split("\n\n").map((paragraph, i) => {
            if (paragraph.startsWith("## ")) {
              return <h2 key={i} className="text-2xl font-bold text-secondary mt-10 mb-4">{paragraph.replace("## ", "")}</h2>;
            }
            if (paragraph.startsWith("### ")) {
              return <h3 key={i} className="text-xl font-bold text-secondary mt-8 mb-3">{paragraph.replace("### ", "")}</h3>;
            }
            if (paragraph.startsWith("- ")) {
              const items = paragraph.split("\n").filter(l => l.startsWith("- "));
              return (
                <ul key={i} className="list-disc list-inside space-y-2 text-gray-600 my-4">
                  {items.map((item, j) => <li key={j}>{item.replace("- ", "")}</li>)}
                </ul>
              );
            }
            if (paragraph.startsWith("1. ")) {
              const items = paragraph.split("\n").filter(l => /^\d/.test(l));
              return (
                <ol key={i} className="list-decimal list-inside space-y-2 text-gray-600 my-4">
                  {items.map((item, j) => <li key={j}>{item.replace(/^\d+\.\s*/, "").replace(/\*\*/g, "")}</li>)}
                </ol>
              );
            }
            if (paragraph.includes("|")) {
              return null; // Skip markdown tables for simplicity
            }
            return <p key={i} className="text-gray-600 leading-relaxed my-4">{paragraph}</p>;
          })}
        </div>
      </article>

      {/* CTA */}
      <section className="bg-secondary py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">רוצים לשמוע עוד?</h2>
          <p className="text-gray-300 mb-6">קבעו פגישת ייעוץ חינמית עם ד&quot;ר בירן</p>
          <Link href="/booking" className="inline-block bg-primary text-secondary px-8 py-3.5 rounded-full font-bold hover:bg-primary-dark transition-colors">
            קביעת ייעוץ חינם
          </Link>
        </div>
      </section>
    </>
  );
}
