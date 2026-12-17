"use client";
import {useEffect} from "react";
export default function FX(){useEffect(()=>{
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
 document.querySelectorAll(".rv").forEach(e=>io.observe(e));
 const mv=(e:PointerEvent)=>{const t=(e.target as HTMLElement).closest<HTMLElement>(".spot");if(!t)return;const b=t.getBoundingClientRect();t.style.setProperty("--x",e.clientX-b.left+"px");t.style.setProperty("--y",e.clientY-b.top+"px")};
 addEventListener("pointermove",mv);return()=>{io.disconnect();removeEventListener("pointermove",mv)}},[]);return null}
