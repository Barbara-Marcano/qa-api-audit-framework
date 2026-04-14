#  Test Cases: API Audit Framework

Este documento detalla los casos de prueba ejecutados para validar la integridad del recurso **Posts** y la correcta persistencia de logs en la base de datos de auditoría.

| ID | Caso de Prueba | Descripción | Método | Status Esperado | Resultado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Crear Nuevo Post | Enviar un JSON con `title`, `body` y `userId` para crear un recurso. | POST | 201 Created | **PASS** |
| **TC-02** | Consultar Post por ID | Recuperar la información del post con ID 1. | GET | 200 OK | **PASS** |
| **TC-03** | Actualizar Post | Modificar el título y contenido del post ID 1. | PUT | 200 OK | **PASS** |
| **TC-04** | Eliminar Post | Solicitar la baja del post con ID 1. | DELETE | 200 OK | **PASS** |
| **TC-05** | Error 404 (Inexistente) | Intentar consultar un post con un ID que no existe (999999). | GET | 404 Not Found | **PASS** |

---

## Detalles de Ejecución

### Precondiciones
1. El servidor **Bridge (Node.js)** debe estar corriendo en el puerto 3000.
2. La base de datos **PostgreSQL** debe tener la tabla `qa_audit_logs` creada y accesible.
3. Conexión estable a internet para alcanzar la API de JSONPlaceholder.

### Post-condiciones (Auditoría)
* Por cada caso de prueba ejecutado, se debe verificar que exista una nueva fila en la base de datos con:
    * El nombre exacto del **ID** del test.
    * El tiempo de respuesta capturado en milisegundos.
    * El estado final de la ejecución.

---

# Test Cases: API Audit Framework

Este documento detalla los casos de prueba ejecutados para validar la integridad del recurso **Posts** y la correcta persistencia de logs en la base de datos de auditoría.

| ID | Caso de Prueba | Descripción | Método | Status Esperado | Resultado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Crear Nuevo Post | Enviar un JSON con `title`, `body` y `userId` para crear un recurso. | POST | 201 Created | **PASS** |
| **TC-02** | Consultar Post por ID | Recuperar la información del post con ID 1. | GET | 200 OK | **PASS** |
| **TC-03** | Actualizar Post | Modificar el título y contenido del post ID 1. | PUT | 200 OK | **PASS** |
| **TC-04** | Eliminar Post | Solicitar la baja del post con ID 1. | DELETE | 200 OK | **PASS** |
| **TC-05** | Error 404 (Inexistente) | Intentar consultar un post con un ID que no existe (999999). | GET | 404 Not Found | **PASS** |

---

## Detalles de Ejecución

### Precondiciones
1. El servidor **Bridge (Node.js)** debe estar corriendo en el puerto 3000.
2. La base de datos **PostgreSQL** debe tener la tabla `qa_audit_logs` creada y accesible.
3. Conexión estable a internet para alcanzar la API de JSONPlaceholder.

### Post-condiciones (Auditoría)
* Por cada caso de prueba ejecutado, se debe verificar que exista una nueva fila en la base de datos con:
    * El nombre exacto del **ID** del test.
    * El tiempo de respuesta capturado en milisegundos.
    * El estado final de la ejecución.

---
