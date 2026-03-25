import { languageRepository } from "../repositories/language.repository.js";

const getLanguages = async () => {
    return await languageRepository.getAll();
};

const getLanguageById = async (id) => {
    const data = await languageRepository.getById(id);

    if (data.length === 0) {
        throw new Error("NOT_FOUND");
    }

    return data[0];
};

const createLanguage = async (name, programmers) => {
    if (!name || !programmers) {
        throw new Error("BAD_REQUEST");
    }

    const result = await languageRepository.create({ name, programmers });

    return {
        id: result.insertId,
        name,
        programmers
    };
};

const deleteLanguage = async (id) => {
    const result = await languageRepository.remove(id);

    if (result.affectedRows === 0) {
        throw new Error("NOT_FOUND");
    }
};

const updateLanguage = async (id, name, programmers) => {
    if (!id || !name || !programmers) {
        throw new Error("BAD_REQUEST");
    }

    const result = await languageRepository.update(id, { name, programmers });

    if (result.affectedRows === 0) {
        throw new Error("NOT_FOUND");
    }

    return { id, name, programmers };
};

export const languageService = {
    getLanguages,
    getLanguageById,
    createLanguage,
    deleteLanguage,
    updateLanguage
};