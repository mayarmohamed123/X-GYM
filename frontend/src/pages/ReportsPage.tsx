import { useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useAuth } from '@/contexts/auth-context-core'
import { reportService } from '@/services/reportService'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ReportsPage() {
  const { user } = useAuth()

  const defaultRange = useMemo(() => {
    const now = new Date()
    const from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10)
    const to = now.toISOString().slice(0, 10)
    return { from, to }
  }, [])

  const [from, setFrom] = useState(defaultRange.from)
  const [to, setTo] = useState(defaultRange.to)

  const finance = useQuery({
    queryKey: ['reports', 'finance', from, to],
    queryFn: () => reportService.getFinance(from, to),
  })

  const members = useQuery({
    queryKey: ['reports', 'members'],
    queryFn: () => reportService.getMemberStats(),
  })

  const att = useQuery({
    queryKey: ['reports', 'attendance', from, to],
    queryFn: () => reportService.getAttendance(from, to),
  })

  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/" replace />

  const chartData = (att.data?.daily ?? []).map((d) => ({
    day: d.d,
    visits: Number(d.visits),
  }))

  return (
    <div className="space-y-6 print:block">
      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">التقارير</h1>
          <p className="text-sm text-muted-foreground">مالية وحضور وأعضاء</p>
        </div>
        <Button type="button" variant="outline" onClick={() => window.print()}>
          طباعة
        </Button>
      </div>

      <Card className="no-print">
        <CardHeader>
          <CardTitle className="text-base">نطاق التاريخ</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <div className="space-y-1">
            <Label>من</Label>
            <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label>إلى</Label>
            <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">المالية</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p>الإيرادات: {finance.data?.revenue?.toLocaleString('ar-EG') ?? '—'} ج.م</p>
            <p>المصروفات: {finance.data?.expenses?.toLocaleString('ar-EG') ?? '—'} ج.م</p>
            <p className="font-semibold">الربح: {finance.data?.profit?.toLocaleString('ar-EG') ?? '—'} ج.م</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">الأعضاء</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p>إجمالي الأعضاء: {members.data?.totalMembers ?? '—'}</p>
            <p>نشطون: {members.data?.activeMembers ?? '—'}</p>
            <p>جديد آخر 30 يوماً: {members.data?.newLast30Days ?? '—'}</p>
            <p>اشتراكات فعّالة: {members.data?.activeSubscriptions ?? '—'}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">الحضور</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p>إجمالي الزيارات: {att.data?.totalCheckIns ?? '—'}</p>
            <p>أعضاء مميزون: {att.data?.uniqueMembers ?? '—'}</p>
            <p>متوسط يومي: {att.data?.avgCheckInsPerDay ?? '—'}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>زيارات يومية</CardTitle>
        </CardHeader>
        <CardContent className="h-72 w-full">
          <ResponsiveContainer width="100%" height={288} minWidth={0} debounce={50}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="visits" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

