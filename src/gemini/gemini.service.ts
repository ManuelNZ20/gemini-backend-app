import { Injectable } from '@nestjs/common';
import { BasicPromptDto } from './dtos';
import { GoogleGenAI } from '@google/genai';
import { basicPromptStreamUseCase, basicPromptUseCase } from './use-cases';

@Injectable()
export class GeminiService {
  private ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  async basicPrompt(basicPromptDto: BasicPromptDto) {
    const response = await basicPromptUseCase(this.ai, basicPromptDto);
    return response;
  }

  async basicPromptStream(basicPromptDto: BasicPromptDto) {
    return basicPromptStreamUseCase(this.ai, basicPromptDto);
  }
}
