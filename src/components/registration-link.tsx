const REGISTRATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe5bsqdTppLO4j6JD2gEQJIfoAUZc_hbMhiivRE4w2_pfI4Ng/viewform?usp=publish-editor";

export function RegistrationLink() {
  return (
    <section aria-labelledby="registration-link-title" className="registration-card card">
      <div className="card-header card-tertiary">
        <span>HackVista registration — Google Forms</span>
        <span aria-hidden="true" className="window-controls">_ □ ×</span>
      </div>
      <div className="card-body registration-card-body">
        <p className="eyebrow">EXTERNAL REGISTRATION / TEMPORARY FORM</p>
        <h2 id="registration-link-title">Continue to Google Forms.</h2>
        <p>
          Registration is free. Use the current external form, and confirm it is
          for HackVista 1.0 before entering your details.
        </p>
        <a
          aria-label="Open the HackVista registration form in Google Forms in a new tab"
          className="button btn btn-primary registration-button"
          href={REGISTRATION_FORM_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="btn-text">Open Google Form</span>
          <span aria-hidden="true">↗</span>
        </a>
        <p className="registration-note">
          The form currently displays “PLACEHOLDER FORM” and “Option 1.” Google
          Forms collects responses outside this website; verify the form is
          finalized before submitting personal details.
        </p>
      </div>
    </section>
  );
}
