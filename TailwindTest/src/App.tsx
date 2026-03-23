import Form from './form'
import './index.css'

function App() {
  return (
    <div className="min-h-screen flex">

      {/* IZQUIERDA - Imagen */}
      <div className="hidden md:block md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Login"
          className="w-full h-full object-cover"
        />
      </div>

      {/* DERECHA - Formulario */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        
        <div className="w-full max-w-md">
          
          <h1 className="text-3xl font-bold mb-6 text-center flex items-center justify-center">
            Iniciar sesión
          </h1>

          <Form />

        </div>

      </div>

    </div>
  )
}

export default App