import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { userService } from '@/services/userService'
import { userCreateSchema, type UserCreateFormValues } from '@/lib/schemas/user'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'


export function UsersPage() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const qc = useQueryClient()
  const toast = useToast()

  const q = useQuery({
    queryKey: ['users', 'all'],
    queryFn: () => userService.list(),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserCreateFormValues>({
    resolver: zodResolver(userCreateSchema) as Resolver<UserCreateFormValues>,
    defaultValues: { role: 'TRAINER' },
  })

  // Mutations
  const createMut = useMutation({
    mutationFn: (values: UserCreateFormValues) => userService.create(values),
    onSuccess: async () => {
      toast('تم إنشاء المستخدم بنجاح', 'success')
      reset({ name: '', email: '', password: '', role: 'TRAINER', specialization: '' })
      setOpen(false)
      await qc.invalidateQueries({ queryKey: ['users'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الإنشاء', 'error'),
  })

  const actMut = useMutation({
    mutationFn: ({ id, action }: { id: number; action: 'approve' | 'reject' | 'ban' }) => userService.act(id, action),
    onSuccess: (_, variables) => {
      const msgs = { approve: 'تمت الموافقة', reject: 'تم الرفض', ban: 'تم حظر المستخدم' }
      toast(msgs[variables.action], 'success')
      qc.invalidateQueries({ queryKey: ['users'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الطلب', 'error'),
  })

  const onCreate = handleSubmit((values) => createMut.mutate(values))

  // Move the auth check AFTER all hooks
  if (user?.role !== 'ADMIN') return <Navigate to="/" replace />


  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">المستخدمون والمدربون</h1>
          <p className="text-sm text-muted-foreground">موافقة التسجيل الذاتي وإنشاء حسابات</p>
        </div>
        <Button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'إغلاق' : 'مستخدم جديد'}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader>
            <CardTitle>إنشاء مستخدم (نشط فوراً)</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onCreate}>
              <div className="space-y-2">
                <Label>الاسم</Label>
                <Input {...register('name')} />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>البريد</Label>
                <Input type="email" {...register('email')} />
              </div>
              <div className="space-y-2">
                <Label>كلمة المرور</Label>
                <Input type="password" {...register('password')} />
              </div>
              <div className="space-y-2">
                <Label>الدور</Label>
                <select className="flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm" {...register('role')}>
                  <option value="TRAINER">مدرب</option>
                  <option value="RECEPTION">استقبال</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>تخصص المدرب (إن وجد)</Label>
                <Input {...register('specialization')} />
              </div>
              <div className="md:col-span-2">
                <Button type="submit">إنشاء</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>كل الحسابات</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">الاسم</th>
                <th className="p-3 text-start">البريد</th>
                <th className="p-3 text-start">الدور</th>
                <th className="p-3 text-start">الحالة</th>
                <th className="p-3 text-start"></th>
              </tr>
            </thead>
            <tbody>
              {(q.data?.users ?? []).map((u) => (
                <tr key={u.id} className="border-t border-border">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3" dir="ltr">
                    {u.email}
                  </td>
                  <td className="p-3">{u.role}</td>
                  <td className="p-3">
                    <Badge variant={u.status === 'BANNED' ? 'destructive' : 'default'}>{u.status}</Badge>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {u.role === 'TRAINER' && u.status === 'PENDING' && (
                        <>
                          <Button 
                            type="button" 
                            size="sm" 
                            disabled={actMut.isPending}
                            onClick={() => actMut.mutate({ id: u.id, action: 'approve' })}
                          >
                            موافقة
                          </Button>
                          <Button 
                            type="button" 
                            size="sm" 
                            variant="destructive" 
                            disabled={actMut.isPending}
                            onClick={() => actMut.mutate({ id: u.id, action: 'reject' })}
                          >
                            رفض
                          </Button>
                        </>
                      )}
                      {u.status === 'ACTIVE' && u.id !== user?.id && (
                        <Button 
                          type="button" 
                          size="sm" 
                          variant="destructive" 
                          disabled={actMut.isPending}
                          onClick={() => actMut.mutate({ id: u.id, action: 'ban' })}
                        >
                          حظر
                        </Button>
                      )}
                    </div>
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

