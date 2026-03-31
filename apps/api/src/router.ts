import { Router, Request, Response } from "express";
import { TaskController } from "./controller/task.controller.js";

export const router: any = Router();
const taskController = new TaskController();

router.post("/tasks", taskController.create);
router.get("/tasks", taskController.findAll);
router.get("/tasks/:id", taskController.findById);
router.put("/tasks/:id", taskController.update);
router.delete("/tasks/:id", taskController.delete);




