const pins=Array.from({length:8},(_,i)=>i);

export default function Board({count}:{count:number}){
 return <svg viewBox="0 0 880 475" aria-hidden="true">
 <defs>
 <pattern id="vias" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.25" fill="#fff" opacity=".13"/></pattern>
 <linearGradient id="mask" x2=".9" y2="1"><stop stopColor="#a576ba"/><stop offset="1" stopColor="#865b9d"/></linearGradient>
 <radialGradient id="light"><stop stopColor="#fff393"/><stop offset="1" stopColor="#ffda29"/></radialGradient>
 </defs>
 <g transform="matrix(.97 -.16 .29 .81 64 138)" fontFamily="var(--font-jetbrains-mono),monospace" fontSize="15" fontWeight="bold" fill="#33213f">
 <rect y="11" width="700" height="366" rx="20" fill="#362842" stroke="#bca0cd" strokeWidth="2"/>
 <rect width="700" height="366" rx="20" fill="#b58dcc" stroke="#eed6ff" strokeWidth="3"/>
 <rect x="10" y="10" width="680" height="346" rx="14" fill="url(#mask)" stroke="#543569" strokeWidth="1.5"/>
 <rect x="12" y="12" width="676" height="342" rx="14" fill="url(#vias)"/>
 {[32,668].flatMap(x=>[32,334].map(y=><g key={x+"-"+y}><circle cx={x} cy={y} r="12" stroke="#dfbeef" strokeWidth="3"/><circle cx={x} cy={y} r="6" fill="#130f19"/></g>))}
 <text x="60" y="38">COMPENGSOC</text><text x="518" y="38">4-BIT COUNTER</text>
 <g stroke="#55345f" opacity=".74" fill="none" strokeWidth="4" strokeLinejoin="round">
 {[0,1,2,3].map(i=><path key={i} d={"M25 "+(181+i*10)+"h"+(105-7*i)+"l31 35H225"}/>)}
 <path d="M200 92v44l56 56v12 M280 92v73l-5 9v30 M360 92v40l-59 62v10 M440 92l-36 43h-51l-32 40v29"/>
 {[0,1,2].map(i=><path key={i} d={"M"+(335+i*20)+" 270v"+(55-i*10)+"H"+(432-i*6)+"l37 -36h95"}/>)}
 </g>
 <text x="137" y="98">Q</text><text x="518" y="108">OUT</text>
 {[8,4,2,1].map((bit,i)=>{
 const lit=!!(bit&count);
 return <g key={bit} transform={"translate("+(200+i*80)+" 94)"}>
 <text y="-44" textAnchor="middle">{bit}</text>
 <circle cy="7" r="32" fill="#301b3c"/>
 <circle r="31" fill={lit?"url(#light)":"#75627e"} stroke="#392044" strokeWidth="3"/>
 <circle r="23" fill="none" stroke="#271533" opacity=".42"/>
 <path d="M-20 -5Q-17 -18 -4 -20" fill="none" stroke="white" opacity=".64" strokeWidth="5" strokeLinecap="round"/>
 </g>})}
 {pins.map(i=><rect key={i} x={238+20*i} y="188" width="10" height="96" fill="#d6c6df" stroke="#271832"/>)}
 <rect x="222" y="206" width="180" height="66" rx="4" fill="#211627"/>
 <rect x="219" y="199" width="180" height="65" rx="4" fill="#322937" stroke="#cfbfd4"/>
 <circle cx="233" cy="250" r="4" fill="#151019"/>
 <text x="246" y="240" fill="#e5d9e8" fontSize="20">74HC161</text><text x="221" y="305">U1</text>
 <rect x="522" y="209" width="76" height="76" fill="#c7bdca" stroke="#48374c" strokeWidth="4"/>
 <circle cx="560" cy="250" r="26" fill="#261b2c"/>
 <circle className="switch" cx="560" cy="242" r="25" fill="#514358" stroke="#a494ab"/>
 <text x="545" y="310">CLK</text>
 <rect x="60" y="280" width="78" height="33" stroke="#4b3056" fill="#99778e" fillOpacity=".48"/>
 </g></svg>
}
