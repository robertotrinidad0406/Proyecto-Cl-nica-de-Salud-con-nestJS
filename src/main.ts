import 'dotenv/config';
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter.js'
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';
import { LoggingInterceptor } from './common/logging.interceptor.js';
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  const configservice = app.get(ConfigService);

  app.useGlobalInterceptors(new LoggingInterceptor())
  const config = new DocumentBuilder()
    .setTitle('Clinica de Salud Integral')
    .setDescription('API de la clinica, migrada a NestJS')
    .setVersion('1.0')
    .addTag('clinica')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  app.useGlobalFilters(new PrismaExceptionFilter())
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
