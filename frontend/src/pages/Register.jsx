import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api';

export default function Register() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');
	const navigate = useNavigate();

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		setSuccess('');
		try {
			await authApi.register({ name, email, password });
			setSuccess('Registered! Please login.');
			setTimeout(() => navigate('/login'), 800);
		} catch (err) {
			setError(err?.response?.data?.message || 'Registration failed');
		}
	}

	return (
		<div className="section" style={{ maxWidth: 540, margin: '40px auto' }}>
			<h2 style={{ marginTop: 0 }}>Register</h2>
			<form onSubmit={onSubmit} style={{ gridTemplateColumns: '1fr 1fr' }}>
				<input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
				<input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
				<input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
				<button type="submit" style={{ gridColumn: 'span 2' }}>Register</button>
				{error && <p style={{ color: 'salmon', margin: 0, gridColumn: 'span 2' }}>{error}</p>}
				{success && <p style={{ color: 'lightgreen', margin: 0, gridColumn: 'span 2' }}>{success}</p>}
			</form>
			<p style={{ marginTop: 12, color: 'var(--muted)' }}>Have an account? <Link to="/login">Login</Link></p>
		</div>
	);
}


