const pool = require('../db');

//POST http;//localhost:300/books
exports.createBook = async (req,res)=>{
    const{ title, author, published_year} =req.body;
    const result =await pool.query(
        'INSERT INTO books(title, author, published_year) VALUES  ($1, $2, $3) RETURNING *',
        [title, author, published_year]

    );
    res.status(201).json(result.rows[0]);
};

//PUT http;//localhost:300/books/3
exports.updateBook = async (req, res) => {
 const { id } = req.params;
 const { title, author, published_year } = req.body;
 const result = await pool.query(
 'UPDATE books SET title=$1, author=$2, published_year=$3 WHERE id=$4 RETURNING *',
 [title, author, published_year, id]
 );
 res.json(result.rows[0]);
};

//DELETE http;//localhost:300/books/3
exports.deleteBook = async (req, res) => {
 await pool.query('DELETE FROM books WHERE id = $1', [req.params.id]);
 res.sendStatus(204);
};

//GET http;//localhost:300/books
exports.getBooks = async (req, res) => {
 const result = await pool.query('SELECT * FROM books');
 res.json(result.rows);
};

//GET https://localhost:3000/books/3
exports.getBookById = async (req, res) => {
 const { id } = req.params;
 const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
 res.json(result.rows[0]);
};

//PUT https://localhost:3000/books/3  UPDATE,DELETE,GET มีการส่งรหัส
//PUT https://localhost:3000/books/   GET,POST ไม่มีการส่งรหัส