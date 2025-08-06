import app from './src/app';
import Bun from 'bun';

const port = process.env.PORT || 3030;

Bun.serve({
  port: parseInt(port),
  fetch: app.fetch,
});

console.log(`🚀 HiAnime API server running on port ${port}`);
