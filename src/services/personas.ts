import type { Persona } from '@/types/persona'
import { mockBuscarPersonas, mockGetPersona } from '@/mocks/personas'

/**
 * Busca personas por nombre, documento o número de acción.
 * Hoy usa mocks; cuando el backend esté listo, reemplazar el body
 * por una llamada fetch a /api/personas?q={q} — sin cambios en los componentes.
 */
export async function buscarPersonas(q: string): Promise<Persona[]> {
  return mockBuscarPersonas(q)
  // Ejemplo de llamada real:
  // const res = await fetch(`/api/personas?q=${encodeURIComponent(q)}`)
  // if (!res.ok) throw new Error('Error al buscar personas')
  // return res.json()
}

/**
 * Obtiene el detalle completo de una persona por su id.
 */
export async function getPersona(id: string): Promise<Persona | null> {
  return mockGetPersona(id)
  // Ejemplo de llamada real:
  // const res = await fetch(`/api/personas/${id}`)
  // if (res.status === 404) return null
  // if (!res.ok) throw new Error('Error al obtener la persona')
  // return res.json()
}
