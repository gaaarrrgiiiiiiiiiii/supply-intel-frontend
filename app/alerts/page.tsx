"use client"

import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api/client"
import { Alert } from "@/types/api"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Skeleton } from "@/components/ui/Skeleton"
import { AlertCard } from "@/components/domain/AlertCard"

export default function AlertsPage() {
  const { data: alerts, isLoading } = useQuery<Alert[]>({
    queryKey: ["alerts-all"],
    queryFn: async () => {
      const { data } = await apiClient.get("/intelligence/alerts")
      return data
    }
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Alerts Center</h1>
        <p className="text-text-secondary mt-1">Triage anomalies detected by TinyFish agents.</p>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 max-w-3xl">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          ) : (
            <div className="space-y-4">
               {alerts?.map(alert => (
                 <AlertCard key={alert._id} alert={alert} />
               ))}
               {alerts?.length === 0 && (
                 <div className="text-center p-8 border border-dashed border-white/10 rounded-2xl text-text-tertiary">
                   No active alerts at the moment. System is healthy.
                 </div>
               )}
            </div>
          )}
        </div>

        <div className="w-80 hidden xl:block">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-sm">Filter Severity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-danger" />
                <span className="text-sm font-medium text-danger">Critical</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-warning" />
                <span className="text-sm font-medium text-warning">Warning</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-primary" />
                <span className="text-sm font-medium text-primary">Info</span>
              </label>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
