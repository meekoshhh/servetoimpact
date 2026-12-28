import DonateForm from '@/components/DonateForm';
import Picture from '@/components/Picture';
import Site from '@/components/Site';
import { Faq, Next, Title } from '@/components/scenes';
import { metadataOf } from '@/lib/site';

export const metadata = metadataOf('donate');

const faq = [
  { q: 'Is my donation tax-deductible?', a: 'Yes. Serve to Impact, Inc. is a registered 501(c)(3) nonprofit, tax ID 83-2690705. You’ll get a tax receipt.' },
  { q: 'Can I give every month?', a: 'Yes. Choose Monthly on the form.' },
  { q: 'The form is not loading. What can I do?', a: <><a href="https://www.zeffy.com/donation-form/donate-to-make-a-difference-11954">Open the form on Zeffy</a>, the service that handles our donations.</> },
  { q: 'Where can I see how money was spent?', a: <>In our <a href="https://servetoimpact.org/s/2024-Annual-Report.pdf">2024 annual report</a>.</> },
];

export default function Donate() {
  return (
    <Site slug="donate" tone="sun" faq={faq}>
      <section className="give">
        <div id="donate">
          <div>
            <Title>Donate to help children in Haiti</Title>
            <p>Your gift pays for sewing classes, school, food and the football club. In 2024, 77% of the money went to projects and 23% to administration.</p>
          </div>
          <DonateForm />
        </div>
        <div className="object"><Picture className="thing" src="bust" first alt="Carved wooden sculpture of a smiling child wrapped in the flag of Haiti" /></div>
      </section>
      <Faq title={<>Good<br />to know</>} items={faq} open />
      <Next tone="red" href="/sponsorship" label="Sponsor" photo="music-class-haiti" />
    </Site>
  );
}
