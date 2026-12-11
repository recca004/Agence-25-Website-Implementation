import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { EnquiryPayload } from '../lib/requests/contract';
import { useSubmission } from '../lib/requests/useSubmission';
import { trackFormStart, trackSubmissionAccepted } from '../lib/analytics/tracker';
import { useI18n } from '../i18n/I18nContext';
import { CANONICAL_BUDGET_VALUES, CANONICAL_SERVICE_VALUES } from '../i18n/ui/forms';

interface EnquiryFormProps {
  preselectedService?: string;
  onSuccess?: () => void;
  onNavigate?: (path: string) => void;
  headingLevel?: 2 | 3;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function EnquiryForm({
  preselectedService = '',
  onSuccess,
  onNavigate,
  headingLevel = 3,
}: EnquiryFormProps) {
  const { t, url, locale } = useI18n();
  const failureMessage = (kind: 'network-failure' | 'server-failure' | 'rate-limited' | 'duplicate') =>
    kind === 'network-failure'
      ? t.forms.shared.failure.network
      : kind === 'server-failure'
        ? t.forms.shared.failure.server
        : kind === 'rate-limited'
          ? t.forms.shared.failure.rateLimited
          : t.forms.shared.failure.duplicate;
  const displayService = (value: string) => {
    const idx = CANONICAL_SERVICE_VALUES.indexOf(value);
    return idx >= 0 ? t.forms.enquiry.serviceOptions[idx] : value;
  };
  const displayBudget = (value: string) => {
    const idx = CANONICAL_BUDGET_VALUES.indexOf(value);
    return idx >= 0 ? t.forms.enquiry.budgetOptions[idx] : value;
  };
  const idPrefix = 'enquiry';
  const FormHeading = headingLevel === 2 ? 'h2' : 'h3';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [currentWebsite, setCurrentWebsite] = useState('');
  const [service, setService] = useState(preselectedService);
  const [budget, setBudget] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const submission = useSubmission();

  const formStartTracked = useRef(false);

  // Measurement: form-start fires once per form mount, only when measurement
  // is active (consent + configured endpoint); otherwise a strict no-op.
  const noteFormStart = () => {
    if (formStartTracked.current) return;
    formStartTracked.current = true;
    trackFormStart('enquiry', window.location.pathname, locale);
  };

  // Measurement: conversion fires exactly once per accepted reference —
  // retries can never duplicate it (deduplicated in the tracker).
  useEffect(() => {
    if (submission.state.phase === 'accepted') {
      trackSubmissionAccepted('enquiry', window.location.pathname, locale, submission.state.reference);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submission.state.phase]);
  const isSubmitting = submission.state.phase === 'sending';
  const formOpenedAt = useRef<number>(0);
  const [honeypot, setHoneypot] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    company?: string;
    currentWebsite?: string;
    service?: string;
    budget?: string;
    targetDate?: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = t.forms.shared.errName;
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = t.forms.shared.errEmail;
    }
    if (!message.trim()) {
      next.message = t.forms.enquiry.errMessage;
    }
    return next;
  };

  if (!formOpenedAt.current && typeof performance !== 'undefined') {
    formOpenedAt.current = performance.now();
  }

  const buildPayload = (): EnquiryPayload => ({
    kind: 'enquiry',
    name: name.trim(),
    email: email.trim(),
    company: company.trim() || undefined,
    currentWebsite: currentWebsite.trim() || undefined,
    service: service || undefined,
    budget: budget || undefined,
    targetDate: targetDate.trim() || undefined,
    description: message.trim(),
  });

  const submissionMeta = () => ({
    homepage: honeypot,
    elapsedMs:
      typeof performance !== 'undefined' && formOpenedAt.current
        ? Math.round(performance.now() - formOpenedAt.current)
        : undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedPayload({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      currentWebsite: currentWebsite.trim() || undefined,
      service: service || undefined,
      budget: budget || undefined,
      targetDate: targetDate.trim() || undefined,
      message: message.trim(),
    });
    submission.submit(buildPayload(), submissionMeta());
    onSuccess?.();
  };

  const handleReset = () => {
    submission.edit();
    setErrors({});
  };

  const handleRetry = () => {
    submission.retry(buildPayload(), submissionMeta());
  };

  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/privacy-policy/');
  };

