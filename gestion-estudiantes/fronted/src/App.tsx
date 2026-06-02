import RegistroEstudiante from './components/RegistroEstudiante'

export default function App() {
  return (
    <>
      <header className="epn-header">
        <h1>EPN · <span>Gestión de Estudiantes</span></h1>
      </header>
      <main className="epn-layout">
        <div className="epn-card">
          <h2 className="epn-card__title">Registrar Estudiante</h2>
          <RegistroEstudiante />
        </div>
        <div className="epn-card">
          <h2 className="epn-card__title">Información</h2>
          <p>Complete el formulario para registrar un nuevo estudiante en el sistema.</p>
        </div>
      </main>
    </>
  )
}
