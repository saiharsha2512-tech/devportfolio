import { useState, type FormEvent } from 'react';
import { Check, Copy, Send, Trash2 } from 'lucide-react';
import type {
  InquiryInput,
  InquiryValidationErrors,
  ProfileData,
  SavedInquiry,
} from '../types/portfolio';
import { hasValidationErrors, validateInquiry } from '../utils/portfolio';

interface ContactSectionProps {
  profile: ProfileData;
  savedInquiries: SavedInquiry[];
  onSaveInquiry: (inquiry: SavedInquiry) => void;
  onClearInquiries: () => void;
  onOpenResume: () => void;
}

const CONTACT_EMAIL = 'saiharsha2512@gmail.com';

const INITIAL_FORM: InquiryInput = {
  name: '',
  email: '',
  scope: 'Paid Internship Opportunity',
  budget: 'Summer / Immediate',
  message: '',
};

const SCOPE_OPTIONS = [
  'Paid Internship Opportunity',
  'Java & Backend Role',
  'Full-Stack Development',
  'Project Collaboration',
  'Hackathon / Open Source',
];

const BUDGET_OPTIONS = [
  'Summer / Immediate',
  'Remote / Hybrid',
  'On-site (India)',
  'Short-term Collaboration',
  'Open to Discussion',
];

export function ContactSection({
  profile,
  savedInquiries,
  onSaveInquiry,
  onClearInquiries,
  onOpenResume,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiry(form);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setJustSubmitted(false);
      setSubmissionError('');
      return;
    }

    setIsSubmitting(true);
    setJustSubmitted(false);
    setSubmissionError('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.scope,
          timeline: form.budget,
          message: form.message.trim(),
          _subject: `New portfolio inquiry from ${form.name.trim()}`,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'The email service could not accept your message. Please try again.');
      }

      const record: SavedInquiry = {
        id: `inq-${Date.now()}`,
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        name: form.name.trim(),
        email: form.email.trim(),
        scope: form.scope,
        budget: form.budget,
        message: form.message.trim(),
      };

      onSaveInquiry(record);
      setForm(INITIAL_FORM);
      setErrors({});
      setJustSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'Unable to send your message right now. Please try again or email me directly.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">Contact</p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.1] font-semibold tracking-tight text-[var(--ink-primary)]">
              Let’s build something useful and impactful.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
              I am actively seeking a paid software engineering internship to contribute to real production work, strengthen Java, backend, and full-stack engineering skills, and learn professional development practices in a team environment.
            </p>

            <div className="mt-8 space-y-5 border-t border-[var(--border-subtle)] pt-6 text-sm">
              {CONTACT_EMAIL && (
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Direct email</p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1 inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        Copied to clipboard
                      </>
                    ) : (
                      <>
                        {CONTACT_EMAIL}
                        <Copy className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              )}

              <div>
                <p className="text-xs text-[var(--ink-muted)]">Profiles &amp; Resume</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    GitHub ↗
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[38px] cursor-pointer items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Resume (PDF)
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs text-[var(--ink-muted)]">Campus &amp; availability</p>
                <p className="mt-1 font-medium text-[var(--ink-primary)]">
                  {profile.location} · {profile.availability}
                </p>
              </div>
            </div>
          </div>

          {savedInquiries.length > 0 && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  Saved inquiry receipts ({savedInquiries.length})
                </p>
                <button
                  type="button"
                  onClick={onClearInquiries}
                  aria-label="Clear saved inquiries"
                  className="inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </button>
              </div>
              <ul className="mt-3 space-y-2.5 text-xs text-[var(--ink-muted)]">
                {savedInquiries.slice(0, 3).map((item) => (
                  <li
                    key={item.id}
                    className="border-t border-[var(--border-subtle)] pt-2.5 first:border-t-0 first:pt-0"
                  >
                    <p className="font-medium text-[var(--ink-primary)]">
                      {item.name} · {item.scope}
                    </p>
                    <p className="mt-0.5">
                      {item.budget} · {item.submittedAt}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            {justSubmitted && (
              <div
                role="status"
                className="mb-6 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--ink-primary)]"
              >
                <p className="font-semibold">Message sent successfully!</p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  Your message has been submitted and an email notification has been requested for {CONTACT_EMAIL}.
                </p>
              </div>
            )}

            {submissionError && (
              <div
                role="alert"
                className="mb-6 rounded-lg border border-[var(--danger-ink)]/30 bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--danger-ink)]"
              >
                {submissionError}
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  You can also email me directly at {CONTACT_EMAIL}.
                </p>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Your name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={form.name}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, name: event.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Maya Patel"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-[var(--danger-ink)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Work email
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, email: event.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="maya@company.com"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-[var(--danger-ink)]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-scope"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Topic
                </label>
                <select
                  id="inquiry-scope"
                  value={form.scope}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, scope: event.target.value }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                >
                  {SCOPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-budget"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Timeline / format
                </label>
                <select
                  id="inquiry-budget"
                  value={form.budget}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, budget: event.target.value }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="inquiry-message"
                className="block text-xs font-medium text-[var(--ink-secondary)]"
              >
                Project brief
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={form.message}
                onChange={(event) => {
                  setForm((prev) => ({ ...prev, message: event.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about what you are building, key technical challenges, and target launch window."
                className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-[var(--danger-ink)]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--ink-muted)]">
                Your message will be sent to {CONTACT_EMAIL}.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {isSubmitting ? 'Sending…' : 'Send Message'}
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
