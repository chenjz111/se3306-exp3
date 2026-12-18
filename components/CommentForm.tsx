'use client';
import {useActionState} from 'react';
import {submitComment} from '@/app/actions';
export default function CommentForm({slug}:{slug:string}){
 const [state,action,pending]=useActionState(submitComment,{});
 return <form action={action}><input type="hidden" name="slug" value={slug}/><label>昵称<input name="nickname" maxLength={40} required/></label><label>评论<textarea name="content" maxLength={1000} required/></label>{state.error&&<p role="alert">{state.error}</p>}<button disabled={pending}>{pending?'提交中…':'提交评论'}</button></form>
}
