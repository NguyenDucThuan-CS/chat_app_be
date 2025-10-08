# Todo App Setup Guide

This guide will help you set up the Todo app with Prisma ORM and PostgreSQL.

## 🚀 Quick Setup

### Option 1: Using Supabase (Recommended for beginners)

1. **Create a Supabase account**: Go to [https://supabase.com](https://supabase.com)
2. **Create a new project**
3. **Get your database URL**:
   - Go to Settings → Database
   - Copy the connection string
   - Replace `[YOUR-PASSWORD]` with your actual password

4. **Create `.env` file** in the `be` directory:
   ```bash
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   ```

### Option 2: Using Local PostgreSQL

1. **Install PostgreSQL**:
   ```bash
   # macOS with Homebrew
   brew install postgresql
   brew services start postgresql
   
   # Create database
   createdb todoapp
   ```

2. **Create `.env` file**:
   ```bash
   DATABASE_URL="postgresql://postgres:password@localhost:5432/todoapp?schema=public"
   ```

### Option 3: Using Docker PostgreSQL

1. **Run PostgreSQL in Docker**:
   ```bash
   docker run --name postgres-todo -e POSTGRES_PASSWORD=password -e POSTGRES_DB=todoapp -p 5432:5432 -d postgres:15
   ```

2. **Create `.env` file**:
   ```bash
   DATABASE_URL="postgresql://postgres:password@localhost:5432/todoapp?schema=public"
   ```

## 🗄️ Database Setup

Once you have your database URL configured:

1. **Run database migrations**:
   ```bash
   cd be
   npx prisma migrate dev --name init
   ```

2. **Seed the database** (optional):
   ```bash
   npx prisma db seed
   ```

## 🚀 Running the Application

1. **Install dependencies**:
   ```bash
   cd be
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run start:dev
   ```

3. **The API will be available at**: `http://localhost:3000`

## 📚 API Endpoints

### Todos
- `GET /todos` - Get all todos
- `POST /todos` - Create a new todo
- `GET /todos/:id` - Get a specific todo
- `PATCH /todos/:id` - Update a todo
- `PATCH /todos/:id/toggle` - Toggle todo completion
- `DELETE /todos/:id` - Delete a todo

### Example API Usage

#### Create a todo:
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Prisma", "description": "Study Prisma ORM"}'
```

#### Get all todos:
```bash
curl http://localhost:3000/todos
```

#### Update a todo:
```bash
curl -X PATCH http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

#### Toggle completion:
```bash
curl -X PATCH http://localhost:3000/todos/1/toggle
```

#### Delete a todo:
```bash
curl -X DELETE http://localhost:3000/todos/1
```

## 🔧 Database Management

### View your data:
```bash
npx prisma studio
```

### Reset database:
```bash
npx prisma migrate reset
```

### Deploy migrations:
```bash
npx prisma migrate deploy
```

## 🎯 Next Steps

1. **Set up your database** using one of the options above
2. **Create your `.env` file** with the DATABASE_URL
3. **Run migrations** to create the database schema
4. **Start the server** and test the API endpoints
5. **Use Prisma Studio** to view and manage your data

## 🐛 Troubleshooting

### Common Issues:

1. **Database connection error**: Check your DATABASE_URL in `.env`
2. **Migration failed**: Make sure your database is running and accessible
3. **Prisma client not found**: Run `npx prisma generate`

### Getting Help:
- Prisma Docs: https://www.prisma.io/docs/
- NestJS Docs: https://docs.nestjs.com/
- Supabase Docs: https://supabase.com/docs
