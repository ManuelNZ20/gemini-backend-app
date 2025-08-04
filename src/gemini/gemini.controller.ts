import { Controller, Get, Post } from '@nestjs/common';
import { GeminiService } from './gemini.service';

@Controller('gemini')
export class GeminiController {
  constructor(private readonly geminiService: GeminiService) {}

  @Get()
  getHelloWorld() {
    const apiKey = process.env.GEMINI_API_KEY;
    return `Hola Mundo ${apiKey}`;
  }

  @Post('basic-prompt')
  async basicPrompt() {
    return await this.geminiService.basicPrompt();
  }
}
