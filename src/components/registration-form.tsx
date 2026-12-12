"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section aria-live="polite" className="registration-result">
        <p className="eyebrow">FORM PREVIEW</p>
        <h2>Preview<br />complete.</h2>
        <p>
          This was only a form preview. Your information was not sent or saved.
          The live registration link has not been provided yet.
        </p>
        <button className="text-link" onClick={() => setSubmitted(false)} type="button">
          Back to the form <span aria-hidden="true">↗</span>
        </button>
      </section>
    );
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span>PARTICIPANT DETAILS</span>
        <span>PREVIEW ONLY</span>
      </div>
      <label className="form-field">
        <span>Full name <b>*</b></span>
        <input autoComplete="name" name="name" placeholder="What should we call you?" required />
      </label>
      <label className="form-field">
        <span>Email address <b>*</b></span>
        <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
      </label>
      <label className="form-field">
        <span>College or university <b>*</b></span>
        <input autoComplete="organization" name="organization" placeholder="Institution name" required />
      </label>
      <label className="form-field">
        <span>B.Tech year <b>*</b></span>
        <select defaultValue="" name="studyYear" required>
          <option disabled value="">Choose your year</option>
          <option value="1">1st year</option>
          <option value="2">2nd year</option>
          <option value="3">3rd year</option>
        </select>
      </label>
      <label className="form-field">
        <span>Team size <b>*</b></span>
        <select defaultValue="" name="teamSize" required>
          <option disabled value="">Choose 2–4 members</option>
          <option value="2">2 members</option>
          <option value="3">3 members</option>
          <option value="4">4 members</option>
        </select>
      </label>
      <label className="form-field">
        <span>Team name <small>OPTIONAL</small></span>
        <input name="teamName" placeholder="If you have one" />
      </label>
      <label className="consent-field">
        <input name="previewAcknowledgement" required type="checkbox" />
        <span>
          I understand this form is a preview and my details will not be sent or
          stored. <b>*</b>
        </span>
      </label>
      <button className="button button-dark submit-button" type="submit">
        Preview form <span aria-hidden="true">↗</span>
      </button>
      <p className="form-footnote">
        Required fields are marked *. Live registration link and official
        privacy notice are not included in the sponsor deck.
      </p>
    </form>
  );
}
