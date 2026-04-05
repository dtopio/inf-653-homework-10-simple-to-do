***

# Homework 10 — Todo App with Factory Pattern

A simple todo app built with Node.js and Express. The main focus of this project is the **Factory Design Pattern** — the app can switch between MongoDB and Supabase just by changing one line in the `.env` file.

## Tech Stack

- Node.js + Express.js
- Handlebars (express-handlebars)
- MongoDB Atlas (NoSQL)
- Supabase / PostgreSQL (Relational)
- dotenv

## Project Structure

```
.
├── lib/
│   └── database/
│       ├── DatabaseProvider.js        # Base class
│       ├── MongoDBProvider.js
│       ├── SupabaseProvider.js
│       ├── createDatabaseProvider.js  # Factory function
│       └── models/
│           ├── mongoModels.js
│           └── supabaseModels.js
├── views/
│   ├── layouts/main.hbs
│   ├── index.hbs
│   ├── add.hbs
│   ├── edit.hbs
│   └── error.hbs
├── public/css/style.css
├── app.js
├── .env.example
└── README.md
```

## Setup

```bash
npm install
cp .env.example .env
# fill in your credentials, then:
npm run dev
```

## Environment Variables

```env
PORT=3000
DB_TYPE=mongodb        # switch to "supabase" to use Supabase

MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/todos
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=your_anon_key
```

Both databases need to be configured even if you're only using one at a time.

## Database Setup

### MongoDB Atlas
1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a database user and copy the connection string
3. Under **Network Access**, add `0.0.0.0/0` to allow connections from anywhere
4. Paste the connection string as `MONGO_URI`

### Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Run this in the SQL Editor:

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
ON todos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

3. Go to **Settings → API** and copy the project URL and anon key

## Switching Databases

Change `DB_TYPE` in `.env` and restart the server. That's it — the factory handles the rest.

## Routes

| Method | Path | Description |
|---|---|---|
| GET | `/` | Todo list |
| GET | `/add` | Add form |
| POST | `/add` | Create todo |
| GET | `/edit/:id` | Edit form |
| POST | `/edit/:id` | Update todo |
| POST | `/toggle/:id` | Toggle complete |
| POST | `/delete/:id` | Delete todo |

## Troubleshooting

- **MongoDB won't connect** — check your IP whitelist under Network Access in Atlas
- **Port in use** — change `PORT` in `.env` or run `PORT=3001 npm start`
- **Supabase errors** — make sure the `todos` table was created and your keys are correct

***

> Don't commit `.env` — use `.env.example` as the template instead.

***