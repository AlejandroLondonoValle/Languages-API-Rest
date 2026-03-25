import { getConnection } from "../database/database.js";

const getAll = async () => {
    const connection = await getConnection();
    try {
        const [rows] = await connection.query("SELECT * FROM language");
        return rows;
    } finally {
        connection.release();
    }
};

const getById = async (id) => {
    const connection = await getConnection();
    try {
        const [rows] = await connection.query(
            "SELECT * FROM language WHERE id = ?", 
            [id]
        );
        return rows;
    } finally {
        connection.release();
    }
};

const create = async (language) => {
    const connection = await getConnection();
    try {
        const [result] = await connection.query(
            "INSERT INTO language SET ?", 
            language
        );
        return result;
    } finally {
        connection.release();
    }
};

const remove = async (id) => {
    const connection = await getConnection();
    try {
        const [result] = await connection.query(
            "DELETE FROM language WHERE id = ?", 
            [id]
        );
        return result;
    } finally {
        connection.release();
    }
};

const update = async (id, language) => {
    const connection = await getConnection();
    try {
        const [result] = await connection.query(
            "UPDATE language SET ? WHERE id = ?", 
            [language, id]
        );
        return result;
    } finally {
        connection.release();
    }
};

export const languageRepository = {
    getAll,
    getById,
    create,
    remove,
    update
};