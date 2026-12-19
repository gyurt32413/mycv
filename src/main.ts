import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 移到 app.module.ts 中，因為 e2e 測試不會執行 bootstrap 函數
  // app.use(
  //   cookieSession({
  //     keys: ['your-secret-key'],
  //   }),
  // );

  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     // 自動刪除DTO中不存在的屬性
  //     whitelist: true,
  //   }),
  // );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
