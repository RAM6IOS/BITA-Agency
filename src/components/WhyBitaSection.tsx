import type { TranslationContent } from '../data/translations';

interface WhyBitaSectionProps {
  t: TranslationContent;
}

export function WhyBitaSection({ t }: WhyBitaSectionProps) {
  return (
    <section className="bg-dark-surface text-on-dark-surface border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-on-dark-surface/85 font-medium">
              {t.why_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg font-semibold text-on-dark-surface text-balance">
              {t.why_title}
            </h2>
            <p className="text-body-md text-dark-outline text-pretty">
              {t.why_desc}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-dark-outline-variant border-t border-b border-dark-outline-variant">
            {t.why_items.map((item, idx) => (
              <div
                key={item}
                className="py-4 sm:py-5 flex items-center justify-between gap-6"
              >
                <h3 className="font-headline text-headline-sm font-medium text-on-dark-surface tracking-[0.005em]">
                  {item}
                </h3>
                <span className="font-mono text-mono-sm text-dark-outline tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
