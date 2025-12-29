require('dotenv').config({ path: '../.env' });
require('reflect-metadata');
const { DataSource } = require('typeorm');

const AppDataSource = new DataSource({
	type: 'postgres',
	host: process.env.DB_HOST,
	port: Number(process.env.DB_PORT),
	username: process.env.DB_USERNAME,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME,
	synchronize: true,
	logging: false,
	entities: [
		require('../entity/User'),
		require('../entity/Doctor'),
		require('../entity/Patient'),
	],
});

module.exports = AppDataSource;
