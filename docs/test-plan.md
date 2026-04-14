# 📑 Test Plan: API Audit Framework (CRUD)

## 1. Introducción
Este documento define la estrategia de pruebas para la gestión de publicaciones (Posts) a través de una API REST, integrando la validación de respuestas con un sistema de auditoría automática en base de datos PostgreSQL.

## 2. Alcance (Scope)

### Pruebas Funcionales (Automation):
* **Ciclo de vida completo:** Operaciones POST, GET, PUT y DELETE sobre el recurso.
* **Validación de respuestas:** Verificación de Status Codes (200, 201) y estructura de datos.
* **Negative Testing:** Validación de manejo de errores (Status 404) ante recursos inexistentes.
* **Auditoría:** Registro automático de logs de ejecución (tiempo de respuesta, estado y resultado) en PostgreSQL.

### Fuera de Alcance (Out of Scope):
* Validación de autenticación y autorización (Tokens/OAuth).
* Pruebas de performance o carga masiva.
* Pruebas de interfaz de usuario (UI).

## 3. Estrategia de Pruebas
* **Nivel de Prueba:** Integration Testing (API-to-Database).
* **Tipos de Prueba:** Smoke Testing y Pruebas Funcionales.
* **Diseño de Casos:** Basado en la especificación de métodos HTTP y lógica de negocio CRUD.

## 4. Herramientas y Entorno
* **Cliente de API:** Postman.
* **Middleware (Bridge):** Node.js + Express (Servidor local puerto 3000).
* **Base de Datos:** PostgreSQL 18.
* **Entorno:** Localhost (Ambiente de pruebas).

## 5. Criterios de Aceptación
* El 100% de los casos de prueba CRUD deben ejecutarse sin errores de conexión.
* Cada ejecución debe generar un registro único en la tabla `qa_audit_logs`.
* Los tiempos de respuesta registrados deben coincidir con los entregados por la API.

## 6. Bugs Detectados
* No se detectaron fallos críticos o bloqueantes durante la ejecución de la suite.

## 7. Resultados (Ejecución Final)
| Total Tests | Passed | Failed | Pass Rate |
| :--- | :--- | :--- | :--- |
| 5 | 5 | 0 | 100% |

---
