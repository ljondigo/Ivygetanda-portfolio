import { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { PERSON, SOCIALS } from '../data/content';
import { MaskedLines, Reveal, SectionMark } from '../components/motion';

// EmailJS credentials come from the environment (see .env.example).
// Field names (first_name, last_name, email, message) match the existing
// EmailJS template and must not be renamed without updating the template.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(data) {
  const errors = {};
  if (!data.first_name.trim()) errors.first_name = 'Please enter your first name.';
  if (!data.last_name.trim()) errors.last_name = 'Please enter your last name.';
  if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (data.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

function Field({ id, label, error, textarea = false, ...props }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <div className="relative">
      <label htmlFor={id} className="annot mb-2 block text-steel-300">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full border-0 border-b bg-transparent px-0 py-3 text-[1rem] text-ivory placeholder:text-mist/50 focus:outline-none focus:ring-0 transition-colors ${
          textarea ? 'min-h-[9rem] resize-y' : ''
        } ${error ? 'border-[#E59A8C]' : 'border-ivory/20 focus:border-teal'}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.8125rem] text-[#F0B3A8]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(form.current);
    const data = Object.fromEntries(['first_name', 'last_name', 'email', 'message'].map((k) => [k, String(fd.get(k) || '')]));
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.current.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    if (!CONFIGURED) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY);
      setStatus('success');
      form.current.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="blueprint relative bg-night py-section">
      <div className="frame grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionMark index="10" label="Contact" />
          <MaskedLines
            as="h2"
            className="mt-10 font-display text-display-lg font-medium text-ivory"
            lines={[<span key="a" id="contact-title">Let’s</span>, <em key="b" className="text-teal">connect.</em>]}
          />
          <Reveal delay={0.15} className="mt-8 max-w-sm text-lede">
            <p>Have a project, an idea, or an opportunity worth exploring? Ivy would be glad to hear from you.</p>
          </Reveal>

          <Reveal delay={0.25} className="mt-12">
            <p className="annot mb-4 text-steel-300">Elsewhere</p>
            <ul className="border-t border-ivory/10">
              {SOCIALS.map((s) => (
                <li key={s.label} className="border-b border-ivory/10">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-ivory transition-colors hover:text-teal"
                  >
                    <span className="font-display text-2xl font-medium">{s.label}</span>
                    <span aria-hidden="true" className="transition-transform duration-500 ease-arch group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li className="border-b border-ivory/10">
                <a
                  href={PERSON.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-ivory transition-colors hover:text-teal"
                >
                  <span className="font-display text-2xl font-medium">Curriculum vitae</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens Google Drive in a new tab)</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="border border-ivory/10 bg-navy-900/70 p-6 backdrop-blur-sm sm:p-10">
            <div className="mb-8 flex items-baseline justify-between">
              <h3 className="annot text-ivory">Send a message</h3>
              <span className="annot text-steel-300">All fields required</span>
            </div>
            {!CONFIGURED && (
              <p role="note" className="mb-8 border-l-2 border-[#E5C07B] bg-[#E5C07B]/10 px-4 py-3 text-[0.875rem] text-ivory/90">
                The message form is not connected on this deployment yet. Please reach Ivy via{' '}
                <a href={SOCIALS[0].href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>{' '}
                in the meantime.
              </p>
            )}
            <form ref={form} onSubmit={onSubmit} noValidate className="grid gap-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="first_name" label="First name" autoComplete="given-name" error={errors.first_name} />
                <Field id="last_name" label="Last name" autoComplete="family-name" error={errors.last_name} />
              </div>
              <Field id="email" label="Email" type="email" autoComplete="email" inputMode="email" error={errors.email} />
              <Field id="message" label="Message" textarea rows={5} error={errors.message} />

              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === 'sending' || !CONFIGURED} className="btn-primary disabled:cursor-not-allowed disabled:opacity-50">
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  <span className="arrow" aria-hidden="true">→</span>
                </button>
                <div aria-live="polite" className="text-[0.875rem]">
                  {status === 'success' && <p className="text-teal">Thank you — your message has been sent.</p>}
                  {status === 'error' && (
                    <p className="text-[#F0B3A8]">
                      The message could not be sent. Please try again, or reach Ivy via LinkedIn.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
