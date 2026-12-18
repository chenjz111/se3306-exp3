# SE3306 实验三 · Next.js 全栈博客

Node 22：npm install；npm run dev；npm run build；npm run typecheck；npm start。

App Router、Server Actions、受控表单、缓存失效、Query 分类。 [完整交互验收](https://github.com/chenjz111/se3306-exp1/actions/runs/49833374398) 已验证发布、编辑、删除、刷新、API 一致性、点赞、404。 [公网演示](https://se3306-cjz-exp3.onrender.com) 原验证分支部署，公网状态另行验收。

单实例教学文件存储，免费实例重启/重新部署不保证保留。无生产级身份认证，不存私人资料。

## 任务 9–11：进阶功能候选
- URL 筛选（搜索、分类、页码、时间/点赞/浏览排序、升降序），每页 3 篇；点赞、访问量和评论走 Server Actions。
- 默认 JSON 文件模式（`data/posts.json`、`data/comments.json`，单实例；无持久盘的免费 Render 不承诺跨重部署保存）。动态详情和列表使用真实存储读取，避免进程重启后显示旧计数。原缓存示例可通过 `/api/posts?cached=1` 验证缓存与更新。
- SQLite 模式：本地复制 `.env.example` 为 `.env`，执行 `npm ci`、`npm run db:init`、`npm run dev`。生产构建/启动使用相同配置，并先初始化数据库。采用 Prisma 6.19.0、migration deploy 和一次性种子；不会在进程重启时补回已删除文章。SQLite/JSON 都需要真实持久盘才可跨重部署保存；本工程不擅自购买资源。
- 两个存储实现共享 `lib/posts.ts` 门面，页面与动作无需因切换存储而修改。SQLite 默认文件 `prisma/dev.db` 不入仓库。未迁移既有公网演示记录：不把本地数据库测试称为线上持久化。

## 最终验收与材料

任务一至七和已实现的进阶功能均有实际验证记录。动态详情断网刷新会失败；独立静态快照 Service Worker 练习已验证离线刷新；不宣称正式动态博客支持离线。公网免费 JSON 存储不保证跨重部署持久化。

[实验报告](实验报告-验收记录.md) · [AI 使用声明](AI%20使用声明.md)
