import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { memberService } from '@/services/memberService'
import { memberSchema, type MemberFormValues } from '@/lib/schemas/member'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

export function MembersPage() {
  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const qc = useQueryClient()
  const toast = useToast()

  const q = useQuery({
    queryKey: ['members', page, search],
    queryFn: () => memberService.list(page, 15, search),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MemberFormValues>({ resolver: zodResolver(memberSchema) as Resolver<MemberFormValues> })

  const createMut = useMutation({
    mutationFn: (values: MemberFormValues) => memberService.create(values),
    onSuccess: async () => {
      toast('تم إنشاء العضو بنجاح', 'success')
      reset()
      setOpen(false)
      await qc.invalidateQueries({ queryKey: ['members'] })
    },
    onError: (e) => toast(e instanceof ApiError ? e.message : 'فشل الحفظ', 'error'),
  })

  const onCreate = handleSubmit((values) => createMut.mutate(values))

  if (user?.role !== 'ADMIN' && user?.role !== 'RECEPTION') return <Navigate to="/" replace />


  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">الأعضاء</h1>
          <p className="text-sm text-muted-foreground">إدارة بيانات العملاء</p>
        </div>
        <Button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'إغلاق النموذج' : 'عضو جديد'}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader>
            <CardTitle>إضافة عضو</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onCreate}>
              <div className="space-y-2 md:col-span-2">
                <Label>الاسم الكامل</Label>
                <Input {...register('fullName')} />
                {errors.fullName && <p className="text-xs text-destructive">{errors.fullName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>الهاتف (فريد)</Label>
                <Input {...register('phone')} />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>البريد</Label>
                <Input type="email" {...register('email')} />
              </div>
              <div className="space-y-2">
                <Label>العمر</Label>
                <Input type="number" {...register('age')} />
              </div>
              <div className="space-y-2">
                <Label>الجنس</Label>
                <Input {...register('gender')} placeholder="male / female" />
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
        <CardHeader className="flex flex-col gap-3 border-b sm:flex-row sm:items-end sm:justify-between">
          <CardTitle>القائمة</CardTitle>
          <div className="flex gap-2">
            <Input
              placeholder="بحث بالاسم أو الهاتف…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              className="max-w-xs"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {q.isLoading && (
            <div className="space-y-2 p-4">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
          )}
          {q.data && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="p-3 text-start font-medium">الاسم</th>
                    <th className="p-3 text-start font-medium">الهاتف</th>
                    <th className="p-3 text-start font-medium">الحالة</th>
                    <th className="p-3 text-start font-medium"></th>
                  </tr>
                </thead>
                <tbody>
                  {q.data.members.map((m) => (
                    <tr key={m.id} className="border-t border-border">
                      <td className="p-3">{m.fullName}</td>
                      <td className="p-3" dir="ltr">
                        {m.phone}
                      </td>
                      <td className="p-3">
                        <Badge variant="secondary">{m.status}</Badge>
                      </td>
                      <td className="p-3">
                        <Link
                          to={`/members/${m.id}`}
                          className="inline-flex h-8 items-center rounded-md px-3 text-sm text-primary hover:bg-muted"
                        >
                          تفاصيل
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {q.data && q.data.total > q.data.pageSize && (
            <div className="flex items-center justify-between border-t border-border p-3">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                السابق
              </Button>
              <span className="text-xs text-muted-foreground">
                صفحة {page} — إجمالي {q.data.total}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page * q.data.pageSize >= q.data.total}
                onClick={() => setPage((p) => p + 1)}
              >
                التالي
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

