import { rm } from 'fs/promises';
import { join } from 'path';

const dbPath = join(__dirname, '..', 'test.sqlite');

global.beforeEach(async () => {
  await rm(dbPath, { force: true });
});

global.afterAll(async () => {
  await rm(dbPath, { force: true });
});
