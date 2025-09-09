import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { customersApi } from '../api';

export default function Customers() {
	const [items, setItems] = useState([]);
	const [q, setQ] = useState('');
	const [page, setPage] = useState(1);
	const [pages, setPages] = useState(1);
	const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });
	const [editingId, setEditingId] = useState(null);
	const [editForm, setEditForm] = useState({ name: '', email: '', phone: '', company: '' });

	async function load(p = 1, query = q) {
		const { data } = await customersApi.list({ page: p, q: query });
		setItems(data.items);
		setPage(data.page);
		setPages(data.pages);
	}

	useEffect(() => { load(); }, []);

	async function addCustomer(e) {
		e.preventDefault();
		await customersApi.create(form);
		setForm({ name: '', email: '', phone: '', company: '' });
		load();
	}

	async function remove(id) {
		await customersApi.remove(id);
		load(page);
	}

	function startEdit(c) {
		setEditingId(c._id);
		setEditForm({ name: c.name || '', email: c.email || '', phone: c.phone || '', company: c.company || '' });
	}

	async function saveEdit(id) {
		await customersApi.update(id, editForm);
		setEditingId(null);
		load(page);
	}

	function cancelEdit() {
		setEditingId(null);
	}

	return (
		<div>
			<div className="hero" style={{ marginBottom: 16 }}>
				<h2 style={{ margin: 0 }}>Customers</h2>
				<p style={{ color: 'var(--muted)', margin: '6px 0 0' }}>Manage your customers and their leads</p>
			</div>
			<form onSubmit={addCustomer}>
				<input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
				<input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
				<input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
				<input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
				<button type="submit">Add</button>
			</form>
			<div style={{ marginTop: 16, marginBottom: 16 }}>
				<div className="flex">
					<input placeholder="Search by name/email" value={q} onChange={(e) => setQ(e.target.value)} />
					<button className="secondary" onClick={() => load(1, q)}>Search</button>
					<Link className="secondary" to="/">Dashboard</Link>
				</div>
			</div>
			<table>
				<thead>
					<tr>
						<th>Name</th>
						<th>Email</th>
						<th>Phone</th>
						<th>Company</th>
						<th>Actions</th>
					</tr>
				</thead>
				<tbody>
					{items?.map((c) => (
						<tr key={c._id}>
							<td>
								{editingId === c._id ? (
									<input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
								) : (
									<Link to={`/customers/${c._id}`}>{c.name}</Link>
								)}
							</td>
							<td>
								{editingId === c._id ? (
									<input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
								) : c.email}
							</td>
							<td>
								{editingId === c._id ? (
									<input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
								) : c.phone}
							</td>
							<td>
								{editingId === c._id ? (
									<input value={editForm.company} onChange={(e) => setEditForm({ ...editForm, company: e.target.value })} />
								) : c.company}
							</td>
							<td>
								{editingId === c._id ? (
									<>
										<button onClick={() => saveEdit(c._id)}>Save</button>
										<button className="secondary" onClick={cancelEdit}>Cancel</button>
									</>
								) : (
									<>
										<button className="secondary" onClick={() => startEdit(c)}>Edit</button>
										<button className="danger" onClick={() => remove(c._id)}>Delete</button>
									</>
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<div style={{ marginTop: 12 }}>
				<button disabled={page <= 1} onClick={() => load(page - 1)}>Prev</button>
				<span style={{ margin: '0 8px' }}>{page} / {pages}</span>
				<button disabled={page >= pages} onClick={() => load(page + 1)}>Next</button>
			</div>
		</div>
	);
}


