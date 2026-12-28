"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/button";
import { profile } from "@/data/profile";

/**
 * With an endpoint set, the form posts JSON to it (Formspree and similar).
 * Without one, it opens a pre-filled draft in the visitor's own email app.
 * Setup steps are in README.md, "Connect the contact form".
 */
const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "drafted" | "failed";

const messages: Partial<Record<Status, string>> = {
  sent: "Thanks, your message was sent. I'll reply by email.",
  drafted: `Your email app should now show a draft. If nothing opened, write to ${profile.email}.`,
  failed: `Your message wasn't sent. Please try again, or write to ${profile.email}.`,
};

const fieldClass =
  "mt-2 w-full rounded-lg border border-line-strong bg-surface px-4 py-3 text-base text-text transition-colors hover:border-muted focus:border-accent focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();

    if (!endpoint) {
      const body = `${read("message")}\n\n${read("name")}\n${read("email")}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(read("subject"))}&body=${encodeURIComponent(body)}`;
      setStatus("drafted");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-medium">
        Name
        <input name="name" type="text" autoComplete="name" required className={fieldClass} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" autoComplete="email" required className={fieldClass} />
      </label>
      <label className="block text-sm font-medium sm:col-span-2">
        Subject
        <input name="subject" type="text" required className={fieldClass} />
      </label>
      <label className="block text-sm font-medium sm:col-span-2">
        Message
        <textarea name="message" rows={6} required className={`${fieldClass} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary")}>
          <Send className="size-4" aria-hidden="true" />
          {endpoint ? (status === "sending" ? "Sending…" : "Send message") : "Open in email app"}
        </button>
        {!endpoint && status === "idle" && (
          <p className="text-sm text-muted">Creates a draft for you to send from your own email.</p>
        )}
        <p role="status" className={status === "failed" ? "text-sm text-danger" : "text-sm text-accent"}>
          {messages[status]}
        </p>
      </div>
    </form>
  );
}
