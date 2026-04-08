import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, LayoutDashboard, Users, CreditCard, Wallet, ScanLine, BarChart3, UserCog, Dumbbell, Receipt } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context-core'
import type { Role } from '@/types/auth'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; roles: Role[] }

const nav: NavItem[] = [
  { to: '/', label: 'لوحة التحكم', icon: LayoutDashboard, roles: ['ADMIN', 'RECEPTION', 'TRAINER'] },
  { to: '/members', label: 'الأعضاء', icon: Users, roles: ['ADMIN', 'RECEPTION'] },
  { to: '/subscriptions', label: 'الاشتراكات', icon: CreditCard, roles: ['ADMIN', 'RECEPTION'] },
  { to: '/payments', label: 'المدفوعات', icon: Wallet, roles: ['ADMIN', 'RECEPTION'] },
  { to: '/attendance', label: 'الحضور', icon: ScanLine, roles: ['ADMIN', 'RECEPTION'] },
  { to: '/reports', label: 'التقارير', icon: BarChart3, roles: ['ADMIN', 'RECEPTION'] },
  { to: '/classes', label: 'الحصص', icon: Dumbbell, roles: ['ADMIN'] },
  { to: '/expenses', label: 'المصروفات', icon: Receipt, roles: ['ADMIN'] },
  { to: '/users', label: 'المستخدمون', icon: UserCog, roles: ['ADMIN'] },
]

function NavLinkItem({ item }: { item: NavItem }) {
  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200',
          isActive 
            ? 'bg-primary text-primary-foreground shadow-orange ring-1 ring-primary/20' 
            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
        )
      }
    >
      <item.icon className={cn("size-4.5 shrink-0", "transition-transform duration-200")} />
      {item.label}
    </NavLink>
  )
}

export function AppShell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const role = user?.role

  return (
    <div className="min-h-screen bg-background lg:flex">
      <aside className="no-print border-e border-border bg-slate-50 p-4 lg:w-60 lg:shrink-0">
        <div className="mb-8 flex items-center justify-between gap-2 px-2">
          <div className="text-2xl font-black tracking-tighter text-primary">X-GYM</div>
          <BadgeRole role={role} />
        </div>
        <nav className="flex flex-col gap-1.5">
          {nav
            .filter((i) => role && i.roles.includes(role))
            .map((item) => (
              <NavLinkItem key={item.to} item={item} />
            ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex items-center justify-between gap-4 border-b border-border bg-card px-6 py-4">
          <div className="min-w-0">
            <h2 className="text-lg font-bold">مرحباً بك، {user?.name}</h2>
            <p className="text-xs text-muted-foreground">أنت تسجل الدخول بصفتك {mapRole(role)}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="text-muted-foreground hover:text-destructive"
            onClick={() => {
              logout()
              navigate('/login', { replace: true })
            }}
          >
            <LogOut className="size-4" />
            خروج
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>

  )
}

function mapRole(role?: Role) {
  if (!role) return ''
  const map: Record<Role, string> = {
    ADMIN: 'مدير النظام',
    RECEPTION: 'موظف استقبال',
    TRAINER: 'مدرب معتمد',
  }
  return map[role]
}

function BadgeRole({ role }: { role?: Role }) {
  if (!role) return null
  return (
    <span className="rounded-full bg-slate-200/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
      {mapRole(role)}
    </span>
  )
}
