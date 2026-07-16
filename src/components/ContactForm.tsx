"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { services } from "@/lib/services";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrors(json.errors ?? { form: json.error ?? "Something went wrong." });
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrors({ form: "Network error — please try again." });
      setStatus("error");
    }
  }

  const fieldCls =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Your name
          </label>
          <input
            name="name"
            required
            placeholder="Jane Kariuki"
            className={fieldCls}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input
            name="phone"
            required
            placeholder="+254 700 000 000"
            className={fieldCls}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          name="email"
          type="email"
          required
          placeholder="jane@example.com"
          className={fieldCls}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Service interested in
        </label>
        <select name="service" className={fieldCls} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other / not sure</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Tell me about your project
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Location, size, timeline, anything else useful."
          className={fieldCls}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      {status === "success" && (
        <div className="flex items-start gap-2 rounded-lg border border-brand-green/30 bg-brand-green/5 p-3 text-sm text-brand-greenDark">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Thanks — your message is in. I&apos;ll get back to you within one working day.
          </p>
        </div>
      )}
      {status === "error" && errors.form && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{errors.form}</p>
        </div>
      )}

      <Button
        type="submit"
        variant="amber"
        size="lg"
        disabled={status === "submitting"}
        className="mt-2"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
