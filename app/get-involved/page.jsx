import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Folder, Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('get-involved');

export default function GetInvolved() {
  return (
    <Site slug="get-involved" tone="sun">
      <section className="cover" data-move="sway">
        <div className="stage sun">
          <Title>Stand with<br />Haiti’s children</Title>
          <p className="blurb">You can support the work with money, or with your time and your voice.</p>
          <a className="pill sponsor" href="mailto:admin@servetoimpact.org?subject=I%20would%20like%20to%20help">Email us</a>
          <Orbit cards={[['haitian-flag-day-children'], ['haitian-flag-day-desks'], ['community-children-haiti'], ['haiti-1', 'AYITI'], ['haitian-flag-day-classroom'], ['haiti-4'], ['students-in-school-uniform-haiti'], ['haiti-6']]} />
          <div className="object stand"><Picture className="thing" src="arm" first alt="Carved wooden arm holding up the flag of Haiti" /></div>
          <p className="sentence">Tell your church, sponsor a child, or pray for the people who run the projects.</p>
        </div>
      </section>
      <section className="folders">
        <h2>Pick the way<br />that suits you</h2>
        <ul>
          <Folder tab="Any time" text="Tell your friends, church or school what is happening, and help us find supporters." kind="Your voice" name="Become an ambassador" />
          <Folder tab="$30 a month" text="It covers school, medical care and food for one child in Haiti." kind="Your money" name="Sponsor a child" />
          <Folder tab="Paused" text="Visitors see and take part in every project. Trips are paused for now. Email us and we’ll add you to the list." kind="Your time" name="Take an impact trip" />
          <Folder tab="Churches and schools" text="If you lead a church, school or organization with the same aim, we would like to hear from you." kind="Your organization" name="Partner with us" />
          <Folder tab="Any time" text="Pray for the students, for the local leaders who run the projects, and for peace in Haiti." kind="Your prayers" name="Pray" />
          <Folder tab="Instagram and Facebook" text="Follow @servetoimpact and share what the students are making." kind="Your followers" name="Share our posts" />
        </ul>
      </section>
      <section className="shout">
        <h2>Write or call</h2>
        <a href="mailto:admin@servetoimpact.org">admin@servetoimpact.org</a>
        <a href="tel:+17543007026">(754) 300-7026</a>
      </section>
      <Next tone="blue" href="/donate" label="Donate" photo="students-in-school-uniform-haiti" />
    </Site>
  );
}
