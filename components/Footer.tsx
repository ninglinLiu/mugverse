"use client";

import Link from "next/link";
import { Instagram, Twitter, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

interface FooterProps {
  locale: string;
}

const Footer = ({ locale }: FooterProps) => {
  const t = useTranslations('footer');

  return (
    <footer className="bg-cream text-dark py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-playfair font-bold mb-4">MugVerse</h3>
            <p className="text-sm mb-4">{t('tagline')}</p>
            <p className="text-xs text-dark/70">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/shop`} className="hover:text-sand transition-colors">
                  {t('shopAll')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-sand transition-colors">
                  {t('ourStory')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-sand transition-colors">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">{t('legal')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/legal/privacy-policy`} className="hover:text-sand transition-colors">
                  {t('privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/terms`} className="hover:text-sand transition-colors">
                  {t('terms')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/refunds`} className="hover:text-sand transition-colors">
                  {t('refunds')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/cookies`} className="hover:text-sand transition-colors">
                  {t('cookies')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">{t('stayConnected')}</h4>
            <p className="text-sm mb-4">{t('newsletter')}</p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-sand transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sand transition-colors">
                <Twitter size={20} />
              </a>
              <a href="mailto:hello@mugverse.jp" className="hover:text-sand transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark/10 pt-8 text-center text-sm text-dark/70">
          <p>&copy; {new Date().getFullYear()} MugVerse. {t('allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



