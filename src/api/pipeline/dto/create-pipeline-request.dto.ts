import { IsString } from 'class-validator';

/**
 * Create question.
 */
export class CreatePipelineRequestDto {
    @IsString()
    content: string;

    @IsString()
    sessionId: string;
}
