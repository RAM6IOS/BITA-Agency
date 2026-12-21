import {
  ArrowRight,
  GitBranch,
  LayoutGrid,
  RefreshCw,
  Store,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { ServiceId, TranslationContent } from '../data/translations';

const HERO_IMAGE = '/src/assets/images/hero_team_workspace_1797845802787.jpg';

interface HeroSectionProps {
  t: TranslationContent;
  onSelectService: (service: ServiceId) => void;
}

export function HeroSection({ t, onSelectService }: HeroSectionProps) {
  return (
    <section id="home" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-5 sm:gap-6">
            <p className="font-mono text-mono-sm text-outline tracking-[0.04em]">
              {t.hero_tag}
            </p>

            <h1 className="font-display text-display-xl font-semibold text-on-surface text-balance">
              {t.hero_title}
            </h1>

            <p className="font-body text-body-md sm:text-body-lg text-outline max-w-[58ch] text-pretty">
              {t.hero_desc}
            </p>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg font-medium whitespace-nowrap transition-colors duration-150 hover:bg-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t.hero_cta_primary}</span>
                <ArrowRight
                  className="w-[18px] h-[18px] rtl-flip shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-surface-card text-on-surface border border-outline-variant font-label text-label-lg font-medium whitespace-nowrap transition-colors duration-150 hover:border-on-surface hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t.hero_cta_secondary}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-outline-variant rounded-md p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
              <div className="flex items-center justify-between gap-4 pb-3 sm:pb-4 border-b border-outline-variant">
                <span className="font-mono text-mono-sm text-on-surface truncate">
                  {t.diag_header}
                </span>
                <span className="font-mono text-mono-sm text-primary whitespace-nowrap shrink-0">
                  {t.diag_badge}
                </span>
              </div>

              <div className="overflow-hidden rounded-sm border border-outline-variant">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="BITA Agency digital product team collaborating in a modern studio workspace"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>

              <div className="flex flex-col gap-0">
                <button
                  type="button"
                  onClick={() => onSelectService('management')}
                  className="w-full text-start border border-outline-variant rounded-sm p-3.5 sm:p-4 bg-surface flex items-center justify-between gap-4 transition-colors duration-150 hover:border-on-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-sm bg-surface-card border border-outline-variant flex items-center justify-center text-on-surface shrink-0">
                      <GitBranch className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md font-medium text-on-surface truncate">
                        {t.diag_node_1_title}
                      </p>
                      <p className="text-body-sm text-outline truncate hidden sm:block">
                        {t.diag_node_1_sub}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-sm text-outline tabular-nums shrink-0">
                    01
                  </span>
                </button>

                <div className="flex justify-center" aria-hidden="true">
                  <div className="w-px h-3.5 bg-outline-variant" />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService('web-mobile')}
                  className="w-full text-start border border-primary rounded-sm p-3.5 sm:p-4 bg-primary-tint flex items-center justify-between gap-4 transition-colors duration-150 hover:bg-primary/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-sm bg-primary text-on-primary flex items-center justify-center shrink-0">
                      <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md font-medium text-on-primary-tint truncate">
                        {t.diag_node_2_title}
                      </p>
                      <p className="text-body-sm text-on-primary-tint/85 truncate hidden sm:block">
                        {t.diag_node_2_sub}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                    02
                  </span>
                </button>

                <div className="flex justify-center" aria-hidden="true">
                  <div className="w-px h-3.5 bg-outline-variant" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService('ecommerce')}
                    className="text-start border border-outline-variant rounded-sm p-3 sm:p-3.5 bg-surface-card flex flex-col gap-1.5 transition-colors duration-150 hover:border-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <div className="flex items-center justify-between">
                      <Store
                        className="w-4 h-4 text-on-surface"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-mono-sm text-outline tabular-nums">
                        03
                      </span>
                    </div>
                    <p className="font-label text-label-md font-medium text-on-surface truncate">
                      {t.diag_node_3_title}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectService('automation')}
                    className="text-start border border-outline-variant rounded-sm p-3 sm:p-3.5 bg-surface-card flex flex-col gap-1.5 transition-colors duration-150 hover:border-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <div className="flex items-center justify-between">
                      <RefreshCw
                        className="w-4 h-4 text-on-surface"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-mono-sm text-outline tabular-nums">
                        04
                      </span>
                    </div>
                    <p className="font-label text-label-md font-medium text-on-surface truncate">
                      {t.diag_node_4_title}
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
