import { Injectable } from '@nestjs/common';
import { ChatUseCase } from './use-cases/chat.use-case';
import { ChatDto } from './dto/chat.dto';

@Injectable()
export class LlmService {

  constructor(
    private readonly chatUseCase: ChatUseCase,
  ) { }

  async chat(chatDto: ChatDto) {
    return this.chatUseCase.handleRequest(chatDto.userInput);
  }


  async chatStream(chatDto: ChatDto) {
    return this.chatUseCase.handleRequestStream(chatDto.userInput);
  }
}
