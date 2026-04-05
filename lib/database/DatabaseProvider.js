/**
 * DatabaseProvider.js
 * Abstract base class that defines the interface for all database providers
 */
class DatabaseProvider {
  /**
   * Fetch all todos
   * @returns {Promise<Array>}
   */
  async getTodos() {
    throw new Error('getTodos() must be implemented by subclass');
  }

  /**
   * Create a new todo
   * @param {Object} todoData - The todo object with title and optional description
   * @returns {Promise<Object>}
   */
  async createTodo(todoData) {
    throw new Error('createTodo() must be implemented by subclass');
  }

  /**
   * Update an existing todo
   * @param {string|number} id - The todo ID
   * @param {Object} updateData - The data to update
   * @returns {Promise<Object>}
   */
  async updateTodo(id, updateData) {
    throw new Error('updateTodo() must be implemented by subclass');
  }

  /**
   * Delete a todo
   * @param {string|number} id - The todo ID
   * @returns {Promise<boolean>}
   */
  async deleteTodo(id) {
    throw new Error('deleteTodo() must be implemented by subclass');
  }

  /**
   * Get a single todo by ID
   * @param {string|number} id - The todo ID
   * @returns {Promise<Object|null>}
   */
  async getTodoById(id) {
    throw new Error('getTodoById() must be implemented by subclass');
  }
}

module.exports = DatabaseProvider;
