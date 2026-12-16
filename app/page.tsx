"use client";
import {useState,useRef,useEffect} from "react";
import {useReducedMotion} from "framer-motion";
import Opening from "@/components/opening/Opening";
import Galaxy from "@/components/galaxy/Galaxy";
import Journey from "@/components/journey/Journey";
import ScreenFade from "@/components/ui/ScreenFade";
import Ambient from "@/components/ui/Ambient";
import type {PlanetData} from "@/data/planets";
type Progress={pages:Record<string,number>;completed:string[]};
const empty:Progress={pages:{},completed:[]};
const storage="anvers-journey-v1";
function readProgress():Progress{
 try{const p=JSON.parse(localStorage.getItem(storage)??"null");return p&&p.pages&&typeof p.pages==="object"&&Array.isArray(p.completed)?{pages:p.pages,completed:p.completed.filter((x:unknown)=>typeof x==="string")}:empty;}catch{return empty;}
}
export default function Home(){
 const [screen,setScreen]=useState<"opening"|"galaxy"|"journey">("opening");
 const [planet,setPlanet]=useState<PlanetData|null>(null);
 const [selected,setSelected]=useState("mercury");
 const [progress,setProgress]=useState<Progress>(empty);
 const [transitioning,setTransitioning]=useState(false);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const reduce=useReducedMotion();
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);},[]);
 const persist=(next:Progress)=>{setProgress(next);try{localStorage.setItem(storage,JSON.stringify(next));}catch{}};
 const transition=(fn:()=>void)=>{if(timer.current)return;setTransitioning(true);timer.current=setTimeout(()=>{timer.current=null;fn();setTransitioning(false);window.scrollTo(0,0);},reduce?0:850);};
 return <>
 <ScreenFade show={transitioning}/>
 <Ambient/>
 {screen==="opening"&&<Opening onBegin={()=>{setProgress(readProgress());setScreen("galaxy");window.scrollTo(0,0);}}/>}
 {screen==="galaxy"&&<Galaxy initialPlanet={selected} completed={progress.completed} onEnter={p=>transition(()=>{setPlanet(p);setSelected(p.id);setScreen("journey");})}/>}
 {screen==="journey"&&planet&&<Journey key={planet.id} planet={planet} initialPage={progress.completed.includes(planet.id)?0:progress.pages[planet.id]??0} onBack={()=>transition(()=>setScreen("galaxy"))} onProgress={page=>persist({...progress,pages:{...progress.pages,[planet.id]:page}})} onComplete={()=>persist({...progress,pages:{...progress.pages,[planet.id]:0},completed:[...new Set([...progress.completed,planet.id])]})}/>}
 </>;
}
