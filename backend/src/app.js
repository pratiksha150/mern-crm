const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDb = require('./config/db');

dotenv.config();

// Initialize DB
connectDb();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV !== 'test') {
	app.use(morgan('dev'));
}

// Health
app.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/customers', require('./routes/customer.routes'));
app.use('/api/stats', require('./routes/stats.routes'));

// 404 handler
app.use((req, res) => {
	res.status(404).json({ message: 'Not Found' });
});

module.exports = app;


