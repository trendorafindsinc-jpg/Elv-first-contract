import { useEffect, useState } from 'react';

type Props={activeStage:string;reducedMotion:boolean};
const photos:Record<string,{url:string;alt:string}> = {
  survey:{url:'https://cdn.prod.website-files.com/62a7c6e867da19a9f92b3769/645ccfb127e0368e927f2104_websize-6.jpg',alt:'Technician measuring and marking an exterior camera cable route'},
  prepare:{url:'https://itera-sb.ru/images/blog/8/ustanovka-i-nastroyka-sistem-bezopasnosti.webp',alt:'Technician preparing a protected conduit route for security cabling'},
  mount:{url:'https://static.wixstatic.com/media/11062b_e8270572f50743ad92d3bb2521852ef5~mv2.jpg/v1/fill/w_1200,h_1000,al_c,q_85/11062b_e8270572f50743ad92d3bb2521852ef5~mv2.jpg',alt:'Technician installing a CCTV camera and its junction box'},
  connect:{url:'https://mitrateknik.co.id/images/spsimpleportfolio/CCTV%20Pabrik/Cctvpabrik.jpg',alt:'CCTV installation work with camera wiring and connected equipment'},
  configure:{url:'https://jekuntzoveelmeerindetechniek.nl/imagecache/fit/uploads/2023/10/315-technicus-beveiligingssystemen.jpg?size=2x3-4k',alt:'Technician configuring a CCTV monitoring system in a rack'},
  live:{url:'https://lirp.cdn-website.com/b6353a2b/dms3rep/multi/opt/20250815_115315-b1451ed2-dc4e046d-640w.jpg',alt:'Completed surveillance rack with connected cameras and live monitoring display'},
};
export default function JourneyScene({activeStage,reducedMotion}:Props){
  const [loaded,setLoaded]=useState<Record<string,boolean>>({});
  const current=photos[activeStage]||photos.survey;
  useEffect(()=>{const image=new Image();image.onload=()=>setLoaded(v=>({...v,[activeStage]:true}));image.src=current.url;return()=>{image.onload=null};},[activeStage,current.url]);
  return <div className={`journey-photo ${reducedMotion?'reduced':''}`} aria-hidden="true">
    {Object.entries(photos).map(([key,photo])=><div key={key} className={`journey-photo-layer ${activeStage===key?'is-active':''}`} style={{backgroundImage:`url("${photo.url}")`}}/> )}
    <div className="journey-photo-vignette"/>
  </div>;
}