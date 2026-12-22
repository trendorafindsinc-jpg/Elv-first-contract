import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Cable, Camera, Cpu, Menu, Network, RadioTower, ShieldCheck, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import JourneyScene from './JourneyScene';

const chapters = [
  { id: 'origin', number: '01', eyebrow: 'THE BIGGER PICTURE', title: 'It begins with a connected world.', copy: 'Every intelligent environment starts with a vision: systems that communicate, spaces that respond, and infrastructure built to work as one.', tag: 'THE ORIGIN' },
  { id: 'atmosphere', number: '02', eyebrow: 'FROM VISION TO REALITY', title: 'A world moving in sync.', copy: 'We bring the invisible architecture of modern life into focus — the networks, signals and intelligence that keep people and places connected.', tag: 'THE CONNECTION' },
  { id: 'city', number: '03', eyebrow: 'BUILT INTO THE EVERYDAY', title: 'The city is only as smart as its systems.', copy: 'Behind every responsive building is a carefully engineered foundation. We plan and integrate the technologies that make places safer, smarter and more efficient.', tag: 'THE BUILT ENVIRONMENT' },
  { id: 'building', number: '04', eyebrow: 'INTELLIGENCE IN EVERY LAYER', title: 'One building. Many systems. One experience.', copy: 'From CCTV and access control to fire detection, structured cabling, intercom, public address and building automation — every layer is designed to work together.', tag: 'THE INTELLIGENT BUILDING' },
  { id: 'network', number: '05', eyebrow: 'THE NERVOUS SYSTEM', title: 'Make every connection count.', copy: 'Reliable infrastructure is the backbone of intelligent operations. We bring order to the complexity of racks, switches, fibre optics and structured networks.', tag: 'THE NETWORK CORE' },
  { id: 'command', number: '06', eyebrow: 'TOTAL VISIBILITY. BETTER CONTROL.', title: 'Everything comes together.', copy: 'A unified view turns separate technologies into a coordinated environment — giving teams the clarity to monitor, manage and respond with confidence.', tag: 'THE COMMAND CENTRE' },
];

const capabilities = [
  { icon: Camera, title: 'Video surveillance', text: 'CCTV design, coverage planning and monitoring.' },
  { icon: ShieldCheck, title: 'Access control', text: 'Smarter entry management and secure movement.' },
  { icon: RadioTower, title: 'Fire & life safety', text: 'Detection and notification systems for safer spaces.' },
  { icon: Cable, title: 'Structured cabling', text: 'The physical foundation for dependable connectivity.' },
  { icon: Network, title: 'Networking & fibre', text: 'High-performance data infrastructure.' },
  { icon: Cpu, title: 'Building automation', text: 'Integrated systems that make buildings responsive.' },
];

export default function App() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('origin');
  const [menuOpen, setMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const chapterIds = useMemo(() => chapters.map(c => c.id), []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener?.('change', updateMotion);
    return () => media.removeEventListener?.('change', updateMotion);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        const midpoint = window.innerHeight * 0.55;
        let current = 'origin';
        for (const id of chapterIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= midpoint) current = id;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [chapterIds]);

  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.chapter-content, .hero-content').forEach((element) => {
        gsap.fromTo(element, { y: 42, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: element.closest('section'), start: 'top 72%', once: true },
        });
      });
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return <main>
    <JourneyScene progress={progress} reducedMotion={reducedMotion} />
    <div className="grain" />
    <header className="topbar">
      <button className="brand" onClick={() => jumpTo('origin')} aria-label="Back to beginning">
        <span className="brand-mark"><span /></span>
        <span className="brand-copy"><strong>CPS<span>.</span></strong><small>COSMIQUE PERFECT SOLUTIONS</small></span>
      </button>
      <nav className="desktop-nav" aria-label="Main navigation">
        {chapters.map(c => <button key={c.id} className={active === c.id ? 'nav-link active' : 'nav-link'} onClick={() => jumpTo(c.id)}>{c.number} <span>{c.tag.replace('THE ', '')}</span></button>)}
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      <button className="top-cta" onClick={() => jumpTo('contact')}>LET'S TALK <ArrowUpRight size={14} /></button>
    </header>

    {menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{chapters.map(c => <button key={c.id} onClick={() => jumpTo(c.id)}>{c.number} — {c.tag}</button>)}</nav>}

    <div className="progress-track"><span style={{ transform: `scaleX(${progress})` }} /></div>
    <div className="journey-counter"><span>{String(Math.min(6, Math.floor(progress * 6) + 1)).padStart(2, '0')}</span><i />06</div>

    <section className="chapter hero" id="origin">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-dot" /> COSMIQUE PERFECT SOLUTIONS / CPS</p>
        <h1>THE WORLD<br /><em>WORKS BETTER</em><br />WHEN IT'S CONNECTED.</h1>
        <p className="hero-copy">We engineer the systems behind safer spaces, smarter buildings and seamless operations.</p>
        <button className="round-link" onClick={() => jumpTo('atmosphere')}><span>EXPLORE THE JOURNEY</span><i><ArrowDown size={17} /></i></button>
      </div>
      <div className="hero-index"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /></div>
      <div className="hero-side-note">DESIGNING THE<br />INFRASTRUCTURE<br />OF WHAT'S NEXT</div>
    </section>

    {chapters.slice(1).map((c, index) => <section className={`chapter chapter-${index + 2}`} id={c.id} key={c.id}>
      <div className="chapter-content">
        <div className="chapter-meta"><span>{c.number} / 06</span><span>{c.tag}</span></div>
        <p className="eyebrow">{c.eyebrow}</p>
        <h2>{c.title}</h2>
        <p className="chapter-copy">{c.copy}</p>
        {c.id === 'building' && <div className="capability-grid">{capabilities.map(({ icon: Icon, title, text }) => <article className="capability" key={title}><Icon size={17} /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>}
        {c.id === 'network' && <div className="signal-line"><span /><span /><span /><span /><span /><b>CONNECTED / VERIFIED / READY</b></div>}
        {c.id === 'command' && <div className="system-status"><span className="status-pulse" /> SYSTEMS INTEGRATED <span className="status-divider" /> READY FOR WHAT'S NEXT</div>}
      </div>
      <div className="chapter-edge">{c.number}<span>—</span>06</div>
    </section>)}

    <section className="contact-section" id="contact">
      <div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" />
      <div className="contact-content">
        <p className="eyebrow"><span className="eyebrow-dot" /> THE NEXT CONNECTION STARTS HERE</p>
        <h2>LET'S BUILD<br /><em>WHAT'S NEXT.</em></h2>
        <p>Have a project in mind? Let's talk about the infrastructure that will bring it to life.</p>
        <div className="contact-actions"><a className="contact-button" href="mailto:dapsydope@gmail.com?subject=Project%20Enquiry%20-%20CPS">EMAIL CPS <ArrowUpRight size={16} /></a><a className="contact-button" href="tel:+2348032212968">CALL CPS <ArrowUpRight size={16} /></a></div>
        <div className="contact-details"><a href="mailto:dapsydope@gmail.com">dapsydope@gmail.com</a><a href="tel:+2348032212968">+234 803 221 2968</a><span>4 Ajibowu Street, Thomas Estate, Ajah, Lagos, Nigeria</span></div>
      </div>
      <footer><span>CPS. / COSMIQUE PERFECT SOLUTIONS</span><span>ENGINEERED TO CONNECT.</span><button onClick={() => jumpTo('origin')}>BACK TO TOP ↑</button></footer>
    </section>
  </main>;
}