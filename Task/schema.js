import mongoose from "mongoose";

let schema = new mongoose.Schema({
    name:
    { 
        type: String,
        required : true
    },
    description:
    { 
        type: String,
        required : true
    },
    status:{
        type: String,
        enum: ['Pending', 'In process', 'Completed'],
        default: 'Pending'
    },
    assignedTo: 
    { 
        type: String,
        required : true
    }
})

const task = mongoose.model('task', schema)

export default task