import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApproachSection } from './components/ApproachSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyBitaSection } from './components/WhyBitaSection';
import {
  translations,
  type Language,
  type ServiceId,
} from './data/translations';

const LANG_STORAGE_KEY = 'bita_lang';
const SECTION_IDS = ['home', 'about', 'services', 'approach', 'contact'];

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<ServiceId>('web-mobile');
  const [activeSection, setActiveSection] = useState<string>('home');

  const t = translations[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const handleSelectService = (service: ServiceId) => {
    setSelectedService(service);
    setMobileMenuOpen(false);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      <Header
        lang={lang}
        t={t}
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onChangeLang={(next) => {
          setLang(next);
          setMobileMenuOpen(false);
        }}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
      />

      <main className="flex-1">
        <HeroSection t={t} onSelectService={handleSelectService} />
        <AboutSection t={t} />
        <ServicesSection t={t} onSelectService={handleSelectService} />
        <ApproachSection t={t} />
        <WhyBitaSection t={t} />
        <ContactSection
          t={t}
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>

      <Footer t={t} onSelectService={handleSelectService} />
    </div>
  );
}
