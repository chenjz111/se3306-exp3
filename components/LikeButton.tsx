'use client';
import {useState,useTransition} from 'react';
import {likePost} from '@/app/actions';
export default function LikeButton({slug,initial}:{slug:string;initial:number}){
 const [count,setCount]=useState(initial),[liked,setLiked]=useState(false),[error,setError]=useState(''),[pending,start]=useTransition();
 return <><button disabled={pending||liked} aria-pressed={liked} onClick={()=>start(async()=>{try{setCount(await likePost(slug));setLiked(true);setError('')}catch{setError('点赞失败，请重试')}})}>{liked?'已点赞':'点赞'}</button><span>点赞 {count}</span>{error&&<span role="alert">{error}</span>}</>
}
