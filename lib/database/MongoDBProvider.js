/**
 * MongoDBProvider.js
 * Implements DatabaseProvider for MongoDB using Mongoose
 */
const DatabaseProvider = require('./DatabaseProvider');
const { Todo } = require('./models/mongoModels');
const mongoose = require('mongoose');

class MongoDBProvider extends DatabaseProvider {
  constructor(mongoUri) {
    super();
    this.mongoUri = mongoUri;
    this.isConnected = false;
  }

  /**
   * Connect to MongoDB
   */
  async connect() {
    try {
      if (!this.isConnected) {
        await mongoose.connect(this.mongoUri);
        this.isConnected = true;
        console.log('✓ Connected to MongoDB');
      }
    } catch (error) {
      console.error('✗ MongoDB connection error:', error.message);
      throw error;
    }
  }

  /**
   * Fetch all todos
   */
  async getTodos() {
    try {
      await this.connect();
      return await Todo.find({}).sort({ createdAt: -1 });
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
      await this.connect();
      return await Todo.findById(id);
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
      await this.connect();
      const todo = new Todo({
        title: todoData.title,
        description: todoData.description || '',
        completed: todoData.completed || false,
      });
      return await todo.save();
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
      await this.connect();
      return await Todo.findByIdAndUpdate(id, updateData, { new: true });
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
      await this.connect();
      const result = await Todo.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }

  /**
   * Close the connection
   */
  async disconnect() {
    try {
      if (this.isConnected) {
        await mongoose.disconnect();
        this.isConnected = false;
        console.log('✓ Disconnected from MongoDB');
      }
    } catch (error) {
      console.error('Error disconnecting from MongoDB:', error);
    }
  }
}

module.exports = MongoDBProvider;
