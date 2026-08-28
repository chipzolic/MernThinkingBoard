//import Note from "../models/Note.js";

import Note from "../models/Note.js";

// Get all notes!
export async function getAllNotes(_, res){
    try {
        const notes = await Note.find().sort({ createdAt: -1 }); // -1 will sort it in Decending order, Newest first!, Find all notes!
        res.status(200).json(notes);     // Send the notes array as RESPONSE to the browser
    } catch (error) {
        console.error("Error in getAllNotes controller", error);
        res.status(500).json({ message: "Internal server error"});
    }
}


// Get note by ID!
export async function getNoteById(req, res){
    try {
        const note = await Note.findById(req.params.id); // Find node by ID passed in the URL.
        res.json(note);     // Send the note as RESPONSE to the browser
    } catch (error) {
        console.error("Error in getNoteById controller", error);
        res.status(500).json({ message: "Internal server error"});
    }
}


// CREATE NOTE! // This function takes in Request & Response objects.
export async function createNote(req, res){
    try {
        // Extract 'title' and 'content' fields sent by the client, in the incoming request body.
        const { title, content } = req.body;
        // Create a new variable in memory using your Mongoose 'Note' model. Check Note.js file inside Models, it has a TItle and Content.
        const note = new Note({ title, content });
        // this 'save' is a Mongoose built in method.
        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("Error in createNote controller", error);
        res.status(500).json({ message: "Internal server error"});
    }
}


// Update a note!, receiving request (req) and response (res) objects
export async function updateNote(req, res){
    try {
        // Extract the new 'title' and 'content' sent from the frontend/client
        const { title, content } = req.body;

        // Find the matching document in MongoDB using the URL parameter ID (req.params.id) and update its title and content
        const updateNote = await Note.findByIdAndUpdate(req.params.id, { title, content},
            {
                new: true,  // Basically keeps the new, updated version of the note.
            }

        );
        if (!updateNote) return res.status(404).json({message: "note not found"});  // If the ID of said note does not exist, then do this.
        res.status(200).json(updateNote);

    } catch (error) {
        console.error("Error in updateNode controller", error);
        res.status(500).json({ message: "Internal server error"});
    }
}


// DELETE NOTE!
export async function deleteNote(req, res){
    try {
    // The 'find by ID & delete' is a built in method to Mongoose i think, it knows which id to delete because we mention it ahead in bracket, the request params are the id.
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) return res.status(404).json({ message: "Note not found"});
    res.json({ message: "Note deleted successfully!"});
    } catch (error) {
        console.error("Error in deleteNote controller", error);
        res.status(500).json({ message:"Internal server error" });
    }
}

