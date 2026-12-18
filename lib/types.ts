export type Post = {id:string;slug:string;title:string;content:string;category:string;publishedAt:string;likes:number;views:number};
export type Draft = Pick<Post,'title'|'content'|'category'>;
export type Comment = {id:string;postSlug:string;nickname:string;content:string;createdAt:string};
