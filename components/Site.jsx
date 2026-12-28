import { pageOf } from '@/lib/site';
import { schemaOf } from '@/lib/schema';
import Footer from './Footer';
import Header from './Header';
import Motion from './Motion';
import Picture from './Picture';

// The frame every page sits in. It is part of the page, not of the layout, so the opening plays again on each page.
export default function Site({ slug, tone, faq, children }) {
  const home = slug === '', known = slug !== undefined;
  return (
    <div className={home ? 'site home' : `site page tone-${tone}`}>
      {known && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOf(slug, faq)).replace(/</g, '\\u003c') }} />}
      <div id="veil" aria-hidden="true">
        {home && <><Picture className="ribbon one" src="ribbon" /><Picture className="ribbon two" src="ribbon" />
          <div className="mark"><img src="/logo.svg" alt="" width="60" height="67" /><p><span>Serve to Impact</span></p></div></>}
      </div>
      <a className="skip" href={home ? '#donate' : '#main'}>{home ? 'Skip to donate' : 'Skip to content'}</a>
      <Header slug={slug} />
      <div className="scrim" aria-hidden="true" />
      <main id={home ? 'top' : 'main'} tabIndex={home ? undefined : -1}>{children}</main>
      <Footer updated={known ? pageOf(slug).updated : undefined} />
      <Motion />
    </div>
  );
}
