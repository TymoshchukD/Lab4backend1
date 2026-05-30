const mongoose = require('mongoose');
const DeletedDocument = require('./DeletedDocument');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    genre: {
        type: String,
        required: true,
        trim: true
    },
    year: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

bookSchema.pre('findOneAndDelete', async function () {
    const document = await this.model.findOne(this.getFilter());

    if (document) {
        await DeletedDocument.create({
            documentId: document._id,
            documentType: 'Book',
            deletedAt: new Date()
        });
    }
});

module.exports = mongoose.model('Book', bookSchema);