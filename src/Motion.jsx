import { useEffect, useRef } from 'react'

// Lorenz system, integrated with fourth-order Runge–Kutta.
function trajectory() {
  const f = ([x,y,z]) => [10*(y-x), x*(28-z)-y, x*y-8*z/3]
  const add = (a,b,s) => a.map((v,i) => v+b[i]*s)
  let p = [1,1,1]; const points = []; const h = .008
  for(let i=0;i<5900;i++) {
    const a=f(p), b=f(add(p,a,h/2)), c=f(add(p,b,h/2)), d=f(add(p,c,h))
    p=p.map((v,j)=>v+h*(a[j]+2*b[j]+2*c[j]+d[j])/6)
    if(i>900 && i%2===0) points.push([p[0],p[1],p[2]-25])
  }
  return points
}
const points=trajectory()
export function Attractor({ light }) {
  const ref=useRef(null)
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas.getContext('2d'); if(!ctx) return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine=window.matchMedia('(pointer: fine)')
    let w=0,h=0,frame=0,visible=true,px=0,py=0,tx=0,ty=0,angle=.25,last=0
    const draw=(time=0)=>{
      const dt=last?Math.min(time-last,50):0; last=time
      if(!reduced.matches){angle+=dt*.00016;px+=(tx-px)*.055;py+=(ty-py)*.055}
      ctx.clearRect(0,0,w,h)
      const a=angle+px*.48, b=.13+py*.23, ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b)
      const scale=Math.min(w/48,h/47), step=w<500?2:1
      const projected=points.map(([x,y,z])=>{const X=x*ca+y*sa,Y=-x*sa+y*ca,Z=z*cb-Y*sb,depth=Y*cb+z*sb;const k=85/(85+depth);return [w*.5+X*scale*k,h*.49-Z*scale*k,depth]})
      ctx.lineCap='round';ctx.lineJoin='round'
      // Batch segments by depth: eight strokes instead of thousands per frame.
      const bins=Array.from({length:8},()=>new Path2D())
      for(let i=step;i<projected.length;i+=step){const p=projected[i-step],q=projected[i],v=Math.max(0,Math.min(7,Math.floor((q[2]+26)/52*8)));bins[v].moveTo(p[0],p[1]);bins[v].lineTo(q[0],q[1])}
      bins.forEach((path,i)=>{const v=i/7;ctx.strokeStyle=light?`rgba(${Math.round(155+60*v)},18,56,${.2+v*.43})`:`rgba(${Math.round(135+120*v)},${Math.round(12+60*v)},${Math.round(70+38*v)},${.23+v*.58})`;ctx.lineWidth=.65+v*.65;ctx.stroke(path)})
      if(!reduced.matches){const q=projected[Math.floor(time/23)%projected.length];ctx.beginPath();ctx.arc(q[0],q[1],2.5,0,Math.PI*2);ctx.fillStyle=light?'#b30f35':'#ffbdc7';ctx.fill()}
    }
    const loop=(t)=>{frame=0;if(!visible||document.hidden||reduced.matches)return;draw(t);frame=requestAnimationFrame(loop)}
    const start=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(loop);else draw()}
    const resize=()=>{const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;const dpr=Math.min(window.devicePixelRatio||1,1.7);canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
    const move=(e)=>{if(!fine.matches||reduced.matches)return;const r=canvas.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width/2)));ty=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height/2)))}
    const reset=()=>{tx=0;ty=0}
    const ro=new ResizeObserver(resize);ro.observe(canvas)
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()});io.observe(canvas)
    const parent=canvas.closest('.hero-frame');parent?.addEventListener('pointermove',move);parent?.addEventListener('pointerleave',reset)
    document.addEventListener('visibilitychange',start);reduced.addEventListener('change',start);resize();start()
    return()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();parent?.removeEventListener('pointermove',move);parent?.removeEventListener('pointerleave',reset);document.removeEventListener('visibilitychange',start);reduced.removeEventListener('change',start)}
  },[light])
  return <canvas ref={ref} className="attractor" aria-hidden="true"/>
}

