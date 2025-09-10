// server.js
import express from 'express';
import fs from 'fs';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());

app.get('/pizzas', (req, res) => {
  fs.readFile('./category/pizzas.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка получения данных о пиццах' });
    }
    res.json(JSON.parse(data));
  });
});

app.get('/drinks', (req, res) => {
  fs.readFile('./category/drinks.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка получения данных о напитках' });
    }
    res.json(JSON.parse(data));
  });
});

app.get('/shaurma', (req, res) => {
  fs.readFile('./category/shaurma.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка получения данных о шаурме' });
    }
    res.json(JSON.parse(data));
  });
});

app.get('/sweets', (req, res) => {
  fs.readFile('./category/sweets.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка получения данных о сладостях' });
    }
    res.json(JSON.parse(data));
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
