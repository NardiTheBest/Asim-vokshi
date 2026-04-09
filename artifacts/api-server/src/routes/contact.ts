import { Router } from "express";
import { db } from "@workspace/db";
import { contactTable, insertContactSchema } from "@workspace/db/schema";

const contactRouter = Router();

contactRouter.post("/contact", async (req, res) => {
  const parsed = insertContactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Te dhënat janë të pavlefshme", details: parsed.error.errors });
  }

  await db.insert(contactTable).values(parsed.data);

  return res.status(200).json({ message: "Mesazhi juaj u dërgua me sukses! Ne do t'ju kontaktojmë së shpejti." });
});

export default contactRouter;
