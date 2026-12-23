"use client";
import {useEffect,useRef} from "react";

// Bundles with parallel 45-degree bends and plated through-holes.
function Wiring(){
 return <g fill="none" stroke="currentColor" strokeWidth="1.25">
 {Array.from({length:8},(_,row)=>{
  const lead=130+(row*213)%580;
  const run=350+(row*127)%380;
  return <g key={row} transform={`translate(0 ${row*125-24})`}>
   {[0,1,2,3].map(i=>{
    const x=lead-i*5, y=i*12;
    const end=x+run+144-i*12;
    const d=`M-10 ${y} H${x} l72 72 h${run-i*12} l72 -72 H${end+52}`;
    return <g key={i}>
     <path d={d}/>
     <circle cx={end+56} cy={y} r="4"/>
     <path d={`M${end+86} ${y}h60 l62 62 H1650`}/>
     <circle cx={end+82} cy={y} r="4"/>
     {i===row%4 && <path d={d} className="packet" style={{animationDelay:-row*1.7+"s"}}/>}
    </g>
   })}
  </g>
 })}
 </g>
}

export default function CircuitField(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=ref.current!;
  let frame=0;
  function move(e:PointerEvent){
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    el.style.setProperty("--px",e.clientX+"px");
    el.style.setProperty("--py",e.clientY+"px");
   });
  }
  window.addEventListener("pointermove",move);
  window.addEventListener("pointerdown",move);
  return ()=>{
   cancelAnimationFrame(frame);
   window.removeEventListener("pointermove",move);
   window.removeEventListener("pointerdown",move);
  };
 },[]);
 return <div className="circuitField" ref={ref} aria-hidden="true">
  <svg viewBox="0 0 1600 950" preserveAspectRatio="xMidYMid slice">
   <defs><g id="wiring"><Wiring/></g></defs>
   <use href="#wiring"/>
  </svg>
  <svg viewBox="0 0 1600 950" preserveAspectRatio="xMidYMid slice"><use href="#wiring"/></svg>
 </div>
}
