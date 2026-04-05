# Todo App with Factory Pattern - Homework 10

A Node.js Express application that manages a Todo list with persistent storage using two different database paradigms (Relational and NoSQL) and the Factory Design Pattern to switch between them dynamically.

## Features

✨ **Core Features:**
- Create, Read, Update, and Delete todos (CRUD)
- Mark todos as completed
- Edit todo title and description
- Server-rendered UI with Handlebars
- Responsive design

🏗️ **Architecture:**
- Factory Design Pattern for database abstraction
- Support for two database providers:
  - **MongoDB** (NoSQL)
  - **Supabase/PostgreSQL** (Relational)
- Dynamic database selection via environment variable
- Clean separation of concerns

## Tech Stack

- **Backend Framework:** Node.js with Express.js
- **View Engine:** Handlebars (express-handlebars)
- **Databases:**
  - MongoDB Cloud (Atlas)
  - Supabase (PostgreSQL)
- **Environment Management:** dotenv

## Project Structure

```
.
├── lib/
│   └── database/
│       ├── DatabaseProvider.js        # Abstract base class
│       ├── MongoDBProvider.js         # MongoDB implementation
│       ├── SupabaseProvider.js        # Supabase implementation
│       ├── createDatabaseProvider.js  # Factory function
│       └── models/
│           ├── mongoModels.js         # Mongoose schemas
│           └── supabaseModels.js      # Supabase helpers
├── views/
│   ├── layouts/
│   │   └── main.hbs                   # Main layout template
│   ├── index.hbs                      # Todo list page
│   ├── add.hbs                        # Add todo form
│   ├── edit.hbs                       # Edit todo form
│   └── error.hbs                      # Error page
├── public/
│   └── css/
│       └── style.css                  # Styling
├── app.js                             # Main application
├── package.json                       # Dependencies
├── .env.example                       # Environment template
└── README.md                          # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (for MongoDB setup)
- Supabase account (for Supabase setup)

### Steps

1. **Clone/Download the project:**
   ```bash
   cd homework-10-simple-to-do
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure your database** (see [Database Setup](#database-setup))

5. **Start the application:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Database Setup

### Option 1: MongoDB Atlas (Default)

1. **Create a MongoDB Atlas account:**
   - Visit [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account

2. **Create a cluster:**
   - Click "Build a Cluster"
   - Choose the free tier
   - Select your region
   - Click "Create Cluster"

3. **Get your connection string:**
   - Click "Connect"
   - Choose "Drivers"
   - Copy the connection string

4. **Update `.env`:**
   ```env
   DB_TYPE=mongodb
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app?retryWrites=true&w=majority
   ```

5. **Replace the following in the connection string:**
   - `username` - Your MongoDB username
   - `password` - Your MongoDB password
   - `cluster` - Your cluster name

### Option 2: Supabase

1. **Create a Supabase account:**
   - Visit [https://supabase.com](https://supabase.com)
   - Sign up with GitHub or email

2. **Create a new project:**
   - Click "New Project"
   - Choose your region
   - Set a strong database password
   - Click "Create new project"

3. **Create the todos table:**
   - Go to the SQL Editor
   - Click "New Query"
   - Run the following SQL:
   ```sql
   CREATE TABLE todos (
     id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
     title VARCHAR(255) NOT NULL,
     description TEXT DEFAULT '',
     completed BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   CREATE OR REPLACE FUNCTION update_updated_at_column()
   RETURNS TRIGGER AS $$
   BEGIN
       NEW.updated_at = CURRENT_TIMESTAMP;
       RETURN NEW;
   END;
   $$ LANGUAGE plpgsql;

   CREATE TRIGGER update_todos_updated_at BEFORE UPDATE
   ON todos FOR EACH ROW
   EXECUTE FUNCTION update_updated_at_column();
   ```

4. **Get your API keys:**
   - Go to "Settings" → "API"
   - Copy your Project URL and anon key

5. **Update `.env`:**
   ```env
   DB_TYPE=supabase
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your-anon-key
   ```

## Usage

### Adding a Todo
1. Click "+ Add New Todo"
2. Enter a title (required)
3. Optionally add a description
4. Click "Create Todo"

### Completing a Todo
1. Click "✓ Complete" on a todo
2. The todo will be marked as done

### Editing a Todo
1. Click "✏️ Edit" on a todo
2. Modify the title and/or description
3. Click "Update Todo"

### Deleting a Todo
1. Click "🗑️ Delete" on a todo
2. Confirm the deletion

## Switching Databases

To switch between MongoDB and Supabase:

1. Update the `DB_TYPE` in your `.env` file:
   ```env
   DB_TYPE=mongodb  # or supabase
   ```

2. Ensure all required environment variables are set
3. Restart the application
4. The factory pattern will automatically instantiate the correct provider

The application uses the **Factory Pattern** to abstract database logic:
- `createDatabaseProvider.js` reads `DB_TYPE` and returns the appropriate provider
- Controllers don't need to know which database is being used
- Easy to add new database providers in the future

## API Endpoints

| Method | Endpoint        | Description           |
|--------|-----------------|----------------------|
| GET    | `/`             | Display all todos     |
| GET    | `/add`          | Show add todo form    |
| POST   | `/add`          | Create a new todo     |
| GET    | `/edit/:id`     | Show edit form        |
| POST   | `/edit/:id`     | Update a todo         |
| POST   | `/toggle/:id`   | Toggle completion     |
| POST   | `/delete/:id`   | Delete a todo         |

## Environment Variables

```env
# Server Port
PORT=3000

# Database Type (mongodb or supabase)
DB_TYPE=mongodb

# MongoDB
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/todo?retryWrites=true

# Supabase
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=xxxxxx_your_key_xxxxxx
```

## Factory Pattern Implementation

The Factory Pattern is implemented in three key components:

### 1. **DatabaseProvider.js** (Abstract Base Class)
Defines the interface that all database providers must implement:
```javascript
class DatabaseProvider {
  async getTodos() { ... }
  async getTodoById(id) { ... }
  async createTodo(todoData) { ... }
  async updateTodo(id, updateData) { ... }
  async deleteTodo(id) { ... }
}
```

### 2. **MongoDBProvider.js & SupabaseProvider.js** (Concrete Implementations)
Extend `DatabaseProvider` and implement database-specific logic:
```javascript
class MongoDBProvider extends DatabaseProvider {
  async getTodos() {
    return await Todo.find({}).sort({ createdAt: -1 });
  }
  // ... other methods
}
```

### 3. **createDatabaseProvider.js** (Factory Function)
Reads `DB_TYPE` and instantiates the appropriate provider:
```javascript
function createDatabaseProvider() {
  const dbType = process.env.DB_TYPE || 'mongodb';
  
  if (dbType === 'mongodb') {
    return new MongoDBProvider(process.env.MONGO_URI);
  } else if (dbType === 'supabase') {
    return new SupabaseProvider(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
  }
}
```

### Benefits:
- **Loose Coupling:** Controllers don't depend on specific database implementations
- **Easy Testing:** Can mock database providers
- **Extensibility:** New database providers can be added without modifying app.js
- **Configuration-Driven:** Database selection via environment variable

## Error Handling

The application includes error handling for:
- Database connection failures
- Invalid form submissions
- Missing todos
- Network errors

Errors are displayed to the user with helpful messages.

## Troubleshooting

### Connection Issues

**MongoDB Connection Error:**
- Verify your connection string includes the correct username and password
- Check that your IP is whitelisted in MongoDB Atlas (Security → Network Access)
- Ensure the database name in the connection string is correct

**Supabase Connection Error:**
- Verify your project URL and anon key are correct
- Check that your browser can reach the Supabase server
- Ensure the `todos` table has been created

### Port Already in Use

If port 3000 is already in use:
```bash
PORT=3001 npm start
```

Or change the PORT in `.env`:
```env
PORT=3001
```

## Bonus Features (Optional)

The current implementation maintains a global todo list. To implement user authentication and user-specific todos:

1. Add user authentication using a package like `passport.js`
2. Add a `userId` field to todos
3. Filter todos by logged-in user
4. Update routes to require authentication

## License

MIT

## Author

Created for INF 653 - Backend Development

---

**Note:** Never commit the `.env` file to version control. Use `.env.example` as a template.
