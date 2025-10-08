import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create some sample todos
  const todos = await Promise.all([
    prisma.todo.create({
      data: {
        title: 'Learn Prisma ORM',
        description: 'Study Prisma ORM documentation and examples',
        completed: false,
      },
    }),
    prisma.todo.create({
      data: {
        title: 'Build Todo API',
        description: 'Create REST API endpoints for todo management',
        completed: true,
      },
    }),
    prisma.todo.create({
      data: {
        title: 'Deploy to Production',
        description: 'Deploy the todo app to a cloud platform',
        completed: false,
      },
    }),
  ]);

  console.log('Created todos:', todos);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
