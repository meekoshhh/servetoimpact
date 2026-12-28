import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Next, Orbit, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('covid-19-response');

export default function Covid19Response() {
  return (
    <Site slug="covid-19-response" tone="blue">
      <section className="cover" data-move="lift">
        <div className="stage blue">
          <Title>A place to<br />wash hands<br />in Drouillard</Title>
          <p className="blurb">In 2020 we put a chlorinated handwashing station at a local school and opened it to the whole community.</p>
          <Orbit cards={[['handwashing-station-drouillard-haiti'], ['handwashing-station-water-tank-haiti'], ['handwashing-station-sink-haiti'], ['haiti-6'], ['handwashing-station-in-use-haiti'], ['school-2'], ['community-children-haiti']]} />
          <div className="object stand"><Picture className="thing" src="water" first alt="Two carved wooden hands catching a stream of water" /></div>
          <p className="sentence">Drouillard had nothing to fight the virus with. So we brought clean water.</p>
        </div>
      </section>
      <section className="read"><div className="stage"><p>Haiti <a href="https://www.paho.org/fr/nouvelles/23-3-2020-haiti-annonce-ses-2-premiers-cas-confirmes-covid-19">confirmed its first two cases</a> in March 2020 <Picture src="handwashing-station-in-use-haiti" className="pic" sizes="10vw" /> and closed its borders, schools and churches. By the summer there were more than 5,000, and the country was about to open again. <Picture src="handwashing-station-drouillard-haiti" className="pic" sizes="10vw" /> We partnered with a school in Drouillard so its students and neighbors could wash their hands safely.</p></div></section>
      <section className="duo one" aria-label="The handwashing station">
            <article className="panel told sun">
              <div className="head"><p>Drouillard, 2020</p><h2>The station</h2><p className="say">A tank feeds sinks along the school wall. We also wanted to get people talking about why handwashing matters.</p><ul><li>Chlorinated water</li><li>Open to everyone</li></ul></div>
              <div className="shots"><figure><Picture src="handwashing-station-drouillard-haiti" alt="Women and a child washing their hands at the station in Drouillard, Haiti" /></figure><figure><Picture src="handwashing-station-water-tank-haiti" alt="The water tank that supplies the station" /></figure><figure><Picture src="handwashing-station-in-use-haiti" alt="Someone washing their hands at one of the sinks" /></figure></div>
            </article>
      </section>
      <Next tone="red" href="/next-gen-projects" label="Sewing" photo="sewing-lesson-drouillard-haiti" />
    </Site>
  );
}
