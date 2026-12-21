import { describe, beforeEach, afterEach, it, expect } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('Authentication System', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  // Windows 作業系統的限制，只要還有 handle 開著這個檔案就刪不掉
  afterEach(async () => {
    await app.close();
  });

  it('handles a signup request', () => {
    const EMAIL = 'test123@gmail.com';

    return request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email: EMAIL, password: '12345678' })
      .expect(201)
      .then((res) => {
        const { id, email } = res.body;
        expect(id).toBeDefined();
        expect(email).toBe(EMAIL);
      });
  });
});
