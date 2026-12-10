import { useState } from 'react';

const API_URL = '/api/search?country=Peru';
function App() {
  const [universidades, setUniversidades] = useState([]); // todas las universidades
  const [busqueda, setBusqueda] = useState('');           // texto del input
  const [cargando, setCargando] = useState(false);        // estado de carga
  const [error, setError] = useState(null);               // mensaje de error
  const [consultado, setConsultado] = useState(false);    

  // Función que consulta la API
  const buscarUniversidades = async () => {
    setCargando(true);
    setError(null);
    setConsultado(true);

    try {
      const respuesta = await fetch(API_URL);

      // Verificar que la respuesta HTTP sea exitosa
      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      const datos = await respuesta.json();
      setUniversidades(datos);
    } catch (err) {
      console.error('Error al consultar la API:', err);
      setError('No se pudieron cargar las universidades. Intenta nuevamente.');
      setUniversidades([]);
    } finally {
      setCargando(false);
    }
  };

  // Filtrado en el cliente 
  const universidadesFiltradas = universidades.filter((u) =>
    u.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">

          {/* Encabezado */}
          <div className="text-center mb-4">
            <h1 className="h3 fw-bold"> Buscador de Universidades del Perú</h1>
            <p className="text-muted">
              Consulta la API de Hipolabs y filtra sin recargar la página
            </p>
          </div>

          {/* Barra de búsqueda + botón */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar universidad..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
                <button
                  className="btn btn-primary"
                  onClick={buscarUniversidades}
                  disabled={cargando}
                >
                  {cargando ? 'Cargando...' : 'Buscar'}
                </button>
              </div>
              <small className="text-muted d-block mt-2">
                Presiona "Buscar" la primera vez para cargar los datos de la API.
              </small>
            </div>
          </div>

          {/* Estado: Cargando */}
          {cargando && (
            <div className="alert alert-info d-flex align-items-center" role="alert">
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Cargando universidades...
            </div>
          )}

          {/* Estado: Error */}
          {error && (
            <div className="alert alert-danger" role="alert">
               {error}
            </div>
          )}

          {/* Estado: sin resultados */}
          {!cargando && !error && consultado && universidadesFiltradas.length === 0 && (
            <div className="alert alert-warning" role="alert">
              🔍 No se encontraron universidades con ese criterio.
            </div>
          )}

          {/* Lista de universidades */}
          {!cargando && !error && universidadesFiltradas.length > 0 && (
            <div className="card shadow-sm">
              <div className="card-body p-0">
                <ul className="list-group list-group-flush">
                  {universidadesFiltradas.map((universidad) => (
                    <li
                      key={universidad.domains[0] || universidad.name}
                      className="list-group-item d-flex justify-content-between align-items-start"
                    >
                      <div className="me-2">
                        <div className="fw-semibold">{universidad.name}</div>
                        <small className="text-muted">
                          {universidad.country} · {universidad.alpha_two_code}
                        </small>
                      </div>
                      <a
                        href={universidad.web_pages[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-primary flex-shrink-0"
                      >
                        Visitar
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-footer text-muted text-center small">
                Mostrando {universidadesFiltradas.length} de {universidades.length} universidades
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;