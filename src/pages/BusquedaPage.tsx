import { useState, useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search, Loader2, UserX } from 'lucide-react'
import { buscarPersonas } from '@/services/personas'
import type { Persona } from '@/types/persona'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { EstadoBadge } from '@/components/EstadoBadge'

export function BusquedaPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const initialQuery = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(initialQuery)
  const [resultados, setResultados] = useState<Persona[]>([])
  const [buscando, setBuscando] = useState(false)
  const [hasBuscado, setHasBuscado] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-search if there's a query param on mount
  useEffect(() => {
    if (initialQuery.trim()) {
      ejecutarBusqueda(initialQuery)
    }
    inputRef.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function ejecutarBusqueda(q: string) {
    if (!q.trim()) return
    setBuscando(true)
    setHasBuscado(true)
    setSearchParams({ q: q.trim() }, { replace: true })
    try {
      const res = await buscarPersonas(q.trim())
      setResultados(res)
    } finally {
      setBuscando(false)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    ejecutarBusqueda(query)
  }

  return (
    <div className="space-y-6">
      {/* Hero / Search area */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">
          Consulta de socios
        </h1>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Busca por nombre, número de documento o número de acción.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 max-w-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nombre, documento, N° acción…"
            className="pl-9"
          />
        </div>
        <Button type="submit" disabled={buscando || !query.trim()}>
          {buscando ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Buscar'}
        </Button>
      </form>

      {/* Results */}
      {buscando && (
        <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
          <Loader2 className="h-4 w-4 animate-spin" />
          Buscando…
        </div>
      )}

      {!buscando && hasBuscado && resultados.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <UserX className="h-10 w-10 text-[hsl(var(--muted-foreground))]" />
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            No se encontraron resultados para{' '}
            <span className="font-medium text-[hsl(var(--foreground))]">"{query}"</span>.
          </p>
        </div>
      )}

      {!buscando && resultados.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            {resultados.length} resultado{resultados.length !== 1 ? 's' : ''} encontrado
            {resultados.length !== 1 ? 's' : ''}
          </p>

          <div className="overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))]/40">
                  <th className="px-4 py-3 text-left font-medium text-[hsl(var(--muted-foreground))]">
                    Nombre
                  </th>
                  <th className="hidden px-4 py-3 text-left font-medium text-[hsl(var(--muted-foreground))] sm:table-cell">
                    Documento
                  </th>
                  <th className="hidden px-4 py-3 text-left font-medium text-[hsl(var(--muted-foreground))] md:table-cell">
                    N° Acción
                  </th>
                  <th className="hidden px-4 py-3 text-left font-medium text-[hsl(var(--muted-foreground))] md:table-cell">
                    Tipo
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-[hsl(var(--muted-foreground))]">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody>
                {resultados.map((persona, idx) => (
                  <tr
                    key={persona.id}
                    onClick={() => navigate(`/personas/${persona.id}`)}
                    className={`cursor-pointer transition-colors hover:bg-[hsl(var(--muted))]/30 ${
                      idx !== resultados.length - 1
                        ? 'border-b border-[hsl(var(--border))]'
                        : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-[hsl(var(--foreground))]">
                        {persona.nombres} {persona.apellidos}
                      </div>
                      {persona.grupo_familiar && (
                        <div className="text-xs text-[hsl(var(--muted-foreground))]">
                          {persona.grupo_familiar}
                        </div>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 text-[hsl(var(--muted-foreground))] sm:table-cell">
                      <span className="font-mono text-xs">
                        {persona.tipo_documento} {persona.numero_documento}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 font-mono text-xs text-[hsl(var(--muted-foreground))] md:table-cell">
                      {persona.numero_accion}
                    </td>
                    <td className="hidden px-4 py-3 text-[hsl(var(--muted-foreground))] md:table-cell">
                      {persona.tipo_socio}
                    </td>
                    <td className="px-4 py-3">
                      <EstadoBadge estado={persona.estado} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!hasBuscado && (
        <div className="pt-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
          Ingresa un término de búsqueda para comenzar.
        </div>
      )}
    </div>
  )
}
