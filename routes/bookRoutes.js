//POST https://localhost:3000/api/books/3  
//PUT https://localhost:3000/api/books 
//DELETE https://localhost:3000/api/books/3 
//GET https://localhost:3000/api/books
//GET https://localhost:3000/api/books/3 


const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.post('/', bookController.createBook);
router.put('/:id', bookController.updateBook);
router.delete('/:id', bookController.deleteBook);
router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);

module.exports = router;
