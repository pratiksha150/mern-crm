const mongoose = require('mongoose');

async function connectDb() {
	const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_crm';
	try {
		await mongoose.connect(mongoUri, {
			serverSelectionTimeoutMS: 5000,
		});
		console.log('MongoDB connected');
	} catch (error) {
		console.error('MongoDB connection error', error);
		process.exit(1);
	}
}

module.exports = connectDb;


