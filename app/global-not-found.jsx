import Link from '@/components/Link';
import Picture from '@/components/Picture';
import Document, { icons } from '@/components/Document';
import Site from '@/components/Site';
import { Next, Orbit, Title } from '@/components/scenes';

export const metadata = { title: 'Page Not Found | Serve to Impact', description: 'This page does not exist or has moved. Find our projects in Haiti, sponsor a child or make a donation.', icons };

export default function NotFound() {
  return (
    <Document><Site tone="blue">
      <section className="cover" data-move="carry">
        <div className="stage blue">
          <Title>We can’t<br />find that<br />page</Title>
          <p className="blurb">The address may be mistyped, or the page has moved. The menu above has everything on the site.</p>
          <Link className="pill sponsor" href="/">Go to the home page</Link>
          <Orbit cards={[['haiti-1', 'AYITI'], ['next-gen-students-haiti'], ['sewing-1', 'KOUTI'], ['football-club-players-haiti'], ['school-3', 'LEKÒL'], ['music-class-haiti'], ['football-1', 'FOUTBÒL'], ['haiti-5']]} />
          <div className="object"><Picture className="thing" src="suitcase" first alt="Carved wooden suitcase with the flag of Haiti spilling out of it" /></div>
          <p className="sentence">This page is gone, but the work in Haiti goes on.</p>
        </div>
      </section>
      <section className="shout">
        <h2>Were you looking for one of these?</h2>
        <Link href="/next-gen-projects">Sewing projects</Link>
        <Link href="/sponsorship">Sponsor a child</Link>
        <Link href="/community-projects">Community projects</Link>
        <Link href="/who-we-are">Who we are</Link>
      </section>
      <Next tone="sun" href="/donate" label="Donate" photo="haitian-flag-day-children" />
    </Site></Document>
  );
}
