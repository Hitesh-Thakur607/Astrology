const dotenv = require('dotenv');
const app = require('./app');
const connectDB = require('./utils/connectDB');

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB(process.env.MONGO_URI);

  app.listen(PORT, () => {
    process.stdout.write(`Server running on port ${PORT}\n`);
  });
}

startServer().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exit(1);
});