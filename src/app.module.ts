import { APP_PIPE } from '@nestjs/core'; // 用來在模組裡註冊全域 Pipe
import {
  Module,
  ValidationPipe,
  MiddlewareConsumer,
  NestModule,
} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ReportsModule } from './reports/reports.module';
import { User } from './users/user.entity';
import { Report } from './reports/report.entity';
import cookieSession from 'cookie-session';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User, Report],

      // 只在開發環境使用，用途是自動同步資料庫結構，生產環境應該設置為 false以避免意外修改資料庫結構
      synchronize: true,
    }),
    UsersModule,
    ReportsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        // 自動刪除DTO中不存在的屬性
        whitelist: true,
      }),
    },
  ],
})
export class AppModule implements NestModule {
  // 在每個應用程式請求都加入 cookieSession
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(cookieSession({ keys: ['your-secret-key'] })).forRoutes('*'); // 針對所有路由都應用 cookieSession也可以只指定部分路由，例如 .forRoutes('users') 或 .forRoutes(UsersController)
  }
}
