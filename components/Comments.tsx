import {connection} from 'next/server';
export default async function Comments(){
 await connection();
 await new Promise(resolve=>setTimeout(resolve,1200));
 return <p data-testid="comments-loaded" className="text-sm text-gray-500">评论功能任务十实现，这里先演示慢组件。</p>;
}
