import { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { registrarEstudiante, EstudiantePayload } from '../api/estudianteApi'
import { validarCedula } from '../validation/cedula'
import './RegistroEstudiante.css'

type FormErrors = Partial<Record<keyof EstudiantePayload, string>>

const INITIAL_FORM: EstudiantePayload = {
  nombre: '', apellido: '', paisNacimiento: '', ciudadNacimiento: '',
  cedula: '', fechaNacimiento: '', direccion: '', telefono: ''
}

export default function RegistroEstudiante() {
  const [form, setForm] = useState<EstudiantePayload>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleDateChange = (date: Date | null) => {
    setForm(prev => ({
      ...prev,
      fechaNacimiento: date ? date.toISOString().split('T')[0] : ''
    }))
    setErrors(prev => ({ ...prev, fechaNacimiento: '' }))
  }

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    for (const [key, value] of Object.entries(form)) {
      if (!value) {
        newErrors[key as keyof EstudiantePayload] = 'Este campo es obligatorio'
      }
    }

    if (form.cedula) {
      if (form.cedula.length !== 10) {
        newErrors.cedula = 'La cédula debe tener 10 dígitos'
      } else if (!validarCedula(form.cedula)) {
        newErrors.cedula = 'La cédula ingresada no es válida'
      }
    }

    if (form.fechaNacimiento) {
      const fecha = new Date(form.fechaNacimiento + 'T00:00:00')
      const hoy = new Date()
      hoy.setHours(0, 0, 0, 0)
      if (fecha > hoy) {
        newErrors.fechaNacimiento = 'La fecha de nacimiento no puede ser una fecha futura'
      }
    }

    if (form.telefono && !/^\d{7,}$/.test(form.telefono)) {
      newErrors.telefono = 'Ingrese un número de teléfono válido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)

    if (!validate()) return

    setLoading(true)
    try {
      const res = await registrarEstudiante(form)
      if (res.status === 201) {
        setMessage({ type: 'success', text: 'Estudiante registrado correctamente' })
        setForm(INITIAL_FORM)
        setErrors({})
      } else if (res.status === 409) {
        const data = await res.json()
        setMessage({ type: 'error', text: data.message || 'Ya existe un estudiante registrado con ese número de documento' })
      } else {
        const data = await res.json()
        setMessage({ type: 'error', text: data.message || 'Error al registrar' })
      }
    } catch {
      setMessage({ type: 'error', text: 'No se pudo conectar con el servidor. Intente nuevamente.' })
    } finally {
      setLoading(false)
    }
  }

  const inputClass = (field: keyof EstudiantePayload) =>
    `epn-input ${errors[field] ? 'epn-input--error' : ''}`

  return (
    <form className="epn-form" onSubmit={handleSubmit} noValidate>
      {message && (
        <div className={`epn-message epn-message--${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" className={inputClass('nombre')} value={form.nombre} onChange={handleChange} />
        {errors.nombre && <span className="epn-error-text">{errors.nombre}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="apellido">Apellido</label>
        <input id="apellido" name="apellido" className={inputClass('apellido')} value={form.apellido} onChange={handleChange} />
        {errors.apellido && <span className="epn-error-text">{errors.apellido}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="paisNacimiento">País de nacimiento</label>
        <input id="paisNacimiento" name="paisNacimiento" className={inputClass('paisNacimiento')} value={form.paisNacimiento} onChange={handleChange} />
        {errors.paisNacimiento && <span className="epn-error-text">{errors.paisNacimiento}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="ciudadNacimiento">Ciudad de nacimiento</label>
        <input id="ciudadNacimiento" name="ciudadNacimiento" className={inputClass('ciudadNacimiento')} value={form.ciudadNacimiento} onChange={handleChange} />
        {errors.ciudadNacimiento && <span className="epn-error-text">{errors.ciudadNacimiento}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="cedula">Cédula</label>
        <input id="cedula" name="cedula" className={inputClass('cedula')} value={form.cedula} onChange={handleChange} />
        {errors.cedula && <span className="epn-error-text">{errors.cedula}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="fechaNacimiento">Fecha de nacimiento</label>
        <DatePicker
          id="fechaNacimiento"
          selected={form.fechaNacimiento ? new Date(form.fechaNacimiento + 'T00:00:00') : null}
          onChange={handleDateChange}
          className={inputClass('fechaNacimiento')}
          dateFormat="dd/MM/yyyy"
          placeholderText="dd/mm/aaaa"
          maxDate={new Date()}
        />
        {errors.fechaNacimiento && <span className="epn-error-text">{errors.fechaNacimiento}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="direccion">Dirección</label>
        <input id="direccion" name="direccion" className={inputClass('direccion')} value={form.direccion} onChange={handleChange} />
        {errors.direccion && <span className="epn-error-text">{errors.direccion}</span>}
      </div>

      <div className="epn-form__group">
        <label className="epn-form__label" htmlFor="telefono">Teléfono</label>
        <input id="telefono" name="telefono" className={inputClass('telefono')} value={form.telefono} onChange={handleChange} />
        {errors.telefono && <span className="epn-error-text">{errors.telefono}</span>}
      </div>

      <button type="submit" className="epn-btn epn-btn--primary" disabled={loading}>
        {loading ? 'Registrando...' : 'Registrar Estudiante'}
      </button>
    </form>
  )
}
