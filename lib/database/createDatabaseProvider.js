/**
 * createDatabaseProvider.js
 * Factory function that creates and returns the appropriate database provider
 * based on the DB_TYPE environment variable
 */
const MongoDBProvider = require('./MongoDBProvider');
const SupabaseProvider = require('./SupabaseProvider');

/**
 * Factory function to create a database provider
 * @returns {DatabaseProvider} The appropriate database provider instance
 * @throws {Error} If DB_TYPE is not supported or required env vars are missing
 */
function createDatabaseProvider() {
  const dbType = process.env.DB_TYPE || 'mongodb';

  switch (dbType.toLowerCase()) {
    case 'mongodb': {
      const mongoUri = process.env.MONGO_URI;
      if (!mongoUri) {
        throw new Error(
          'MONGO_URI environment variable is required for MongoDB provider'
        );
      }
      console.log(`📦 Using MongoDB provider`);
      return new MongoDBProvider(mongoUri);
    }

    case 'supabase': {
      const supabaseUrl = process.env.SUPABASE_URL;
      const supabaseKey = process.env.SUPABASE_KEY;

      if (!supabaseUrl || !supabaseKey) {
        throw new Error(
          'SUPABASE_URL and SUPABASE_KEY environment variables are required for Supabase provider'
        );
      }
      console.log(`📦 Using Supabase provider`);
      return new SupabaseProvider(supabaseUrl, supabaseKey);
    }

    default:
      throw new Error(
        `Unsupported DB_TYPE: ${dbType}. Supported types: mongodb, supabase`
      );
  }
}

module.exports = createDatabaseProvider;
