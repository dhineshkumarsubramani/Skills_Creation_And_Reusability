import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  BanknotesIcon,
  ArrowRightOnRectangleIcon,
  HomeIcon,
  ListBulletIcon,
  CreditCardIcon,
} from '@heroicons/react/24/outline';

export default function Layout({ children }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-brand-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-lg font-bold">
              <BanknotesIcon className="h-6 w-6" />
              <span>SecureBank</span>
            </Link>

            {isAuthenticated && (
              <div className="flex items-center gap-4">
                <span className="hidden text-sm sm:inline">
                  {user?.firstName} {user?.lastName}
                </span>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 rounded-md bg-brand-700 px-3 py-1.5 text-sm font-medium hover:bg-brand-600"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {isAuthenticated && (
        <nav className="bg-white shadow-sm ring-1 ring-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex gap-6 py-3 text-sm font-medium text-slate-600">
              <NavLink to="/" icon={<HomeIcon className="h-4 w-4" />} label="Dashboard" />
              <NavLink to="/transactions" icon={<ListBulletIcon className="h-4 w-4" />} label="Transactions" />
              <NavLink to="/accounts" icon={<CreditCardIcon className="h-4 w-4" />} label="Accounts" />
            </div>
          </div>
        </nav>
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}

function NavLink({ to, icon, label }) {
  return (
    <Link to={to} className="flex items-center gap-1.5 hover:text-brand-600">
      {icon}
      <span>{label}</span>
    </Link>
  );
}
