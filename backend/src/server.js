const app = require('./app');
const { port } = require('./config/env');
const logger = require('./utils/logger');

app.listen(port, () => logger.info({ message: `Backend listening on ${port}` }));
