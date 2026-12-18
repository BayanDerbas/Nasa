const express =  require('express');
const cors =  require('cors');

const app = express();
const clientOrigin =process.env.CLIENT_ORIGIN;

if(clientOrigin){
    app.use(cors({
        origin: clientOrigin
    }));
}

// app.use(cors({
//     origin: 'https:localhost:3000',
// }));

app.use(express.json());

module.exports = app;