import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../../database/prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { UserRole } from '../../../generated/client/enums';

describe('UsersService', () => {
  let service: UsersService;
  let prismaMock: any;

  beforeEach(async () => {
    prismaMock = {
      user: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    // prismaMock.user.findMany.mockResolvedValue([
    //   {
    //     id: '1',
    //     name: 'Kleber',
    //     email: 'kleber@email.com',
    //     role: UserRole.ADMIN,
    //   },
    // ]);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  // it('should be defined', () => {
  //   expect(service).toBeDefined();
  // });

  it('should return all users', async () => {
    // Arrange
    prismaMock.user.findMany.mockResolvedValue([
      {
        id: '1',
        name: 'Kleber',
        email: 'kleber@email.com',
        role: UserRole.ADMIN,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    // Act
    const users = await service.findAll();

    // Assert
    expect(users).toHaveLength(1);
    expect(users[0].name).toBe('Kleber');
    expect(prismaMock.user.findMany).toHaveBeenCalledTimes(1);
    expect(prismaMock.user.findMany).toHaveBeenCalledWith();
  });

  it('should return one user', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: '1',
      name: 'Kleber',
      email: 'kleber@email.com',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const user = await service.findOne('1');

    expect(user.name).toBe('Kleber');
    expect(prismaMock.user.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });

  it('should throw NotFoundException when user does not exist', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);

    await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
  });

  it('should create a new user', async () => {
    prismaMock.user.create.mockResolvedValue({
      id: '1',
      name: 'Kleber',
      email: 'kleber@email.com',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const user = await service.create({
      name: 'Kleber',
      email: 'kleber@email.com',
      role: UserRole.ADMIN,
    });

    expect(user.name).toBe('Kleber');
    expect(prismaMock.user.create).toHaveBeenCalledWith({
      data: {
        name: 'Kleber',
        email: 'kleber@email.com',
        role: UserRole.ADMIN,
      },
    });
  });

  it('should update an existing user', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: '1',
      name: 'Kleber',
      email: 'kleber@email.com',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    prismaMock.user.update.mockResolvedValue({
      id: '1',
      name: 'Kleber Updated',
      email: 'kleber.updated@email.com',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const user = await service.update('1', {
      name: 'Kleber Updated',
      email: 'kleber.updated@email.com',
      role: UserRole.ADMIN,
    });

    expect(user.name).toBe('Kleber Updated');
    expect(prismaMock.user.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: {
        name: 'Kleber Updated',
        email: 'kleber.updated@email.com',
        role: UserRole.ADMIN,
      },
    });
  });

  it('should delete an existing user', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: '1',
      name: 'Kleber',
      email: 'kleber@email.com',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    prismaMock.user.delete.mockResolvedValue({
      id: '1',
      name: 'Kleber',
      email: 'kleber@email.com',
      role: UserRole.ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const user = await service.remove('1');

    expect(user.name).toBe('Kleber');
    expect(prismaMock.user.delete).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });
});
