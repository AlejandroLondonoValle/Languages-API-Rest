import { languageService } from "../services/language.service.js";

const getLanguages = async (req, res) => {
    try {
        const data = await languageService.getLanguages();
        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getLanguageById = async (req, res) => {
    try {
        const data = await languageService.getLanguageById(req.params.id);
        res.json({ data });
    } catch (error) {
        if (error.message === "NOT_FOUND") {
            return res.status(404).json({ message: "Lenguaje no encontrado" });
        }
        res.status(500).json({ message: error.message });
    }
};

const postLanguage = async (req, res) => {
    try {
        const { name, programmers } = req.body;
        const data = await languageService.createLanguage(name, programmers);

        res.status(201).json({
            message: "Lenguaje creado",
            data
        });
    } catch (error) {
        if (error.message === "BAD_REQUEST") {
            return res.status(400).json({ message: "Datos inválidos" });
        }
        res.status(500).json({ message: error.message });
    }
};

const deleteLanguage = async (req, res) => {
    try {
        await languageService.deleteLanguage(req.params.id);
        res.json({ message: "Eliminado correctamente" });
    } catch (error) {
        if (error.message === "NOT_FOUND") {
            return res.status(404).json({ message: "Lenguaje no encontrado" });
        }
        res.status(500).json({ message: error.message });
    }
};

const updateLanguage = async (req, res) => {
    try {
        const { name, programmers } = req.body;

        const data = await languageService.updateLanguage(
            req.params.id,
            name,
            programmers
        );

        res.json({
            message: "Actualizado correctamente",
            data
        });
    } catch (error) {
        if (error.message === "BAD_REQUEST") {
            return res.status(400).json({ message: "Datos inválidos" });
        }
        if (error.message === "NOT_FOUND") {
            return res.status(404).json({ message: "Lenguaje no encontrado" });
        }
        res.status(500).json({ message: error.message });
    }
};

export const methods = {
    getLanguages,
    getLanguageById,
    postLanguage,
    deleteLanguage,
    updateLanguage
};