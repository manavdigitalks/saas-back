const noteService = require('../service/noteService');

const createNote = async (req, res) => {
    try {
        const note = await noteService.createNote(req.body, req.user.id, req.tenantDb);
        res.status(201).json({ status: "Success", data: note });
    } catch (error) {
        res.status(400).json({ status: "Fail", message: error.message });
    }
};

const getNotes = async (req, res) => {
    try {
        const notes = await noteService.getNotes(req.user, req.tenantDb);
        res.status(200).json({ status: "Success", data: notes });
    } catch (error) {
        res.status(500).json({ status: "Error", message: error.message });
    }
};

const updateNote = async (req, res) => {
    try {
        const note = await noteService.updateNote(req.params.id, req.body, req.user, req.tenantDb);
        if (!note) return res.status(404).json({ status: "Fail", message: "Note not found or unauthorized" });
        res.status(200).json({ status: "Success", data: note });
    } catch (error) {
        res.status(400).json({ status: "Fail", message: error.message });
    }
};

const deleteNote = async (req, res) => {
    try {
        const note = await noteService.deleteNote(req.params.id, req.user, req.tenantDb);
        if (!note) return res.status(404).json({ status: "Fail", message: "Note not found or unauthorized" });
        res.status(200).json({ status: "Success", message: "Note deleted" });
    } catch (error) {
        res.status(400).json({ status: "Fail", message: error.message });
    }
};

module.exports = { createNote, getNotes, updateNote, deleteNote };
