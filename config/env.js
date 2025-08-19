const dotenv = require('dotenv');
dotenv.config(); // loads .env into process.env

const { cleanEnv, str, port } = require('envalid');

const env = cleanEnv(process.env, {
  NODE_ENV: str({ choices: ['development', 'test', 'production'], default: 'development' }),
  PORT: port({ default: 3000 }),
  MONGODB_URI: str(), // required
});

module.exports = env;
