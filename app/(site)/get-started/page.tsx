import type { Metadata } from "next";
import Faq, { type FaqItem } from "@/components/Faq";
import InterestForm from "@/components/InterestForm";
import SitePage, { PageHero } from "@/components/SitePage";
import { Arrow, delay } from "@/components/icons";

export const metadata: Metadata = {
  title: "Get VenCare – How it works for your restaurant",
  description: "From first call to protected: prescription, training, install, records and reporting, handled.",
  alternates: { canonical: "/get-started" },
  openGraph: { title: "Get VenCare – How it works for your restaurant", description: "From first call to protected: prescription, training, install, records and reporting, handled.", url: "/get-started" },
};

const steps = [
  { t: "Free consultation.", d: "We learn about your restaurant: locations, layout, staff size and any past allergy incidents. You’ll know in one call whether VenCare fits." },
  { t: "Site walk-through and quote.", d: "We pick the best spot for each station, visible from the floor and near the kitchen pass. You get a written quote. Pricing depends on station count and locations." },
  { t: "Prescription and paperwork.", d: "A licensed prescriber issues the prescription for your business. We prepare your operations plan, the document California requires on site." },
  { t: "Staff training and certification.", d: "Your team takes state-approved training, including CPR and AED. We arrange certification for at least one employee per shift, and track every renewal date." },
  { t: "Installation.", d: "We mount the station, stock it with adult and child auto-injectors, and post the signage. Your restaurant gets the VenCare Ready window and menu mark." },
  { t: "Ongoing readiness.", d: "Your portal shows station status, expiry dates and who’s trained. We check every station on a schedule and swap pens before they expire, at no extra cost." },
  { t: "If a pen is ever used.", d: "Staff use it, call 911, then log it in the portal with a short form. We file the state report within 30 days and replace the pen at no cost." },
];

const included = [
  "Wall-mounted station with adult and child auto-injectors",
  "Prescription through a licensed prescriber",
  "Written operations plan, kept current",
  "State-approved staff training and certification tracking",
  "Installation and signage",
  "Expiry tracking and automatic pen replacement",
  "Free replacement after any use",
  "Incident logging and state reporting",
  "Online readiness portal with exportable records",
  "VenCare Ready window and menu mark",
];

const faqs: FaqItem[] = [
  { q: "How long does setup take?", a: "Most restaurants go from first call to installed in a few weeks. Timing depends mostly on staff training dates." },
  { q: "Do all my staff need to be certified?", a: "California requires at least one certified person. We recommend at least one per shift, so someone trained is always on the floor." },
  { q: "What if staff turn over?", a: "New hires take awareness training in the portal, and we schedule state certification when you need more certified staff. We alert you if a shift falls below its certified headcount." },
  { q: "Does VenCare replace calling 911?", a: "No. Always call 911. VenCare covers the minutes before EMS arrives." },
];

export default function GetStarted() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Get VenCare"
        title={<>From first call to protected, <em>we do the work.</em></>}
        sub="Here’s exactly what happens when your restaurant joins VenCare. You make one decision. We handle the prescription, training, install, records and reporting."
        proto
      >
        <a className="btn btn-primary" href="#join">
          Book a free consultation <Arrow />
        </a>
      </PageHero>

      <section className="section steps-sec" aria-labelledby="steps-h">
        <div className="wrap steps-grid">
          <div className="head reveal steps-head">
            <span className="eyebrow">The 7 steps</span>
            <h2 id="steps-h">What happens <em>after you say yes.</em></h2>
            <p>Modeled on venue programs that already run in the UK and New York, rebuilt for California law.</p>
          </div>
          <ol className="timeline">
            {steps.map((s, i) => (
              <li className="reveal" style={delay(0.04)} key={s.t}>
                <span className="tl-n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.t.replace(/\.$/, "")}
                  </h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section incl-sec" aria-labelledby="incl-h">
        <div className="wrap">
          <div className="head center reveal">
            <span className="eyebrow">What&apos;s included</span>
            <h2 id="incl-h">One subscription. <em>Everything covered.</em></h2>
          </div>
          <ul className="checklist reveal">
            {included.map((i) => (
              <li key={i}>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E3F5EC" /><path d="M7 12.4l3.2 3.2 6.6-7" stroke="#178A5B" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {i}
              </li>
            ))}
          </ul>
          <p className="price-line reveal">
            <a href="#join">Contact us for pricing</a>. Multi-location and insurer pilot programs available.
          </p>
        </div>
      </section>

      <Faq id="faq" items={faqs} title={<>Before you <em>sign up.</em></>} />
      <InterestForm />
    </SitePage>
  );
}
