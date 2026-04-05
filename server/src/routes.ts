import { Router } from 'express';
import * as patientController from './controllers/patient.controller';
import * as doctorController from './controllers/doctor.controller';
import * as roomController from './controllers/room.controller';
import * as inventoryController from './controllers/inventory.controller';
import * as accountController from './controllers/account.controller';

const router = Router();

// Account routes
router.post('/login', accountController.login);
router.post('/register', accountController.register);

// Patient routes
router.get('/patients', patientController.getPatients);
router.get('/patients/:id', patientController.getPatientById);
router.post('/patients', patientController.createPatient);
router.put('/patients/:id', patientController.updatePatient);
router.delete('/patients/:id', patientController.deletePatient);

// Doctor routes
router.get('/doctors', doctorController.getDoctors);
router.get('/doctors/:id/shifts', doctorController.getDoctorShifts);
router.post('/doctors', doctorController.createDoctor);
router.post('/shifts', doctorController.createShift);

// Room routes
router.get('/rooms', roomController.getRooms);
router.post('/rooms', roomController.createRoom);
router.put('/rooms/:number', roomController.updateRoom);

// Inventory routes
router.get('/inventory', inventoryController.getInventory);
router.post('/inventory', inventoryController.createInventoryItem);
router.put('/inventory/:id', inventoryController.updateInventoryItem);

export default router;
