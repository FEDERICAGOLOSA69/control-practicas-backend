const mongoose = require('mongoose');

const RegistroSchema = new mongoose.Schema({
    alumno: {
        type: String,
        required: true
    },
        matricula: {
        type: String,
        required: true
    },
    escuela: {
        type: String,
        required: true
    },
    empresa: {
        type: String,
        required: true
    },
    fecha: {
        type: String,
        required: true
    },
    entrada: {
        type: String,
        required: true
    },
    salida: {
        type: String,
        required: true
    },
    actividad: {
        type: String,
        required: true
    },
    horas: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Registro', RegistroSchema);