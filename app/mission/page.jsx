import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('mission');

export default function Mission() {
  return (
    <Site slug="mission" tone="sun">
      <section className="cover" data-move="lift">
        <div className="stage sun">
          <Title>Why we work<br />with teenagers<br />in Haiti</Title>
          <p className="blurb">Many sponsorship programs in Haiti stop at about age eight. Older children miss out at the age when a first skill matters most.</p>
          <Link className="pill sponsor" href="/next-gen-projects">See the sewing projects</Link>
          <Orbit cards={[['next-gen-students-haiti'], ['sewing-2'], ['students-outside-school-haiti'], ['school-3', 'LEKÒL'], ['football-club-players-haiti'], ['haiti-4'], ['student-at-sewing-machine-haiti'], ['school-5']]} />
          <div className="object stand"><Picture className="thing" src="teen" first alt="Carved wooden sculpture of a teenage girl wearing a blue and red headscarf" /></div>
          <p className="sentence">Our mission: equipping the next generation to become agents of change in their communities.</p>
        </div>
      </section>
      <section className="spin">
        <div className="stage">
          <p className="sentence">School in Haiti takes years, and a degree does not guarantee a job.</p>
          <div className="holder"><div className="box">
              <div className="face sun"><i className="bg" /><p className="fact"><span><span>To finish school</span></span><b><span>13 years</span></b></p><Picture className="bust" src="teen" /></div>
              <div className="face blue"><p className="fact"><span><span>Then university</span></span><b><span>4 or 5 more</span></b></p><Picture className="bust" src="teen-blue" /></div>
              <div className="face red"><p className="fact"><span><span>Still living off parents</span></span><b><span>At age 30</span></b></p><Picture className="bust" src="teen-red" /></div>
              <div className="face ink"><img className="flame" src="/logo.svg" alt="" width="600" height="671" /><p className="mission">A trade lets them earn sooner.</p></div>
          </div></div>
        </div>
      </section>
      <section className="read"><div className="stage"><p>Teenagers <Picture src="next-gen-students-haiti" className="pic" sizes="10vw" /> aged 12 to 17 are at risk of being drawn into gangs, according to United Nations research. Many face abuse and violence. Girls often end up doing unpaid work at home. <Picture src="student-at-sewing-machine-haiti" className="pic" sizes="10vw" /> We want them to have <Link href="/next-gen-projects">a trade</Link> and somewhere safe to learn it.</p></div></section>
      <Next tone="blue" href="/strategy" label="Strategy" photo="teacher-and-student-with-dress-haiti" />
    </Site>
  );
}
