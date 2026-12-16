"use client";
import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PlanetArt from "@/components/galaxy/PlanetArt";
import type { PlanetData } from "@/data/planets";
import { journeys, worlds } from "@/data/journeys";

const atmospheres: Record<string,[string,string,string]> = {
 mercury:["#221b19","#b9a28b","A world carved by light and shadow"],
 venus:["#3c201a","#d68e52","An atmosphere that hides the ground"],
 earth:["#0b3039","#58a9a1","A small blue home in the dark"],
 mars:["#361c18","#b96849","The traces of a vanished river"],
 jupiter:["#38271e","#bb896c","An ocean of moving storms"],
 saturn:["#29251c","#b9a66e","Fragments of ice in an endless orbit"],
 uranus:["#0b3034","#65bdb8","A world turning on its side"],
 neptune:["#101b3f","#607fce","Beyond the reach of familiar light"],
 pluto:["#29202b","#bc9a99","A quiet world beyond the labels"]
};
const chapterLabels:Record<string,string>={opening:"Arrival",science:"Discovery",story:"Story",scene:"A closer look",reflection:"Reflection",question:"Your turn"};

export default function Journey({planet,onBack,initialPage=0,onProgress,onComplete}:{planet:PlanetData;onBack:()=>void;initialPage?:number;onProgress:(page:number)=>void;onComplete:()=>void}){
 const [index,setIndex]=useState(Math.max(0,Math.min(initialPage,(journeys[planet.id]?.pages.length??1)-1)));
 const [language,setLanguage]=useState<"both"|"id"|"en">("id");
 const reduce=useReducedMotion();
 const journey=journeys[planet.id];
 const world=worlds.find(w=>w.id===planet.id);
 if(!journey || !world) return <main className="av-reader"><button onClick={onBack}>← Return to galaxy</button><p>This world is still being written.</p></main>;
 const page=journey.pages[index] ?? journey.pages[0];
 const last=index===journey.pages.length-1;
 const [deep,light,tag]=atmospheres[world.id]??["#111827",world.color,"A distant world"];
 const go=(next:number)=>{setIndex(next);onProgress(next);window.scrollTo({top:0,behavior:"instant"});};
 const next=()=>{if(last){onComplete();onBack();}else go(index+1);};
 const composition=page.id==="scene"?"scene":page.type==="question"||page.type==="reflection"?"quiet":page.type==="opening"?"arrival":page.type==="science"?"science":"story";
 return <main className="av-reader av-cinema" data-world={world.id} style={{"--av-accent":world.color,"--world-deep":deep,"--world-light":light} as CSSProperties}>
  <div className="av-stars" aria-hidden="true"/>
  <header className="av-cinema-header">
   <button className="av-back-link" onClick={onBack}>← <span>Galaxy</span></button>
   <div className="av-cinema-brand"><span>ANVERS</span><span> / </span><strong>{world.id}</strong></div>
   <div className="av-langs" aria-label="Reading language">{(["both","id","en"] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} aria-pressed={language===l}>{l==="both"?"Dual":l.toUpperCase()}</button>)}</div>
  </header>
  <div className="av-cinema-shell">
   <div className="av-cinema-top"><div><p className="av-kicker">WORLD {world.number} / {world.theme}</p><p className="av-chapter-title">{world.title}</p></div><span className="av-chapter-count">{String(index+1).padStart(2,"0")} <i>/</i> {String(journey.pages.length).padStart(2,"0")}</span></div>
   <AnimatePresence mode="wait">
    <motion.article className={"av-film av-film-"+composition} key={page.id} initial={reduce?false:{opacity:0,y:24,scale:.975}} animate={{opacity:1,y:0,scale:1}} exit={reduce?{opacity:1}:{opacity:0,y:-18,scale:1.015}} transition={{duration:reduce?0:.55,ease:"easeOut"}}>
     <figure className="av-film-visual" aria-label={"Artistic illustration of "+world.id}>
      <div className="av-film-nebula" aria-hidden="true"/><div className="av-distant-stars" aria-hidden="true"/><div className="av-comet av-comet-one" aria-hidden="true"/><div className="av-comet av-comet-two" aria-hidden="true"/>
      <div className="av-film-orbit av-film-orbit-one" aria-hidden="true"/>
      <div className="av-film-orbit av-film-orbit-two" aria-hidden="true"/>
      <motion.div className="av-film-planet" initial={reduce?false:{scale:.78,opacity:.45}} animate={{scale:1,opacity:1}} transition={{duration:reduce?0:1.25,ease:"easeOut"}}><PlanetArt id={world.id} color={world.color} size={330}/></motion.div>
      <div className="av-film-horizon" aria-hidden="true"/>
      <span className="av-film-coordinate" aria-hidden="true">{world.symbol} / {world.number}</span>
      <figcaption><span>{world.id}</span><small>{tag}</small></figcaption>
     </figure>
     <motion.section className="av-film-copy" initial={reduce?false:{opacity:0,x:15}} animate={{opacity:1,x:0}} transition={{duration:reduce?0:.75,delay:reduce?0:.18}}> 
      <div className="av-film-eyebrow"><span className="av-film-line"/><p>{page.eyebrow}</p></div>
      {page.title&&<h1>{page.title}</h1>}
      {composition==="quiet"&&<span className="av-film-mark" aria-hidden="true">✦</span>}
      {language!=="id"&&<p className="av-film-prose" lang="en">{page.english}</p>}
      {language!=="en"&&page.indonesian&&<div className={language==="id"?"av-film-primary-id":"av-film-translation"}>{language==="both"&&<span className="av-film-translation-label">BAHASA INDONESIA</span>}<p className={language==="id"?"av-film-prose":""} lang="id">{page.indonesian}</p></div>}
      {composition==="science"&&<p className="av-film-note">Astronomy</p>}
     </motion.section>
    </motion.article>
   </AnimatePresence>
   <footer className="av-film-footer">
    <div className="av-film-nav"><button disabled={index===0} onClick={()=>go(index-1)}>← Previous</button><div className="av-film-steps" aria-label="Chapter pages">{journey.pages.map((p,i)=><button key={p.id} onClick={()=>go(i)} aria-label={chapterLabels[p.id]??p.eyebrow} aria-current={i===index?"step":undefined} title={chapterLabels[p.id]??p.eyebrow} className={i<=index?"active":""}><span/></button>)}</div><button className="av-film-next" onClick={next}>{page.button} <span aria-hidden="true">→</span></button></div>
    <p className="av-film-footer-note">THE UNIVERSE WITHIN <span>·</span> {chapterLabels[page.id]??page.eyebrow}</p>
   </footer>
  </div>
 </main>
}
