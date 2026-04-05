/**
 * supabaseModels.js
 * Supabase specific model definitions and helpers
 */

/**
 * Initialize Supabase tables (run migrations)
 * This function defines the structure expected from Supabase
 */
const initializeSupabaseTables = () => {
  // SQL to be executed in Supabase dashboard:
  // CREATE TABLE todos (
  //   id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  //   title VARCHAR(255) NOT NULL,
  //   description TEXT DEFAULT '',
  //   completed BOOLEAN DEFAULT FALSE,
  //   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  //   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  // );
  //
  // CREATE OR REPLACE FUNCTION update_updated_at_column()
  // RETURNS TRIGGER AS $$
  // BEGIN
  //     NEW.updated_at = CURRENT_TIMESTAMP;
  //     RETURN NEW;
  // END;
  // $$ LANGUAGE plpgsql;
  //
  // CREATE TRIGGER update_todos_updated_at BEFORE UPDATE
  // ON todos FOR EACH ROW
  // EXECUTE FUNCTION update_updated_at_column();
};

/**
 * Todo model structure for Supabase
 */
const TodoModel = {
  tableName: 'todos',
  fields: {
    id: 'bigint',
    title: 'varchar(255)',
    description: 'text',
    completed: 'boolean',
    created_at: 'timestamp',
    updated_at: 'timestamp',
  },
};

module.exports = {
  initializeSupabaseTables,
  TodoModel,
};
