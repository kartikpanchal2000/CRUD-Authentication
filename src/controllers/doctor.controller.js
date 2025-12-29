const bcrypt = require('bcrypt');
const AppDataSource = require('../config/data-source');
const User = require('../entity/User');
const Doctor = require('../entity/Doctor');

exports.createDoctor = async (req, res) => {
	const { name, email, password, specialization, experience } = req.body;

	const userRepo = AppDataSource.getRepository(User);
	const doctorRepo = AppDataSource.getRepository(Doctor);

	const existing = await userRepo.findOneBy({ email });
	if (existing)
		return res.status(400).json({ message: 'Doctor already exists' });

	const user = userRepo.create({
		name,
		email,
		password: await bcrypt.hash(password, 10),
		role: 'DOCTOR',
	});

	await userRepo.save(user);

	const doctor = doctorRepo.create({
		user,
		specialization,
		experience,
	});

	await doctorRepo.save(doctor);

	res.json({ message: 'Doctor created successfully' });
};

exports.getDoctors = async (req, res) => {
	const repo = AppDataSource.getRepository(Doctor);
	const doctors = await repo.find({ relations: ['user'] });
	res.json(doctors);
};
exports.getDoctorById = async (req, res) => {
	try {
		const { id } = req.params;

		const doctorRepo = AppDataSource.getRepository(Doctor);

		const doctor = await doctorRepo.findOne({
			where: { id: Number(id) },
			relations: ['user'],
		});

		if (!doctor) {
			return res.status(404).json({ message: 'Doctor not found' });
		}

		res.json(doctor);
	} catch (err) {
		res.status(500).json({ message: 'Error fetching doctor' });
	}
};

exports.deleteDoctor = async (req, res) => {
	const repo = AppDataSource.getRepository(Doctor);
	await repo.delete(req.params.id);
	res.json({ message: 'Doctor deleted' });
};
