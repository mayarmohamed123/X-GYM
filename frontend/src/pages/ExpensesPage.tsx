import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { expenseService } from '@/services/expenseService'
import { expenseSchema, type ExpenseFormValues } from '@/lib/schemas/expense'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'

export function ExpensesPage() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const qc = useQueryClient()
  const toast = useToast()

  const q = useQuery({
    queryKey: ['expenses'],
    queryFn: () => expenseService.list(),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema) as Resolver<ExpenseFormValues>,
    defaultValues: { expenseDate: new Date().toISOString().slice(0, 10) },
  })

  const createMut = useMutation({
    mutationFn: (values: ExpenseFormValues) => expenseService.create(values),
    onSuccess: async () => {
      toast('تم تسجيل المصروف بنجاح', 'success')
      reset({ description: '', amount: 0, category: '', expenseDate: new Date().toISOString().slice(0, 10) })
      setOpen(false)
      await qc.invalidateQueries({ queryKey: ['expenses'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الحفظ', 'error'),
  })

  const onSubmit = handleSubmit((values) => createMut.mutate(values))

  if (user?.role !== 'ADMIN') return <Navigate to="/" replace />

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">المصروفات</h1>
          <p className="text-sm text-muted-foreground">لحساب الأرباح في التقارير المالية</p>
        </div>
        <Button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'إغلاق' : 'مصروف جديد'}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader>
            <CardTitle>تسجيل مصروف</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
              <div className="space-y-2 md:col-span-2">
                <Label>الوصف</Label>
                <Input {...register('description')} />
                {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>المبلغ</Label>
                <Input type="number" step="0.01" {...register('amount')} />
              </div>
              <div className="space-y-2">
                <Label>التاريخ</Label>
                <Input type="date" {...register('expenseDate')} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>التصنيف (اختياري)</Label>
                <Input {...register('category')} />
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
          <CardTitle>سجل المصروفات</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">الوصف</th>
                <th className="p-3 text-start">المبلغ</th>
                <th className="p-3 text-start">التاريخ</th>
                <th className="p-3 text-start">التصنيف</th>
              </tr>
            </thead>
            <tbody>
              {(q.data?.expenses ?? []).map((e) => (
                <tr key={e.id} className="border-t border-border">
                  <td className="p-3">{e.description}</td>
                  <td className="p-3">{e.amount}</td>
                  <td className="p-3" dir="ltr">
                    {e.expenseDate}
                  </td>
                  <td className="p-3">{e.category ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

