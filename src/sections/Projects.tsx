import { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import {
  PiArrowRightBold,
  PiArrowUpRightBold,
  PiChartBarBold,
  PiCheckBold,
  PiDeviceMobileBold,
  PiGlobeBold,
} from 'react-icons/pi';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { HeadingReveal } from '../components/motion/HeadingReveal';
import { scrollToY } from '../components/motion/SmoothScroll';
import { WordScrub } from '../components/motion/WordScrub';
import { Modal } from '../components/ui/Modal';
import { SampleBadge } from '../components/ui/SampleBadge';
import { ProjectMockup } from '../components/ui/ProjectMockup';

const CATEGORY_ICONS: Record<ProjectCategory, IconType> = {
  mobile: PiDeviceMobileBold,
  data: PiChartBarBold,
  web: PiGlobeBold,
};

export function Projects() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [scrollAct, setScrollAct] = useState(0);

  const count = projects.length;
  const activeIndex = Math.min(count - 1, Math.max(0, Math.round(scrollAct)));

  useEffect(() => {
    if (reduced || count <= 1) return;

    const onScroll = () => {
      const track = trackRef.current;
      if (!track || window.innerWidth < 1024) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      const mapped = Math.min(1, Math.max(0, (raw - 0.04) / 0.92));
      setScrollAct(mapped * (count - 1));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, count]);

  const scrollToProject = (idx: number) => {
    const track = trackRef.current;
    if (!track || count <= 1) return;
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetProgress = 0.05 + (idx / (count - 1)) * 0.9;
    const targetTop = window.scrollY + rect.top + scrollable * targetProgress;
    scrollToY(targetTop, reduced);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border-card)] bg-[var(--bg-main)]"
    >
      {count === 0 ? (
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <HeadingReveal
            id="projects-heading"
            label={dict.projects.sectionLabel}
            line1={dict.projects.headingLine1}
            line2={dict.projects.headingLine2}
          />
          <div className="mt-10 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-8 text-center text-sm text-[var(--text-muted)]">
            {dict.projects.empty}
          </div>
        </div>
      ) : (
        <>
          {!reduced && (
            <div
              ref={trackRef}
              style={{ height: `${count * 82 + 44}vh` }}
              className="relative hidden lg:block"
            >
              <div className="sticky top-0 flex h-svh items-center overflow-hidden pt-16">
                <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-10 px-8">
                  <div className="relative col-span-7 h-[min(68vh,530px)]">
                    {projects.map((project, idx) => {
                      const d = idx - scrollAct;
                      const ad = Math.abs(d);
                      const Icon = CATEGORY_ICONS[project.category];
                      const translateY = d * 102;
                      const rotate = d * 2;
                      const scale = 1 - Math.min(ad, 1.5) * 0.18;
                      const opacity = Math.max(0, Math.min(1, 1 - ad * 0.72));
                      const zIndex = 30 - Math.round(ad * 6);
                      const isFront = ad < 0.48;

                      return (
                        <article
                          key={project.slug}
                          aria-hidden={!isFront}
                          style={{
                            transform: `translate3d(0, ${translateY.toFixed(2)}%, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                            opacity: Number(opacity.toFixed(3)),
                            zIndex,
                            pointerEvents: isFront ? 'auto' : 'none',
                          }}
                          className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[var(--border-control)] bg-[var(--bg-card)] p-6 shadow-2xl will-change-[transform,opacity]"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2.5">
                              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
                                <Icon aria-hidden="true" className="h-4 w-4" />
                              </span>
                              <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
                                0{idx + 1} · {dict.projects.categories[project.category]}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <SampleBadge show={project.placeholder} />
                              <span className="font-mono text-xs text-[var(--text-muted)]">
                                {project.year}
                              </span>
                            </div>
                          </div>

                          <div className="my-3">
                            <ProjectMockup project={project} />
                          </div>

                          <div className="flex items-end justify-between gap-5 border-t border-[var(--border-card)] pt-4">
                            <div className="min-w-0 flex-1">
                              <h3 className="text-xl font-bold leading-snug text-[var(--text-main)]">
                                {l(project.title)}
                              </h3>
                              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                {l(project.summary)}
                              </p>
                              <ul className="mt-3 flex flex-wrap gap-1.5">
                                {project.tech.map((t) => (
                                  <li
                                    key={t}
                                    className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[0.6875rem] text-[var(--text-muted)]"
                                  >
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              tabIndex={isFront ? 0 : -1}
                              onClick={() => setSelected(project)}
                              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)]"
                            >
                              <span>{dict.projects.openDetailCta}</span>
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  <div className="col-span-5 flex flex-col items-end text-right">
                    <HeadingReveal
                      id="projects-heading"
                      label={dict.projects.sectionLabel}
                      line1={dict.projects.headingLine1}
                      line2={dict.projects.headingLine2}
                    />

                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
                      {dict.projects.instruction}
                    </p>
                    <span className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                      {dict.projects.scrollHint}
                    </span>

                    <div
                      role="group"
                      aria-label={dict.projects.pickerAria}
                      className="mt-7 flex w-full flex-col items-end gap-2.5"
                    >
                      {projects.map((project, idx) => {
                        const d = idx - scrollAct;
                        const ad = Math.abs(d);
                        const curveOffset = -(ad * ad * 5 + ad * 16);
                        const isCurrent = idx === activeIndex;
                        const isPassed = idx < activeIndex;

                        return (
                          <button
                            key={project.slug}
                            type="button"
                            aria-pressed={isCurrent}
                            onClick={() => scrollToProject(idx)}
                            style={{
                              transform: `translate3d(${curveOffset.toFixed(1)}px, 0, 0) scale(${(1 - Math.min(ad, 2) * 0.03).toFixed(3)})`,
                              opacity: Math.max(0.42, 1 - ad * 0.22),
                            }}
                            className={`inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border px-4 py-2 text-left text-xs font-semibold transition-colors duration-200 ${
                              isCurrent
                                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] shadow-lg'
                                : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                            }`}
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black/15">
                              {isCurrent ? (
                                <PiArrowRightBold aria-hidden="true" className="h-3.5 w-3.5" />
                              ) : isPassed ? (
                                <PiCheckBold aria-hidden="true" className="h-3.5 w-3.5" />
                              ) : (
                                <span className="font-mono text-[10px]">0{idx + 1}</span>
                              )}
                            </span>
                            <span className="truncate">{l(project.title)}</span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-6 font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-muted)]">
                      0{activeIndex + 1} / 0{count}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className={`mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 ${reduced ? '' : 'lg:hidden'}`}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <HeadingReveal
                id={reduced ? 'projects-heading' : undefined}
                label={dict.projects.sectionLabel}
                line1={dict.projects.headingLine1}
                line2={dict.projects.headingLine2}
              />
              <WordScrub
                text={dict.projects.instruction}
                className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)] sm:text-right sm:text-sm"
              />
            </div>

            <div
              className={`mt-10 ${
                reduced
                  ? 'grid grid-cols-1 gap-6 sm:grid-cols-2'
                  : 'space-y-6'
              }`}
            >
              {projects.map((project, idx) => {
                const Icon = CATEGORY_ICONS[project.category];
                return (
                  <article
                    key={project.slug}
                    style={
                      reduced
                        ? undefined
                        : { top: `${78 + idx * 14}px` }
                    }
                    className={`${
                      reduced ? '' : 'sticky'
                    } flex flex-col justify-between rounded-3xl border border-[var(--border-control)] bg-[var(--bg-card)] p-4 shadow-xl sm:p-6`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
                            <Icon aria-hidden="true" className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
                            0{idx + 1} · {dict.projects.categories[project.category]}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <SampleBadge show={project.placeholder} />
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {project.year}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <ProjectMockup project={project} />
                      </div>

                      <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text-main)]">
                        {l(project.title)}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {l(project.summary)}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-card)] pt-4">
                      <ul className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[0.6875rem] text-[var(--text-muted)]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex min-h-11 items-center rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)]"
                      >
                        {dict.projects.openDetailCta}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </>
      )}

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        titleId="project-detail-title"
        closeLabel={dict.projects.closeModal}
      >
        {selected && (
          <div className="pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[var(--accent)] bg-[var(--accent-tint)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent-text)]">
                {dict.projects.categories[selected.category]}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {dict.projects.modalYearLabel}: {selected.year}
              </span>
              <SampleBadge show={selected.placeholder} />
            </div>

            <h3
              id="project-detail-title"
              className="mt-3 text-xl font-bold leading-snug text-[var(--text-main)] sm:text-2xl"
            >
              {l(selected.title)}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {l(selected.description)}
            </p>

            {selected.highlights.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-[var(--border-card)] pt-4 text-sm text-[var(--text-main)]">
                {selected.highlights.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{l(point)}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 border-t border-[var(--border-card)] pt-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {dict.projects.modalTechLabel}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {selected.tech.map((techName) => (
                  <li
                    key={techName}
                    className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-main)]"
                  >
                    {techName}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-card)] pt-4">
              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  <span>{dict.projects.repoCta}</span>
                  <PiArrowUpRightBold aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
              {selected.demoUrl && (
                <a
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)]"
                >
                  <span>{dict.projects.demoCta}</span>
                  <PiArrowUpRightBold aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
              {!selected.repoUrl && !selected.demoUrl && (
                <p className="text-xs text-[var(--text-muted)]">{dict.projects.noLinksNote}</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
