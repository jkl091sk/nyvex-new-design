"use client";
import {useEffect,useRef,useState} from "react";
export default function Count({n}:{n:string}){
 const r=useRef<HTMLSpanElement>(null),[v,set]=useState(n);
 useEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches||!/^\d+$/.test(n))return;
  const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const t=+n,s=performance.now(),f=(now:number)=>{const k=Math.min((now-s)/1400,1);set(String(Math.round(t*(1-Math.pow(1-k,3)))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.6});
  io.observe(r.current!);return()=>io.disconnect()},[n]);
 return <span ref={r}>{v}</span>}
