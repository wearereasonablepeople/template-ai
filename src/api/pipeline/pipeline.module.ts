import { PipelineController } from '@api/pipeline/pipeline.controller';
import { Module } from '@nestjs/common';

/**
 * Pipeline module.
 */
@Module({
    controllers: [PipelineController],
})
export class PipelineModule { }
