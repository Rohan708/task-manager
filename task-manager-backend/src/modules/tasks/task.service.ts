import prisma from "../../config/prisma";

export const createTask = async (title: string, userId: string) => {
  return prisma.task.create({
    data: {
      title,
      userId
    }
  });
};

export const getTasksByUser = async (
  userId: string,
  page = 1,
  limit = 10,
  status?: string,
  search?: string
) => {
  const skip = (page - 1) * limit;

  return prisma.task.findMany({
    where: {
      userId,
      ...(status && {
        completed: status === "completed"
      }),
      ...(search && {
        title: {
          contains: search,
          
        }
      })
    },
    orderBy: { createdAt: "desc" },
    skip,
    take: limit
  });
};



export const getTaskById = async (taskId: string, userId: string) => {
  return prisma.task.findFirst({
    where: {
      id: taskId,
      userId
    }
  });
};

export const updateTask = async (
  taskId: string,
  title: string,
  userId: string
) => {
  return prisma.task.updateMany({
    where: {
      id: taskId,
      userId
    },
    data: { title }
  });
};

export const deleteTask = async (taskId: string, userId: string) => {
  return prisma.task.deleteMany({
    where: {
      id: taskId,
      userId
    }
  });
};

export const toggleTaskStatus = async (
  taskId: string,
  userId: string
) => {
  const task = await getTaskById(taskId, userId);

  if (!task) return null;

  return prisma.task.update({
    where: { id: taskId },
    data: { completed: !task.completed }
  });
};
