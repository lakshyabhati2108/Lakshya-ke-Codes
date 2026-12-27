const express = require('express');
require('dotenv').config();

const cors = require("cors");
const { configDB } = require('./src/ConfigDB/Configdb');
const { AdminRoutes } = require('./src/App/Routes/admincontroller/AdminRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('server running');
});

app.use('/uploads/category', express.static('src/uploads/category'));
app.use('/api', AdminRoutes);

// Return every error as JSON (bad JSON body, upload errors, anything unexpected)
app.use((err, req, res, next) => {
    let status = 500;
    let message = "Internal Error";

    if (err.type === 'entity.parse.failed') {
        status = 400;
        message = "Invalid JSON in request body";
    } else if (err.name === 'MulterError') {
        status = 400;
        message = err.message;
    }

    res.status(status).json({
        _status: false,
        _message: message,
    });
});

const port = process.env.PORT || 1403;

const Syan = async () => {
    await configDB();

    app.listen(port, () => {
        console.log(`Server started at http://localhost:${port}`);
    });
};

Syan();