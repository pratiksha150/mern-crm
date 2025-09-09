import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api';
import { useAuthStore } from '../store';

export default function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();
	const login = useAuthStore((s) => s.login);

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			const { data } = await authApi.login({ email, password });
			login({ user: data.user, token: data.token });
			navigate('/');
		} catch (err) {
			setError(err?.response?.data?.message || 'Login failed');
		}
	}

	return (
		<div className="section" style={{ maxWidth: 420, margin: '40px auto' }}>
			<h2 style={{ marginTop: 0 }}>Login</h2>
			<form onSubmit={onSubmit} style={{ gridTemplateColumns: '1fr' }}>
				<input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
				<input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
				<button type="submit">Login</button>
				{error && <p style={{ color: 'salmon', margin: 0 }}>{error}</p>}
			</form>
			<p style={{ marginTop: 12, color: 'var(--muted)' }}>No account? <Link to="/register">Register</Link></p>
		</div>
	);
}


