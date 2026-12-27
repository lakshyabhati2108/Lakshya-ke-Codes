const express = require("express");
const { products } = require("./data");

const app = express();

app.get('/', (req, res) => {
    res.send('Server Started Successfully...')
});

app.get('/products', (req, res) =>{
    res.status(200).json({
        status : true,
        _data : products,
        total : products.length

    })
})

app.listen(1507, () => {
    console.log("Server starts with http://localhost:1507");
})