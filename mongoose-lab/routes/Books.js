const express = require('express');
const router = express.Router();

const Book = require('../models/Book');
const DeletedDocument = require('../models/DeletedDocument');

router.get('/', async (req, res, next) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        res.json(books);
    } catch (error) {
        next(error);
    }
});

router.post('/', async (req, res, next) => {
    try {
        const { title, author, genre, year } = req.body;

        if (!title || !author || !genre || !year) {
            return res.status(400).json({
                message: 'Потрібно заповнити title, author, genre та year'
            });
        }

        const book = await Book.create({
            title,
            author,
            genre,
            year
        });

        res.status(201).json(book);
    } catch (error) {
        next(error);
    }
});

router.delete('/:id', async (req, res, next) => {
    try {
        const deletedBook = await Book.findOneAndDelete({
            _id: req.params.id
        });

        if (!deletedBook) {
            return res.status(404).json({
                message: 'Книгу не знайдено'
            });
        }

        res.json({
            message: 'Книгу успішно видалено',
            deletedBook
        });
    } catch (error) {
        next(error);
    }
});

router.get('/deleted/logs', async (req, res, next) => {
    try {
        const logs = await DeletedDocument.find().sort({ deletedAt: -1 });
        res.json(logs);
    } catch (error) {
        next(error);
    }
});

module.exports = router;