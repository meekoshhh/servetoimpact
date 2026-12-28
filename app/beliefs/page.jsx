import Site from '@/components/Site';
import { Next, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('beliefs');

export default function Beliefs() {
  return (
    <Site slug="beliefs" tone="ink">
      <section className="creed">
        <div className="stage">
          <div className="trophy" aria-hidden="true"><canvas /></div>
          <article><Title>What we<br />believe</Title><p>Serve to Impact is a Christian nonprofit. These beliefs guide how we choose projects in Haiti and how we treat the people in them.</p></article>
          <article><h2>The next generation</h2><p>The next generation is the future. We believe in investing in all of their needs, and in giving them the right tools to make an impact in their communities.</p></article>
          <article><h2>Sustainability</h2><p>We believe in acts of benevolence that promote sustainability, not dependency. We invest in infrastructure that helps communities support themselves, and we use local resources to do it.</p></article>
          <article><h2>People</h2><p>Everyone is created in God’s image and must be treated with value, dignity and respect. Everyone is born with a God-given potential that can be nurtured. We invest in people first, and we speak up for rights that meet basic needs.</p></article>
          <article><h2>Serving</h2><p>True impact can only be made through serving. We follow the model of servant leadership, where leaders are called to serve one another.</p></article>
          <article><h2>God</h2><p>God is the inspiration for our moral law and character. Our decisions should not violate God’s moral law, and our ethics should reflect godly values.</p></article>
          <div className="flash" aria-hidden="true"></div>
        </div>
      </section>
      <Next tone="blue" href="/next-gen-projects" label="Sewing" photo="student-at-sewing-machine-haiti" />
    </Site>
  );
}
