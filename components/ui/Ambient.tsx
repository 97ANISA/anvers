"use client";
import {useEffect,useRef,useState} from "react";
export default function Ambient(){
 const ctx=useRef<AudioContext|null>(null);
 const [playing,setPlaying]=useState(false);
 useEffect(()=>()=>{if(ctx.current)void ctx.current.close().catch(()=>{});},[]);
 const toggle=async()=>{
  try{
   if(ctx.current){const old=ctx.current;ctx.current=null;await old.close();setPlaying(false);return;}
   const audio=new AudioContext();ctx.current=audio;await audio.resume();
   const master=audio.createGain();master.gain.setValueAtTime(0,audio.currentTime);master.gain.linearRampToValueAtTime(.055,audio.currentTime+2);master.connect(audio.destination);
   [55,82.41,110,164.81].forEach((hz,i)=>{const osc=audio.createOscillator(),gain=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain();osc.type="sine";osc.frequency.value=hz;gain.gain.value=.13;depth.gain.value=.06;lfo.frequency.value=.06+i*.027;lfo.connect(depth);depth.connect(gain.gain);osc.connect(gain);gain.connect(master);osc.start();lfo.start();});
   setPlaying(true);
  }catch{const failed=ctx.current;ctx.current=null;if(failed)void failed.close().catch(()=>{});setPlaying(false);}
 };
 return <button className="av-audio" aria-pressed={playing} onClick={()=>void toggle()} title="Optional ambient sound"><span aria-hidden="true">{playing?"♫":"♪"}</span> Sound {playing?"on":"off"}</button>;
}
