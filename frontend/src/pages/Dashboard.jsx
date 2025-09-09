import { useEffect, useState } from 'react';
import { statsApi } from '../api';
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
	const [data, setData] = useState([]);

	useEffect(() => {
		(async () => {
			try {
				const { data: counts } = await statsApi.leadsByStatus();
				setData(Object.entries(counts).map(([name, value]) => ({ name, value })));
			} catch (e) {
				setData([]);
			}
		})();
	}, []);

	const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

	return (
		<div>
			<h2>Dashboard</h2>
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
		</div>
	);
}


