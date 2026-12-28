import { Children } from 'react';
import Link from './Link';
import Picture from './Picture';

// The main heading. Each word rises into place with CSS alone, so the first screen never waits for a script.
export function Title({ children }) {
  let n = 0;
  return <h1>{Children.toArray(children).map((part) => (typeof part !== 'string' ? part : part.split(/(\s+)/).filter(Boolean).map((w) => (w.trim() ? <span className="word" key={n}><span style={{ '--i': n++ }}>{w}</span></span> : ' '))))}</h1>;
}

// A decorative card, with an optional Haitian Creole word across it.
export function Poster({ src, word, style }) {
  return <div className="poster" style={style}><Picture src={src} sizes="(max-width: 800px) 135px, 17vw" />{word && <b style={{ '--n': word.length }}>{word}</b>}</div>;
}

// The cards that travel behind the sculpture: [picture, word]
export const Orbit = ({ cards }) => <div className="orbit" aria-hidden="true">{cards.map(([src, word]) => <Poster key={src} src={src} word={word} />)}</div>;

export const Folder = ({ tab, text, kind, name }) => (
  <li><button className="folder" aria-expanded="false"><span className="tab">{tab}</span><span className="paper">{text}</span><span className="front"><span className="kind">{kind}</span><span className="name">{name}</span><i /></span></button></li>
);

export const Faq = ({ title, items, open }) => (
  <section className="faq">
    <h2>{title}</h2>
    <div>{items.map(({ q, a }, i) => <details key={q} open={open && i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>
);

export const Next = ({ tone, href, label, photo }) => <Link className={`next ${tone}`} href={href}><div><span>Next</span><b>{label}</b></div><Poster src={photo} /></Link>;
