'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  useReports,
  useGenerateReport,
  useDeleteReport,
  useDownloadReport
} from "@/lib/hooks/use-reports"
import { useFilterStore } from "@/lib/stores/filter-store"
import { Report } from "@/lib/api/report-service"
import {
  FileText,
  Download,
  Trash2,
  Plus,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
  FileSpreadsheet
} from "lucide-react"
import { useState } from "react"
import { formatDistanceToNow, format } from "date-fns"

function getStatusBadge(status: Report['status']) {
  const config: Record<Report['status'], { icon: React.ReactNode; className: string; label: string }> = {
    pending: {
      icon: <Clock className="h-3 w-3" />,
      className: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      label: 'Pending'
    },
    generating: {
      icon: <Loader2 className="h-3 w-3 animate-spin" />,
      className: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      label: 'Generating'
    },
    completed: {
      icon: <CheckCircle className="h-3 w-3" />,
      className: 'bg-green-500/10 text-green-500 border-green-500/20',
      label: 'Completed'
    },
    failed: {
      icon: <XCircle className="h-3 w-3" />,
      className: 'bg-red-500/10 text-red-500 border-red-500/20',
      label: 'Failed'
    },
  }
  const { icon, className, label } = config[status]

  return (
    <Badge variant="outline" className={`${className} flex items-center gap-1`}>
      {icon}
      {label}
    </Badge>
  )
}

function getFormatIcon(format: 'pdf' | 'csv') {
  return format === 'pdf'
    ? <FileText className="h-4 w-4" />
    : <FileSpreadsheet className="h-4 w-4" />
}

function formatFileSize(bytes: number | null): string {
  if (!bytes) return '-'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function GenerateReportDialog() {
  const { startDate, endDate } = useFilterStore()
  const { mutate: generateReport, isPending } = useGenerateReport()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    format: 'pdf' as 'pdf' | 'csv',
    include_creatives: true,
    group_by: 'day' as 'day' | 'week' | 'month',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    generateReport({
      name: formData.name || undefined,
      format: formData.format,
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0],
      include_creatives: formData.include_creatives,
      group_by: formData.group_by,
    }, {
      onSuccess: () => {
        setOpen(false)
        setFormData({ name: '', format: 'pdf', include_creatives: true, group_by: 'day' })
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Generate Report
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate New Report</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Report Name (optional)</Label>
            <Input
              id="name"
              placeholder="My Report"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Format</Label>
              <Select
                value={formData.format}
                onValueChange={(v) => setFormData({ ...formData, format: v as 'pdf' | 'csv' })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Group By</Label>
              <Select
                value={formData.group_by}
                onValueChange={(v) => setFormData({ ...formData, group_by: v as 'day' | 'week' | 'month' })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            <p><strong>Date Range:</strong> {format(startDate, 'MMM d, yyyy')} - {format(endDate, 'MMM d, yyyy')}</p>
            <p className="text-xs mt-1">Update the global date filter to change the report period.</p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Generate
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function ReportRow({ report }: { report: Report }) {
  const { mutate: deleteReport, isPending: isDeleting } = useDeleteReport()
  const { mutate: downloadReport, isPending: isDownloading } = useDownloadReport()

  const handleDownload = () => {
    const fileName = `${report.name || 'report'}.${report.format}`
    downloadReport({ reportId: report.id, fileName })
  }

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          {getFormatIcon(report.format)}
          <div>
            <p className="font-medium">{report.name || 'Untitled Report'}</p>
            <p className="text-xs text-muted-foreground">
              {format(new Date(report.parameters.start_date), 'MMM d')} - {format(new Date(report.parameters.end_date), 'MMM d, yyyy')}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>{report.format.toUpperCase()}</TableCell>
      <TableCell>{getStatusBadge(report.status)}</TableCell>
      <TableCell>{formatFileSize(report.file_size)}</TableCell>
      <TableCell className="text-muted-foreground">
        {formatDistanceToNow(new Date(report.created_at), { addSuffix: true })}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2 justify-end">
          {report.status === 'completed' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              disabled={isDownloading}
            >
              {isDownloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
            </Button>
          )}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" disabled={isDeleting}>
                {isDeleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Report</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this report? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => deleteReport(report.id)}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </TableCell>
    </TableRow>
  )
}

export default function ReportsPage() {
  const { data, isLoading } = useReports()
  const reports = data?.reports || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground">
            Generate and download performance reports
          </p>
        </div>
        <GenerateReportDialog />
      </div>

      {/* Reports Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-8">
              <div className="animate-pulse space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-12 bg-muted rounded" />
                ))}
              </div>
            </div>
          ) : reports.length === 0 ? (
            <div className="py-12 text-center">
              <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">
                No reports yet. Generate your first report to get started.
              </p>
              <GenerateReportDialog />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report</TableHead>
                  <TableHead>Format</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <ReportRow key={report.id} report={report} />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
