import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Info,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../Components/SocialIcons';
import {
  contactHeaderData,
  contactDetailsList,
  contactSocialLinks,
  contactFormFields,
} from '../ArraysOfAllPages/Contact';

gsap.registerPlugin(ScrollTrigger);

const DETAIL_ICONS = {
  MapPin,
  Briefcase,
};

const SOCIAL_ICONS = {
  Linkedin: LinkedInIcon,
  Github: GitHubIcon,
};

const INITIAL_FORM_STATE = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactComponent = () => {
  const sectionRef = useRef(null);
  const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formValues.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!formValues.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formValues.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formValues.subject.trim()) {
      errors.subject = 'Please enter a subject.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Integration hook: connect EmailJS, Formspree, or a Supabase Edge Function here.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSubmitStatus({
        type: 'integration-required',
        message:
          'Form input is valid, but email delivery is not connected to a backend service yet. Please connect an email/API integration or reach out directly via LinkedIn.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={sectionRef}
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28 border-t border-white/10"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
        {/* Left Side: Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          {contactHeaderData.map((header) => (
            <div key={header.id} className="contact-reveal">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300">
                <span className="h-[1px] w-6 bg-white/60" aria-hidden="true" />
                <span>{header.label}</span>
              </div>

              <h2 className="mt-4 font-sans text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-white">
                {header.headingLead}{' '}
                <span className="text-gray-400">
                  {header.headingItalic}
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-400">
                {header.description}
              </p>
            </div>
          ))}

          {/* Details List */}
          <div className="contact-reveal space-y-3">
            {contactDetailsList.map((item) => {
              const Icon = DETAIL_ICONS[item.iconName] || MapPin;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-charcoal p-4"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-raised text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-ivory">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Social Links */}
          <div className="contact-reveal">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400 mb-3">
              Connect Online
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contactSocialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.iconName] || GitHubIcon;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} profile (opens in new tab)`}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-charcoal p-4 transition-all duration-200 hover:border-white/40 hover:bg-surface"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-ivory">{social.name}</p>
                        <p className="text-xs text-gray-400">{social.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-gray-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Validated Contact Form */}
        <div className="contact-reveal lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/10 bg-charcoal p-6 sm:p-8 space-y-5"
          >
            <div className="border-b border-white/10 pb-4">
              <h3 className="font-sans text-2xl font-bold tracking-tight text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-gray-400">
                All fields are required. Architecture is ready for backend/email integration.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {contactFormFields.slice(0, 2).map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <label
                    htmlFor={field.id}
                    className="block text-xs font-medium uppercase tracking-[0.15em] text-gray-300"
                  >
                    {field.label} <span className="text-gray-300">*</span>
                  </label>
                  <input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    value={formValues[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    aria-invalid={Boolean(fieldErrors[field.name])}
                    aria-describedby={fieldErrors[field.name] ? `${field.id}-error` : undefined}
                    className="w-full rounded-xl border border-white/10 bg-well px-4 py-3 text-sm text-ivory placeholder:text-gray-500 transition-colors focus:border-white focus:outline-none"
                  />
                  {fieldErrors[field.name] && (
                    <p id={`${field.id}-error`} className="text-xs text-gray-200">
                      {fieldErrors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {contactFormFields.slice(2).map((field) => (
              <div key={field.id} className="space-y-1.5">
                <label
                  htmlFor={field.id}
                  className="block text-xs font-medium uppercase tracking-[0.15em] text-gray-300"
                >
                  {field.label} <span className="text-gray-300">*</span>
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={field.id}
                    name={field.name}
                    rows={field.rows}
                    required={field.required}
                    value={formValues[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    aria-invalid={Boolean(fieldErrors[field.name])}
                    aria-describedby={fieldErrors[field.name] ? `${field.id}-error` : undefined}
                    className="w-full resize-y rounded-xl border border-white/10 bg-well px-4 py-3 text-sm text-ivory placeholder:text-gray-500 transition-colors focus:border-white focus:outline-none"
                  />
                ) : (
                  <input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    value={formValues[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    aria-invalid={Boolean(fieldErrors[field.name])}
                    aria-describedby={fieldErrors[field.name] ? `${field.id}-error` : undefined}
                    className="w-full rounded-xl border border-white/10 bg-well px-4 py-3 text-sm text-ivory placeholder:text-gray-500 transition-colors focus:border-white focus:outline-none"
                  />
                )}
                {fieldErrors[field.name] && (
                  <p id={`${field.id}-error`} className="text-xs text-gray-200">
                    {fieldErrors[field.name]}
                  </p>
                )}
              </div>
            ))}

            {submitStatus && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  submitStatus.type === 'error'
                    ? 'border-white/30 bg-white/10 text-white'
                    : 'border-white/25 bg-raised text-gray-200'
                }`}
              >
                {submitStatus.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gray-300" aria-hidden="true" />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gray-300 to-gray-400 px-7 py-3.5 text-sm font-semibold text-obsidian transition-all duration-300 hover:from-ivory hover:to-gray-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Validating...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactComponent;
