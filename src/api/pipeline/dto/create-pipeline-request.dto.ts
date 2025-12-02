import { IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { randomUUID } from 'node:crypto';

/**
 * Create question.
 */
export class CreatePipelineRequestDto {
    /**
     * The content to process in the pipeline.
     */
    @IsString()
    content: string;

    /**
     * The session id to bind the pipeline request to.
     */
    @IsString()
    @IsOptional()
    @Transform((value) => value ?? randomUUID())
    sessionId: string;
}
