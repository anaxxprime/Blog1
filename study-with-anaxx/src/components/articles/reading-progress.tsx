"use client";
import { useEffect, useState } from "react";
export function ReadingProgress() { const [progress, setProgress] = useState(0); useEffect(()=>{ const onScroll=()=>{ const h=document.documentElement; const total=h.scrollHeight-h.clientHeight; setProgress(total ? (h.scrollTop/total)*100 : 0);}; onScroll(); window.addEventListener("scroll", onScroll, { passive:true }); return()=>window.removeEventListener("scroll", onScroll);},[]); return <div className="fixed left-0 top-0 z-[60] h-1 bg-zinc-950 transition-all dark:bg-white" style={{ width: `${progress}%` }} />; }
