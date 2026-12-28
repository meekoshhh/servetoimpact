import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Folder, Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('strategy');

export default function Strategy() {
  return (
    <Site slug="strategy" tone="grey">
      <section className="cover" data-move="turn">
        <div className="stage grey">
          <Title>We partner,<br />educate<br />and equip.</Title>
          <p className="blurb">Young people in Haiti get early training in a trade that fits what they are good at and what their community needs.</p>
          <Link className="pill sponsor" href="/next-gen-projects">See where we work</Link>
          <Orbit cards={[['community-children-haiti'], ['music-class-haiti'], ['sewing-3'], ['teacher-and-student-with-dress-haiti'], ['school-1'], ['sewing-class-passe-pilons-haiti'], ['boys-in-bow-ties-haiti'], ['sewing-1', 'KOUTI']]} />
          <div className="object"><Picture className="thing" src="wrists" first alt="Three carved wooden hands gripping each other by the wrist, with yellow, blue and red cuffs" /></div>
          <p className="sentence">We believe change in a country has to come from inside it.</p>
        </div>
      </section>
      <section className="work three" aria-label="Partner, educate, equip">
        <div className="stage"><div className="track">
            <article className="panel told sun">
              <div className="head"><p>First</p><h2>Partner</h2><p className="say">We work through local churches and schools. They hold communities together and already know which young people are struggling. Their buildings give our classes somewhere to meet.</p><ul><li>Churches</li><li>Schools</li></ul></div>
              <div className="shots"><figure><Picture src="community-children-haiti" alt="Children and young people under the trees in Haiti" /></figure><figure><Picture src="haitian-flag-day-children" alt="Children on church steps celebrating Haitian Flag Day" /></figure><figure><Picture src="boys-in-bow-ties-haiti" alt="Boys in white shirts and bow ties in Haiti" /></figure></div>
            </article>
            <article className="panel told blue">
              <div className="head"><p>Then</p><h2>Educate</h2><p className="say">We choose students together with the church or school and sponsor their training. We support formal school, but most of our effort goes into trades.</p><ul><li>Haitian education specialist</li></ul></div>
              <div className="shots"><figure><Picture src="music-class-haiti" alt="Children playing recorders in a classroom in Haiti" /></figure><figure><Picture src="teacher-and-student-with-dress-haiti" alt="A teacher and a student in Haiti holding up a yellow dress" /></figure><figure><Picture src="students-outside-school-haiti" alt="Students in uniform outside a school in Haiti" /></figure></div>
            </article>
            <article className="panel told red">
              <div className="head"><p>Finally</p><h2>Equip</h2><p className="say">Students leave with a skill they can earn from. We want them to use it at home and lead others.</p><ul><li>102 students in 2024</li><li>2 classes graduated</li></ul></div>
              <div className="shots"><figure><Picture src="sewing-graduates-jonc-haiti" alt="Young people from the Jonc sewing project in clothes they made" /></figure><figure><Picture src="student-at-sewing-machine-haiti" alt="A student at a sewing machine in Haiti" /></figure><figure><Picture src="sewing-class-passe-pilons-haiti" alt="Sewing students behind their machines in Passe-Pilons, Haiti" /></figure></div>
            </article>
        </div></div>
      </section>
      <section className="folders">
        <h2>What they learn<br />besides a trade</h2>
        <ul>
          <Folder tab="1 of 4" text="How to respond to trauma and heal from it, along with personal and spiritual growth." kind="Taught alongside sewing" name="Heart and faith" />
          <Folder tab="2 of 4" text="How to look after their bodies, keep clean and protect themselves from disease." kind="Taught alongside sewing" name="Health" />
          <Folder tab="3 of 4" text="Careers, earning, and starting a business with what is around them. We also hope to offer small loans for start-up ideas." kind="Taught alongside sewing" name="Money and work" />
          <Folder tab="4 of 4" text="Their rights and duties as citizens, and what they owe one another." kind="Taught alongside sewing" name="Civic life" />
        </ul>
      </section>
      <Next tone="sun" href="/beliefs" label="Beliefs" photo="boys-in-bow-ties-haiti" />
    </Site>
  );
}
