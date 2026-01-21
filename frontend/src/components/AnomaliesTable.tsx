import { useState } from 'react';
import { useAnomalias } from '../hooks/useData';
import { RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export function AnomaliesTable() {
  const [page, setPage] = useState(0);
  const limit = 10;
  const { anomalias, total, loading, error, refetch } = useAnomalias({ limit, skip: page * limit });

  const totalPages = Math.ceil(total / limit);

  const getSeveridadClass = (severidad: string | null) => {
    const sev = severidad?.toUpperCase() || '';
    if (sev === 'ALTA') return 'bg-red-500/20 text-red-400';
    if (sev === 'MEDIA') return 'bg-orange-500/20 text-orange-400';
    if (sev === 'BAJA') return 'bg-yellow-500/20 text-yellow-400';
    return 'bg-gray-500/20 text-gray-400';
  };

  const getEstadoClass = (estado: string | null) => {
    const est = estado?.toUpperCase() || '';
    if (est === 'ACTIVA') return 'bg-red-500/20 text-red-400';
    if (est === 'RESUELTA') return 'bg-green-500/20 text-green-400';
    return 'bg-gray-500/20 text-gray-400';
  };

  const formatFecha = (fecha: string) => {
    try {
      return new Date(fecha).toLocaleString('es-UY');
    } catch {
      return fecha;
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-normal">Anomalías (IsolationForest)</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">{total} registros</span>
          <button
            onClick={() => refetch()}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-500 rounded p-3 mb-4 text-red-400">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-900 text-left">
            <tr>
              <th className="p-3 rounded-tl-lg">Fecha/Hora</th>
              <th className="p-3">IP Origen</th>
              <th className="p-3">IP Destino</th>
              <th className="p-3">Severidad</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Score</th>
              <th className="p-3">Paquetes</th>
              <th className="p-3 rounded-tr-lg">Bytes</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={8} className="p-3">
                    <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
                  </td>
                </tr>
              ))
            ) : anomalias.length > 0 ? (
              anomalias.map((anomalia) => (
                <tr key={anomalia.id} className="border-t border-gray-700 hover:bg-gray-750">
                  <td className="p-3">{formatFecha(anomalia.fecha_hora)}</td>
                  <td className="p-3 font-mono">{anomalia.ip_origen || '-'}</td>
                  <td className="p-3 font-mono">{anomalia.ip_destino || '-'}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${getSeveridadClass(anomalia.severidad)}`}>
                      {anomalia.severidad || '-'}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${getEstadoClass(anomalia.estado)}`}>
                      {anomalia.estado || '-'}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-xs">
                    {anomalia.score_modelo?.toFixed(4) || '-'}
                  </td>
                  <td className="p-3">{anomalia.total_pkts || '-'}</td>
                  <td className="p-3">{anomalia.total_bytes?.toLocaleString() || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="p-4 text-center text-gray-500">
                  No hay registros
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
          <span className="text-sm text-gray-500">
            Página {page + 1} de {totalPages}
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-2 hover:bg-gray-700 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="p-2 hover:bg-gray-700 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
