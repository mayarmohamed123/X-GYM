import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { gymClassService } from '@/services/gymClassService'
import { gymClassSchema, type GymClassFormValues } from '@/lib/schemas/gymClass'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'

export function ClassesPage() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const qc = useQueryClient()
  const toast = useToast()

  const classesQ = useQuery({
    queryKey: ['classes'],
    queryFn: () => gymClassService.list(),
  })

  const trainersQ = useQuery({
    queryKey: ['users', 'trainers'],
    queryFn: () => gymClassService.listActiveTrainers(),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GymClassFormValues>({
    resolver: zodResolver(gymClassSchema) as Resolver<GymClassFormValues>,
    defaultValues: { capacity: 20 },
  })

  const createMut = useMutation({
    mutationFn: (values: GymClassFormValues) => gymClassService.create(values),
    onSuccess: async () => {
      toast('تم إنشاء الحصة بنجاح', 'success')
      reset({ name: '', trainerId: 0, schedule: '', capacity: 20 })
      setOpen(false)
      await qc.invalidateQueries({ queryKey: ['classes'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الحفظ', 'error'),
  })

  const onSubmit = handleSubmit((values) => createMut.mutate(values))

  if (user?.role !== 'ADMIN') return <Navigate to="/" replace />

  const trainerOptions =
    trainersQ.data?.users
      .map((u) => {
        const tid = u.Trainer?.id
        if (!tid) return null
        return { tid, label: `${u.name} — ${u.Trainer?.specialization ?? ''}` }
      })
      .filter(Boolean) ?? []


  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">الحصص التدريبية</h1>
          <p className="text-sm text-muted-foreground">ربط المدربين بالجداول والسعة</p>
        </div>
        <Button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'إغلاق' : 'حصة جديدة'}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader>
            <CardTitle>إضافة حصة</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
              <div className="space-y-2 md:col-span-2">
                <Label>اسم الحصة</Label>
                <Input {...register('name')} />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>المدرب</Label>
                <select
                  className="flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm"
                  defaultValue=""
                  {...register('trainerId')}
                >
                  <option value="" disabled>
                    اختر مدرباً
                  </option>
                  {trainerOptions.map((o) =>
                    o ? (
                      <option key={o.tid} value={o.tid}>
                        {o.label}
                      </option>
                    ) : null
                  )}
                </select>
                {errors.trainerId && <p className="text-xs text-destructive">{errors.trainerId.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>السعة</Label>
                <Input type="number" {...register('capacity')} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>الجدول</Label>
                <Input {...register('schedule')} placeholder="أيام وساعات" />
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
          <CardTitle>كل الحصص</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">الاسم</th>
                <th className="p-3 text-start">المدرب</th>
                <th className="p-3 text-start">الجدول</th>
                <th className="p-3 text-start">السعة</th>
              </tr>
            </thead>
            <tbody>
              {(classesQ.data?.classes ?? []).map((c) => (
                <tr key={c.id} className="border-t border-border">
                  <td className="p-3">{c.name}</td>
                  <td className="p-3">{c.Trainer?.User?.name ?? c.trainerId}</td>
                  <td className="p-3">{c.schedule}</td>
                  <td className="p-3">{c.capacity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

