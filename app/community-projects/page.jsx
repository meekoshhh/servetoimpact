import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Faq, Folder, Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('community-projects');

const faq = [
  { q: 'What is the Football Club of Cesselesse?', a: 'A soccer club for 42 boys in Lilavois, Haiti, an area surrounded by gang violence. It gives them a safe place to train. In August 2026, donations bought its jerseys and footballs.' },
  { q: 'How much will the church roof in Mirebalais cost?', a: 'About $15,500. El-Shaddai Christian Church has its land and walls, but still meets under metal sheets that leak in heavy rain.' },
  { q: 'How can I help with a project?', a: <><Link href="/donate">Make a donation</Link>, once or every month, or <Link href="/get-involved">see other ways to help</Link>.</> },
];

export default function CommunityProjects() {
  return (
    <Site slug="community-projects" tone="red" faq={faq}>
      <section className="cover" data-move="roll">
        <div className="stage red">
          <Title>Community<br />projects<br />in Haiti</Title>
          <p className="blurb">Football, food, clean water and repairs: the things a community needs now, alongside our sewing classes.</p>
          <Link className="pill sponsor" href="/donate">Help with a project</Link>
          <Orbit cards={[['football-club-cesselesse-haiti'], ['football-3'], ['football-1', 'FOUTBÒL'], ['children-with-football-haiti'], ['football-4'], ['football-club-players-haiti'], ['football-5'], ['football-club-jerseys-and-balls-haiti']]} />
          <div className="object"><Picture className="thing" src="ball" first alt="Football carved from pale and dark wood" /></div>
          <p className="sentence">Gangs surround Lilavois. 42 boys there have a football club, and a safe place to train.</p>
        </div>
      </section>
      <section className="work three" aria-label="Football, food and a roof">
        <div className="stage"><div className="track">
            <article className="panel told blue">
              <div className="head"><p>Lilavois</p><h2>Football Club<br />of Cesselesse</h2><p className="say">A soccer club for 42 boys. In August 2026, donations bought its official jerseys and footballs.</p><ul><li>42 boys</li><li>Official jerseys</li></ul></div>
              <div className="shots"><figure><Picture src="football-club-cesselesse-haiti" alt="Boys of the Football Club of Cesselesse in front of their club wall in Haiti" /></figure><figure><Picture src="football-club-jerseys-and-balls-haiti" alt="Club members in Haiti with new jerseys and footballs" /></figure><figure><Picture src="football-club-players-haiti" alt="Three players of the Football Club of Cesselesse" /></figure></div>
            </article>
            <article className="panel told red">
              <div className="head"><p>Emergency help</p><h2>Food for families</h2><p className="say">When gangs forced families we know out of their homes, we packed and handed out food for 25 adults and 6 children.</p><ul><li>2024</li></ul></div>
              <b className="big" aria-hidden="true">31</b>
            </article>
            <article className="panel told sun">
              <div className="head"><p>Mirebalais</p><h2>A church roof</h2><p className="say">El-Shaddai Christian Church bought its land and built its own walls. The congregation still meets under metal sheets that leak in heavy rain. A safe roof would cost about $15,500.</p><ul><li>Founded in 2003</li></ul></div>
              <div className="shots"><figure><Picture src="church-metal-roof-mirebalais-haiti" alt="The rusting metal roof of El-Shaddai Christian Church in Mirebalais, Haiti" /></figure><figure><Picture src="church-walls-mirebalais-haiti" alt="The block walls of the church in Mirebalais" /></figure></div>
            </article>
        </div></div>
      </section>
      <section className="folders">
        <h2>Also<br />under way</h2>
        <ul>
          <Folder tab="In progress" text="We are working on a well for a small town that needs clean water." kind="Clean water" name="A water well" />
          <Folder tab="In progress" text="We are helping to fund a school that is in critical condition." kind="Repairs" name="A school in need" />
        </ul>
      </section>
      <Faq title={<>About<br />these projects</>} items={faq} open />
      <Next tone="sun" href="/sponsorship" label="Sponsor" photo="students-in-school-uniform-haiti" />
    </Site>
  );
}
