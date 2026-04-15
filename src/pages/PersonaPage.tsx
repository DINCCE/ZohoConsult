import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Loader2, AlertCircle, Mail, Phone, Users, Calendar } from 'lucide-react'
import { getPersona } from '@/services/personas'
import type { Persona } from '@/types/persona'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { EstadoBadge } from '@/components/EstadoBadge'

function Campo({
  label,
  value,
  mono = false,
}: {
  label: string
  value: React.ReactNode
  mono?: boolean
}) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs font-medium uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
        {label}
      </p>
      <p className={`text-sm text-[hsl(var(--foreground))] ${mono ? 'font-mono' : ''}`}>
        {value ?? <span className="text-[hsl(var(--muted-foreground))]">—</span>}
      </p>
    </div>
  )
}

function formatFecha(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function PersonaPage() {
  const { id } = useParams<{ id: string }>()
  const [persona, setPersona] = useState<Persona | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!id) return
    setCargando(true)
    setError(false)
    getPersona(id)
      .then((data) => {
        setPersona(data)
        if (!data) setError(true)
      })
      .catch(() => setError(true))
      .finally(() => setCargando(false))
  }, [id])

  if (cargando) {
    return (
      <div className="flex items-center justify-center py-20 gap-2 text-[hsl(var(--muted-foreground))]">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="text-sm">Cargando ficha…</span>
      </div>
    )
  }

  if (error || !persona) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <AlertCircle className="h-10 w-10 text-[hsl(var(--destructive))]" />
        <div>
          <p className="font-medium text-[hsl(var(--foreground))]">Persona no encontrada</p>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            El registro con id <span className="font-mono">{id}</span> no existe.
          </p>
        </div>
        <Link
          to="/"
          className="text-sm text-[hsl(var(--primary))] hover:underline"
        >
          ← Volver a la búsqueda
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header de la ficha */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">
            {persona.nombres} {persona.apellidos}
          </h1>
          <p className="mt-0.5 text-sm text-[hsl(var(--muted-foreground))]">
            {persona.tipo_documento}{' '}
            <span className="font-mono">{persona.numero_documento}</span>
          </p>
        </div>
        <EstadoBadge estado={persona.estado} />
      </div>

      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3">
        {/* Identificación */}
        <Card className="md:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <span className="text-[hsl(var(--primary))]">◈</span>
              Identificación
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Campo label="Nombres" value={persona.nombres} />
            <Campo label="Apellidos" value={persona.apellidos} />
            <Separator />
            <Campo label="Tipo de documento" value={persona.tipo_documento} />
            <Campo
              label="Número de documento"
              value={persona.numero_documento}
              mono
            />
          </CardContent>
        </Card>

        {/* Membresía */}
        <Card className="md:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <span className="text-[hsl(var(--primary))]">◈</span>
              Membresía
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Campo
              label="Número de acción"
              value={persona.numero_accion}
              mono
            />
            <Campo label="Tipo de socio" value={persona.tipo_socio} />
            <Campo
              label="Estado"
              value={<EstadoBadge estado={persona.estado} />}
            />
            <Separator />
            <Campo
              label="Grupo familiar"
              value={persona.grupo_familiar}
            />
            <Campo
              label="Fecha de ingreso"
              value={
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
                  {formatFecha(persona.fecha_ingreso)}
                </span>
              }
            />
          </CardContent>
        </Card>

        {/* Contacto */}
        <Card className="md:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <span className="text-[hsl(var(--primary))]">◈</span>
              Contacto
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Campo
              label="Correo electrónico"
              value={
                <span className="flex items-center gap-1.5 break-all">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--muted-foreground))]" />
                  <a
                    href={`mailto:${persona.email}`}
                    className="text-[hsl(var(--primary))] hover:underline"
                  >
                    {persona.email}
                  </a>
                </span>
              }
            />
            <Campo
              label="Teléfono"
              value={
                <span className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
                  <a
                    href={`tel:${persona.telefono}`}
                    className="font-mono text-[hsl(var(--primary))] hover:underline"
                  >
                    {persona.telefono}
                  </a>
                </span>
              }
            />
            {persona.grupo_familiar && (
              <>
                <Separator />
                <Campo
                  label="Grupo familiar"
                  value={
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
                      {persona.grupo_familiar}
                    </span>
                  }
                />
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
