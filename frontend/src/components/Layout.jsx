import { Link, useLocation } from 'react-router-dom';
import { MessageSquare, BarChart2, Database, Zap } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Chat', icon: MessageSquare },
  { to: '/admin', label: 'Admin', icon: BarChart2 },
  { to: '/sources', label: 'Data Sources', icon: Database },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 text-gray-900 hover:text-primary-600 transition-colors">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-base">Workspace Copilot</span>
              <span className="text-xs text-gray-400 font-normal hidden sm:inline">Demo</span>
            </Link>
            <div className="flex items-center gap-1">
              {navLinks.map(({ to, label, icon: Icon }) => {
                const active = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}
