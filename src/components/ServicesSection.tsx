import {
  ArrowRight,
  FolderKanban,
  Network,
  ShoppingBag,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { ServiceId, TranslationContent } from '../data/translations';

const ECOMMERCE_IMAGE =
  '/src/assets/images/service_ecommerce_ops_1797845803160.jpg';
const SOFTWARE_IMAGE =
  '/src/assets/images/service_software_workflow_1797845804223.jpg';
const AUTOMATION_IMAGE =
  '/src/assets/images/service_automation_systems_1797845806281.jpg';

interface ServicesSectionProps {
  t: TranslationContent;
  onSelectService: (service: ServiceId) => void;
}

export function ServicesSection({ t, onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24 flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-primary font-medium">
              {t.services_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg font-semibold text-on-surface text-balance">
              {t.services_title}
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-label text-label-md font-medium text-primary hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{t.services_link}</span>
            <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6 items-stretch">
          {/* 01 Custom Web & Mobile Applications */}
          <article className="md:col-span-3 bg-surface-card border border-outline-variant rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 hover:border-on-surface">
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-sm bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-mono-sm text-outline tabular-nums">
                  01
                </span>
              </div>

              <div className="bg-surface border border-outline-variant rounded-sm p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4 text-body-sm">
                  <span className="font-label font-medium text-on-surface">
                    {t.srv_1_row_1}
                  </span>
                  <span className="font-mono text-mono-sm text-primary shrink-0">
                    Web
                  </span>
                </div>
                <div className="h-px bg-outline-variant" />
                <div className="flex items-center justify-between gap-4 text-body-sm">
                  <span className="font-label font-medium text-on-surface">
                    {t.srv_1_row_2}
                  </span>
                  <span className="font-mono text-mono-sm text-outline shrink-0">
                    Mobile
                  </span>
                </div>
                <div className="h-px bg-outline-variant" />
                <div className="flex items-center justify-between gap-4 text-body-sm">
                  <span className="font-label font-medium text-on-surface">
                    {t.srv_1_row_3}
                  </span>
                  <span className="font-mono text-mono-sm text-outline shrink-0">
                    API
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface-card">
                  {t.srv_1_title}
                </h3>
                <p className="text-body-md text-outline">{t.srv_1_desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService('web-mobile')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-md font-medium text-primary hover:text-on-surface transition-colors duration-150 cursor-pointer pt-1"
              >
                <span>{t.services_select_cta}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 02 E-commerce Solutions */}
          <article className="md:col-span-3 bg-surface-card border border-outline-variant rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 hover:border-on-surface">
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-sm bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-mono-sm text-outline tabular-nums">
                  02
                </span>
              </div>

              <div className="overflow-hidden rounded-sm border border-outline-variant">
                <SafeImage
                  src={ECOMMERCE_IMAGE}
                  alt="Modern e-commerce fulfillment and inventory operations desk"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface-card">
                  {t.srv_2_title}
                </h3>
                <p className="text-body-md text-outline">{t.srv_2_desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService('ecommerce')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-md font-medium text-primary hover:text-on-surface transition-colors duration-150 cursor-pointer pt-1"
              >
                <span>{t.services_select_cta}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 03 Business Management Software */}
          <article className="md:col-span-2 bg-surface-card border border-outline-variant rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 hover:border-on-surface">
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-sm bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <FolderKanban className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-mono-sm text-outline tabular-nums">
                  03
                </span>
              </div>

              <div className="overflow-hidden rounded-sm border border-outline-variant">
                <SafeImage
                  src={SOFTWARE_IMAGE}
                  alt="Business operations manager organizing workflows on a laptop"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface-card">
                  {t.srv_3_title}
                </h3>
                <p className="text-body-sm sm:text-body-md text-outline">
                  {t.srv_3_desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService('management')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-md font-medium text-primary hover:text-on-surface transition-colors duration-150 cursor-pointer pt-1"
              >
                <span>{t.services_select_cta}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 04 SaaS & Digital Platforms */}
          <article className="md:col-span-2 bg-surface-card border border-outline-variant rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 hover:border-on-surface">
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-sm bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <Network className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-mono-sm text-outline tabular-nums">
                  04
                </span>
              </div>

              <div className="bg-surface border border-outline-variant rounded-sm p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3 text-body-sm">
                  <span className="font-label font-medium text-on-surface">
                    {t.srv_4_row_1}
                  </span>
                  <span className="font-mono text-mono-sm text-primary shrink-0">
                    SaaS
                  </span>
                </div>
                <div className="h-px bg-outline-variant" />
                <div className="flex items-center justify-between gap-3 text-body-sm">
                  <span className="font-label font-medium text-on-surface">
                    {t.srv_4_row_2}
                  </span>
                  <span className="font-mono text-mono-sm text-outline shrink-0">
                    Auth
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface-card">
                  {t.srv_4_title}
                </h3>
                <p className="text-body-sm sm:text-body-md text-outline">
                  {t.srv_4_desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService('saas')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-md font-medium text-primary hover:text-on-surface transition-colors duration-150 cursor-pointer pt-1"
              >
                <span>{t.services_select_cta}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 05 Automation & Integrations */}
          <article className="md:col-span-2 bg-surface-card border border-outline-variant rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 hover:border-on-surface">
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-sm bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-mono-sm text-outline tabular-nums">
                  05
                </span>
              </div>

              <div className="overflow-hidden rounded-sm border border-outline-variant">
                <SafeImage
                  src={AUTOMATION_IMAGE}
                  alt="Minimalist developer workstation representing connected automation systems"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface-card">
                  {t.srv_5_title}
                </h3>
                <p className="text-body-sm sm:text-body-md text-outline">
                  {t.srv_5_desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService('automation')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-md font-medium text-primary hover:text-on-surface transition-colors duration-150 cursor-pointer pt-1"
              >
                <span>{t.services_select_cta}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
