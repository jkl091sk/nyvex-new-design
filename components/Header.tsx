"use client";
import {usePathname} from "next/navigation";
import {Menu,X} from "lucide-react";
import {useEffect,useState} from "react";
import {C,Lang} from "../lib/content";
const keys=["","projects","about","services","contact"];
export default function Header({l}:{l:Lang}){
 const [open,set]=useState(false),path=usePathname()||"",alt=l==="en"?"ua":"en",c=C[l],href=(p:string)=>`/${l}/${p&&p+"/"}`;
 useEffect(()=>{document.body.style.overflow=open?"hidden":"";const f=(e:KeyboardEvent)=>e.key==="Escape"&&set(false);addEventListener("keydown",f);return()=>{removeEventListener("keydown",f);document.body.style.overflow=""}},[open]);
 const sw=<a className="link text-sm uppercase" href={path.replace("/"+l,"/"+alt)||`/${alt}/`} hrefLang={alt}>{alt}</a>;
 return <><header className="glass fixed inset-x-4 top-4 z-40 mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-2.5">
  <a href={href("")} className="d flex items-center gap-2 tracking-[.2em]"><img src="/brand/nyvex-mark.svg" alt="" width={26} height={26}/>Nyvex.</a>
  <nav className="hidden items-center gap-7 text-sm md:flex">{c.nav.map((n,i)=><a key={n} href={href(keys[i])} className="link" aria-current={path===href(keys[i])?"page":undefined}>{n}</a>)}{sw}<a className="btn" href={href("contact")}>{c.talk}</a></nav>
  <button className="orb md:!hidden" aria-label="Menu" aria-expanded={open} onClick={()=>set(true)}><Menu size={18}/></button></header>
 {open&&<div className="fixed inset-0 z-50 flex flex-col justify-center gap-5 bg-[#120c24] px-8">
  <button className="orb absolute right-6 top-6" aria-label="Close" onClick={()=>set(false)}><X size={18}/></button>
  {c.nav.map((n,i)=><a key={n} className="d text-4xl" href={href(keys[i])} onClick={()=>set(false)}>{n}</a>)}<div className="mt-4">{sw}</div></div>}</>}
