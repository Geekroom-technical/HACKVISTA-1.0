import Link from "next/link";

const tracks = [
  { index: "01", name: "AI & Machine Learning", code: "AI / ML" },
  { index: "02", name: "Web3 & Blockchain", code: "WEB3" },
  { index: "03", name: "Sustainability Tech", code: "SUSTAIN" },
  { index: "04", name: "Open Innovation", code: "OPEN" },
];

const schedule = [
  { day: "DAY 1", time: "09:00 AM", title: "Registration & check-in" },
  { day: "DAY 1", time: "10:00 AM", title: "Opening ceremony" },
  { day: "DAY 1", time: "11:00 AM", title: "Hacking begins" },
  { day: "DAY 1", time: "08:00 PM", title: "Mentorship rounds" },
  { day: "DAY 2", time: "11:00 AM", title: "Submission deadline" },
  { day: "DAY 2", time: "12:00 PM", title: "Project demos & judging" },
  { day: "DAY 2", time: "03:00 PM", title: "Closing & prize distribution" },
];

const tiers = [
  { name: "TITLE SPONSOR", value: "1.5L" },
  { name: "POWERED BY", value: "0.85L" },
  { name: "PLATINUM", value: "0.5L" },
  { name: "GOLD", value: "0.35L" },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero card" aria-label="HackVista event desktop">
        <div className="hero-titlebar card-header card-tertiary">
          <span>HackVista 1.0 — Event Center</span>
          <span aria-hidden="true" className="window-controls">_ □ ×</span>
        </div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              <span className="status-dot" /> GEEK ROOM SRMIST · 22–23 JANUARY 2027
            </p>
            <h1>
              Make
              <br />
              what&apos;s
              <br />
              <span>next.</span>
            </h1>
            <p className="hero-summary">
              A 24-hour national-level inter-college hackathon for student developers,
              designers, and innovators to build solutions to real-world challenges.
            </p>
            <div className="hero-actions">
              <Link className="button btn btn-primary" href="/register">
                <span className="btn-text">Registration info</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link text-link-light" href="/about">
                Meet HackVista <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="hero-demo-note">
              REGISTRATION IS FREE · TEMPORARY GOOGLE FORM
            </p>
          </div>
          <div className="hero-art" aria-label="HackVista event artwork">
            <div className="art-label">HACKVISTA / 1.0</div>
            <div className="art-coordinate">
              SRMIST
              <br />
              DELHI-NCR
            </div>
            <div className="art-sun" />
            <div className="art-block" />
            <div className="art-line art-line-one" />
            <div className="art-line art-line-two" />
            <span className="art-number">24</span>
            <span className="art-caption">ONE ROOM. A HUNDRED DIRECTIONS.</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>SRMIST DELHI-NCR · GHAZIABAD, UTTAR PRADESH</span>
          <span>SCROLL TO EXPLORE <b aria-hidden="true">↓</b></span>
        </div>
      </section>

      <div className="ticker" aria-label="Build. Innovate. Hack.">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <span key={item}>
              BUILD. INNOVATE. HACK. <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="intro-section section-wrap">
        <div className="section-kicker">
          <span>01 / THE GATHERING</span>
          <span>NATIONAL · INTER-COLLEGE</span>
        </div>
        <div className="intro-grid">
          <h2>
            Student ideas.
            <br />
            Real-world
            <br />
            <em>solutions.</em>
          </h2>
          <div className="intro-copy">
            <p className="lead">
              One campus. A country of perspectives. Twenty-four hours to make
              something that matters.
            </p>
            <p>
              Join us on 22–23 January 2027 at SRMIST Delhi-NCR Campus,
              Ghaziabad, Uttar Pradesh. Bring your curiosity, your skills, and
              your team.
            </p>
            <Link className="text-link" href="/about">
              About HackVista <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="facts-row">
          <div className="fact">
            <span className="fact-number">24</span>
            <span className="fact-label">hour build</span>
          </div>
          <div className="fact">
            <span className="fact-number">2–4</span>
            <span className="fact-label">members per team</span>
          </div>
          <div className="fact">
            <span className="fact-number">240</span>
            <span className="fact-label">participants expected</span>
          </div>
        </div>
        <p className="content-note">
          UNDERGRADUATE B.TECH STUDENTS · YEARS 1–3 · FREE REGISTRATION
        </p>
      </section>

      <section className="tracks-section">
        <div className="section-wrap">
          <div className="section-kicker">
            <span>02 / THEMES & TRACKS</span>
            <Link className="text-link" href="/tracks">
              All tracks <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="section-heading-row">
            <h2>Find your<br />frontier.</h2>
            <p>Four technology frontiers. One invitation: turn bold ideas into real-world solutions.</p>
          </div>
          <div className="track-grid">
            {tracks.map((track) => (
              <article className="track-card card" key={track.index}>
                <span className="track-number">{track.index} / {track.code}</span>
                <div>
                  <h3>{track.name}</h3>
                  <p>Explore the theme. Find a problem worth solving. Build a prototype.</p>
                </div>
                <span className="track-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="schedule-section section-wrap">
        <div className="section-kicker">
          <span>03 / 24 HOURS TO BUILD</span>
          <Link className="text-link" href="/schedule">
            Full schedule <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="section-heading-row schedule-heading">
          <h2>Start with a<br />check-in.</h2>
          <p>Build through the night. Submit at 11. Share your work. Celebrate together.</p>
        </div>
        <div className="moments">
          {schedule.map((item, index) => (
            <article className="moment" key={`${item.day}-${item.time}`}>
              <span className="moment-index">0{index + 1}</span>
              <span className="moment-time">{item.day} / {item.time}</span>
              <h3>{item.title}</h3>
              <span className="moment-mark" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
        <p className="content-note">22–23 JANUARY 2027 · TIMES AS LISTED IN THE EVENT MATERIALS</p>
      </section>

      <section className="prize-band">
        <div className="prize-band-inner">
          <p className="eyebrow">04 / RECOGNIZE THE WORK</p>
          <h2>Build it.<br /><span>Show us.</span></h2>
          <div className="prize-band-bottom">
            <p>Winner. Runner-up. Best Beginner Team. Prize values are still to be announced.</p>
            <Link className="button btn btn-primary" href="/prizes">
              <span className="btn-text">Prize details</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className="prize-stamp" aria-hidden="true">GOODIES<br />CERTIFICATES<br />SWAG</span>
        </div>
      </section>

      <section className="sponsor-section section-wrap">
        <div className="section-kicker">
          <span>05 / PARTNER WITH HACKVISTA</span>
          <Link className="text-link" href="/sponsors">
            Sponsor opportunities <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="section-heading-row">
          <h2>Build the<br />next connection.</h2>
          <p>Meet student builders, mentor teams, showcase useful tools, and create meaningful product engagement.</p>
        </div>
        <div className="sponsor-tiers">
          {tiers.map((tier) => (
            <div className="sponsor-tier card" key={tier.name}>
              <span>{tier.name}</span>
              <strong>{tier.value}</strong>
            </div>
          ))}
        </div>
        <p className="content-note">
          FIGURES AS WRITTEN IN THE DECK · CURRENCY & PACKAGE BENEFITS TO BE CONFIRMED
        </p>
      </section>

      <section className="final-cta section-wrap">
        <div>
          <p className="eyebrow">22–23 JANUARY 2027 · SRMIST DELHI-NCR</p>
          <h2>Bring your<br /><em>best idea.</em></h2>
        </div>
        <div className="final-cta-aside">
          <p>Undergraduate B.Tech students in years 1–3 are eligible. Teams of 2–4; registration is free.</p>
          <Link className="button btn btn-primary" href="/register">
            <span className="btn-text">Registration information</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <span className="content-note">TEMPORARY GOOGLE FORM · CHECK DETAILS BEFORE SUBMITTING</span>
        </div>
      </section>
    </main>
  );
}
