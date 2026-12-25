import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Cable, Camera, CheckCircle2, Cpu, Flame, Menu, Network, RadioTower, ShieldCheck, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import JourneyScene from './JourneyScene';
import TouchSurface from './TouchSurface';

const chapters = [
  { id:'vision', number:'01', tag:'THE BUILT ENVIRONMENT', eyebrow:'01 / UNDERSTAND THE BUILDING', title:'Every building has a hidden intelligence.', copy:'Behind every safe, connected and responsive space is an engineered layer of low-voltage infrastructure. CPS plans that layer around the building, its people and the way it needs to work.', detail:'Site assessment · Requirements · System architecture' },
  { id:'infrastructure', number:'02', tag:'THE INFRASTRUCTURE', eyebrow:'02 / BUILD THE FOUNDATION', title:'The intelligence starts beneath the surface.', copy:'Pathways, containment, structured cabling, fibre and network infrastructure create the dependable foundation that allows every system to communicate.', detail:'Containment · Structured cabling · Fibre & networking' },
  { id:'systems', number:'03', tag:'THE SYSTEMS', eyebrow:'03 / DEPLOY THE RIGHT SYSTEMS', title:'Different systems. One coordinated plan.', copy:'From video surveillance and controlled access to fire detection, intercom, public address and building automation, each system is selected and positioned for a clear purpose.', detail:'Security · Life safety · Communications · Automation' },
  { id:'integration', number:'04', tag:'INTEGRATION & COMMISSIONING', eyebrow:'04 / CONNECT EVERYTHING', title:'The real value is how it works together.', copy:'Equipment, control points, network links and user interfaces are configured, tested and coordinated. We verify that each installation performs as intended before handover.', detail:'Equipment integration · Configuration · Testing & commissioning' },
  { id:'complete', number:'05', tag:'THE INTELLIGENT BUILDING', eyebrow:'05 / READY FOR REAL LIFE', title:'A building that works as one.', copy:'The finished environment brings its low-voltage systems together — helping people communicate, move safely, monitor critical spaces and manage the building with greater confidence.', detail:'System handover · User orientation · Operational readiness' },
];

const seoPages = [
  ['CCTV & Video Surveillance','/services/cctv-video-surveillance-lagos/'],
  ['Access Control Systems','/services/access-control-systems-lagos/'],
  ['Fire Detection & Alarm','/services/fire-alarm-detection-lagos/'],
  ['Structured Cabling','/services/structured-cabling-lagos/'],
  ['Networking & Fibre','/services/networking-fibre-optic-lagos/'],
  ['Intercom & Public Address','/services/intercom-public-address-lagos/'],
  ['Building Automation','/services/building-automation-lagos/'],
  ['ELV Integration & Commissioning','/services/elv-system-integration-commissioning-lagos/'],
];

const capabilities = [
  { icon:Camera,title:'Video surveillance',text:'CCTV design, coverage planning and monitoring.' },
  { icon:ShieldCheck,title:'Access control',text:'Managed entry, credentials and secure movement.' },
  { icon:Flame,title:'Fire & life safety',text:'Detection, alarm and emergency notification.' },
  { icon:Cable,title:'Structured cabling',text:'Organised physical infrastructure for every connection.' },
  { icon:Network,title:'Networking & fibre',text:'Data networks, fibre links and communications.' },
  { icon:RadioTower,title:'Intercom & PA',text:'Clear communication across buildings and sites.' },
  { icon:Cpu,title:'Building automation',text:'Integrated controls and responsive environments.' },
  { icon:CheckCircle2,title:'Integration & support',text:'Testing, commissioning and dependable handover.' },
];

