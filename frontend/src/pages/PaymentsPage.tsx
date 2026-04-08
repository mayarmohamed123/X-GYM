import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { paymentService } from '@/services/paymentService'
import { paymentSchema, type PaymentFormValues } from '@/lib/schemas/payment'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'

export function PaymentsPage() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const qc = useQueryClient()
  const toast = useToast()

  const q = useQuery({
    queryKey: ['payments'],
    queryFn: () => paymentService.list(),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema) as Resolver<PaymentFormValues>,
    defaultValues: { method: 'cash', paymentDate: new Date().toISOString().slice(0, 10) },
  })

  const createMut = useMutation({
    mutationFn: (values: PaymentFormValues) => paymentService.create(values),
    onSuccess: async (_, variables) => {
      toast('تم تسجيل الدفع بنجاح', 'success')
      reset({
        memberId: 0,
        subscriptionId: undefined,
        amount: 0,
        paymentDate: new Date().toISOString().slice(0, 10),
        method: variables.method,
      })
      setOpen(false)
      await qc.invalidateQueries({ queryKey: ['payments'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الحفظ', 'error'),
  })

  const onSubmit = handleSubmit((values) => createMut.mutate(values))

  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/" replace />


  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">المدفوعات</h1>
          <p className="text-sm text-muted-foreground">cash / visa / instapay أو أي وسيلة نصية</p>
        </div>
        <Button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'إغلاق' : 'تسجيل دفعة'}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader>
            <CardTitle>دفعة جديدة</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
              <div className="space-y-2">
                <Label>رقم العضو</Label>
                <Input type="number" {...register('memberId')} />
                {errors.memberId && <p className="text-xs text-destructive">{errors.memberId.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>رقم الاشتراك (اختياري)</Label>
                <Input type="number" {...register('subscriptionId')} />
              </div>
              <div className="space-y-2">
                <Label>المبلغ</Label>
                <Input type="number" step="0.01" {...register('amount')} />
              </div>
              <div className="space-y-2">
                <Label>التاريخ</Label>
                <Input type="date" {...register('paymentDate')} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>الطريقة</Label>
                <Input {...register('method')} placeholder="cash, visa, instapay…" />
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
          <CardTitle>آخر المدفوعات</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">العضو</th>
                <th className="p-3 text-start">المبلغ</th>
                <th className="p-3 text-start">الطريقة</th>
                <th className="p-3 text-start">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {(q.data?.payments ?? []).map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="p-3">{p.Member?.fullName ?? p.memberId}</td>
                  <td className="p-3">{p.amount}</td>
                  <td className="p-3">{p.method}</td>
                  <td className="p-3" dir="ltr">
                    {p.paymentDate}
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

