import { registerAs } from "@nestjs/config";

export default registerAs('ai', () => ({
    host: process.env.AI_HOST || 'http://localhost:11434',
    model: process.env.AI_MODEL || 'gemma4:e2b',
}));