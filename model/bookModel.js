const mongoose = require('mongoose');


const bookSchema = mongoose.Schema({
    title:{
        type:String,
        min:3,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    isbn:{
        type:String,
        unique:true,
        required:true

    },
    category:{
        type:String,        required:true,
    },
    price:{
        type:Number,
        min:10,
        required:true
    }

},{timestamps:true})


const bookModel = mongoose.model("books",bookSchema)

module.exports = bookModel

