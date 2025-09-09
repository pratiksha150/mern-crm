import axios from 'axios';

export const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
});

api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');
	if (token) config.headers.Authorization = `Bearer ${token}`;
	return config;
});

export const authApi = {
	register: (data) => api.post('/auth/register', data),
	login: (data) => api.post('/auth/login', data),
};

export const customersApi = {
	list: (params) => api.get('/customers', { params }),
	create: (data) => api.post('/customers', data),
	get: (id) => api.get(`/customers/${id}`),
	update: (id, data) => api.put(`/customers/${id}`, data),
	remove: (id) => api.delete(`/customers/${id}`),
	listLeads: (customerId, params) => api.get(`/customers/${customerId}/leads`, { params }),
	createLead: (customerId, data) => api.post(`/customers/${customerId}/leads`, data),
	updateLead: (customerId, leadId, data) => api.put(`/customers/${customerId}/leads/${leadId}`, data),
	removeLead: (customerId, leadId) => api.delete(`/customers/${customerId}/leads/${leadId}`),
};

export const statsApi = {
	leadsByStatus: () => api.get('/stats/leads-by-status'),
	leadValueByStatus: () => api.get('/stats/lead-value-by-status'),
};


