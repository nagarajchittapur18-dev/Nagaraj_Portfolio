import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { personalInfo, socialLinks, type SocialLinkConfig } from '../data/personalInfo';

interface ContactProps {
  onUnconfiguredLink: (hint: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export const Contact: React.FC<ContactProps> = ({ onUnconfiguredLink }) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim() || '';
  const hasBackend = Boolean(formspreeEndpoint || web3formsKey);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please add a subject.';
    if (values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'unconfigured') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const buildMailtoHref = () => {
    if (!personalInfo.email) return '';
    const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Nagaraj,\n\n${values.message.trim()}\n\nRegards,\n${values.name.trim()} (${values.email.trim()})`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!hasBackend) {
      setStatus('unconfigured');
      setFeedback(
        'Your message is ready! Click below to send it directly through your email app to nagarajchittapur18@gmail.com.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      let response: Response;
      if (formspreeEndpoint) {
        response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });
      } else {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      setStatus('success');
      setFeedback('Your message has been delivered successfully. Thank you for reaching out!');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback(
        'Could not send your message right now. Please try again later or reach out directly via email.'
      );
    }
  };

  const handleSocial = (e: React.MouseEvent, item: SocialLinkConfig) => {
    if (!item.url) {
      e.preventDefault();
      onUnconfiguredLink(item.configHint);
    }
  };

  const iconForSocial = (id: SocialLinkConfig['id']) => {
    if (id === 'github') return <Github className="h-5 w-5 text-[#5ee7ff]" />;
    if (id === 'linkedin') return <Linkedin className="h-5 w-5 text-[#5ee7ff]" />;
    if (id === 'phone') return <Phone className="h-5 w-5 text-[#5ee7ff]" />;
    return <Mail className="h-5 w-5 text-[#5ee7ff]" />;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#030814] py-24 sm:py-28 lg:py-32"
    >
      {/* Signature radial glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(11,58,154,0.28),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%]">
        {/* Stacked Centered 2-line Heading (reference signature) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 0.9, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="mb-3 inline-flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#5ee7ff]">
            <span className="h-[1px] w-7 bg-[#22b8ff]" />
            07 — Get in touch
          </span>

          <h2 className="font-heading uppercase text-[clamp(2.5rem,6vw,4.9rem)] leading-[0.98] text-white">
            {personalInfo.contactHeadingLine1}
            <br />
            <span className="text-gradient">{personalInfo.contactHeadingLine2}</span>
          </h2>

          <p className="mt-5 text-sm sm:text-[15px] leading-[1.85] text-[#9fb3d1] max-w-xl mx-auto">
            {personalInfo.contactDescription}
          </p>
        </motion.div>

        {/* Contact Grid: Direct Channels + Form */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 max-w-5xl mx-auto">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {socialLinks.map((item) => {
              const isExternal = item.id === 'github' || item.id === 'linkedin';
              return (
                <a
                  key={item.id}
                  href={item.url || '#contact'}
                  target={isExternal && item.url ? '_blank' : undefined}
                  rel={isExternal && item.url ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, item)}
                  className="card-neon group flex items-center justify-between gap-4 rounded-2xl p-5 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#22b8ff]/40 bg-[#0b4dff]/20">
                      {iconForSocial(item.id)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5ee7ff]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-[#dce8fb]">
                        {item.displayValue}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8aa0c4] transition group-hover:text-[#5ee7ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              );
            })}

            <div className="card-glass rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#22b8ff]/35 bg-[#0b4dff]/15">
                  <MapPin className="h-4 w-4 text-[#5ee7ff]" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5ee7ff]">
                    Location &amp; Availability
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Bengaluru, Karnataka, India
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9fb3d1]">
                    MCA student at Presidency University. Open to Python, full-stack, and AI/ML
                    internship opportunities and project collaborations.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="card-neon lg:col-span-7 flex h-full flex-col gap-5 rounded-[24px] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#b4c7e6]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-xl border border-white/15 bg-[#040a18] px-4 py-3 text-sm text-white placeholder-[#6f86ad] outline-none transition focus:border-[#22b8ff] focus:ring-2 focus:ring-[#22b8ff]/25"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#b4c7e6]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-xl border border-white/15 bg-[#040a18] px-4 py-3 text-sm text-white placeholder-[#6f86ad] outline-none transition focus:border-[#22b8ff] focus:ring-2 focus:ring-[#22b8ff]/25"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#b4c7e6]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                placeholder="Project collaboration, internship, or inquiry"
                aria-invalid={Boolean(errors.subject)}
                className="w-full rounded-xl border border-white/15 bg-[#040a18] px-4 py-3 text-sm text-white placeholder-[#6f86ad] outline-none transition focus:border-[#22b8ff] focus:ring-2 focus:ring-[#22b8ff]/25"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div className="flex flex-1 flex-col">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#b4c7e6]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={7}
                value={values.message}
                onChange={handleChange}
                placeholder="Tell me about your idea, role, or project..."
                aria-invalid={Boolean(errors.message)}
                className="w-full min-h-[190px] flex-1 resize-y rounded-xl border border-white/15 bg-[#040a18] px-4 py-3 text-sm text-white placeholder-[#6f86ad] outline-none transition focus:border-[#22b8ff] focus:ring-2 focus:ring-[#22b8ff]/25"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {/* Honest Status Banner */}
            {status !== 'idle' && status !== 'submitting' && feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex flex-col gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                  status === 'success'
                    ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                    : status === 'error'
                      ? 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                      : 'border-amber-400/40 bg-amber-500/10 text-amber-100'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  )}
                  <p>{feedback}</p>
                </div>

                {status === 'unconfigured' && personalInfo.email && (
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-amber-300/40 bg-amber-400/15 px-3 py-1.5 font-semibold text-white transition hover:bg-amber-400/25"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open in Email Client</span>
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary-neon mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
