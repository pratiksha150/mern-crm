const Customer = require('../models/Customer');
const Lead = require('../models/Lead');

async function createCustomer(req, res) {
	try {
		const { name, email, phone, company } = req.body;
		if (!name || !email) return res.status(400).json({ message: 'name and email required' });
		const customer = await Customer.create({ name, email, phone, company, ownerId: req.user.id });
		return res.status(201).json(customer);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function listCustomers(req, res) {
	try {
		const { page = 1, limit = 10, q } = req.query;
		const criteria = { ownerId: req.user.id };
		if (q) {
			criteria.$or = [
				{ name: { $regex: q, $options: 'i' } },
				{ email: { $regex: q, $options: 'i' } },
			];
		}
		const skip = (Number(page) - 1) * Number(limit);
		const [items, total] = await Promise.all([
			Customer.find(criteria).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
			Customer.countDocuments(criteria),
		]);
		return res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function getCustomer(req, res) {
	try {
		const { id } = req.params;
		const customer = await Customer.findOne({ _id: id, ownerId: req.user.id });
		if (!customer) return res.status(404).json({ message: 'Not found' });
		const leads = await Lead.find({ customerId: id }).sort({ createdAt: -1 });
		return res.json({ ...customer.toObject(), leads });
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function updateCustomer(req, res) {
	try {
		const { id } = req.params;
		const update = (({ name, email, phone, company }) => ({ name, email, phone, company }))(req.body);
		const customer = await Customer.findOneAndUpdate({ _id: id, ownerId: req.user.id }, update, { new: true });
		if (!customer) return res.status(404).json({ message: 'Not found' });
		return res.json(customer);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function deleteCustomer(req, res) {
	try {
		const { id } = req.params;
		const customer = await Customer.findOneAndDelete({ _id: id, ownerId: req.user.id });
		if (!customer) return res.status(404).json({ message: 'Not found' });
		await Lead.deleteMany({ customerId: id });
		return res.json({ success: true });
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

// Leads under a customer
async function createLead(req, res) {
	try {
		const { customerId } = req.params;
		const ownerCheck = await Customer.findOne({ _id: customerId, ownerId: req.user.id });
		if (!ownerCheck) return res.status(404).json({ message: 'Customer not found' });
		const { title, description, status, value } = req.body;
		if (!title) return res.status(400).json({ message: 'title required' });
		const lead = await Lead.create({ customerId, title, description, status, value });
		return res.status(201).json(lead);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function listLeads(req, res) {
	try {
		const { customerId } = req.params;
		const { status } = req.query;
		const ownerCheck = await Customer.findOne({ _id: customerId, ownerId: req.user.id });
		if (!ownerCheck) return res.status(404).json({ message: 'Customer not found' });
		const criteria = { customerId };
		if (status) criteria.status = status;
		const leads = await Lead.find(criteria).sort({ createdAt: -1 });
		return res.json(leads);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function updateLead(req, res) {
	try {
		const { customerId, leadId } = req.params;
		const ownerCheck = await Customer.findOne({ _id: customerId, ownerId: req.user.id });
		if (!ownerCheck) return res.status(404).json({ message: 'Customer not found' });
		const update = (({ title, description, status, value }) => ({ title, description, status, value }))(req.body);
		const lead = await Lead.findOneAndUpdate({ _id: leadId, customerId }, update, { new: true });
		if (!lead) return res.status(404).json({ message: 'Lead not found' });
		return res.json(lead);
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

async function deleteLead(req, res) {
	try {
		const { customerId, leadId } = req.params;
		const ownerCheck = await Customer.findOne({ _id: customerId, ownerId: req.user.id });
		if (!ownerCheck) return res.status(404).json({ message: 'Customer not found' });
		const lead = await Lead.findOneAndDelete({ _id: leadId, customerId });
		if (!lead) return res.status(404).json({ message: 'Lead not found' });
		return res.json({ success: true });
	} catch (e) {
		return res.status(500).json({ message: 'Server error' });
	}
}

module.exports = {
	createCustomer,
	listCustomers,
	getCustomer,
	updateCustomer,
	deleteCustomer,
	createLead,
	listLeads,
	updateLead,
	deleteLead,
};


