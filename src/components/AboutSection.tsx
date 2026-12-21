import { Compass, Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { TranslationContent } from '../data/translations';

const ABOUT_IMAGE = '/src/assets/images/about_product_design_1797845802943.jpg';

interface AboutSectionProps {
  t: TranslationContent;
}

export function AboutSection({ t }: AboutSectionProps) {
  const pillars = [
    { icon: Compass, title: t.about_p1_title, desc: t.about_p1_desc },
    { icon: Layers, title: t.about_p2_title, desc: t.about_p2_desc },
    { icon: ShieldCheck, title: t.about_p3_title, desc: t.about_p3_desc },
    { icon: TrendingUp, title: t.about_p4_title, desc: t.about_p4_desc },
  ];

  return (
    <section
      id="about"
      className="border-b border-outline-variant bg-surface-card"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-primary font-medium">
              {t.about_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg font-semibold text-on-surface text-balance">
              {t.about_title}
            </h2>
            <p className="text-body-md sm:text-body-lg text-outline text-pretty">
              {t.about_desc}
            </p>
            <div className="mt-2 overflow-hidden rounded-md border border-outline-variant">
              <SafeImage
                src={ABOUT_IMAGE}
                alt="Software engineer and product designer reviewing structured interface architecture"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="border border-outline-variant rounded-md p-5 sm:p-6 bg-surface flex flex-col justify-between gap-4 sm:gap-5 h-full"
                >
                  <div className="flex items-start sm:flex-col gap-3 sm:gap-4">
                    <Icon
                      className="w-[22px] h-[22px] text-primary shrink-0 mt-0.5 sm:mt-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                        {pillar.title}
                      </h3>
                      <p className="text-body-sm text-outline leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
