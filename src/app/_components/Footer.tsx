'use client';

import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useTranslation } from './LanguageProvider';
import { LocaleLink } from './LocaleLink';
import { LanguageToggle } from './LanguageToggle';
import { NewsletterForm } from './NewsletterForm';

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-coffee-black border-t border-coffee-800 min-h-screen flex flex-col">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-20 flex-1 flex flex-col w-full">
        {/* Logo centered in the viewport */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <Image
            src="/logo.svg"
            alt="Coffee Five"
            width={180}
            height={280}
            className="mb-10 brightness-0 invert"
          />
          <div style={{ marginLeft: 45 }}>
            <p
              className="text-3xl md:text-4xl tracking-tight text-white"
              style={{ fontFamily: "'salted', cursive", fontWeight: 400 }}
            >
              The Coffee Five
            </p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-coffee-400 mt-3">
              {t.footer.peaceOfMind}
            </p>
          </div>
        </div>

        {/* Navigation grid — pinned to bottom */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 pt-16 pb-10">
          {/* Café */}
          <div>
            <h5 className="text-[11px] tracking-[0.15em] uppercase text-coffee-white font-bold mb-3">{t.footer.colCafe}</h5>
            <ul className="space-y-0">
              <li><LocaleLink href="/cafe-verde" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.cafeVerde}</LocaleLink></li>
              <li><LocaleLink href="/tostado" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.cafeTostado}</LocaleLink></li>
              <li><LocaleLink href="/tostado" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.merch}</LocaleLink></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h5 className="text-[11px] tracking-[0.15em] uppercase text-coffee-white font-bold mb-3">{t.footer.colServices}</h5>
            <ul className="space-y-0">
              <li><LocaleLink href="/curaduria" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.curation}</LocaleLink></li>
              <li><LocaleLink href="/services" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.fincas}</LocaleLink></li>
              <li><LocaleLink href="/services" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.lab}</LocaleLink></li>
              <li><LocaleLink href="/services" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.formacion}</LocaleLink></li>
            </ul>
          </div>

          {/* Compañía */}
          <div>
            <h5 className="text-[11px] tracking-[0.15em] uppercase text-coffee-white font-bold mb-3">{t.footer.colCompany}</h5>
            <ul className="space-y-0">
              <li><LocaleLink href="/about" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.aboutJuan}</LocaleLink></li>
              <li><LocaleLink href="/blog" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.journal}</LocaleLink></li>
              <li><LocaleLink href="/contact" className="text-sm text-coffee-400 hover:text-coffee-white transition-colors inline-flex items-center min-h-[36px]">{t.footer.contact}</LocaleLink></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="text-[11px] tracking-[0.15em] uppercase text-coffee-white font-bold mb-3">{t.footer.colNewsletter}</h5>
            <p className="text-sm text-coffee-400 mb-4">{t.footer.newsletterBlurb}</p>
            <NewsletterForm />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-coffee-800 mt-auto" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8">
          <p className="text-[11px] text-coffee-600">
            © {new Date().getFullYear()} Coffee Five. {t.footer.location}
          </p>

          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/thecoffeefive/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-coffee-400 hover:text-coffee-white transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp.number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-coffee-400 hover:text-coffee-white transition-colors"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>

          <LanguageToggle
            className="flex items-center gap-4 text-[11px]"
            activeClassName="text-coffee-white font-medium"
            inactiveClassName="text-coffee-600 hover:text-coffee-400 transition-colors"
            separatorClassName="text-coffee-600"
          />
        </div>
      </div>
    </footer>
  );
}
