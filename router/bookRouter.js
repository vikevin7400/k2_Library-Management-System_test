const express = require('express');
const { addForm, addbook, editForm, editbook, deletebook } = require('../controller/bookController');


const bookRouter = express.Router()

bookRouter.get("/addbook",addForm)
bookRouter.post("/addbook",addbook)

bookRouter.get("/update/:id",editForm)

bookRouter.patch("/update/:id",editbook)
bookRouter.delete("/delete/:id",deletebook)

module.exports = bookRouter