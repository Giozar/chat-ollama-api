import { Controller, Post, Body, Res, HttpStatus } from '@nestjs/common';
import { LlmService } from './llm.service';
import { ChatDto } from './dto/chat.dto';
import type { Response } from 'express';

@Controller('llm')
export class LlmController {
  constructor(private readonly llmService: LlmService) { }

  @Post('chat')
  async chat(@Body() chatDto: ChatDto) {

    const message = (await this.llmService.chat(chatDto)).message;
    return message;
  }


  @Post('chat-stream')
  async chatStream(@Body() chatDto: ChatDto, @Res() res: Response) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Transfer-Encoding', 'chunked');
    res.status(HttpStatus.OK);

    const stream = await this.llmService.chatStream(chatDto);

    for await (const chunk of stream) {
      const piece = chunk.message.content;
      res.write(piece);
    }

    res.end();
  }
}
