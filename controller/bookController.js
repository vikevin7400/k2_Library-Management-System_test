const bookModel = require("../model/bookModel")

 
const addForm = async (req,resp) => {
    resp.render("add")
}

const addbook = async (req,resp) => {
    try {
        const {title,author,isbn,category,price}= req.body
        await bookModel.create({title,author,isbn,category,price})
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
    
}
const editForm = async (req,resp) => {
    try {
        const result = await  bookModel.findById(req.params.id)
        resp.render("edit",{result})
    } catch (error) {
        console.log(error);
        
    }
}

const editbook = async (req,resp) => {
    try {
         await bookModel.findByIdAndUpdate(req.params.id,req.body)
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
    
}
const deletebook = async (req,resp) => {
    try {
        await bookModel.findByIdAndDelete(req.params.id)
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
}
module.exports = {addForm,addbook,deletebook,editbook,editForm}