import 'dotenv/config';

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/client/client';
import { env } from 'prisma/config';

const databaseUrl = new URL('postgresql://');

databaseUrl.hostname = env('POSTGRES_HOST');
databaseUrl.port = env('POSTGRES_PORT');
databaseUrl.pathname = env('POSTGRES_DB');
databaseUrl.username = env('POSTGRES_USER');
databaseUrl.password = env('POSTGRES_PASSWORD');
databaseUrl.searchParams.set('schema', 'public');

const connectionString =
  `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}` +
  `@${process.env.POSTGRES_HOST}:${process.env.POSTGRES_PORT}` +
  `/${process.env.POSTGRES_DB}?schema=public`;

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  await prisma.$connect();

  console.log('✅ Conectado!');

  const users = await prisma.user.findMany();

  console.table(users);

  await prisma.$disconnect();
}

main().catch(console.error);
