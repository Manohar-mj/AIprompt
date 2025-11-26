import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, Shield } from 'lucide-react';

const Navbar = () => {
    const { isAdminLoggedIn } = useApp();
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <Link to="/" className="navbar-brand">
                    <Sparkles size={24} style={{ display: 'inline', marginRight: '0.5rem' }} />
                    AI Prompt Gallery
                </Link>
                <div className="navbar-links">
                    <Link
                        to="/"
                        className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        Gallery
                    </Link>
                    {isAdminLoggedIn ? (
                        <Link
                            to="/admin/dashboard"
                            className={`navbar-link ${location.pathname === '/admin/dashboard' ? 'active' : ''}`}
                        >
                            <Shield size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                            Dashboard
                        </Link>
                    ) : (
                        <Link
                            to="/admin"
                            className={`navbar-link ${location.pathname === '/admin' ? 'active' : ''}`}
                        >
                            <Shield size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                            Admin
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
