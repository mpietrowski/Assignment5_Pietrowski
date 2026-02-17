    //Create a server.js File
const express = require('express');
     const app = express();
     const PORT = 3000;


     //Loads files from the public folder and gets the username and passord data
     app.use(express.static('public'));
     app.use(express.urlencoded({ extended: true }));

     //Handle Login Requests on the Server
     app.post('/login', (req, res) => {
       const { username, password } = req.body;

       // Hardcoded user credentials
       const validUsername = 'admin';
       const validPassword = '12345';

       // Validate credentials
       if (username === validUsername && password === validPassword) {
         res.json({ success: true });
       } else {
         res.json({ success: false });
       }
     });

     // Start server
     app.listen(PORT, () => {
       console.log(`Server running on http://localhost:${PORT}`);
     });