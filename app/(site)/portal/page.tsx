import type { Metadata } from "next";
import PortalPreview from "@/components/PortalPreview";
import SitePage, { PageHero } from "@/components/SitePage";

export const metadata: Metadata = {
  title: "Portal preview – VenCare",
  description: "See the VenCare readiness portal: stations, staff certifications, records and incident reports.",
  alternates: { canonical: "/portal" },
  openGraph: { title: "Portal preview – VenCare", description: "See the VenCare readiness portal: stations, staff certifications, records and incident reports.", url: "/portal" },
};

export default function Portal() {
  return (
    <SitePage>
      <div className="proto-banner" role="note">
        <div className="wrap">Prototype preview with sample data. The VenCare portal is in development.</div>
      </div>
      <PageHero
        eyebrow="Portal preview"
        title={<>Your whole program, <em>in one place.</em></>}
        sub="Station status, staff certifications, records and incident reports, always ready for an inspector or your insurer."
      />
      <section className="portal-sec" aria-label="Clickable portal preview">
        <div className="wrap">
          <p className="pp-hint">Click through the tabs. Everything below is sample data for a restaurant called Sample Bistro.</p>
          <PortalPreview />
        </div>
      </section>
      <section className="section ins-view on-dark" aria-labelledby="iv-h">
        <div className="wrap iv-grid">
          <div className="head">
            <span className="eyebrow">Insurer view</span>
            <h2 id="iv-h">What your insurer sees, <em>if you choose to share.</em></h2>
            <p>Carriers see readiness across every location they cover: stations in date, certified staff on shift, and every use and its outcome. That’s the claims data that turns allergy readiness into loss control.</p>
          </div>
          <div className="iv-tiles">
            {[
              ["Locations covered", "24"],
              ["Stations ready", "98%"],
              ["Uses this year", "2", "both transported, no claims"],
            ].map(([l, v, s]) => (
              <div className="iv-tile" key={l}>
                <span className="iv-tag">Sample data</span>
                <small>{l}</small>
                <b>{v}</b>
                {s && <span>{s}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
