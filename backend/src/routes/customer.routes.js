const express = require('express');
const auth = require('../middleware/auth');
const ctrl = require('../controllers/customer.controller');

const router = express.Router();

// Customers
router.post('/', auth(), ctrl.createCustomer);
router.get('/', auth(), ctrl.listCustomers);
router.get('/:id', auth(), ctrl.getCustomer);
router.put('/:id', auth(), ctrl.updateCustomer);
router.delete('/:id', auth(), ctrl.deleteCustomer);

// Leads
router.post('/:customerId/leads', auth(), ctrl.createLead);
router.get('/:customerId/leads', auth(), ctrl.listLeads);
router.put('/:customerId/leads/:leadId', auth(), ctrl.updateLead);
router.delete('/:customerId/leads/:leadId', auth(), ctrl.deleteLead);

module.exports = router;


