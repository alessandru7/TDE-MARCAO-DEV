import { Request, Response } from "express";
import { TaskModel } from "../model/task.model.js";
const taskModel = new TaskModel();

export class TaskController {
    async create(req: Request, res: Response) {
        const { title, description, completed } = req.body;
        const task = await taskModel.create({ title, description, completed });
        return res.json(task);
    }
    async findAll(res: Response) {
        const tasks = await taskModel.findAll();
        return res.json(tasks);
    }
    async findById(req: Request, res: Response) {
        const { id } = req.params;
        const task = await taskModel.findById(id as string);
        return res.json(task).status(200);
    }
    async update(req: Request, res: Response) {
        const { id } = req.params;
        const { title, description, completed } = req.body;
        const task = await taskModel.update(id as string, { title, description, completed });
        return res.json(task);
    }
    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const task = await taskModel.delete(id as string);
        return res.json(task);
    }
}