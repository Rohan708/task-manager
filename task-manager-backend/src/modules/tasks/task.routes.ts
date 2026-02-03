import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";

import {
  createTaskHandler,
  getTasksHandler,
  getTaskByIdHandler,
  updateTaskHandler,
  deleteTaskHandler,
  toggleTaskHandler
} from "./task.controller";


const router = Router();

router.post("/", authenticate, createTaskHandler);
router.get("/", authenticate, getTasksHandler);
router.get("/:id", authenticate, getTaskByIdHandler);
router.patch("/:id", authenticate, updateTaskHandler);
router.delete("/:id", authenticate, deleteTaskHandler);
router.patch("/:id/toggle", authenticate, toggleTaskHandler);

export default router;




