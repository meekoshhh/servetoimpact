import Link from './Link';
import Picture from './Picture';

export default function Footer({ updated }) {
  return (
    <footer>
      <div className="ask">
        <h2>Help the next<br />child start.</h2>
        <p><Link className="pill" href="/donate">Donate</Link> <Link className="pill plain" href="/sponsorship">Sponsor a child</Link></p>
      </div>
      <div><h3>About</h3><ul>
        <li><Link href="/who-we-are">Who we are</Link></li>
        <li><Link href="/mission">Mission</Link></li>
        <li><Link href="/strategy">Strategy</Link></li>
        <li><Link href="/beliefs">Beliefs</Link></li>
      </ul></div>
      <div><h3>Our work</h3><ul>
        <li><Link href="/next-gen-projects">Sewing projects</Link></li>
        <li><Link href="/community-projects">Community projects</Link></li>
        <li><Link href="/covid-19-response">COVID-19 response</Link></li>
        <li><a href="https://servetoimpact.org/s/2024-Annual-Report.pdf">2024 annual report</a></li>
        <li><a href="https://servetoimpact.org/s/Annual_Report_2021.pdf">2021 annual report</a></li>
      </ul></div>
      <div><h3>Contact</h3><ul>
        <li><a href="mailto:admin@servetoimpact.org">admin@servetoimpact.org</a></li>
        <li><a href="tel:+17543007026">(754) 300-7026</a></li>
        <li><a href="https://www.instagram.com/servetoimpact/">Instagram</a></li>
        <li><a href="https://www.facebook.com/servetoimpact">Facebook</a></li>
      </ul></div>
      <p className="small">Serve to Impact, Inc. is a registered 501(c)(3) nonprofit. Tax ID 83-2690705.<br />The photos show our own projects. The wooden sculpture, ribbons, flags, desks and object pictures are artwork made with AI.{updated && <><br />Page updated <time dateTime={updated}>{new Date(updated).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })}</time>.</>}</p>
      <div className="flag"><Picture src="flag" alt="The blue and red flag of Haiti" /></div>
    </footer>
  );
}
