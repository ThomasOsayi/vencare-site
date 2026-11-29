import type { ReactNode } from "react";
import { AudienceProvider } from "./AudienceContext";
import Header from "./Header";
import RevealObserver from "./RevealObserver";
import { Footer } from "./Sections";

/** Shared chrome for the inner pages: header, footer and scroll reveals. */
export default function SitePage({ children }: { children: ReactNode }) {
  return (
    <AudienceProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <RevealObserver />
    </AudienceProvider>
  );
}

export function ProtoTag({ className = "" }: { className?: string }) {
  return <span className={`proto-tag ${className}`.trim()}>Prototype preview</span>;
}

export function PageHero({ eyebrow, title, sub, children, proto }: { eyebrow: string; title: ReactNode; sub: ReactNode; children?: ReactNode; proto?: boolean }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="page-hero-inner">
          <span className="eyebrow reveal">{eyebrow}</span>
          <h1 className="reveal">
            {title}
            {proto && <ProtoTag className="h1-tag" />}
          </h1>
          <p className="page-sub reveal">{sub}</p>
          {children && <div className="ctas reveal">{children}</div>}
        </div>
      </div>
    </section>
  );
}