export default function App(){
  const [progress,setProgress]=useState(0);
  const [active,setActive]=useState('vision');
  const [menuOpen,setMenuOpen]=useState(false);
  const [reducedMotion,setReducedMotion]=useState(false);
  const ids=useMemo(()=>chapters.map(c=>c.id),[]);
  useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReducedMotion(media.matches);update();media.addEventListener?.('change',update);return()=>media.removeEventListener?.('change',update);},[]);
  useEffect(()=>{let frame=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0);const midpoint=window.innerHeight*.56;let current='vision';for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=midpoint)current=id;}setActive(current);});};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};},[ids]);
  useEffect(()=>{if(reducedMotion)return;gsap.registerPlugin(ScrollTrigger);const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('.chapter-content,.hero-content,.service-content,.touch-content').forEach(el=>gsap.fromTo(el,{y:30,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,ease:'power3.out',scrollTrigger:{trigger:el.closest('section'),start:'top 72%',once:true}}));});return()=>ctx.revert();},[reducedMotion]);
  useEffect(()=>{const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setMenuOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
  const jump=(id:string)=>{setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:reducedMotion?'auto':'smooth'});};
  return <main>
    <JourneyScene activeStage={active} reducedMotion={reducedMotion}/>
    <div className="photo-shade"/>
    <header className="topbar">
      <button className="brand" onClick={()=>jump('vision')} aria-label="Back to beginning"><span className="brand-mark"><span/></span><span className="brand-copy"><strong>CPS<span>.</span></strong><small>COSMIQUE PERFECT SOLUTIONS</small></span></button>
      <nav className="desktop-nav" aria-label="Engineering journey">{chapters.map(c=><button key={c.id} className={active===c.id?'nav-link active':'nav-link'} onClick={()=>jump(c.id)}>{c.number}<span>{c.tag}</span></button>)}</nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen?<X/>:<Menu/>}</button>
      <button className="top-cta" onClick={()=>jump('contact')}>START A PROJECT <ArrowUpRight size={14}/></button>
    </header>
    {menuOpen&&<nav className="mobile-menu" id="mobile-navigation" aria-label="Mobile navigation">{chapters.map(c=><button key={c.id} onClick={()=>jump(c.id)}>{c.number} — {c.tag}</button>)}<button onClick={()=>jump('touch-surface')}>06 — INTERACTIVE BUILDING</button><button onClick={()=>jump('services')}>07 — CAPABILITIES</button><button onClick={()=>jump('contact')}>08 — CONTACT CPS</button></nav>}
    <div className="progress-track"><span style={{transform:`scaleX(${progress})`}}/></div>
    <section className="chapter hero" id="vision">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-dot"/> COSMIQUE PERFECT SOLUTIONS / CPS</p>
        <h1>ENGINEERING<br/><em>WHAT'S</em><br/>CONNECTED.</h1>
        <p className="hero-copy">Integrated extra-low-voltage systems for safer, smarter and more connected buildings. From infrastructure to intelligent operation, CPS brings the pieces together.</p>
        <div className="hero-actions"><button className="round-link" onClick={()=>jump('infrastructure')}><span>EXPLORE THE ENGINEERING JOURNEY</span><i><ArrowDown size={17}/></i></button><button className="hero-secondary" onClick={()=>jump('services')}>VIEW CAPABILITIES <ArrowUpRight size={14}/></button></div>
        <div className="hero-process" aria-label="Project approach"><span>PLAN</span><i/><span>INSTALL</span><i/><span>INTEGRATE</span><i/><span>COMMISSION</span></div>
      </div>
      <div className="hero-index"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/></div>
      <div className="hero-side-note">PLAN THE INFRASTRUCTURE.<br/>INTEGRATE THE SYSTEMS.<br/>CONNECT THE BUILDING.</div>
      <div className="hero-scroll-hint">01 <span/> 05</div>
    </section>
    {chapters.slice(1).map(c=><section className="chapter" id={c.id} key={c.id}><div className="chapter-content">
      <div className="chapter-meta"><span>{c.number} / 05</span><span>{c.tag}</span></div><p className="eyebrow">{c.eyebrow}</p><h2>{c.title}</h2><p className="chapter-copy">{c.copy}</p><p className="stage-detail"><CheckCircle2 size={15}/>{c.detail}</p>
      {c.id==='complete'&&<a className="tour-link" href="/tour.html">EXPLORE THE CONNECTED HOME 3D TOUR <ArrowUpRight size={16}/></a>}
    </div><div className="chapter-edge">{c.number}<span>—</span>05</div></section>)}
    <section className="touch-section" id="touch-surface">
      <div className="touch-content"><p className="eyebrow"><span className="eyebrow-dot"/> TOUCH TO EXPLORE / INTERACTIVE ENGINEERING</p><h2>SEE THE BUILDING.<br/><em>REVEAL WHAT'S INSIDE.</em></h2><p>Move your pointer or drag your finger across the surface. Explore the relationship between the finished space and the hidden plans that make its systems work.</p></div>
      <TouchSurface/>
      <p className="touch-caption">PHOTO / ARCHITECTURE &nbsp; · &nbsp; BLUEPRINT / CONCEPTUAL SYSTEM LAYER</p>
    </section>
    <section className="services-section" id="services"><div className="service-content">
      <p className="eyebrow"><span className="eyebrow-dot"/> THE ELV DISCIPLINES</p><h2>ONE BUILDING.<br/><em>MANY SYSTEMS.</em></h2>
      <p className="services-intro">CPS delivers coordinated ELV and intelligent-building solutions for residential, commercial and institutional environments.</p>
      <div className="capability-grid">{capabilities.map(({icon:Icon,title,text})=><article className="capability" key={title}><Icon size={18}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      <nav className="service-seo-links" aria-label="Explore individual CPS services"><p>EXPLORE OUR SERVICES</p>{seoPages.map(([label,url])=><a key={url} href={url}>{label} <ArrowUpRight size={13}/></a>)}</nav>
      <a className="tour-link" href="/tour.html">TAKE THE INTERACTIVE 3D HOUSE TOUR <ArrowUpRight size={16}/></a>
    </div></section>
    <section className="contact-section" id="contact"><div className="contact-content">
      <p className="eyebrow"><span className="eyebrow-dot"/> THE NEXT CONNECTION STARTS HERE</p><h2>LET'S BUILD<br/><em>WHAT'S NEXT.</em></h2>
      <p>Planning a new installation, upgrading existing infrastructure or integrating building systems? Talk to CPS about the right solution for your space.</p>
      <div className="contact-actions"><a className="contact-button" href="mailto:dapsydope@gmail.com?subject=Project%20Enquiry%20-%20CPS">EMAIL CPS <ArrowUpRight size={16}/></a><a className="contact-button" href="tel:+2348032212968">CALL CPS <ArrowUpRight size={16}/></a><a className="contact-button" href="https://wa.me/2348032212968?text=Hello%20CPS%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={16}/></a></div>
      <div className="contact-details"><a href="mailto:dapsydope@gmail.com">dapsydope@gmail.com</a><a href="tel:+2348032212968">+234 803 221 2968</a><span>4 Ajibowu Street, Thomas Estate, Ajah, Lagos, Nigeria</span></div>
    </div><footer><span>CPS. / COSMIQUE PERFECT SOLUTIONS</span><span>ENGINEERED TO CONNECT.</span><button onClick={()=>jump('vision')}>BACK TO TOP ↑</button></footer></section>
  </main>;
}
