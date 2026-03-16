import mongoose from "mongoose";

const connection = async ()=> {
    try{
        await mongoose.connect("mongodb://localhost:27017/task");
        console.log("Database connected...");
    }
    catch(error){
        console.log("Error in connection  ",error)
    }
}


export default connection