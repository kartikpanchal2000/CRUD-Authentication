const AppDataSource = require('../config/data-source');
const Patient = require('../entity/Patient');
const Doctor = require('../entity/Doctor');

exports.createPatient = async (req, res) => {
	const { name, age, disease, doctorId } = req.body;

	const doctorRepo = AppDataSource.getRepository(Doctor);
	const patientRepo = AppDataSource.getRepository(Patient);

	const doctor = await doctorRepo.findOneBy({ id: doctorId });
	if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

	const patient = patientRepo.create({
		name,
		age,
		disease,
		doctor,
	});

	await patientRepo.save(patient);
	res.json(patient);
};

// ADMIN ----all patients
// DOCTOR --** only own patients
exports.getPatients = async (req, res) => {
	const repo = AppDataSource.getRepository(Patient);

	if (req.user.role === 'ADMIN') {
		const patients = await repo.find({ relations: ['doctor', 'doctor.user'] });
		return res.json(patients);
	}

	const patients = await repo
		.createQueryBuilder('patient')
		.leftJoinAndSelect('patient.doctor', 'doctor')
		.leftJoinAndSelect('doctor.user', 'user')
		.where('user.id = :id', { id: req.user.id })
		.getMany();

	res.json(patients);
};

exports.deletePatient = async (req, res) => {
	const repo = AppDataSource.getRepository(Patient);
	await repo.delete(req.params.id);
	res.json({ message: 'Patient deleted' });
};
exports.getPatientById = async (req, res) => {
	try {
		const { id } = req.params;

		const patientRepo = AppDataSource.getRepository(Patient);

		const patient = await patientRepo.findOne({
			where: { id: Number(id) },
			relations: ['doctor'],
		});

		if (!patient) {
			return res.status(404).json({ message: 'Patient not found' });
		}

		res.json(patient);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: 'Error fetching patient' });
	}
};
