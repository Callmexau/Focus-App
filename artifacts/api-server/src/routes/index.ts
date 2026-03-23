import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import usersRouter from "./users";
import tasksRouter from "./tasks";
import eventsRouter from "./events";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use("/users", usersRouter);
router.use("/tasks", tasksRouter);
router.use("/events", eventsRouter);
router.use("/stats", statsRouter);

export default router;
