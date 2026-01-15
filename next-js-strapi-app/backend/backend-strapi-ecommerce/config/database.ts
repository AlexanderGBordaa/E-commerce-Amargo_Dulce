// Strapi Database Configuration
// Supports: PostgreSQL (production/Railway) or SQLite (local development)

export default ({ env }) => {
  // For Railway: Variables are auto-injected
  // For local: Use DATABASE_CLIENT=postgres or DATABASE_CLIENT=sqlite
  
  const client = env('DATABASE_CLIENT', 'postgres');

  if (client === 'sqlite') {
    return {
      connection: {
        client: 'sqlite',
        connection: {
          filename: env('DATABASE_FILENAME', './.tmp/data.db'),
        },
        useNullAsDefault: true,
      },
    };
  }

  // PostgreSQL configuration
  const pgConnection = {
    client: 'postgres',
    connection: {
      host: env('PGHOST', 'localhost'),
      port: env.int('PGPORT', 5432),
      database: env('PGDATABASE', 'railway'),
      user: env('PGUSER', 'postgres'),
      password: env('PGPASSWORD', 'password'),
      ssl: env.bool('DATABASE_SSL', process.env.NODE_ENV === 'production'),
    },
    pool: {
      min: env.int('DB_POOL_MIN', 2),
      max: env.int('DB_POOL_MAX', 20),
      acquireTimeoutMillis: 30000,
      idleTimeoutMillis: 30000,
    },
    acquireConnectionTimeout: 60000,
  };

  return { connection: pgConnection };
};
