import {connection} from 'next/server';
import {getComments} from '@/lib/posts';
import CommentForm from './CommentForm';
export default async function Comments({slug}:{slug:string}){
 await connection();await new Promise(resolve=>setTimeout(resolve,1200));
 const comments=await getComments(slug);
 return <section data-testid="comments-loaded"><h2>评论</h2>{comments.map(c=><article key={c.id}><b>{c.nickname}</b><small> {c.createdAt.slice(0,10)}</small><p>{c.content}</p></article>)}{!comments.length&&<p>暂无评论</p>}<CommentForm slug={slug}/></section>
}
