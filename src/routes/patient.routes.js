const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const patientController = require('../controllers/patient.controller');

router.post('/', auth, patientController.createPatient);
router.get('/', auth, patientController.getPatients);
router.get('/:id', auth, patientController.getPatientById);
router.delete('/:id', auth, patientController.deletePatient);

module.exports = router;
