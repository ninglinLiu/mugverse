"use client";

import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowLeft, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

// This would normally come from MDX files or CMS
const blogContent: Record<string, any> = {
  "pour-over-ritual-en": {
    title: "The Quiet Rituals of Pour-Over",
    author: "Emma Chen",
    date: "2025-10-15",
    readTime: 5,
    heroImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
    content: `
      <p>There's something almost meditative about the pour-over method. The careful weighing of beans, the precise water temperature, the slow, circular pour—each step demands your full attention. In our rush-through-everything culture, pour-over coffee asks you to slow down.</p>
      
      <h2>The Art of Waiting</h2>
      <p>Unlike pressing a button on a machine, pour-over requires presence. You can't multitask your way through it. You have to be there, kettle in hand, watching the bloom, timing each pour. This isn't inconvenience—it's the point.</p>
      
      <h2>Temperature Matters</h2>
      <p>The ideal water temperature for pour-over sits between 195-205°F (90-96°C). Too hot, and you'll extract bitter compounds. Too cool, and the coffee tastes flat, underextracted. Japanese artisans have perfected this balance over centuries, treating each cup like a tea ceremony.</p>
      
      <h2>The Right Vessel</h2>
      <p>Your mug matters more than you think. A thick ceramic mug retains heat, keeping your coffee at the perfect drinking temperature longer. Our <strong>Zen Mist</strong> collection was designed specifically with pour-over enthusiasts in mind—the grey glaze echoes the misty steam rising from a fresh cup.</p>
      
      <p><strong>Brew your moment.</strong></p>
    `
  },
  "pour-over-ritual-ja": {
    title: "ポアオーバーの静かな儀式",
    author: "エマ・チェン",
    date: "2025-10-15",
    readTime: 5,
    heroImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
    content: `
      <p>ポアオーバー方式には、ほとんど瞑想的なものがあります。豆を丁寧に計量し、正確な水温を保ち、ゆっくりと円を描くように注ぐ—各ステップが完全な注意を要求します。すべてを急ぐ文化の中で、ポアオーバーコーヒーはあなたにスローダウンを求めます。</p>
      
      <h2>待つことの芸術</h2>
      <p>マシンのボタンを押すのとは異なり、ポアオーバーには存在感が必要です。マルチタスクで済ませることはできません。そこにいて、ケトルを手に持ち、ブルーミングを見て、各注ぎのタイミングを計る必要があります。これは不便ではありません—それがポイントなのです。</p>
      
      <h2>温度が重要</h2>
      <p>ポアオーバーに最適な水温は195-205°F（90-96°C）の間です。熱すぎると苦い成分が抽出されます。冷めすぎると、コーヒーは平坦で抽出不足の味になります。日本の職人たちは何世紀にもわたってこのバランスを完璧にし、各カップを茶道のように扱ってきました。</p>
      
      <h2>適切な器</h2>
      <p>マグカップは思っている以上に重要です。厚いセラミックマグは熱を保持し、コーヒーを完璧な飲用温度に長く保ちます。私たちの<strong>禅霧</strong>コレクションは、特にポアオーバー愛好家を念頭に置いてデザインされました。</p>
      
      <p><strong>あなたの瞬間を醸してください。</strong></p>
    `
  },
  "art-of-the-mug-en": {
    title: "The Art of the Mug",
    author: "Kai Yamamoto",
    date: "2025-09-28",
    readTime: 6,
    heroImage: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=1200&q=80",
    content: `
      <p>A coffee mug is never just a container. It's a statement of taste, a carrier of tradition, and—when crafted with intention—a small work of art you hold in your hands every morning.</p>
      
      <h2>East Meets West</h2>
      <p>At MugVerse, we're fascinated by the intersection of design philosophies. Japanese <strong>wabi-sabi</strong> teaches us to find beauty in imperfection—in the irregular glaze, the slightly asymmetric form. Scandinavian minimalism strips away everything unnecessary, leaving only what serves. Middle Eastern design adds warmth through color and geometric patterns that tell stories.</p>
      
      <h2>The Weight of Tradition</h2>
      <p>In Korea, ceramic pottery dates back over 10,000 years. The famous white porcelain of the Joseon Dynasty wasn't just functional—it was philosophy made tangible. The clean lines represented Confucian ideals of purity and simplicity.</p>
      
      <p><strong>Choose your moment. Choose your mug.</strong></p>
    `
  }
};

const BlogPostPage = ({ params }: { params: { slug: string } }) => {
  const routeParams = useParams();
  const locale = routeParams.locale as string;
  const t = useTranslations('blog');
  
  const contentKey = `${params.slug}-${locale}`;
  const fallbackKey = `${params.slug}-en`;
  
  const post = blogContent[contentKey] || blogContent[fallbackKey];
  
  if (!post) {
    notFound();
  }

  return (
    <article className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back Button */}
        <Link 
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-2 text-sand hover:text-sand/80 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Blog
        </Link>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[400px] rounded-lg overflow-hidden mb-8"
        >
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Post Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-playfair mb-4">{post.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-dark/60">
            <span>{post.author}</span>
            <span>•</span>
            <span>{new Date(post.date).toLocaleDateString(locale)}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {post.readTime} {t('min')}
            </span>
          </div>
        </motion.div>

        {/* Share Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8 flex items-center gap-2 text-sand hover:text-sand/80 transition-colors"
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: post.title,
                url: window.location.href
              });
            }
          }}
        >
          <Share2 size={20} />
          Share
        </motion.button>

        {/* Post Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
          style={{
            fontFamily: 'var(--font-inter)',
          }}
        />

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 p-8 bg-cream rounded-lg text-center"
        >
          <h3 className="text-2xl font-playfair mb-4">Find Your Perfect Mug</h3>
          <p className="text-dark/70 mb-6">
            Explore our collection of handcrafted mugs inspired by global design traditions.
          </p>
          <Link 
            href={`/${locale}/shop`}
            className="inline-block bg-sand text-white px-8 py-3 rounded-full font-medium hover:bg-sand/90 transition-colors"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </article>
  );
};

export default BlogPostPage;



