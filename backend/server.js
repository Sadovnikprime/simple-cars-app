const express = require('express');
const { PrismaClient } = require('@prisma/client');
const app = express();
const prisma = new PrismaClient();
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/cars', async (req, res) => {
    try {
        const car = await prisma.car.create({ 
            data: req.body 
        });
        res.json(car);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/cars', async (req, res) => {
    try {
        const cars = await prisma.car.findMany();
        res.json(cars);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log('Сервер: http://localhost:3000'));