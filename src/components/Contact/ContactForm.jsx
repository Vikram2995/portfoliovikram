import { useState } from "react";
import { Alert, Typography } from "@mui/material";
import { apiRequest } from "../../api/client";

const blank = { name: "", email: "", subject: "", message: "", website: "" };

const fields = [
  { name: "name", label: "Name", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "subject", label: "Subject", maxLength: 150, wide: true },
  { name: "message", label: "Message", maxLength: 5000, wide: true, multiline: true },
];

/** Messages arrive in the CMS under Messages. */
function ContactForm() {
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState("");
  const [error, setError] = useState(null);
  const change = ({ target }) => setForm((current) => ({ ...current, [target.name]: target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setSent("");
    try {
      const { message } = await apiRequest("/contact", { method: "POST", body: form });
      setSent(message);
      setForm(blank);
    } catch (failure) {
      setError(failure);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <Typography className="contact-subtitle" variant="h3">Send Me A Message</Typography>
      <div className="fields">
        {fields.map(({ name, label, wide, multiline, ...input }) => {
          const Field = multiline ? "textarea" : "input";
          const problem = error?.fields?.[name];
          return (
            <div key={name} className={`field${wide ? " wide" : ""}`}>
              <label htmlFor={`contact-${name}`}>{label} *</label>
              <Field id={`contact-${name}`} name={name} value={form[name]} onChange={change} required aria-invalid={Boolean(problem)} aria-describedby={problem ? `contact-${name}-error` : undefined} {...input} />
              {problem && <p className="field-error" id={`contact-${name}-error`}>{problem}</p>}
            </div>
          );
        })}
      </div>
      {/* Spam trap: people never see this field, bots fill it in. */}
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} />
      </div>
      {sent && <Alert severity="success">{sent}</Alert>}
      {error && <Alert severity="error">{error.message}</Alert>}
      <button type="submit" className="send-button" disabled={busy}>{busy ? "Sending…" : "Send a message"}</button>
    </form>
  );
}

export default ContactForm;
