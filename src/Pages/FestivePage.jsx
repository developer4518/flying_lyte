import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Gift, Snowflake, Sparkles, TreePine } from "lucide-react";
import SEO from "../components/SEO";
import TestimonialsSection from "./TestimonialsSection";
import FestiveMoments from "../components/seasonal/FestiveMoments";
import PackageCard from "../modules/packages/PackageCard";
import MobileCardDeck from "../components/common/MobileCardDeck";
import { fetchFestivePackages, isFestivePackage } from "../modules/packages/festivePackages";
import { publicApi } from "../services/api";
import "./FestivePage.css";

function Snowfall() {
  return <div className="fl-festive__snow" aria-hidden="true">{Array.from({ length: 46 }, (_, i) =>
    <span key={i} style={{ "--left": `${(i * 37.7) % 100}%`, "--duration": `${10 + (i % 9)}s`, "--delay": `${-(i * 1.7)}s`, "--size": `${3 + (i % 5)}px`, "--drift": `${(i % 2 ? 1 : -1) * (24 + i)}px` }} />
  )}</div>;
}

function FestiveBanner() {
  return <section className="fl-festive__posters" aria-label="Christmas and New Year holidays">
    <a className="fl-festive__artwork-link" href="#festive-packages" aria-label="Explore Christmas and New Year holiday packages">
      <img className="fl-festive__artwork-image" src="/images/festive/christmas-new-year-banner.png" width="2172" height="724" alt="FlyingLyte Xmas and New Year trips and getaways: a Santa mascot with a sack of Himalayan landmarks in a snowy mountain scene. Make this season a journey." fetchPriority="high" />
      <span className="fl-festive__artwork-cta">Explore festive packages</span>
    </a>
  </section>;
}

export default function FestivePage() {
  const [celebration, setCelebration] = useState("all");
  const { data: packages = [], isPending, isError, refetch } = useQuery({
    queryKey: ["festive-packages"],
    queryFn: ({ signal }) => fetchFestivePackages((url, config) => publicApi.get(url, {
      ...config, ...(import.meta.env.DEV ? { baseURL: "" } : {}),
    }), signal),
    staleTime: 0,
  });
  const visiblePackages = packages.filter(pkg => isFestivePackage(pkg, celebration));

  return <div className="fl-festive" data-fl-theme="model2">
    <SEO title="Christmas & New Year Holiday Packages" description="Explore FlyingLyte’s Christmas and New Year holiday packages. Find your festive escape and discover trip details, stays and itineraries." canonical="https://www.flyinglyte.com/christmas-new-year" />
    <h1 className="sr-only">Christmas &amp; New Year Holiday Packages</h1>
    <Snowfall />
    <div className="fl-festive__wrap">
      <div className="fl-festive__welcome"><span><TreePine size={16} /> Christmas cheer. New Year adventures.</span><span>Let the holiday magic begin <Sparkles size={15} /></span></div>
      <FestiveBanner />
      <div className="fl-festive__notes">
        <div><Snowflake /><span>Winter wonder<small>Find your festive escape</small></span></div>
        <div><Gift /><span>Memories to keep<small>Make time for your people</small></span></div>
        <div><Sparkles /><span>A fresh beginning<small>Welcome the year somewhere new</small></span></div>
      </div>
      <section id="festive-packages" className="fl-festive__collection" aria-labelledby="festive-heading">
        <header className="fl-festive__collection-heading"><div><p className="fl-festive__eyebrow">THE HOLIDAY EDIT</p><h2 id="festive-heading">Your festive escape,<br /><em>wrapped up beautifully.</em></h2></div><p>From Christmas celebrations to New Year adventures, explore the trips available for this festive season.</p></header>
        <div className="fl-festive__toolbar">
          <div className="fl-festive__filters" role="group" aria-label="Filter packages by celebration">{[["all", "All festive trips"], ["christmas", "Christmas"], ["new-year", "New Year"]].map(([value, label]) => <button key={value} type="button" aria-pressed={celebration === value} onClick={() => setCelebration(value)}>{label}</button>)}</div>
          <p role="status" aria-live="polite">{isPending ? "Finding your festive escapes…" : isError ? "Packages unavailable" : `${visiblePackages.length} ${visiblePackages.length === 1 ? "holiday" : "holidays"} to explore`}</p>
        </div>
        {isPending ? <div className="fl-festive__grid" aria-hidden="true">{[0, 1, 2, 3].map(i => <div key={i} className="fl-festive__skeleton" />)}</div>
          : isError ? <div className="fl-festive__empty" role="alert"><Snowflake size={32} /><h3>We couldn’t load the festive trips.</h3><p>Please try again to see the latest available packages.</p><button type="button" onClick={() => refetch()}>Try again</button></div>
            : visiblePackages.length === 0 ? <div className="fl-festive__empty"><Gift size={32} /><h3>More holiday magic is on its way.</h3><p>No {celebration === "all" ? "festive" : celebration === "christmas" ? "Christmas" : "New Year"} packages are available right now. Please check back soon.</p></div>
              : <><p className="fl-mobile-swipe-hint">Swipe to explore <span aria-hidden="true">&rarr;</span></p><MobileCardDeck key={celebration} label="package" className="fl-festive__grid fl-editorial__grid">{visiblePackages.map(pkg => <div className="fl-festive__package" key={pkg.id ?? pkg.slug}><div className="fl-festive__package-ribbon"><Snowflake size={13} />{isFestivePackage(pkg, "christmas") && isFestivePackage(pkg, "new-year") ? "Christmas & New Year" : isFestivePackage(pkg, "christmas") ? "Christmas escape" : "New Year getaway"}</div><PackageCard pkg={pkg} /></div>)}</MobileCardDeck></>}
      </section>
      <div className="fl-festive__closing"><TreePine size={26} /><p>The best gifts aren’t things.<br /><em>They’re places, people & moments.</em></p><Snowflake size={26} /></div>
    </div>
    <FestiveMoments />
    <TestimonialsSection />
  </div>;
}
