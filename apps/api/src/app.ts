import express, { Application } from "express";
import cors from "cors";
import { router } from "./router.js";
import { taskErrorHandler } from "../handlers/tasks.error.handler.js";

export const app: Application = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

app.use(taskErrorHandler);