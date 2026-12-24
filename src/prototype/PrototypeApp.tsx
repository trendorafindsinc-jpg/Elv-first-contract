import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import PrototypeWorld from './PrototypeWorld';

const chapters = [
  { id: 'origin', no: '01', label: 'ORIGIN', kicker: 'A CONNECTED WORLD', title: <>Everything begins<br /><em>with a signal.</em></>, copy: 'A connected world is not an accident. It is engineered — layer by layer, system by system.' },
  { id: 'sky', no: '02', label: 'ATMOSPHERE', kicker: 'FROM DISTANCE TO DETAIL', title: <>Intelligence moves<br /><em>through everything.</em></>, copy: 'Invisible networks link people, places and the systems that keep modern life moving.' },
  { id: 'city', no: '03', label: 'CITY', kicker: 'THE BUILT ENVIRONMENT', title: <>A smarter city starts<br /><em>beneath the surface.</em></>, copy: 'Every responsive space depends on infrastructure planned with precision and built to work together.' },
  { id: 'building', no: '04', label: 'BUILDING', kicker: 'SYSTEMS THAT WORK AS ONE', title: <>One building.<br /><em>One intelligent system.</em></>, copy: 'Security, access, fire detection, communications and automation — connected by design.' },
  { id: 'network', no: '05', label: 'NETWORK CORE', kicker: 'THE NERVOUS SYSTEM', title: <>Every connection<br /><em>has a purpose.</em></>, copy: 'Structured cabling, fibre and network infrastructure make dependable operations possible.' },
  { id: 'command', no: '06', label: 'COMMAND', kicker: 'TOTAL VISIBILITY', title: <>See the whole picture.<br /><em>Take control.</em></>, copy: 'Integrated systems turn complex infrastructure into a coordinated environment.' },
];

export default function PrototypeApp() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('origin');
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduced(media.matches);
    syncMotion();
    media.addEventListener?.('change', syncMotion);
    return () => media.removeEventListener?.('change', syncMotion);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        const marker = window.innerHeight * .55;
        let current = 'origin';
        for (const c of chapters) {
          const el = document.getElementById(c.id);
          if (el && el.getBoundingClientRect().top <= marker) current = c.id;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

  return <main className="prototype">
    <div className="world-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 2, 16], fov: 48 }} gl={{ antialias: false, powerPreference: 'high-performance' }}>
        <PrototypeWorld progress={progress} reducedMotion={reduced} />
      </Canvas>
    </div>
    <header className="proto-header">
      <a className="proto-brand" href="#origin"><span className="proto-mark">C</span><span><b>CPS<span>.</span></b><small>COSMIQUE PERFECT SOLUTIONS</small></span></a>
      <nav>{chapters.map(c => <button key={c.id} className={active === c.id ? 'selected' : ''} onClick={() => jump(c.id)}>{c.no} <span>{c.label}</span></button>)}</nav>
      <a className="proto-contact" href="mailto:dapsydope@gmail.com?subject=CPS%20Project%20Enquiry">START A PROJECT <ArrowUpRight size={14}/></a>
    </header>
    <div className="proto-progress"><span style={{ transform: `scaleX(${progress})` }}/></div>
    <div className="proto-index"><span>{String(Math.min(6, Math.floor(progress * 6) + 1)).padStart(2,'0')}</span> / 06</div>
    {chapters.map((c, i) => <section className={`proto-chapter proto-chapter-${i+1}`} id={c.id} key={c.id}>
      <div className="proto-copy">
        <p className="proto-kicker"><i/> {c.kicker}</p>
        <p className="proto-number">{c.no} <span>—</span> {c.label}</p>
        <h1>{c.title}</h1>
        <p className="proto-description">{c.copy}</p>
        {i === 0 && <button className="proto-scroll" onClick={() => jump('sky')}>ENTER THE JOURNEY <span><ArrowDown size={16}/></span></button>}
        {i === 3 && <div className="proto-tags"><span>CCTV</span><span>ACCESS CONTROL</span><span>FIRE DETECTION</span><span>INTERCOM</span><span>PA SYSTEMS</span><span>AUTOMATION</span></div>}
        {i === 4 && <p className="proto-micro">FIBRE OPTICS / STRUCTURED CABLING / NETWORKS</p>}
        {i === 5 && <a className="proto-scroll" href="mailto:dapsydope@gmail.com?subject=CPS%20Project%20Enquiry">DISCUSS YOUR PROJECT <span><ArrowUpRight size={16}/></span></a>}
      </div>
      <span className="proto-side-label">{c.label}</span>
    </section>)}
    <footer className="proto-footer"><span>CPS. / COSMIQUE PERFECT SOLUTIONS</span><span>4 AJIBOWU STREET, THOMAS ESTATE, AJAH, LAGOS</span><a href="tel:+2348032212968">+234 803 221 2968</a></footer>
  </main>;
}