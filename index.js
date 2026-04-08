
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Настройка EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Статические файлы
app.use(express.static(path.join(__dirname, 'public')));

// Маршруты
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/hello', (req, res) => {
    res.render('hello');
});

// Обработка 404 (рендерим 404.ejs)
app.use((req, res) => {
    res.status(404).render('404');
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});

