type Props={activeStage:string;reducedMotion:boolean};
const photos:Record<string,{url:string;alt:string}>={
 vision:{url:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',alt:'Contemporary completed residential building'},
 infrastructure:{url:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85',alt:'Modern building infrastructure and architecture'},
 systems:{url:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85',alt:'Modern connected commercial interior'},
 integration:{url:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=85',alt:'Network infrastructure and server systems'},
 complete:{url:'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=2000&q=85',alt:'Completed modern interior environment'}
};
export default function JourneyScene({activeStage,reducedMotion}:Props){
 const photo=photos[activeStage]||photos.vision;
 return <div className={`journey-photo ${reducedMotion?'reduced':''}`} aria-hidden="true"><div key={activeStage} className="journey-photo-layer is-active" role="presentation" style={{backgroundImage:`url("${photo.url}")`}}/><div className="journey-photo-vignette"/></div>;
}