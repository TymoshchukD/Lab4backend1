const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const booksRouter = require('./routes/books');

const app = express();

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Успішно підключено до MongoDB Atlas');
    })
    .catch((error) => {
        console.error('Помилка підключення до MongoDB Atlas:', error.message);
    });

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.json({
        message: 'Mongoose REST API працює'
    });
});

app.use('/api/books', booksRouter);

app.use((req, res) => {
    res.status(404).json({
        message: 'Маршрут не знайдено'
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        message: err.message || 'Помилка сервера'
    });
});

module.exports = app;