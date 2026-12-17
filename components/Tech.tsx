"use client";
import {useRef} from "react";
import T,{TL} from "../lib/tech";
import {Lang} from "../lib/content";
function Tag({name,l}:{name:string;l:Lang}){
 const r=useRef<HTMLDialogElement>(null),i=l==="ua"?1:0,x=T[name]?.[i],L=TL[i];
 if(!x)return <span className="chip">{name}</span>;
 return <><button className="chip" aria-haspopup="dialog" onClick={()=>r.current?.showModal()}>{name}</button>
 <dialog ref={r} aria-label={name} onClick={e=>e.target===r.current&&r.current?.close()}><h3 className="d text-lg">{name}</h3>
  <dl className="mt-6 space-y-5">{x.map((t,k)=><div key={k}><dt className="d text-[11px] text-violet-300">{L[k]}</dt><dd className="mt-1">{t}</dd></div>)}</dl>
  <button className="btn mt-8" autoFocus onClick={()=>r.current?.close()}>{L[3]}</button></dialog></>}
export default function TechList({items,l}:{items:string[];l:Lang}){return <div><ul className="flex flex-wrap gap-2">{items.map(t=><li key={t}><Tag name={t} l={l}/></li>)}</ul><p className="mt-4 text-xs text-white/40">{TL[l==="ua"?1:0][4]}</p></div>}
