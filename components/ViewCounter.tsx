'use client';
import {useState,useEffect,useRef} from 'react';
import {recordView} from '@/app/actions';
export default function ViewCounter({slug,initial}:{slug:string;initial:number}){
 const [count,setCount]=useState(initial),seen=useRef('');
 useEffect(()=>{if(seen.current===slug)return;seen.current=slug;recordView(slug).then(setCount).catch(()=>{})},[slug]);
 return <span>浏览 {count}</span>
}
