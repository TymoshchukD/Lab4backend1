const mongoose = require('mongoose');

const deletedDocumentSchema = new mongoose.Schema({
    documentId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    documentType: {
        type: String,
        required: true
    },
    deletedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('DeletedDocument', deletedDocumentSchema);