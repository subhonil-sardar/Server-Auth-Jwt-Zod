const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth.routes');
const errorHandler = require('./middlewares/errorHandler');
const cors = require("cors")
const app = express();

app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors())

// Routes
app.get("/", (req, res) => {
    res.send("Welcom to the server")
})
app.use('/api/auth', authRoutes);

// Not Found Route
app.use((req, res, next) => {
  const error = new Error("Page not found");
  error.status = 404;
  next(error);
});

// Error Handler Middleware
app.use(errorHandler);

module.exports = app;