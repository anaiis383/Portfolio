"use client";

import { startTransition, useActionState } from "react";
import { sendMessage } from "@/lib/contact-actions";

type Labels = {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  success: string;
};

export default function ContactForm({
  locale,
  labels,
}: {
  locale: string;
  labels: Labels;
}) {
  const [state, action, pending] = useActionState(sendMessage, null);

  if (state?.ok) {
    return (
      <div className="admin-card" role="status">
        <p style={{ margin: 0 }}>{labels.success}</p>
      </div>
    );
  }

  return (
    <form
      className="admin-card"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      <div className="hp" aria-hidden="true">
        <label>
          Ne pas remplir
          <input name="company_url" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="field">
        <label htmlFor="c-name">{labels.name}</label>
        <input id="c-name" name="name" type="text" autoComplete="name" maxLength={100} required />
      </div>
      <div className="field">
        <label htmlFor="c-email">{labels.email}</label>
        <input id="c-email" name="email" type="email" autoComplete="email" maxLength={200} required />
      </div>
      <div className="field">
        <label htmlFor="c-message">{labels.message}</label>
        <textarea id="c-message" name="message" rows={6} maxLength={5000} required />
      </div>

      {state?.error && <p className="form-error" role="alert">{state.error}</p>}

      <button type="submit" className="btn" disabled={pending}>
        {pending ? labels.sending : labels.send}
      </button>
    </form>
  );
}