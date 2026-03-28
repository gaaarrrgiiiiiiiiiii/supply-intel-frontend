"use client"

import { Alert } from "@/types/api"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { formatDistanceToNow } from "date-fns"
import { AlertCircle, AlertTriangle, Info, ExternalLink } from "lucide-react"

export function AlertCard({ alert }: { alert: Alert }) {
  const isCritical = alert.severity === "CRITICAL"
  const isWarning = alert.severity === "WARNING"

  return (
    <Card className={`mb-5 transition-all duration-300 group hover:shadow-[0_8px_32px_rgba(0,0,0,0.6)] ${isCritical ? 'ring-danger/40 ring-1 shadow-[0_4px_24px_rgba(244,63,94,0.15)] bg-gradient-to-br from-danger/[0.05] to-transparent' : ''}`}>
      <CardContent className="p-6 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className={`p-2 rounded-xl backdrop-blur-md ${isCritical ? 'bg-danger/20 text-[#FDA4AF] shadow-[0_0_15px_rgba(244,63,94,0.4)]' : isWarning ? 'bg-warning/20 text-warning' : 'bg-primary/20 text-[#C4B5FD] shadow-[0_0_15px_rgba(139,92,246,0.3)]'}`}>
              {isCritical && <AlertCircle className="w-5 h-5" />}
              {isWarning && <AlertTriangle className="w-5 h-5" />}
              {!isCritical && !isWarning && <Info className="w-5 h-5" />}
            </div>
            <div>
              <h4 className="font-semibold text-text-primary text-base tracking-tight group-hover:text-white transition-colors">
                {alert.title}
              </h4>
              <span className="text-[11px] font-medium tracking-wide uppercase text-text-tertiary mt-0.5 block">
                Detected {formatDistanceToNow(new Date(alert.created_at), { addSuffix: true })}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed pl-14">
          {alert.detail}
        </p>

        <div className="flex items-center justify-between mt-3 pl-14">
          <div className="flex gap-3 items-center">
            <Badge variant={isCritical ? "danger" : isWarning ? "warning" : "default"}>
              Risk Score: {Math.round(alert.risk_score * 100)}%
            </Badge>
            {alert.source_urls.length > 0 && (
              <a href={alert.source_urls[0]} target="_blank" rel="noreferrer" className="flex items-center text-xs font-medium text-primary hover:text-white transition-colors">
                <ExternalLink className="w-3 h-3 mr-1.5 opacity-70" />
                Source Details
              </a>
            )}
          </div>
          <div className="flex gap-3">
            {!alert.is_read && (
              <Button variant="glass" size="sm">Mark as Read</Button>
            )}
            <Button variant={isCritical ? "danger" : "default"} size="sm">Take Action</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
