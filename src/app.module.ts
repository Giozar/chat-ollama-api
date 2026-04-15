import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import aiConfig from './config/ai.config';
import { LlmModule } from './llm/llm.module';

@Module({
  imports: [LlmModule, ConfigModule.forRoot({
    isGlobal: true,
    load: [aiConfig],
    envFilePath: '.env',
    validationSchema: Joi.object({
      AI_HOST: Joi.string().required(),
      AI_MODEL: Joi.string().required(),
    }),
  })],
})
export class AppModule { }
