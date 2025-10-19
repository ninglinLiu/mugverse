"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Clock, ArrowRight } from "lucide-react";

const BlogPage = () => {
  const t = useTranslations('blog');
  const params = useParams();
  const locale = params.locale as string;

  // Blog posts metadata
  const posts = [
    {
      slug: "pour-over-ritual",
      title: locale === "ja" ? "ポアオーバーの静かな儀式" : 
             locale === "ko" ? "푸어오버의 고요한 의식" : 
             "The Quiet Rituals of Pour-Over",
      excerpt: locale === "ja" ? "ポアオーバーのためにスローダウンすることが、味と一日を変える理由。" :
               locale === "ko" ? "푸어오버를 위해 속도를 늦추는 것이 맛과 하루를 어떻게 바꾸는지." :
               "Why slowing down for a pour-over changes the taste — and the day.",
      author: locale === "ja" ? "エマ・チェン" :
              locale === "ko" ? "엠마 첸" :
              "Emma Chen",
      date: "2025-10-15",
      readTime: 5,
      heroImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
      locales: ["en", "ja"]
    },
    {
      slug: "art-of-the-mug",
      title: locale === "ja" ? "マグカップの芸術" :
             locale === "ko" ? "머그의 예술" :
             "The Art of the Mug",
      excerpt: locale === "ja" ? "シンプルなセラミック容器が、異文化デザインのキャンバスになった経緯。" :
               locale === "ko" ? "단순한 세라믹 그릇이 어떻게 다문화 디자인의 캔버스가 되었는지." :
               "How a simple ceramic vessel became a canvas for cross-cultural design.",
      author: locale === "ja" ? "山本海" :
              locale === "ko" ? "야마모토 카이" :
              "Kai Yamamoto",
      date: "2025-09-28",
      readTime: 6,
      heroImage: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
      locales: ["en"]
    },
  ];

  // Filter posts available in current locale
  const availablePosts = posts.filter(post => 
    post.locales.includes(locale) || post.locales.includes("en")
  );

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-playfair mb-4">{t('title')}</h1>
          <p className="text-lg text-dark/60 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {availablePosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-cream rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <Link href={`/${locale}/blog/${post.slug}`}>
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-dark/60 mb-3">
                    <span>{new Date(post.date).toLocaleDateString(locale)}</span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime} {t('min')}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-playfair mb-3 group-hover:text-sand transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-dark/70 mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dark/60">{post.author}</span>
                    <span className="text-sand flex items-center gap-2 group-hover:gap-3 transition-all">
                      {t('readMore')}
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Coming Soon Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-dark/60"
        >
          <p className="text-sm">More stories coming soon...</p>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPage;



