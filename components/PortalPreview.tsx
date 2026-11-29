"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";

type Tab = "overview" | "stations" | "staff" | "records" | "report" | "account";

const ic = (d: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);

const TABS: { id: Tab; label: string; icon: ReactNode }[] = [
  { id: "overview", label: "Overview", icon: ic(<path d="M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z" />) },
  { id: "stations", label: "Stations", icon: ic(<path d="M6 3h12v18H6z M10 8h4 M12 6v4 M9 15h6" />) },
  { id: "staff", label: "Staff & training", icon: ic(<path d="M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z M2.5 20c.8-3.4 3.3-5.3 6.5-5.3s5.7 1.9 6.5 5.3 M16 4.5a3.5 3.5 0 010 6.6 M18 14.8c1.9.7 3.1 2.4 3.5 5.2" />) },
  { id: "records", label: "Records", icon: ic(<path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" />) },
  { id: "report", label: "Report a use", icon: ic(<path d="M12 3l9.5 17h-19z M12 10v4.5 M12 17.5v.3" />) },
  { id: "account", label: "Account", icon: ic(<path d="M12 3a9 9 0 100 18 9 9 0 000-18z M12 8v4 M12 16h.01" />) },
];

const STATIONS = [
  { id: "ST-001", loc: "Main dining room", exp: "Aug 2027" },
  { id: "ST-002", loc: "Patio bar", exp: "Mar 2027" },
  { id: "ST-003", loc: "Kitchen pass", exp: "Jun 2027" },
];

const STAFF = [
  { n: "Maria R.", role: "General manager", shift: "Day", st: "Certified", exp: "Jan 2028", warn: false },
  { n: "James L.", role: "Server lead", shift: "Night", st: "Certified", exp: "Jan 2027 – renewal due", warn: true },
  { n: "Ana S.", role: "Bartender", shift: "Night", st: "Certified", exp: "Sep 2027", warn: false },
  { n: "Chris T.", role: "Line cook", shift: "Day", st: "Certified", exp: "Sep 2027", warn: false },
  { n: "Dev P.", role: "Server", shift: "Day", st: "Awareness training done", exp: "Not certified", warn: false },
];

const DOCS = [
  "Operations plan – v3, updated Nov 1, 2026",
  "Prescription on file",
  "Staff certification cards (4)",
  "Station inspection log – 12 checks",
  "Pen history – received, used, replaced, disposed",
  "Incident reports and state filing confirmations (0)",
];

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E3F5EC" /><path d="M7 12.4l3.2 3.2 6.6-7" stroke="#178A5B" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Down = () => ic(<path d="M12 4v11 M7 10.5l5 5 5-5 M5 20h14" />);

export default function PortalPreview() {
  const [tab, setTab] = useState<Tab>("overview");
  const [note, setNote] = useState<string | null>(null);
  const [share, setShare] = useState(true);
  const [sent, setSent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // Buttons that would act in the real portal just explain that this is a preview.
  const sample = (what: string) => {
    setNote(`${what} is part of the full portal. This preview uses sample data.`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(null), 2600);
  };

  const go = (t: Tab) => {
    setTab(t);
    if (t !== "report") setSent(false);
    if (window.matchMedia("(max-width: 860px)").matches) mainRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setSent(true);
  };

  return (
    <>
      <div className="pp" aria-label="VenCare portal preview with sample data">
        <aside className="pp-side">
          <div className="pp-venue">
            <span className="pp-venue-av" aria-hidden="true">SB</span>
            <div>
              <b>Sample Bistro</b>
              <small>3 stations · 1 location</small>
            </div>
          </div>
          <nav className="pp-tabs" aria-label="Portal sections" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} aria-controls="pp-panel" onClick={() => go(t.id)} className={t.id === "report" ? "pp-tab-report" : undefined}>
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="pp-main" id="pp-panel" role="tabpanel" ref={mainRef}>
          {tab === "overview" && (
            <div className="pp-view">
              <div className="pp-ready">
                <Check />
                <span>Sample Bistro is VenCare Ready ✓ – compliant as of today</span>
              </div>
              <div className="pp-tiles">
                {[
                  ["Stations ready", "3 of 3", "All stocked and in date"],
                  ["Certified staff", "4", "At least 1 on every shift"],
                  ["Next pen expiry", "Aug 2027", "Replacement auto-scheduled"],
                  ["Open tasks", "1", "Certification renewal due in 45 days"],
                ].map(([l, v, s]) => (
                  <div className="pp-tile" key={l}>
                    <small>{l}</small>
                    <b>{v}</b>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
              <div className="pp-card">
                <h3>Compliance checklist</h3>
                <ul className="pp-checks">
                  {["Prescription on file", "Operations plan current", "Certified staff on every shift", "Station checked this month", "No unreported uses"].map((c) => (
                    <li key={c}><Check />{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === "stations" && (
            <div className="pp-view">
              <div className="pp-head"><h3>Stations</h3><span className="pill-s g">3 of 3 ready</span></div>
              <div className="pp-table-wrap">
                <table className="pp-table">
                  <thead><tr><th>Station</th><th>Location</th><th>Status</th><th>Doses</th><th>Next expiry</th><th>Last check</th><th><span className="sr-only">Actions</span></th></tr></thead>
                  <tbody>
                    {STATIONS.map((s) => (
                      <tr key={s.id}>
                        <td data-l="Station"><b>{s.id}</b></td>
                        <td data-l="Location">{s.loc}</td>
                        <td data-l="Status"><span className="pill-s g">Ready</span></td>
                        <td data-l="Doses">2 adult, 2 child</td>
                        <td data-l="Next expiry">{s.exp}</td>
                        <td data-l="Last check">Nov 14, 2026</td>
                        <td className="pp-act"><button type="button" className="pp-btn" onClick={() => sample("Station history")}>View history</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "staff" && (
            <div className="pp-view">
              <div className="pp-head">
                <h3>Staff &amp; training</h3>
                <div className="pp-btns">
                  <button type="button" className="pp-btn" onClick={() => sample("Adding staff")}>Add staff member</button>
                  <button type="button" className="pp-btn primary" onClick={() => sample("Scheduling certification")}>Schedule certification</button>
                </div>
              </div>
              <div className="pp-table-wrap">
                <table className="pp-table">
                  <thead><tr><th>Name</th><th>Role</th><th>Shift</th><th>Status</th><th>Card expires</th></tr></thead>
                  <tbody>
                    {STAFF.map((p) => (
                      <tr key={p.n}>
                        <td data-l="Name"><b>{p.n}</b></td>
                        <td data-l="Role">{p.role}</td>
                        <td data-l="Shift">{p.shift}</td>
                        <td data-l="Status"><span className={`pill-s ${p.st === "Certified" ? "g" : "n"}`}>{p.st}</span></td>
                        <td data-l="Card expires" className={p.warn ? "pp-warn" : undefined}>{p.exp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="pp-note">Every staff member can take free awareness training here. State certification is scheduled through an approved provider.</p>
            </div>
          )}

          {tab === "records" && (
            <div className="pp-view">
              <div className="pp-head"><h3>Records</h3></div>
              <ul className="pp-docs">
                {DOCS.map((d) => (
                  <li key={d}>
                    <span className="pp-doc-ic" aria-hidden="true">{ic(<path d="M6 3h8l4 4v14H6z M14 3v4h4" />)}</span>
                    <span className="pp-doc-t">{d}</span>
                    <button type="button" className="pp-btn" onClick={() => sample("Downloading records")}><Down />Download</button>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-primary pp-big" onClick={() => sample("The full compliance file")}><Down />Download full compliance file (PDF)</button>
            </div>
          )}

          {tab === "report" && (
            <div className="pp-view">
              <div className="pp-alert" role="note">Call 911 first. Fill this in after the emergency.</div>
              {sent ? (
                <div className="pp-sent" role="status">
                  <Check />
                  <p>Thank you. VenCare will file the required state report within 30 days and replace the pen at no cost. We&apos;ll contact you within one business day.</p>
                  <button type="button" className="pp-btn" onClick={() => setSent(false)}>Back to the form</button>
                </div>
              ) : (
                <form className="pp-form" onSubmit={submit}>
                  <div className="pp-fields">
                    <label className="f">Date and time of use<input type="datetime-local" name="when" required /></label>
                    <label className="f">Station used
                      <select name="station" required defaultValue="">
                        <option value="" disabled>Select a station</option>
                        {STATIONS.map((s) => <option key={s.id}>{s.id}</option>)}
                      </select>
                    </label>
                    <fieldset className="f">
                      <legend>Dose used</legend>
                      <div className="pp-radios">
                        {["Adult", "Child"].map((d) => (
                          <label key={d} className="chip"><input type="radio" name="dose" value={d} required /><span>{d}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="f">Staff member who administered
                      <select name="staff" required defaultValue="">
                        <option value="" disabled>Select staff</option>
                        {STAFF.map((p) => <option key={p.n}>{p.n}</option>)}
                      </select>
                    </label>
                    <fieldset className="f">
                      <legend>Was 911 called?</legend>
                      <div className="pp-radios">
                        {["Yes", "No"].map((d) => (
                          <label key={d} className="chip"><input type="radio" name="called" value={d} required /><span>{d}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="f">Time called<input type="time" name="called_at" /></label>
                    <fieldset className="f full">
                      <legend>Symptoms observed</legend>
                      <div className="pp-radios">
                        {["Hives", "Swelling", "Trouble breathing", "Vomiting", "Dizziness", "Other"].map((d) => (
                          <label key={d} className="chip box"><input type="checkbox" name="symptoms" value={d} /><span>{d}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="f">Outcome
                      <select name="outcome" required defaultValue="">
                        <option value="" disabled>Select outcome</option>
                        <option>Transported by EMS</option>
                        <option>Released at scene</option>
                        <option>Unknown</option>
                      </select>
                    </label>
                    <label className="f"><span>Name of the person treated, if known <span className="opt">(optional)</span></span><input type="text" name="patient" /></label>
                    <label className="f full"><span>Notes <span className="opt">(optional)</span></span><textarea name="notes" /></label>
                  </div>
                  <button type="submit" className="btn btn-primary">Submit report</button>
                  <p className="pp-privacy">Reports are stored securely and shared only as the law requires.</p>
                </form>
              )}
            </div>
          )}

          {tab === "account" && (
            <div className="pp-view">
              <div className="pp-head"><h3>Account</h3></div>
              <dl className="pp-acct">
                <div><dt>Plan</dt><dd>VenCare subscription, 3 stations</dd></div>
                <div>
                  <dt>Billing contact and invoices</dt>
                  <dd>
                    <span>Sample Bistro, accounts payable</span>
                    <ul className="pp-inv">
                      {["November 2026", "October 2026", "September 2026"].map((m) => (
                        <li key={m}>Invoice, {m}<button type="button" className="pp-link" onClick={() => sample("Invoices")}>View</button></li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div><dt>Locations</dt><dd><span>1 location</span><button type="button" className="pp-btn" onClick={() => sample("Adding a location")}>Add a location</button></dd></div>
                <div>
                  <dt>Insurer sharing</dt>
                  <dd>
                    <label className="pp-toggle">
                      <input type="checkbox" role="switch" checked={share} onChange={(e) => setShare(e.target.checked)} />
                      <span className="pp-switch" aria-hidden="true" />
                      Share readiness records with my insurer
                    </label>
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <div className={`pp-toast${note ? " on" : ""}`} role="status" aria-live="polite">{note}</div>
        </div>
      </div>
    </>
  );
}
