import Image from 'next/image';
import type { Metadata } from 'next';
import { stegaClean } from 'next-sanity';
import { FaqAccordion } from '@/app/_components/FaqAccordion';
import { isLocale, defaultLocale, type Locale } from '@/config/i18n';
import { siteConfig } from '@/config/site';
import { photoProps, type Photo } from '@/lib/photo';
import { getSiteCopy } from '@/sanity/copy';

/**
 * Coffee curation for roasters, importers and brands (B2B). Standalone page,
 * separate from the Consultorio services. Text and photos: Studio → Curaduría.
 */

const CURATION_EMAIL = 'hello@thecoffeefive.com';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const c = (await getSiteCopy(locale)).curation;
  return { title: stegaClean(c.heroTitle), description: stegaClean(c.intro).slice(0, 160) };
}

/** A photo, or a labelled placeholder until one is added in the Studio. */
function PhotoSlot({ photo, label, sizes, priority }: { photo: Photo; label: string; sizes: string; priority?: boolean }) {
  if (photo.src) {
    return <Image {...photoProps(photo)} alt={photo.alt} fill className="object-cover" sizes={sizes} priority={priority} />;
  }
  return (
    <div data-sanity={photo.edit} className="absolute inset-0 bg-coffee-900 flex items-center justify-center">
      <span className="text-[10px] tracking-[0.15em] uppercase text-coffee-600">
        {label} · {photo.alt}
      </span>
    </div>
  );
}

export default async function CuraduriaPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const c = (await getSiteCopy(locale)).curation;
  const mailto = `mailto:${CURATION_EMAIL}?subject=${encodeURIComponent(stegaClean(c.mailSubject))}`;
  const whatsapp = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(stegaClean(c.whatsappMessage))}`;

  return (
    <main>
      {/* Hero: full screen from the top, behind the nav. */}
      <section className="relative min-h-screen flex items-end">
        <PhotoSlot photo={c.heroPhoto} label={c.photoPlaceholder} sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-black/80 via-coffee-black/30 to-transparent pointer-events-none" />
        <div className="container-site relative z-10 below-logo pb-12 md:pb-16 lg:pb-20">
          <p className="text-[10px] tracking-[0.15em] uppercase text-coffee-400 mb-4">{c.heroEyebrow}</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-white max-w-3xl mb-8 leading-tight">
            {c.heroTitle}
          </h1>
          <a
            href="#propuesta"
            className="inline-block px-8 py-3 border border-coffee-white text-coffee-white text-[12px] tracking-[0.1em] uppercase rounded-full hover:bg-coffee-white/10 transition-colors min-h-[44px] font-semibold"
          >
            {c.heroCta}
          </a>
        </div>
      </section>

      {/* Intro */}
      <section className="container-site section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <p className="text-lg md:text-xl text-coffee-white leading-relaxed">{c.intro}</p>
          <div className="relative aspect-[4/3] rounded-md overflow-hidden">
            <PhotoSlot photo={c.introPhoto} label={c.photoPlaceholder} sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-t border-coffee-800">
        <div className="container-site section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
            <div className="lg:sticky lg:top-28 self-start">
              <h2 className="text-2xl md:text-3xl font-bold text-coffee-white mb-8">{c.servicesTitle}</h2>
              <div className="relative aspect-[4/5] rounded-md overflow-hidden">
                <PhotoSlot photo={c.servicesPhoto} label={c.photoPlaceholder} sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
            </div>
            <ol>
              {c.services.map((service, i) => (
                <li key={i} className="border-t border-coffee-800 first:border-t-0 lg:first:border-t py-8 first:pt-0 lg:first:pt-8">
                  <p className="text-[11px] tracking-[0.15em] text-coffee-orange font-medium mb-3">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-lg md:text-xl font-bold text-coffee-white mb-3">{service.title}</h3>
                  <p className="text-sm text-coffee-400 leading-relaxed max-w-xl">{service.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* From origin to export: four photos, captioned by their alt text. */}
      <section className="border-t border-coffee-800">
        <div className="container-site section-padding">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[c.gallery1, c.gallery2, c.gallery3, c.gallery4].map((photo, i) => (
              <figure key={i}>
                <div className="relative aspect-[3/4] rounded-md overflow-hidden">
                  <PhotoSlot photo={photo} label={c.photoPlaceholder} sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
                <figcaption className="mt-3 text-[10px] tracking-[0.15em] uppercase text-coffee-400">
                  <span className="text-coffee-orange mr-2">{String(i + 1).padStart(2, '0')}</span>
                  {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion items={c.faqs} title={c.faqTitle} />

      {/* Proposal request */}
      <section id="propuesta" className="scroll-mt-20 md:scroll-mt-24 bg-coffee-cream text-coffee-black">
        <div className="container-site py-24 md:py-32 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">{c.contactTitle}</h2>
          <p className="text-sm text-coffee-400 mb-10 max-w-md mx-auto">{c.contactBody}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={mailto}
              className="inline-flex items-center justify-center px-8 py-3 bg-coffee-black text-coffee-white text-[12px] tracking-[0.1em] uppercase rounded-sm hover:bg-coffee-800 transition-colors min-h-[44px] font-semibold"
            >
              {c.emailCta}
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-coffee-black text-coffee-black text-[12px] tracking-[0.1em] uppercase rounded-sm hover:bg-coffee-black/5 transition-colors min-h-[44px] font-semibold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 01-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 01-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 016.67 2.77 9.37 9.37 0 012.76 6.67c0 5.2-4.23 9.42-9.44 9.42zm8.03-17.45A11.27 11.27 0 0012.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.25l5.6-1.47a11.33 11.33 0 005.84 1.6h.01c6.25 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.89-3.32-8.03z" />
              </svg>
              {c.whatsappCta}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
