"use client";
import {useActionState,useState} from 'react';
import {savePost,type State} from '@/app/actions';
import type {Post} from '@/lib/types';
export default function PostForm({post}:{post?:Post}){
 const [state,action,pending]=useActionState(savePost,{} as State);
 const [title,setTitle]=useState(post?.title||''),[content,setContent]=useState(post?.content||''),[category,setCategory]=useState(post?.category||'技术');
 return <form action={action}><input type="hidden" name="slug" value={post?.slug||''}/><label>标题<input name="title" value={title} onChange={e=>setTitle(e.target.value)} maxLength={120}/></label><label>正文<textarea name="content" value={content} onChange={e=>setContent(e.target.value)}/></label><label>分类<select name="category" value={category} onChange={e=>setCategory(e.target.value)}>{['技术','生活','随笔'].map(c=><option key={c}>{c}</option>)}</select></label>{state.error&&<p className="error" role="alert">{state.error}</p>}<button disabled={pending}>{pending?'保存中…':'保存文章'}</button></form>
}
