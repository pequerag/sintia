import { useAtaquesSQLiRecientes, useAtaquesRedRecientes, useAnomaliasRecientes } from '../hooks/useData';

interface AlertaUnificada {
  id: string;
  fecha_hora: string;
  ip: string;
  severidad: string;
  tipo: string;
  descripcion: string;
}

function getSeveridadClass(severidad: string): string {
  const sev = severidad?.toUpperCase() || '';
  if (sev.includes('CRÍT') || sev.includes('ALTA')) return 'text-red-500';
  if (sev.includes('MEDIA') || sev.includes('MAYOR')) return 'text-orange-500';
  if (sev.includes('BAJA')) return 'text-yellow-500';
  return 'text-gray-400';
}

function formatFecha(fecha: string): string {
  try {
    return new Date(fecha).toLocaleString('es-UY', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return fecha;
  }
}

export function AlertsTable() {
  const { data: sqli, loading: loadingSqli } = useAtaquesSQLiRecientes(5);
  const { data: red, loading: loadingRed } = useAtaquesRedRecientes(5);
  const { data: anomalias, loading: loadingAnomalias } = useAnomaliasRecientes(5);

  const loading = loadingSqli || loadingRed || loadingAnomalias;

  // Combinar y ordenar alertas
  const alertas: AlertaUnificada[] = [];

  if (sqli) {
    sqli.forEach((a) => {
      alertas.push({
        id: `sqli-${a.id}`,
        fecha_hora: a.fecha_hora,
        ip: a.ip || '-',
        severidad: a.severidad || 'MEDIA',
        tipo: 'Inyección SQL',
        descripcion: a.tecnica_sqli || 'SQLi detectado',
      });
    });
  }

  if (red) {
    red.forEach((a) => {
      alertas.push({
        id: `red-${a.id}`,
        fecha_hora: a.fecha_hora,
        ip: a.ip_origen || '-',
        severidad: a.confianza && a.confianza > 0.9 ? 'CRÍTICA' : 'ALTA',
        tipo: a.clasificacion_probable || 'Ataque de Red',
        descripcion: a.indicador_alerta || 'Evento detectado',
      });
    });
  }

  if (anomalias) {
    anomalias.forEach((a) => {
      alertas.push({
        id: `anomalia-${a.id}`,
        fecha_hora: a.fecha_hora,
        ip: a.ip_origen || '-',
        severidad: a.severidad || 'MEDIA',
        tipo: 'Anomalía',
        descripcion: `Score: ${a.score_modelo?.toFixed(4) || '-'}`,
      });
    });
  }

  // Ordenar por fecha descendente
  alertas.sort((a, b) => new Date(b.fecha_hora).getTime() - new Date(a.fecha_hora).getTime());

  if (loading) {
    return (
      <div className="bg-gray-800 rounded-lg p-4 shadow-lg mb-6">
        <h2 className="text-xl font-normal mb-4">Alertas Recientes</h2>
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-lg mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-normal">Alertas Recientes</h2>
        <span className="text-sm text-gray-500">{alertas.length} alertas</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-900 text-left text-sm">
            <tr>
              <th className="p-3 rounded-tl-lg">Fecha/Hora</th>
              <th className="p-3">IP Origen</th>
              <th className="p-3">Severidad</th>
              <th className="p-3">Tipo</th>
              <th className="p-3 rounded-tr-lg">Descripción</th>
            </tr>
          </thead>
          <tbody>
            {alertas.slice(0, 10).map((alerta) => (
              <tr key={alerta.id} className="border-t border-gray-700 hover:bg-gray-750">
                <td className="p-3 text-sm">{formatFecha(alerta.fecha_hora)}</td>
                <td className="p-3 text-sm font-mono">{alerta.ip}</td>
                <td className={`p-3 text-sm font-medium ${getSeveridadClass(alerta.severidad)}`}>
                  {alerta.severidad}
                </td>
                <td className="p-3 text-sm">{alerta.tipo}</td>
                <td className="p-3 text-sm text-gray-400 max-w-xs truncate">{alerta.descripcion}</td>
              </tr>
            ))}
            {alertas.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No hay alertas recientes
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
