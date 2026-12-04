import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // No backend in this project: a real app would POST the values here.
      setSent(true);
      setValues(EMPTY);
    }
  };

  return (
    <section className="page">
      <h1>Contact</h1>
      <p className="lede">Found a wrong reading or have an idea? Send a note.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name" name="name" type="text" autoComplete="name"
            value={values.name} onChange={handleChange}
            aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "err-name" : undefined}
          />
          {errors.name && <p id="err-name" className="field__error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email" name="email" type="email" autoComplete="email"
            value={values.email} onChange={handleChange}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && <p id="err-email" className="field__error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message" name="message" rows="6"
            value={values.message} onChange={handleChange}
            aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "err-message" : undefined}
          />
          {errors.message && <p id="err-message" className="field__error">{errors.message}</p>}
        </div>

        <button type="submit" className="primary">Send message</button>
        <p className="form__status" role="status">
          {sent && "Message sent. Thanks for writing."}
        </p>
      </form>
    </section>
  );
}
