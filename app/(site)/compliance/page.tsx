import type { Metadata } from "next";
import SitePage, { PageHero } from "@/components/SitePage";
import { Arrow, delay } from "@/components/icons";

export const metadata: Metadata = {
  title: "Compliance – VenCare",
  description: "What California requires to stock epinephrine, and how VenCare handles every step.",
  alternates: { canonical: "/compliance" },
  openGraph: { title: "Compliance – VenCare", description: "What California requires to stock epinephrine, and how VenCare handles every step.", url: "/compliance" },
};

const rows = [
  { r: "Prescription", m: "A licensed provider prescribes auto-injectors to your business, based on proof you have a certified employee.", w: "VenCare, through a licensed prescriber" },
  { r: "Certified staff", m: "At least one employee completes state-approved epinephrine training, plus CPR and AED, and holds a state certification card. It must be renewed at least every two years.", w: "VenCare arranges training and tracks renewals. Your staff attend." },
  { r: "Operations plan", m: "A written plan kept on site: the prescriber’s contact, where the pens are stored, who is trained, how expiry is checked, and how pens are replaced and disposed of.", w: "VenCare writes it and keeps it current" },
  { r: "Storage", m: "Pens stored as the manufacturer directs, in a known, accessible place.", w: "VenCare’s wall station" },
  { r: "Expiry checks and replacement", m: "Pens inspected for expiration and replaced, with used or expired pens disposed of in a sharps container.", w: "VenCare, on a set schedule" },
  { r: "Records", m: "Records of when each pen was received, used and disposed of.", w: "VenCare keeps them for five years, matching state guidance" },
  { r: "Report every use", m: "A report to the California EMS Authority within 30 days of each use.", w: "VenCare files it. You log the use in the portal." },
];

const P = "#C43D0A";
const file = [
  { t: "Operations plan", d: "current version, signed and dated", i: <path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" /> },
  { t: "Prescription on file", d: "prescriber and quantity", i: <path d="M5 4h7a4 4 0 010 8H5z M5 12v8 M10 12l7 8 M17 13l-6 7" /> },
  { t: "Staff certifications", d: "names, card dates, renewal alerts", i: <path d="M3 6h18v12H3z M7 10.5a2 2 0 104 0 2 2 0 00-4 0 M6 15.5c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4 M14 10h4 M14 13.5h3" /> },
  { t: "Inspection log", d: "every station check, with date and result", i: <path d="M8 4h8v3H8z M6 5.5H4.5V21h15V5.5H18 M8 13l2.5 2.5L16 10" /> },
  { t: "Pen history", d: "received, used, replaced and disposed", i: <path d="M12 3a9 9 0 109 9 M12 7v5l3 2 M17 3h4v4" /> },
  { t: "Incident reports", d: "every use, and the state filing confirmation", i: <path d="M12 3l9.5 17h-19z M12 10v4.5 M12 17.5v.3" /> },
];

export default function Compliance() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Compliance"
        title={<>California lets restaurants stock epinephrine. <em>We make sure you do it right.</em></>}
        sub="Under Health & Safety Code §1797.197a, any business can keep epinephrine auto-injectors on site for emergencies. Meet the state’s requirements and Good Samaritan protections apply. Miss one, and they may not. VenCare handles every requirement for you."
      />

      <section className="section req-sec" aria-labelledby="req-h">
        <div className="wrap">
          <div className="head reveal">
            <span className="eyebrow">Requirement by requirement</span>
            <h2 id="req-h">What the law requires, <em>and who does it.</em></h2>
          </div>
          <div className="req-table reveal" role="table" aria-label="California requirements for stocking epinephrine and who handles each">
            <div className="req-row req-h" role="row">
              <span role="columnheader">Requirement</span>
              <span role="columnheader">What it means</span>
              <span role="columnheader">Who handles it</span>
            </div>
            {rows.map((r) => (
              <div className="req-row" role="row" key={r.r}>
                <span className="req-name" role="cell">{r.r}</span>
                <span className="req-mean" role="cell">{r.m}</span>
                <span className="req-who" role="cell">
                  <span className="vc-pill">VenCare</span>
                  {r.w}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section file-sec" aria-labelledby="file-h">
        <div className="wrap">
          <div className="head center reveal">
            <span className="eyebrow">Your compliance file</span>
            <h2 id="file-h">Everything an inspector or insurer could ask for, <em>in one place.</em></h2>
          </div>
          <div className="file-grid">
            {file.map((f, i) => (
              <div className="file-card reveal" style={delay((i % 3) * 0.06)} key={f.t}>
                <span className="ico" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={P} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{f.i}</svg>
                </span>
                <div>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="file-note reveal">Download the whole file as a PDF from your <a href="/portal">portal</a> at any time.</p>
        </div>
      </section>

      <section className="lp-band on-dark" aria-labelledby="lp-h">
        <div className="wrap lp-inner reveal">
          <h2 id="lp-h">Comply, and <em>you&apos;re protected.</em></h2>
          <p>California’s Good Samaritan law (Civil Code §1714.23) protects a business and its trained staff from civil liability when they use epinephrine in good faith during an emergency, as long as the business has met the state’s requirements. VenCare exists to keep you meeting them, every day.</p>
          <a className="btn btn-primary" href="/get-started#join">
            Talk to us about your restaurant <Arrow />
          </a>
        </div>
      </section>

      <section className="sources-sec">
        <div className="wrap">
          <p className="sources">
            <b>Sources:</b> California Health &amp; Safety Code §1797.197a; Business &amp; Professions Code §4119.4; Civil Code §1714.23;{" "}
            <a href="https://emsa.ca.gov/epinephrine_auto_injector" target="_blank" rel="noopener noreferrer">California Emergency Medical Services Authority (EMSA)</a>.
          </p>
          <p className="disclaimer">This page is general information about California law, not legal advice. Requirements can change. VenCare works with legal counsel to keep its program current.</p>
        </div>
      </section>
    </SitePage>
  );
}
