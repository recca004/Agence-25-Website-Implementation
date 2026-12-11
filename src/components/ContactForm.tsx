import { useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { sitePath } from '../utils/navigation';
import { ContactPayload } from '../lib/requests/contract';
import { FAILURE_MESSAGES } from '../lib/requests/submission';
import { useSubmission } from '../lib/requests/useSubmission';

interface ContactFormProps {
  onNavigate?: (path: string) => void;
  headingLevel?: 2 | 3;
}

const CONTACT_REASONS = [
  'General question',
  'Existing client / technical support',
  'Partnership or collaboration',
  'Billing or administration',
  'New project',
  'Other request',
];

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm({ onNavigate, headingLevel = 2 }: ContactFormProps) {
  const FormHeading = headingLevel === 2 ? 'h2' : 'h3';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [reason, setReason] = useState(CONTACT_REASONS[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const submission = useSubmission();
  const isSubmitting = submission.state.phase === 'sending';
  const formOpenedAt = useRef<number>(0);
  const [honeypot, setHoneypot] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    company?: string;
    reason: string;
    subject: string;
    message: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) {
      next.subject = 'Please enter a subject.';
    }
    if (!message.trim()) {
      next.message = 'Please write a short message.';
    }
    return next;
  };

  if (!formOpenedAt.current && typeof performance !== 'undefined') {
    formOpenedAt.current = performance.now();
  }

  const buildPayload = (): ContactPayload => ({
    kind: 'contact',
    name: name.trim(),
    email: email.trim(),
    company: company.trim() || undefined,
    reason: reason as ContactPayload['reason'],
    subject: subject.trim(),
    message: message.trim(),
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
      reason,
      subject: subject.trim(),
      message: message.trim(),
    });
    submission.submit(buildPayload(), submissionMeta());
  };

  const submissionMeta = () => ({
    website: honeypot,
    elapsedMs:
      typeof performance !== 'undefined' && formOpenedAt.current
        ? Math.round(performance.now() - formOpenedAt.current)
        : undefined,
  });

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

  const handleStartProjectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/start-a-project/');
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
              {transmitted ? 'Message sent' : 'Preview message checked'}
            </FormHeading>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
              {transmitted
                ? `Your message has been received. Reference: ${submission.state.reference}. We will review what you shared.`
                : 'This is local validation only. No message has been transmitted. Review your summary below or edit your message.'}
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
              <dt className="font-semibold text-[var(--theme-text)]">Company</dt>
              <dd>{submittedPayload.company}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[var(--theme-text)]">Reason</dt>
            <dd className="text-right">{submittedPayload.reason}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[var(--theme-text)]">Subject</dt>
            <dd className="text-right">{submittedPayload.subject}</dd>
          </div>
          <div className="pt-2 border-t border-[var(--theme-border)]">
            <dt className="font-semibold text-[var(--theme-text)] mb-1">Message</dt>
            <dd className="leading-relaxed">{submittedPayload.message}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-none border border-[var(--theme-border)] hover:border-[var(--theme-accent)] bg-[var(--theme-surface)] text-[var(--theme-accent-text)] text-sm font-semibold transition-colors cursor-pointer"
        >
          Edit message
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;
  const inputBase =
    'w-full min-h-[46px] rounded-none border bg-[var(--theme-input-background)] px-3.5 py-2.5 text-base text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] transition-colors focus:border-[var(--theme-accent)]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormHeading className="text-xl font-bold text-[var(--theme-text)]">Send a message.</FormHeading>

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
              {errors.subject && <li>{errors.subject}</li>}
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
            <p className="font-semibold">{FAILURE_MESSAGES[submission.state.kind]}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 rounded-none border border-[var(--theme-error-border)] bg-[var(--theme-surface)] font-semibold text-[var(--theme-text)] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Honeypot: invisible to visitors, skipped by assistive technology.
          Genuine users never fill it; bots that do are discarded server-side. */}
      <div aria-hidden="true" className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" style={{ position: 'absolute', left: '-100vw' }}>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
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
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            Name{' '}
            <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-name"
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
            aria-describedby={errors.name ? 'contact-name-err' : undefined}
            className={`${inputBase} ${
              errors.name
                ? 'border-[var(--theme-error-border)]'
                : 'border-[var(--theme-input-border)]'
            }`}
          />
          {errors.name && (
            <p id="contact-name-err" className="mt-1 text-xs text-[var(--theme-error-text)]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            Email{' '}
            <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-email"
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
            aria-describedby={errors.email ? 'contact-email-err' : undefined}
            className={`${inputBase} ${
              errors.email
                ? 'border-[var(--theme-error-border)]'
                : 'border-[var(--theme-input-border)]'
            }`}
          />
          {errors.email && (
            <p id="contact-email-err" className="mt-1 text-xs text-[var(--theme-error-text)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            Company{' '}
            <span className="font-normal text-[var(--theme-text-muted)]">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or organisation"
            className={`${inputBase} border-[var(--theme-input-border)]`}
          />
        </div>

        <div>
          <label
            htmlFor="contact-reason"
            className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
          >
            Reason for contacting us
          </label>
          <select
            id="contact-reason"
            name="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={`${inputBase} border-[var(--theme-input-border)]`}
          >
            {CONTACT_REASONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {reason === 'New project' && (
        <div className="rounded-none bg-[var(--theme-surface-alt)] border border-[var(--theme-border)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
            For a new website, shop, booking system or AI project, the dedicated project enquiry
            covers the details that help us prepare a useful answer.
          </p>
          <a
            href={sitePath('/start-a-project/')}
            onClick={handleStartProjectClick}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 shrink-0 rounded-none bg-[var(--theme-button-background)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] text-sm font-semibold transition-colors"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
        >
          Subject{' '}
          <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
          }}
          placeholder="What is your message about?"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
          className={`${inputBase} ${
            errors.subject
              ? 'border-[var(--theme-error-border)]'
              : 'border-[var(--theme-input-border)]'
          }`}
        />
        {errors.subject && (
          <p id="contact-subject-err" className="mt-1 text-xs text-[var(--theme-error-text)]">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[var(--theme-text)] mb-1.5"
        >
          Message{' '}
          <span className="text-[var(--theme-accent-text)]" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-err' : undefined}
          className={`w-full rounded-none border bg-[var(--theme-input-background)] px-3.5 py-2.5 text-base text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] transition-colors focus:border-[var(--theme-accent)] ${
            errors.message
              ? 'border-[var(--theme-error-border)]'
              : 'border-[var(--theme-input-border)]'
          }`}
        />
        {errors.message && (
          <p id="contact-message-err" className="mt-1 text-xs text-[var(--theme-error-text)]">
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
              ? 'Checking message locally...'
              : 'Sending message...'
            : submission.transport.mode === 'local-validation'
              ? 'Check message'
              : 'Send message'}
        </span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="space-y-1.5 text-center">
        <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
          This preview checks your message locally; it does not send it.{' '}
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
          Preview only — messages are checked locally and are not sent.
        </p>
      </div>
    </form>
  );
}
