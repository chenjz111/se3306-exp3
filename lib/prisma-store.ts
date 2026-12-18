import {PrismaClient} from '@prisma/client';
import {randomUUID} from 'node:crypto';
import type {Draft} from './types';
const g=globalThis as unknown as {lab3Prisma?:PrismaClient};
function db(){
 if(!g.lab3Prisma)g.lab3Prisma=new PrismaClient();
 return g.lab3Prisma
}
export async function readPosts(){return db().post.findMany()}
export async function addPost(d:Draft){
 const id=randomUUID();
 return db().post.create({data:{...d,id,slug:'post-'+id,publishedAt:new Date().toISOString().slice(0,10)}})
}
export async function updatePost(slug:string,d:Draft){await db().post.update({where:{slug},data:d});return true}
export async function deletePost(slug:string){await db().post.deleteMany({where:{slug}});return true}
export async function increment(slug:string,field:'likes'|'views'){
 const p=await db().post.update({where:{slug},data:field==='likes'?{likes:{increment:1}}:{views:{increment:1}}});
 return p[field]
}
export async function readComments(slug:string){return db().comment.findMany({where:{postSlug:slug},orderBy:[{createdAt:'asc'},{id:'asc'}]})}
export async function addComment(slug:string,nickname:string,content:string){
 return db().comment.create({data:{id:randomUUID(),postSlug:slug,nickname,content,createdAt:new Date().toISOString()}})
}
