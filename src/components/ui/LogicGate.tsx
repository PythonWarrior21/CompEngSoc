"use client";
import {useState} from "react";
const gates={
 Events:["XOR","74HC86"], Academics:["AND","74HC08"], Sponsors:["OR","74HC32"],
 Team:["NAND","74HC00"], Blog:["NOR","74HC02"]
} as const;

export default function LogicGate({page}:{page:string}){
 const [a,setA]=useState(true),[b,setB]=useState(false);
 const [name,part]=gates[page as keyof typeof gates] || gates.Events;
 const and=name.includes("AND"), invert=name.startsWith("N");
 const result=(name==="XOR"?a!==b:and?a&&b:a||b)!==invert;
 return <div className="gate" role="group" aria-label={name+" logic gate"}>
 <svg viewBox="0 0 600 200" aria-hidden="true">
 <defs><pattern id="pads" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#ecd4ff" opacity=".22"/></pattern></defs>
 <rect x="180" y="14" width="240" height="180" rx="14" fill="#42304f" stroke="#c999e3"/>
 <rect x="180" y="8" width="240" height="180" rx="14" fill="#976bb3" stroke="#e4c0ff" strokeWidth="2"/>
 <rect x="186" y="14" width="228" height="168" rx="10" fill="url(#pads)" stroke="#654077"/>
 {[198,402].flatMap(x=>[26,170].map(y=><circle key={x+"-"+y} cx={x} cy={y} r="6" fill="#231a2b" stroke="#e2bff9" strokeWidth="2"/>))}
 <text x="300" y="35" textAnchor="middle">{part}</text>
 <text x="300" y="171" textAnchor="middle">{name}</text>
 {["M81 51H132L157 76H269","M81 149H132L157 124H269","M344 100H510"].map((d,i)=>
 <g key={d} className={[a,b,result][i]?"high":"low"}>
 <path d={d} stroke="#37263f" strokeWidth="8" fill="none"/>
 <path d={d} stroke="currentColor" strokeWidth="4" fill="none"/>
 <path d={d} className="flow" fill="none" stroke="white" strokeWidth="3"/>
 </g>)}
 <g stroke="#35223e" fill="#e8cfff" strokeWidth="4">
 <path d={and?"M245 55H305A45 45 0 0 1 305 145H245Z":"M240 55Q279 100 240 145Q320 148 354 100Q320 52 240 55Z"}/>
 {name==="XOR"&&<path d="M229 55Q268 100 229 145" fill="none"/>}
 {invert&&<circle cx={and?358:362} cy="100" r="8"/>}
 </g>
 <circle cx="528" cy="100" r="23" fill="#392844" stroke="#bd99d2" strokeWidth="2"/>
 <circle cx="528" cy="100" r="16" fill={result?"#ffe459":"#756482"}/>
 <path d="M518 98q1-7 9-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".65"/>
 </svg>
 <button aria-pressed={a} onClick={()=>setA(!a)}>A · {+a}</button>
 <button aria-pressed={b} onClick={()=>setB(!b)}>B · {+b}</button>
 <div><span>Toggle inputs A and B</span><output>{+a} {name} {+b} = {+result}</output></div>
 </div>
}
