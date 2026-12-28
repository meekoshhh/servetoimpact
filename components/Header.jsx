import Link from './Link';
import Picture from './Picture';

// The bar and its picture menu. motion/menu.js opens and closes it.
export default function Header({ slug }) {
  const at = (page) => (page === slug ? 'page' : undefined);
  return (
    <header className="bar">
      <div className="row">
        <Link className="brand" href="/"><img src="/logo.svg" alt="" width="27" height="30" />Serve to Impact</Link>
        <nav id="menu" aria-label="Main">
          <i className="glide" aria-hidden="true" />
          <button aria-expanded="false" aria-controls="sheet-about">About us</button>
          <button aria-expanded="false" aria-controls="sheet-work">Our work</button>
          <button aria-expanded="false" aria-controls="sheet-help">How to help</button>
        </nav>
        <div className="acts">
          <Link className="quiet" href="/sponsorship" aria-current={at("sponsorship")}>Sponsor a child</Link>
          <Link className="pill" href="/donate" aria-current={at("donate")}>Donate</Link>
          <button className="burger" aria-expanded="false" aria-controls="mega" aria-label="Menu"><i /><i /></button>
        </div>
      </div>
      <div className="mega" id="mega" data-lenis-prevent><div className="sheets">
        <section className="sheet" id="sheet-about" aria-label="About us">
          <p>About us</p>
          <Link className="tile grey" href="/who-we-are" aria-current={at("who-we-are")}><b>Who we are</b><span>A father and son from Haiti</span><Picture src="nav/suitcase" /></Link>
          <Link className="tile sun stand" href="/mission" aria-current={at("mission")}><b>Mission</b><span>Why we work with teenagers</span><Picture src="nav/teen" /></Link>
          <Link className="tile blue" href="/strategy" aria-current={at("strategy")}><b>Strategy</b><span>Partner, educate, equip</span><Picture src="nav/wrists" /></Link>
          <Link className="tile ink flame-tile" href="/beliefs" aria-current={at("beliefs")}><b>Beliefs</b><span>The faith behind the work</span><img src="/logo.svg" alt="" width="600" height="671" loading="lazy" /></Link>
        </section>
        <section className="sheet" id="sheet-work" aria-label="Our work">
          <p>Our work</p>
          <Link className="tile sun" href="/next-gen-projects" aria-current={at("next-gen-projects")}><b>Sewing projects</b><span>102 students in 2024</span><Picture src="nav/machine" /></Link>
          <Link className="tile red" href="/community-projects" aria-current={at("community-projects")}><b>Community projects</b><span>Football and food</span><Picture src="nav/ball" /></Link>
          <Link className="tile blue stand" href="/covid-19-response" aria-current={at("covid-19-response")}><b>COVID-19 response</b><span>Clean water in Drouillard</span><Picture src="nav/water" /></Link>
          <a className="tile ink" href="https://servetoimpact.org/s/2024-Annual-Report.pdf"><b>2024 annual report</b><span>Share of the money that went to projects</span><strong>77%</strong></a>
        </section>
        <section className="sheet" id="sheet-help" aria-label="How to help">
          <p>How to help</p>
          <Link className="tile blue" href="/sponsorship" aria-current={at("sponsorship")}><b>Sponsor a child</b><span>$30 a month</span><Picture src="nav/backpack" /></Link>
          <Link className="tile sun stand" href="/get-involved" aria-current={at("get-involved")}><b>Get involved</b><span>Ambassadors, trips, partners</span><Picture src="nav/arm" /></Link>
          <Link className="tile grey stand" href="/donate" aria-current={at("donate")}><b>Donate</b><span>Once or every month</span><Picture src="nav/bust" /></Link>
          <div className="tile ink talk"><b>Talk to us</b><span>Questions about the projects or your gift</span>
            <a href="mailto:admin@servetoimpact.org">admin@servetoimpact.org</a><a href="tel:+17543007026">(754) 300-7026</a><a href="https://www.instagram.com/servetoimpact/">Instagram</a><a href="https://www.facebook.com/servetoimpact">Facebook</a></div>
        </section>
      </div></div>
    </header>
  );
}
