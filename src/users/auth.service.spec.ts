import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { describe, beforeEach, it, expect } from '@jest/globals';

describe('AuthService', () => {
  let authService: AuthService;
  let fakeUsersService: Partial<UsersService>;

  beforeEach(async () => {
    // 建立a fake UsersService
    // 使用 Partial<UsersService> ，只提供需要的屬性即可，而不必實作 UsersService 的全部方法（型別上表示部分滿足即可
    fakeUsersService = {
      find: () => Promise.resolve([]),
      create: (email: string, password: string) =>
        Promise.resolve({ id: 1, email, password } as User),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        // provide 表示當 Nest 需要注入 UsersService 時，改用 useValue 指定的 fakeUsersService
        { provide: UsersService, useValue: fakeUsersService },
      ],
    }).compile();

    authService = moduleRef.get<AuthService>(AuthService);
  });

  it('can create an instance of auth service', async () => {
    expect(authService).toBeDefined();
  });

  //
  it('creates a new user with a hashed password', async () => {
    const user = await authService.signUp('test@example.com', 'password');
    expect(user.password).not.toEqual('password');

    const [hash, salt] = user.password.split('.');
    expect(hash).toBeDefined();
    expect(salt).toBeDefined();
  });

  it('throws an error if user signs up with email that is in use', async () => {
    fakeUsersService.find = () =>
      Promise.resolve([
        {
          id: 1,
          email: 'a',
          password: 'hashedPassword',
        } as User,
      ]);

    await expect(
      authService.signUp('test@example.com', 'password'),
    ).rejects.toThrow();
  });

  it('throws if signin is called with an unused email', async () => {
    await expect(
      authService.signIn('test@example.com', 'password'),
    ).rejects.toThrow();
  });
});
