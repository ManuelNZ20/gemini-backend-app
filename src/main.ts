import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api'); // Prefijo de todo mi backend

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
