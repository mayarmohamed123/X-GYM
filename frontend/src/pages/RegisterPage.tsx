import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { authService } from '@/services/authService'
import { registerSchema, type RegisterFormValues } from '@/lib/schemas/auth'

export function RegisterPage() {
  const toast = useToast()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) as Resolver<RegisterFormValues> })

  const regMut = useMutation({
    mutationFn: (values: RegisterFormValues) => authService.register(values),
    onSuccess: () => {
      toast('تم إرسال الطلب. انتظر موافقة المدير.', 'success')
      navigate('/login', { replace: true })
    },
    onError: (e) => {
      const msg = e instanceof ApiError ? e.message : 'تعذر التسجيل'
      toast(msg, 'error')
    },
  })

  const onSubmit = handleSubmit((values) => regMut.mutate(values))


  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md border-slate-200/60 shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="mb-2 text-3xl font-black tracking-tighter text-primary">X-GYM</div>
          <CardTitle className="text-xl font-bold">إنشاء حساب مدرب</CardTitle>
          <p className="text-sm text-slate-500">سجل بياناتك للانضمام إلى فريق عمل الجيم</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">الاسم الكامل</Label>
              <Input 
                id="name" 
                {...register('name')} 
                className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
                placeholder="أحمد محمد"
              />
              {errors.name && <p className="text-xs text-destructive font-bold">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">البريد الإلكتروني</Label>
              <Input 
                id="email" 
                type="email" 
                {...register('email')} 
                className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
                placeholder="mail@example.com"
              />
              {errors.email && <p className="text-xs text-destructive font-bold">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-slate-500">كلمة المرور</Label>
              <Input 
                id="password" 
                type="password" 
                {...register('password')} 
                className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-xs text-destructive font-bold">{errors.password.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="spec" className="text-xs font-bold uppercase tracking-wider text-slate-500">التخصص (اختياري)</Label>
              <Input 
                id="spec" 
                {...register('specialization')} 
                className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
                placeholder="مثال: كروس فيت، كمال أجسام"
              />
            </div>
            <Button 
              type="submit" 
              className="h-12 w-full rounded-xl bg-primary text-lg font-bold shadow-orange transition-all hover:shadow-orange-lg active:scale-[0.98]" 
              disabled={regMut.isPending}
            >
              {regMut.isPending ? 'جاري الإرسال…' : 'إرسال طلب الانضمام'}
            </Button>
            <div className="pt-2 text-center text-sm text-slate-500">
              لديك حساب بالفعل؟{' '}
              <Link className="font-bold text-primary hover:underline" to="/login">
                تسجيل الدخول
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>

  )
}
