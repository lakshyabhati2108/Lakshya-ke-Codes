const http = require('http');
const students = require('./data');

const app = http.createServer((req, res)=>{
    res.end(JSON.stringify(students))
});

app.listen(1507, ()=>{
    console.log('Server has started successfully with http://localhost:1507');
});