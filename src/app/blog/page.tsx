import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "./posts";

export const metadata: Metadata = {
  title: "בלוג | ביוטי קליניק באר שבע - מאמרים מקצועיים",
  description: "מאמרים מקצועיים בנושא רפואה אסתטית, בוטוקס, חומצה היאלורונית, PRP לשיער, טיפול בהתקרחות. טיפים ומידע מד\"ר בירן.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">הבלוג שלנו</h1>
          <div className="separator" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mt-4">
            מאמרים מקצועיים, טיפים וחדשות מעולם הרפואה האסתטית
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 bg-accent flex items-center justify-center">
                  <span className="text-4xl">{post.emoji}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-gray-400 text-xs">{post.readTime} דק&apos; קריאה</span>
                  </div>
                  <h2 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
                    קראו עוד
                    <span className="group-hover:translate-x-[-4px] transition-transform">&larr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
