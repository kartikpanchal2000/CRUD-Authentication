const bcrypt = require('bcrypt');
const AppDataSource = require('../config/data-source');
const User = require('../entity/User');

async function seedAdmin() {
	await AppDataSource.initialize();

	const repo = AppDataSource.getRepository(User);

	const existing = await repo.findOneBy({ email: 'admin@gmail.com' });
	if (existing) {
		console.log('Admin already exists');
		process.exit();
	}

	const admin = repo.create({
		name: 'Admin',
		email: 'admin@gmail.com',
		password: await bcrypt.hash('rootadmin', 10),
		role: 'ADMIN',
	});

	await repo.save(admin);
	console.log('Admin created');
	process.exit();
}

seedAdmin();
