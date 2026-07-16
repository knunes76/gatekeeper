import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

const databaseUrl = new URL('postgresql://');

databaseUrl.hostname = env('POSTGRES_HOST');
databaseUrl.port = env('POSTGRES_PORT');
databaseUrl.pathname = env('POSTGRES_DB');
databaseUrl.username = env('POSTGRES_USER');
databaseUrl.password = env('POSTGRES_PASSWORD');
databaseUrl.searchParams.set('schema', 'public');

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: databaseUrl.toString(),
  },
});