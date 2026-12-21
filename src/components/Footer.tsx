import { BitaLogo } from './BitaLogo';
import type { ServiceId, TranslationContent } from '../data/translations';

interface FooterProps {
  t: TranslationContent;
  onSelectService: (service: ServiceId) => void;
}

export function Footer({ t, onSelectService }: FooterProps) {
  const services: { id: ServiceId; label: string }[] = [
    { id: 'web-mobile', label: t.srv_1_title },
    { id: 'ecommerce', label: t.srv_2_title },
    { id: 'management', label: t.srv_3_title },
    { id: 'saas', label: t.srv_4_title },
    { id: 'automation', label: t.srv_5_title },
  ];

  return (
    <footer className="bg-dark-surface text-on-dark-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 flex flex-col gap-10 sm:gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <BitaLogo inverted />
            <p className="font-label text-label-lg font-medium text-on-dark-surface">
              {t.footer_tagline}
            </p>
            <p className="text-body-sm text-dark-outline max-w-sm leading-relaxed">
              {t.footer_desc}
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-dark-outline">
              {t.footer_nav_title}
            </span>
            <a
              href="#home"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              {t.nav_home}
            </a>
            <a
              href="#about"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              {t.nav_about}
            </a>
            <a
              href="#services"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              {t.nav_services}
            </a>
            <a
              href="#approach"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              {t.nav_approach}
            </a>
            <a
              href="#contact"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              {t.nav_contact}
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-dark-outline">
              {t.footer_srv_title}
            </span>
            {services.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => onSelectService(srv.id)}
                className="text-start text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit cursor-pointer"
              >
                {srv.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-dark-outline">
              {t.footer_social_title}
            </span>
            <a
              href="https://www.instagram.com/agencybita/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/p/BITA-Agency-61595125138940/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-on-dark-surface hover:text-pure-white underline-offset-4 hover:underline transition-colors duration-150 w-fit"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-body-sm text-dark-outline">{t.footer_copy}</p>
          <span className="font-mono text-mono-sm text-dark-outline">
            {t.footer_location}
          </span>
        </div>
      </div>
    </footer>
  );
}
