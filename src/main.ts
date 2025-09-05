import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionFilter } from './common/filter/all-exception.filter';
import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // loại bỏ field không khai báo DTO
      forbidNonWhitelisted: true, // loại bỏ nếu có field lạ
      transform: true, // auto cast type
    })
  );

  // Global Exception Filter
  app.useGlobalFilters(new AllExceptionFilter());

  // Global Response Interceptor (optional)
  app.useGlobalInterceptors(new TransformResponseInterceptor());


  // Đặt prefix cho tất cả API
  app.setGlobalPrefix('api');

  app.use(helmet()); 3

  const allowedOrigins = (configService.get<string>('ALLOW_DOMAIN') ?? '')
    .split(',')
    .map(origin => origin.trim())
    .filter(origin => origin.length > 0); 

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow Postman, curl
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-discord_access_token'],
  });

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();

// http://localhost:3000/exchange_key/get_keys
