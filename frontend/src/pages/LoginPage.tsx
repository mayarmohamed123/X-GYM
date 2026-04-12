import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/auth-context-core'
import { useToast } from '@/contexts/toast-context-core'
import { ApiError } from '@/lib/api'
import { authService } from '@/services/authService'
import { loginSchema, type LoginFormValues } from '@/lib/schemas/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function LoginPage() {
  const { setSession } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) as Resolver<LoginFormValues> })

  const loginMut = useMutation({
    mutationFn: (values: LoginFormValues) => authService.login(values),
    onSuccess: async (data) => {
      setSession(data.user, data.accessToken, data.refreshToken)
      toast('تم تسجيل الدخول بنجاح', 'success')
      navigate('/dashboard', { replace: true })
    },
    onError: (e) => {
      const msg = e instanceof ApiError ? e.message : 'تعذر تسجيل الدخول'
      toast(msg, 'error')
    },
  })

  const onSubmit = handleSubmit((values) => loginMut.mutate(values))


  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md border-slate-200/60 shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <Link to="/">
          <div className="mb-2 text-3xl font-black tracking-tighter text-primary">X-GYM</div>
          </Link>
          <CardTitle className="text-xl font-bold">تسجيل الدخول للنظام</CardTitle>
          <p className="text-sm text-slate-500">أدخل بياناتك للوصول إلى لوحة التحكم</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">البريد الإلكتروني</Label>
              <Input 
                id="email" 
                type="email" 
                autoComplete="email" 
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
                autoComplete="current-password" 
                {...register('password')} 
                className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-xs text-destructive font-bold">{errors.password.message}</p>}
            </div>
            <Button 
              type="submit" 
              className="h-12 w-full rounded-xl bg-primary text-lg font-bold shadow-orange transition-all hover:shadow-orange-lg active:scale-[0.98]" 
              disabled={loginMut.isPending}
            >
              {loginMut.isPending ? 'جاري الدخول…' : 'دخول النظام'}
            </Button>
            <div className="pt-2 text-center text-sm text-slate-500">
              مدرب جديد؟{' '}
              <Link className="font-bold text-primary hover:underline" to="/register">
                إنشاء حساب الآن
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>


  )
}
