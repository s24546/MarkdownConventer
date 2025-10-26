const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    input: String,
    output: String
});


const ContentModel = mongoose.model('Content', contentSchema);
module.exports = ContentModel;