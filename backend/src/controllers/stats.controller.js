const Customer = require('../models/Customer');
const Lead = require('../models/Lead');

async function leadsByStatus(req, res) {
	try {
		const customers = await Customer.find({ ownerId: req.user.id }).select('_id');
		const customerIds = customers.map((c) => c._id);
		if (customerIds.length === 0) {
			return res.json({ New: 0, Contacted: 0, Converted: 0, Lost: 0 });
		}
		const agg = await Lead.aggregate([
			{ $match: { customerId: { $in: customerIds } } },
			{ $group: { _id: '$status', count: { $sum: 1 } } },
		]);
		const base = { New: 0, Contacted: 0, Converted: 0, Lost: 0 };
		agg.forEach((row) => { base[row._id] = row.count; });
		return res.json(base);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function leadValueByStatus(req, res) {
	try {
		const customers = await Customer.find({ ownerId: req.user.id }).select('_id');
		const customerIds = customers.map((c) => c._id);
		if (customerIds.length === 0) {
			return res.json({ New: 0, Contacted: 0, Converted: 0, Lost: 0 });
		}
		const agg = await Lead.aggregate([
			{ $match: { customerId: { $in: customerIds } } },
			{ $group: { _id: '$status', total: { $sum: '$value' } } },
		]);
		const base = { New: 0, Contacted: 0, Converted: 0, Lost: 0 };
		agg.forEach((row) => { base[row._id] = row.total; });
		return res.json(base);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

module.exports = { leadsByStatus, leadValueByStatus };


