import Image from 'next/image';
import Header from '../components/Header';
import Scene from '../components/Scene';
import { Chrome, Tilt } from '../components/Motion';
import { projects } from './data';
import Contact from '../components/Contact';
import Reveal from '../components/Reveal';

const shapes = ['pose', 'wheel', 'book', 'road', 'scan', 'bars', 'eye', 'globe'];

export default function Page() {
  return <><Scene /><Chrome /><Header />
  <main id="top">
    <div className="hero" data-shape="globe" data-side="-1">
      <div className="photo"><Image src="/me.jpg" alt="Hassan Alhaj at his desk, lit in red and blue" fill priority sizes="(max-width: 820px) 100vw, 68vw" /></div>
      <div className="w in"><p className="meta">SOFTWARE ENGINEERING / AI / COMPUTER VISION</p><h1>Engineering <em>ideas</em> into <em>intelligent experiences.</em></h1>
      <p className="d">I’m Hassan, a software developer exploring the intersection of artificial intelligence, computer vision, and modern software engineering. I build interactive experiences and intelligent applications that solve practical problems.</p>
      <div className="row"><a className="btn f" href="#work">Explore My Work ↗</a><a className="btn" href="#contact">Let’s Connect</a></div></div></div>
    <div className="ticker" aria-hidden><div>{[0, 1].map(k => <span key={k}>Computer vision <i /> Machine learning <i /> Full-stack web <i /> Agentic AI <i /> Data analytics <i /></span>)}</div></div>
    <section id="work"><div className="w"><h2>Selected <em>work</em></h2>
      {projects.map(([name, text, features, tags, svg], i) => <Reveal key={name} shape={shapes[i]} flip={i % 2 === 1}>
        <Tilt><svg viewBox="0 0 400 320" role="img" aria-label={`${name} illustration`} dangerouslySetInnerHTML={{ __html: svg }} /></Tilt>
        <div><h3>{name}</h3><p>{text}</p><ul>{features.map(f => <li key={f}>{f}</li>)}</ul><p className="tags">{tags}</p></div></Reveal>)}
      <a className="btn" href="https://github.com/hassanelhaj" target="_blank" rel="noopener">See more on GitHub ↗</a>
    </div></section>
<section id="about" data-shape="globe"><div className="w two"><h2>Curiosity drives the <em>engineering.</em></h2><div>
<p>I’m a BCA (Honours) student at Gujarat University, and I learn best by building. A concept makes sense to me once I’ve turned it into something that runs.</p>
<p>My work sits around computer vision, machine learning and full-stack web development, and I’m now exploring agentic AI. I want what I make to be useful to real people, and I keep improving how I make it.</p></div></div></section>

<section id="expertise" data-shape="wave"><div className="w"><h2>Technical <em>expertise</em></h2><dl>
<div><dt>Programming</dt><dd>Python, Java, JavaScript, TypeScript, HTML, CSS</dd></div>
<div><dt>Frontend</dt><dd>React, Next.js, Tailwind CSS, responsive UI development</dd></div>
<div><dt>Artificial intelligence</dt><dd>Machine learning, computer vision, MediaPipe, AI application development, agentic AI exploration</dd></div>
<div><dt>Data analytics</dt><dd>SQL, Excel, Power BI, Pandas, NumPy, Matplotlib, Seaborn</dd></div>
<div><dt>Backend and tools</dt><dd>FastAPI, Firebase, Git, GitHub</dd></div></dl></div></section>

<section><div className="w"><h2>Engineering <em>philosophy</em></h2><ul className="ph"><li>Build to understand.</li><li>Engineer with purpose.</li><li>Learn through experimentation.</li><li>Design for real-world problems.</li><li>Keep evolving.</li></ul></div></section>

<Contact />
  </main><footer><div className="w">© 2026 Hassan Alhaj. I don’t just explore technology. I build with it.</div></footer></>;
}
