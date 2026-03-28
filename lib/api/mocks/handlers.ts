import { AxiosInstance } from "axios";
import MockAdapter from "axios-mock-adapter";
import { Alert, Execution, Monitor, DashboardMetrics } from "@/types/api";

export const setupMocks = (apiClient: AxiosInstance) => {
  const mock = new MockAdapter(apiClient, { delayResponse: 800 }); // simulated latency

  // Mock /health
  mock.onGet("/health").reply(200, {
    status: "ok",
    tinyfish_configured: true,
    mongodb_connected: true,
  });

  // Mock /intelligence/risk-scores/summary
  const dashboardMetrics: DashboardMetrics = {
    totalMonitors: 14,
    activeAlerts: 9,
    criticalAlerts: 2,
    pendingExecutions: 3,
    avgRiskScore: 0.42,
  };
  mock.onGet("/intelligence/dashboard-summary").reply(200, dashboardMetrics);

  // Mock /intelligence/alerts
  const mockAlerts: Alert[] = [
    {
      _id: "alert_1",
      monitor_id: "m_1",
      severity: "CRITICAL",
      type: "price_spike_critical",
      title: "Samsung 5nm NAND — price spike 28% above baseline",
      detail: "Current price: $14.50 | Risk factors: price_spike_critical:28%, lead_time_warning:+5d | Based on 80 historical data points",
      risk_score: 0.92,
      source_urls: ["https://www.samsung.com/semiconductor"],
      is_read: false,
      is_actioned: false,
      created_at: new Date().toISOString(),
    },
    {
      _id: "alert_2",
      monitor_id: "m_2",
      severity: "WARNING",
      type: "lead_time_warning",
      title: "Murata MLCC Component — lead time extended 8 days",
      detail: "Current lead time: 42 days | Risk factors: lead_time_warning:+8d, out_of_stock | Based on 42 historical data points",
      risk_score: 0.68,
      source_urls: ["https://murata.com/catalog/capacitors"],
      is_read: false,
      is_actioned: false,
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
  ];
  mock.onGet("/intelligence/alerts").reply(200, mockAlerts);

  // Mock /executions (Approval Queue)
  const mockExecutions: Execution[] = [
    {
      _id: "exec_1",
      alert_id: "alert_1",
      type: "rfq",
      target_url: "https://supplier-portal.com/rfq/request",
      goal: "Navigate to the RFQ form. Fill SKU: K9F2G08U0C, Quantity: 5000, Request delivery next week. Submit and extract confirmation ID.",
      spend_usd: 72500,
      status: "pending_approval",
      created_at: new Date(Date.now() - 1200000).toISOString(),
    },
    {
      _id: "exec_2",
      alert_id: "alert_2",
      type: "purchase_order",
      target_url: "https://taiyo-yuden.com/portal/order",
      goal: "Login with existing session cookies. Navigate to fast-track ordering. Add part TY-0982-A to cart (Qty 20k). Complete checkout using default corp card.",
      spend_usd: 12000,
      status: "executing",
      created_at: new Date(Date.now() - 2400000).toISOString(),
      approved_by: "user_cx12",
      approved_at: new Date(Date.now() - 10000).toISOString(),
    }
  ];
  mock.onGet("/executions").reply(200, mockExecutions);
  
  // Mock Execution Approval
  mock.onPost(/\/executions\/.*\/approve/).reply((config) => {
    return [200, { status: "executing", result: null }];
  });
};
