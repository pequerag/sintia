import { useState } from 'react';
import { useAtaquesRed } from '../hooks/useData';
import { RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export function NetworkAttacksTable() {
  const [page, setPage] = useState(0);
  const limit = 10;
  const { ataques, total, loading, error, refetch } = useAtaquesRed({ limit, skip: page * limit });

  const totalPages = Math.ceil(total / limit);

  const getClasificacionClass = (clasificacion: string | null) => {
    const tipo = clasificacion?.toUpperCase() || '';
    if (tipo.includes('SCAN')) return 'bg-yellow-500/20 text-yellow-400';
    if (tipo.includes('SYN') || tipo.includes('FLOOD')) return 'bg-red-500/20 text-red-400';
    return 'bg-blue-500/20 text-blue-400';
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
        <h2 className="text-xl font-normal">Ataques de Red (Random Forest)</h2>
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
              <th className="p-3">Clasificación</th>
              <th className="p-3">Confianza</th>
              <th className="p-3">Paquetes</th>
              <th className="p-3 rounded-tr-lg">SYN Ratio</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="p-3">
                    <div className="h-8 bg-gray-700 rounded animate-pulse"></div>
                  </td>
                </tr>
              ))
            ) : ataques.length > 0 ? (
              ataques.map((ataque) => (
                <tr key={ataque.id} className="border-t border-gray-700 hover:bg-gray-750">
                  <td className="p-3">{formatFecha(ataque.fecha_hora)}</td>
                  <td className="p-3 font-mono">{ataque.ip_origen || '-'}</td>
                  <td className="p-3 font-mono">{ataque.ip_destino || '-'}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${getClasificacionClass(ataque.clasificacion_probable)}`}>
                      {ataque.clasificacion_probable || '-'}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-700 rounded-full h-2 mr-2">
                        <div
                          className={`h-2 rounded-full ${
                            (ataque.confianza || 0) > 0.9 ? 'bg-red-500' : 
                            (ataque.confianza || 0) > 0.7 ? 'bg-orange-500' : 'bg-yellow-500'
                          }`}
                          style={{ width: `${(ataque.confianza || 0) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs">{((ataque.confianza || 0) * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="p-3">{ataque.total_pkts || '-'}</td>
                  <td className="p-3">{ataque.syn_ratio?.toFixed(2) || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-500">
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
