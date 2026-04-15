import type { Persona } from '@/types/persona'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const PERSONAS_MOCK: Persona[] = [
  {
    id: '001',
    nombres: 'Carlos Andrés',
    apellidos: 'Mendoza Restrepo',
    tipo_documento: 'CC',
    numero_documento: '79854321',
    email: 'c.mendoza@correo.com',
    telefono: '3104567890',
    numero_accion: 'A-1042',
    tipo_socio: 'Titular',
    estado: 'Activo',
    grupo_familiar: 'Familia Mendoza',
    fecha_ingreso: '2015-03-12',
  },
  {
    id: '002',
    nombres: 'Lucía Fernanda',
    apellidos: 'Mendoza Torres',
    tipo_documento: 'CC',
    numero_documento: '52763419',
    email: 'l.mendoza@correo.com',
    telefono: '3214567890',
    numero_accion: 'A-1042',
    tipo_socio: 'Familiar',
    estado: 'Activo',
    grupo_familiar: 'Familia Mendoza',
    fecha_ingreso: '2015-03-12',
  },
  {
    id: '003',
    nombres: 'Roberto',
    apellidos: 'Salcedo Vargas',
    tipo_documento: 'CC',
    numero_documento: '11234567',
    email: 'rsalcedo@empresa.com',
    telefono: '3001234567',
    numero_accion: 'B-0312',
    tipo_socio: 'Titular',
    estado: 'En mora',
    grupo_familiar: undefined,
    fecha_ingreso: '2019-07-01',
  },
  {
    id: '004',
    nombres: 'Patricia Elena',
    apellidos: 'Gómez Herrera',
    tipo_documento: 'CC',
    numero_documento: '43987654',
    email: 'pgomez@mail.com',
    telefono: '3153219876',
    numero_accion: 'C-0058',
    tipo_socio: 'Titular',
    estado: 'Suspendido',
    grupo_familiar: 'Familia Gómez',
    fecha_ingreso: '2011-11-20',
  },
  {
    id: '005',
    nombres: 'Inversiones',
    apellidos: 'Del Norte S.A.S.',
    tipo_documento: 'NIT',
    numero_documento: '900123456',
    email: 'contacto@invnorte.com',
    telefono: '6014001122',
    numero_accion: 'C-0201',
    tipo_socio: 'Corporativo',
    estado: 'Activo',
    grupo_familiar: undefined,
    fecha_ingreso: '2020-01-15',
  },
  {
    id: '006',
    nombres: 'Juan Pablo',
    apellidos: 'Cifuentes Moreno',
    tipo_documento: 'CC',
    numero_documento: '80412365',
    email: 'jcifuentes@mail.com',
    telefono: '3187654321',
    numero_accion: 'A-0789',
    tipo_socio: 'Titular',
    estado: 'Inactivo',
    grupo_familiar: undefined,
    fecha_ingreso: '2008-06-30',
  },
  {
    id: '007',
    nombres: 'Valentina',
    apellidos: 'Cifuentes Ruiz',
    tipo_documento: 'CC',
    numero_documento: '1075843210',
    email: 'vcifuentes@mail.com',
    telefono: '3167654321',
    numero_accion: 'A-0789',
    tipo_socio: 'Familiar',
    estado: 'Inactivo',
    grupo_familiar: 'Familia Cifuentes',
    fecha_ingreso: '2010-02-14',
  },
  {
    id: '008',
    nombres: 'María Camila',
    apellidos: 'Pedraza Gutiérrez',
    tipo_documento: 'CC',
    numero_documento: '55678901',
    email: 'mpedraza@correo.com',
    telefono: '3222109876',
    numero_accion: 'B-0554',
    tipo_socio: 'Titular',
    estado: 'Activo',
    grupo_familiar: 'Familia Pedraza',
    fecha_ingreso: '2022-09-05',
  },
]

export async function mockBuscarPersonas(q: string): Promise<Persona[]> {
  await sleep(400)
  if (!q.trim()) return []
  const query = q.trim().toLowerCase()
  return PERSONAS_MOCK.filter(
    (p) =>
      p.nombres.toLowerCase().includes(query) ||
      p.apellidos.toLowerCase().includes(query) ||
      p.numero_documento.includes(query) ||
      p.numero_accion.toLowerCase().includes(query) ||
      `${p.nombres} ${p.apellidos}`.toLowerCase().includes(query),
  )
}

export async function mockGetPersona(id: string): Promise<Persona | null> {
  await sleep(400)
  return PERSONAS_MOCK.find((p) => p.id === id) ?? null
}
