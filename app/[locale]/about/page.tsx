"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Compass, Users, Heart, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

const AboutPage = () => {
  const t = useTranslations('about');
  const params = useParams();
  const locale = params.locale as string;

  const values = [
    {
      icon: Compass,
      title: t('values.crossCulturalDesign.title'),
      description: t('values.crossCulturalDesign.description'),
    },
    {
      icon: Users,
      title: t('values.artisanPartnerships.title'),
      description: t('values.artisanPartnerships.description'),
    },
    {
      icon: Heart,
      title: t('values.mindfulRituals.title'),
      description: t('values.mindfulRituals.description'),
    },
    {
      icon: Sparkles,
      title: t('values.sustainableBeauty.title'),
      description: t('values.sustainableBeauty.description'),
    },
  ];

  const timeline = [
    {
      year: "2020",
      title: t('timeline.2020.title'),
      description: t('timeline.2020.description'),
    },
    {
      year: "2021",
      title: t('timeline.2021.title'),
      description: t('timeline.2021.description'),
    },
    {
      year: "2022",
      title: t('timeline.2022.title'),
      description: t('timeline.2022.description'),
    },
    {
      year: "2023",
      title: t('timeline.2023.title'),
      description: t('timeline.2023.description'),
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=1920&q=80"
            alt="About Us"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-dark/50" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-playfair mb-6">{t('title')}</h1>
          <p className="text-xl max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-playfair mb-6">{t('mission')}</h2>
            <p className="text-lg text-dark/80 mb-6">
              {t('missionText')}
            </p>
            <p className="text-lg text-dark/80">
              {t('missionText2')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-cream">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-playfair mb-4">{t('whatWeBelieve')}</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background p-8 rounded-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-sand/20 rounded-full mb-4">
                  <value.icon className="text-sand" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-dark/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-lg overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&q=80"
                alt="Craftsmanship"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-playfair mb-6">{t('handcraftedExcellence')}</h2>
              <p className="text-lg mb-4 text-dark/80">
                {t('craftsmanshipText')}
              </p>
              <p className="text-lg mb-4 text-dark/80">
                {t('craftsmanshipText2')}
              </p>
              <p className="text-lg text-dark/80">
                {t('craftsmanshipText3')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-playfair mb-4">{t('ourJourney')}</h2>
          </motion.div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-8"
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-sand rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {item.year}
                  </div>
                </div>
                <div className="flex-1 bg-cream p-6 rounded-lg">
                  <h3 className="text-2xl font-playfair mb-2">{item.title}</h3>
                  <p className="text-dark/70">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-playfair mb-6">{t('joinCommunity')}</h2>
            <p className="text-lg text-dark/70 mb-8 max-w-2xl mx-auto">
              {t('communityText')}
            </p>
            <a 
              href={`/${locale}/shop`}
              className="inline-block bg-sand text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-sand/90 transition-colors"
            >
              {t('exploreCollection')}
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;



