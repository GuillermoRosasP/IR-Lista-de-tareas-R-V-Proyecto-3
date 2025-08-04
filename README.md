# ⏱ Contador de Tareas con React, useEffect y useMemo

Este proyecto es una aplicación de React creada con Vite que permite llevar el seguimiento de tareas con duración en minutos. Usa los hooks `useState`, `useEffect` y `useMemo` para una experiencia eficiente y reactiva.

## 🚀 ¿Qué hace esta app?

- Puedes **agregar tareas** con nombre y duración en minutos.
- Cada tarea tiene un **temporizador individual** que puedes:
  - ✅ **Iniciar**: comienza la cuenta regresiva.
  - ⏸ **Pausar**: detiene el temporizador sin perder el tiempo restante.
  - 🗑 **Terminar**: elimina la tarea de la lista (también ocurre automáticamente cuando llega a 0).
- Muestra el **tiempo restante en formato mm:ss** junto al nombre de la tarea.
- Muestra un **total acumulado** de todos los minutos asignados a las tareas.
- El **título de la pestaña del navegador** se actualiza dinámicamente con el total de tiempo.
- El cálculo del total se optimiza con `useMemo` para evitar renderizados innecesarios.

## 🧪 Hooks utilizados

| Hook        | Uso                                                                 |
|-------------|----------------------------------------------------------------------|
| `useState`  | Para manejar tareas, inputs, temporizadores y estados de tareas     |
| `useEffect` | Para actualizar el título del navegador y manejar efectos temporales|
| `useMemo`   | Para optimizar el cálculo del tiempo total                          |


![Lista de tareas](https://i.postimg.cc/KYS170SC/Lista-de-tareas.png)

