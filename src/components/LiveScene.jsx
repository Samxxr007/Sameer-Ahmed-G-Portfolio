import { useEffect, useRef, useState } from "react";

const chapters = [
  ["home", "Opening / Identity"], ["projects", "01 / Selected work"], ["about","02 / About"],
  ["skills","03 / Capabilities"], ["experience","04 / Experience"], ["certificates","05 / Credentials"], ["contact","06 / Contact"]
];
const palette = [[138,206,242],[133,216,198],[232,187,133],[150,179,246],[190,181,244],[138,206,242],[232,187,133]];
const lerp=(a,b,t)=>a+(b-a)*t;
export default function LiveScene(){
  const canvasRef=useRef(null);
  const [chapter,setChapter]=useState(0);
  const [paused,setPaused]=useState(false);
  const motionState=useRef({paused:false});
  useEffect(()=>{motionState.current.paused=paused;document.documentElement.classList.toggle("motion-paused",paused);return()=>document.documentElement.classList.remove("motion-paused")},[paused]);
  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas.getContext("2d");
    if(!ctx)return;
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    let w=0,h=0,frame=0,active=0,desired=0,progress=0,last=0,time=0,px=0,py=0,tx=0,ty=0;
    let color=palette[0].slice();
    const points=Array.from({length:420},(_,i)=>{
      const a=i*Math.PI*(3-Math.sqrt(5)), b=Math.acos(1-2*(i+.5)/420);
      return [Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a),i];
    });
    const resize=()=>{w=window.innerWidth;h=window.innerHeight;const d=Math.min(devicePixelRatio||1,1.5);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)};
    const scroll=()=>{
      const y=window.scrollY+h*.38;
      let i=0;
      chapters.forEach(([id],j)=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top+window.scrollY<=y)i=j});
      if(i!==desired){desired=i;setChapter(i)}
      progress=window.scrollY/Math.max(1,document.documentElement.scrollHeight-h);
    };
    const pointer=e=>{tx=(e.clientX/w-.5)*2;ty=(e.clientY/h-.5)*2};
    function draw(ts){
      const delta=Math.min(50,ts-last||16);last=ts;
      if(!preference.matches&&!motionState.current.paused)time+=delta*.001;
      active=lerp(active,desired,.035);px=lerp(px,tx,.055);py=lerp(py,ty,.055);
      color=color.map((v,i)=>lerp(v,palette[desired][i],.025));
      const tint=color.map(Math.round).join(",");
      ctx.clearRect(0,0,w,h);
      const mobile=w<650;
      const centerX=w*(mobile?.76:lerp(.77,.87,Math.min(1,active)));
      const centerY=h*(desired===0?.46:.52);
      const radius=Math.min(w*(mobile?.50:.34),h*.49);
      const a=time*.34+progress*5+px*.7,b=time*.19+py*.5+active*.35;
      const cos=Math.cos(a),sin=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      const projected=points.map(([x,y,z,i])=>{
        const from=Math.floor(active),to=Math.min(6,from+1),shape=active-from;
        function form(scene){
          if(scene===1||scene===4)return [x*(1+.3*Math.sin(y*6+time)),y,z*.75];
          if(scene===2||scene===5)return [x*(1+.15*Math.sin(i*.18+time*.6)),y*.74,z];
          if(scene===3||scene===6){const ring=Math.atan2(z,x);return [Math.cos(ring)*(.75+.26*y),y*.6,Math.sin(ring)*(.75+.26*y)]}
          return [x,y,z];
        }
        const start=form(from),end=form(to);
        let xx=lerp(start[0],end[0],shape),yy=lerp(start[1],end[1],shape),zz=lerp(start[2],end[2],shape);
        const mix=0.07*Math.sin(shape*Math.PI);
        xx+=Math.sin(i*.51+time)*mix;yy+=Math.cos(i*.31+time)*mix;
        const X=xx*cos-zz*sin,Z=xx*sin+zz*cos,Y=yy*cb-Z*sb,depth=yy*sb+Z*cb;
        const perspective=2.9/(3.8-depth);
        return [centerX+X*radius*perspective,centerY+Y*radius*perspective,depth,i];
      });
      const intensity=lerp(.96,.38,Math.min(1,active));
      ctx.strokeStyle='rgba('+tint+','+(intensity*.16)+')';ctx.lineWidth=.7;
      for(let i=0;i<projected.length-13;i+=2){const p=projected[i],q=projected[i+13];ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
      projected.sort((a,b)=>a[2]-b[2]);
      for(const [x,y,z,i] of projected){const alpha=intensity*(.18+.82*(z+1)/2);ctx.fillStyle='rgba('+tint+','+Math.max(.04,alpha)+')';ctx.beginPath();ctx.arc(x,y,i%31===0?2.2:1.1+Math.max(0,z)*.65,0,Math.PI*2);ctx.fill()}
      frame=requestAnimationFrame(draw);
    }
    resize();scroll();window.addEventListener("resize",resize);window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("pointermove",pointer,{passive:true});frame=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",resize);window.removeEventListener("scroll",scroll);window.removeEventListener("pointermove",pointer)};
  },[]);
  return <>
    <canvas ref={canvasRef} className="live-canvas" aria-hidden="true"/>
    <aside className="chapter-dock" aria-label="Chapter navigation">
      <span className="chapter-live"><i/>{chapters[chapter][1]}</span>
      <nav>{chapters.map(([id,label],i)=><a key={id} href={'#'+id} className={chapter===i?'active':''} aria-label={label} aria-current={chapter===i?'location':undefined}><span>{String(i).padStart(2,"0")}</span></a>)}</nav>
      <button onClick={()=>setPaused(p=>!p)} aria-pressed={paused} aria-label={paused?"Resume ambient motion":"Pause ambient motion"}>{paused?"PLAY":"PAUSE"}</button>
    </aside>
  </>;
}
