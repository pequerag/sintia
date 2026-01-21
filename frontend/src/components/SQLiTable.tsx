import { useState } from 'react';
import { useAtaquesSQLi } from '../hooks/useData';
import { RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export function SQLiTable() {
  const [page, setPage] = useState(0);
  const limit = 10;
  const { ataques, total, loading, error, refetch } = useAtaquesSQLi({ limit, skip: page * limit });

  const totalPages = Math.ceil(total / limit);

  const getSeveridadClass = (severidad: string | null) => {
    const sev = severidad?.toUpperCase() || '';
    if (sev.includes('CRÍT')) return 'bg-red-500/20 text-red-400';
    if (sev.includes('ALTA')) return 'bg-orange-500/20 text-orange-400';
    if (sev.includes('MEDIA')) return 'bg-yellow-500/20 text-yellow-400';
    return 'bg-green-500/20 text-green-400';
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
        <h2 className="text-xl font-normal">Ataques SQL Injection</h2>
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
              <th className="p-3">IP</th>
              <th className="p-3">Método</th>
              <th className="p-3">Endpoint</th>
              <th className="p-3">Severidad</th>
              <th className="p-3">Técnica</th>
              <th className="p-3 rounded-tr-lg">Probabilidad</th>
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
                  <td className="p-3 font-mono">{ataque.ip || '-'}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      ataque.method === 'POST' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {ataque.method || '-'}
                    </span>
                  </td>
                  <td className="p-3 max-w-xs truncate" title={ataque.endpoint || ''}>
                    {ataque.endpoint || '-'}
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${getSeveridadClass(ataque.severidad)}`}>
                      {ataque.severidad || '-'}
                    </span>
                  </td>
                  <td className="p-3 text-gray-400 max-w-xs truncate">{ataque.tecnica_sqli || '-'}</td>
                  <td className="p-3">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-700 rounded-full h-2 mr-2">
                        <div
                          className="bg-red-500 h-2 rounded-full"
                          style={{ width: `${(ataque.proba || 0) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs">{((ataque.proba || 0) * 100).toFixed(1)}%</span>
                    </div>
                  </td>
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
