export type Severity = "INFO" | "WARNING" | "CRITICAL";
export type ExecutionStatus = "pending_approval" | "approved" | "executing" | "completed" | "failed" | "rejected";

export interface Monitor {
  _id: string;
  name: string;
  type: "supplier_price" | "competitor_intel" | "regulatory" | "news";
  target_urls: string[];
  search_query: string;
  browser_profile: "lite" | "stealth";
  schedule_minutes: number;
  goal_template: string;
  is_active: boolean;
  user_id: string;
  created_at: string;
  last_crawled_at: string;
  tags: string[];
}

export interface RiskScore {
  monitor_id: string;
  score: number; // 0.0 to 1.0
  factors: string[];
  computed_at: string;
}

export interface Alert {
  _id: string;
  monitor_id: string;
  severity: Severity;
  type: string;
  title: string;
  detail: string;
  risk_score: number;
  source_urls: string[];
  is_read: boolean;
  is_actioned: boolean;
  created_at: string;
}

export interface Execution {
  _id: string;
  alert_id: string;
  type: "rfq" | "purchase_order" | "order_status_check";
  target_url: string;
  goal: string;
  spend_usd?: number;
  status: ExecutionStatus;
  approved_by?: string;
  approved_at?: string;
  rejected_by?: string;
  rejection_reason?: string;
  agentops_session_id?: string;
  created_at: string;
  completed_at?: string;
  result?: {
    success: boolean;
    confirmation_id?: string;
    [key: string]: any;
  };
  error?: string;
}

export interface PriceDataPoint {
  price_usd: number;
  currency: string;
  sku: string;
  supplier_name: string;
  lead_time_days: number;
  in_stock: boolean;
  last_updated: string;
  source_url: string;
  crawled_at: string;
}

export interface DashboardMetrics {
  totalMonitors: number;
  activeAlerts: number;
  criticalAlerts: number;
  pendingExecutions: number;
  avgRiskScore: number;
}
