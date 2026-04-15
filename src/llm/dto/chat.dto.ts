import { IsNotEmpty, IsString } from "class-validator";

export class ChatDto {
    @IsString()
    @IsNotEmpty()
    userInput: string;
}