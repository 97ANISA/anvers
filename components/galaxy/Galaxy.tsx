"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { planets, type PlanetData } from "@/data/planets";
import { worlds } from "@/data/journeys";

export default function Galaxy({onEnter}:{onEnter:(planet:PlanetData)=>void}) {
 const [selected,setSelected]=useState("mercury");
 const reduce=useReducedMotion();
 const world=worlds.find(w=>w.id===selected) ?? worlds[0];
 const planet=planets.find(p=>p.id===world.id)!;
 return <main className="av-galaxy">
  <div className="av-stars" aria-hidden="true"/>
  <header className="av-top"><div><p className="av-kicker">ANVERS / 01</p><h1>The Universe Within</h1><p className="av-muted">Every world has a story. Which one will you listen to?</p></div><span className="av-kicker">8 PLANETS · 1 DWARF PLANET</span></header>
  <div className="av-explore">
   <section className="av-map" aria-label="Solar system, not to scale">
    <svg viewBox="0 0 600 600" className="av-orbits" aria-hidden="true">{worlds.map((w,i)=><circle key={w.id} cx="300" cy="300" r={40+i*30} fill="none" stroke={selected===w.id?w.color:"#b6c3e8"} strokeOpacity={selected===w.id ? 0.55 : 0.15} strokeWidth="1"/>)}</svg>
    <div className="av-sun" aria-hidden="true"/>
    {worlds.map((w,i)=>{
      const r=40+i*30, a=(i*2.39996-1.1), x=50+Math.cos(a)*r/6,y=50+Math.sin(a)*r/6;
      return <motion.button key={w.id} type="button" className="av-orb" aria-label={"Select "+w.id} aria-pressed={selected===w.id} onClick={()=>setSelected(w.id)} style={{left:x+"%",top:y+"%"}} whileHover={reduce?undefined:{scale:1.12}}><span className="av-sphere" style={{background:"radial-gradient(circle at 32% 28%, #fff9, "+w.color+" 35%, #111827 100%)",width:(i===4?28:i===5?24:i===8?12:19),height:(i===4?28:i===5?24:i===8?12:19),boxShadow:selected===w.id?"0 0 24px "+w.color:"none"}}/>{selected===w.id&&<span className="av-orb-label">{w.id}</span>}</motion.button>;
    })}
    <span className="av-map-caption">A symbolic map · distances not to scale</span>
   </section>
   <aside className="av-panel"><p className="av-kicker" style={{color:world.color}}>WORLD {world.number} / {world.theme}</p><span className="av-symbol" style={{color:world.color}}>{world.symbol}</span><p className="av-name">{world.id}</p><h2>{world.title}</h2><p className="av-muted">{world.science[1]}</p><button className="av-enter" style={{borderColor:world.color}} onClick={()=>onEnter(planet)}>Enter this world <span aria-hidden="true">↗</span></button></aside>
  </div>
  <nav className="av-worlds" aria-label="Choose a world">{worlds.map(w=><button key={w.id} onClick={()=>setSelected(w.id)} aria-pressed={selected===w.id} style={{borderColor:selected===w.id?w.color:undefined}}><span style={{color:w.color}}>{w.symbol}</span> {w.id}</button>)}</nav>
 </main>;
}
