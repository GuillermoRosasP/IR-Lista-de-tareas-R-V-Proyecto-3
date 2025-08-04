// Importamos los hooks necesarios
import React, { useState, useEffect, useMemo } from 'react';
import './App.css'; // Estilos generales

function App() {
  // Lista de tareas completas
  const [tareas, setTareas] = useState([]);
  // Inputs del formulario
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [duracion, setDuracion] = useState('');

  // useMemo para optimizar el cálculo del tiempo total
  const calcularTiempoTotal = useMemo(() => {
    return tareas.reduce((total, tarea) => total + tarea.duracion, 0);
  }, [tareas]);

  // useEffect para actualizar el título del navegador
  useEffect(() => {
    document.title = `Total: ${calcularTiempoTotal} minutos`;
  }, [calcularTiempoTotal]);

  // Función para agregar una nueva tarea
  const agregarTarea = () => {
    if (nuevaTarea && duracion) {
      const nueva = {
        id: Date.now(), // ID única
        nombre: nuevaTarea,
        duracion: parseInt(duracion),
        tiempoRestante: parseInt(duracion) * 60, // en segundos
        estado: 'pendiente', // puede ser: pendiente, corriendo, pausada, terminada
        temporizador: null, // se guardará el ID del intervalo
      };
      setTareas([...tareas, nueva]);
      setNuevaTarea('');
      setDuracion('');
    }
  };

  // Función para iniciar el temporizador de una tarea
  const iniciarTarea = (id) => {
    setTareas(prevTareas =>
      prevTareas.map(tarea => {
        if (tarea.id === id && tarea.estado !== 'corriendo') {
          const timer = setInterval(() => {
            setTareas(current =>
              current.map(t => {
                if (t.id === id && t.estado === 'corriendo') {
                  const nuevoTiempo = t.tiempoRestante - 1;
                  if (nuevoTiempo <= 0) {
                    clearInterval(t.temporizador);
                    return { ...t, tiempoRestante: 0, estado: 'terminada', temporizador: null };
                  }
                  return { ...t, tiempoRestante: nuevoTiempo };
                }
                return t;
              })
            );
          }, 1000);

          return { ...tarea, estado: 'corriendo', temporizador: timer };
        }
        return tarea;
      })
    );
  };

  // Función para pausar una tarea
  const pausarTarea = (id) => {
    setTareas(prevTareas =>
      prevTareas.map(tarea => {
        if (tarea.id === id && tarea.estado === 'corriendo') {
          clearInterval(tarea.temporizador);
          return { ...tarea, estado: 'pausada', temporizador: null };
        }
        return tarea;
      })
    );
  };

  // Función para terminar (eliminar) una tarea
  const terminarTarea = (id) => {
    setTareas(prevTareas => {
      const tareaAEliminar = prevTareas.find(t => t.id === id);
      if (tareaAEliminar?.temporizador) clearInterval(tareaAEliminar.temporizador);
      return prevTareas.filter(t => t.id !== id);
    });
  };

  // Función para formatear el tiempo restante en mm:ss
  const formatoTiempo = (segundos) => {
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    return `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container">
      <h1>⏱ Contador de Tareas</h1>

      <div className="formulario">
        <input
          type="text"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Nombre de la tarea"
        />
        <input
          type="number"
          value={duracion}
          onChange={(e) => setDuracion(e.target.value)}
          placeholder="Duración (min)"
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      <h2>📋 Lista de Tareas</h2>
      <ul className="lista">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="tarea">
            <div>
              <strong>{tarea.nombre}</strong> —{' '}
              <span className="tiempo">
                {formatoTiempo(tarea.tiempoRestante)} min
              </span>
            </div>

            <div className="botones">
              {tarea.estado !== 'corriendo' && (
                <button onClick={() => iniciarTarea(tarea.id)}>Iniciar</button>
              )}
              {tarea.estado === 'corriendo' && (
                <button onClick={() => pausarTarea(tarea.id)}>Pausar</button>
              )}
              <button onClick={() => terminarTarea(tarea.id)}>Terminar</button>
            </div>
          </li>
        ))}
      </ul>

      <h3>🧮 Tiempo total: {calcularTiempoTotal} minutos</h3>
    </div>
  );
}

export default App;
