import { useState } from "react";
import {
  ArrowDownRight, ArrowRight, Compass, Flag, Globe2,
  Menu, ShieldCheck, Trophy, Users, X, Ruler, School,
  CircleDot, Activity, Landmark, HeartPulse
} from "lucide-react";

const nav = [
  ["The sport", "#sport"], ["How to play", "#how-to-play"], ["The field", "#playing-area"],
  ["Development", "#development"], ["Governance", "#governance"], ["Resources", "#resources"]
];

const resources = [
  { title: "Sport concept & working rules", type: "Core sport document", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/README.md", description: "The consolidated sport concept, terminology, playing principles and working rules." },
  { title: "Playing capsule diagram", type: "Technical reference", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/playing-capsule.svg", description: "The field reference, with established dimensions and playing-area markings." },
  { title: "Playing kit & protective equipment", type: "Equipment design review draft", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/playing-kit-and-protective-equipment-specification.md", description: "The proposed SUFUball home and away kit, integrated protective trouser padding, recommended turf-grip shoes and permitted additional wear." },
  { title: "Zimbabwe establishment framework", type: "Institutional development draft", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/zimbabwe-national-establishment-and-launch-framework.md", description: "A proposed pathway for national development, participation and institutional establishment." },
  { title: "Governance framework", type: "Institutional development draft", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/governance-administration-framework.md", description: "The proposed international, regional, national and grassroots governance architecture." },
  { title: "Facilities and venue standards", type: "Technical development draft", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/national-facilities-playing-grounds-and-venue-development-standards.md", description: "Proposed site, survey, playing-ground, construction, inspection and venue requirements." },
  { title: "Outer Capsule geometry correction", type: "Confirmed geometry record", href: "https://github.com/bmat3337-web/Sufu/blob/website/sufuball-official-2026-12-05-r1/docs/sufuball/outer-capsule-geometry-correction.md", description: "The confirmed 148 m by 56 m Capsule geometry and its controlled-document reconciliation." },
];

function Mark() {
  return <a href="#top" className="brand" aria-label="SUFUball home"><span className="brand-mark"><span /></span><span>SUFU<span className="brand-light">ball</span></span></a>;
}

function CapsuleGraphic() {
  return <svg viewBox="0 0 640 440" role="img" aria-label="Illustration of the SUFUball Capsule playing field">
    <defs>
      <linearGradient id="fieldFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f1e7"/><stop offset="1" stopColor="#cbdcc9"/></linearGradient>
      <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#164c3b" opacity=".16"/></pattern>
    </defs>
    <g transform="translate(242.5 15)">
      <rect x="0" y="0" width="155" height="410" rx="77.5" fill="url(#fieldFill)" stroke="#173f32" strokeWidth="3"/>
      <rect x="0" y="0" width="155" height="410" rx="77.5" fill="url(#dots)"/>
      <line x1="0" y1="205" x2="155" y2="205" stroke="#b8863b" strokeWidth="2.5" strokeDasharray="8 7"/>
      <line x1="0" y1="174.5" x2="155" y2="174.5" stroke="#173f32" strokeWidth="2"/>
      <line x1="0" y1="235.5" x2="155" y2="235.5" stroke="#173f32" strokeWidth="2"/>
      <text x="77.5" y="195" textAnchor="middle" fill="#173f32" fontSize="11" fontWeight="700" letterSpacing="2">CENTRE</text>
      <text x="77.5" y="166" textAnchor="middle" fill="#173f32" fontSize="10" fontWeight="700">HITTING LINE</text>
      <text x="77.5" y="254" textAnchor="middle" fill="#173f32" fontSize="10" fontWeight="700">SERVING LINE</text>
      <text x="77.5" y="48" textAnchor="middle" fill="#173f32" fontSize="10" fontWeight="700">CAPSULE</text>
      <text x="77.5" y="375" textAnchor="middle" fill="#173f32" fontSize="10" fontWeight="700">CAPSULE</text>
      <path d="M0 77.5 A77.5 77.5 0 0 1 155 77.5" fill="none" stroke="#b8863b" strokeWidth="2"/>
    </g>
    <g fill="#173f32" fontSize="12" fontWeight="600">
      <text x="320" y="12" textAnchor="middle">148 m overall length</text>
      <text x="320" y="434" textAnchor="middle">56 m maximum width</text>
      <text x="225" y="220" textAnchor="end">92 m</text><text x="225" y="236" textAnchor="end" fontSize="10">straight side</text>
      <text x="420" y="220">R 28 m</text><text x="420" y="236" fontSize="10">rounded ends</text>
    </g>
    <path d="M235 15 H220 V425 H235 M405 15 H420 V425 H405" fill="none" stroke="#b8863b" strokeWidth="1.5"/>
  </svg>;
}

function SectionHead({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return <div className="section-head"><p className="eyebrow">{kicker}</p><h2>{title}</h2>{body && <p className="section-copy">{body}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div id="top" className="site-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <div className="topline"><div className="container top-line-inner"><span>AN INDEPENDENT SPORT</span><span>IN DEVELOPMENT · ROOTED IN ZIMBABWE</span></div></div>
    <header className="site-header"><div className="container header-inner"><Mark />
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="header-cta" href="#resources">Explore the sport <ArrowRight size={15}/></a>
      <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="sufuball-mobile-navigation" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
    </div>{menuOpen && <nav id="sufuball-mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}<ArrowRight size={15}/></a>)}<a href="#resources" onClick={closeMenu}>Explore the sport<ArrowRight size={15}/></a></nav>}</header>

    <main id="main-content">
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-content">
          <div className="hero-copy"><div className="hero-kicker"><span className="live-dot"/> A NEW SPORT. ITS OWN IDENTITY.</div>
            <h1>Own the field.<br/><em>Define the game.</em></h1>
            <p className="hero-lead">SUFUball is an independent field sport with its own playing language, scoring system, field design and way to play.</p>
            <div className="hero-actions"><a className="button button-gold" href="#sport">Discover SUFUball <ArrowDownRight size={17}/></a><a className="text-link light-link" href="#how-to-play">Understand the game <ArrowRight size={16}/></a></div>
            <div className="hero-proof"><div><strong>01</strong><span>Independent<br/>sport identity</span></div><div><strong>02</strong><span>Distinctive<br/>Capsule field</span></div><div><strong>03</strong><span>Developing from<br/>Zimbabwe</span></div></div>
          </div>
          <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-label label-top">THE CAPSULE <span>01 / FIELD</span></div><div className="art-field"><CapsuleGraphic/></div><div className="art-label label-bottom"><span>SUFUball</span> THE GAME IN A NEW FORM</div><div className="art-index">S / 001</div></div>
        </div>
        <div className="hero-bottom container"><span>BUILT ON ORIGINALITY</span><span>SPORT · PEOPLE · PLACE · POSSIBILITY</span></div>
      </section>

      <section className="intro-section section-pad" id="sport"><div className="container intro-grid"><div><p className="eyebrow">01 / THE SPORT</p><h2>A sport of<br/><em>its own.</em></h2></div><div className="intro-text"><p className="intro-strong">SUFUball is not a variation of another established game. It is being developed as a distinct sport, with its own rules, terminology, equipment and playing environment.</p><p>At its centre is a contest between two teams: an attacking pair seeking to cross between designated safety areas after a valid strike, and a fielding side working to retrieve and return the ball to stop play or dismiss an attacker.</p><a className="text-link" href="#how-to-play">Explore how it works <ArrowRight size={16}/></a></div></div></section>

      <section className="principles-section section-pad"><div className="container"><SectionHead kicker="02 / THE FOUNDATIONS" title="A game with its own language." body="The identity of SUFUball is carried through the details: the words used on the field, the scoring unit, the player roles and the shape of the playing environment."/>
        <div className="principle-grid">
          <article className="principle-card"><span className="card-index">01</span><CircleDot/><h3>Original terminology</h3><p>Roll, Rolling, Roller, Good Roll, Doubt, Bad Ball, Free Hit, Bakery, Safety 1 and Safety 2.</p></article>
          <article className="principle-card"><span className="card-index">02</span><Activity/><h3>A distinct contest</h3><p>An attacking pair works against a fielding team through striking, crossing, retrieval and return.</p></article>
          <article className="principle-card"><span className="card-index">03</span><Trophy/><h3>Its own scoring</h3><p>Bakery is the scoring unit. A successful crossing awards one Bakery to the striker and one to the team.</p></article>
          <article className="principle-card"><span className="card-index">04</span><Compass/><h3>A designed field</h3><p>The Capsule and central Playing Area establish a recognisable physical environment for the sport.</p></article>
        </div>
      </div></section>

      <section className="how-section section-pad" id="how-to-play"><div className="container how-grid"><div><SectionHead kicker="03 / HOW TO PLAY" title="Two sides. One contest." body="The working concept defines a paired attacking role against a fielding side. The following is a high-level introduction; the controlled working rules remain the detailed reference."/><a className="button button-dark" href={resources[0].href} target="_blank" rel="noreferrer">Read the working rules <ArrowRight size={16}/></a></div>
        <div className="sequence">
          <div className="sequence-item"><span>01</span><div><h3>The Roll</h3><p>The Roller delivers the ball under the sport's Roll and delivery rules.</p></div></div>
          <div className="sequence-item"><span>02</span><div><h3>The strike</h3><p>The striker responds to the delivery within the established playing framework.</p></div></div>
          <div className="sequence-item"><span>03</span><div><h3>The crossing</h3><p>The attacking pair attempt to cross between the designated safety areas.</p></div></div>
          <div className="sequence-item"><span>04</span><div><h3>The fielding response</h3><p>The fielding side retrieves and returns the ball to establish it in a safety area and stop play or dismiss an attacker.</p></div></div>
        </div>
      </div></section>

      <section className="field-section section-pad" id="playing-area"><div className="container"><div className="field-heading"><SectionHead kicker="04 / THE PLAYING AREA" title="Meet the Capsule." body="The outer Capsule is the defining field boundary. Its proportions and centre line are part of the sport's established design."/><a className="text-link" href={resources[1].href} target="_blank" rel="noreferrer">Open field reference <ArrowUpRightFallback/></a></div>
        <div className="field-panel"><div className="field-visual"><CapsuleGraphic/></div><div className="field-data"><p className="eyebrow">ESTABLISHED OUTER CAPSULE</p><div className="dimension-main"><strong>148</strong><span>metres<br/>overall length</span></div><div className="dimension-list"><div><strong>92 m</strong><span>Each straight longitudinal side</span></div><div><strong>56 m</strong><span>Maximum width</span></div><div><strong>28 m</strong><span>Radius of each rounded end</span></div><div><strong>74 m</strong><span>Centre line from either extreme end</span></div></div><div className="inner-field-data"><p className="eyebrow">CENTRAL PLAYING AREA · DISTINCT STRUCTURE</p><div><strong>25.05 m</strong><span>overall length</span></div><div><strong>3.05 m</strong><span>width</span></div><div><strong>22 m</strong><span>straight section</span></div><div><strong>1.525 m</strong><span>radius at each rounded end</span></div></div><p className="field-note">Safety 1 and Safety 2 are formed within the central Playing Area. The central structure is distinct from the outer Capsule; its dimensions and safety-area construction are unchanged by the outer geometry correction.</p></div></div>
      </div></section>

      <section className="development-section section-pad" id="development"><div className="container"><SectionHead kicker="05 / BUILDING THE SPORT" title="From concept to participation." body="The work extends beyond the rules of play. SUFUball's development programme considers the people, places, equipment and institutions needed to support a sustainable sport."/>
        <div className="development-grid">
          <article><div className="dev-icon"><Users/></div><h3>People & pathways</h3><p>Players, coaches, instructors, umpires, technical officials and administrators.</p></article>
          <article><div className="dev-icon"><School/></div><h3>Schools & clubs</h3><p>Proposed pathways for community participation, education and organised club development.</p></article>
          <article><div className="dev-icon"><Ruler/></div><h3>Facilities & equipment</h3><p>Playing-ground standards, field construction, ball engineering and technical product development.</p></article>
          <article><div className="dev-icon"><HeartPulse/></div><h3>Safety & welfare</h3><p>Medical readiness, participant welfare, safeguarding and responsible delivery.</p></article>
        </div>
      </div></section>

      <section className="governance-section section-pad" id="governance"><div className="container governance-grid"><div><SectionHead kicker="06 / GOVERNANCE" title="Built for responsible growth." body="The proposed institutional architecture is designed to support the sport as participation develops—from local activity to national, regional and international structures."/></div><div className="governance-stack">
        <div><Globe2/><span><strong>International</strong><small>Proposed global governing authority</small></span><b>01</b></div>
        <div><Landmark/><span><strong>Regional</strong><small>Proposed regional confederations</small></span><b>02</b></div>
        <div><Flag/><span><strong>National</strong><small>National federations</small></span><b>03</b></div>
        <div><Users/><span><strong>Provincial & local</strong><small>Associations, clubs and institutions</small></span><b>04</b></div>
      </div></div><div className="container governance-note"><ShieldCheck size={19}/><p>Institutional structures shown here describe the proposed architecture. They do not imply that any federation, association or confederation has already been registered, recognised or established.</p></div></section>

      <section className="resources-section section-pad" id="resources"><div className="container"><SectionHead kicker="07 / OFFICIAL RESOURCES" title="Explore the development record." body="The public introduction sits alongside a more detailed body of technical and institutional documentation. Draft status is identified in each source."/>
        <div className="resource-grid">{resources.map((item,i)=><a href={item.href} target="_blank" rel="noreferrer" className="resource-card" key={item.title}><div className="resource-top"><span>0{i+1} / RESOURCE</span><ArrowUpRightFallback/></div><p>{item.type}</p><h3>{item.title}</h3><span className="resource-description">{item.description}</span><span className="resource-open">Open document <ArrowRight size={15}/></span></a>)}</div>
      </div></section>

      <section className="closing-section"><div className="container closing-inner"><p className="eyebrow">THE NEXT CHAPTER</p><h2>A new sport takes shape<br/><em>one step at a time.</em></h2><p>Discover the game, explore its development and follow the work to establish SUFUball.</p><a className="button button-gold" href="#resources">Explore the resources <ArrowRight size={16}/></a></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-main"><div><Mark/><p>An independent sport in development.<br/>Rooted in Zimbabwe. Open to the world.</p></div><div className="footer-links"><a href="#sport">The sport</a><a href="#how-to-play">How to play</a><a href="#playing-area">Playing area</a><a href="#governance">Governance</a><a href="#resources">Resources</a></div><div className="footer-contact"><span>PUBLIC ENQUIRIES</span><span>Contact information pending verification</span><span>Zimbabwe · International development</span></div></div><div className="container footer-bottom"><span>© SUFUball · Sport development publication</span><span>Public information · Controlled documents remain in the GitHub record</span></div></footer>
  </div>;
}

function ArrowUpRightFallback() { return <ArrowRight size={16} className="arrow-up-right-icon"/>; }
