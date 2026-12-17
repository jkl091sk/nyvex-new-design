"use client";
import {useEffect,useRef} from "react";
const frag=`precision highp float;uniform float t,k;uniform vec2 r,m;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float F(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y)-m*.3;float d=length(p);vec3 c=vec3(.027,.027,.04);
if(k<.5){vec2 o=vec2(sin(t*.4)*.6,cos(t*.3)*.25);float w=sin(length(p-o)*26.-t*2.)+sin(length(p+o)*26.-t*2.);c+=mix(vec3(.45,.2,1.),vec3(.3,.7,1.),p.x*.5+.5)*smoothstep(.4,2.,w)*(1.3-d*.55);}
else if(k<1.5){vec2 q=vec2(F(p+t*.12),F(p+4.-t*.1));float v=F(p+q*3.);c+=vec3(.02,.2,.65)*smoothstep(.25,.75,v)+vec3(.1,.9,.95)*pow(smoothstep(.4,.8,v*q.x*1.7),2.)+pow(v,6.)*3.;}
else if(k<2.5){for(int i=0;i<7;i++){float j=float(i);float y=p.y+sin(p.x*1.6+t*.6+j*.4)*.4+sin(p.x*3.-t*.4+j)*.1-(j-3.)*.09;c+=mix(vec3(1.,.2,.45),vec3(.5,.25,1.),j/6.)*.007/(abs(y)+.004);}}
else{float s=F(p/max(d,.01)*3.+d*2.-t*.25);vec3 col=k<3.5?vec3(1.,.55,.15):vec3(.55,.3,1.);float g=exp(-abs(d-.62)*(9.-s*7.));c+=col*g*(.4+s*1.3)+pow(g,8.)*.7;c*=smoothstep(.55,.63,d)*.95+.05;}
gl_FragColor=vec4(c+h(p+t)*.025,1.);}`;
export default function Shader({k,className=""}:{k:number;className?:string}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const c=ref.current!,g=c.getContext("webgl");if(!g)return;
  const P=g.createProgram()!;[[g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"],[g.FRAGMENT_SHADER,frag]].forEach(([type,src])=>{const s=g.createShader(type as number)!;g.shaderSource(s,src as string);g.compileShader(s);g.attachShader(P,s)});
  g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const U=(x:string)=>g.getUniformLocation(P,x);let on=false,id=0,mx=0,my=0,tx=0,ty=0;const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw=(ms:number)=>{const s=Math.min(devicePixelRatio,1.5),w=c.clientWidth*s|0,h=c.clientHeight*s|0;if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}mx+=(tx-mx)*.05;my+=(ty-my)*.05;g.uniform1f(U("t"),ms/1000);g.uniform1f(U("k"),k);g.uniform2f(U("r"),w,h);g.uniform2f(U("m"),mx,my);g.drawArrays(g.TRIANGLES,0,3);if(on&&!still)id=requestAnimationFrame(draw)};
  const o=new IntersectionObserver(([e])=>{cancelAnimationFrame(id);on=e.isIntersecting;if(on)id=requestAnimationFrame(draw)});o.observe(c);
  const move=(e:PointerEvent)=>{const b=c.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=.5-(e.clientY-b.top)/b.height};c.parentElement!.addEventListener("pointermove",move);
  return()=>{cancelAnimationFrame(id);o.disconnect();c.parentElement?.removeEventListener("pointermove",move)}},[k]);
 return <canvas ref={ref} aria-hidden className={"absolute inset-0 h-full w-full "+className}/>}
