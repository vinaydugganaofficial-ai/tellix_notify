const swaggerUI = require("swagger-ui-express");
const YAML = require("yamljs");
const swaggerDocument = YAML.load("./openapi.yaml");
const express = require('express');
const bodyParser = require('express').json;
const fs = require('fs');
const path = require('path');

const requestLogger = require('./middlewares/requestLogger');

// Routes
const sendRoutes = require('./routes/sendRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();
app.use(bodyParser({ limit: '10mb' }));
app.use(requestLogger);

// Ensure upload folder exists
const dir = path.join(__dirname, '..', 'tmp_uploads');
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/send', sendRoutes);
app.use('/upload', uploadRoutes);
app.use('/webhook', webhookRoutes);
app.use('/feedback', feedbackRoutes);

app.use((err, req, res, next) => {
  console.error('ERROR:', err);
  res.status(500).json({ error: err.message });
});
app.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));

module.exports = app;
