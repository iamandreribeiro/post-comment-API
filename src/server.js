import app from './app.js';
import sequelize from './database/config.js';

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    await sequelize.sync({ force: false });
    console.log('Database synchronized.');
    const { PORT } = process.env;
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  } catch (error) {
    console.error('Unnable to connect to database', error);
    process.exit(1);
  }
}

startServer();
