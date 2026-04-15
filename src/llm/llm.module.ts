import { Module } from '@nestjs/common';
import { LlmService } from './llm.service';
import { LlmController } from './llm.controller';
import { ChatUseCase } from './use-cases/chat.use-case';
import { Ollama } from 'ollama';
import { ConfigService } from '@nestjs/config';

@Module({
  controllers: [LlmController],
  providers: [LlmService, ChatUseCase, {
    provide: Ollama,
    useFactory: (configService: ConfigService) => {
      return new Ollama({ host: configService.get<string>('ai.host') });
    },
    inject: [ConfigService],
  }],
})
export class LlmModule { }
