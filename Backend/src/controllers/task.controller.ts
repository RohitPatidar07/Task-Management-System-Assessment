import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import prisma from '../services/prisma.service';

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
       res.status(401).json({ message: 'Unauthorized' });
       return;
    }

    const { page = 1, limit = 10, status, search } = req.query as any;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { userId };

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: Number(limit),
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.task.count({ where });

    res.status(200).json({
      tasks,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
       res.status(401).json({ message: 'Unauthorized' });
       return;
    }

    const { title, description, status, priority, dueDate } = req.body;
    if (!title) {
        res.status(400).json({ message: 'Title is required' });
        return;
    }

    const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status: status || 'PENDING',
        priority: priority || 'MEDIUM',
        dueDate: dueDate ? new Date(dueDate) : undefined,
        fileUrl,
        userId,
      },
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const updateTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const id = req.params.id as string;
    const { title, description, status, priority, dueDate } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
       res.status(404).json({ message: 'Task not found' });
       return;
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        title: title || task.title,
        description: description !== undefined ? description : task.description,
        status: status || task.status,
        priority: priority || task.priority,
        dueDate: dueDate ? new Date(dueDate) : task.dueDate,
        fileUrl: fileUrl || task.fileUrl,
      },
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const id = req.params.id as string;

    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    await prisma.task.delete({
      where: { id },
    });

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const toggleTaskStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const id = req.params.id as string;

    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
       res.status(404).json({ message: 'Task not found' });
       return;
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        status: task.status === 'PENDING' ? 'COMPLETED' : 'PENDING',
      },
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
