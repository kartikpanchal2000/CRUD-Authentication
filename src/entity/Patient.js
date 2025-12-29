const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
	name: 'Patient',
	tableName: 'patients',
	columns: {
		id: {
			primary: true,
			type: 'int',
			generated: true,
		},
		name: {
			type: 'varchar',
		},
		age: {
			type: 'int',
		},
		disease: {
			type: 'varchar',
		},
	},
	relations: {
		doctor: {
			type: 'many-to-one',
			target: 'Doctor',
			joinColumn: true,
			onDelete: 'SET NULL',
		},
	},
});
