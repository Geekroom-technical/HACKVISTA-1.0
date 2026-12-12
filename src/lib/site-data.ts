export type InfoPageData = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: {
    title: string;
    body: string[];
    links?: { label: string; href: string; external?: boolean }[];
  }[];
};

export const infoPages: Record<string, InfoPageData> = {
  about: {
    eyebrow: "HACKVISTA 1.0 · GEEK ROOM SRMIST",
    title: "A national hackathon for the next generation of builders.",
    intro:
      "HackVista 1.0 is a 24-hour national-level inter-college hackathon organised by Geek Room at SRMIST Delhi-NCR Campus, Ghaziabad, Uttar Pradesh, on 22–23 January 2027.",
    sections: [
      {
        title: "Who can participate",
        body: [
          "Eligibility is open to undergraduate B.Tech students in their 1st–3rd year. Student developers, designers, and innovators will build creative, technology-driven solutions to real-world challenges.",
        ],
      },
      {
        title: "Event format",
        body: [
          "Teams of 2–4 members get 24 hours to build and present a project. Registration is free.",
        ],
      },
      {
        title: "What to expect",
        body: [
          "Industry mentorship sessions, project demonstrations and judging, networking opportunities, exciting prizes, certificates, and goodies.",
        ],
      },
      {
        title: "Expected participation",
        body: [
          "240 participants are expected.",
        ],
      },
    ],
  },
  schedule: {
    eyebrow: "EVENT FORMAT · 24-HOUR HACK",
    title: "One day to build. One day to show it.",
    intro:
      "HackVista takes place on 22–23 January 2027. Session timings below are reproduced from the event materials; confirm any final schedule changes with the organizers.",
    sections: [
      {
        title: "Day 1 · Check in and build",
        body: [
          "9:00 AM — Registration and check-in",
          "10:00 AM — Opening ceremony",
          "11:00 AM — Hacking begins",
          "8:00 PM — Mentorship rounds",
        ],
      },
      {
        title: "Day 2 · Submit and present",
        body: [
          "11:00 AM — Hacking ends; submission deadline",
          "12:00 PM — Project demos and judging",
          "3:00 PM — Closing ceremony and prize distribution",
        ],
      },
    ],
  },
  tracks: {
    eyebrow: "THEMES · HACKVISTA 1.0",
    title: "Four frontiers to explore.",
    intro:
      "Participants are invited to turn bold ideas into real-world solutions across these technology themes.",
    sections: [
      { title: "AI & Machine Learning", body: ["Build thoughtful applications using artificial intelligence and machine learning."] },
      { title: "Web3 & Blockchain", body: ["Explore decentralized technologies and blockchain-based ideas."] },
      { title: "Sustainability Tech", body: ["Create technology with a focus on sustainability."] },
      { title: "Open Innovation", body: ["Bring your own problem and develop a practical, original solution."] },
    ],
  },
  prizes: {
    eyebrow: "PRIZES & RECOGNITION",
    title: "Celebrate the teams who make it real.",
    intro:
      "The event brief lists the prize categories but does not state prize amounts. Values will be shared when confirmed by the organizers.",
    sections: [
      { title: "Winner", body: ["Prize amount and details: to be announced."] },
      { title: "Runner-up", body: ["Prize amount and details: to be announced."] },
      { title: "Best Beginner Team", body: ["Prize amount and details: to be announced."] },
      {
        title: "For every participant",
        body: ["Goodies, certificates, and swag for all participants."],
      },
    ],
  },
  sponsors: {
    eyebrow: "SPONSORSHIP · HACKVISTA 1.0",
    title: "Put your brand in the room where ideas get built.",
    intro:
      "The following sponsor levels and figures are listed in the sponsor deck. The deck also says partnership packages and benefits will be finalized soon; confirm these figures before treating them as final offers.",
    sections: [
      {
        title: "Sponsor levels · figures from the deck",
        body: [
          "Title Sponsor — To Be Announced",
          "Powered By — To Be Announced",
          "Platinum — To Be Announced",
          "Gold — To Be Announced",
          "The deck does not specify the currency for these package figures. Confirm currency and final pricing before publication.",
        ],
      },
      {
        title: "Visibility and engagement opportunities",
        body: [
          "Brand presence across event materials and digital channels; sponsor mentions at opening and closing ceremonies; mentorship and judging opportunities; co-branded prizes and participant swag; on-site activations and product demos.",
        ],
      },
      {
        title: "Benefits listed in the deck",
        body: [
          "Event backdrop and venue branding; official website logo placement; hackathon platform branding; social media campaign visibility; presenting sponsor recognition; dedicated sponsor spotlight; participant email recognition; opt-in participant talent pool; sponsor recruitment booth; technical workshop or masterclass; sponsor mentor or judge opportunity; sponsor-specific challenge track; sponsor product demo or showcase; finalist team networking.",
          "The deck does not confirm which benefits are included at each tier. Tier-by-tier allocation is not represented as final on this site.",
        ],
      },
      {
        title: "Operational readiness",
        body: [
          "The sponsor deck states that required documentation, lab permissions and all-night access, official permissions and campus support, logistics and facilities, and safety, supervision, and participant support are arranged.",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "PARTICIPANT INFORMATION",
    title: "The essentials, at a glance.",
    intro:
      "HackVista 1.0 takes place on 22–23 January 2027. Registration is free through the temporary Google Form linked on the Register page; prize amounts are still to be announced.",
    sections: [
      {
        title: "When and where is HackVista?",
        body: [
          "22–23 January 2027 at SRMIST, Delhi-NCR Campus, Ghaziabad, Uttar Pradesh.",
        ],
      },
      {
        title: "Who can join?",
        body: [
          "Undergraduate B.Tech students in their 1st–3rd year.",
        ],
      },
      {
        title: "What is the team size?",
        body: ["Teams should have 2–4 members."],
      },
      {
        title: "What is the registration fee?",
        body: ["Registration is free."],
      },
      {
        title: "How many participants are expected?",
        body: ["240 participants are expected."],
      },
      {
        title: "What are the tracks?",
        body: [
          "AI & Machine Learning, Web3 & Blockchain, Sustainability Tech, and Open Innovation.",
        ],
      },
      {
        title: "How do I register?",
        body: [
          "Use the temporary Google Form linked on the Register page. It currently displays placeholder content, so confirm it has been finalized for HackVista 1.0 before submitting personal details.",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "GET IN TOUCH · GEEK ROOM SRMIST",
    title: "Let’s build something extraordinary together.",
    intro:
      "Organised by Geek Room at SRMIST Delhi-NCR. Contact the organising team for event, participation, or sponsorship enquiries.",
    sections: [
      {
        title: "President",
        body: ["Shrestha Chatterjee"],
        links: [{ label: "+91 98311 20884", href: "tel:+919831120884" }],
      },
      {
        title: "Vice President",
        body: ["Arush Anand Singh"],
        links: [{ label: "+91 92365 55905", href: "tel:+919236555905" }],
      },
      {
        title: "Secretary",
        body: ["Pradeepto Pal"],
        links: [{ label: "+91 96675 81819", href: "tel:+919667581819" }],
      },
      {
        title: "Email",
        body: [],
        links: [
          {
            label: "contact@geekroom-srmist.co.in",
            href: "mailto:contact@geekroom-srmist.co.in",
          },
        ],
      },
      {
        title: "Instagram",
        body: [],
        links: [
          {
            label: "@geekroom_srmist_ghz",
            href: "https://www.instagram.com/geekroom_srmist_ghz/",
            external: true,
          },
        ],
      },
    ],
  },
  logistics: {
    eyebrow: "SRMIST DELHI-NCR · GHAZIABAD",
    title: "Campus-hosted, with all-night lab access.",
    intro:
      "HackVista is an in-person event on 22–23 January 2027 at SRMIST, Delhi-NCR Campus, Ghaziabad, Uttar Pradesh. The full street address and travel instructions have not been provided.",
    sections: [
      {
        title: "On-campus readiness",
        body: [
          "The sponsor deck states that lab permissions and all-night access are secured, official permissions and campus support are confirmed, and logistics, facilities, safety, supervision, and participant support are arranged.",
        ],
      },
      {
        title: "Before you travel",
        body: [
          "Confirm campus entry instructions, accessible route, transport options, food arrangements, and event-day contact with the organisers.",
        ],
      },
    ],
  },
  "code-of-conduct": {
    eyebrow: "PARTICIPANT EXPECTATIONS",
    title: "Build with respect.",
    intro:
      "The sponsor deck does not provide a code of conduct. Ask the organizers for the official policy and reporting contact before registration opens.",
    sections: [
      {
        title: "Before the event",
        body: [
          "Publish the organizer-approved participation rules, behavior expectations, reporting route, and response process here.",
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "YOUR INFORMATION",
    title: "Registration privacy details are still needed.",
    intro:
      "This website does not collect registration submissions. The temporary link opens Google Forms, which handles responses outside this site under its own policies. An organizer-approved notice describing data use, access, and retention is still needed.",
    sections: [
      {
        title: "Before registration goes live",
        body: [
          "Add an approved privacy notice that explains what participant data is collected, why it is needed, who can access it, which services process it, and how long it is retained.",
        ],
      },
    ],
  },
};

export const infoSlugs = Object.keys(infoPages);
