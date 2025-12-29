require('dotenv').config();
const app = require('./app');
const AppDataSource = require('./config/data-source');

AppDataSource.initialize()
	.then(() => {
		console.log('Database connected successfully...');

		app.listen(process.env.PORT, () =>
			console.log('Server running on port 5000')
		);
	})
	.catch((err) => console.error(err));
