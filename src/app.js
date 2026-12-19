const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const clientOrigin = process.env.CLIENT_ORIGIN;

if (clientOrigin) {
    app.use(cors({
        origin: clientOrigin
    }));
}

// app.use(cors({
//     origin: 'https:localhost:3000',
// }));

app.use(express.json());
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '', 'public', 'index.html')));

module.exports = app;