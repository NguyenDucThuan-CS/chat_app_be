# Todo App Backend

A simple Todo application built with NestJS, Prisma ORM, and PostgreSQL.

## 🚀 Features

- ✅ Create, read, update, and delete todos
- ✅ Toggle todo completion status
- ✅ RESTful API endpoints
- ✅ Type-safe database operations with Prisma
- ✅ PostgreSQL database support
- ✅ Docker support for easy setup

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| POST | `/todos` | Create a new todo |
| GET | `/todos/:id` | Get a specific todo |
| PATCH | `/todos/:id` | Update a todo |
| PATCH | `/todos/:id/toggle` | Toggle todo completion |
| DELETE | `/todos/:id` | Delete a todo |

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Language**: TypeScript
- **Container**: Docker

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd chatapp/be
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up the database** (choose one option):

   ### Option A: Using Docker (Recommended)
   ```bash
   docker-compose up -d
   ```

   ### Option B: Using Supabase
   - Create a project at [supabase.com](https://supabase.com)
   - Get your database URL from Settings → Database

   ### Option C: Local PostgreSQL
   ```bash
   # Install PostgreSQL
   brew install postgresql
   brew services start postgresql
   
   # Create database
   createdb todoapp
   ```

4. **Configure environment variables**:
   Create a `.env` file in the `be` directory:
   ```bash
   # For Docker setup
   DATABASE_URL="postgresql://postgres:password@localhost:5432/todoapp?schema=public"
   
   # For Supabase
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   ```

5. **Run database migrations**:
   ```bash
   npm run prisma:migrate
   ```

6. **Seed the database** (optional):
   ```bash
   npm run prisma:seed
   ```

7. **Start the development server**:
   ```bash
   npm run start:dev
   ```

## 🧪 Testing the API

### Using curl:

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

### Using Postman or Insomnia:
Import the API endpoints and test with the base URL: `http://localhost:3000`

## 🗄️ Database Management

### View data with Prisma Studio:
```bash
npm run prisma:studio
```

### Reset database:
```bash
npx prisma migrate reset
```

### Generate Prisma client:
```bash
npm run prisma:generate
```

## 📁 Project Structure

```
be/
├── src/
│   ├── dto/
│   │   └── todo.dto.ts          # Data Transfer Objects
│   ├── prisma.service.ts         # Prisma service
│   ├── todo.controller.ts        # Todo controller
│   ├── todo.service.ts           # Todo service
│   ├── todo.controller.spec.ts   # Todo controller tests
│   ├── app.module.ts             # Main app module
│   ├── app.controller.ts         # App controller
│   └── app.service.ts            # App service
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Database seed script
├── docker-compose.yml            # Docker setup
├── SETUP-GUIDE.md                # Detailed setup guide
└── package.json                  # Dependencies and scripts
```

## 🔧 Available Scripts

- `npm run start:dev` - Start development server
- `npm run build` - Build the application
- `npm run start:prod` - Start production server
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:seed` - Seed the database
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

## 🌐 Deployment

The application can be deployed to various platforms:

- **Railway**: Connect your GitHub repo
- **Render**: Use Docker deployment
- **Heroku**: Add PostgreSQL addon
- **DigitalOcean**: Use App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.