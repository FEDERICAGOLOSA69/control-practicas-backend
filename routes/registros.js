const express = require('express');
const router = express.Router();
const Registro = require('../models/Registro');

// Obtener todos los registros
router.get('/', async (req, res) => {
    try {
        const registros = await Registro.find().sort({ fecha: -1 });
        res.json(registros);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// Crear un nuevo registro
router.post('/', async (req, res) => {
    try {
        const {
            alumno,
            matricula,
            escuela,
            empresa,
            fecha,
            entrada,
            salida,
            actividad
        } = req.body;

        const horaEntrada = new Date(`2000-01-01 ${entrada}`);
        const horaSalida = new Date(`2000-01-01 ${salida}`);

        const horas =
            (horaSalida - horaEntrada) / (1000 * 60 * 60);

        const nuevoRegistro = new Registro({
            alumno,
            matricula,
            escuela,
            empresa,
            fecha,
            entrada,
            salida,
            actividad,
            horas
        });

        await nuevoRegistro.save();

        res.status(201).json(nuevoRegistro);

    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

router.put('/:id', async (req, res) => {

    try {

        const registro =
            await Registro.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json(registro);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;

router.delete('/:id', async (req, res) => {
    try {

        await Registro.findByIdAndDelete(req.params.id);

        res.json({
            mensaje: 'Registro eliminado'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});