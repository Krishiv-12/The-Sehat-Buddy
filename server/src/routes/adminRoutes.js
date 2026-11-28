const express = require('express');
const adminController = require('../controllers/adminController');
const specialityAdminController = require('../controllers/specialityAdminController');
const doctorAdminController = require('../controllers/doctorAdminController');
const hospitalAdminController = require('../controllers/hospitalAdminController');
const labTestAdminController = require('../controllers/labTestAdminController');
const surgeryAdminController = require('../controllers/surgeryAdminController');
const healthContentAdminController = require('../controllers/healthContentAdminController');
const careServiceAdminController = require('../controllers/careServiceAdminController');
const appointmentRequestAdminController = require('../controllers/appointmentRequestAdminController');

const validateRequest = require('../middleware/validateRequest');
const {
  createSpecialitySchema,
  updateSpecialitySchema,
  updateStatusSchema: updateSpecialityStatusSchema
} = require('../validators/specialityValidator');

const {
  createDoctorSchema,
  updateDoctorSchema,
  updateStatusSchema: updateDoctorStatusSchema
} = require('../validators/doctorValidator');

const {
  createHospitalSchema,
  updateHospitalSchema,
  updateHospitalStatusSchema,
  associateDoctorSchema
} = require('../validators/hospitalValidator');

const {
  createLabTestSchema,
  updateLabTestSchema,
  updateLabTestStatusSchema
} = require('../validators/labTestValidator');

const {
  createSurgerySchema,
  updateSurgerySchema,
  updateSurgeryStatusSchema
} = require('../validators/surgeryValidator');

const {
  createHealthContentSchema,
  updateHealthContentSchema,
  updateHealthContentStatusSchema,
  updateHealthContentFeaturedSchema
} = require('../validators/healthContentValidator');

const {
  createCareServiceSchema,
  updateCareServiceSchema,
  updateCareServiceStatusSchema,
  updateCareServiceFeaturedSchema,
  updateCareServicePopularSchema
} = require('../validators/careServiceValidator');

const {
  updateAppointmentStatusSchema,
  updateAppointmentNotesSchema
} = require('../validators/appointmentRequestValidator');

const requireAuth = require('../middleware/authMiddleware');
const requireSuperAdmin = require('../middleware/adminMiddleware');

const router = express.Router();

// All admin routes are protected by auth and super admin middleware
router.use(requireAuth, requireSuperAdmin);

// Protected Test Route
router.get('/test', adminController.testAdminAccess);

// ----------------------------------------------------
// SPECIALITY MANAGEMENT
// ----------------------------------------------------
router.post('/specialities', validateRequest(createSpecialitySchema), specialityAdminController.createSpeciality);
router.get('/specialities', specialityAdminController.getAllSpecialities);
router.get('/specialities/:id', specialityAdminController.getSpecialityById);
router.put('/specialities/:id', validateRequest(updateSpecialitySchema), specialityAdminController.updateSpeciality);
router.patch('/specialities/:id/status', validateRequest(updateSpecialityStatusSchema), specialityAdminController.updateStatus);
router.delete('/specialities/:id', specialityAdminController.deleteSpeciality);

// ----------------------------------------------------
// DOCTOR MANAGEMENT
// ----------------------------------------------------
router.post('/doctors', validateRequest(createDoctorSchema), doctorAdminController.createDoctor);
router.get('/doctors', doctorAdminController.getAllDoctors);
router.get('/doctors/:id', doctorAdminController.getDoctorById);
router.put('/doctors/:id', validateRequest(updateDoctorSchema), doctorAdminController.updateDoctor);
router.patch('/doctors/:id/status', validateRequest(updateDoctorStatusSchema), doctorAdminController.updateStatus);
router.delete('/doctors/:id', doctorAdminController.deleteDoctor);

// ----------------------------------------------------
// HOSPITAL MANAGEMENT
// ----------------------------------------------------
router.post('/hospitals', validateRequest(createHospitalSchema), hospitalAdminController.createHospital);
router.get('/hospitals', hospitalAdminController.getAllHospitals);
router.get('/hospitals/:id', hospitalAdminController.getHospitalById);
router.put('/hospitals/:id', validateRequest(updateHospitalSchema), hospitalAdminController.updateHospital);
router.patch('/hospitals/:id/status', validateRequest(updateHospitalStatusSchema), hospitalAdminController.updateStatus);
router.delete('/hospitals/:id', hospitalAdminController.deleteHospital);

