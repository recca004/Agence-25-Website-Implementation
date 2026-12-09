import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { sitePath } from '../utils/navigation';

export type EnquiryMode = 'home' | 'about' | 'services';

interface EnquiryFormProps {
  mode: EnquiryMode;
  preselectedService?: string;
  onSuccess?: () => void;
  onNavigate?: (path: string) => void;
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
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(preselectedService);
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    company?: string;
    service?: string;
    budget?: string;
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
        service: service || undefined,
        budget: budget || undefined,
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
    mode === 'home' ? 'Send enquiry' : 'Tell Mario about your project';

  const belowButtonCopy =
    mode === 'about'
      ? 'Tell me what you’d like to change about your website. I’ll read your message and get back to you about the next step.'
      : mode === 'services'
      ? 'Tell me what you want customers to do on your website and what gets in their way today.'
      : 'We use your details to respond to your enquiry.';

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
        className="rounded-none bg-[#E8F5FD] border border-[#0693E3] p-6 space-y-4 text-[#0B1220]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#006DAA] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-[#0B1220]">
              Enquiry details checked
            </h3>
            <p className="text-sm text-[#334155] leading-relaxed">
              This is a website preview. Enquiries are not sent. Review your summary below or edit
              your details.
            </p>
          </div>
        </div>

        <dl className="rounded-none bg-white border border-[#D9E5EF] p-4 text-xs space-y-2 text-[#334155]">
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[#0B1220]">Name</dt>
            <dd>{submittedPayload.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[#0B1220]">Email</dt>
            <dd>{submittedPayload.email}</dd>
          </div>
          {submittedPayload.company && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#0B1220]">
                {mode === 'about' ? 'Business' : 'Company'}
              </dt>
              <dd>{submittedPayload.company}</dd>
            </div>
          )}
          {submittedPayload.service && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#0B1220]">Service</dt>
              <dd>{submittedPayload.service}</dd>
            </div>
          )}
          {submittedPayload.budget && (
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-[#0B1220]">Estimated budget</dt>
              <dd>{submittedPayload.budget}</dd>
            </div>
          )}
          <div className="pt-2 border-t border-[#D9E5EF]">
            <dt className="font-semibold text-[#0B1220] mb-1">Project details</dt>
            <dd className="leading-relaxed">{submittedPayload.message}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-none border border-[#006DAA] text-[#006DAA] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;
  const inputBase =
    'w-full min-h-[46px] rounded-none border bg-white px-3.5 py-2.5 text-base text-[#0B1220] placeholder:text-[#64748B] transition-colors focus:outline-none focus:border-[#0693E3]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {mode === 'home' && (
        <h3 className="text-xl font-bold text-[#0B1220]">Tell us about your project.</h3>
      )}
      {mode === 'services' && (
        <h3 className="text-xl font-bold text-[#0B1220]">Quick enquiry</h3>
      )}

      {hasErrors && (
        <div
          role="alert"
          className="rounded-none bg-red-50 border border-red-300 p-3.5 text-xs text-red-900 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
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
            className="block text-xs font-semibold text-[#0B1220] mb-1.5"
          >
            {mode === 'services' ? 'Your name' : 'Name'}{' '}
            <span className="text-[#006DAA]" aria-hidden="true">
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
            className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-[#D9E5EF]'}`}
          />
          {errors.name && (
            <p id={`enquiry-name-err-${mode}`} className="mt-1 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`enquiry-email-${mode}`}
            className="block text-xs font-semibold text-[#0B1220] mb-1.5"
          >
            {mode === 'services' ? 'Your email' : 'Email'}{' '}
            <span className="text-[#006DAA]" aria-hidden="true">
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
            className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-[#D9E5EF]'}`}
          />
          {errors.email && (
            <p id={`enquiry-email-err-${mode}`} className="mt-1 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {(mode === 'about' || mode === 'home') && (
        <div>
          <label
            htmlFor={`enquiry-company-${mode}`}
            className="block text-xs font-semibold text-[#0B1220] mb-1.5"
          >
            {mode === 'about' ? 'Business' : 'Company'}{' '}
            <span className="font-normal text-[#64748B]">(optional)</span>
          </label>
          <input
            id={`enquiry-company-${mode}`}
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or practice name"
            className={`${inputBase} border-[#D9E5EF]`}
          />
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
              className="block text-xs font-semibold text-[#0B1220] mb-1.5"
            >
              {mode === 'services' ? 'What are you looking for?' : 'Service of interest'}{' '}
              <span className="font-normal text-[#64748B]">(optional)</span>
            </label>
            <select
              id={`enquiry-service-${mode}`}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={`${inputBase} border-[#D9E5EF]`}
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
                className="block text-xs font-semibold text-[#0B1220] mb-1.5"
              >
                Estimated budget <span className="font-normal text-[#64748B]">(optional)</span>
              </label>
              <select
                id="enquiry-budget-home"
                name="budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={`${inputBase} border-[#D9E5EF]`}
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

      <div>
        <label
          htmlFor={`enquiry-message-${mode}`}
          className="block text-xs font-semibold text-[#0B1220] mb-1.5"
        >
          {mode === 'about'
            ? 'Message'
            : mode === 'services'
            ? 'Tell me about your project'
            : 'Project description'}{' '}
          <span className="text-[#006DAA]" aria-hidden="true">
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
          className={`w-full rounded-none border bg-white px-3.5 py-2.5 text-base text-[#0B1220] placeholder:text-[#64748B] transition-colors focus:outline-none focus:border-[#0693E3] ${
            errors.message ? 'border-red-500' : 'border-[#D9E5EF]'
          }`}
        />
        {errors.message && (
          <p id={`enquiry-msg-err-${mode}`} className="mt-1 text-xs text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-none bg-[#0693E3] hover:bg-[#006DAA] disabled:opacity-60 text-white text-base font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer"
      >
        <span>{isSubmitting ? 'Validating enquiry...' : submitLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="space-y-1.5 text-center">
        <p className="text-xs text-[#334155] leading-relaxed">
          {belowButtonCopy}{' '}
          <a
            href={sitePath('/privacy-policy/')}
            onClick={handlePrivacyClick}
            className="text-[#006DAA] underline underline-offset-2 hover:text-[#0B1220]"
          >
            Privacy policy
          </a>
          .
        </p>
        <p className="text-xs text-[#334155] font-medium">
          This is a website preview. Enquiries are not sent.
        </p>
      </div>
    </form>
  );
}
