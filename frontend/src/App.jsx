import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import './App.css'
import { useAuthStore } from './store';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import CustomerDetail from './pages/CustomerDetail';

function PrivateRoute({ children }) {
	const token = useAuthStore((s) => s.token);
	return token ? children : <Navigate to="/login" replace />;
}

function App() {
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  return (
    <BrowserRouter>
      <div className="container">
        <nav className="nav">
          <Link to="/">CRM</Link>
          <div>
            {user ? (
              <>
                <span style={{ marginRight: 12 }}>Hi, {user.name}</span>
                <button onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register" style={{ marginLeft: 12 }}>Register</Link>
              </>
            )}
          </div>
        </nav>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/customers" element={<PrivateRoute><Customers /></PrivateRoute>} />
          <Route path="/customers/:id" element={<PrivateRoute><CustomerDetail /></PrivateRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
