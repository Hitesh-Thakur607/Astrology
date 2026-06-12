const express = require('express');
const cors = require('cors');

const clientRoutes = require('./routes/clientRoutes');
const consultationRoutes = require('./routes/consultationRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Astrologer CRM API is running' });
});

app.use('/api/clients', clientRoutes);
app.use('/api/consultations', consultationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;