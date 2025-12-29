const bcrypt = require('bcrypt');
require('dotenv').config();
const jwt = require('jsonwebtoken');
const AppDataSource = require('../config/data-source');
const User = require('../entity/User');

exports.login = async (req, res) => {
	const { email, password } = req.body;

	const repo = AppDataSource.getRepository(User);
	const user = await repo.findOneBy({ email });

	if (!user) return res.status(401).json({ message: 'Invalid credentials' });

	const match = await bcrypt.compare(password, user.password);
	if (!match) return res.status(401).json({ message: 'Invalid credentials' });

	const token = jwt.sign(
		{ id: user.id, role: user.role },
		process.env.JWT_SECRET,
		{ expiresIn: '1d' }
	);

	res.json({ token });
};
