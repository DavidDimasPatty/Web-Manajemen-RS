export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  patientId: string;
  department: string;
  roomNo?: string;
  status: "Admitted" | "Pending" | "Discharged";
  admissionDate: string;
  room?: Room;
}

export interface Room {
  id: string;
  number: string;
  wing: string;
  level: string;
  department: string;
  type: string;
  status: "Available" | "Occupied" | "Maintenance";
  etr?: string;
  vitalsType?: string;
  patients?: Patient[];
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar?: string;
  shifts?: Shift[];
}

export interface Shift {
  id: string;
  doctorId: string;
  day: string;
  startTime: string;
  endTime: string;
  type: string;
  top: number;
  height: number;
  doctor?: Doctor;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  image?: string;
  category: string;
  stockLevel: number;
  maxStock: number;
  status: string;
  expiryDate?: string;
  expiryWarning?: string;
}
