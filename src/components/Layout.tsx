import { Link, useLocation } from 'react-router-dom'
import { Users } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      {/* Header */}
      <header className="border-b border-[hsl(var(--border))] bg-white shadow-sm">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center gap-3">
            <div className="flex items-center gap-2 text-[hsl(var(--primary))]">
              <Users className="h-6 w-6" />
              <Link
                to="/"
                className={cn(
                  'text-base font-semibold tracking-tight hover:opacity-80 transition-opacity',
                  'text-[hsl(var(--primary))]',
                )}
              >
                CCE Personas
              </Link>
            </div>
            <span className="ml-1 rounded bg-[hsl(var(--muted))] px-1.5 py-0.5 text-xs font-medium text-[hsl(var(--muted-foreground))]">
              Consulta de socios
            </span>
            {pathname !== '/' && (
              <nav className="ml-auto">
                <Link
                  to="/"
                  className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                >
                  ← Búsqueda
                </Link>
              </nav>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}
