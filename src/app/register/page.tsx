import type { Metadata } from "next";
import { RegistrationLink } from "@/components/registration-link";

export const metadata: Metadata = {
  title: "Register",
  description: "Free registration for HackVista 1.0, 22–23 January 2027.",
};

export default function RegisterPage() {
  return (
    <main className="register-page card" id="main">
      <div className="register-intro">
        <p className="eyebrow">HACKVISTA 1.0 / 22–23 JANUARY 2027</p>
        <h1>Build your<br /><em>next idea.</em></h1>
        <p>
          Free registration is available through the temporary Google Form
          below. Its questions are still being finalized; confirm it identifies
          HackVista 1.0 before submitting personal details.
        </p>
        <div className="register-meta">
          <span>01 / 22–23 JANUARY 2027</span>
          <span>02 / SRMIST DELHI-NCR · GHAZIABAD, U.P.</span>
          <span>03 / UNDERGRADUATE B.TECH · YEARS 1–3</span>
          <span>04 / TEAMS 2–4 · REGISTRATION FREE</span>
        </div>
      </div>
      <RegistrationLink />
    </main>
  );
}
