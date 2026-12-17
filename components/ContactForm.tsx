"use client";
import {useState} from "react";
import {Check,Copy,Send} from "lucide-react";
import {C,EMAIL,Lang} from "../lib/content";
export function CopyEmail({l}:{l:Lang}){
 const [ok,set]=useState(false),f=C[l].form;
 return <div className="flex flex-wrap items-center gap-4"><a className="break-all text-lg underline decoration-violet-400 underline-offset-8 md:text-2xl" href={"mailto:"+EMAIL}>{EMAIL}</a>
  <button className="btn" onClick={()=>navigator.clipboard?.writeText(EMAIL).then(()=>{set(true);setTimeout(()=>set(false),2000)})}>{ok?<Check size={16}/>:<Copy size={16}/>}{ok?f.copied:f.copy}</button></div>}
export default function ContactForm({l}:{l:Lang}){
 const c=C[l],f=c.form,[v,set]=useState({n:"",e:"",t:c.services[0][0],m:""});
 const on=(k:string)=>(e:{target:{value:string}})=>set({...v,[k]:e.target.value});
 const go=(e:React.FormEvent)=>{e.preventDefault();location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(v.t+" — "+v.n)}&body=${encodeURIComponent(`${v.m}\n\n${v.n}\n${v.e}`)}`};
 return <form onSubmit={go} className="glass space-y-8 rounded-sm p-6 md:p-10">
  <label className="block"><span className="d text-xs text-violet-300">{f.name}</span><input required className="field" value={v.n} onChange={on("n")} autoComplete="name"/></label>
  <label className="block"><span className="d text-xs text-violet-300">{f.mail}</span><input required type="email" className="field" value={v.e} onChange={on("e")} autoComplete="email"/></label>
  <label className="block"><span className="d text-xs text-violet-300">{f.type}</span><select className="field" value={v.t} onChange={on("t")}>{[...c.services.map(s=>s[0]),f.other].map(o=><option key={o} className="bg-[#100c1e]">{o}</option>)}</select></label>
  <label className="block"><span className="d text-xs text-violet-300">{f.msg}</span><textarea required rows={5} className="field" value={v.m} onChange={on("m")}/></label>
  <div className="flex flex-wrap items-center gap-5"><button className="btn btn-big" type="submit">{f.send} <Send size={18}/></button><p className="max-w-xs text-xs text-white/50">{f.hint}</p></div></form>}
