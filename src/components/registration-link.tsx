const REGISTRATION_FORM_URL =
  "https://spaces.geekroom.co.in/auth?redirect=%2Fpreview%2Ff781dd0a-9ae0-4bf3-a2ff-6c2b89ce4b47";

export function RegistrationLink() {
  return (
    <section aria-labelledby="registration-link-title" className="registration-card card">
      <div className="card-header card-tertiary">
        <span>HackVista registration — Google Forms</span>
        <span aria-hidden="true" className="window-controls">_ □ ×</span>
      </div>
      <div className="card-body registration-card-body">
        <p className="eyebrow">EXTERNAL REGISTRATION / TEMPORARY FORM</p>
        <h2 id="registration-link-title">Continue to GeekSpaces.</h2>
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
          <span className="btn-text">Open GeekSpaces</span>
          <span aria-hidden="true">↗</span>
        </a>
  
      </div>
    </section>
  );
}
