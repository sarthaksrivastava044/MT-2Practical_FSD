const express = require('express');

const fs =  require('fs');
const app = express();
app.get('/ ', (req , res) => {
    fs.readFile(__dirname + '/pages/home.html', 'utf8', (err, data) => {
       
        res.send(data);
    });
});

app.get('/services', (req, res) => {
    fs.readFile(__dirname + '/pages/services.html', 'utf8', (err, data) => {
       
        res.send(data);
    });
});

app.get('/gallery', (req, res) => {
    fs.readFile(__dirname + '/pages/gallery.html', 'utf8', (err, data) => {
       
        res.send(data);
    });
});

app.listen(5001, () => {
    
    console.log('Server running at http://localhost:5001')
});