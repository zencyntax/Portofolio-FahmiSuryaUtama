import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiArrowUpRightBold,
  PiEyeBold,
} from 'react-icons/pi';
import { certificates } from '../data/certificates';
import type { CertificateCategory } from '../data/types';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { HeadingReveal } from '../components/motion/HeadingReveal';
import { WordScrub } from '../components/motion/WordScrub';
import { FilterPills, type FilterOption } from '../components/ui/FilterPills';
import { CertPreview } from '../components/ui/CertPreview';
import { CertificateFolder } from '../components/ui/CertificateFolder';
import { Modal } from '../components/ui/Modal';
import { SampleBadge } from '../components/ui/SampleBadge';

type FilterValue = 'all' | CertificateCategory;

export function Certificates() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [activeCertId, setActiveCertId] = useState<string | null>(null);

  const filterOptions: FilterOption<FilterValue>[] = [
    { value: 'all', label: dict.certificates.filters.all },
    { value: 'mobile', label: dict.certificates.filters.mobile },
    { value: 'data', label: dict.certificates.filters.data },
    { value: 'cloud', label: dict.certificates.filters.cloud },
    { value: 'web', label: dict.certificates.filters.web },
  ];

  const filtered = useMemo(
    () =>
      activeFilter === 'all'
        ? certificates
        : certificates.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const previewIndex = useMemo(
    () => (activeCertId ? filtered.findIndex((c) => c.id === activeCertId) : -1),
    [activeCertId, filtered],
  );

  const activeCert = previewIndex >= 0 ? filtered[previewIndex] : null;

  const openFromFolder = (certId: string) => {
    setActiveFilter('all');
    setActiveCertId(certId);
  };

  const goPrev = () => {
    if (filtered.length <= 1 || previewIndex < 0) return;
    const nextIdx = (previewIndex - 1 + filtered.length) % filtered.length;
    setActiveCertId(filtered[nextIdx].id);
  };

  const goNext = () => {
    if (filtered.length <= 1 || previewIndex < 0) return;
    const nextIdx = (previewIndex + 1) % filtered.length;
    setActiveCertId(filtered[nextIdx].id);
  };

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const activeCategoryLabel =
    activeFilter === 'all'
      ? dict.certificates.filters.all
      : dict.certificates.filters[activeFilter];

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-t border-[var(--border-card)] bg-[var(--bg-main)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <HeadingReveal
            id="certificates-heading"
            line1={dict.certificates.headingLine1}
            line2={dict.certificates.headingLine2}
          />
          <WordScrub
            text={dict.certificates.subtitle}
            className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)] sm:text-right sm:text-sm"
          />
        </div>

        <CertificateFolder items={certificates} onSelect={openFromFolder} />

        <div id="certificates-grid" className="mt-12 scroll-mt-24">
          <FilterPills
            options={filterOptions}
            active={activeFilter}
            onChange={(val) => {
              setActiveFilter(val);
              setActiveCertId(null);
            }}
            ariaLabel={dict.certificates.filterGroupAria}
          />
        </div>

        {filtered.length === 0 ? (
          <div
            role="status"
            className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:p-8"
          >
            <p className="text-sm text-[var(--text-muted)]">
              {formatTemplate(dict.certificates.emptyFiltered, {
                category: activeCategoryLabel,
              })}
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="inline-flex min-h-11 items-center rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] px-5 py-2 text-sm font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              {dict.certificates.resetFilter}
            </button>
          </div>
        ) : (
          <motion.div
            layout={!reduced}
            className="relative mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                  whileHover={
                    reduced
                      ? undefined
                      : {
                          y: -6,
                          scale: 1.01,
                          transition: { type: 'spring', stiffness: 360, damping: 24 },
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 26,
                    delay: Math.min(idx * 0.03, 0.15),
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4 transition-colors duration-200 hover:border-[var(--accent)] sm:p-5"
                >
                  <div>
                    <CertPreview
                      image={cert.image}
                      title={l(cert.title)}
                      issuer={l(cert.issuer)}
                      year={cert.year}
                    />

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                        {dict.certificates.filters[cert.category]} · {cert.year}
                      </span>
                      <SampleBadge show={cert.placeholder} />
                    </div>

                    <h3 className="mt-2 text-base font-bold leading-snug text-[var(--text-main)]">
                      {l(cert.title)}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{l(cert.issuer)}</p>
                  </div>

                  <div className="mt-4 border-t border-[var(--border-card)] pt-3.5">
                    <motion.button
                      type="button"
                      onClick={() => setActiveCertId(cert.id)}
                      whileHover={reduced ? undefined : { scale: 1.01 }}
                      whileTap={reduced ? undefined : { scale: 0.97 }}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                    >
                      <PiEyeBold aria-hidden="true" className="h-4 w-4" />
                      <span>{dict.certificates.previewCta}</span>
                    </motion.button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <Modal
        isOpen={activeCert !== null}
        onClose={() => setActiveCertId(null)}
        titleId="cert-preview-title"
        closeLabel={dict.certificates.closeModal}
        maxWidthClass="max-w-3xl"
      >
        {activeCert && (
          <div>
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[var(--accent)] bg-[var(--accent-tint)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
                  {dict.certificates.filters[activeCert.category]}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {dict.certificates.yearLabel}: {activeCert.year}
                </span>
                <SampleBadge show={activeCert.placeholder} />
              </div>

              <h3
                id="cert-preview-title"
                className="mt-2.5 text-xl font-bold leading-snug text-[var(--text-main)] sm:text-2xl"
              >
                {l(activeCert.title)}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {dict.certificates.issuerLabel}: {l(activeCert.issuer)}
              </p>
            </div>

            <div className="mt-5">
              <CertPreview
                image={activeCert.image}
                title={l(activeCert.title)}
                issuer={l(activeCert.issuer)}
                year={activeCert.year}
                large
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-card)] pt-4">
              <div>
                {activeCert.credentialUrl ? (
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)]"
                  >
                    <span>{dict.certificates.verifyCta}</span>
                    <PiArrowUpRightBold aria-hidden="true" className="h-4 w-4" />
                  </a>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    {dict.certificates.noCredentialNote}
                  </p>
                )}
              </div>

              {filtered.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={dict.certificates.prevCert}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    <PiArrowLeftBold aria-hidden="true" className="h-4 w-4" />
                  </button>
                  <span className="px-1 font-mono text-xs text-[var(--text-muted)]">
                    {previewIndex + 1} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={dict.certificates.nextCert}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    <PiArrowRightBold aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
