"use client"; import {useState} from "react"; import LogicGate from "./LogicGate";
import type { FieldConfig } from "./Section";

type Props = {label:string;title:string;subtitle?:string;signal?:FieldConfig};
export default function PageHeader({label,title,subtitle}:Props){
 const [paused,setPaused]=useState(false); return <header className={"folio"+(subtitle?"":" detail")}>
  <div><small>{label.replace(/^\/\/ /,"").replaceAll("-"," / ")}</small>
  <h1>{title}</h1>
  {subtitle&&<p>{subtitle}</p>}<div className="tools"><button aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?"Resume":"Pause"} traces</button></div></div>
  {subtitle&&<LogicGate page={title}/>}
 </header>
}

