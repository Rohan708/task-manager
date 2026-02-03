import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";

import {
  createTask,
  getTasksByUser,
  getTaskById,
  updateTask,
  deleteTask,
  toggleTaskStatus
} from "./task.service";


export const createTaskHandler = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { title } = req.body;
    const userId = req.userId!;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await createTask(title, userId);

    return res.status(201).json(task);
  } catch {
    return res.status(500).json({ message: "Failed to create task" });
  }
};

export const getTasksHandler = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.userId!;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const status = req.query.status as string | undefined;
    const search = req.query.search as string | undefined;

    const tasks = await getTasksByUser(
      userId,
      page,
      limit,
      status,
      search
    );

    return res.status(200).json({
      page,
      limit,
      count: tasks.length,
      tasks
    });
  } catch {
    return res.status(500).json({ message: "Failed to fetch tasks" });
  }
};


export const getTaskByIdHandler = async (
  req: AuthRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.userId!;

  const task = await getTaskById(id, userId);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};

export const updateTaskHandler = async (
  req: AuthRequest,
  res: Response
) => {
  const { id } = req.params;
  const { title } = req.body;
  const userId = req.userId!;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const result = await updateTask(id, title, userId);

  if (result.count === 0) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task updated" });
};

export const deleteTaskHandler = async (
  req: AuthRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.userId!;

  const result = await deleteTask(id, userId);

  if (result.count === 0) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task deleted" });
};

export const toggleTaskHandler = async (
  req: AuthRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.userId!;

  const task = await toggleTaskStatus(id, userId);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};
