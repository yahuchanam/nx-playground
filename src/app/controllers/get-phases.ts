import { Request, Response } from 'express';

export const getPhasesController = (_: Request, res: Response) => {
  res.json(['Backlog', 'To Do', 'Doing', 'Review', 'Done']);
};
