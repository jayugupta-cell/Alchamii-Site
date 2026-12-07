
"use client";

import { useRef, useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";

import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  enquiry: string;
};

const initialData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  enquiry: "",
};

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] =
    useState<ContactFormData>(initialData);

  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  // Reset CAPTCHA widget and token
  const resetCaptcha = () => {
    setCaptchaToken("");
    setCaptchaKey((prev) => prev + 1);
  };

  // Handle CAPTCHA success
  const handleCaptchaSuccess = (token: string) => {
    setCaptchaToken(token);
    setStatus("idle");
    setErrorMessage("");
  };

  // Handle CAPTCHA expiration
  const handleCaptchaExpire = () => {
    setCaptchaToken("");
  };

  // Handle CAPTCHA error
  const handleCaptchaError = () => {
    setCaptchaToken("");
    setStatus("error");
    setErrorMessage(
      "Security verification failed. Please try again."
    );
  };

  // Submit form
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const form = formRef.current;

    if (!form) return;

    // Browser validation
    if (!form.reportValidity()) return;

    // Check CAPTCHA
    if (!captchaToken) {
      setErrorMessage(
        "Please complete the security verification."
      );
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const website = (
        form.elements.namedItem("website") as HTMLInputElement
      )?.value ?? "";

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          captchaToken,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Something went wrong. Please try again."
        );
      }

      // Successful submission
      setStatus("success");
      setFormData(initialData);
      form.reset();

      // Get a fresh CAPTCHA token for the next submission
      resetCaptcha();

    } catch (error) {
      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your enquiry. Please try again."
      );

      // Old CAPTCHA token cannot be reused
      resetCaptcha();
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="w-full"
    >
      {/* Honeypot field for spam protection */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>

        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Form fields */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

        <Input
          name="name"
          placeholder="Name *"
          aria-label="Name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          value={formData.name}
          onChange={handleChange}
        />

        <Input
          name="email"
          type="email"
          placeholder="Email *"
          aria-label="Email"
          autoComplete="email"
          required
          maxLength={254}
          value={formData.email}
          onChange={handleChange}
        />

        <Input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          aria-label="Phone Number"
          autoComplete="tel"
          pattern="^[0-9+() -]{7,20}$"
          title="Enter a valid phone number."
          value={formData.phone}
          onChange={handleChange}
        />

        <Input
          name="company"
          placeholder="Company"
          aria-label="Company"
          autoComplete="organization"
          maxLength={120}
          value={formData.company}
          onChange={handleChange}
        />

        <div className="sm:col-span-2">
          <Textarea
            name="enquiry"
            placeholder="Enquiry *"
            aria-label="Enquiry"
            required
            minLength={10}
            maxLength={3000}
            rows={4}
            value={formData.enquiry}
            onChange={handleChange}
          />
        </div>

      </div>

      {/* Cloudflare Turnstile CAPTCHA */}
      <div className="mt-8">
        {siteKey ? (
          <Turnstile
            key={captchaKey}
            siteKey={siteKey}
            onSuccess={handleCaptchaSuccess}
            onExpire={handleCaptchaExpire}
            onError={handleCaptchaError}
            options={{
              theme: "light",
              size: "normal",
              action: "contact",
            }}
          />
        ) : (
          <p className="text-sm text-red-600">
            CAPTCHA site key is not configured.
          </p>
        )}
      </div>

      {/* Success message */}
      {status === "success" && (
        <p
          role="status"
          className="mt-5 text-sm font-medium text-green-700"
        >
          Thank you! Your enquiry has been received.
        </p>
      )}

      {/* Error message */}
      {status === "error" && (
        <p
          role="alert"
          className="mt-5 text-sm font-medium text-red-600"
        >
          {errorMessage}
        </p>
      )}

      {/* Submit button */}
      <div className="mt-8">
        <Button
          type="submit"
          showArrow={false}
          disabled={status === "loading" || !siteKey}
          className="min-w-52.5 justify-center bg-[#13B9C5]! border-[#13B9C5]! text-white! hover:bg-[#087F91]! hover:border-[#087F91]!"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </Button>
      </div>

    </form>
  );
}
