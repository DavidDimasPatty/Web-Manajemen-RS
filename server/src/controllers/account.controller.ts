import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Find doctor by email
    const doctor = await prisma.doctor.findUnique({
      where: { email },
    });

    if (!doctor) {
      return res.status(401).json({ error: 'Invalid clinical credentials.' });
    }

    // Direct password comparison (In production, use bcrypt)
    if (doctor.password !== password) {
      return res.status(401).json({ error: 'Invalid password. Clinical access denied.' });
    }

    // Successful login - return doctor info (excluding password)
    const { password: _, ...doctorInfo } = doctor;
    
    res.json({
      message: 'Login successful',
      token: 'mock-jwt-token-for-saint-ethereal-' + doctor.id, // Mock token
      doctor: doctorInfo
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal system error during authentication.' });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, department } = req.body;
    
    const existing = await prisma.doctor.findUnique({ where: { email } });
    if (existing) {
       return res.status(400).json({ error: 'Email already registered in clinical directory.' });
    }

    const doctor = await prisma.doctor.create({
      data: { name, email, password, role, department }
    });

    const { password: _, ...doctorInfo } = doctor;
    res.status(201).json(doctorInfo);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
