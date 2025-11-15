
const express = require('express');
const path = require('path');


const app = express();
const PORT = 3000;

//midleware ->index.html default
app.use(express.static(path.join(__dirname, 'public')))

// app.use(express.static(path.join(__dirname, 'public','contact')))
// app.get('/', (request, response) => {
//     console.log('\n URL:  ');//     console.log(request.url);
//     console.log('\n Header: ');    //     console.log(request.headers);
//     console.log('\n Method: ');//     console.log(request.method);    
//     console.log('\n Params: ');//     console.log(request.params);
//     console.log('\n Params: ');//     console.log(request.query);
//     response.send('Hello from server Exptress')
// })

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname,'public','contact.html'))
})

app.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname,'public','menu.html'))
})

app.listen(PORT, ()=>{
    console.log(`Server is running at port:, ${PORT}`)
})