import { Router } from "express";
import { methods as languageController } from "./../controllers/language.controller.js";

const router = Router();

// Tags
/**
 * @swagger
 * tags:
 *   name: Lenguajes de Programacion
 *   description: API para gestionar lenguajes de programación
 */


// Components
/**
 * @swagger
 * components:
 *   schemas:
 *     Language:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: JavaScript
 *         programmers:
 *           type: integer
 *           description: Cantidad de programadores que usan este lenguaje
 *           example: 10000000
 *     LanguageInput:
 *       type: object
 *       required:
 *         - name
 *         - programmers
 *       properties:
 *         name:
 *           type: string
 *           example: Python
 *         programmers:
 *           type: integer
 *           example: 8000000
 */


/**
 * @swagger
 * /api/languages:
 *   get:
 *     tags: [Lenguajes de Programacion]
 *     summary: Obtener todos los lenguajes de programación
 *     description: Retorna una lista completa de lenguajes almacenados en la base de datos
 *     responses:
 *       200:
 *         description: Lista de lenguajes obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Language'
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", languageController.getLanguages);


/**
 * @swagger
 * /api/languages/{id}:
 *   get:
 *     tags: [Lenguajes de Programacion]
 *     summary: Obtener un lenguaje por ID
 *     description: Retorna un lenguaje específico según su ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del lenguaje
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lenguaje encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Language'
 *       404:
 *         description: Lenguaje no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.get("/:id", languageController.getLanguageById);


/**
 * @swagger
 * /api/languages:
 *   post:
 *     tags: [Lenguajes de Programacion]
 *     summary: Crear un nuevo lenguaje
 *     description: Inserta un nuevo lenguaje en la base de datos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             name: TypeScript
 *             programmers: 5000000
 *           schema:
 *             $ref: '#/components/schemas/LanguageInput'
 *     responses:
 *       201:
 *         description: Lenguaje creado correctamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error interno del servidor
 */
router.post("/", languageController.postLanguage);


/**
 * @swagger
 * /api/languages/{id}:
 *   put:
 *     tags: [Lenguajes de Programacion]
 *     summary: Actualizar un lenguaje
 *     description: Actualiza la información de un lenguaje existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del lenguaje a actualizar
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             name: Java
 *             programmers: 9000000
 *           schema:
 *             $ref: '#/components/schemas/LanguageInput'
 *     responses:
 *       200:
 *         description: Lenguaje actualizado correctamente
 *       404:
 *         description: Lenguaje no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.put("/:id", languageController.updateLanguage);


/**
 * @swagger
 * /api/languages/{id}:
 *   delete:
 *     tags: [Lenguajes de Programacion]
 *     summary: Eliminar un lenguaje
 *     description: Elimina un lenguaje de la base de datos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del lenguaje a eliminar
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lenguaje eliminado correctamente
 *       404:
 *         description: Lenguaje no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.delete("/:id", languageController.deleteLanguage);


export default router;