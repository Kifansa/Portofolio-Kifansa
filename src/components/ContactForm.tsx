import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

function SendIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}

function LoaderIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-spin" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
  );
}

type FormStatus = "idle" | "loading" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "", botcheck: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMessage, setErrorMessage] = useState("");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearResetTimer = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearResetTimer();
  }, []);

  const handleFieldChange = (field: "name" | "email" | "message", value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearResetTimer();

    if (formData.botcheck.trim()) {
      setStatus("success");
      setFormData({ name: "", email: "", message: "", botcheck: "" });
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const nextErrors: FieldErrors = {};

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = "Please provide a valid email address.";
    }

    if (!trimmedMessage) {
      nextErrors.message = "Please enter a brief message.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus("error");
      setErrorMessage("Please review the highlighted fields above.");
      return;
    }

    const accessKey = ((import.meta as any).env?.PUBLIC_WEB3FORMS_KEY || "").trim();
    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus("error");
      setErrorMessage("Contact form is temporarily unavailable. Please email kifansanf@gmail.com directly.");
      return;
    }

    setFieldErrors({});
    setStatus("loading");
    setErrorMessage("");

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botcheck: false,
          from_name: "Portfolio Contact Form",
        }),
      });

      clearTimeout(timeoutId);
      const data = await res.json().catch(() => null);

      if (res.ok && data?.success === true) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "", botcheck: "" });
        resetTimerRef.current = setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
        setErrorMessage("Message could not be sent. Please try again, or email kifansanf@gmail.com directly.");
      }
    } catch (err: any) {
      setStatus("error");
      if (err?.name === "AbortError") {
        setErrorMessage("Network request timed out. Please check your connection or email directly.");
      } else {
        setErrorMessage("Something went wrong. Please email directly at kifansanf@gmail.com.");
      }
    }
  };

  const inputStyle = {
    backgroundColor: "var(--bg-surface)",
    borderColor: "var(--border)",
    color: "var(--text)",
  };

  const handleFocus = (e: any) => {
    e.target.style.borderColor = "var(--accent)";
    e.target.style.boxShadow = "0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent)";
  };

  const handleBlur = (e: any) => {
    e.target.style.borderColor = "var(--border)";
    e.target.style.boxShadow = "none";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col justify-between flex-1" noValidate>
      <input
        type="text"
        name="botcheck"
        value={formData.botcheck}
        onChange={(e) => setFormData((prev) => ({ ...prev, botcheck: e.target.value }))}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="block text-sm font-semibold mb-1.5 text-center sm:text-left" style={{ color: "var(--text-muted)" }}>
          Your Name <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          maxLength={100}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "name-error" : undefined}
          value={formData.name}
          onChange={(e) => handleFieldChange("name", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border text-base sm:text-sm outline-none transition-all duration-200 text-left placeholder:text-left shadow-sm min-w-0"
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="e.g. Alex Henderson"
        />
        {fieldErrors.name && (
          <p id="name-error" className="text-xs font-medium text-red-700 dark:text-red-400 mt-1">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold mb-1.5 text-left" style={{ color: "var(--text-muted)" }}>
          Email Address <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={120}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "email-error" : undefined}
          value={formData.email}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border text-base sm:text-sm outline-none transition-all duration-200 text-left placeholder:text-left shadow-sm min-w-0"
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="alex@company.com"
        />
        {fieldErrors.email && (
          <p id="email-error" className="text-xs font-medium text-red-700 dark:text-red-400 mt-1">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="message" className="block text-sm font-semibold text-left" style={{ color: "var(--text-muted)" }}>
            Message <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
          </label>
          <span className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>
            {formData.message.length}/2000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          maxLength={2000}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          value={formData.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border text-base sm:text-sm outline-none resize-none transition-all duration-200 text-left placeholder:text-left shadow-sm min-w-0"
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="Describe your project, question, or opportunity..."
        />
        {fieldErrors.message && (
          <p id="message-error" className="text-xs font-medium text-red-700 dark:text-red-400 mt-1">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="status"
            className="flex items-center justify-center sm:justify-start gap-2 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-semibold text-center sm:text-left p-3 rounded-xl bg-emerald-500/10 border border-emerald-600/30 dark:border-emerald-500/25"
          >
            <CheckIcon />
            Message sent successfully! I will reply to you promptly.
          </motion.div>
        ) : status === "error" ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="alert"
            className="flex flex-col gap-1 text-red-700 dark:text-red-400 text-xs sm:text-sm font-medium text-center sm:text-left p-3 rounded-xl bg-red-500/10 border border-red-600/30 dark:border-red-500/25"
          >
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <AlertIcon />
              <span>{errorMessage || "Message could not be sent. Please email kifansanf@gmail.com directly."}</span>
            </div>
            <a
              href="mailto:kifansanf@gmail.com?subject=Inquiry%20from%20Portfolio"
              className="text-[11px] underline font-semibold self-center sm:self-start mt-0.5 transition-opacity hover:opacity-80"
              style={{ color: "var(--text)" }}
            >
              Email kifansanf@gmail.com
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed touch-manipulation cursor-pointer"
      >
        {status === "loading" ? (
          <>
            <LoaderIcon />
            Sending Message...
          </>
        ) : (
          <>
            <SendIcon />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
