const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

//endpoint test
app.get('/', (req, res) => {
    res.send('API działa');
})

app.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
});

const ticketRoutes = require('./routes/ticketRoutes');
app.use('/tickets', ticketRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/', authRoutes);