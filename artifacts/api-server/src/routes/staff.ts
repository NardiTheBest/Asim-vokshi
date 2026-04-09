import { Router } from "express";
import { db } from "@workspace/db";
import { staffTable } from "@workspace/db/schema";
import { eq, ilike, or } from "drizzle-orm";

const staffRouter = Router();

staffRouter.get("/staff", async (req, res) => {
  const { search, department } = req.query as Record<string, string>;

  const allStaff = await db.select().from(staffTable);

  const filtered = allStaff.filter(s => {
    const matchSearch = !search || 
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.role.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase());
    const matchDept = !department || s.department === department;
    return matchSearch && matchDept;
  });

  const departments = [...new Set(allStaff.map(s => s.department))];

  const items = filtered.map(s => ({
    id: s.id,
    name: s.name,
    role: s.role,
    department: s.department,
    email: s.email,
    photoUrl: s.photoUrl,
    yearsExperience: s.yearsExperience,
  }));

  return res.json({
    items,
    total: filtered.length,
    departments,
  });
});

export default staffRouter;
