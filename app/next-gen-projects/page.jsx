import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Faq, Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('next-gen-projects');

const faq = [
  { q: 'Where in Haiti are the sewing classes?', a: 'In Drouillard, Mirebalais, Passe-Pilons and Jonc. The first one opened in Drouillard in 2020.' },
  { q: 'Who can join?', a: 'Teenagers and young adults. We choose students together with the local church or school and sponsor their training.' },
  { q: 'How many students took part in 2024?', a: <>102: 55 in Mirebalais, 25 in Passe-Pilons and 22 in Jonc. The Mirebalais and Jonc classes graduated that year. The numbers are in our <a href="https://servetoimpact.org/s/2024-Annual-Report.pdf">2024 annual report</a>.</> },
  { q: 'What do students learn besides sewing?', a: <>Health, money and work, civic life, and how to respond to trauma. <Link href="/strategy">Read how we teach</Link>.</> },
];

export default function NextGenProjects() {
  return (
    <Site slug="next-gen-projects" tone="sun" faq={faq}>
      <section className="cover" data-move="stitch">
        <div className="stage sun">
          <Title>Vocational<br />training in Haiti,<br />by sewing</Title>
          <p className="blurb">We run sewing projects in four communities where teenagers have few ways to learn a trade.</p>
          <Link className="pill sponsor" href="/donate">Support a class</Link>
          <Orbit cards={[['sewing-class-mirebalais-haiti'], ['sewing-2'], ['sewing-lesson-drouillard-haiti'], ['sewing-5'], ['sewing-graduates-jonc-haiti'], ['sewing-1', 'KOUTI'], ['sewing-class-passe-pilons-haiti'], ['sewing-6']]} />
          <div className="object"><Picture className="thing" src="machine" first alt="Carved wooden sewing machine stitching the flag of Haiti" /></div>
          <p className="sentence">In 2024, 102 young people learned to sew, and two classes graduated.</p>
        </div>
      </section>
      <section className="work four" aria-label="The four sewing projects">
        <div className="stage"><div className="track">
            <article className="panel told blue">
              <div className="head"><p>Central Plateau</p><h2>Mirebalais</h2><p className="say">Many schools, very few places to learn a trade. Young people used to travel to Port-au-Prince or Croix-des-Bouquets for training, until insecurity made that difficult.</p><ul><li>55 students</li><li>Graduated in 2024</li></ul></div>
              <div className="shots"><figure><Picture src="sewing-class-mirebalais-haiti" alt="Sewing students in Mirebalais, Haiti, holding up their work" /></figure><figure><Picture src="student-at-sewing-machine-haiti" alt="A student at a sewing machine in Haiti" /></figure><figure><Picture src="sewing-5" /></figure></div>
            </article>
            <article className="panel told red">
              <div className="head"><p>Croix-des-Bouquets</p><h2>Jonc</h2><p className="say">The local schools stop at sixth grade. After that, many parents cannot pay for secondary school, and leaving the area is not safe.</p><ul><li>22 students</li><li>Graduated in 2024</li></ul></div>
              <div className="shots"><figure><Picture src="sewing-graduates-jonc-haiti" alt="Young people from the Jonc sewing project in clothes they made" /></figure><figure><Picture src="sewing-4" /></figure><figure><Picture src="sewing-6" /></figure></div>
            </article>
            <article className="panel told sun">
              <div className="head"><p>Gascogne, Mirebalais</p><h2>Passe-Pilons</h2><p className="say">Most teenagers here cannot carry on with school and have no paid work. The class was close to graduating at the end of 2024.</p><ul><li>25 students</li></ul></div>
              <div className="shots"><figure><Picture src="sewing-class-passe-pilons-haiti" alt="Sewing students behind their machines in Passe-Pilons, Haiti" /></figure><figure><Picture src="sewing-2" /></figure><figure><Picture src="sewing-3" /></figure></div>
            </article>
            <article className="panel told blue">
              <div className="head"><p>Where it started</p><h2>Drouillard</h2><p className="say">Our first sewing project opened here in 2020. Gang violence is a constant problem, and the class gives young people somewhere else to be.</p><ul><li>22 students</li><li>Since 2020</li></ul></div>
              <div className="shots"><figure><Picture src="sewing-lesson-drouillard-haiti" alt="A teacher helping a student sew in Drouillard, Haiti" style={{ objectPosition: '50% 52%' }} /></figure><figure><Picture src="sewing-1" /></figure><figure><Picture src="school-6" /></figure></div>
            </article>
        </div></div>
      </section>
      <section className="night">
        <div className="stage">
          <Picture className="room" src="suits" alt="Two burgundy suits on tailor's forms, lit in a dark workshop" />
          <h2>They sewed<br />their own suits.</h2>
          <p>Lazare and Doulira finished the course in Jonc. When a local pastor interviewed them, they explained how they had made the vest, shirts, red tie and suit they were wearing. They promised to teach others in the area to sew.</p>
        </div>
      </section>
      <Faq title={<>About<br />the classes</>} items={faq} open />
      <Next tone="red" href="/community-projects" label="Community" photo="football-club-cesselesse-haiti" />
    </Site>
  );
}
