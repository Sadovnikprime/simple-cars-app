const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

dotenv.config({ path: '.env' });
dotenv.config({ path: path.join(__dirname, '../.postgres.env') });

const prisma = new PrismaClient();
const app = express();

const staticRoot = path.resolve(__dirname, 'dist/public');
const indexFile = path.join(staticRoot, 'index.html');

app.use(cors());
app.use(express.json());
app.use(express.static(staticRoot));

app.get('/', (_req, res) => {
  res.sendFile(indexFile, (err) => {
    if (err) res.status(404).send('Client build not found. Run client build and copy-client script.');
  });
});

async function getCars(_req, res) {
  try {
    const cars = await prisma.car.findMany({ orderBy: { id: 'asc' } });
    res.json(cars);
  } catch (error) {
    console.error('Failed to fetch cars:', error);
    res.status(500).json({ error: 'failed_to_fetch_cars' });
  }
}

async function createCar(req, res) {
  const { brand, model, year } = req.body;

  if (!brand || !String(brand).trim()) {
    return res.status(400).json({ error: 'brand_is_required' });
  }
  if (!model || !String(model).trim()) {
    return res.status(400).json({ error: 'model_is_required' });
  }
  if (year === undefined || year === null || Number.isNaN(Number(year))) {
    return res.status(400).json({ error: 'year_is_required' });
  }

  try {
    const car = await prisma.car.create({
      data: {
        brand: String(brand).trim(),
        model: String(model).trim(),
        year: Number(year),
      },
    });
    return res.json(car);
  } catch (error) {
    console.error('Failed to create car:', error);
    return res.status(500).json({ error: 'failed_to_create_car' });
  }
}

app.get('/get', getCars);
app.get('/api/cars', getCars);
app.get('/api/get', getCars);

app.post('/create', createCar);
app.post('/api/cars', createCar);
app.post('/api/create', createCar);

const port = Number(process.env.PORT ?? 5000);
app.listen(port, '0.0.0.0', () => {
  console.log(`http://localhost:${port}`);
});
