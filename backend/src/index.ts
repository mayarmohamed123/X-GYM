import { sequelize } from './config/database.js';
import { env } from './config/env.js';
import './models/index.js';
import { app } from './app.js';

async function main() {
  await sequelize.authenticate();
  app.listen(env.port, () => {
    console.log(`X-Gym API listening on http://localhost:${env.port}`);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
