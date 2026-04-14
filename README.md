# API Audit Automation Framework

Sistema de automatización de pruebas para APIs REST que registra logs de ejecución en tiempo real en una base de datos **PostgreSQL**.

## Descripción
Este proyecto utiliza **Postman** para ejecutar una suite de pruebas CRUD sobre una API pública, enviando cada resultado a un bridge desarrollado en **Node.js** que persiste la información para auditoría técnica.

## Tecnologías
* **Testing:** Postman
* **Runtime:** Node.js (Express)
* **Database:** PostgreSQL
* **Doc:** Markdown

## Estructura
* `/docs`: Contiene el [Test Plan](./docs/Test_Plan.md) y los [Test Cases](./docs/Test_Cases.md).
* `/postman`: Colección de pruebas para importar.
* `bridge.js`: Servidor de integración.

## Instalación Rápida
1. Clona el repo.
2. Ejecuta `npm install`.
3. Inicia el servidor con `node bridge.js`.
4. Importa la colección en Postman y corre los tests.

## Evidencia de Ejecución

### Resultados en Postman
![Postman Runner](./assets/postman_results.png)

### Registro en Base de Datos
![PostgreSQL Audit](./assets/database_evidence.png)

---
