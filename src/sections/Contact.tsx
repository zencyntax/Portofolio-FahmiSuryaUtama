import { useState, type FocusEvent, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  PiArrowUpRightBold,
  PiCheckBold,
  PiCopyBold,
  PiEnvelopeSimpleBold,
  PiGithubLogoBold,
  PiInstagramLogoBold,
  PiLinkedinLogoBold,
  PiWarningCircleBold,
} from 'react-icons/pi';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { submitContactForm } from '../lib/formspree';
import { HeadingReveal } from '../components/motion/HeadingReveal';
import { Magnetic } from '../components/motion/Magnetic';
import { WordScrub } from '../components/motion/WordScrub';
import { SampleBadge } from '../components/ui/SampleBadge';
import { Toast, type ToastMessage } from '../components/ui/Toast';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { dict } = useLanguage();
  const reduced = useReducedMotionPref();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'unconfigured' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const pushToast = (kind: ToastMessage['kind'], text: string) => {
    setToast({ id: Date.now(), kind, text });
    window.setTimeout(() => {
      setToast((curr) => (curr && Date.now() - curr.id >= 4400 ? null : curr));
    }, 4500);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      pushToast('success', dict.contact.toastCopied);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast('error', dict.contact.toastCopyFailed);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = dict.contact.errorNameRequired;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = dict.contact.errorEmailInvalid;
    }
    if (message.trim().length < 10) {
      next.message = dict.contact.errorMessageShort;
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('sending');
    const result = await submitContactForm({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      _gotcha: gotcha,
    });

    if (result.status === 'sent') {
      setStatus('idle');
      setName('');
      setEmail('');
      setMessage('');
      setGotcha('');
      pushToast('success', dict.contact.toastSuccess);
    } else if (result.status === 'unconfigured') {
      setStatus('unconfigured');
    } else {
      setStatus('error');
      pushToast('error', dict.contact.errorNetwork);
    }
  };

  const handleFieldFocus = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (window.innerWidth < 768) {
      event.currentTarget.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  };

  const fallbackMailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portofolio: Pesan dari ${name.trim() || 'Pengunjung'}`,
  )}&body=${encodeURIComponent(`${message.trim()}\n\nBalas ke: ${email.trim()}`)}`;

  const socialCards = [
    { label: 'GitHub', url: profile.socials.github, Icon: PiGithubLogoBold },
    { label: 'LinkedIn', url: profile.socials.linkedin, Icon: PiLinkedinLogoBold },
    { label: 'Instagram', url: profile.socials.instagram, Icon: PiInstagramLogoBold },
  ].filter((item): item is { label: string; url: string; Icon: typeof PiGithubLogoBold } =>
    Boolean(item.url && item.url.trim().length > 0),
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-card)] bg-[var(--bg-main)] pt-24 pb-24 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] py-1.5 pr-4 pl-1.5"
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[var(--accent)] bg-[var(--bg-subtle)]">
                <img
                  src={profile.portraitSrc}
                  alt={dict.hero.portraitAlt}
                  width={profile.portraitWidth}
                  height={profile.portraitHeight}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-main)]">
                {profile.available && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--status-available)]"
                  />
                )}
                <span>
                  {profile.available ? dict.hero.availableText : dict.hero.unavailableText}
                </span>
              </div>
            </motion.div>

            <HeadingReveal
              id="contact-heading"
              line1={dict.contact.headingLine1}
              line2={dict.contact.headingLine2}
            />

            <WordScrub
              text={dict.contact.intro}
              className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
            />

            <div className="mt-6 space-y-3">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.16 }}
                whileHover={reduced ? undefined : { y: -2 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--border-control)]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      {dict.contact.emailCardLabel}
                    </span>
                    <SampleBadge show={profile.emailPlaceholder} />
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-flex min-h-11 items-center gap-2 break-all text-sm font-bold text-[var(--text-main)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    <PiEnvelopeSimpleBold
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                    />
                    <span>{profile.email}</span>
                  </a>
                </div>

                <Magnetic>
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={reduced ? undefined : { scale: 1.03 }}
                    whileTap={reduced ? undefined : { scale: 0.95 }}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-bold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    {copied ? (
                      <PiCheckBold
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--status-available)]"
                      />
                    ) : (
                      <PiCopyBold aria-hidden="true" className="h-4 w-4" />
                    )}
                    <span>{copied ? dict.contact.copiedEmail : dict.contact.copyEmail}</span>
                  </motion.button>
                </Magnetic>
              </motion.div>

              {socialCards.map(({ label, url, Icon }, idx) => (
                <motion.a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.16 }}
                  whileHover={reduced ? undefined : { y: -3, x: 2 }}
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 26,
                    delay: idx * 0.05,
                  }}
                  className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-[var(--border-control)] bg-[var(--bg-card)] px-4 py-3 text-sm font-bold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon aria-hidden="true" className="h-4 w-4 text-[var(--accent-text)]" />
                    <span>{label}</span>
                  </span>
                  <PiArrowUpRightBold aria-hidden="true" className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 22 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5 sm:p-7">
              <h3 className="text-lg font-bold text-[var(--text-main)]">
                {dict.contact.formTitle}
              </h3>

              <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  name="_gotcha"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-main)]"
                  >
                    {dict.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onFocus={handleFieldFocus}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={dict.contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-control)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)]"
                    >
                      <PiWarningCircleBold aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-main)]"
                  >
                    {dict.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onFocus={handleFieldFocus}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={dict.contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-control)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)]"
                    >
                      <PiWarningCircleBold aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-main)]"
                  >
                    {dict.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onFocus={handleFieldFocus}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={dict.contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-control)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)]"
                    >
                      <PiWarningCircleBold aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--accent)] bg-[var(--accent-tint)] p-3.5 text-xs leading-relaxed text-[var(--text-main)]"
                  >
                    <PiWarningCircleBold
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                    />
                    <span>{dict.contact.errorNetwork}</span>
                  </div>
                )}

                {status === 'unconfigured' && (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-[var(--border-control)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--text-main)]"
                  >
                    <p>{dict.contact.fallbackNotice}</p>
                    <a
                      href={fallbackMailto}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)]"
                    >
                      <PiEnvelopeSimpleBold aria-hidden="true" className="h-4 w-4" />
                      <span>{dict.contact.fallbackMailtoCta}</span>
                    </a>
                  </div>
                )}

                <Magnetic className="inline-flex w-full sm:w-auto">
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={reduced ? undefined : { scale: 1.02 }}
                    whileTap={reduced ? undefined : { scale: 0.97 }}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)] disabled:opacity-70 sm:w-auto"
                  >
                    {status === 'sending' ? dict.contact.submitSending : dict.contact.submitIdle}
                  </motion.button>
                </Magnetic>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} closeLabel={dict.nav.menuClose} />
    </section>
  );
}
