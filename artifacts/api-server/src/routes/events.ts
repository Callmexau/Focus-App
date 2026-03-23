import { Router, type IRouter } from "express";
import { db, eventsTable, insertEventSchema } from "@workspace/db";
import { eq, gte, lte, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const { start, end } = req.query as Record<string, string>;
    const conditions = [];
    if (start) conditions.push(gte(eventsTable.startDate, new Date(start)));
    if (end) conditions.push(lte(eventsTable.endDate, new Date(end)));

    const events =
      conditions.length > 0
        ? await db
            .select()
            .from(eventsTable)
            .where(and(...conditions))
            .orderBy(eventsTable.startDate)
        : await db.select().from(eventsTable).orderBy(eventsTable.startDate);

    res.json(events);
  } catch (err) {
    req.log.error({ err }, "Failed to get events");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = insertEventSchema.parse({
      ...req.body,
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate),
    });
    const [event] = await db.insert(eventsTable).values(parsed).returning();
    res.status(201).json(event);
  } catch (err) {
    req.log.error({ err }, "Failed to create event");
    res.status(400).json({ error: "Invalid event data" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const parsed = insertEventSchema.parse({
      ...req.body,
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate),
    });
    const [event] = await db
      .update(eventsTable)
      .set(parsed)
      .where(eq(eventsTable.id, id))
      .returning();
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  } catch (err) {
    req.log.error({ err }, "Failed to update event");
    res.status(400).json({ error: "Invalid event data" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(eventsTable).where(eq(eventsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete event");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
