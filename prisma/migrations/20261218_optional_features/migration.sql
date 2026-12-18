CREATE TABLE "Post" ("id" TEXT NOT NULL PRIMARY KEY, "slug" TEXT NOT NULL, "title" TEXT NOT NULL, "content" TEXT NOT NULL, "category" TEXT NOT NULL, "publishedAt" TEXT NOT NULL, "likes" INTEGER NOT NULL DEFAULT 0, "views" INTEGER NOT NULL DEFAULT 0);
CREATE UNIQUE INDEX "Post_slug_key" ON "Post"("slug");
CREATE TABLE "Comment" ("id" TEXT NOT NULL PRIMARY KEY, "postSlug" TEXT NOT NULL, "nickname" TEXT NOT NULL, "content" TEXT NOT NULL, "createdAt" TEXT NOT NULL, CONSTRAINT "Comment_postSlug_fkey" FOREIGN KEY ("postSlug") REFERENCES "Post" ("slug") ON DELETE CASCADE ON UPDATE CASCADE);
CREATE INDEX "Comment_postSlug_createdAt_idx" ON "Comment"("postSlug", "createdAt");
CREATE TABLE "LabState" ("key" TEXT NOT NULL PRIMARY KEY);
