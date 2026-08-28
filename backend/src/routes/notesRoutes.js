import express from "express";
import { getAllNotes } from "../controllers/notesController.js";
import { createNote } from "../controllers/notesController.js";
import { updateNote } from "../controllers/notesController.js";
import { deleteNote } from "../controllers/notesController.js";
import { getNoteById } from "../controllers/notesController.js";

const router = express.Router();



// Calling the get all notes function, listed in notesController.js
router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);


// Post method.
router.post("/", (req, res) => {
    res.status(201).json({message: "Note created successfully!"});
});

// Put method, to UPDATE post, with a specific post ID tag.
router.put("/:id", (req, res) => {
    res.status(200).json({message: "Note updated successfully!"});
});

// Delete method, with a specific post ID tag.
router.delete("/:id", (req, res) => {
    res.status(200).json({message: "Note deleted successfully!"});
});


export default router;