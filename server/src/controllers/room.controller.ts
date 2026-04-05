import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await prisma.room.findMany({
      include: {
        patients: true
      }
    });
    res.json(rooms);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateRoom = async (req: Request, res: Response) => {
  try {
    const { number } = req.params;
    const room = await prisma.room.update({
      where: { number: number as string },
      data: req.body
    });
    res.json(room);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const createRoom = async (req: Request, res: Response) => {
  try {
    const room = await prisma.room.create({
      data: req.body
    });
    res.status(201).json(room);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
