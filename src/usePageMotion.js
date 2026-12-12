import { useEffect } from 'react'

export function usePageMotion(ref) {
  useEffect(()=>{
    const root=ref.current;if(!root)return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    const targets=[...root.querySelectorAll('.reveal')]
    let raf=0
    const update=()=>{raf=0;const max=document.documentElement.scrollHeight-window.innerHeight;root.style.setProperty('--progress',max>0?Math.min(1,window.scrollY/max):0);root.style.setProperty('--hero-shift',reduced.matches?'0px':`${Math.min(window.scrollY,650)*.095}px`)}
    const scroll=()=>{if(!raf)raf=requestAnimationFrame(update)}
    const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}},{threshold:.08,rootMargin:'0px 0px -20px 0px'})
    targets.forEach(el=>observer.observe(el));root.classList.add('motion-ready');update()
    window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);reduced.addEventListener('change',scroll)
    return()=>{observer.disconnect();cancelAnimationFrame(raf);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);reduced.removeEventListener('change',scroll);root.classList.remove('motion-ready')}
  },[ref])
}
