
# Language API - Backend REST con Node.js, MySQL y Swagger

![Node](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express.js-Backend-blue)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange)
![Swagger](https://img.shields.io/badge/Swagger-API--Docs-brightgreen)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

API RESTful desarrollada con **Node.js + Express + MySQL**, diseñada bajo una arquitectura profesional por capas (Controller, Service, Repository) que garantiza escalabilidad, mantenibilidad y separación de responsabilidades.

El proyecto implementa buenas prácticas de desarrollo backend moderno, incluyendo el uso de pool de conexiones con **MySQL**, manejo estructurado de errores y una organización clara del código. Además, integra documentación interactiva con **Swagger**, permitiendo probar y explorar los endpoints directamente desde el navegador sin necesidad de herramientas externas. Está pensada como una base sólida para construir aplicaciones backend robustas, listas para entornos reales y fáciles de extender con nuevas funcionalidades como autenticación, validaciones avanzadas o despliegue en la nube

---

## Preview del Proyecto

### 🔹 Swagger UI

> Documentación interactiva de la API

![alt text](./src/public/images/image.png)

Accede en:  
```
[http://localhost:4000/api/docs](http://localhost:4000/api/docs)
````

---

## Descripción

Este proyecto permite gestionar lenguajes de programación mediante operaciones CRUD:

- Crear lenguajes
- Consultar todos los lenguajes
- Consultar por ID
- Actualizar información
- Eliminar registros

---

## Arquitectura del Proyecto

```bash
Controller → Service → Repository → Database
````

---

## Diagrama General del Flujo

```mermaid
flowchart TD
    A[Cliente / Frontend] --> B[Routes]
    B --> C[Controller]
    C --> D[Service]
    D --> E[Repository]
    E --> F[Database Pool]
    F --> G[(MySQL Database)]

    G --> F
    F --> E
    E --> D
    D --> C
    C --> A
```

---

## Arquitectura por Capas

```mermaid
flowchart TB
    subgraph Controller
        C1[HTTP Requests]
        C2[Responses JSON]
    end

    subgraph Service
        S1[Business Logic]
        S2[Validations]
        S3[Error Handling]
    end

    subgraph Repository
        R1[SQL Queries]
        R2[Data Access]
    end

    subgraph Database
        D1[Connection Pool]
        D2[MySQL]
    end

    C1 --> S1
    S1 --> R1
    R1 --> D1
    D1 --> D2
```

---

## Flujo de una petición

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant Service
    participant Repository
    participant DB

    Client->>Controller: HTTP Request
    Controller->>Service: call service
    Service->>Repository: query data
    Repository->>DB: SQL Query
    DB-->>Repository: result
    Repository-->>Service: data
    Service-->>Controller: response
    Controller-->>Client: JSON
```

---

## Estructura del Proyecto

```bash
src/
├── controllers/
├── services/
├── repositories/
├── database/
├── routes/
├── app.js
├── server.js
├── config.js
```

---

## Tecnologías

* Node.js
* Express
* MySQL (mysql2)
* Swagger
* dotenv

---

## Instalación

```bash
git clone https://github.com/tu-usuario/language-api.git
cd language-api
npm install
```

---

## Variables de entorno

```bash
cp .env.example .env
```

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=languages_db
DB_PORT=3306
```

---

## Ejecutar proyecto

```bash
npm run dev
```

---

## Swagger Docs

```
http://localhost:4000/api/docs
```

---

## Endpoints

| Método | Endpoint           | Descripción    |
| ------ | ------------------ | -------------- |
| GET    | /api/languages     | Obtener todos  |
| GET    | /api/languages/:id | Obtener por ID |
| POST   | /api/languages     | Crear          |
| PUT    | /api/languages/:id | Actualizar     |
| DELETE | /api/languages/:id | Eliminar       |

---

## Deploy

Puedes desplegar este proyecto fácilmente en:

### 🔹 Render

1. Crear cuenta en [https://render.com](https://render.com)
2. Crear nuevo **Web Service**
3. Conectar tu repositorio
4. Configurar variables de entorno
5. Deploy automático 

---

### 🔹 Railway

1. Ir a [https://railway.app](https://railway.app)
2. Crear proyecto nuevo
3. Conectar GitHub
4. Configurar variables `.env`
5. Deploy listo

---

## Manejo de errores

* 400 → Bad Request
* 404 → Not Found
* 500 → Server Error

---

## Características

* Arquitectura profesional por capas
* Pool de conexiones MySQL
* Código limpio
* Swagger integrado
* Escalable

---

## Mejoras futuras

* JWT Auth
* Middleware global
* Validación con Zod
* Testing
* CI/CD

---

## Autores

* Luis Alejandro Londoño Valle
* Juan Esteban Izasa Gómez
* Yeison Alejandro Zapata Gómez
* Fabian Hernandez

---

## Contribuciones

Fork → Cambios → Pull Request 

---

## Licencia

MIT License
