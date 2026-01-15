// Strapi Database Configuration
// Supports: PostgreSQL (production) or SQLite (local development)

export default ({ env }) => {
  // Determine which database to use
  const dbClient = env('DATABASE_CLIENT', 'postgres');

  if (dbClient === 'sqlite') {
    // SQLite configuration for local development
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

  // PostgreSQL configuration (default for production)
  return {
    connection: {
      client: 'postgres',
      connection: {
        host: env('PGHOST'),
        port: env.int('PGPORT', 5432),
        database: env('PGDATABASE'),
        user: env('PGUSER'),
        password: env('PGPASSWORD'),
        ssl: env.bool('DATABASE_SSL', false) ? { rejectUnauthorized: false } : false,
      },
      pool: {
        min: 2,
        max: 20,
        acquireTimeoutMillis: 30000,
        idleTimeoutMillis: 30000,
      },
      acquireConnectionTimeout: 60000,
    },
  };
};
