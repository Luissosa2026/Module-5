const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello from Server 1!');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
//Server 2
const app2 = express();
const port2 = 3001;

app2.get('/', (req, res) => {
    res.send('Hello from Server 2!');
});

app2.listen(port2, () => {
    console.log(`Server running at http://localhost:${port2}`);
});