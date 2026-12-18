import {PrismaClient} from '@prisma/client';
import {readFile} from 'node:fs/promises';
const db=new PrismaClient();
try{
 const seed=JSON.parse(await readFile(new URL('../lib/seed.json',import.meta.url),'utf8'));
 await db.$transaction(async tx=>{
  if(await tx.labState.findUnique({where:{key:'seed-v1'}}))return;
  if(await tx.post.count()===0) await tx.post.createMany({data:seed.map(({id,slug,title,content,category,publishedAt,likes,views})=>({id,slug,title,content,category,publishedAt,likes,views}))});
  await tx.labState.create({data:{key:'seed-v1'}});
 })
}finally{await db.$disconnect()}