// ----------------------------------------------------
// DOCTOR-HOSPITAL ASSOCIATION
// ----------------------------------------------------
router.post('/hospitals/:hospitalId/doctors', validateRequest(associateDoctorSchema), hospitalAdminController.addDoctorToHospital);
router.delete('/hospitals/:hospitalId/doctors/:doctorId', hospitalAdminController.removeDoctorFromHospital);
router.get('/hospitals/:hospitalId/doctors', hospitalAdminController.getHospitalDoctors);

// ----------------------------------------------------
// LAB TEST MANAGEMENT
// ----------------------------------------------------
router.post('/lab-tests', validateRequest(createLabTestSchema), labTestAdminController.createLabTest);
router.get('/lab-tests', labTestAdminController.getAllLabTests);
router.get('/lab-tests/:id', labTestAdminController.getLabTestById);
router.put('/lab-tests/:id', validateRequest(updateLabTestSchema), labTestAdminController.updateLabTest);
router.patch('/lab-tests/:id/status', validateRequest(updateLabTestStatusSchema), labTestAdminController.updateStatus);
router.delete('/lab-tests/:id', labTestAdminController.deleteLabTest);

// ----------------------------------------------------
// SURGERY MANAGEMENT
// ----------------------------------------------------
router.post('/surgeries', validateRequest(createSurgerySchema), surgeryAdminController.createSurgery);
router.get('/surgeries', surgeryAdminController.getAllSurgeries);
router.get('/surgeries/:id', surgeryAdminController.getSurgeryById);
router.put('/surgeries/:id', validateRequest(updateSurgerySchema), surgeryAdminController.updateSurgery);
router.patch('/surgeries/:id/status', validateRequest(updateSurgeryStatusSchema), surgeryAdminController.updateStatus);
router.delete('/surgeries/:id', surgeryAdminController.deleteSurgery);

// ----------------------------------------------------
// HEALTH CONTENT MANAGEMENT
// ----------------------------------------------------
router.post('/health-content', validateRequest(createHealthContentSchema), healthContentAdminController.createHealthContent);
router.get('/health-content', healthContentAdminController.getAllHealthContent);
router.get('/health-content/:id', healthContentAdminController.getHealthContentById);
router.put('/health-content/:id', validateRequest(updateHealthContentSchema), healthContentAdminController.updateHealthContent);
router.patch('/health-content/:id/status', validateRequest(updateHealthContentStatusSchema), healthContentAdminController.updateStatus);
router.patch('/health-content/:id/featured', validateRequest(updateHealthContentFeaturedSchema), healthContentAdminController.updateFeatured);
router.delete('/health-content/:id', healthContentAdminController.deleteHealthContent);

// ----------------------------------------------------
// CARE SERVICES MANAGEMENT
// ----------------------------------------------------
router.post('/care-services', validateRequest(createCareServiceSchema), careServiceAdminController.createCareService);
router.get('/care-services', careServiceAdminController.getAllCareServices);
router.get('/care-services/:id', careServiceAdminController.getCareServiceById);
router.put('/care-services/:id', validateRequest(updateCareServiceSchema), careServiceAdminController.updateCareService);
router.patch('/care-services/:id/status', validateRequest(updateCareServiceStatusSchema), careServiceAdminController.updateStatus);
router.patch('/care-services/:id/featured', validateRequest(updateCareServiceFeaturedSchema), careServiceAdminController.updateFeatured);
router.patch('/care-services/:id/popular', validateRequest(updateCareServicePopularSchema), careServiceAdminController.updatePopular);
router.delete('/care-services/:id', careServiceAdminController.deleteCareService);

// ----------------------------------------------------
// APPOINTMENT REQUESTS MANAGEMENT
// ----------------------------------------------------
router.get('/appointment-requests', appointmentRequestAdminController.getAllRequests);
router.get('/appointment-requests/:id', appointmentRequestAdminController.getRequestById);
router.patch('/appointment-requests/:id/status', validateRequest(updateAppointmentStatusSchema), appointmentRequestAdminController.updateStatus);
router.patch('/appointment-requests/:id/notes', validateRequest(updateAppointmentNotesSchema), appointmentRequestAdminController.updateNotes);

module.exports = router;
