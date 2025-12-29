const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');
const doctorController = require('../controllers/doctor.controller');

router.post('/', auth, role('ADMIN'), doctorController.createDoctor);
router.get('/', auth, doctorController.getDoctors);
router.get('/:id', auth, doctorController.getDoctorById);
router.delete('/:id', auth, role('ADMIN'), doctorController.deleteDoctor);

module.exports = router;
