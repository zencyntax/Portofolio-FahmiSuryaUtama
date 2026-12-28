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
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-subtle)]">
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
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}

      {(!image || imgState === 'error') && (
        <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-card)] pb-2.5">
            <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
              {issuer}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">{year}</span>
          </div>

          <div className="my-auto py-2">
            <PiCertificateBold
              aria-hidden="true"
              className={`text-[var(--accent-text)] ${large ? 'h-8 w-8' : 'h-6 w-6'}`}
            />
            <p
              className={`mt-2 font-bold leading-snug text-[var(--text-main)] ${
                large ? 'text-lg sm:text-xl' : 'line-clamp-2 text-sm'
              }`}
            >
              {title}
            </p>
          </div>

          <p className="font-mono text-[0.6875rem] text-[var(--text-muted)]">
            {dict.certificates.previewMissing}
          </p>
        </div>
      )}
    </div>
  );
}
