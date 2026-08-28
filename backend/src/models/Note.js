import mongoose from "mongoose";

// Create Schema
// Create Model, based off of that Scheme. 

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
    },
    { timestamps: true } // This built in feature provides us with createdAt, updatedAt
);


const Note = mongoose.model("Note", noteSchema); // Using the noteSchema, create  model 

export default Note;