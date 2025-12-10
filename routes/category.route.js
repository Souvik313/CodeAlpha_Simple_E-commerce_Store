import { Router } from "express";
import { getAllCategories, createNewCategory, getCategory } from "../controllers/category.controller.js";
import {authorize} from "../middleware/auth.middleware.js";
const categoryRouter = Router();

categoryRouter.get("/" , getAllCategories);

categoryRouter.post("/" , authorize , createNewCategory);

categoryRouter.get("/category/:id", getCategory);

export default categoryRouter;