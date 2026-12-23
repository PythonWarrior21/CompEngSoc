const range=(n:number)=>Array.from({length:n},(_,i)=>i);

// One 16-cycle window of a synchronous binary counter. The second copy
// scrolls seamlessly into the first, including the rollover edge.
export default function Traces(){
 return <svg className="traces" viewBox="0 0 1280 640" preserveAspectRatio="none" aria-hidden="true">
 <g className="stream">{[0,1280].map(offset=><g transform={"translate("+offset+")"} key={offset}>
 {range(16).map(i=><g key={i} transform={"translate("+80*i+")"}>
 <path d="M0 0V640 M40 0V640" stroke="#cfabee" opacity=".17" strokeDasharray="2 5"/>
 <text x="5" y="19">{i*10} ns</text>
 <path d="M0 120l6 -13h68l6 13 -6 13H6Z" fill="#452e59" stroke="#d2a2ff"/>
 <text x="23" y="124">{i.toString(2).padStart(4,"0")}</text>
 </g>)}
 {[1,2,4,8,16,1,2,4,8].map((period,i)=>{
 const y=i*61+(i===0?76:105);
 const w=period*40;
 return <path key={i} d={"M0 "+y+("v-32h"+w+"v32h"+w).repeat(16/period)} fill="none" stroke={i%2?"#a17cdd":"#ddaaff"} strokeWidth="1.4"/>
 })}
 </g>)}</g>
 <path d="M747 0V640" stroke="#ffe790"/><path d="M739 0h16l-8 12Z" fill="#ffe790"/>
 </svg>
}
