import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { sitePath } from '../utils/navigation';

export type EnquiryMode = 'home' | 'about' | 'services';

interface EnquiryFormProps {
  mode: EnquiryMode;
  preselectedService?: string;
  onSuccess?: () => void;
  onNavigate?: (path: string) => void;
  headingLevel?: 2 | 3;
}

const SERVICE_OPTIONS = [
  'Web Design',
  'E-commerce',
  'Online Booking',
  'AI Automation',
  'Website Maintenance',
  'Not decided / Other',
];

const BUDGET_OPTIONS = [
  'Under CHF 1,000',
  'CHF 1,000–3,000',
  'CHF 3,000–7,000',
  'CHF 7,000–12,000',
  'CHF 12,000–20,000',
  'Over CHF 20,000',
  'Not decided',
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function EnquiryForm({
  mode,
  preselectedService = '',
  onSuccess,
  onNavigate,
  headingLevel = 3,
}: EnquiryFormProps) {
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
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      next.name = 'Please enter your name.';
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = 'Please tell us a little about your project.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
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
      onSuccess?.();
    }, 280);
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
  };

  const submitLabel =
    mode === 'home' ? 'Check enquiry details' : 'Check project details';

  const belowButtonCopy =
    mode === 'about'
      ? 'This preview checks your draft locally. No message is sent or read yet.'
      : mode === 'services'
      ? 'Use this preview to prepare the project details you want to discuss. No message is sent.'
      : 'This preview checks your details locally; it does not send them.';

  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/privacy-policy/');
  };

  if (submittedPayload) {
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
              Preview details checked
            </FormHeading>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
              This is local validation only. No enquiry has been transmitted. Review your summary below
              or edit your details.
            </p>
          </div>
        </div>

        <dl className="rounded-none bg-[var(--theme-surface)] border border-[var(--theme-border)] p-4 text-xs space-y-2 text-[var(--theme-text-secondary)]">
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[var(--theme-text)]">Name</dt>
            <dd>{submittedPayload.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[var(--theme-text)]">Email</dt>
            <dd>{submittedPayload.email}</dd>
          </div>
          {submittedPayload.company && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">
                {mode === 'about' ? 'Business' : 'Company'}
              </dt>
              <dd>{submittedPayload.company}</dd>
            </div>
          )}
          {submittedPayload.currentWebsite && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">Current website</dt>
              <dd className="break-all text-right">{submittedPayload.currentWebsite}</dd>
            </div>
          )}
          {submittedPayload.service && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">Service</dt>
              <dd>{submittedPayload.service}</dd>
            </div>
          )}
          {submittedPayload.budget && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">Estimated budget</dt>
              <dd>{submittedPayload.budget}</dd>
            </div>
          )}
          {submittedPayload.targetDate && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[var(--theme-text)]">Target date</dt>
              <dd className="text-right">{submittedPayload.targetDate}</dd>
            </div>
          )}
          <div className="pt-2 border-t border-[var(--theme-border)]">
            <dt className="font-semibold text-[var(--theme-text)] mb-1">
              {mode === 'home' ? 'Project goal & description' : 'Project details'}
            </dt>
            <dd className="leading-relaxed">{submittedPayload.message}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-[var(--theme-accent-text)] text-sm font-semibold transition-colors cursor-pointer"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;
  const inputBase =
    'w-full min-h-[46px] rounded-none border bg-[var(--theme-input-background)] px-3.5 py-2.5 text-base text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] transition-colors focus:outline-none focus:border-[var(--theme-accent)]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {mode === 'home' && (
        <FormHeading className="text-xl font-bold text-[var(--theme-text)]">
          Tell us about your project.
        </FormHeading>
      )}
      {mode === 'services' && (
        <FormHeading className="text-xl font-bold text-[var(--theme-text)]">Quick enquiry</FormHeading>
      )}

      {hasErrors && (
        <div
          role="alert"
          className="rounded-none bg-[var(--theme-error-bg)] border border-[var(--theme-error-border)] p-3.5 text-xs text-[var(--theme-error-text)] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Please check the highlighted fields:</p>
            <ul className="list-disc pl-4 mt-1 space-y-0.5">
              {errors.name && <li>{errors.name}</li>}
              {errors.email && <li>{errors.email}</li>}
              {errors.message && <li>{errors.message}</li>}
            </ul>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`enquiry-name-${mode}`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {mode === 'services' ? 'Your name' : 'Name'}{' '}
            <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`enquiry-name-${mode}`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `enquiry-name-err-${mode}` : undefined}
            className={`${inputBase} ${
              errors.name
                ? 'border-[var(--theme-error-border)]'
                : 'border-[var(--theme-input-border)]'
            }`}
          />
          {errors.name && (
            <p
              id={`enquiry-name-err-${mode}`}
              className="mt-1 text-xs text-[var(--theme-error-text)]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`enquiry-email-${mode}`}
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            {mode === 'services' ? 'Your email' : 'Email'}{' '}
            <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`enquiry-email-${mode}`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="name@company.ch"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `enquiry-email-err-${mode}` : undefined}
            className={`${inputBase} ${
              errors.email
                ? 'border-[var(--theme-error-border)]'
                : 'border-[var(--theme-input-border)]'
            }`}
          />
          {errors.email && (
            <p
              id={`enquiry-email-err-${mode}`}
              className="mt-1 text-xs text-[var(--theme-error-text)]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {(mode === 'about' || mode === 'home') && (
        <div
          className={
            mode === 'home' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'grid grid-cols-1 gap-4'
          }
        >
          <div>
            <label
              htmlFor={`enquiry-company-${mode}`}
              className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
            >
              {mode === 'about' ? 'Business' : 'Company'}{' '}
              <span className="font-normal text-[var(--theme-text-muted)]">(optional)</span>
            </label>
            <input
              id={`enquiry-company-${mode}`}
              name="company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company or practice name"
              className={`${inputBase} border-[var(--theme-input-border)]`}
            />
          </div>

          {mode === 'home' && (
            <div>
              <label
                htmlFor="enquiry-website-home"
                className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
              >
                Current website{' '}
                <span className="font-normal text-[var(--theme-text-muted)]">(optional)</span>
              </label>
              <input
                id="enquiry-website-home"
                name="currentWebsite"
                type="url"
                inputMode="url"
                autoComplete="url"
                value={currentWebsite}
                onChange={(e) => setCurrentWebsite(e.target.value)}
                placeholder="https://yourwebsite.ch"
                className={`${inputBase} border-[var(--theme-input-border)]`}
              />
            </div>
          )}
        </div>
      )}

      {(mode === 'home' || mode === 'services') && (
        <div
          className={
            mode === 'home' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'grid grid-cols-1 gap-4'
          }
        >
          <div>
            <label
              htmlFor={`enquiry-service-${mode}`}
              className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
            >
              {mode === 'services' ? 'What are you looking for?' : 'Service of interest'}{' '}
              <span className="font-normal text-[var(--theme-text-muted)]">(optional)</span>
            </label>
            <select
              id={`enquiry-service-${mode}`}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={`${inputBase} border-[var(--theme-input-border)]`}
            >
              <option value="">Select a service (optional)</option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {mode === 'home' && (
            <div>
              <label
                htmlFor="enquiry-budget-home"
                className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
              >
                Estimated budget{' '}
                <span className="font-normal text-[var(--theme-text-muted)]">(optional)</span>
              </label>
              <select
                id="enquiry-budget-home"
                name="budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={`${inputBase} border-[var(--theme-input-border)]`}
              >
                <option value="">Select a range (optional)</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {mode === 'home' && (
        <div>
          <label
            htmlFor="enquiry-target-date-home"
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            Target date{' '}
            <span className="font-normal text-[var(--theme-text-muted)]">(optional)</span>
          </label>
          <input
            id="enquiry-target-date-home"
            name="targetDate"
            type="text"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            placeholder="e.g. Spring 2026, next month, or flexible"
            className={`${inputBase} border-[var(--theme-input-border)]`}
          />
        </div>
      )}

      <div>
        <label
          htmlFor={`enquiry-message-${mode}`}
          className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
        >
          {mode === 'about'
            ? 'Message'
            : mode === 'services'
            ? 'Tell me about your project'
            : 'Project goal & description'}{' '}
          <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id={`enquiry-message-${mode}`}
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder={
            mode === 'about'
              ? 'What would you like to change or build?'
              : 'Tell me about your project, goals or what gets in the way today...'
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `enquiry-msg-err-${mode}` : undefined}
          className={`w-full rounded-none border bg-[var(--theme-input-background)] px-3.5 py-2.5 text-base text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] transition-colors focus:outline-none focus:border-[var(--theme-accent)] ${
            errors.message
              ? 'border-[var(--theme-error-border)]'
              : 'border-[var(--theme-input-border)]'
          }`}
        />
        {errors.message && (
          <p
            id={`enquiry-msg-err-${mode}`}
            className="mt-1 text-xs text-[var(--theme-error-text)]"
          >
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] disabled:opacity-60 text-[var(--theme-button-text)] text-base font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer"
      >
        <span>{isSubmitting ? 'Checking details locally...' : submitLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="space-y-1.5 text-center">
        <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
          {belowButtonCopy}{' '}
          <a
            href={sitePath('/privacy-policy/')}
            onClick={handlePrivacyClick}
            className="text-[var(--theme-accent-text)] underline underline-offset-2 hover:text-[var(--theme-text)]"
          >
            Privacy policy
          </a>
          .
        </p>
        <p className="text-xs text-[var(--theme-text-secondary)] font-medium">
          Preview only — details are checked locally and are not sent.
        </p>
      </div>
    </form>
  );
}
