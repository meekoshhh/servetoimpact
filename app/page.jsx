import Link from '@/components/Link';
import DonateForm from '@/components/DonateForm';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Faq, Folder, Orbit, Poster, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('');
export const viewport = { themeColor: '#141003' };

const faq = [
  { q: 'What does Serve to Impact do in Haiti?', a: 'We run sewing projects for teenagers and young adults, help sponsors pay for children\'s school, food and medical care, and support community projects such as a boys\' football club. We work with local churches and schools.' },
  { q: 'Where in Haiti do you work?', a: 'Our sewing projects are in Drouillard, Mirebalais, Passe-Pilons and Jonc. The football club is in Lilavois.' },
  { q: 'How much does it cost to sponsor a child in Haiti?', a: <>$30 a month. It pays for school enrollment, medical care and food, and the child can join social activities at our local center. <Link href="/sponsorship">See how sponsorship works</Link>.</> },
  { q: 'Is my donation tax-deductible?', a: 'Yes. Serve to Impact, Inc. is a registered 501(c)(3) nonprofit in the United States. Our tax ID is 83-2690705.' },
  { q: 'How much of the money goes to the projects?', a: <>In 2024, 77% went to projects and 23% to administration. The figures are in our <a href="https://servetoimpact.org/s/2024-Annual-Report.pdf">2024 annual report</a>.</> },
  { q: 'Can I visit the projects?', a: 'Our impact trips are paused. Write to us and we\'ll add you to the list for future trips.' },
];

