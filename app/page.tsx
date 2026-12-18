import Link from 'next/link';
import {Suspense} from 'react';
import {getLivePosts} from '@/lib/posts';
import Filter from '@/components/Filter';
import type {Post} from '@/lib/types';
type Params=Record<string,string|string[]|undefined>;
const first=(v:Params[string])=>Array.isArray(v)?v[0]||'':v||'';
const PAGE_SIZE=3;
function url(q:string,category:string,sort:string,dir:string,page:number){
 const p=new URLSearchParams({q,category,sort,dir,page:String(page)});return '/?'+p.toString()
}
async function List({searchParams}:{searchParams:Promise<Params>}){
 const p=await searchParams,q=first(p.q).trim().slice(0,100),category=first(p.category)||'全部';
 const sort=['time','likes','views'].includes(first(p.sort))?first(p.sort):'time',dir=first(p.dir)==='asc'?'asc':'desc';
 const rows=(await getLivePosts(category)).filter(x=>[x.title,x.content,x.category].some(v=>v.toLowerCase().includes(q.toLowerCase())));
 function value(x:Post){return sort==='likes'?x.likes:sort==='views'?x.views:x.publishedAt}
 rows.sort((a,b)=>{const x=value(a),y=value(b);return (x===y?a.slug.localeCompare(b.slug):x>y?1:-1)*(dir==='asc'?1:-1)});
 const pages=Math.max(1,Math.ceil(rows.length/PAGE_SIZE)),raw=Number(first(p.page)),page=Math.min(pages,Math.max(1,Number.isFinite(raw)?Math.trunc(raw):1));
 return <>
 <form method="get"><label>搜索<input name="q" defaultValue={q} maxLength={100}/></label>
 <label>分类<select name="category" defaultValue={category}>{['全部','技术','生活','随笔'].map(c=><option key={c}>{c}</option>)}</select></label>
 <label>排序<select name="sort" defaultValue={sort}><option value="time">时间</option><option value="likes">点赞</option><option value="views">浏览量</option></select></label>
 <label>方向<select name="dir" defaultValue={dir}><option value="desc">降序</option><option value="asc">升序</option></select></label><button>筛选</button></form>
 <div className="grid">{rows.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE).map(x=><article key={x.id}><small>{x.category} · {x.publishedAt} · 浏览 {x.views} · 点赞 {x.likes}</small><h3><Link href={'/posts/'+x.slug}>{x.title}</Link></h3><p>{x.content.slice(0,80)}</p></article>)}</div>
 {!rows.length&&<p>没有匹配文章</p>}
 <nav aria-label="分页"><p>共 {rows.length} 篇，每页 {PAGE_SIZE} 篇，第 {page}/{pages} 页</p>{page>1&&<Link href={url(q,category,sort,dir,page-1)}>上一页</Link>} {' '}{page<pages&&<Link href={url(q,category,sort,dir,page+1)}>下一页</Link>}</nav>
 </>
}
export default function Home({searchParams}:{searchParams:Promise<Params>}){return <><h2>文章列表</h2><Suspense fallback={<p>文章列表加载中…</p>}><List searchParams={searchParams}/></Suspense><Filter/></>}
