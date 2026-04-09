import { Router } from "express";
import { db } from "@workspace/db";
import { newsTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const newsRouter = Router();

newsRouter.get("/news", async (req, res) => {
  const { search, category, limit = "10", offset = "0" } = req.query as Record<string, string>;

  const allItems = await db.select().from(newsTable).orderBy(desc(newsTable.publishedAt));
  
  const filtered = allItems.filter(n => {
    const matchSearch = !search || 
      n.title.toLowerCase().includes(search.toLowerCase()) || 
      n.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || n.category === category;
    return matchSearch && matchCat;
  });

  const parsedLimit = parseInt(limit, 10);
  const parsedOffset = parseInt(offset, 10);
  const categories = [...new Set(allItems.map(n => n.category))];
  const paginated = filtered.slice(parsedOffset, parsedOffset + parsedLimit);

  const items = paginated.map(n => ({
    id: n.id,
    title: n.title,
    excerpt: n.excerpt,
    content: n.content,
    category: n.category,
    imageUrl: n.imageUrl,
    publishedAt: n.publishedAt.toISOString(),
  }));

  return res.json({ items, total: filtered.length, categories });
});

newsRouter.get("/news/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  const results = await db.select().from(newsTable).where(eq(newsTable.id, id)).limit(1);
  if (results.length === 0) {
    return res.status(404).json({ error: "Lajmi nuk u gjet" });
  }

  const n = results[0];
  return res.json({
    id: n.id,
    title: n.title,
    excerpt: n.excerpt,
    content: n.content,
    category: n.category,
    imageUrl: n.imageUrl,
    publishedAt: n.publishedAt.toISOString(),
  });
});

export default newsRouter;
