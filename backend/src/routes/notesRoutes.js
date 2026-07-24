import express from "express"
import { createNotes, deleteNotes, getAllNotes, getNoteById, updateNotes } from "../controllers/notesControllers.js";
import { connectDB } from "../config/db.js";
const router = express.Router();

connectDB();

//fetching all notes
router.get("/", getAllNotes);
//fetching note by Id
router.get("/:id",getNoteById);
//creating new note
router.post("/", createNotes);

//updateing existing note
router.put("/:id", updateNotes);
//deleting existing note
router.delete("/:id", deleteNotes);

export default router;

