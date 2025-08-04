import { Injectable } from '@nestjs/common';

@Injectable()
export class GeminiService {
  async basicPrompt() {
    return { hola: `Saludos desde el servicio` };
  }
}
