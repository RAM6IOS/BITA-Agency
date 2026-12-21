import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ServiceId, TranslationContent } from '../data/translations';

const STORAGE_KEY = 'bita_last_inquiry';

interface SavedInquiry {
  name: string;
  company: string;
  contact: string;
  service: ServiceId;
  description: string;
  submittedAt: string;
}

interface ContactSectionProps {
  t: TranslationContent;
  selectedService: ServiceId;
  onChangeService: (service: ServiceId) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s().-]{6,}$/;

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  return EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed);
}

export function ContactSection({
  t,
  selectedService,
  onChangeService,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [lastInquiry, setLastInquiry] = useState<SavedInquiry | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry;
        if (parsed && parsed.name && parsed.company) {
          setLastInquiry(parsed);
        }
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }
  }, []);

  const serviceOptions: { value: ServiceId; label: string }[] = [
    { value: 'web-mobile', label: t.srv_1_title },
    { value: 'ecommerce', label: t.srv_2_title },
    { value: 'management', label: t.srv_3_title },
    { value: 'saas', label: t.srv_4_title },
    { value: 'automation', label: t.srv_5_title },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!isValidContact(contact)) {
      setError(t.form_error_contact);
      return;
    }

    if (description.trim().length < 15) {
      setError(t.form_error_desc);
      return;
    }

    const record: SavedInquiry = {
      name: name.trim(),
      company: company.trim(),
      contact: contact.trim(),
      service: selectedService,
      description: description.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write errors in restricted contexts
    }

    setLastInquiry(record);
    setSubmitted(true);
    setName('');
    setCompany('');
    setContact('');
    setDescription('');
  };

  const handleDismissSaved = () => {
    setLastInquiry(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const getServiceLabel = (id: ServiceId) =>
    serviceOptions.find((opt) => opt.value === id)?.label ?? id;

  return (
    <section id="contact" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            <span className="font-mono text-mono-sm text-primary font-medium">
              {t.contact_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg font-semibold text-on-surface text-balance">
              {t.contact_title}
            </h2>
            <p className="text-body-md sm:text-body-lg text-outline text-pretty">
              {t.contact_desc}
            </p>
            <p className="text-body-sm text-outline">{t.contact_location}</p>

            <div className="pt-5 border-t border-outline-variant flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-outline">
                {t.contact_social_label}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.instagram.com/agencybita/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-surface-card border border-outline-variant font-label text-label-md font-medium text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Instagram</span>
                  <ArrowUpRight
                    className="w-4 h-4 rtl-flip"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://www.facebook.com/p/BITA-Agency-61595125138940/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-surface-card border border-outline-variant font-label text-label-md font-medium text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Facebook</span>
                  <ArrowUpRight
                    className="w-4 h-4 rtl-flip"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {lastInquiry && !submitted && (
              <div className="border border-outline-variant rounded-md bg-surface-card p-4 flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-mono text-mono-sm text-primary font-medium">
                    {t.form_saved_label}
                  </span>
                  <p className="text-body-sm font-medium text-on-surface truncate">
                    {lastInquiry.name} · {lastInquiry.company}
                  </p>
                  <p className="text-body-sm text-outline truncate">
                    {getServiceLabel(lastInquiry.service)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDismissSaved}
                  aria-label={t.form_saved_clear}
                  className="text-outline hover:text-on-surface p-1 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-surface-card border border-outline-variant rounded-md p-5 sm:p-6 lg:p-8">
            {submitted ? (
              <div className="py-8 sm:py-10 flex flex-col items-start gap-5">
                <CheckCircle2
                  className="w-8 h-8 text-primary"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-2 max-w-prose">
                  <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                    {t.form_success_title}
                  </h3>
                  <p className="text-body-md text-outline">
                    {t.form_success_desc}
                  </p>
                </div>
                {lastInquiry && (
                  <div className="w-full border border-outline-variant rounded-sm bg-surface p-4 flex flex-col gap-1.5 text-body-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-on-surface">
                        {lastInquiry.name} · {lastInquiry.company}
                      </span>
                      <span className="text-outline">
                        {lastInquiry.contact}
                      </span>
                    </div>
                    <p className="text-primary font-medium">
                      {getServiceLabel(lastInquiry.service)}
                    </p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-surface text-on-surface border border-outline-variant font-label text-label-md font-medium hover:border-on-surface transition-colors duration-150 cursor-pointer"
                >
                  {t.form_reset}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 sm:gap-5"
                noValidate={false}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md font-medium text-on-surface">
                      {t.form_name}
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.form_name_ph}
                      className="w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-variant text-body-md placeholder:text-outline/75 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md font-medium text-on-surface">
                      {t.form_company}
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.form_company_ph}
                      className="w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-variant text-body-md placeholder:text-outline/75 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md font-medium text-on-surface">
                      {t.form_contact}
                    </span>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={t.form_contact_ph}
                      className="w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-variant text-body-md placeholder:text-outline/75 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md font-medium text-on-surface">
                      {t.form_service}
                    </span>
                    <select
                      value={selectedService}
                      onChange={(e) =>
                        onChangeService(e.target.value as ServiceId)
                      }
                      className="w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-variant text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    >
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md font-medium text-on-surface">
                    {t.form_desc}
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={t.form_desc_ph}
                    className="w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-variant text-body-md placeholder:text-outline/75 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150 resize-y"
                  />
                </label>

                {error && (
                  <p
                    role="alert"
                    className="text-body-sm font-medium text-[#9B1C1C] bg-[#FDF2F2] border border-[#F8B4B4] rounded-sm px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg font-medium whitespace-nowrap transition-colors duration-150 hover:bg-on-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>{t.form_submit}</span>
                    <ArrowRight
                      className="w-[18px] h-[18px] rtl-flip"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
