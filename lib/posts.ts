import {cacheLife,cacheTag} from 'next/cache';
import type {Draft} from './types';
import * as file from './file-store';
import * as prisma from './prisma-store';
const store=()=>process.env.LAB3_STORAGE==='prisma'?prisma:file;
async function read(){return store().readPosts()}
export async function getPosts(category?:string){
 'use cache';cacheLife('minutes');cacheTag('posts');
 const rows=await read();return category&&category!=='全部'?rows.filter(p=>p.category===category):rows
}
export async function getLivePosts(category?:string){const rows=await read();return category&&category!=='全部'?rows.filter(p=>p.category===category):rows}
export async function getPost(slug:string){
 return (await read()).find(p=>p.slug===slug)
}
export async function getComments(slug:string){return store().readComments(slug)}
export async function addPost(d:Draft){return store().addPost(d)}
export async function updatePost(slug:string,d:Draft){return store().updatePost(slug,d)}
export async function deletePost(slug:string){return store().deletePost(slug)}
export async function increment(slug:string,field:'likes'|'views'){return store().increment(slug,field)}
export async function addComment(slug:string,nickname:string,content:string){return store().addComment(slug,nickname,content)}
