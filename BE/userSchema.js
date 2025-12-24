const mongoose = require("mongoose")

const Schema = mongoose.Schema

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 8, // Persyaratan minimal 8 karakter (sesuai Zod frontend)
    },
})

const User = mongoose.model("user", userSchema)
module.exports = User