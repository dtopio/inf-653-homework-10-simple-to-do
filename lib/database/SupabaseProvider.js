/**
 * SupabaseProvider.js
 * Implements DatabaseProvider for Supabase (PostgreSQL)
 */
const DatabaseProvider = require('./DatabaseProvider');
const { createClient } = require('@supabase/supabase-js');

class SupabaseProvider extends DatabaseProvider {
  constructor(supabaseUrl, supabaseKey) {
    super();
    this.supabaseUrl = supabaseUrl;
    this.supabaseKey = supabaseKey;
    this.client = createClient(supabaseUrl, supabaseKey);
    this.tableName = 'todos';
  }

  /**
   * Verify connection to Supabase
   */
  async verifyConnection() {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .select('count', { count: 'exact' })
        .limit(1);

      if (error) {
        throw new Error(error.message);
      }
      console.log('✓ Connected to Supabase');
      return true;
    } catch (error) {
      console.error('✗ Supabase connection error:', error.message);
      throw error;
    }
  }

  /**
   * Fetch all todos
   */
  async getTodos() {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  }

  /**
   * Get a single todo by ID
   */
  async getTodoById(id) {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return data;
    } catch (error) {
      console.error('Error fetching todo:', error);
      throw error;
    }
  }

  /**
   * Create a new todo
   */
  async createTodo(todoData) {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .insert([
          {
            title: todoData.title,
            description: todoData.description || '',
            completed: todoData.completed || false,
          },
        ])
        .select();

      if (error) {
        throw new Error(error.message);
      }

      return data[0];
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  }

  /**
   * Update an existing todo
   */
  async updateTodo(id, updateData) {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .update(updateData)
        .eq('id', id)
        .select();

      if (error) {
        throw new Error(error.message);
      }

      return data[0];
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  }

  /**
   * Delete a todo
   */
  async deleteTodo(id) {
    try {
      const { error } = await this.client
        .from(this.tableName)
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(error.message);
      }

      return true;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }
}

module.exports = SupabaseProvider;
