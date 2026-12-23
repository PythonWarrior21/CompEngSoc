"use client";
import {useState} from "react";
import Traces from "./Traces";
import Board from "./Board";

export default function Counter(){
 const [count,setCount]=useState(3);
 const [paused,setPaused]=useState(false);
 const pulse=()=>setCount(n=>(n+1)%16);
 return <section id="counter" className={"experiment"+(paused?" paused":"")}>
 <Traces/>
 <div className="intro">
 <small>Bench Notes / Digital Logic</small>
 <h1>How far can<br/>you count on<br/><em>four LEDs?</em></h1>
 <p>Four lights, one push-button and a little binary arithmetic. Step through the count and watch what happens after fifteen.</p>
 <div className="tools"><a href="#note">Read the bench note ↓</a><button aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?"Resume":"Pause"} traces</button></div>
 </div>
 <div className="demo">
 <button className="pcb" aria-label="Press the board clock" onClick={pulse}><Board count={count}/></button>
 <div className="readout"><div><small>Counter output</small><output>{count.toString(2).padStart(4,"0")} = {count}</output></div>
 <button onClick={pulse}>Pulse clock <span>+1</span></button></div>
 </div></section>
}
