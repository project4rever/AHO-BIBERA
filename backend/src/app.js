const express = require('express');
const cors = require('cors');
const { helmet, enforceHttps } = require('./middleware/securityMiddleware');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(enforceHttps);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/', require('./routes/authRoutes'));
app.use('/admin', require('./routes/adminRoutes'));
app.use('/chat', require('./routes/chatRoutes'));
app.use('/', require('./routes/socialRoutes'));
app.use('/', require('./routes/freemiumRoutes'));
app.use('/enterprise', require('./routes/enterpriseRoutes'));

app.use(errorHandler);

module.exports = app;
