"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, Star, Instagram } from "lucide-react";

export default function HomePage() {
  const t = useTranslations('hero');
  
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-cream/30 to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-playfair font-bold text-dark mb-6">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl text-dark/80 mb-8 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-4">
                {t('shopNow')}
              </Button>
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                {t('exploreCollection')}
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Coffee and ceramics"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark mb-6">
              コレクション
            </h2>
            <p className="text-xl text-dark/70 max-w-2xl mx-auto">
              日本の職人による手作りのセラミックコーヒーカップをご覧ください
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "エスプレッソカップ",
                description: "60-100mlの小さなカップで、エスプレッソの香りと味を最大限に楽しめます",
                image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "ラテカップ", 
                description: "200-300mlの容量で、ラテアートを美しく映し出します",
                image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "マグカップ",
                description: "300-450mlの大容量で、日常のコーヒータイムをより豊かに",
                image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              }
            ].map((collection, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square bg-cream rounded-xl overflow-hidden mb-6">
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-playfair font-semibold text-dark mb-3">
                  {collection.title}
                </h3>
                <p className="text-dark/70 mb-4">
                  {collection.description}
                </p>
                <Link 
                  href="/ja/shop" 
                  className="inline-flex items-center text-sand hover:text-sand/80 transition-colors font-medium"
                >
                  コレクションを見る
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark mb-6">
              お客様の声
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "京都の職人による手作りのマグカップは、毎日のコーヒータイムが特別な時間になりました。",
                author: "田中さん",
                location: "東京"
              },
              {
                text: "デザインが美しく、使い心地も抜群です。日本の職人技術の素晴らしさを感じます。",
                author: "佐藤さん", 
                location: "大阪"
              },
              {
                text: "家族みんなで愛用しています。一つ一つが手作りで、温かみがあります。",
                author: "山田さん",
                location: "名古屋"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-sand fill-current" size={20} />
                  ))}
                </div>
                <p className="text-dark/80 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-dark">{testimonial.author}</p>
                  <p className="text-dark/60 text-sm">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark mb-6">
              Instagram
            </h2>
            <p className="text-xl text-dark/70 max-w-2xl mx-auto">
              #MugVerse でお客様のコーヒータイムをシェアしてください
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", 
              "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative aspect-square bg-cream rounded-lg overflow-hidden group cursor-pointer"
              >
                <Image
                  src={image}
                  alt={`Instagram post ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={24} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-sand hover:text-sand/80 transition-colors font-medium"
            >
              Instagramでフォローする
              <ArrowRight className="ml-2" size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}