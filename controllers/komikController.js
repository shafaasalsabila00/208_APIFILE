const db = require('../models');

async function getAllKomik(req, res) {
    try {
        const komiks = await db.Komik.findAll();
        res.status(200).json(komiks);
    } catch (err) {
        console.error('Error fetching komik:', err.message);
        res.status(500).json({ error: 'Failed to fetch komik.' });
    }
}

async function getKomikById(req, res) {
    const { id } = req.params;
    try {
        const item = await db.Komik.findByPk(id);
        if (!item) {
            return res.status(404).json({ error: 'Komik not found.' });
        }
        res.status(200).json(item);
    } catch (err) {
        console.error('Error fetching komik by ID:', err.message);
        res.status(500).json({ error: 'Failed to fetch komik by ID.' });
    }
}

async function createKomik(req, res) {
    const { tittle, description, author } = req.body;
    try {
        const newKomik = await db.Komik.create({ tittle, description, author });
        res.status(201).json(newKomik);
    } catch (err) {
        console.error('Error creating komik:', err.message);
        res.status(500).json({ error: 'Failed to create komik.' });
    }
}

async function updateKomik(req, res) {
    const { id } = req.params;
    const { tittle, description, author } = req.body;
    try {
        const item = await db.Komik.findByPk(id);
        if (!item) {
            return res.status(404).json({ error: 'Komik not found.' });
        }
        item.tittle = tittle;
        item.description = description;
        item.author = author;
        await item.save();
        res.status(200).json(item);
    } catch (err) {
        console.error('Error updating komik:', err.message);
        res.status(500).json({ error: 'Failed to update komik.' });
    }
}

async function deleteKomik(req, res) {
    const { id } = req.params;
    try {
        const item = await db.Komik.findByPk(id);
        if (!item) {
            return res.status(404).json({ error: 'Komik not found.' });
        }
        await item.destroy();
        res.status(200).json({ message: 'Komik deleted successfully.' });
    } catch (err) {
        console.error('Error deleting komik:', err.message);
        res.status(500).json({ error: 'Failed to delete komik.' });
    }
}

module.exports = {
    getAllKomik,
    getKomikById,
    createKomik,
    updateKomik,
    deleteKomik,
};