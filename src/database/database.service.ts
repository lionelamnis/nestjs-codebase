import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Pool, PoolClient, QueryResult } from 'pg';
import { databaseConfig } from './database.config';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool: Pool;

  onModuleInit() {
    this.pool = new Pool(databaseConfig());

    this.pool.on('error', (err) => {
      console.error('Unexpected PG client error', err);
    });

    console.log('📦 PostgreSQL pool initialized');
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  /**
   * Execute raw SQL with optional parameters
   */
  async query<T = any>(text: string, params?: any[]): Promise<T[]> {
    const result: QueryResult<T> = await this.pool.query(text, params);
    return result.rows;
  }

  /**
   * Get raw PG client (for transactions etc.)
   */
  async getClient(): Promise<PoolClient> {
    return this.pool.connect(); // remember to release manually
  }

  async testConnection(): Promise<boolean> {
    try {
      const res = await this.pool.query('SELECT 1');
      return res.rowCount === 1;
    } catch (error) {
      console.error('Database connection test failed:', error);
      return false;
    }
  }
}
