import mongoose from "mongoose";

export const connectDB = async() =>{
    
    try{
       
        await mongoose.connect("<put your connection string here>");        
        //console.log("mongo db connected successfully");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

