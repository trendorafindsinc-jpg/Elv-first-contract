import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Cable, Camera, CheckCircle2, Cpu, Menu, Network, RadioTower, ShieldCheck, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import JourneyScene from './JourneyScene';

const chapters = [
  { id:'survey', number:'01', eyebrow:'01 / UNDERSTAND THE SITE', title:'First, we study the space.', copy:'Every reliable surveillance system begins with a site inspection. We identify entrances, vulnerable areas, blind spots, lighting conditions and the best camera positions before work begins.', tag:'SITE INSPECTION', detail:'Coverage planning · Risk points · Camera placement' },
  { id:'prepare', number:'02', eyebrow:'02 / PLAN THE ROUTE', title:'Then we prepare the path.', copy:'We measure, mark mounting points and plan neat cable routes. Where required, we prepare conduits and cable passages to keep the installation protected and organised.', tag:'PREPARATION', detail:'Measurements · Cable routes · Conduit preparation' },
  { id:'mount', number:'03', eyebrow:'03 / INSTALL THE HARDWARE', title:'Every camera has a purpose.', copy:'Mounting positions are checked, brackets are secured and cameras are aligned to cover the areas that matter — with attention to stability, viewing angle and weather exposure.', tag:'CAMERA MOUNTING', detail:'Brackets · Secure fixing · Camera alignment' },
  { id:'connect', number:'04', eyebrow:'04 / CONNECT THE SYSTEM', title:'The details are in the connections.', copy:'Cables are routed, terminated and connected to the right equipment. Clean cable management and proper connections help the system remain dependable after handover.', tag:'CABLING & CONNECTIONS', detail:'Cable termination · Network links · Power' },
  { id:'configure', number:'05', eyebrow:'05 / CONFIGURE & TEST', title:'Now the system comes alive.', copy:'We configure the recorder, connect the cameras, check each view and verify recording. Remote viewing and system settings are tested before the installation is handed over.', tag:'SYSTEM CONFIGURATION', detail:'NVR / DVR · Recording · Remote viewing' },
  { id:'live', number:'06', eyebrow:'06 / READY FOR OPERATION', title:'A clearer view. Greater confidence.', copy:'The finished system brings every camera into one view. The client can monitor the property, review footage and use the system with confidence.', tag:'LIVE SURVEILLANCE', detail:'Live view · Playback · Client handover' },
];

const capabilities = [
  { icon: Camera, title:'Video surveillance', text:'CCTV design, coverage planning and monitoring.' },
  { icon: ShieldCheck, title:'Access control', text:'Smarter entry management and secure movement.' },
  { icon: RadioTower, title:'Fire & life safety', text:'Detection and notification systems for safer spaces.' },
  { icon: Cable, title:'Structured cabling', text:'The physical foundation for dependable connectivity.' },
  { icon: Network, title:'Networking & fibre', text:'High-performance data infrastructure.' },
  { icon: Cpu, title:'Building automation', text:'Integrated systems that make buildings responsive.' },
];

