"use client"

import { Execution } from "@/types/api"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { formatDistanceToNow } from "date-fns"
import { formatCurrency } from "@/lib/utils"
import { Briefcase, ArrowRight, CheckCircle2, XCircle } from "lucide-react"

export function ExecutionRow({ execution, onApprove }: { execution: Execution, onApprove: (id: string) => void }) {
  const isPending = execution.status === "pending_approval"
  const isCompleted = execution.status === "completed"
  const isExecuting = execution.status === "executing"

  return (
    <div className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <div className={`p-2 rounded-lg ${isPending ? 'bg-warning/10 text-warning' : isCompleted ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}`}>
          {isPending ? <Briefcase className="w-5 h-5" /> : isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <ArrowRight className="w-5 h-5 animate-pulse" />}
        </div>
        
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-text-primary uppercase tracking-wide text-sm">
              {execution.type === 'rfq' ? 'Request for Quote' : 'Purchase Order'}
            </h4>
            <Badge variant={isPending ? "warning" : isCompleted ? "success" : "default"}>
              {execution.status.replace("_", " ")}
            </Badge>
          </div>
          <p className="text-sm text-text-secondary line-clamp-1 mt-1">
            {execution.goal}
          </p>
          <div className="flex items-center gap-4 mt-2 text-xs text-text-tertiary">
            <span>Target: <span className="text-text-secondary">{new URL(execution.target_url).hostname}</span></span>
            <span>Created {formatDistanceToNow(new Date(execution.created_at), { addSuffix: true })}</span>
            {execution.spend_usd && <span className="text-primary font-medium">{formatCurrency(execution.spend_usd)}</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pl-4">
        {isPending && (
          <>
            <Button variant="ghost" size="sm" className="text-text-secondary hover:text-danger">Reject</Button>
            <Button variant="default" size="sm" onClick={() => onApprove(execution._id)}>Approve Execution</Button>
          </>
        )}
        {isExecuting && (
          <Button variant="outline" size="sm" disabled>Executing via Agent...</Button>
        )}
        {isCompleted && (
          <Button variant="outline" size="sm" className="text-success border-success/30">View Result</Button>
        )}
      </div>
    </div>
  )
}
