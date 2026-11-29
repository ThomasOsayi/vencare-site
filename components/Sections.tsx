import Image from "next/image";
import { AudienceLink } from "./AudienceContext";
import { Arrow, Logo, NavyCheck, barWidth, delay } from "./icons";

export const CONTACT_EMAIL = "hello@vencarehealth.com";

const places = ["Restaurants", "Stadiums", "Campus dining", "Hotels", "Food halls", "Workplaces", "Event venues", "Schools"];

export function Places() {
  return (
    <div className="places" aria-label="Built for restaurants, stadiums, campus dining, hotels, food halls, workplaces, event venues and schools">
      <div className="places-inner">
        <span className="places-label">Built for</span>
        <div className="marquee">
          <div className="track" aria-hidden="true">
            {places.map((p) => (
              <span key={p}>{p}</span>
            ))}
            {/* Second copy only makes the scroll loop seamless; hidden when motion is reduced */}
            {places.map((p) => (
              <span key={`${p}-loop`} className="loop">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="section stats on-dark" aria-labelledby="gap-h">
      <div className="wrap stats-inner">
        <div className="head reveal">
          <span className="eyebrow">Why now</span>
          <h2 id="gap-h">
            Reactions happen in public. <em>Epinephrine usually doesn&apos;t.</em>
          </h2>
        </div>
        <div className="stat-grid">
          <div className="stat reveal">
            <span className="k">Food allergy</span>
            <span className="v" data-count="33" data-suffix="M+">33M+</span>
            <p>Americans live with a food allergy.</p>
          </div>
          <div className="stat reveal" style={delay(0.1)}>
            <span className="k">Every</span>
            <span className="v" data-count="10" data-suffix=" sec">10 sec</span>
            <p>someone in the U.S. is sent to the ER for a food allergy reaction.</p>
          </div>
          <div className="stat reveal" style={delay(0.2)}>
            <span className="k">Only</span>
            <span className="v">7–21%</span>
            <p>of college students with food allergy consistently carry their epinephrine.</p>
          </div>
        </div>
        <div className="gap-line reveal">
          <h3>When a guest&apos;s pen is at home, the only option is waiting for EMS. VenCare puts a second line of defense on the wall.</h3>
          <p className="src">Sources: FARE (Food Allergy Research &amp; Education) and peer-reviewed research.</p>
        </div>
        <div className="proof-strip reveal">
          <span className="ps-k">Proof the model works</span>
          <p>Venue epinephrine stations already work. In the UK, Kitt Medical supplies more than 5,000 venues. In the U.S., allergy nonprofits are now placing stations in restaurants. VenCare brings the model to California, built around compliance and liability protection.</p>
        </div>
      </div>
    </section>
  );
}

export function Subscription() {
  return (
    <section className="section" aria-labelledby="sub-h">
      <div className="wrap">
        <div className="head center reveal">
          <span className="eyebrow">One subscription</span>
          <h2 id="sub-h">Everything it takes to stay ready.</h2>
          <p>No equipment to buy and no expiration dates to chase. We run the program; your team just knows where the station is.</p>
        </div>
        <div className="sub-grid">
          <div className="tile t-a reveal">
            <div className="copy">
              <div className="ico">
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><rect x="4" y="2" width="14" height="18" rx="3" stroke="#FFC928" strokeWidth="1.8" fill="none" /><path d="M11 6v6M8 9h6" stroke="#FFC928" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </div>
              <h3>The station</h3>
              <p>Wall-mounted, high-visibility, and stocked with adult and child epinephrine auto-injectors plus step-by-step guidance. Installation and signage included.</p>
            </div>
            <Image src="/assets/staff-mounting.webp" alt="A staff member opening a VenCare station mounted on a restaurant wall" width={960} height={1200} sizes="(max-width: 760px) 100vw, 300px" />
          </div>
          <div className="tile t-b reveal" style={delay(0.08)}>
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><rect x="3" y="4" width="16" height="15" rx="2.5" stroke="#C43D0A" strokeWidth="1.8" fill="none" /><path d="M3 9h16M7.5 2v4M14.5 2v4" stroke="#C43D0A" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </div>
            <h3>Expiry tracking and restock</h3>
            <p>We track every dose and swap it out before it expires, or after it&apos;s used. No surprises, no extra bills.</p>
            <div className="mini-cal" aria-hidden="true">
              <span className="ok">Jan</span><span className="ok">Feb</span><span>Mar</span><span className="x">Apr</span><span>May</span><span className="ok">Jun</span>
            </div>
          </div>
          <div className="tile t-c reveal">
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="7.5" r="3.8" stroke="#C43D0A" strokeWidth="1.8" fill="none" /><path d="M3.5 19c1.1-3.6 4-5.6 7.5-5.6s6.4 2 7.5 5.6" stroke="#C43D0A" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
            </div>
            <h3>Staff training</h3>
            <p>Short, practical training on recognizing anaphylaxis and using the station, with completion tracked per location.</p>
            <div className="train" aria-hidden="true">
              <div className="train-row"><span className="av" style={{ background: "#0B2345" }}>MR</span><div className="bar"><i style={barWidth(100)} /></div></div>
              <div className="train-row"><span className="av" style={{ background: "#C43D0A" }}>JL</span><div className="bar"><i style={barWidth(100)} /></div></div>
              <div className="train-row"><span className="av" style={{ background: "#178A5B" }}>AS</span><div className="bar"><i className="o" style={barWidth(55)} /></div></div>
            </div>
          </div>
          <div className="tile t-d reveal" style={delay(0.08)}>
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 18V11M11 18V4M18 18v-6" stroke="#C43D0A" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
            <h3>Readiness records</h3>
            <p>Station checks, training completion, and incident logs in one place. A documented preparedness story for your team, your landlord, and your insurer.</p>
            <a href="/portal" style={{ fontWeight: 600, fontSize: 15, marginTop: "auto" }}>Preview the dashboard &rarr;</a>
          </div>
        </div>
        <div className="included reveal">
          <span>Installation</span><span>Signage</span><span>Adult and child doses</span><span>Regular checks</span><span>Replacement after use</span><a className="price-cta" href="#join">Contact us for pricing <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

const stations = [
  { loc: "Main dining room", ready: true, exp: "Jun 2027", trained: "18/20" },
  { loc: "Patio bar", ready: true, exp: "Mar 2027", trained: "9/10" },
  { loc: "Downtown location", ready: false, exp: "Feb 2027", trained: "14/15" },
  { loc: "Event hall", ready: true, exp: "Aug 2027", trained: "12/13" },
];

export function Dashboard() {
  return (
    <section id="dashboard" className="section dash-sec">
      <div className="wrap dash-grid">
        <div className="dash-copy reveal">
          <span className="eyebrow">Readiness tracking</span>
          <h2>
            Know every station is ready, <em>at a glance.</em>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 18 }}>One view for operators with one location or fifty.</p>
          <ul>
            <li><NavyCheck /><span><b>Station status</b> for every location, with alerts before anything expires.</span></li>
            <li><NavyCheck /><span><b>Training completion</b> per site, so you know who&apos;s ready on every shift.</span></li>
            <li><NavyCheck /><span><b>Exportable records</b> to share with risk managers and carriers.</span></li>
          </ul>
        </div>
        <div className="reveal dash-mock" style={delay(0.1)}>
          <span className="proto-tag">Prototype preview</span>
          <div className="app" role="img" aria-label="Illustrative preview of the VenCare readiness dashboard showing station status, expiry dates and training completion for four example locations">
            <div className="app-bar" aria-hidden="true"><i /><i /><i /><span>portal.vencarehealth.com</span></div>
            <div className="app-body" aria-hidden="true">
              <div className="app-head"><b>Your stations</b><span className="pill-s g">3 of 4 ready</span></div>
              <div className="kpis">
                <div className="kpi"><small>Stations</small><strong>4</strong></div>
                <div className="kpi"><small>Expiring in 60 days</small><strong>1</strong></div>
                <div className="kpi"><small>Staff trained</small><strong>91%</strong></div>
              </div>
              <table className="st">
                <thead><tr><th>Location</th><th>Status</th><th>Next expiry</th><th>Trained</th></tr></thead>
                <tbody>
                  {stations.map((s) => (
                    <tr key={s.loc}>
                      <td>{s.loc}</td>
                      <td>{s.ready ? <span className="pill-s g">Ready</span> : <span className="pill-s o">Restock scheduled</span>}</td>
                      <td>{s.exp}</td>
                      <td>{s.trained}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="preview-note">Illustrative preview. Readiness tracking is in development. <a href="/portal">Open the portal preview &rarr;</a></p>
        </div>
      </div>
    </section>
  );
}

export function ReadyMark() {
  return (
    <section className="section ready" aria-labelledby="ready-h">
      <div className="wrap ready-grid">
        <div className="decal-wrap reveal">
          <Image src="/assets/server-table.webp" alt="A server setting a table in a busy restaurant" width={1024} height={1024} sizes="(max-width: 1040px) 100vw, 560px" />
          <div className="decal" aria-hidden="true">
            <span className="ring" />
            <small>Emergency epinephrine</small>
            <b>VenCare<br />Ready</b>
            <small>on site</small>
          </div>
        </div>
        <div className="ready-copy reveal" style={delay(0.1)}>
          <span className="eyebrow">VenCare Ready</span>
          <h2 id="ready-h">
            A sign guests with allergies <em>look for.</em>
          </h2>
          <p>Every VenCare venue gets a window and menu mark that tells guests help is on the wall. For families managing food allergies, that&apos;s a reason to pick your place.</p>
          <div className="two">
            <div><b>For venues</b><span>A visible signal of care that sets you apart on the block.</span></div>
            <div><b>For guests</b><span>Peace of mind before they even sit down.</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const compare = [
  ["Wait for EMS", "Epinephrine on site in minutes"],
  ["Hope a guest carries a pen", "A visible, stocked station"],
  ["Ad hoc staff reaction", "Printed steps and trained staff"],
  ["Expired or missing kits", "Tracked and auto-replaced"],
  ["No record of readiness", "Documented, exportable program"],
];

export function Insurers() {
  return (
    <section id="insurers" className="section insurers on-dark">
      <div className="wrap">
        <div className="ins-top">
          <div className="head reveal">
            <span className="eyebrow">For carriers, MGAs and brokers</span>
            <h2>
              Loss control, <em>not just another product.</em>
            </h2>
          </div>
          <p className="reveal" style={delay(0.1)}>
            Every VenCare station logs when epinephrine is used and what happened next. That gives carriers the claims data they need to treat allergy readiness as loss control.
          </p>
        </div>
        <div className="ins-grid">
          <div className="compare reveal" role="table" aria-label="Venue allergy response today and with VenCare">
            <div className="compare-row h" role="row"><div role="columnheader">Today</div><div role="columnheader">With VenCare</div></div>
            {compare.map(([a, b]) => (
              <div className="compare-row" role="row" key={a}><div role="cell">{a}</div><div role="cell">{b}</div></div>
            ))}
          </div>
          <div className="ins-cards">
            <div className="ins-card reveal">
              <div className="ico"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l7 2.5v6c0 4.2-3 7.4-7 8.5-4-1.1-7-4.3-7-8.5V4z" stroke="#FF5A1F" strokeWidth="1.8" fill="none" strokeLinejoin="round" /><path d="M7 10l2 2 4-4.5" stroke="#FF5A1F" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg></div>
              <div><h3>Public-safety infrastructure</h3><p>Think AED program, built for severe allergic reactions.</p></div>
            </div>
            <div className="ins-card reveal" style={delay(0.08)}>
              <div className="ico"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="2.5" width="14" height="15" rx="2.5" stroke="#FF5A1F" strokeWidth="1.8" fill="none" /><path d="M7 7h6M7 10.5h6M7 14h3" stroke="#FF5A1F" strokeWidth="1.8" strokeLinecap="round" /></svg></div>
              <div><h3>Records you can underwrite</h3><p>Station checks, training, and incidents documented per location.</p></div>
            </div>
            <div className="ins-card reveal" style={delay(0.16)}>
              <div className="ico"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="3" width="6" height="6" rx="1.5" stroke="#FF5A1F" strokeWidth="1.8" fill="none" /><rect x="11.5" y="3" width="6" height="6" rx="1.5" stroke="#FF5A1F" strokeWidth="1.8" fill="none" /><rect x="2.5" y="12" width="6" height="6" rx="1.5" stroke="#FF5A1F" strokeWidth="1.8" fill="none" /><rect x="11.5" y="12" width="6" height="6" rx="1.5" stroke="#FF5A1F" strokeWidth="1.8" fill="none" /></svg></div>
              <div><h3>Portfolio rollout</h3><p>Offer VenCare across a book of restaurant accounts as a value-add.</p></div>
            </div>
          </div>
        </div>
        <div className="ins-cta reveal">
          <p>Piloting with a group of restaurant accounts?</p>
          <AudienceLink audience="in" className="btn btn-primary">
            Talk to us about your book <Arrow />
          </AudienceLink>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <div className="about-img reveal">
          <Image src="/assets/dining-room.webp" alt="A warm, sunlit restaurant dining room" width={1024} height={1024} sizes="(max-width: 1040px) 100vw, 560px" />
          <div className="cap">More ready places. Brighter tomorrows.</div>
        </div>
        <div className="about-copy reveal" style={delay(0.1)}>
          <span className="eyebrow">Our story</span>
          <h2>
            Built around a <em>simple gap.</em>
          </h2>
          <p>VenCare exists to close the gap between allergic emergencies and immediate access to epinephrine in the places where people eat, work, study, travel, and gather.</p>
          <p>We believe emergency preparedness should be visible, accessible, and easy for organizations to manage.</p>
          <div className="founders">
            {[
              { i: "TF", n: "Tom Fathi" },
              { i: "CD", n: "Cila David" },
            ].map((f) => (
              <div className="founder" key={f.n}>
                <div className="fav" aria-hidden="true">{f.i}</div>
                <div><b>{f.n}</b><small>Co-founder</small></div>
              </div>
            ))}
          </div>
          <a className="contact-line" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final">
      <div className="wrap final-inner">
        <h2 className="reveal">
          Make your venue <em>VenCare Ready.</em>
        </h2>
        <AudienceLink audience="op" className="btn btn-navy reveal" style={delay(0.1)}>
          Get in touch <Arrow />
        </AudienceLink>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="about">
          <a className="logo" href="/" aria-label="VenCare home">
            <Logo light height={40} />
          </a>
          <span>Managed public-access emergency epinephrine preparedness for the places where people eat, work, study, and gather.</span>
          <a className="foot-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div className="links">
          <a href="/#how">How it works</a>
          <a href="/#protection">Protection</a>
          <a href="/get-started">Get VenCare</a>
          <a href="/compliance">Compliance</a>
          <a href="/portal">Portal preview</a>
          <a href="/#insurers">For insurers</a>
          <a href="/#about">About</a>
          <a href="/#faq">FAQ</a>
          <a href="/#join">Contact</a>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>
          &copy; 2026 VenCare. VenCare is an early-stage company. Station and portal screens shown are prototype previews. Nothing on this site is medical or legal advice. In an emergency, always call 911.
        </span>
        <a className="team-login" href="/admin" rel="nofollow">
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" fill="none" /><path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
          Team login
        </a>
      </div>
    </footer>
  );
}

const lawCols = [
  {
    t: "A prescription",
    law: "A licensed provider must prescribe the auto-injectors to your business.",
    us: "We arrange the prescription through a licensed prescriber.",
  },
  {
    t: "A certified employee",
    law: "At least one employee must hold a state epinephrine certification, renewed at least every two years.",
    us: "We arrange state-approved training and track every renewal date.",
  },
  {
    t: "Records & reporting",
    law: "An operations plan on site, inspection for expiry, and a report to the state within 30 days of every use.",
    us: "We write your operations plan, swap pens before they expire, and file the report for you.",
  },
];

export function Protection() {
  return (
    <section id="protection" className="section protection" aria-labelledby="prot-h">
      <div className="wrap">
        <div className="head reveal">
          <span className="eyebrow">Why restaurants say no</span>
          <h2 id="prot-h">
            The real barrier isn&apos;t the epinephrine. <em>It&apos;s the liability.</em>
          </h2>
          <p>
            72% of restaurant operators we surveyed named liability as their #1 concern about stocking epinephrine. California already has an answer. When a business follows the state&apos;s rules, Good Samaritan protections shield the business and its trained staff from civil liability. The rules are just hard to keep up with alone.
          </p>
        </div>
        <div className="law-grid">
          {lawCols.map((c, i) => (
            <div className="law-col reveal" style={delay(i * 0.08)} key={c.t}>
              <h3>{c.t}</h3>
              <div className="law-req">
                <small>The law requires</small>
                <p>{c.law}</p>
              </div>
              <div className="law-us">
                <small>VenCare handles</small>
                <p>{c.us}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="prot-band reveal">
          <p>Comply, and California&apos;s Good Samaritan protections shield your restaurant and staff. We make sure you comply.</p>
          <a className="btn btn-primary" href="/compliance">
            See how compliance works <Arrow />
          </a>
        </div>
        <p className="legal-note reveal">California Health &amp; Safety Code §1797.197a; Civil Code §1714.23. This is general information, not legal advice.</p>
      </div>
    </section>
  );
}

const journey = [
  { v: "250", l: "people with food allergies surveyed" },
  { v: "18", l: "restaurant operators surveyed" },
  { v: "72%", l: "of restaurants named liability their #1 concern" },
  { v: "1", l: "working station prototype" },
];

export function Progress() {
  return (
    <section id="progress" className="section progress-sec" aria-labelledby="prog-h">
      <div className="wrap">
        <div className="head center reveal">
          <span className="eyebrow">Our journey so far</span>
          <h2 id="prog-h">
            Getting it right <em>before we scale.</em>
          </h2>
        </div>
        <div className="journey">
          {journey.map((j, i) => (
            <div className="j-tile reveal" style={delay(i * 0.08)} key={j.l}>
              <b>{j.v}</b>
              <span>{j.l}</span>
            </div>
          ))}
        </div>
        <p className="journey-note reveal">Built during the LMU Incubator, with guidance from insurtech founders, legal counsel and allergy foundation partners.</p>
      </div>
    </section>
  );
}
