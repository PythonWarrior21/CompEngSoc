"use client"; import {usePathname} from "next/navigation"; import Link from "next/link";
import Image from "next/image";
import { navLinks } from "./navLinks";

export default function Nav(){ const path=usePathname();
  return <header className="mast">
    <Link href="/" className="word"><Image src="/mark.svg" width={36} height={36} alt=""/>CompEngSoc</Link>
    <span>UNSW Computer<br/>Engineering Society</span>
    <nav aria-label="Main">{navLinks.map(l=><Link aria-current={path.startsWith(l.href)?"page":undefined} key={l.href} href={l.href}>{l.label}</Link>)}
      <Link href="/#contact">Join us ↗</Link>
    </nav>
  </header>
}


