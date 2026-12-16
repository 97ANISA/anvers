"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PlanetArt from "@/components/galaxy/PlanetArt";
import type { PlanetData } from "@/data/planets";
import { journeys, worlds } from "@/data/journeys";

export default function Journey({planet,onBack,initialPage=0,onProgress,onComplete}:{planet:PlanetData;onBack:()=>void;initialPage?:number;onProgress:(page:number)=>void;onComplete:()=>void}){
 const [index,setIndex]=useState(Math.max(0,Math.min(initialPage,(journeys[planet.id]?.pages.length??1)-1)));
 const [language,setLanguage]=useState<"both"|"id"|"en">("both");
 const reduce=useReducedMotion();
 const journey=journeys[planet.id];
 const world=worlds.find(w=>w.id===planet.id);
 if(!journey || !world) return <main className="av-reader"><button onClick={onBack}>← Return to galaxy</button><p>This world is still being written.</p></main>;
 const page=journey.pages[index] ?? journey.pages[0];
 const last=index===journey.pages.length-1;
 const go=(next:number)=>{setIndex(next);onProgress(next);};
 return <main className="av-reader" style={{"--av-accent":world.color} as React.CSSProperties}>
  <div className="av-stars" aria-hidden="true"/>
  <header className="av-reader-header"><button onClick={onBack}>← Galaxy</button><span>{world.id} / {world.number}</span><div className="av-langs" aria-label="Reading language">{(["both","id","en"] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} aria-pressed={language===l}>{l==="both"?"Bilingual":l.toUpperCase()}</button>)}</div></header>
  <div className="av-reading">
   <AnimatePresence mode="wait"><motion.article key={page.id} initial={reduce?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={reduce?{opacity:1}:{opacity:0,y:-8}} transition={{duration:reduce?0:0.4}}>
    <div className={"av-reading-planet"+(page.type==="opening"?" av-reading-opening":"")}><PlanetArt id={world.id} color={world.color} size={page.type==="opening"?150:66}/></div>
    <p className="av-kicker">{page.eyebrow} · {String(index+1).padStart(2,"0")}</p>
    {page.title&&<h1>{page.title}</h1>}
    {language!=="id"&&<p className="av-prose" lang="en">{page.english}</p>}
    {language!=="en"&&page.indonesian&&<p className={language==="id"?"av-prose":"av-translation"} lang="id">{page.indonesian}</p>}
    <div className="av-divider" aria-hidden="true">✦</div>
   </motion.article></AnimatePresence>
   <footer className="av-reader-nav"><button disabled={index===0} onClick={()=>go(Math.max(0,index-1))}>← Previous</button><span aria-label={`Page ${index+1} of ${journey.pages.length}`}>{index+1} / {journey.pages.length}</span><button onClick={()=>{if(last){onComplete();onBack();}else go(Math.min(journey.pages.length-1,index+1));}}>{page.button} →</button></footer>
   <div className="av-progress" aria-hidden="true">{journey.pages.map((p,i)=><span key={p.id} className={i<=index?"active":""}/>)}</div>
  </div>
 </main>
}
