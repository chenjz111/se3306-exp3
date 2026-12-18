import type {Post,Draft,Comment} from './types';
import seed from './seed.json';
import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
const dir=process.env.LAB3_DATA_DIR || path.join(process.cwd(),'data');
const postsFile=path.join(dir,'posts.json'),commentsFile=path.join(dir,'comments.json');
async function load<T>(file:string,fallback:T):Promise<T>{
 try{return JSON.parse(await readFile(file,'utf8')) as T}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return fallback;throw e}
}
async function write<T>(file:string,rows:T){
 await mkdir(dir,{recursive:true});const tmp=file+'.'+randomUUID();
 await writeFile(tmp,JSON.stringify(rows,null,2));await rename(tmp,file);
}
let tail:Promise<unknown>=Promise.resolve();
function serial<T>(fn:()=>Promise<T>):Promise<T>{const next=tail.then(fn);tail=next.catch(()=>{});return next}
export async function readPosts():Promise<Post[]>{
 return (await load<Post[]>(postsFile,seed)).map(p=>({...p,likes:p.likes??0,views:p.views??0}))
}
async function change<T>(fn:(rows:Post[])=>{rows:Post[];value:T}):Promise<T>{
 return serial(async()=>{const r=fn(await readPosts());await write(postsFile,r.rows);return r.value})
}
export async function addPost(d:Draft){
 return change(rows=>{const id=randomUUID(),post={...d,id,slug:'post-'+id,publishedAt:new Date().toISOString().slice(0,10),likes:0,views:0};return {rows:[post,...rows],value:post}})
}
export async function updatePost(slug:string,d:Draft){
 return change(rows=>{if(!rows.some(p=>p.slug===slug))throw Error('文章不存在');return {rows:rows.map(p=>p.slug===slug?{...p,...d}:p),value:true}})
}
export async function deletePost(slug:string){
 return serial(async()=>{const rows=await readPosts();await write(postsFile,rows.filter(p=>p.slug!==slug));await write(commentsFile,(await load<Comment[]>(commentsFile,[])).filter(c=>c.postSlug!==slug));return true})
}
export async function increment(slug:string,field:'likes'|'views'){
 return change(rows=>{const p=rows.find(p=>p.slug===slug);if(!p)throw Error('文章不存在');const n=p[field]+1;return {rows:rows.map(p=>p.slug===slug?{...p,[field]:n}:p),value:n}})
}
export async function readComments(slug:string){
 return (await load<Comment[]>(commentsFile,[])).filter(c=>c.postSlug===slug).sort((a,b)=>a.createdAt.localeCompare(b.createdAt))
}
export async function addComment(slug:string,nickname:string,content:string){
 return serial(async()=>{if(!(await readPosts()).some(p=>p.slug===slug))throw Error('文章不存在');const c={id:randomUUID(),postSlug:slug,nickname,content,createdAt:new Date().toISOString()};await write(commentsFile,[...await load<Comment[]>(commentsFile,[]),c]);return c})
}
