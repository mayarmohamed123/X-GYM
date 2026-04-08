import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ApiError } from '@/lib/api'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { subscriptionService } from '@/services/subscriptionService'
import { subscriptionSchema, type SubscriptionFormValues } from '@/lib/schemas/subscription'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function SubscriptionsPage() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const qc = useQueryClient()
  const toast = useToast()

  const q = useQuery({
    queryKey: ['subscriptions'],
    queryFn: () => subscriptionService.list(),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubscriptionFormValues>({ resolver: zodResolver(subscriptionSchema) as Resolver<SubscriptionFormValues> })

  const createMut = useMutation({
    mutationFn: (values: SubscriptionFormValues) => subscriptionService.create(values),
    onSuccess: async () => {
      toast('تم إنشاء الاشتراك بنجاح', 'success')
      reset()
      setOpen(false)
      await qc.invalidateQueries({ queryKey: ['subscriptions'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الحفظ', 'error'),
  })

  const onSubmit = handleSubmit((values) => createMut.mutate(values))

  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/" replace />


  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">الاشتراكات</h1>
          <p className="text-sm text-muted-foreground">تتبع انتهاء الصلاحية تلقائياً عند العرض</p>
        </div>
        <Button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'إغلاق' : 'اشتراك جديد'}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader>
            <CardTitle>إنشاء اشتراك</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
              <div className="space-y-2">
                <Label>رقم العضو</Label>
                <Input type="number" {...register('memberId')} />
                {errors.memberId && <p className="text-xs text-destructive">{errors.memberId.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>اسم الخطة</Label>
                <Input {...register('planName')} />
              </div>
              <div className="space-y-2">
                <Label>من</Label>
                <Input type="date" {...register('startDate')} />
              </div>
              <div className="space-y-2">
                <Label>إلى</Label>
                <Input type="date" {...register('endDate')} />
              </div>
              <div className="space-y-2">
                <Label>السعر</Label>
                <Input type="number" step="0.01" {...register('price')} />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" disabled={createMut.isPending}>
                  {createMut.isPending ? 'جاري الحفظ...' : 'حفظ'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>كل الاشتراكات</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">العضو</th>
                <th className="p-3 text-start">الخطة</th>
                <th className="p-3 text-start">الفترة</th>
                <th className="p-3 text-start">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {(q.data?.subscriptions ?? []).map((s) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="p-3">{s.Member?.fullName ?? s.memberId}</td>
                  <td className="p-3">{s.planName}</td>
                  <td className="p-3" dir="ltr">
                    {s.startDate} → {s.endDate}
                  </td>
                  <td className="p-3">
                    <Badge variant="secondary">{s.status}</Badge>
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

