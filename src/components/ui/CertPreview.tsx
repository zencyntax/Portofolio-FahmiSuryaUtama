import { useState } from 'react';
import { PiCertificateBold } from 'react-icons/pi';
import { useLanguage } from '../../i18n/LanguageContext';

interface CertPreviewProps {
  image?: string;
  title: string;
  issuer: string;
  year: number;
  large?: boolean;
}

export function CertPreview({ image, title, issuer, year, large = false }: CertPreviewProps) {
  const { dict } = useLanguage();
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'error'>(
    image ? 'loading' : 'error',
  );

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-subtle)] ${
        large ? 'aspect-[4/3]' : 'aspect-[16/9]'
      }`}
    >
      {image && imgState !== 'error' && (
        <>
          {imgState === 'loading' && (
            <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-xs text-[var(--text-muted)]">
              <span>{dict.certificates.previewLoading}</span>
            </div>
          )}
          <img
            src={image}
            alt={`${title} - ${issuer}`}
            width={800}
            height={600}
            loading="lazy"
            onLoad={() => setImgState('loaded')}
            onError={() => setImgState('error')}
            className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.06] ${
              imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}

      {(!image || imgState === 'error') && (
        <div
          className={`relative flex h-full w-full flex-col justify-between ${
            large ? 'p-5 sm:p-6' : 'p-3.5'
          }`}
        >
          {/* Subtle diagonal sheen sweep on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-tint)] text-[var(--accent-text)] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6">
              <PiCertificateBold aria-hidden="true" className={large ? 'h-5 w-5' : 'h-4 w-4'} />
            </span>
            <span className="rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-muted)]">
              {year}
            </span>
          </div>

          {large ? (
            <div className="relative z-10 my-auto py-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                {issuer}
              </p>
              <p className="mt-2 text-lg font-bold leading-snug text-[var(--text-main)] sm:text-xl">
                {title}
              </p>
            </div>
          ) : (
            <div className="relative z-10 my-auto space-y-1.5 py-1">
              <p className="line-clamp-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
                {issuer}
              </p>
              <div aria-hidden="true" className="space-y-1.5 pt-0.5">
                <div className="h-1.5 w-3/4 rounded-full bg-[var(--border-control)]/35 transition-all duration-300 group-hover:w-5/6 group-hover:bg-[var(--accent)]/40" />
                <div className="h-1.5 w-1/2 rounded-full bg-[var(--border-control)]/25" />
              </div>
            </div>
          )}

          <p className="relative z-10 truncate font-mono text-[10px] text-[var(--text-muted)]">
            {dict.certificates.previewMissing}
          </p>
        </div>
      )}
    </div>
  );
}
