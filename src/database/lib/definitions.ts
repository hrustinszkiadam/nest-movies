import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../schema/';

export type TDatabase = NodePgDatabase<typeof schema>;
