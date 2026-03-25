// Import de librerias como express, morgan y swagger, ademas de las rutas
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import express from 'express';
import morgan from 'morgan';
//Rutas
import languageRoutes from './routes/language.routes.js';


//Documentacion de la API - Configuracion de swagger
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "REST API Lenguajes de Programacion",
            version: "1.0.0",
            description: "REST API de Node.js, el framework web de express y el sistema gestor de base de datos de MySQL"
        },
        servers: [
            {
                url: "http://localhost:4000"
            }
        ],
        tags: [
            {
                name: "Lenguajes de Programacion",
                description: "Operaciones relacionadas con lenguajes de programacion"
            }
        ]
    },
    apis: ["./src/routes/*.js"], // Aquí se pone la ruta donde estan los comentarios (routes)
};

const swaggerSpecs = swaggerJsdoc(options);


//Aplicacion creada con el framework de express
const app = express();

// ----- Settings -----
app.set('port', 4000);

// ----- Middleware -----
//Pequeñas funciones intermedias entre peticion al servidor y respuesta
// - Morgan nos permite ver en consola las peticiones que se hacen al servidor
app.use(morgan('dev'));
// - Para que la app pueda entender y procesar los datos que se envian en formato json
app.use(express.json());



// ----- Rutas -----
//Se importan las rutas

// - Ruta para documentacion con swagger
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// - Ruta principal de la app
app.use("/api/languages", languageRoutes)


export default app;