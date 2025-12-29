const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
	name: 'Doctor',
	tableName: 'doctors',
	columns: {
		id: {
			primary: true,
			type: 'int',
			generated: true,
		},
		specialization: {
			type: 'varchar',
		},
		experience: {
			type: 'int',
		},
	},
	relations: {
		user: {
			type: 'one-to-one',
			target: 'User',
			joinColumn: true,
			onDelete: 'CASCADE',
		},
	},
});
