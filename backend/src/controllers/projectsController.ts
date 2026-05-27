import { Request, Response, NextFunction } from 'express';
import Project from '../models/project.js';

export async function listProjects(_req: Request, res: Response, next: NextFunction) {
  try {
    const projects = await Project.findAll({ order: [['dueDate', 'ASC']] });
    res.json(projects);
  } catch (error) {
    next(error);
  }
}

export async function createProject(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, description, status, ownerName, dueDate, progress } = req.body;
    const project = await Project.create({ name, description, status, ownerName, dueDate, progress });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
}

export async function getProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await Project.findByPk(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function updateProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await Project.findByPk(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    await project.update(req.body);
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function deleteProject(req: Request, res: Response, next: NextFunction) {
  try {
    const project = await Project.findByPk(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    await project.destroy();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}
