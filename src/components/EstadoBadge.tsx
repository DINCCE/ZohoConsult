import type { EstadoSocio } from '@/types/persona'
import { Badge } from '@/components/ui/badge'

interface EstadoBadgeProps {
  estado: EstadoSocio
}

const variantMap: Record<EstadoSocio, 'success' | 'danger' | 'warning' | 'muted'> = {
  Activo: 'success',
  Inactivo: 'muted',
  Suspendido: 'danger',
  'En mora': 'warning',
}

export function EstadoBadge({ estado }: EstadoBadgeProps) {
  return <Badge variant={variantMap[estado]}>{estado}</Badge>
}
