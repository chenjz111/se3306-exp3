import {chromium} from 'playwright';import assert from 'node:assert/strict';
const url=process.env.TEST_URL||'http://127.0.0.1:3420', mode=process.env.TEST_MODE||'full', mark=process.env.TEST_MARK||'验收评论';
const b=await chromium.launch({headless:true});
try{
 const p=await b.newPage();p.setDefaultTimeout(16000);
 await p.goto(url+'/posts/post-1');
 await p.getByRole('heading',{name:'前端组件化设计',exact:true}).waitFor();
 await p.getByTestId('comments-loaded').waitFor();
 if(mode==='restart'){
  await p.getByText(mark,{exact:true}).waitFor();await p.getByText('点赞 1',{exact:true}).waitFor();console.log('PASS persisted comment and like after process restart');process.exitCode=0;
 }else{
  await p.getByRole('button',{name:'点赞',exact:true}).click();await p.getByRole('button',{name:'已点赞',exact:true}).waitFor();
  await p.getByText('点赞 1',{exact:true}).waitFor();
  await p.getByLabel('昵称',{exact:true}).fill(' ');await p.getByLabel('评论',{exact:true}).fill(' ');await p.getByRole('button',{name:'提交评论',exact:true}).click();await p.getByRole('alert').getByText('请填写昵称（1–40字）和评论（1–1000字）').waitFor();await p.getByLabel('昵称',{exact:true}).fill('合成用户');await p.getByLabel('评论',{exact:true}).fill(mark);
  await p.getByRole('button',{name:'提交评论',exact:true}).click();
  await p.getByText(mark,{exact:true}).waitFor();
  await p.reload();await p.getByText(mark,{exact:true}).waitFor();await p.getByText('点赞 1',{exact:true}).waitFor();
  await p.goto(url+'/posts/post-2');await p.getByText('点赞 0',{exact:true}).waitFor();
  await p.goto(url+'/?q=&category=全部&sort=likes&dir=desc&page=1');await p.getByText('共 6 篇，每页 3 篇，第 1/2 页').waitFor();assert.match(await p.locator('.grid article').first().innerText(),/前端组件化设计/);
  await p.getByRole('link',{name:'下一页',exact:true}).click();await p.getByText('共 6 篇，每页 3 篇，第 2/2 页').waitFor();await p.reload();await p.getByText('共 6 篇，每页 3 篇，第 2/2 页').waitFor();
  await p.getByLabel('搜索',{exact:true}).fill('校园');await p.getByRole('button',{name:'筛选',exact:true}).click();await p.getByText('共 1 篇，每页 3 篇，第 1/1 页').waitFor();assert.match(p.url(),/q=/);
  console.log('PASS URL search/pagination/sort, like/count isolation, real comment and refresh');
 }
}finally{await b.close()}
