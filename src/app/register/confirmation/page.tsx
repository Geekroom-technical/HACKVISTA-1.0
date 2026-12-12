import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Registration preview",
};

export default function RegistrationConfirmationPage() {
  return (
    <main className="confirmation-page" id="main">
      <p className="eyebrow">REGISTRATION / PREVIEW</p>
      <h1>This is a<br /><em>demo state.</em></h1>
      <p>
        No registration was submitted or saved. Connect the registration form
        to a secure backend before using this page with real participants.
      </p>
      <Link className="button button-dark" href="/register">
        Return to registration <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
