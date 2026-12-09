import { neon } from '@neondatabase/serverless';
import { env } from '@/env/env.server';

export const sql = neon(env.DATABASE_URL);
