import { Router, type IRouter } from "express";
import { db, tasksTable } from "@workspace/db";
import { sql, eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const tasks = await db.select().from(tasksTable);

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === "done").length;
    const inProgressTasks = tasks.filter((t) => t.status === "in_progress").length;
    const todoTasks = tasks.filter((t) => t.status === "todo").length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const tasksByQuadrant = {
      urgent_important: tasks.filter((t) => t.quadrant === "urgent_important").length,
      important_not_urgent: tasks.filter((t) => t.quadrant === "important_not_urgent").length,
      urgent_not_important: tasks.filter((t) => t.quadrant === "urgent_not_important").length,
      neither: tasks.filter((t) => t.quadrant === "neither").length,
    };

    const tasksByPriority = {
      high: tasks.filter((t) => t.priority === "high").length,
      medium: tasks.filter((t) => t.priority === "medium").length,
      low: tasks.filter((t) => t.priority === "low").length,
    };

    const today = new Date();
    const recentActivity = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));

      const created = tasks.filter((t) => {
        const d = new Date(t.createdAt);
        return d >= dayStart && d <= dayEnd;
      }).length;

      const completed = tasks.filter((t) => {
        if (t.status !== "done") return false;
        const d = new Date(t.updatedAt);
        return d >= dayStart && d <= dayEnd;
      }).length;

      recentActivity.push({ date: dateStr, created, completed });
    }

    res.json({
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      completionRate,
      tasksByQuadrant,
      tasksByPriority,
      recentActivity,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
