"use server";
import {updateTag,revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
import {addPost,updatePost,deletePost} from '@/lib/posts';
import type {Draft} from '@/lib/types';
export type State={error?:string};
function draft(f:FormData):Draft|null{
 const title=String(f.get('title')||'').trim(),content=String(f.get('content')||'').trim(),category=String(f.get('category')||'技术');
 return title&&content&&title.length<=120&&content.length<=20000&&['技术','生活','随笔'].includes(category)?{title,content,category}:null;
}
function refresh(){updateTag('posts');revalidatePath('/','layout');}
export async function savePost(_prev:State,f:FormData):Promise<State>{
 const d=draft(f);if(!d)return {error:'标题、正文与分类须合法'};
 try{const slug=String(f.get('slug')||'');if(slug)await updatePost(slug,d);else await addPost(d);}
 catch{return {error:'保存失败，请重试'}}
 refresh();
 redirect('/');
}
export async function removePost(f:FormData){const slug=String(f.get('slug')||'');if(slug){await deletePost(slug);refresh()}redirect('/')}
