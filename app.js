require('dotenv').config();
const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const createDatabaseProvider = require('./lib/database/createDatabaseProvider');

const app = express();
const PORT = process.env.PORT || 3000;

let db;
try {
  db = createDatabaseProvider();
} catch (error) {
  console.error('Failed to initialize database provider:', error.message);
  process.exit(1);
}

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.engine(
  'hbs',
  engine({
    extname: 'hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'views', 'partials'),
    helpers: {
      eq: (a, b) => a === b,
      not: (val) => !val,
      ifCompleted: function (completed, options) {
        return completed ? options.fn(this) : options.inverse(this);
      },
      formatDate: (date) => {
        if (!date) return '';
        return new Date(date).toLocaleDateString('en-US', {
          year: 'numeric', month: 'short', day: 'numeric'
        });
      }
    },
  })
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// GET / - Display all todos
app.get('/', async (req, res) => {
  try {
    const todos = await db.getTodos();
    const plainTodos = todos.map(t => t.toObject ? t.toObject() : t);
    res.render('index', { todos: plainTodos });
  } catch (error) {
    console.error('Error loading todos:', error);
    res.status(500).render('error', { message: 'Error loading todos', error });
  }
});

// GET /add - Display add todo form
app.get('/add', (req, res) => {
  res.render('add');
});

// POST /add - Create a new todo
app.post('/add', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || title.trim() === '') {
      return res.status(400).render('add', { error: 'Title is required', title, description });
    }
    await db.createTodo({
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: false,
    });
    res.redirect('/');
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).render('error', { message: 'Error creating todo', error });
  }
});

// POST /toggle/:id - Toggle todo completion status
app.post('/toggle/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await db.getTodoById(id);
    if (!todo) {
      return res.status(404).render('error', { message: 'Todo not found' });
    }
    await db.updateTodo(id, { completed: !todo.completed });
    res.redirect('/');
  } catch (error) {
    console.error('Error toggling todo:', error);
    res.status(500).render('error', { message: 'Error updating todo', error });
  }
});

// GET /edit/:id - Display edit form
app.get('/edit/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await db.getTodoById(id);
    if (!todo) {
      return res.status(404).render('error', { message: 'Todo not found' });
    }
    const plainTodo = todo.toObject ? todo.toObject() : todo;
    res.render('edit', { todo: plainTodo });
  } catch (error) {
    console.error('Error loading todo for edit:', error);
    res.status(500).render('error', { message: 'Error loading todo', error });
  }
});

// POST /edit/:id - Update a todo
app.post('/edit/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    if (!title || title.trim() === '') {
      const todo = await db.getTodoById(id);
      const plainTodo = todo.toObject ? todo.toObject() : todo;
      return res.status(400).render('edit', { todo: plainTodo, error: 'Title is required' });
    }
    await db.updateTodo(id, {
      title: title.trim(),
      description: description ? description.trim() : '',
    });
    res.redirect('/');
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).render('error', { message: 'Error updating todo', error });
  }
});

// POST /delete/:id - Delete a todo
app.post('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await db.getTodoById(id);
    if (!todo) {
      return res.status(404).render('error', { message: 'Todo not found' });
    }
    await db.deleteTodo(id);
    res.redirect('/');
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).render('error', { message: 'Error deleting todo', error });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', { message: 'Page not found' });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).render('error', { message: 'An unexpected error occurred', error });
});

app.listen(PORT, async () => {
  try {
    if (db.verifyConnection) await db.verifyConnection();
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  } catch (error) {
    console.error('Warning: Database connection failed:', error.message);
  }
});

process.on('SIGINT', async () => {
  console.log('\n📴 Shutting down gracefully...');
  if (db.disconnect) await db.disconnect();
  process.exit(0);
});

module.exports = app;