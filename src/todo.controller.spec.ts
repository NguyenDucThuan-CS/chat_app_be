import { Test, TestingModule } from '@nestjs/testing';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { PrismaService } from './prisma.service';

describe('TodoController', () => {
  let controller: TodoController;
  let service: TodoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoController],
      providers: [
        TodoService,
        {
          provide: PrismaService,
          useValue: {
            todo: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    controller = module.get<TodoController>(TodoController);
    service = module.get<TodoService>(TodoService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a todo', async () => {
    const createTodoDto = { title: 'Test Todo', description: 'Test Description' };
    const expectedResult = { id: 1, ...createTodoDto, completed: false, createdAt: new Date(), updatedAt: new Date() };

    jest.spyOn(service, 'create').mockResolvedValue(expectedResult);

    const result = await controller.create(createTodoDto);
    expect(result).toEqual(expectedResult);
  });

  it('should find all todos', async () => {
    const expectedResult = [
      { id: 1, title: 'Todo 1', description: 'Description 1', completed: false, createdAt: new Date(), updatedAt: new Date() },
      { id: 2, title: 'Todo 2', description: 'Description 2', completed: true, createdAt: new Date(), updatedAt: new Date() },
    ];

    jest.spyOn(service, 'findAll').mockResolvedValue(expectedResult);

    const result = await controller.findAll();
    expect(result).toEqual(expectedResult);
  });
});
