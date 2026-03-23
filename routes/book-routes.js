const express= require('express');
const { getAllBooks, addNewBook, getSingleBook, updateBook, deleteBook } = require('../controllers/book-controller');
//create express router
const router= express.Router()

//all routes related to books only
router.get('/',getAllBooks)
router.post('/add',addNewBook)
router.get('/:id',getSingleBook)
router.put('/:id',updateBook)
router.delete('/:id',deleteBook)

module.exports =router