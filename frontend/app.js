const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 7999;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', async (req, res) => {
    try {
        const response = await axios.get('http://host.docker.internal:5000/api');


        console.log("DATA FROM FLASK 👉", response.data);

        const names = response.data.data;
        res.render('index', { names });

    } catch (error) {
        console.error("ERROR 👉", error.message);
        res.send("Backend not reachable");
    }
});

app.listen(PORT, () => {
    console.log(`Frontend running at http://localhost:${PORT}`);
});
