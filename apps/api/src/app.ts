import express from "express";
import cors from "cors";
import { router } from "./router";

export const app: any = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);