export default function App() {
  const [progress,setProgress]=useState(0);
  const [active,setActive]=useState('survey');
  const [menuOpen,setMenuOpen]=useState(false);
  const [reducedMotion,setReducedMotion]=useState(false);
  const chapterIds=useMemo(()=>chapters.map(c=>c.id),[]);

  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setReducedMotion(media.matches);
    update(); media.addEventListener?.('change',update);
    return ()=>media.removeEventListener?.('change',update);
  },[]);

  useEffect(()=>{
    let frame=0;
    const update=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const max=document.documentElement.scrollHeight-window.innerHeight;
        setProgress(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0);
        const midpoint=window.innerHeight*.56;
        let current='survey';
        for(const id of chapterIds){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=midpoint)current=id;}
        setActive(current);
      });
    };
    update(); window.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[chapterIds]);

  useEffect(()=>{
    if(reducedMotion)return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx=gsap.context(()=>{
      gsap.utils.toArray<HTMLElement>('.chapter-content,.hero-content,.service-content').forEach(element=>{
        gsap.fromTo(element,{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:element.closest('section'),start:'top 72%',once:true}});
      });
    });
    return ()=>ctx.revert();
  },[reducedMotion]);

  const jumpTo=(id:string)=>{setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:reducedMotion?'auto':'smooth'});};

  return <main>
    <JourneyScene activeStage={active} reducedMotion={reducedMotion}/>
    <div className="photo-shade"/>
    <header className="topbar">
      <button className="brand" onClick={()=>jumpTo('survey')} aria-label="Back to beginning">
        <span className="brand-mark"><span/></span><span className="brand-copy"><strong>CPS<span>.</span></strong><small>COSMIQUE PERFECT SOLUTIONS</small></span>
      </button>
      <nav className="desktop-nav" aria-label="Installation stages">{chapters.map(c=><button key={c.id} className={active===c.id?'nav-link active':'nav-link'} onClick={()=>jumpTo(c.id)}>{c.number}<span>{c.tag}</span></button>)}</nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?'Close menu':'Open menu'}>{menuOpen?<X/>:<Menu/>}</button>
      <button className="top-cta" onClick={()=>jumpTo('contact')}>START A PROJECT <ArrowUpRight size={14}/></button>
    </header>
    {menuOpen&&<nav className="mobile-menu" aria-label="Mobile navigation">{chapters.map(c=><button key={c.id} onClick={()=>jumpTo(c.id)}>{c.number} — {c.tag}</button>)}</nav>}
    <div className="progress-track"><span style={{transform:`scaleX(${progress})`}}/></div>

    <section className="chapter hero" id="survey">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-dot"/> COSMIQUE PERFECT SOLUTIONS / CPS</p>
        <h1>SECURITY IS<br/><em>BUILT STEP</em><br/>BY STEP.</h1>
        <p className="hero-copy">A CCTV installation is more than mounting cameras. Follow the process — from the first site inspection to a fully tested surveillance system.</p>
        <button className="round-link" onClick={()=>jumpTo('prepare')}><span>FOLLOW THE INSTALLATION</span><i><ArrowDown size={17}/></i></button>
      </div>
      <div className="hero-index"><span>SCROLL TO FOLLOW THE PROCESS</span><div className="scroll-line"/></div>
      <div className="hero-side-note">PLAN WITH PURPOSE.<br/>INSTALL WITH PRECISION.<br/>TEST EVERY CONNECTION.</div>
      <div className="hero-scroll-hint">01 <span/> 06</div>
    </section>

    {chapters.slice(1).map((c,index)=><section className={`chapter chapter-${index+2}`} id={c.id} key={c.id}>
      <div className="chapter-content">
        <div className="chapter-meta"><span>{c.number} / 06</span><span>{c.tag}</span></div>
        <p className="eyebrow">{c.eyebrow}</p>
        <h2>{c.title}</h2>
        <p className="chapter-copy">{c.copy}</p>
        <p className="stage-detail"><CheckCircle2 size={15}/>{c.detail}</p>
        {c.id==='configure'&&<div className="system-status"><span className="status-pulse"/> SYSTEM CHECK <span className="status-divider"/> RECORDING VERIFIED</div>}
        {c.id==='live'&&<a className="tour-link" href="/tour.html">EXPLORE THE CONNECTED HOME 3D TOUR <ArrowUpRight size={16}/></a>}
      </div>
      <div className="chapter-edge">{c.number}<span>—</span>06</div>
    </section>)}

    <section className="services-section" id="services">
      <div className="service-content">
        <p className="eyebrow"><span className="eyebrow-dot"/> BEYOND CCTV</p>
        <h2>INTELLIGENT SYSTEMS.<br/><em>WORKING AS ONE.</em></h2>
        <p className="services-intro">CPS designs and integrates the infrastructure that helps homes, businesses and buildings operate more safely and efficiently.</p>
        <div className="capability-grid">{capabilities.map(({icon:Icon,title,text})=><article className="capability" key={title}><Icon size={18}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        <a className="tour-link" href="/tour.html">TAKE THE INTERACTIVE 3D HOUSE TOUR <ArrowUpRight size={16}/></a>
      </div>
    </section>

    <section className="contact-section" id="contact">
      <div className="contact-content">
        <p className="eyebrow"><span className="eyebrow-dot"/> THE NEXT CONNECTION STARTS HERE</p>
        <h2>LET'S SECURE<br/><em>WHAT MATTERS.</em></h2>
        <p>Have a CCTV, ELV or intelligent infrastructure project in mind? Speak with CPS about the right solution for your space.</p>
        <div className="contact-actions"><a className="contact-button" href="mailto:dapsydope@gmail.com?subject=Project%20Enquiry%20-%20CPS">EMAIL CPS <ArrowUpRight size={16}/></a><a className="contact-button" href="tel:+2348032212968">CALL CPS <ArrowUpRight size={16}/></a><a className="contact-button" href="https://wa.me/2348032212968" target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={16}/></a></div>
        <div className="contact-details"><a href="mailto:dapsydope@gmail.com">dapsydope@gmail.com</a><a href="tel:+2348032212968">+234 803 221 2968</a><span>4 Ajibowu Street, Thomas Estate, Ajah, Lagos, Nigeria</span></div>
      </div>
      <footer><span>CPS. / COSMIQUE PERFECT SOLUTIONS</span><span>ENGINEERED TO CONNECT.</span><button onClick={()=>jumpTo('survey')}>BACK TO TOP ↑</button></footer>
    </section>
    <aside className="photo-note">Installation stages shown with representative reference photography; images are not presented as one CPS project.</aside>
  </main>;
}