export default function Home() {
  return (
    <Site slug="" faq={faq}>
      <section id="turn">
        <div className="stage">
          <Orbit cards={[['school-3', 'LEKÒL'], ['haiti-2'], ['football-1', 'FOUTBÒL'], ['sewing-2'], ['haiti-1', 'AYITI'], ['school-5'], ['sewing-1', 'KOUTI'], ['haiti-4']]} />

          <Title>Look what<br />Haiti’s children<br />can do.</Title>
          <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
            <text><textPath href="#ring" textLength="282">School, sewing, football. School, sewing, football. </textPath></text>
            <image href="/logo.svg" x="44" y="42" width="32" height="36" />
          </svg>
          <Link className="pill sponsor" href="/sponsorship">Sponsor a child</Link>
          <p className="blurb">Serve to Impact is a Haitian-founded nonprofit. We help children in Haiti go to school, learn to sew and play football.</p>

          <div className="holder">
            <div className="box">
              <div className="face sun">
                <i className="bg" />
                <p className="fact"><span><span>Learned to sew in 2024</span></span><b><span>102 students</span></b></p>
                <Picture className="bust" src="bust" first alt="Carved wooden sculpture of a smiling child with the blue and red flag of Haiti around the shoulders" />
              </div>
              <div className="face blue">
                <p className="fact"><span><span>Taught by</span></span><b><span>A volunteer</span></b></p>
                <Picture className="bust" src="bust-blue" />
              </div>
              <div className="face red">
                <p className="fact"><span><span>Playing football</span></span><b><span>42 boys</span></b></p>
                <Picture className="bust" src="bust-red" />
              </div>
              <div className="face ink">
                <img className="flame" src="/logo.svg" alt="" width="600" height="671" />
                <p className="mission">Equipping generational agents of change in their communities.</p>
              </div>
            </div>
          </div>

          <p className="sentence">In four Haitian communities, young people are learning a trade they can earn from.</p>

          <div className="desks">
            <Picture className="room" src="desks" alt="Rows of empty grey school desks, with the flag of Haiti laid over the one in the middle" />
            <img className="over" src="/logo.svg" alt="" width="600" height="671" />
            <h2>They can go<br />to school now.</h2>
            <p><b>Their professor is a volunteer.</b><br />Sponsors make sure each child is enrolled, <br />fed and given medical care.</p>
          </div>
        </div>
      </section>

      <section id="work" className="work" aria-label="Sewing, school and football">
        <div className="stage">
          <div className="track">
            <article className="panel told sun" id="sewing">
              <div className="head"><p>Next Gen projects</p><h2>Sewing</h2><p className="say">Teenagers and young adults learn a trade they can earn from while they keep studying.</p><ul><li>102 students in 2024</li><li>2 classes graduated</li><li>Since 2020</li></ul><Link className="pill more" href="/next-gen-projects">See the sewing projects</Link></div>
              <div className="shots"><figure><Picture src="sewing-class-passe-pilons-haiti" alt="Sewing students behind their machines in Passe-Pilons, Haiti" /></figure><figure><Picture src="sewing-1" /><b aria-hidden="true" style={{ '--n': 5 }}>KOUTI</b></figure><figure><Picture src="student-at-sewing-machine-haiti" alt="A student at a sewing machine in Haiti" /></figure></div>
            </article>
            <article className="panel told blue" id="school">
              <div className="head"><p>What sponsors pay for</p><h2>School</h2><p className="say">For $30 a month, a sponsor covers one child. A professor volunteers to teach the children.</p><ul><li>School enrollment</li><li>Medical care</li><li>Food</li></ul><Link className="pill more" href="/sponsorship">Sponsor a child</Link></div>
              <div className="shots"><figure><Picture src="students-in-school-uniform-haiti" alt="Students in white shirts along a school wall in Haiti" /></figure><figure><Picture src="school-3" /><b aria-hidden="true" style={{ '--n': 5 }}>LEKÒL</b></figure><figure><Picture src="music-class-haiti" alt="Children playing recorders in a classroom in Haiti" /></figure></div>
            </article>
            <article className="panel told red" id="football">
              <div className="head"><p>Lilavois</p><h2>Football Club<br />of Cesselesse</h2><p className="say">A soccer club that gives boys a safe place to train. In August 2026, donations bought its kit.</p><ul><li>42 boys</li><li>Official jerseys</li><li>New footballs</li></ul><Link className="pill more" href="/community-projects">See community projects</Link></div>
              <div className="shots"><figure><Picture src="football-club-jerseys-and-balls-haiti" alt="Club members in Haiti with new jerseys and footballs" /></figure><figure><Picture src="football-1" /><b aria-hidden="true" style={{ '--n': 7 }}>FOUTBÒL</b></figure><figure><Picture src="football-club-players-haiti" alt="Three players of the Football Club of Cesselesse" /></figure></div>
            </article>
            <div className="floats" aria-hidden="true"><Poster src="haiti-1" word="AYITI" style={{ left: '9%', top: '8%', width: '30vmin', '--drift': 0 }} /><Poster src="football-3" style={{ left: '21%', top: '68%', width: '24vmin', '--drift': -10 }} /><Poster src="sewing-4" style={{ left: '34%', top: '13%', width: '15vmin', '--drift': -5 }} /><Poster src="haiti-2" style={{ left: '49%', top: '14%', width: '52vmin', '--drift': -3 }} /><Poster src="school-4" style={{ left: '38%', top: '74%', width: '20vmin', '--drift': 5 }} /><Poster src="haiti-5" style={{ left: '79%', top: '5%', width: '30vmin', '--drift': 8 }} /><Poster src="haiti-3" style={{ left: '84%', top: '64%', width: '26vmin', '--drift': -8 }} /></div>
            <div className="trophy" aria-hidden="true"><canvas /></div>
          </div>
          <div className="flash" aria-hidden="true"><i /></div>
        </div>
      </section>

      <section id="steps" className="steps">
        <h2>How your gift<br />reaches them</h2>
        <p className="note">Serve to Impact is a registered 501(c)(3). Your gift is tax-deductible.</p>
        <Picture className="ribbon one" src="ribbon" /><Picture className="ribbon two" src="ribbon" />
        <svg viewBox="0 0 1440 2150" aria-hidden="true">
          <path d="M-60 660C60 400 330 400 480 560C600 688 680 790 690 900C700 1090 560 1200 440 1150C330 1100 350 940 470 910C640 870 800 1090 930 1230C1060 1370 1000 1490 900 1650C800 1810 860 2010 1080 2020C1240 2025 1380 1970 1520 1880" />
          <path className="draw" pathLength="1" d="M-60 660C60 400 330 400 480 560C600 688 680 790 690 900C700 1090 560 1200 440 1150C330 1100 350 940 470 910C640 870 800 1090 930 1230C1060 1370 1000 1490 900 1650C800 1810 860 2010 1080 2020C1240 2025 1380 1970 1520 1880" />
        </svg>
        <ol>
          <li style={{ '--x': 480, '--y': 560 }}><i>1</i><div><h3>You give</h3><p>Give once or every month. You get a tax receipt.</p></div></li>
          <li style={{ '--x': 690, '--y': 900 }}><i>2</i><div><h3>A child goes to school</h3><p>For $30 a month, a sponsor covers enrollment, food and medical care. A professor volunteers to teach.</p></div></li>
          <li style={{ '--x': 930, '--y': 1230 }}><i>3</i><div><h3>They learn a trade</h3><p>Young people learn to sew, work they can earn from while they keep studying.</p></div></li>
          <li className="left" style={{ '--x': 900, '--y': 1650 }}><i>4</i><div><h3>They have a team</h3><p>In August 2026, donations bought the football club its jerseys and footballs.</p></div></li>
        </ol>
      </section>

      <section className="carousel" aria-roledescription="carousel" aria-label="What your support has done">
        <div className="lead"><h2>What your support<br />has done</h2><div className="arrows"><button aria-label="Previous" /><button aria-label="Next" /></div></div>
        <ul className="rail" tabIndex={0}>
          <li className="card"><Picture src="sewing-class-mirebalais-haiti" alt="Sewing students in Mirebalais, Haiti, holding up pieces they made" /><h3>The Mirebalais class graduated</h3><p>55 students took part in 2024. Before, learning a trade meant traveling to Port-au-Prince or Croix-des-Bouquets, and insecurity has made that difficult.</p></li>
          <li className="card tall sun"><b>102</b><p>young people learned to sew in Mirebalais, Jonc and Passe-Pilons in 2024.</p></li>
          <li className="card"><Picture src="sewing-graduates-jonc-haiti" alt="Young people in Jonc, Haiti, wearing clothes they sewed themselves" /><h3>So did the class in Jonc</h3><p>22 students finished in 2024. Lazare and Doulira wore suits and shirts they had sewn, and promised to teach others in the area.</p></li>
          <li className="card tall ink"><b>31</b><p>people received food packages after gangs forced them out of their homes: 25 adults and 6 children.</p></li>
          <li className="card"><Picture src="football-club-jerseys-and-balls-haiti" alt="Football club members in Haiti with new jerseys and footballs on a table" /><h3>The football club got its kit</h3><p>In August 2026, donations bought jerseys and footballs for the Football Club of Cesselesse.</p></li>
          <li className="card"><Picture src="sewing-class-passe-pilons-haiti" alt="Sewing students in yellow shirts behind their machines in Passe-Pilons, Haiti" /><h3>25 more trained in Passe-Pilons</h3><p>They were close to graduating at the end of 2024.</p></li>
        </ul>
      </section>

      <section className="strip" aria-label="Photos from our projects in Haiti">
        <ul>
          <li><Picture src="music-class-haiti" alt="Children playing recorders in a classroom in Haiti" /></li>
          <li><Picture src="students-in-school-uniform-haiti" alt="Students in white school uniforms in Haiti" /></li>
          <li><Picture src="haitian-flag-day-classroom" alt="Small children in red shirts holding the Haitian flag" /></li>
          <li><Picture src="student-at-sewing-machine-haiti" alt="A student working at a sewing machine in Haiti" /></li>
          <li><Picture src="football-club-cesselesse-haiti" alt="Boys of the Football Club of Cesselesse in Haiti" /></li>
        </ul>
        <ul>
          <li><Picture src="sewing-lesson-drouillard-haiti" alt="A teacher helping a student sew in Drouillard, Haiti" /></li>
          <li><Picture src="haitian-flag-day-children" alt="Children celebrating Haitian Flag Day on church steps" /></li>
          <li><Picture src="next-gen-students-haiti" alt="Students outside their school in Haiti" /></li>
          <li><Picture src="children-with-football-haiti" alt="Children with a football in a school yard in Haiti" /></li>
          <li><Picture src="community-children-haiti" alt="A large group of children under trees in Haiti" /></li>
        </ul>
      </section>

      <section id="places" className="folders">
        <h2>Open a folder to<br />see each project</h2>
        {/* Student numbers: 2024 annual report, and servetoimpact.org/next-gen-projects for Drouillard */}
        <ul>
          <Folder tab="55 students" text="The town has many schools but few places to learn a trade. The 2024 class has graduated." kind="Sewing" name="Mirebalais" />
          <Folder tab="22 students" text="Local schools stop at sixth grade, and many parents cannot pay for more. The 2024 class has graduated." kind="Sewing" name="Jonc" />
          <Folder tab="25 students" text="Most teenagers here had no way to keep studying and no paid work." kind="Sewing" name="Passe-Pilons" />
          <Folder tab="22 students" text="Our first sewing project, started in 2020. It gives young people somewhere to go in an area with constant gang violence." kind="Sewing" name="Drouillard" />
          <Folder tab="42 boys" text="The Football Club of Cesselesse is a safe place to train in an area surrounded by gang violence." kind="Football" name="Lilavois" />
          <Folder tab="$30 a month" text="Sponsors cover school enrollment, food and medical care. A professor volunteers to teach the children." kind="Sponsorship" name="School" />
        </ul>
      </section>

      <section className="carousel dark" aria-roledescription="carousel" aria-label="More about Serve to Impact">
        <div className="lead"><h2>Get to know us</h2><div className="arrows"><button aria-label="Previous" /><button aria-label="Next" /></div></div>
        <ul className="rail" tabIndex={0}>
          <li><Link className="door" href="/who-we-are"><Picture src="pierre-camy-destine" /><h3>Who we are</h3><p>A father and son from Haiti started this.</p></Link></li>
          <li><Link className="door" href="/next-gen-projects"><Picture src="student-at-sewing-machine-haiti" /><h3>Sewing projects</h3><p>Vocational training in four communities.</p></Link></li>
          <li><Link className="door" href="/sponsorship"><Picture src="students-outside-school-haiti" /><h3>Sponsor a child</h3><p>What $30 a month pays for.</p></Link></li>
          <li><Link className="door" href="/strategy"><Picture src="teacher-and-student-with-dress-haiti" /><h3>Strategy</h3><p>How we partner, educate and equip.</p></Link></li>
          <li><Link className="door" href="/community-projects"><Picture src="football-club-players-haiti" /><h3>Community projects</h3><p>Football, food, clean water and repairs.</p></Link></li>
          <li><Link className="door" href="/mission"><Picture src="next-gen-students-haiti" /><h3>Mission</h3><p>Why we work with teenagers.</p></Link></li>
          <li><Link className="door" href="/beliefs"><Picture src="boys-in-bow-ties-haiti" /><h3>Beliefs</h3><p>The Christian values behind the work.</p></Link></li>
          <li><Link className="door" href="/covid-19-response"><Picture src="handwashing-station-drouillard-haiti" /><h3>COVID-19 response</h3><p>A handwashing station in Drouillard.</p></Link></li>
          <li><Link className="door" href="/get-involved"><Picture src="community-children-haiti" /><h3>Get involved</h3><p>Ambassadors, trips and ways to partner.</p></Link></li>
        </ul>
      </section>

      <Faq title={<>Questions<br />people ask</>} items={faq} />

      <section id="donate" tabIndex={-1} aria-labelledby="donate-title">
        <div>
          <h2 id="donate-title">Make a donation</h2>
          <p>Give once or every month. You’ll get a tax receipt.</p>
          <p><a href="https://www.zeffy.com/donation-form/donate-to-make-a-difference-11954">Open the form on Zeffy</a></p>
        </div>
        <DonateForm />
      </section>
    </Site>
  );
}
