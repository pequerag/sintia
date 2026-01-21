import { useState, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { NavBar } from './components/NavBar';
import { StatCards } from './components/StatCards';
import { AlertsTable } from './components/AlertsTable';
import { ServerMetrics } from './components/ServerMetrics';
import { SQLiTable } from './components/SQLiTable';
import { NetworkAttacksTable } from './components/NetworkAttacksTable';
import { AnomaliesTable } from './components/AnomaliesTable';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('Resumen General');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <NavBar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onRefresh={handleRefresh}
      />
      
      <main className="p-4 max-w-7xl mx-auto" key={refreshKey}>
        <h1 className="text-2xl font-normal mb-6">{activeTab}</h1>

        {activeTab === 'Resumen General' && (
          <>
            <StatCards />
            <AlertsTable />
            <ServerMetrics />
          </>
        )}

        {activeTab === 'Ataques SQLi' && <SQLiTable />}
        
        {activeTab === 'Ataques de Red' && <NetworkAttacksTable />}
        
        {activeTab === 'Anomalías' && <AnomaliesTable />}
        
        {activeTab === 'Métricas' && <ServerMetrics />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          SINTIA - Sistema Inteligente de Monitoreo | Universidad de la Empresa 2025
        </div>
      </footer>
    </div>
  );
}

function AppContent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <Dashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
