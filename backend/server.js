import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notesRoutes from "./src/routes/notesRoutes.js";
import { connectDB } from "./src/config/db.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000



//middleware
app.use(express.json()); //this middleware will parse JSON bodies: req.body

const corsOptions = {
  origin: 'http://localhost:5173', // Change to 5173 if using Vite
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.use("/api/notes/",notesRoutes);



connectDB().then(()=>{
    app.listen(5000, () => {
    console.log("server running successfully on",PORT);
})
})

