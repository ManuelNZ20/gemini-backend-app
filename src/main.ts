import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api'); // Prefijo de todo mi backend

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina propiedades no deseadas
      forbidNonWhitelisted: true, // Lanza un error si se envían propiedades no deseadas
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
