const dotenv = require('dotenv').config({ path: './config.env' });
const mongoose = require('mongoose');

process.on('uncaughtException', (err) => {
  console.log(err.name, err.message);
  console.log('Uncaught Exception... Shutting Down');
  process.exit(1);
});

const app = require('./app');
const db = process.env.DATABASE.replace(
  '<db_password>',
  process.env.DATABASE_PASSWORD
);
mongoose.connect(db).then(() => {
  console.log('Database is connected');
});

const port = 3000;
const server = app.listen(port, () => {
  console.log(`U r running in port ${port}...`);
});

process.on('unhandledRejection', (err) => {
  console.log(err.name, err.message);
  console.log('Unhandled Rejection... Shutting Down');
  server.close(() => {
    process.exit(1);
  });
});
