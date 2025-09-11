// server.js
import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// Включаем CORS для всех
app.use(cors());

// Абсолютный путь к папке category
const categoryPath = path.join(process.cwd(), 'category');

// Универсальная функция для чтения JSON
const readJSON = (fileName, res, categoryName) => {
  const filePath = path.join(categoryPath, fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Ошибка чтения файла ${fileName}:`, err);
      return res
        .status(500)
        .json({ message: `Ошибка получения данных о ${categoryName}` });
    }
    try {
      res.json(JSON.parse(data));
    } catch (parseErr) {
      console.error(`Ошибка парсинга JSON ${fileName}:`, parseErr);
      res
        .status(500)
        .json({ message: `Ошибка обработки данных о ${categoryName}` });
    }
  });
};

// Эндпоинты
app.get('/pizzas', (req, res) => readJSON('pizzas.json', res, 'пиццах'));
app.get('/drinks', (req, res) => readJSON('drinks.json', res, 'напитках'));
app.get('/shaurma', (req, res) => readJSON('shaurma.json', res, 'шаурме'));
app.get('/sweets', (req, res) => readJSON('sweets.json', res, 'сладостях'));

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
