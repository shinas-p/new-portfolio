'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
export default function Motion(){useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.registerPlugin(ScrollTrigger);const lenis=new Lenis({autoRaf:false});lenis.on('scroll',ScrollTrigger.update);const tick=(t:number)=>lenis.raf(t*1000);gsap.ticker.add(tick);const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>{gsap.from(el,{y:25,opacity:0,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 95%',once:true}})});});return()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy()};},[]);return null;}
