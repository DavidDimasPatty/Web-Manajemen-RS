import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getInventory = async (req: Request, res: Response) => {
  try {
    const items = await prisma.inventoryItem.findMany();
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateInventoryItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const item = await prisma.inventoryItem.update({
      where: { id: id as string },
      data: req.body
    });
    res.json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const createInventoryItem = async (req: Request, res: Response) => {
  try {
    const item = await prisma.inventoryItem.create({
      data: req.body
    });
    res.status(201).json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
