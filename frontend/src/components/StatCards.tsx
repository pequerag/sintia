import { AlertTriangle, Shield, Activity, Cpu } from 'lucide-react';
import { useDashboardResumen } from '../hooks/useData';

export function StatCards() {
  const { data: resumen, loading, error } = useDashboardResumen();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-800 rounded-lg p-4 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-1/2 mb-3"></div>
            <div className="h-8 bg-gray-700 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error || !resumen) {
    return (
      <div className="bg-red-900/30 border border-red-500 rounded-lg p-4 mb-6">
        <p className="text-red-400">Error al cargar resumen: {error}</p>
      </div>
    );
  }

  const cards = [
    {
      title: 'Anomalías Activas',
      value: resumen.anomalias.activas,
      subtext: `Total: ${resumen.anomalias.total}`,
      icon: AlertTriangle,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      title: 'Ataques SQLi Hoy',
      value: resumen.ataques_sqli.hoy,
      subtext: `Total: ${resumen.ataques_sqli.total}`,
      icon: Shield,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      title: 'Ataques Red Hoy',
      value: resumen.ataques_red.hoy,
      subtext: `Total: ${resumen.ataques_red.total}`,
      icon: Activity,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'CPU / RAM',
      value: `${resumen.telemetria.cpu_actual?.toFixed(1) ?? '-'}%`,
      subtext: `RAM: ${resumen.telemetria.ram_actual?.toFixed(1) ?? '-'}%`,
      icon: Cpu,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-gray-800 rounded-lg p-4 shadow-lg hover:bg-gray-750 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">{card.title}</h3>
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">{card.value}</p>
          <p className="text-sm text-gray-500 mt-1">{card.subtext}</p>
        </div>
      ))}
    </div>
  );
}
