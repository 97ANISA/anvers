"use client";
import { useState } from "react";
import PlanetArt from "./PlanetArt";
import { motion, useReducedMotion } from "framer-motion";
import { planets, type PlanetData } from "@/data/planets";
import { worlds } from "@/data/journeys";

export default function Galaxy({onEnter,initialPlanet="mercury",completed=[]}:{onEnter:(planet:PlanetData)=>void;initialPlanet?:string;completed?:string[]}) {
 const [selected,setSelected]=useState(initialPlanet);
 const [entering,setEntering]=useState(false);
 const [paused,setPaused]=useState(false);
 const reduce=useReducedMotion();
 const world=worlds.find(w=>w.id===selected) ?? worlds[0];
 const planet=planets.find(p=>p.id===world.id)!;
 return <main className={"av-galaxy"+(entering?" av-entering":"")} style={{"--av-accent":world.color} as React.CSSProperties}>
  <div className="av-stars" aria-hidden="true"/>
  <header className="av-top"><div><p className="av-kicker">ANVERS / 01</p><h1>The Universe Within</h1><p className="av-muted">Pilih sebuah planet. Kita lihat ada apa di sana.</p></div><div className="av-expedition"><span className="av-kicker">8 PLANETS · 1 DWARF PLANET</span><span>{completed.length} / 9 worlds heard</span></div></header>
  <div className="av-explore">
   <section className={"av-map"+(paused?" av-motion-paused":"")} aria-label="Solar system, not to scale">
    <svg viewBox="0 0 600 600" className="av-orbits" aria-hidden="true">{worlds.map((w,i)=><circle key={w.id} cx="300" cy="300" r={40+i*30} fill="none" stroke={selected===w.id?w.color:"#b6c3e8"} strokeOpacity={selected===w.id ? 0.55 : 0.15} strokeWidth="1"/>)}</svg>
    <div className="av-sun" aria-hidden="true"/><div className="av-solar-flare" aria-hidden="true"/>
    {worlds.map((w,i)=>{
      const r=40+i*30, a=(i*2.39996-1.1), x=50+Math.cos(a)*r/6,y=50+Math.sin(a)*r/6;
      return <div key={w.id} className="av-orbit-track" style={{"--orbit-period":(15+i*6)+"s",zIndex:selected===w.id?5:1} as React.CSSProperties}><motion.button type="button" className="av-orb" aria-label={"Select "+w.id} aria-pressed={selected===w.id} onClick={()=>setSelected(w.id)} style={{left:x+"%",top:y+"%"}} whileHover={reduce?undefined:{scale:1.12}} disabled={entering}><span className="av-orbit-upright"><PlanetArt id={w.id} color={w.color} size={i===4?36:i===5?31:i===8?15:25}/>{selected===w.id&&<span className="av-orb-label">{w.id}</span>}</span></motion.button></div>;
    })}
    <span className="av-map-caption">Illustrative orbits · not to scale</span><button className="av-orbit-toggle" type="button" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?"▶ Orbit":"Ⅱ Orbit"}</button>
   </section>
   <aside className="av-panel"><p className="av-kicker" style={{color:world.color}}>WORLD {world.number} / {world.theme}</p><motion.div key={world.id} initial={reduce?false:{opacity:0,scale:.74,rotate:-8}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:reduce?0:.65}} className="av-hero-planet"><PlanetArt id={world.id} color={world.color} size={132}/></motion.div><p className="av-name">{world.id}</p><h2>{world.title}</h2><p className="av-muted">{world.science[1]}</p><button className="av-enter" style={{borderColor:world.color}} disabled={entering} onClick={()=>{setEntering(true);onEnter(planet);}}>Enter this world <span aria-hidden="true">↗</span></button></aside>
  </div>
  <nav className="av-worlds" aria-label="Choose a world">{worlds.map(w=><button key={w.id} disabled={entering} onClick={()=>setSelected(w.id)} aria-pressed={selected===w.id} style={{borderColor:selected===w.id?w.color:undefined}}><span style={{color:w.color}}>{w.symbol}</span> {w.id}{completed.includes(w.id)?" · ✓":""}</button>)}</nav>
 </main>;
}
