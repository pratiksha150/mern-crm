import { useEffect, useState } from 'react';
import { statsApi } from '../api';
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Link } from 'react-router-dom';

export default function Dashboard() {
	const [data, setData] = useState([]);
	const [valueData, setValueData] = useState([]);

	useEffect(() => {
		(async () => {
			try {
				const { data: counts } = await statsApi.leadsByStatus();
				setData(Object.entries(counts).map(([name, value]) => ({ name, value })));
				const { data: values } = await statsApi.leadValueByStatus();
				setValueData(Object.entries(values).map(([name, value]) => ({ name, value })));
			} catch (e) {
				setData([]);
				setValueData([]);
			}
		})();
	}, []);

	const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

	return (
		<div>
			<h2>Dashboard</h2>
			<div style={{ marginBottom: 12 }}>
				<Link className="secondary" to="/customers">View Customers</Link>
			</div>
			<div style={{ width: '100%', height: 300 }}>
				<ResponsiveContainer>
					<PieChart>
						<Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
							{data.map((entry, index) => (
								<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
							))}
						</Pie>
						<Legend />
					</PieChart>
				</ResponsiveContainer>
			</div>
			<div className="space" />
			<div style={{ width: '100%', height: 320 }}>
				<ResponsiveContainer>
					<BarChart data={valueData}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="name" />
						<YAxis />
						<Tooltip />
						<Legend />
						<Bar dataKey="value" name="Total Value" fill="#4f59ff" />
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}


