const express = require('express');
const publicController = require('../controllers/publicController');
const labTestPublicController = require('../controllers/labTestPublicController');
const surgeryPublicController = require('../controllers/surgeryPublicController');
const healthContentPublicController = require('../controllers/healthContentPublicController');
const careServicePublicController = require('../controllers/careServicePublicController');

const router = express.Router();

// Specialities
router.get('/specialities', publicController.getPublicSpecialities);

// Doctors
router.get('/doctors', publicController.getPublicDoctors);
router.get('/doctors/:id', publicController.getPublicDoctorById);

// Hospitals
router.get('/hospitals', publicController.getPublicHospitals);
router.get('/hospitals/:id', publicController.getPublicHospitalById);

// Lab Tests
router.get('/lab-tests', labTestPublicController.getPublicLabTests);
router.get('/lab-tests/:id', labTestPublicController.getPublicLabTestById);

// Surgeries
router.get('/surgeries', surgeryPublicController.getPublicSurgeries);
router.get('/surgeries/:id', surgeryPublicController.getPublicSurgeryById);

// Health Content
router.get('/health-content', healthContentPublicController.getPublicHealthContent);
router.get('/health-content/:slug', healthContentPublicController.getPublicHealthContentBySlug);

// Care Services
router.get('/care-services', careServicePublicController.getPublicCareServices);
router.get('/care-services/:slug', careServicePublicController.getPublicCareServiceBySlug);

module.exports = router;
