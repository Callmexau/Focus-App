import { Router, type IRouter } from "express";
import { db, tasksTable, insertTaskSchema, updateTaskSchema } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

function computeQuadrant(isUrgent: boolean, isImportant: boolean): string {
  if (isUrgent && isImportant) return "urgent_important";
  if (!isUrgent && isImportant) return "important_not_urgent";
  if (isUrgent && !isImportant) return "urgent_not_important";
  return "neither";
}

router.get("/", async (req, res) => {
  try {
    let tasks = await db.select().from(tasksTable).orderBy(tasksTable.createdAt);

    const { quadrant, status, priority } = req.query as Record<string, string>;
    if (quadrant) tasks = tasks.filter((t) => t.quadrant === quadrant);
    if (status) tasks = tasks.filter((t) => t.status === status);
    if (priority) tasks = tasks.filter((t) => t.priority === priority);

    res.json(tasks);
  } catch (err) {
    req.log.error({ err }, "Failed to get tasks");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = insertTaskSchema.parse({
      ...req.body,
      quadrant: computeQuadrant(req.body.isUrgent ?? false, req.body.isImportant ?? false),
      status: req.body.status ?? "todo",
      priority: req.body.priority ?? "medium",
      progress: req.body.progress ?? 0,
    });

    const [task] = await db.insert(tasksTable).values(parsed).returning();
    res.status(201).json(task);
  } catch (err) {
    req.log.error({ err }, "Failed to create task");
    res.status(400).json({ error: "Invalid task data" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [task] = await db.select().from(tasksTable).where(eq(tasksTable.id, id));
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    req.log.error({ err }, "Failed to get task");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const body = req.body;

    const existing = await db.select().from(tasksTable).where(eq(tasksTable.id, id));
    if (!existing[0]) return res.status(404).json({ error: "Task not found" });

    const isUrgent = body.isUrgent !== undefined ? body.isUrgent : existing[0].isUrgent;
    const isImportant = body.isImportant !== undefined ? body.isImportant : existing[0].isImportant;

    const updates = updateTaskSchema.parse({
      ...body,
      quadrant: computeQuadrant(isUrgent, isImportant),
      updatedAt: new Date(),
    });

    const [task] = await db
      .update(tasksTable)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(tasksTable.id, id))
      .returning();

    res.json(task);
  } catch (err) {
    req.log.error({ err }, "Failed to update task");
    res.status(400).json({ error: "Invalid task data" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(tasksTable).where(eq(tasksTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete task");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
