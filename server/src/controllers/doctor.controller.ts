import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getDoctors = async (req: Request, res: Response) => {
  try {
    const doctors = await prisma.doctor.findMany({
      include: {
        shifts: true
      }
    });
    res.json(doctors);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getDoctorShifts = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const shifts = await prisma.shift.findMany({
      where: { doctorId: id as string },
      include: {
        doctor: true
      }
    });
    res.json(shifts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createDoctor = async (req: Request, res: Response) => {
  try {
    const doctor = await prisma.doctor.create({
      data: req.body
    });
    res.status(201).json(doctor);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const createShift = async (req: Request, res: Response) => {
  try {
    const shift = await prisma.shift.create({
      data: req.body
    });
    res.status(201).json(shift);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
