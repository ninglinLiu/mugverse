"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Instagram, Twitter, Send } from "lucide-react";
import Button from "@/components/Button";
import { useTranslations } from "next-intl";

const ContactPage = () => {
  const t = useTranslations('contact');
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-cream p-8 rounded-lg"
          >
            <h2 className="text-2xl font-playfair mb-6">{t('sendMessage')}</h2>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-playfair mb-2">{t('thankYou')}</h3>
                <p className="text-dark/70">{t('getBack')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    {t('name')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-cream focus:border-sand outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    {t('email')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-cream focus:border-sand outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    {t('subject')} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-cream focus:border-sand outline-none transition-colors"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    {t('message')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-cream focus:border-sand outline-none transition-colors resize-none"
                    placeholder="Tell us more..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  {t('send')}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div>
              <h2 className="text-2xl font-playfair mb-6">{t('contactInfo')}</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-sand" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('email')}</h3>
                    <a 
                      href="mailto:hello@mugverse.com" 
                      className="text-dark/70 hover:text-sand transition-colors"
                    >
                      hello@mugverse.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-sand" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('headquarters')}</h3>
                    <p className="text-dark/70">
                      123 Design District<br />
                      Singapore 123456
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h2 className="text-2xl font-playfair mb-6">{t('followUs')}</h2>
              <p className="text-dark/70 mb-4">
                Stay connected and get daily inspiration from our community of coffee and design lovers.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-cream rounded-lg flex items-center justify-center hover:bg-sand hover:text-white transition-colors"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-cream rounded-lg flex items-center justify-center hover:bg-sand hover:text-white transition-colors"
                >
                  <Twitter size={24} />
                </a>
                <a
                  href="mailto:hello@mugverse.com"
                  className="w-12 h-12 bg-cream rounded-lg flex items-center justify-center hover:bg-sand hover:text-white transition-colors"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-cream p-8 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-dark/40">
                <MapPin className="mx-auto mb-2" size={48} />
                <p>Map Integration</p>
                <p className="text-sm">Singapore Office Location</p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-cream p-6 rounded-lg">
              <h3 className="font-semibold mb-4">{t('businessHours')}</h3>
              <div className="space-y-2 text-sm text-dark/70">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium text-dark">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium text-dark">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-dark">Closed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;



