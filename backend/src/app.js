const pool = require('./config/db');
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// endpoint test
app.get('/', (req, res) => {
    res.send('API działa');
});

const ticketRoutes = require('./routes/ticketRoutes');
app.use('/tickets', ticketRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/', authRoutes);

const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
});

pool.query('SELECT NOW()', (error, result) => {
    if (error) {
        console.log('Database connection error');
        console.log(error);
    } else {
        console.log('Database connected');
        console.log(result.rows);
    }
});
