// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { json, urlencoded } from 'express'; // <-- 1. Import express

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get('PORT');

  // --- 2. Thêm 2 dòng này ---
  // Đặt giới hạn (limit) cao để tránh lỗi body quá lớn
  app.enableCors({
    // (An toàn hơn cho production)
    origin: 'http://localhost:3001', // (Hoặc cổng Next.js của bạn)
  });
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ extended: false, limit: '50mb' })); // <-- Dùng 'extended: false'
  // -------------------------

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(port);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
