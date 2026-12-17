import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { describe, beforeEach, it, expect } from '@jest/globals';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeAuthService: AuthService;
  let fakeUsersService: Partial<UsersService>;

  beforeEach(async () => {
    fakeAuthService = {
      signIn: (email: string, password: string) => {
        return Promise.resolve({ id: 1, email, password }) as Promise<User>;
      },
    } as AuthService;
    fakeUsersService = {
      find: (email: string) => {
        return Promise.resolve([
          {
            id: 1,
            email,
            password: 'hashed_password',
          },
        ] as User[]);
      },
      findOne: (id: number) => {
        return Promise.resolve({
          id,
          email: 'user@example.com',
          password: 'hashed_password',
        } as User);
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersController,
        {
          provide: AuthService,
          useValue: fakeAuthService,
        },
        {
          provide: UsersService,
          useValue: fakeUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAllUsers should return user list', async () => {
    const users = await controller.findAllUsers('user@example.com');
    expect(users.length).toEqual(1);
    expect(users[0].email).toEqual('user@example.com');
  });

  it('findOneUser should return user', async () => {
    const user = await controller.findUser('1');
    expect(user.id).toEqual(1);
    expect(user.email).toEqual('user@example.com');
  });

  it('signin updates session object and returns user', async () => {
    let session = { userId: 123 }; // 假設 session 是一個空對象

    const user = await controller.signIn(
      { email: 'user@example.com', password: 'password' },
      session,
    );
    expect(user.id).toEqual(1);
    expect(session.userId).toEqual(1);
  });
});
