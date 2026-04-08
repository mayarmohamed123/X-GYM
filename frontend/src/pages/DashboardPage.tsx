import { useMemo } from 'react'
import { Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/contexts/auth-context-core'
import { type Trainer } from '@/types/trainer'
import { reportService } from '@/services/reportService'
import { attendanceService } from '@/services/attendanceService'
import { trainerService } from '@/services/trainerService'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function DashboardPage() {
  const { user } = useAuth()

  const range = useMemo(() => {
    const now = new Date()
    const from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10)
    const to = now.toISOString().slice(0, 10)
    return { from, to }
  }, [])

  const membersQ = useQuery({
    queryKey: ['reports', 'members'],
    queryFn: () => reportService.getMemberStats(),
  })
  const financeQ = useQuery({
    queryKey: ['reports', 'finance', range.from, range.to],
    queryFn: () => reportService.getFinance(range.from, range.to),
  })
  const attQ = useQuery({
    queryKey: ['attendance', 'dash'],
    queryFn: () => attendanceService.getDashboard(),
  })

  const trainerQ = useQuery({
    queryKey: ['trainer', 'me'],
    queryFn: () => trainerService.getMe(),
    enabled: user?.role === 'TRAINER',
  })

  if (user?.role === 'TRAINER') {
    return (
      <TrainerDashboard 
        data={trainerQ.data?.trainer} 
        loading={trainerQ.isLoading} 
        error={trainerQ.isError} 
      />
    )
  }
  
  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/login" replace />

  const loading = membersQ.isLoading || financeQ.isLoading || attQ.isLoading

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-2xl" />
        ))}
      </div>
    )
  }

  const m = membersQ.data
  const f = financeQ.data
  const a = attQ.data

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900">نظرة عامة</h1>
        <p className="mt-1 text-sm text-slate-500">إحصائيات الأداء المالي والرياضي لهذا الشهر</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="الأعضاء النشطون" 
          value={m?.activeMembers ?? '—'} 
          hint={`من إجمالي ${m?.totalMembers ?? '—'} عضو`} 
          className="shadow-orange/5"
        />
        <StatCard 
          title="اشتراكات الشهر" 
          value={m?.activeSubscriptions ?? '—'} 
          hint={`آخر 30 يوم: +${m?.newLast30Days ?? '—'}`}
          className="shadow-orange/5"
        />
        <StatCard 
          title="إيرادات الشهر" 
          value={fmtMoney(f?.revenue)} 
          hint={`صافي الربح: ${fmtMoney(f?.profit)}`}
          highlight
        />
        <StatCard 
          title="الحضور اليومي" 
          value={a?.checkInsToday ?? '—'} 
          hint="عمليات دخول مسجلة اليوم"
          className="shadow-orange/5"
        />
      </div>
    </div>
  )
}

function StatCard({ 
  title, 
  value, 
  hint, 
  highlight = false,
  className 
}: { 
  title: string; 
  value: string | number; 
  hint?: string;
  highlight?: boolean;
  className?: string
}) {
  return (
    <Card className={cn(
      "overflow-hidden border-none transition-all hover:scale-[1.02]",
      highlight ? "bg-primary text-primary-foreground shadow-orange-lg" : "bg-white shadow-sm hover:shadow-md",
      className
    )}>
      <CardHeader className="pb-2">
        <CardTitle className={cn(
          "text-xs font-bold uppercase tracking-widest",
          highlight ? "text-primary-foreground/80" : "text-slate-500"
        )}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-black">{value}</p>
        {hint && (
          <p className={cn(
            "mt-1 text-[10px] font-bold",
            highlight ? "text-primary-foreground/70" : "text-slate-400"
          )}>
            {hint}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function fmtMoney(n: number | undefined) {
  if (n === undefined || Number.isNaN(n)) return '—'
  return `${n.toLocaleString('ar-EG')} ج.م`
}

function TrainerDashboard({ data, loading, error }: { data?: Trainer; loading: boolean; error: boolean }) {
  if (loading) return <Skeleton className="h-64 w-full rounded-2xl" />
  if (error || !data) return <p className="p-8 text-center text-destructive font-bold">تعذر تحميل بيانات المدرب</p>


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900">أهلاً، {data.User?.name}</h1>
        <p className="mt-1 text-sm text-slate-500">جدول الحصص الخاصة بك اليوم</p>
      </div>

      <Card className="max-w-xl overflow-hidden border-none bg-white shadow-sm">
        <CardHeader className="bg-primary/5 pb-4">
          <CardTitle className="text-lg font-bold text-primary">{data.specialization}</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">الحصص المسندة</p>
          <div className="space-y-3">
            {(!data.GymClasses || data.GymClasses.length === 0) && (
              <p className="text-sm italic text-slate-400">لا توجد حصص مسجلة لك حالياً</p>
            )}
            {data.GymClasses?.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition-colors hover:bg-slate-50">
                <div>
                  <div className="font-bold text-slate-900">{c.name}</div>
                  <div className="text-xs text-slate-500">{c.schedule}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-primary">سعة {c.capacity}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
