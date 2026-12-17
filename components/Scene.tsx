"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {useEffect,useMemo,useRef,useState} from "react";
import * as THREE from "three";
import {useInView,useReducedMotion} from "framer-motion";
const vert=`uniform float t;varying vec3 n,v;varying float d;void main(){d=sin(position.x*3.+t)*sin(position.y*4.+t*.7)*sin(position.z*3.+t*.5);vec3 p=position+normal*(d*.2+sin(position.x*7.+t*1.3)*sin(position.y*6.-t)*.035);vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=-m.xyz;gl_Position=projectionMatrix*m;}`;
const frag=`varying vec3 n,v;varying float d;void main(){vec3 N=normalize(n),V=normalize(v);float f=pow(1.-max(dot(N,V),0.),2.2);vec3 L=normalize(vec3(-.6,.7,.5));float s=pow(max(dot(reflect(-L,N),V),0.),28.);vec3 ir=.5+.5*cos(6.28*(f*.8+d*.35+N.y*.2)+vec3(.6,1.8,3.6));vec3 c=vec3(.02,.012,.05)+mix(vec3(.4,.15,1.),ir,.55)*f*1.5+vec3(.9,.2,.7)*pow(max(dot(N,vec3(-.8,-.5,.2)),0.),3.)*.6+vec3(.1,.3,.9)*max(dot(N,vec3(.8,-.4,.3)),0.)*.5+s*.9+d*.06;gl_FragColor=vec4(c,1.);}`;
function World({small,hot}:{small:boolean;hot:boolean}){
 const g=useRef<THREE.Group>(null),r=useRef<THREE.Group>(null),m=useRef<THREE.ShaderMaterial>(null),mouse=useRef({x:0,y:0});
 const u=useMemo(()=>({t:{value:0}}),[]);
 const pts=useMemo(()=>Float32Array.from({length:(small?250:800)*3},()=>(Math.random()-.5)*11),[small]);
 useEffect(()=>{const f=(e:PointerEvent)=>{mouse.current={x:e.clientX/innerWidth-.5,y:e.clientY/innerHeight-.5}};addEventListener("pointermove",f);return()=>removeEventListener("pointermove",f)},[]);
 useFrame((_,dt)=>{if(m.current)m.current.uniforms.t.value+=dt*(hot?2:.8);if(g.current){g.current.rotation.y+=(mouse.current.x*.7-g.current.rotation.y)*.04;g.current.rotation.x+=(mouse.current.y*.5-g.current.rotation.x)*.04}r.current?.children.forEach((c,i)=>{c.rotation.z+=dt*(.1+i*.07);c.rotation.y+=dt*.05})});
 return <group ref={g} scale={small?.65:1}>
  <mesh><icosahedronGeometry args={[1.55,small?24:48]}/><shaderMaterial ref={m} uniforms={u} vertexShader={vert} fragmentShader={frag}/></mesh>
  <group ref={r}>{[2.15,2.5,2.9].map((s,i)=><mesh key={s} rotation={[1.1+i*.35,i*.5,0]}><torusGeometry args={[s,.006,6,160,i?Math.PI*1.7:Math.PI*2]}/><meshBasicMaterial color={i===1?"#5b8cff":"#a78bfa"} transparent opacity={.55}/></mesh>)}</group>
  <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[pts,3]}/></bufferGeometry><pointsMaterial size={.018} color="#c4b5fd" transparent opacity={.7}/></points>
 </group>}
export default function Scene(){
 const el=useRef<HTMLDivElement>(null),seen=useInView(el),still=useReducedMotion();
 const [small,setSmall]=useState(false),[hot,setHot]=useState(false);
 useEffect(()=>setSmall(innerWidth<768),[]);
 return <div ref={el} className="absolute inset-0" onPointerDown={()=>setHot(h=>!h)}><div className="halo"/><Canvas camera={{position:[0,0,6]}} dpr={[1,small?1.5:2]} frameloop={still?"demand":seen?"always":"never"} fallback={<div className="aura"/>}><World small={small} hot={hot}/></Canvas></div>}
