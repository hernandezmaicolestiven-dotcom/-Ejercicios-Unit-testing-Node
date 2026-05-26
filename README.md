# Ejercicios de Unit Testing - Node.js y Jest

Este repositorio contiene los ejercicios 1, 2 y 3 de testing con Node.js y Jest.

## Estructura del proyecto

```
ejercicios-testing/
├── src/
│   ├── numberUtils.js       # Ejercicio 1: factorial, isPrime, clamp
│   ├── stringProcessor.js   # Ejercicio 2: maskEmail, reverseWords, extractHashtags
│   └── taskManager.js       # Ejercicio 3: Clase TaskManager
├── __tests__/
│   ├── numberUtils.test.js
│   ├── stringProcessor.test.js
│   └── taskManager.test.js
├── package.json
├── .gitignore
└── README.md
```

## Instalación

```bash
npm install
```

## Ejecutar los tests

```bash
# Ejecutar todos los tests una vez
npm test

# Ejecutar en modo watch (re-ejecuta al guardar)
npm run test:watch
```

## Ejercicios implementados

### Ejercicio 1 - NumberUtils
- `factorial(n)`: Calcula el factorial de un número
- `isPrime(n)`: Verifica si un número es primo
- `clamp(value, min, max)`: Limita un valor entre un mínimo y máximo

### Ejercicio 2 - StringProcessor
- `maskEmail(email)`: Oculta el usuario del email
- `reverseWords(sentence)`: Invierte el orden de las palabras
- `extractHashtags(text)`: Extrae hashtags de un texto

### Ejercicio 3 - TaskManager
Clase para gestionar tareas con los siguientes métodos:
- `addTask(title)`: Agrega una nueva tarea
- `completeTask(id)`: Marca una tarea como completada
- `removeTask(id)`: Elimina una tarea
- `getPending()`: Obtiene tareas pendientes
- `getCompleted()`: Obtiene tareas completadas
- `getAll()`: Obtiene todas las tareas

## Tecnologías utilizadas

- Node.js
- Jest (framework de testing)
