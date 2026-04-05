/**
 * mongoModels.js
 * Mongoose schemas and models for MongoDB
 */
const mongoose = require('mongoose');

// Define the Todo schema
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Create and export the Todo model
const Todo = mongoose.model('Todo', todoSchema);

module.exports = {
  Todo,
  todoSchema,
};
