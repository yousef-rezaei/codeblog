const path = require('path');
const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');
const env = require('./config/env'); // <- load validated env

const app = express();

/* ===== View Engine ===== */
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

/* ===== Static & Parsers ===== */
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* ===== Logging ===== */
app.use(morgan('tiny'));

/* ===== Locals for all views ===== */
app.use((req, res, next) => {
  res.locals.year = new Date().getFullYear();
  res.locals.path = req.path;
  next();
});

/* ===== Routes ===== */
app.get('/', (req, res) => res.redirect('/blogs'));
app.get('/about', (req, res) => res.render('about', { title: 'About' }));
app.use('/blogs', blogRoutes);

/* ===== 404 (keep last) ===== */
app.use((req, res) => res.status(404).render('404', { title: '404' }));

/* ===== DB + Server bootstrap ===== */
async function start() {
  try {
    await mongoose.connect(env.MONGODB_URI); // <- from .env (validated)
    console.log('✅ MongoDB connected');

    if (require.main === module) {
      app.listen(env.PORT, () => {
        console.log(`✅ Server running at http://localhost:${env.PORT}`);
      });
    }
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
}

start();

module.exports = app;
