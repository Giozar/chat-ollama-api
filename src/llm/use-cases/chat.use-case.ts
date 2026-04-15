import { Injectable } from "@nestjs/common"; // No olvides el decorador Injectable
import { ConfigService } from "@nestjs/config";
import { Ollama } from "ollama";

@Injectable()
export class ChatUseCase {
    constructor(
        private readonly ollama: Ollama,
        private readonly configService: ConfigService,
    ) { }

    async handleRequest(userInput: string) {
        const model = this.configService.get<string>('ai.model') as string;

        const response = await this.ollama.chat({
            model: model,
            messages: [
                {
                    role: 'system',
                    content: 'Eres un asistente conciso que responde en español'
                },
                { role: 'user', content: userInput }
            ],
            think: false,
            stream: false,
            format: 'json',
            options: {
                num_predict: 1000,
            }
        });
        return response;
    }


    async handleRequestStream(userInput: string) {
        const model = this.configService.get<string>('ai.model') as string;

        const response = await this.ollama.chat({
            model: model,
            messages: [
                {
                    role: 'system',
                    content: 'Eres un asistente conciso que responde en español'
                },
                { role: 'user', content: userInput }
            ],
            think: false,
            stream: true,
            format: 'json',
            options: {
                num_predict: 1000,
            }
        });
        return response;
    }
}