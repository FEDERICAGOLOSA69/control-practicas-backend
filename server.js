const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const registrosRoutes = require('./routes/registros');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/registros', registrosRoutes);

app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000
})
    .then(() => {
        console.log('✅ MongoDB conectado');
    })
    .catch((error) => {
        console.error('❌ Error MongoDB:', error);
    });

app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
});