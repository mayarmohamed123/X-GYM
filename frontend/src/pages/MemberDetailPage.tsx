import { Navigate, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { QRCodeSVG } from 'qrcode.react'
import { useAuth } from '@/contexts/auth-context-core'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { memberService } from '@/services/memberService'


export function MemberDetailPage() {
  const { user } = useAuth()
  const { id } = useParams()
  const mid = Number(id)

  const q = useQuery({
    queryKey: ['member', mid],
    queryFn: () => memberService.get(mid),
    enabled: !!mid,
  })

  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/" replace />
  if (!id || Number.isNaN(mid)) return <Navigate to="/members" replace />


  if (q.isLoading) return <Skeleton className="h-96 w-full max-w-3xl" />
  if (q.isError || !q.data) return <p className="text-destructive">تعذر التحميل</p>

  const m = q.data.member
  const subs = m.Subscriptions ?? []
  const att = m.Attendances ?? []
  const pays = m.Payments ?? []
  const qrValue = `XGYM:${m.id}`

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{m.fullName}</h1>
          <p className="text-muted-foreground" dir="ltr">
            {m.phone} {m.email ? `• ${m.email}` : ''}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="secondary">{m.status}</Badge>
            {m.age != null && <Badge variant="outline">عمر {m.age}</Badge>}
            {m.gender && <Badge variant="outline">{m.gender}</Badge>}
          </div>
        </div>
        <div className="no-print rounded-xl border border-border bg-card p-4 text-center">
          <p className="mb-2 text-xs text-muted-foreground">رمز الدخول السريع</p>
          <div className="flex justify-center">
            <QRCodeSVG value={qrValue} size={140} level="M" />
          </div>
          <p className="mt-2 font-mono text-xs" dir="ltr">
            {qrValue}
          </p>
          <Button type="button" variant="outline" size="sm" className="mt-3 no-print" onClick={() => window.print()}>
            طباعة بطاقة
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>الاشتراكات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {subs.length === 0 && <p className="text-muted-foreground">لا توجد اشتراكات</p>}
            {subs.map((s) => (
              <div key={s.id} className="rounded-lg border border-border p-3">
                <div className="flex justify-between gap-2">
                  <span className="font-medium">{s.planName}</span>
                  <Badge variant={s.status === 'ACTIVE' ? 'default' : 'secondary'}>{s.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {s.startDate} → {s.endDate} — {s.price} ج.م
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>آخر المدفوعات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {pays.length === 0 && <p className="text-muted-foreground">لا توجد مدفوعات</p>}
            {pays.map((p) => (
              <div key={p.id} className="flex justify-between gap-2 rounded-lg border border-border p-3">
                <span>
                  {p.amount} ج.م — {p.method}
                </span>
                <span className="text-muted-foreground">{p.paymentDate}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>سجل الحضور (آخر 50)</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">دخول</th>
                <th className="p-3 text-start">خروج</th>
              </tr>
            </thead>
            <tbody>
              {att.map((a) => (
                <tr key={a.id} className="border-t border-border">
                  <td className="p-3" dir="ltr">
                    {new Date(a.checkInTime).toLocaleString('ar-EG')}
                  </td>
                  <td className="p-3" dir="ltr">
                    {a.checkOutTime ? new Date(a.checkOutTime).toLocaleString('ar-EG') : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

