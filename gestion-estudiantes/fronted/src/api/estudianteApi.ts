export interface EstudiantePayload {
  nombre: string
  apellido: string
  paisNacimiento: string
  ciudadNacimiento: string
  cedula: string
  fechaNacimiento: string
  direccion: string
  telefono: string
}

export async function registrarEstudiante(data: EstudiantePayload): Promise<Response> {
  return fetch('/api/estudiantes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}
