import { useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { ScanLine } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

import { attendanceService } from '@/services/attendanceService'

export function AttendancePage() {
  const { user } = useAuth()
  const [code, setCode] = useState('')
  const [camOn, setCamOn] = useState(false)
  const toast = useToast()
  const qc = useQueryClient()
  const regionId = 'xgym-qr-region'
  const scannerRef = useRef<{ clear?: () => void } | null>(null)

  const dash = useQuery({
    queryKey: ['attendance', 'dash'],
    queryFn: () => attendanceService.getDashboard(),
  })

  const inMut = useMutation({
    mutationFn: (c: string) => attendanceService.checkIn(c),
    onSuccess: async () => {
      toast('تم تسجيل الحضور بنجاح', 'success')
      setCode('')
      await qc.invalidateQueries({ queryKey: ['attendance'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل تسجيل الحضور', 'error'),
  })

  const onCheckIn = () => inMut.mutate(code)


  useEffect(() => {
    if (!camOn) return
    let cancelled = false
    ;(async () => {
      const { Html5QrcodeScanner } = await import('html5-qrcode')
      if (cancelled) return
      const scanner = new Html5QrcodeScanner(
        regionId,
        { fps: 8, qrbox: { width: 220, height: 220 } },
        false
      )
      scannerRef.current = scanner
      scanner.render(
        (decoded) => {
          setCode(decoded)
          scanner.clear().catch(() => {})
          setCamOn(false)
        },
        () => {}
      )
    })()
    return () => {
      cancelled = true
      scannerRef.current?.clear?.()
      scannerRef.current = null
      const el = document.getElementById(regionId)
      if (el) el.innerHTML = ''
    }
  }, [camOn])

  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/" replace />


  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">سجل الحضور</h1>
          <p className="mt-1 text-sm text-slate-500">امسح رمز العضو أو أدخل المعرف الخاص به لتسجيل الدخول اليومي</p>
        </div>
        <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary md:flex">
          <ScanLine className="size-6" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-none bg-primary text-primary-foreground shadow-orange-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold opacity-90">إجمالي دخول اليوم</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-black">{dash.data?.checkInsToday ?? '—'}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">تسجيل دخول سريع</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="code" className="text-xs font-bold uppercase tracking-wider text-slate-500">رمز العضو أو الهاتف</Label>
              <Input 
                id="code" 
                value={code} 
                onChange={(e) => setCode(e.target.value)} 
                placeholder="XGYM:ID أو رقم الهاتف" 
                className="h-12 border-slate-200 bg-slate-50 text-lg font-bold placeholder:font-normal"
                dir="ltr" 
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button 
                type="button" 
                onClick={onCheckIn} 
                disabled={!code.trim() || inMut.isPending}
                className="h-12 flex-1 rounded-xl bg-primary font-bold shadow-orange transition-all hover:scale-[1.02] hover:shadow-orange-lg active:scale-95"
              >
                تسجيل الحضور الآن
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setCamOn((v) => !v)}
                className="h-12 rounded-xl border-slate-200 font-bold"
              >
                {camOn ? 'إيقاف الكاميرا' : 'تفعيل الكاميرا'}
              </Button>
            </div>
            {camOn && (
              <div className="overflow-hidden rounded-2xl border-4 border-slate-100 bg-slate-100">
                <div id={regionId} className="w-full" />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-bold">آخر عمليات الدخول</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary font-bold">عرض الكل</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50/50 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <tr>
                    <th className="p-4 text-start">اسم العضو والبيانات</th>
                    <th className="p-4 text-start">وقت الدخول</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(dash.data?.recentCheckIns ?? []).map((s) => (
                    <tr key={s.id} className="group transition-colors hover:bg-slate-50/50">
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{s.Member?.fullName}</div>
                        <div className="text-xs text-slate-500">{s.Member?.phone}</div>
                      </td>
                      <td className="p-4">
                        <Badge variant="secondary" className="bg-slate-100 font-mono text-[10px] font-bold text-slate-600">
                          {new Date(s.checkInTime).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                  {(!dash.data?.recentCheckIns?.length) && (
                    <tr>
                      <td colSpan={2} className="p-8 text-center text-slate-400 italic">لا توجد عمليات دخول حتى الآن</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>

  )
}

