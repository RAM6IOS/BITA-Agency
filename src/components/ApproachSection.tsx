import { useState } from 'react';
import { Check } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface ApproachSectionProps {
  t: TranslationContent;
}

export function ApproachSection({ t }: ApproachSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = t.steps[activeIndex] ?? t.steps[0];

  return (
    <section
      id="approach"
      className="border-b border-outline-variant bg-surface-card"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24 flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-primary font-medium">
              {t.approach_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg font-semibold text-on-surface text-balance">
              {t.approach_title}
            </h2>
          </div>
          <p className="text-body-sm text-outline">{t.approach_hint}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {t.steps.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`text-start border-t-2 pt-5 sm:pt-6 flex flex-col gap-2.5 sm:gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'border-primary'
                    : 'border-outline-variant hover:border-on-surface'
                }`}
              >
                <span
                  className={`font-mono text-mono-sm tabular-nums font-medium ${
                    isActive ? 'text-primary' : 'text-outline'
                  }`}
                >
                  {step.phase}
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                  {step.title}
                </h3>
                <p className="text-body-sm sm:text-body-md text-outline">
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>

        <div className="border border-outline-variant rounded-md bg-surface p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-baseline gap-3 shrink-0">
            <span className="font-mono text-mono-sm text-primary tabular-nums font-medium">
              {activeStep.index}
            </span>
            <span className="font-label text-label-md font-semibold text-on-surface">
              {activeStep.title} · {t.approach_deliverables_label}
            </span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 flex-1 lg:justify-end">
            {activeStep.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-body-sm text-on-surface"
              >
                <Check
                  className="w-4 h-4 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
