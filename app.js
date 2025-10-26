const express = require('express')
const mongoose = require('mongoose')
const app = express();
const port = 3000;

mongoose.connect('mongodb://localhost:27017/crud')

const Customer = require('./model/input.js'); 


app.post('/saveOutput', (req, res) => {
    const outputData = req.body.output;
    const newContent = new ContentModel({ output: outputData });
    newContent.save((err, savedContent) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error saving to database');
        }
        res.status(200).send('Data saved successfully');
    });
});


