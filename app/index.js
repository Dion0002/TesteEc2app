const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();
const port = 80;

app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// DB connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) console.error('DB connection error:', err);
  else console.log('DB connected');
});

// Routes
app.get('/', (req, res) => {
  db.query('SELECT * FROM submissions', (err, results) => {
    if (err) throw err;
    res.render('index', { submissions: results });
  });
});

app.post('/submit', (req, res) => {
  const name = req.body.name;
  db.query('INSERT INTO submissions (name) VALUES (?)', [name], err => {
    if (err) throw err;
    res.redirect('/');
  });
});

app.listen(port, () => console.log(`App running on port ${port}`));
