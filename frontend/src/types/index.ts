// ======================================
// SINTIA - Tipos TypeScript
// ======================================

// Anomalías (IsolationForest)
export interface Anomalia {
  id: number;
  window_start: number;
  window_end: number;
  total_pkts: number | null;
  total_bytes: number | null;
  pkts_s: number | null;
  bytes_per_pkt: number | null;
  syn_ratio: number | null;
  unique_src_ips: number | null;
  unique_dst_ports: number | null;
  delta_dst_ports: number | null;
  tcp_ratio: number | null;
  udp_ratio: number | null;
  avg_ttl: number | null;
  ttl_std: number | null;
  ip_origen: string | null;
  ip_destino: string | null;
  fecha_hora: string;
  score_modelo: number | null;
  umbral_modelo: number | null;
  severidad: string | null;
  modelo_ia: string | null;
  estado: string | null;
  observaciones: string | null;
}

// Ataques SQLi (Logistic Regression)
export interface AtaqueSQLi {
  id: number;
  raw_log_line: string;
  ip: string | null;
  method: string | null;
  url: string | null;
  endpoint: string | null;
  query_string: string | null;
  params: string | null;
  len_query: number | null;
  count_quote: number | null;
  count_pct: number | null;
  has_union: boolean | null;
  has_sleep: boolean | null;
  entropy: number | null;
  ua_is_sqlmap: boolean | null;
  method_is_post: boolean | null;
  proba: number | null;
  severidad: string | null;
  tecnica_sqli: string | null;
  fecha_hora: string;
}

// Ataques de Red (Random Forest)
export interface AtaqueRed {
  id: number;
  window_start: number;
  window_end: number;
  total_pkts: number | null;
  total_bytes: number | null;
  pkts_s: number | null;
  bytes_per_pkt: number | null;
  syn_ratio: number | null;
  unique_src_ips: number | null;
  unique_dst_ports: number | null;
  delta_dst_ports: number | null;
  tcp_ratio: number | null;
  udp_ratio: number | null;
  avg_ttl: number | null;
  ttl_std: number | null;
  ip_origen: string | null;
  ip_destino: string | null;
  clasificacion_probable: string | null;
  confianza: number | null;
  indicador_alerta: string | null;
  fecha_hora: string;
}

// Telemetría del Sistema
export interface Telemetria {
  id: number;
  fecha_hora: string;
  cpu_pct: number | null;
  ram_pct: number | null;
  disco_root: number | null;
  ip_equipo: string | null;
}

// Dashboard Resumen
export interface DashboardResumen {
  anomalias: {
    activas: number;
    total: number;
  };
  ataques_sqli: {
    hoy: number;
    total: number;
  };
  ataques_red: {
    hoy: number;
    total: number;
  };
  telemetria: {
    cpu_actual: number | null;
    ram_actual: number | null;
    ultimo_registro: string | null;
  };
}

// Usuario
export interface User {
  username: string;
  name: string;
  role: 'admin' | 'user' | 'analyst';
}
