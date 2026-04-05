import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getPatients = async (req: Request, res: Response) => {
  try {
    const patients = await prisma.patient.findMany({
      include: {
        room: true
      }
    });
    res.json(patients);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getPatientById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const patient = await prisma.patient.findUnique({
      where: { id: id as string },
      include: {
        room: true
      }
    });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createPatient = async (req: Request, res: Response) => {
  try {
    const patient = await prisma.patient.create({
      data: req.body
    });
    res.status(201).json(patient);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updatePatient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const patient = await prisma.patient.update({
      where: { id: id as string },
      data: req.body
    });
    res.json(patient);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deletePatient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.patient.delete({
      where: { id: id as string }
    });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
