import { CreatePipelineRequestDto } from '@api/pipeline/dto/create-pipeline-request.dto';
import { OpenaiService } from '@infrastructure/services/integrations/openai.service';
import { Body, Controller, Post } from '@nestjs/common';
import { app } from '@warp-org/container';
import { PipelineService } from '@infrastructure/services/pipeline/pipeline.service';
import { PipelineSessionService } from '@infrastructure/services/pipeline/pipeline-session.service';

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

        /**
         * Push each incoming request to the queue.
         */
        return app(PipelineService).push(() => {
            /**
             * Bind the integration request to a request session id.
             */
            return app(PipelineSessionService).isolate(body.sessionId, () => this.integration.request(body.content));
        });
    }
}
