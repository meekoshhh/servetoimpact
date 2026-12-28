import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Faq, Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('sponsorship');

const faq = [
  { q: 'How do I start sponsoring a child?', a: <>Email <a href="mailto:admin@servetoimpact.org">admin@servetoimpact.org</a> or call <a href="tel:+17543007026">(754) 300-7026</a>. We’ll get you started.</> },
  { q: 'What does the $30 a month cover?', a: 'School enrollment, medical care and food. The child can also join social activities at our local center, where they keep building social and moral skills. A professor volunteers to teach the children we work with.' },
  { q: 'Is child sponsorship tax-deductible?', a: 'Yes. Serve to Impact, Inc. is a registered 501(c)(3) nonprofit, tax ID 83-2690705.' },
  { q: 'Can I give once instead?', a: <>Yes. Use the <Link href="/donate">donation form</Link>, which takes one-time and monthly gifts.</> },
];

export default function Sponsorship() {
  return (
    <Site slug="sponsorship" tone="blue" faq={faq}>
      <section className="cover" data-move="swing">
        <div className="stage blue">
          <Title>Sponsor a<br />child in Haiti<br />for $30 a month</Title>
          <p className="blurb">We need more sponsors right now. Email us and we’ll get you started.</p>
          <a className="pill sponsor" href="mailto:admin@servetoimpact.org?subject=I%20would%20like%20to%20sponsor%20a%20child">Email us to start</a>
          <Orbit cards={[['students-in-school-uniform-haiti'], ['school-3', 'LEKÒL'], ['music-class-haiti'], ['haiti-3'], ['haitian-flag-day-children'], ['school-4'], ['students-outside-school-haiti'], ['school-1']]} />
          <div className="object"><Picture className="thing" src="backpack" first alt="Carved wooden school backpack with books, pencils and a blue and red ribbon" /></div>
          <p className="sentence">$30 a month pays for a child’s school, medical care and food.</p>
        </div>
      </section>
      <section className="spin">
        <div className="stage">
          <p className="sentence">A professor in Haiti volunteers to teach the children.</p>
          <div className="holder"><div className="box">
              <div className="face sun"><i className="bg" /><p className="fact"><span><span>It pays for</span></span><b><span>School</span></b></p><Picture className="bust" src="bust" /></div>
              <div className="face blue"><p className="fact"><span><span>It pays for</span></span><b><span>Medical care</span></b></p><Picture className="bust" src="bust-blue" /></div>
              <div className="face red"><p className="fact"><span><span>It pays for</span></span><b><span>Food</span></b></p><Picture className="bust" src="bust-red" /></div>
              <div className="face ink"><img className="flame" src="/logo.svg" alt="" width="600" height="671" /><p className="mission">And time with other children at our local center.</p></div>
          </div></div>
        </div>
      </section>
      <Faq title={<>Before you<br />start</>} items={faq} open />
      <Next tone="sun" href="/donate" label="Donate" photo="haitian-flag-day-children" />
    </Site>
  );
}
