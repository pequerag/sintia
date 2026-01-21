import axios from 'axios';
import type { Anomalia, AtaqueSQLi, AtaqueRed, Telemetria, DashboardResumen } from '../types';

// Configuración de Axios - el proxy de nginx redirige /api al backend
const API_BASE_URL = '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============ DASHBOARD ============
export const dashboardService = {
  getResumen: async (): Promise<DashboardResumen> => {
    const response = await api.get('/resumen');
    return response.data;
  },
};

// ============ ANOMALÍAS ============
export const anomaliasService = {
  getAll: async (params?: {
    skip?: number;
    limit?: number;
    severidad?: string;
    estado?: string;
  }): Promise<{ total_count: number; anomalias: Anomalia[] }> => {
    const response = await api.get('/anomalias/', { params });
    return response.data;
  },

  getRecientes: async (limit = 10): Promise<Anomalia[]> => {
    const response = await api.get('/anomalias/recientes', { params: { limit } });
    return response.data;
  },

  getEstadisticas: async () => {
    const response = await api.get('/anomalias/estadisticas');
    return response.data;
  },

  actualizar: async (id: number, data: { estado?: string; observaciones?: string }) => {
    const response = await api.patch(`/anomalias/${id}`, data);
    return response.data;
  },
};

// ============ ATAQUES SQLi ============
export const ataquesSQLiService = {
  getAll: async (params?: {
    skip?: number;
    limit?: number;
    severidad?: string;
  }): Promise<{ total_count: number; ataques: AtaqueSQLi[] }> => {
    const response = await api.get('/ataques-sqli/', { params });
    return response.data;
  },

  getRecientes: async (limit = 10): Promise<AtaqueSQLi[]> => {
    const response = await api.get('/ataques-sqli/recientes', { params: { limit } });
    return response.data;
  },

  getEstadisticas: async () => {
    const response = await api.get('/ataques-sqli/estadisticas');
    return response.data;
  },
};

// ============ ATAQUES DE RED ============
export const ataquesRedService = {
  getAll: async (params?: {
    skip?: number;
    limit?: number;
    clasificacion?: string;
  }): Promise<{ total_count: number; ataques: AtaqueRed[] }> => {
    const response = await api.get('/ataques-red/', { params });
    return response.data;
  },

  getRecientes: async (limit = 10): Promise<AtaqueRed[]> => {
    const response = await api.get('/ataques-red/recientes', { params: { limit } });
    return response.data;
  },

  getEstadisticas: async () => {
    const response = await api.get('/ataques-red/estadisticas');
    return response.data;
  },
};

// ============ TELEMETRÍA ============
export const telemetriaService = {
  getAll: async (params?: {
    skip?: number;
    limit?: number;
  }): Promise<{ total_count: number; registros: Telemetria[] }> => {
    const response = await api.get('/telemetria/', { params });
    return response.data;
  },

  getActual: async () => {
    const response = await api.get('/telemetria/actual');
    return response.data;
  },

  getHistorial: async (params: {
    ip_equipo: string;
    metric_type: 'cpu' | 'ram' | 'disco';
    limit?: number;
  }) => {
    const response = await api.get('/telemetria/historial', { params });
    return response.data;
  },
};

export default api;
