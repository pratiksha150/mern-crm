import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { customersApi } from '../api';

export default function CustomerDetail() {
	const { id } = useParams();
	const [customer, setCustomer] = useState(null);
	const [leads, setLeads] = useState([]);
	const [statusFilter, setStatusFilter] = useState('');
	const [leadForm, setLeadForm] = useState({ title: '', description: '', status: 'New', value: 0 });
	const [editing, setEditing] = useState({});

	async function load() {
		const { data } = await customersApi.get(id);
		setCustomer(data);
		setLeads(data.leads || []);
	}

	useEffect(() => { load(); }, [id]);

	async function addLead(e) {
		e.preventDefault();
		await customersApi.createLead(id, leadForm);
		setLeadForm({ title: '', description: '', status: 'New', value: 0 });
		load();
	}

	async function removeLead(leadId) {
		await customersApi.removeLead(id, leadId);
		load();
	}

	const filtered = statusFilter ? leads.filter((l) => l.status === statusFilter) : leads;

	return (
		<div>
			<div className="hero" style={{ marginBottom: 16 }}>
				<h2 style={{ margin: 0 }}>Customer Detail</h2>
				<Link className="secondary" to="/customers">Back to Customers</Link>
			</div>
			{customer && (
				<div style={{ marginTop: 12 }}>
					<p><b>{customer.name}</b> ({customer.email})</p>
					<p>{customer.phone} · {customer.company}</p>
				</div>
			)}
			<div style={{ marginTop: 16 }}>
				<h3>Leads</h3>
				<div style={{ marginBottom: 8 }}>
					<select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
						<option value="">All</option>
						<option>New</option>
						<option>Contacted</option>
						<option>Converted</option>
						<option>Lost</option>
					</select>
				</div>
				<form onSubmit={addLead}>
					<input placeholder="Title" value={leadForm.title} onChange={(e) => setLeadForm({ ...leadForm, title: e.target.value })} />
					<input placeholder="Description" value={leadForm.description} onChange={(e) => setLeadForm({ ...leadForm, description: e.target.value })} />
					<select value={leadForm.status} onChange={(e) => setLeadForm({ ...leadForm, status: e.target.value })}>
						<option>New</option>
						<option>Contacted</option>
						<option>Converted</option>
						<option>Lost</option>
					</select>
					<input type="number" placeholder="Value" value={leadForm.value} onChange={(e) => setLeadForm({ ...leadForm, value: Number(e.target.value) })} />
					<button type="submit">Add Lead</button>
				</form>
				<table style={{ marginTop: 12 }}>
					<thead>
						<tr>
							<th>Title</th>
							<th>Status</th>
							<th>Value</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{filtered.map((l) => (
							<tr key={l._id}>
								<td>
									{editing[l._id]?.on ? (
										<input value={editing[l._id].title} onChange={(e) => setEditing({ ...editing, [l._id]: { ...editing[l._id], title: e.target.value } })} />
									) : l.title}
								</td>
								<td>
									<select
										value={editing[l._id]?.on ? editing[l._id].status : l.status}
										onChange={async (e) => {
											const next = e.target.value;
											if (editing[l._id]?.on) {
												setEditing({ ...editing, [l._id]: { ...editing[l._id], status: next } });
											} else {
												await customersApi.updateLead(id, l._id, { status: next });
												load();
											}
										}}
									>
										<option>New</option>
										<option>Contacted</option>
										<option>Converted</option>
										<option>Lost</option>
									</select>
								</td>
								<td>
									{editing[l._id]?.on ? (
										<input type="number" value={editing[l._id].value} onChange={(e) => setEditing({ ...editing, [l._id]: { ...editing[l._id], value: Number(e.target.value) } })} />
									) : l.value}
								</td>
								<td>
									{editing[l._id]?.on ? (
										<>
											<button onClick={async () => { await customersApi.updateLead(id, l._id, { title: editing[l._id].title, value: editing[l._id].value, status: editing[l._id].status }); setEditing({ ...editing, [l._id]: { on: false } }); load(); }}>Save</button>
											<button className="secondary" onClick={() => setEditing({ ...editing, [l._id]: { on: false } })}>Cancel</button>
										</>
									) : (
										<>
											<button className="secondary" onClick={() => setEditing({ ...editing, [l._id]: { on: true, title: l.title, value: l.value, status: l.status } })}>Edit</button>
											<button className="danger" onClick={() => removeLead(l._id)}>Delete</button>
										</>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}


