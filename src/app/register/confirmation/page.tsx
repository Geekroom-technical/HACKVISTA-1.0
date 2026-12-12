import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Registration preview",
};

export default function RegistrationConfirmationPage() {
  return (
    <main className="confirmation-page card" id="main">
      <p className="eyebrow">REGISTRATION / PREVIEW</p>
      <h1>This is a<br /><em>demo state.</em></h1>
      <p>
        This is a local preview only. Registration responses are handled by the
        external Google Form and do not appear on this page.
      </p>
      <Link className="button btn btn-primary" href="/register">
        <span className="btn-text">Return to registration</span>
        <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
