//port config
const port = 3001;
let name = "Kasundi";
let id = 33886;

//declaire varibales
//constants

//express config
const exp = require('express');
//configure the server application
const app = exp();

app.use(exp.json());
app.use(exp.static('public'));

//old way
//  app.listen(port, function() {
//  console.log(`Server Started At Port: ${port}`);
// });

app.get('/api/HI', (req, res) => {
    res.json({message: "Hello World!"});
});

//my day
app.listen(port, () => {
    console.log(`Server Started At Port: ${port}.\n Enter Ctrl+C to stop the server.`);

    console.log(`Name: ${name}\nID: ${id}`);


});


//new day
//app.listen(port);