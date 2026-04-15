export type TipoDocumento = 'CC' | 'CE' | 'PAS' | 'NIT'
export type TipoSocio = 'Titular' | 'Familiar' | 'Corporativo'
export type EstadoSocio = 'Activo' | 'Inactivo' | 'Suspendido' | 'En mora'

export interface Persona {
  id: string
  nombres: string
  apellidos: string
  tipo_documento: TipoDocumento
  numero_documento: string
  email: string
  telefono: string
  numero_accion: string
  tipo_socio: TipoSocio
  estado: EstadoSocio
  grupo_familiar?: string
  fecha_ingreso: string // ISO date
}
