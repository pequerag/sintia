import { useState, useEffect, useCallback } from 'react';
import {
  dashboardService,
  anomaliasService,
  ataquesSQLiService,
  ataquesRedService,
  telemetriaService,
} from '../services/api';
import type { DashboardResumen, Anomalia, AtaqueSQLi, AtaqueRed, Telemetria } from '../types';

// Hook genérico para llamadas a API
function useApiCall<T>(
  apiCall: () => Promise<T>,
  deps: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar datos');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// ============ DASHBOARD ============
export function useDashboardResumen() {
  return useApiCall<DashboardResumen>(() => dashboardService.getResumen());
}

// ============ ANOMALÍAS ============
export function useAnomalias(params?: { skip?: number; limit?: number; severidad?: string; estado?: string }) {
  const [anomalias, setAnomalias] = useState<Anomalia[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await anomaliasService.getAll(params);
      setAnomalias(response.anomalias);
      setTotal(response.total_count);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar anomalías');
    } finally {
      setLoading(false);
    }
  }, [params?.limit, params?.severidad, params?.estado]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { anomalias, total, loading, error, refetch: fetchData };
}

export function useAnomaliasRecientes(limit = 10) {
  return useApiCall<Anomalia[]>(() => anomaliasService.getRecientes(limit), [limit]);
}

// ============ ATAQUES SQLi ============
export function useAtaquesSQLi(params?: { skip?: number; limit?: number; severidad?: string }) {
  const [ataques, setAtaques] = useState<AtaqueSQLi[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await ataquesSQLiService.getAll(params);
      setAtaques(response.ataques);
      setTotal(response.total_count);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar ataques SQLi');
    } finally {
      setLoading(false);
    }
  }, [params?.limit, params?.severidad]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ataques, total, loading, error, refetch: fetchData };
}

export function useAtaquesSQLiRecientes(limit = 10) {
  return useApiCall<AtaqueSQLi[]>(() => ataquesSQLiService.getRecientes(limit), [limit]);
}

// ============ ATAQUES DE RED ============
export function useAtaquesRed(params?: { skip?: number; limit?: number; clasificacion?: string }) {
  const [ataques, setAtaques] = useState<AtaqueRed[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await ataquesRedService.getAll(params);
      setAtaques(response.ataques);
      setTotal(response.total_count);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar ataques de red');
    } finally {
      setLoading(false);
    }
  }, [params?.limit, params?.clasificacion]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ataques, total, loading, error, refetch: fetchData };
}

export function useAtaquesRedRecientes(limit = 10) {
  return useApiCall<AtaqueRed[]>(() => ataquesRedService.getRecientes(limit), [limit]);
}

// ============ TELEMETRÍA ============
export function useTelemetria(limit = 50) {
  const [registros, setRegistros] = useState<Telemetria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await telemetriaService.getAll({ limit });
      setRegistros(response.registros);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar telemetría');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { registros, loading, error, refetch: fetchData };
}

export function useTelemetriaActual() {
  return useApiCall(() => telemetriaService.getActual());
}

// ============ AUTO-REFRESH ============
export function useAutoRefresh(callback: () => void, intervalMs = 30000) {
  useEffect(() => {
    const interval = setInterval(callback, intervalMs);
    return () => clearInterval(interval);
  }, [callback, intervalMs]);
}
