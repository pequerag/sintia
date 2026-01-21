import { Shield, LogOut, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onRefresh: () => void;
}

const TABS = [
  'Resumen General',
  'Ataques SQLi',
  'Ataques de Red',
  'Anomalías',
  'Métricas',
];

export function NavBar({ activeTab, onTabChange, onRefresh }: NavBarProps) {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-blue-500">SINTIA</span>
          </div>

          {/* Tabs */}
          <div className="hidden md:flex items-center space-x-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Usuario y acciones */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onRefresh}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              title="Actualizar datos"
            >
              <RefreshCw className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 pl-3 border-l border-gray-700">
              <div className="text-right hidden sm:block">
                <div className="text-sm text-white">{user?.name}</div>
                <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded-lg transition-colors"
                title="Cerrar sesión"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs móvil */}
        <div className="md:hidden mt-3 flex overflow-x-auto space-x-1 pb-1">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-3 py-1.5 text-xs whitespace-nowrap rounded-lg transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 bg-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
