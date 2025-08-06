import { GoogleGenAI } from '@google/genai';
import { BasicPromptDto } from '../dtos';

interface Options {
  model?: string;
  systemInstruction?: string;
}

export const basicPromptUseCase = async (
  ai: GoogleGenAI,
  basicPromptDto: BasicPromptDto,
  options?: Options,
) => {
  const {
    model = 'gemini-2.5-flash',
    systemInstruction = `
    Responde únicamente en español
    En formato markdown
    Usa negritas de esta forma __
    Usa el sistema métrico decimal`,
  } = options ?? {};
  const response = await ai.models.generateContent({
    model,
    contents: basicPromptDto.prompt,
    config: {
      systemInstruction,
    },
  });
  return response.text;
};
