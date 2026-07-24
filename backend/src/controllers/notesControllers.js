import Note from "../models/Note.js";

export const getAllNotes = async (req,res) => {
    try{
        const notes = await Note.find().sort({createdAt: -1 }); //sorting by latest first
        res.status(200).json(notes);
    }catch(error){
        res.status(500).json({
            message:"internal server error",error
        })
    }
    
}

export const getNoteById = async(req,res) => {
    try{
        const note = await Note.findById(req.params.id);

        if(!note) return res.status(404).json({message: "note not found"});
         res.status(200).json(note);   
    }catch(error){
        res.status(500).json({
        message:"Internal error",error
        })
    }
}

export const createNotes = async (req,res) => {

    try{
        const {title,content} = req.body;
        const newNote = new Note({title,content});
        const savedNote = await newNote.save();
        res.status(200).json(savedNote);
    }catch(error){
        res.status(500).json({
            message:"internal server error",error
        })
    }
        res.status(201).json({
            message:"Note created successfully"
        })
}

export const updateNotes = async(req,res) => {

    try{
        const {title,content} = req.body;
        const updateNote = await Note.findByIdAndUpdate(req.params.id,
            {title,content},{new: true});

        if(!updateNote) return res.status(404).json({message: "note not found"});
         res.status(200).json(updateNote);   
    }catch(error){
        res.status(500).json({
        message:"Internal error",error
        })
    }
}    
    


export const deleteNotes = async(req,res) => {
    try{
        
        const deleteNote = await Note.findByIdAndDelete(req.params.id);

        if(!deleteNote) return res.status(404).json({message: "note not found"});
         res.status(200).json({message: " note deleted Successfully"});   
    }catch(error){
        res.status(500).json({
        message:"Internal error",error
        })
    }
}

