import Link from "next/link";
import Counter from "./Counter";
import {getHomeEvents,getSiteSettings,getPosts} from "@/lib/content";
import {formatDate} from "@/lib/dates";

export default async function Home(){
 const [settings,events,posts]=await Promise.all([getSiteSettings(),getHomeEvents(),getPosts()]);
 const discord=settings?.socials?.find(s=>s.platform==="discord")?.url || "https://discord.gg/DHFDcaNgSH";
 const links=[...posts.map(p=>({title:p.title,label:p.category||"Blog",href:"/blog/"+p.slug})),
 {title:"Inside the four-bit counter",label:"Bench notes",href:"#note"},
 {title:"Course notes & resources",label:"Academics",href:"/academics"}].slice(0,2);
 return <main className="bench">
 <Counter/>
 <section className="reading"><h2>On the reading list</h2>
 {links.map(l=><a key={l.href} href={l.href}><small>{l.label}</small>{l.title}<b>↗</b></a>)}</section>
 <article className="spread" id="note"><div><small>01 / Digital logic</small><h2>What happens<br/>after fifteen?</h2></div>
 <div><p>Each LED holds a place in a binary number. From left to right, the lights are worth 8, 4, 2 and 1. Add the lit values to read the count.</p>
 <p>Try going from 7 to 8. On the rising edge of the clock, the three low bits switch off together and the high bit turns on. At 15, all four lights are on. The next pulse needs a fifth bit to represent 16, so the four outputs wrap to 0000.</p>
 <a href="#counter">Try the counter ↑</a></div></article>
 <section className="spread"><div><small>02 / CompEngSoc</small><h2>Society events</h2></div>
 <div>{events.map(e=><a className="eventRow" key={e.slug} href={"/events/"+e.slug}><small>{formatDate(e.startDateTime)}</small>{e.title} ↗</a>)}<Link href="/events">View all events →</Link></div></section>
 <section id="contact" className="spread"><div><small>03 / UNSW</small><h2>Join CompEngSoc</h2></div>
 <div><p>We’re the UNSW Computer Engineering Society. Meet other students, build hardware together and share what you learn.</p>
 <a href={discord}>Join our Discord ↗</a> {settings?.contactEmail && <a href={"mailto:"+settings.contactEmail}>Email us ↗</a>}
 {settings?.newsletterUrl && <a href={settings.newsletterUrl}>Newsletter ↗</a>}
 <a href="https://www.unsw.edu.au/engineering/study-with-us/study-areas/computer-engineering" target="_blank" rel="noopener noreferrer">Study Computer Engineering ↗</a></div></section>
 </main>
}