  if (submission.state.phase === 'accepted' && submittedPayload) {
    const transmitted = submission.state.mode === 'transmitted';
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-accent)] p-6 space-y-4 text-[var(--theme-text)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[var(--theme-accent-text)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <FormHeading className="text-lg font-bold text-[var(--theme-text)]">
              {transmitted ? t.forms.enquiry.sentTitle : t.forms.enquiry.checkedTitle}
            </FormHeading>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
              {transmitted
                ? t.forms.enquiry.sentBody.replace('{reference}', submission.state.reference)
                : t.forms.enquiry.checkedBody}
            </p>
          </div>
        </div>

        <dl className="rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] p-4 text-xs space-y-2 text-[var(--theme-text-secondary)]">
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryName}</dt>
            <dd>{submittedPayload.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryEmail}</dt>
            <dd>{submittedPayload.email}</dd>
          </div>
          {submittedPayload.company && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryCompany}</dt>
              <dd>{submittedPayload.company}</dd>
            </div>
          )}
          {submittedPayload.currentWebsite && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryWebsite}</dt>
              <dd className="break-all text-right">{submittedPayload.currentWebsite}</dd>
            </div>
          )}
          {submittedPayload.service && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryService}</dt>
              <dd>{displayService(submittedPayload.service!)}</dd>
            </div>
          )}
          {submittedPayload.budget && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryBudget}</dt>
              <dd>{displayBudget(submittedPayload.budget!)}</dd>
            </div>
          )}
          {submittedPayload.targetDate && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">{t.forms.enquiry.summaryTargetDate}</dt>
              <dd className="text-right">{submittedPayload.targetDate}</dd>
            </div>
          )}
          <div className="pt-2 border-t border-[var(--theme-border)]">
            <dt className="font-semibold text-[var(--theme-text)] mb-1">{t.forms.enquiry.summaryDescription}</dt>
            <dd className="leading-relaxed">{submittedPayload.message}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-[var(--theme-accent-text)] text-sm font-semibold transition-colors cursor-pointer"
        >
          {t.forms.enquiry.editDetails}
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;
  const inputBase =
    'w-full min-h-[46px] rounded-none border bg-[var(--theme-input-background)] px-3.5 py-2.5 text-base text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] transition-colors focus:border-[var(--theme-accent)]';

  return (
    <form onSubmit={handleSubmit} onFocusCapture={noteFormStart} noValidate className="space-y-4">
      <FormHeading className="text-xl font-bold text-[var(--theme-text)]">
        {t.forms.enquiry.heading}
      </FormHeading>

      {hasErrors && (
        <div
          role="alert"
          className="rounded-none bg-[var(--theme-error-bg)] border border-[var(--theme-error-border)] p-3.5 text-xs text-[var(--theme-error-text)] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">{t.forms.shared.errorSummary}</p>
            <ul className="list-disc pl-4 mt-1 space-y-0.5">
              {errors.name && <li>{errors.name}</li>}
              {errors.email && <li>{errors.email}</li>}
              {errors.message && <li>{errors.message}</li>}
            </ul>
          </div>
        </div>
      )}

      {submission.state.phase === 'failed' && (
        <div
          role="alert"
          className="rounded-none bg-[var(--theme-error-bg)] border border-[var(--theme-error-border)] p-3.5 text-xs text-[var(--theme-error-text)] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p className="font-semibold">{failureMessage(submission.state.kind)}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 rounded-none border border-[var(--theme-error-border)] bg-[var(--theme-surface)] font-semibold text-[var(--theme-text)] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
            >
              {t.forms.shared.tryAgain}
            </button>
          </div>
        </div>
      )}

      {/* Honeypot: invisible to visitors, skipped by assistive technology. */}
      <div aria-hidden="true" className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" style={{ position: 'absolute', left: '-100vw' }}>
        <label htmlFor={`${idPrefix}-website-honeypot`}>{t.forms.shared.honeypotLabel}</label>
        <input
          id={`${idPrefix}-website-honeypot`}
          name="homepage"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {t.forms.shared.nameLabel}{' '}
            <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={t.forms.shared.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
            className={`${inputBase} ${
              errors.name
                ? 'border-[var(--theme-error-border)]'
                : 'border-[var(--theme-input-border)]'
            }`}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-err`} className="mt-1 text-xs text-[var(--theme-error-text)]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {t.forms.shared.emailLabel}{' '}
            <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder={t.forms.shared.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
            className={`${inputBase} ${
              errors.email
                ? 'border-[var(--theme-error-border)]'
                : 'border-[var(--theme-input-border)]'
            }`}
          />
          {errors.email && (
            <p id={`${idPrefix}-email-err`} className="mt-1 text-xs text-[var(--theme-error-text)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {t.forms.shared.companyLabel}{' '}
            <span className="font-normal text-[var(--theme-text-muted)]">{t.forms.shared.optional}</span>
          </label>
          <input
            id={`${idPrefix}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={t.forms.enquiry.companyPlaceholder}
            className={`${inputBase} border-[var(--theme-input-border)]`}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-website`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {t.forms.enquiry.currentWebsiteLabel}{' '}
            <span className="font-normal text-[var(--theme-text-muted)]">{t.forms.shared.optional}</span>
          </label>
          <input
            id={`${idPrefix}-website`}
            name="currentWebsite"
            type="url"
            inputMode="url"
            autoComplete="url"
            value={currentWebsite}
            onChange={(e) => setCurrentWebsite(e.target.value)}
            placeholder={t.forms.enquiry.currentWebsitePlaceholder}
            className={`${inputBase} border-[var(--theme-input-border)]`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-service`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {t.forms.enquiry.serviceLabel}{' '}
            <span className="font-normal text-[var(--theme-text-muted)]">{t.forms.shared.optional}</span>
          </label>
          <select
            id={`${idPrefix}-service`}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${inputBase} border-[var(--theme-input-border)]`}
          >
            <option value="">{t.forms.enquiry.servicePlaceholder}</option>
            {CANONICAL_SERVICE_VALUES.map((value, idx) => (
              <option key={value} value={value}>
                {t.forms.enquiry.serviceOptions[idx]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-budget`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {t.forms.enquiry.budgetLabel}{' '}
            <span className="font-normal text-[var(--theme-text-muted)]">{t.forms.shared.optional}</span>
          </label>
          <select
            id={`${idPrefix}-budget`}
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={`${inputBase} border-[var(--theme-input-border)]`}
          >
            <option value="">{t.forms.enquiry.budgetPlaceholder}</option>
            {CANONICAL_BUDGET_VALUES.map((value, idx) => (
              <option key={value} value={value}>
                {t.forms.enquiry.budgetOptions[idx]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-target-date`}
          className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
        >
          {t.forms.enquiry.targetDateLabel}{' '}
          <span className="font-normal text-[var(--theme-text-muted)]">{t.forms.shared.optional}</span>
        </label>
        <input
          id={`${idPrefix}-target-date`}
          name="targetDate"
          type="text"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          placeholder={t.forms.enquiry.targetDatePlaceholder}
          className={`${inputBase} border-[var(--theme-input-border)]`}
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
        >
          {t.forms.enquiry.messageLabel}{' '}
          <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder={t.forms.enquiry.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-msg-err` : undefined}
          className={`w-full rounded-none border bg-[var(--theme-input-background)] px-3.5 py-2.5 text-base text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] transition-colors focus:border-[var(--theme-accent)] ${
            errors.message
              ? 'border-[var(--theme-error-border)]'
              : 'border-[var(--theme-input-border)]'
          }`}
        />
        {errors.message && (
          <p id={`${idPrefix}-msg-err`} className="mt-1 text-xs text-[var(--theme-error-text)]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] disabled:opacity-60 text-[var(--theme-button-text)] text-base font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer"
      >
        <span>
          {isSubmitting
            ? submission.transport.mode === 'local-validation'
              ? t.forms.enquiry.submitChecking
              : t.forms.enquiry.submitSending
            : submission.transport.mode === 'local-validation'
              ? t.forms.enquiry.submitCheck
              : t.forms.enquiry.submitSend}
        </span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="space-y-1.5 text-center">
        <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
          {t.forms.shared.previewNoteEnquiry}{' '}
          <a
            href={url('/privacy-policy/')}
            onClick={handlePrivacyClick}
            className="text-[var(--theme-accent-text)] underline underline-offset-2 hover:text-[var(--theme-text)]"
          >
            {t.forms.shared.privacyLink}
          </a>
          .
        </p>
        <p className="text-xs text-[var(--theme-text-secondary)] font-medium">
          {t.forms.shared.previewOnlyEnquiry}
        </p>
      </div>
    </form>
  );
}
