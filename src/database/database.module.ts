import { Module } from '@nestjs/common';
import { DATABASE_CONNECTION_STRING } from './lib/constants';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './schema';

@Module({
  providers: [
    {
      provide: DATABASE_CONNECTION_STRING,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const pool = new Pool({
          connectionString: configService.getOrThrow<string>('DATABASE_URL'),
        });
        return drizzle(pool, {
          schema: schema,
          casing: 'snake_case',
        });
      },
    },
  ],
  exports: [DATABASE_CONNECTION_STRING],
})
export class DatabaseModule {}
