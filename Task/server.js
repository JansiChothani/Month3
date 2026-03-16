import express from "express";
import connection from "./connection.js";
import task from "./schema.js";

const app = express();
app.use(express.json());

connection();

app.listen(2000, () => {
    console.log("Server is running on port 2000");
})

app.post("/create" , async (req, res) => {
    try{
        const {name, description, assignedTo} = req.body;
        const data = await task.create({
            name,
            description,
            assignedTo
        })
        return res.status(200).json({message : "Task created...",data})
    }
    catch(error){
        return res.status(500).json({message: "Error in creating task"});
    }
})

app.delete("/remove/:id", async(req,res) => {
    try{
        const id = req.params.id;
        const data = await task.findByIdAndDelete(id);

        if(!data){
            return res.status(404).json({message: "Task is not found"});
        }

        return res.status(200).json({message : "Task Deleted...",data});
    }
    catch(error){
        return res.status(500).json({message: "Error in deleting"});
    }
})

app.put("/update/:id", async(req,res) => {
    try{
        const id = req.params.id;
        const data = await task.findByIdAndUpdate(id, req.body, {new : true});
        
        if(!data){
            return res.status(404).json({message: "Task is not found"});
        }
        return res.status(200).json({message : "Task Updated...",data});

    }
    catch(error){
        return res.status(500).json({message : "Error in updating.."})
    }
})