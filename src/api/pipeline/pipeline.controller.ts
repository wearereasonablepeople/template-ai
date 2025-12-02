import { CreatePipelineRequestDto } from '@api/pipeline/dto/create-pipeline-request.dto';
import { PipelineSessionService } from '@infrastructure/services/pipeline/pipeline-session.service';
import { PipelineService } from '@infrastructure/services/pipeline/pipeline.service';
import { OpenaiService } from '@infrastructure/services/integrations/openai.service';
import { Body, Controller, Logger, Post } from '@nestjs/common';
import { app } from '@warp-org/container';
import { randomUUID } from 'node:crypto';

/**
 * Pipeline controller.
 */
@Controller()
export class PipelineController {
    /**
     * Get pipeline handler.
     *
     * @private
     */
    private get integration() {
        return app(OpenaiService);
    }

    /**
     * Request a resource from our pipeline and provide their responses back.
     *
     * @param body
     */
    @Post()
    public request(@Body() body: CreatePipelineRequestDto) {
        this.integration.bootstrap();

        if (!body.sessionId) {
            Logger.debug('no session id provided and thus no existing session found, creating a new session from request');
        }

        /**
         * Push each incoming request to the queue.
         */
        return app(PipelineService).push(() => {
            /**
             * Bind the integration request to a request session id in the pipeline.
             *
             * If no session id is provided, we generate a new one.
             */
            return app(PipelineSessionService).isolate(body.sessionId ?? randomUUID(), () => this.integration.request(body.content));
        });
    }
}
