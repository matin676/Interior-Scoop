import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Clock, Globe, Mail } from "lucide-react";
import {
  PROJECT_TYPE_OPTIONS,
  type ProjectEnquiryType,
} from "../data/projects";
import { useStudioStore } from "../hooks/useScrollStore";

gsap.registerPlugin(ScrollTrigger);

function sanitizeFormText(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

type FieldKey = "name" | "phone" | "email" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const selectedEnquiryType = useStudioStore((s) => s.selectedEnquiryType);
  const setSelectedEnquiryType = useStudioStore(
    (s) => s.setSelectedEnquiryType,
  );
  const enquiryFocusSignal = useStudioStore((s) => s.enquiryFocusSignal);
  const prefersReducedMotion = useStudioStore((s) => s.prefersReducedMotion);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Scoped ScrollTrigger entrance reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const blocks = section.querySelectorAll("[data-contact-reveal]");
    if (!blocks.length) return;

    if (prefersReducedMotion) {
      gsap.set(blocks, { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        blocks,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Focus enquiry form when triggered by Hero CTA, Callout Banner, or Footer Services links
  useEffect(() => {
    if (enquiryFocusSignal === 0) return;
    setSubmitted(false);
    setFieldErrors({});
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [enquiryFocusSignal]);

  const clearFieldError = (key: FieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = sanitizeFormText(name, 100);
    const trimmedPhone = sanitizeFormText(phone, 20);
    const trimmedEmail = sanitizeFormText(email, 120);
    const trimmedMessage = sanitizeFormText(message, 1200);

    const errors: FieldErrors = {};

    if (trimmedName.length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!/^[+\d\s()-]{7,20}$/.test(trimmedPhone)) {
      errors.phone = "Enter a valid phone number (7–20 digits).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Enter a valid email address.";
    }
    if (trimmedMessage.length < 8) {
      errors.message =
        "Share a few details about your space (at least 8 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setName(trimmedName);
    setPhone(trimmedPhone);
    setEmail(trimmedEmail);
    setMessage(trimmedMessage);
    setFieldErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-8 hairline-b bg-[#FAF7F2]"
    >
      <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Architectural Spec Sheet */}
        <div data-contact-reveal className="lg:col-span-5 space-y-8">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E5438] mb-3">
              CONTACT US
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#1C1B19] leading-[0.98]">
              Let&apos;s talk about your space
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#1C1B19]/78 leading-relaxed max-w-md">
              Tell us a little about your project and we&apos;ll get back to you
              within 24 hours.
            </p>
          </div>

          <div className="rounded-3xl bg-[#EFEAE2]/45 hairline-border overflow-hidden">
            <div className="px-5 py-3 hairline-b flex items-center justify-between bg-[#EFEAE2]/75">
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#1C1B19]/65">
                Studio Specification Sheet
              </span>
              <span className="font-mono-spec text-[10px] text-[#8E5438]">
                IS · 2026
              </span>
            </div>

            <div className="divide-y divide-[#1C1B19]/12">
              <a
                href="mailto:hello@interiorscoop.com"
                className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/80 transition-colors"
              >
                <div className="flex items-center gap-3 font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#1C1B19]/70">
                  <Mail
                    className="w-3.5 h-3.5 text-[#8E5438]"
                    aria-hidden="true"
                  />
                  <span>EMAIL</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#1C1B19] group-hover:text-[#8E5438] transition-colors">
                    hello@interiorscoop.com
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#1C1B19]/45 group-hover:text-[#8E5438] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </a>

              <a
                href="https://interiorscoop.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/80 transition-colors"
              >
                <div className="flex items-center gap-3 font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#1C1B19]/70">
                  <Globe
                    className="w-3.5 h-3.5 text-[#8E5438]"
                    aria-hidden="true"
                  />
                  <span>WEBSITE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#1C1B19] group-hover:text-[#8E5438] transition-colors">
                    www.interiorscoop.com
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#1C1B19]/45 group-hover:text-[#8E5438] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </a>

              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#1C1B19]/70">
                  <Clock
                    className="w-3.5 h-3.5 text-[#8E5438]"
                    aria-hidden="true"
                  />
                  <span>HOURS</span>
                </div>
                <span className="text-sm font-medium text-[#1C1B19]">
                  Mon – Sat, 10:00 AM – 7:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Tactile Enquiry Form */}
        <div
          data-contact-reveal
          className="lg:col-span-7 rounded-3xl bg-[#EFEAE2]/60 hairline-border p-6 sm:p-10 min-h-105 flex flex-col justify-center"
        >
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#8E5438] text-[#FAF7F2] flex items-center justify-center mx-auto shadow-xs">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#8E5438]">
                Enquiry Logged
              </p>
              <h3 className="font-serif-display text-3xl sm:text-4xl text-[#1C1B19]">
                Thank you, {name.trim()}
              </h3>
              <p className="text-sm text-[#1C1B19]/78 max-w-md mx-auto leading-relaxed">
                Our design team has received your{" "}
                <span className="font-medium text-[#1C1B19]">
                  {selectedEnquiryType}
                </span>{" "}
                enquiry and will reach out to{" "}
                <span className="font-medium text-[#1C1B19]">
                  {email.trim()}
                </span>{" "}
                within 24 hours.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                    setFieldErrors({});
                  }}
                  className="inline-flex items-center px-6 py-3 rounded-full bg-[#2B231D] text-[#FAF7F2] font-mono-spec text-[10px] uppercase tracking-[0.14em] hover:bg-[#8E5438] transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group">
                  <label
                    htmlFor="enquiry-name"
                    className="block font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/70 group-focus-within:text-[#8E5438] transition-colors mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    ref={nameInputRef}
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearFieldError("name");
                    }}
                    placeholder="Ananya Sharma"
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border text-sm text-[#1C1B19] placeholder:text-[#1C1B19]/72 transition-all focus:outline-none focus:ring-2 focus:ring-[#8E5438]/25 focus:border-[#8E5438] ${
                      fieldErrors.name
                        ? "border-[#8E5438]"
                        : "border-[#1C1B19]/12"
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      role="alert"
                      className="mt-1.5 text-[11px] font-medium text-[#8E5438]"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="group">
                  <label
                    htmlFor="enquiry-phone"
                    className="block font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/70 group-focus-within:text-[#8E5438] transition-colors mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    maxLength={20}
                    autoComplete="tel"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError("phone");
                    }}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border text-sm text-[#1C1B19] placeholder:text-[#1C1B19]/72 transition-all focus:outline-none focus:ring-2 focus:ring-[#8E5438]/25 focus:border-[#8E5438] ${
                      fieldErrors.phone
                        ? "border-[#8E5438]"
                        : "border-[#1C1B19]/12"
                    }`}
                  />
                  {fieldErrors.phone && (
                    <p
                      role="alert"
                      className="mt-1.5 text-[11px] font-medium text-[#8E5438]"
                    >
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group">
                  <label
                    htmlFor="enquiry-email"
                    className="block font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/70 group-focus-within:text-[#8E5438] transition-colors mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="you@domain.com"
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border text-sm text-[#1C1B19] placeholder:text-[#1C1B19]/72 transition-all focus:outline-none focus:ring-2 focus:ring-[#8E5438]/25 focus:border-[#8E5438] ${
                      fieldErrors.email
                        ? "border-[#8E5438]"
                        : "border-[#1C1B19]/12"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      role="alert"
                      className="mt-1.5 text-[11px] font-medium text-[#8E5438]"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="group">
                  <label
                    htmlFor="enquiry-type"
                    className="block font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/70 group-focus-within:text-[#8E5438] transition-colors mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="enquiry-type"
                    value={selectedEnquiryType}
                    onChange={(e) =>
                      setSelectedEnquiryType(
                        e.target.value as ProjectEnquiryType,
                      )
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#1C1B19]/12 text-sm text-[#1C1B19] transition-all focus:outline-none focus:ring-2 focus:ring-[#8E5438]/25 focus:border-[#8E5438]"
                  >
                    {PROJECT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="group">
                <label
                  htmlFor="enquiry-message"
                  className="block font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#1C1B19]/70 group-focus-within:text-[#8E5438] transition-colors mb-2"
                >
                  Tell us about your project
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  required
                  maxLength={1200}
                  aria-invalid={Boolean(fieldErrors.message)}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearFieldError("message");
                  }}
                  placeholder="Share your property type, approximate area, timeline, and style preferences..."
                  className={`w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border text-sm text-[#1C1B19] placeholder:text-[#1C1B19]/72 transition-all focus:outline-none focus:ring-2 focus:ring-[#8E5438]/25 focus:border-[#8E5438] resize-y ${
                    fieldErrors.message
                      ? "border-[#8E5438]"
                      : "border-[#1C1B19]/12"
                  }`}
                />
                {fieldErrors.message && (
                  <p
                    role="alert"
                    className="mt-1.5 text-[11px] font-medium text-[#8E5438]"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#1C1B19]/72">
                  Free initial consultation · 24h response
                </span>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2B231D] hover:bg-[#8E5438] text-[#FAF7F2] font-mono-spec text-[11px] uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer shadow-xs"
                >
                  <span>SEND ENQUIRY</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
