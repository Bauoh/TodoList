const mongoose = require("mongoose")

const Schema = mongoose.Schema

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
    },
    description: {
        type: String,
        trim: true,
        default: '',
    },priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Urgent'], // Pilihan prioritas terbatas
        default: 'Medium',
    },
    status: {
        type: String,
        enum: ['Pending', 'In-Progress', 'Done'], // Pilihan status tugas
        default: 'Pending',
    },
    dueDate: {
        type: Date,
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId, // Tipe ID dari dokumen lain
        required: true,
        ref: 'User', // Merujuk ke Model 'User'
    },
})

const Task = mongoose.model("task",taskSchema)
module.exports = Task