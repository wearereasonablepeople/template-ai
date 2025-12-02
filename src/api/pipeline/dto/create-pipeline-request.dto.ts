import { Transform } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';
import { randomUUID } from 'node:crypto';

/**
 * Create question.
 */
export class CreatePipelineRequestDto {
    @IsString()
    content: string;

    @IsString()
    @IsOptional()
    sessionId?: string;
}
