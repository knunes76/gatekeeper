import { ConfigService } from '@nestjs/config';

export function buildDatabaseUrl(config: ConfigService): string {
  const url = new URL('postgresql://');

  url.hostname = config.getOrThrow('POSTGRES_HOST');
  url.port = config.getOrThrow('POSTGRES_PORT');
  url.pathname = config.getOrThrow('POSTGRES_DB');
  url.username = config.getOrThrow('POSTGRES_USER');
  url.password = config.getOrThrow('POSTGRES_PASSWORD');
  url.searchParams.set('schema', 'public');

  return url.toString();
}
