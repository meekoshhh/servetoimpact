import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Faq, Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('who-we-are');

const faq = [
  { q: 'Who founded Serve to Impact?', a: 'Saint-Pierre Destine and his son Pierre-Camy Destine, both from Haiti.' },
  { q: 'Is Serve to Impact a registered charity?', a: 'Yes. Serve to Impact, Inc. is a registered 501(c)(3) nonprofit in the United States, tax ID 83-2690705.' },
  { q: 'Is Serve to Impact a Christian organization?', a: <>Yes. <Link href="/beliefs">Our beliefs</Link> guide how we choose projects and how we treat the people in them.</> },
  { q: 'How can I contact you?', a: <>Email <a href="mailto:admin@servetoimpact.org">admin@servetoimpact.org</a> or call <a href="tel:+17543007026">(754) 300-7026</a>.</> },
];

export default function WhoWeAre() {
  return (
    <Site slug="who-we-are" tone="grey" faq={faq}>
      <section className="cover" data-move="carry">
        <div className="stage grey">
          <Title>One left Haiti.<br />One stayed.<br />Both kept serving.</Title>
          <p className="blurb">Serve to Impact was started by a father and son from Haiti, Saint-Pierre and Pierre-Camy Destine.</p>
          <Link className="pill sponsor" href="/mission">Read the mission</Link>
          <Orbit cards={[['food-drive-2018-children-haiti'], ['haiti-5'], ['haiti-1', 'AYITI'], ['first-board-meeting-serve-to-impact'], ['food-drive-2018-church-haiti'], ['haiti-6'], ['sewing-lesson-drouillard-haiti'], ['haiti-2']]} />
          <div className="object"><Picture className="thing" src="suitcase" first alt="Carved wooden suitcase with the flag of Haiti spilling out of it" /></div>
          <p className="sentence">Pierre-Camy was ten when the earthquake hit Haiti. Almost nine years later, he went back.</p>
        </div>
      </section>
      <section className="steps story" style={{ '--h': 3650 }}>
        <h2>From the earthquake<br />to a football kit</h2>
        <Picture className="ribbon one" src="ribbon" /><Picture className="ribbon two" src="ribbon" />
        <svg viewBox="0 0 1440 3650" aria-hidden="true"><path d="M-60 700C60 400 330 400 480 620C640 850 980 840 960 1130C940 1400 560 1330 480 1650C410 1930 640 2060 900 2140C1200 2230 1290 1930 1070 1900C840 1870 880 2280 700 2420C560 2530 420 2520 420 2700C420 2960 940 2960 960 3230C975 3480 1240 3540 1520 3440" /><path className="draw" pathLength="1" d="M-60 700C60 400 330 400 480 620C640 850 980 840 960 1130C940 1400 560 1330 480 1650C410 1930 640 2060 900 2140C1200 2230 1290 1930 1070 1900C840 1870 880 2280 700 2420C560 2530 420 2520 420 2700C420 2960 940 2960 960 3230C975 3480 1240 3540 1520 3440" /></svg>
        <ol>
          <li className="left" style={{ '--x': 480, '--y': 620 }}><i>2010</i><div><h3>The earthquake</h3><p>On January 12 it destroys homes across Haiti. Pierre-Camy moves to the United States with his family. His father stays to help the people hit hardest and to carry on his ministry.</p></div></li>
          <li style={{ '--x': 960, '--y': 1130 }}><i>2018</i><div><h3>The first trip home</h3><p>In December, Pierre-Camy goes back. His sister Kafni helps him raise the money. With a local church, they run a food drive and give toys to children in the town where he grew up.</p></div><figure className="snap"><Picture src="food-drive-2018-church-haiti" alt="Children seated in rows at the December 2018 event in Haiti" /></figure></li>
          <li className="left" style={{ '--x': 480, '--y': 1650 }}><i>2020</i><div><h3>The first sewing class</h3><p>The trip had helped, but it would not last. Father and son talk it through with friends and colleagues, form a board, and open a sewing project in Drouillard.</p></div><figure className="snap"><Picture src="first-board-meeting-serve-to-impact" alt="Two people at a table during the first Serve to Impact board meeting" /></figure></li>
          <li className="left" style={{ '--x': 900, '--y': 2140 }}><i>2021</i><div><h3>A degree to put to use</h3><p>Pierre-Camy graduates from Florida Atlantic University in economics. He plans to use it for Haiti.</p></div></li>
          <li className="left" style={{ '--x': 420, '--y': 2700 }}><i>2024</i><div><h3>Two classes graduate</h3><p>102 students take part in the sewing projects. Mirebalais and Jonc hold graduations.</p></div><figure className="snap"><Picture src="sewing-graduates-jonc-haiti" alt="Sewing students in Jonc, Haiti, wearing clothes they made" /></figure></li>
          <li style={{ '--x': 960, '--y': 3230 }}><i>2026</i><div><h3>A kit for the club</h3><p>In August, donations buy jerseys and footballs for the Football Club of Cesselesse.</p></div><figure className="snap"><Picture src="football-club-jerseys-and-balls-haiti" alt="Young people in Haiti with new football jerseys and balls" /></figure></li>
        </ol>
      </section>
      <section className="duo" aria-label="The founders">
            <article className="panel told sun">
              <div className="head"><p>Co-founder</p><h2>Pierre-Camy Destine</h2><p className="say">He grew up in a small town where parents often had no way to feed their children. It troubled him that most people his age in Haiti would never get the chances he had.</p></div>
              <Picture className="cut" src="pierre" alt="Pierre-Camy Destine" />
            </article>
            <article className="panel told blue">
              <div className="head"><p>Co-founder</p><h2>Saint-Pierre Destine</h2><p className="say">About 40 years in ministry and 20 years working with NGOs. He has paid school fees and doctor’s bills for families, run food drives, and planted seven churches in Haiti and Brazil.</p></div>
              <div className="shots"><figure><Picture src="food-drive-2018-children-haiti" alt="Children at the December 2018 event in Haiti" /></figure><figure><Picture src="food-drive-2018-church-haiti" alt="Children seated in rows at the December 2018 event" /></figure><figure><Picture src="boys-in-bow-ties-haiti" alt="Boys in white shirts and bow ties in Haiti" /></figure></div>
            </article>
      </section>
      <section className="shout names">
        <h2>The board</h2>
        <ul><li>Joel Lamour</li><li>Jose-Kafni Destine</li><li>Salvant LeGrand</li><li>Francois Philippe</li></ul>
        <p>The name Serve to Impact comes from the words of Christ, who said the Son of Man did not come to be served, but to serve.</p>
      </section>
      <Faq title={<>About the<br />organization</>} items={faq} open />
      <Next tone="red" href="/mission" label="Mission" photo="next-gen-students-haiti" />
    </Site>
  );
}
