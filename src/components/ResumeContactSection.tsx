import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_LINKS, PROFILE, type ContactLink } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ResumeContactSectionProps {
  onOpenResumePreview: () => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateClient(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.subject.trim().length < 2) {
    errors.subject = 'Please enter a brief subject.';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
}

function renderContactIcon(id: ContactLink['id']) {
  if (id === 'email') return <Mail className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
  return <Github className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
}

export function ResumeContactSection({ onOpenResumePreview }: ResumeContactSectionProps) {
  const resumeReveal = useReveal<HTMLElement>();
  const contactReveal = useReveal<HTMLElement>();

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');
  const [confirmationId, setConfirmationId] = useState<string>('');

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website' && fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setServerMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errors = validateClient(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setServerMessage('Please check the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setFieldErrors({});
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            id?: string;
            error?: string;
            fieldErrors?: FieldErrors;
          }
        | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setStatus('error');
        setServerMessage(
          payload?.error || 'Could not send your message right now. Please try again shortly.'
        );
        return;
      }

      setStatus('success');
      setConfirmationId(payload.id || '');
      setServerMessage('Your message has been received and saved.');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setServerMessage('Network error while sending your message. Please try again.');
    }
  };

  return (
    <>
      {/* Resume Section */}
      <section
        id="resume"
        ref={resumeReveal.ref}
        className={`reveal-section ${resumeReveal.isVisible ? 'is-visible' : ''} border-b border-[rgba(148,163,184,0.12)] bg-[#070B14] py-20 lg:py-24`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#0B111E] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
                06. Resume
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F1F5F9] sm:text-3xl">
                Download a concise copy of my resume
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {PROFILE.resumeNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[rgba(148,163,184,0.22)] bg-[#070B14] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors hover:border-[#60A5FA]/50 hover:text-white"
              >
                <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Preview Summary</span>
              </button>

              <a
                href={PROFILE.resumeFilePath}
                download="Varun_N_Resume.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        ref={contactReveal.ref}
        className={`reveal-section ${contactReveal.isVisible ? 'is-visible' : ''} py-20 lg:py-24`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column: Real clickable Contact links */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
                07. Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
                Let&apos;s connect about internships or projects
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#94A3B8]">
                Reach out directly via email, LinkedIn, or GitHub, or send a message using the
                form connected to the backend server.
              </p>

              <div className="mt-10 border-t border-[rgba(148,163,184,0.16)]">
                {CONTACT_LINKS.map((link) => {
                  const isExternal = link.id !== 'email';
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex min-h-[68px] items-center justify-between gap-4 border-b border-[rgba(148,163,184,0.12)] py-4 transition-colors hover:border-[#60A5FA]/40"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#0B111E] transition-colors group-hover:border-[#60A5FA]/45">
                          {renderContactIcon(link.id)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs text-[#64748B]">{link.label}</p>
                          <p className="truncate text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-[#60A5FA]">
                            {link.displayValue}
                          </p>
                        </div>
                      </div>
                      {isExternal && (
                        <ExternalLink
                          className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right column: Full-stack contact form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#0B111E] p-6 sm:p-8">
                {status === 'success' ? (
                  <div role="status" className="py-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#F1F5F9]">
                          Message received
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                          {serverMessage}
                          {confirmationId ? (
                            <>
                              {' '}
                              Reference ID:{' '}
                              <span className="font-mono text-xs text-[#E2E8F0]">
                                {confirmationId}
                              </span>
                            </>
                          ) : null}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setStatus('idle');
                            setServerMessage('');
                            setConfirmationId('');
                          }}
                          className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[rgba(148,163,184,0.24)] px-4 py-2 text-sm font-medium text-[#F1F5F9] transition-colors hover:border-[#60A5FA]/50 hover:bg-[#101829]"
                        >
                          Send another message
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Honeypot field hidden from assistive tech & users */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="contact-website">Leave this field empty</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#CBD5E1]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          maxLength={100}
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? 'error-name' : undefined}
                          placeholder="Your full name"
                          className="mt-2 w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#060A13] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                        />
                        {fieldErrors.name && (
                          <p id="error-name" className="mt-1.5 text-xs text-[#F87171]">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#CBD5E1]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={160}
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                          placeholder="you@example.com"
                          className="mt-2 w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#060A13] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                        />
                        {fieldErrors.email && (
                          <p id="error-email" className="mt-1.5 text-xs text-[#F87171]">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-[#CBD5E1]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        maxLength={120}
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.subject)}
                        aria-describedby={fieldErrors.subject ? 'error-subject' : undefined}
                        placeholder="Internship opportunity or project inquiry"
                        className="mt-2 w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#060A13] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                      />
                      {fieldErrors.subject && (
                        <p id="error-subject" className="mt-1.5 text-xs text-[#F87171]">
                          {fieldErrors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-[#CBD5E1]"
                        >
                          Message
                        </label>
                        <span className="font-mono text-xs text-[#64748B] tabular-nums">
                          {form.message.length}/2000
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        maxLength={2000}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                        placeholder="Share a brief note about what you'd like to discuss..."
                        className="mt-2 w-full resize-y rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#060A13] px-3.5 py-2.5 text-sm leading-relaxed text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                      />
                      {fieldErrors.message && (
                        <p id="error-message" className="mt-1.5 text-xs text-[#F87171]">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {status === 'error' && serverMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border border-[#F87171]/35 bg-[#7F1D1D]/20 px-4 py-3 text-sm text-[#FCA5A5]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{serverMessage}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-end pt-1">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" aria-hidden="true" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
