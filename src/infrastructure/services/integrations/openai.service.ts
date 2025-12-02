import { IntegrationSettingsService } from '@infrastructure/services/integrations/integration-settings.service';
import { IntegrationServiceContract } from '@domain/contracts/integration-service.contract';
import { OpenAI, OpenAIEmbedding } from '@llamaindex/openai';
import { agent } from '@llamaindex/workflow';
import { app } from '@warp-org/container';

/**
 * OpenAI service.
 */
export class OpenaiService implements IntegrationServiceContract {
    /**
     * Bootstrap the integration.
     */
    public bootstrap() {
        app(IntegrationSettingsService).setSettings(
            new OpenAIEmbedding({
                apiKey: process.env.PIPELINE_OPENAI_API_KEY!,
                model: process.env.PIPELINE_OPENAI_API_EMBEDDING!,
            }),
            new OpenAI({
                temperature: 0,
                apiKey: process.env.PIPELINE_OPENAI_API_KEY!,

                /**
                 * Reasoning models might cause issues with enabling temperature.
                 *
                 * When using temperature, read the docs whether that is compatible with
                 * the used model, as this might cause vague and ambiguous errors.
                 */
                model: process.env.PIPELINE_OPENAI_API_MODEL!,
            }),
        );
    }

    /**
     * Get provider.
     *
     * @private
     */
    private get provider() {
        return agent({
            tools: [],
            verbose: true,
        });
    }

    /**
     * Request a response based on a question from the large language model.
     *
     * @param content
     */
    public async request(content: string) {
        const response = await this.provider.run(content);

        return response.data.message.content as string;
    }
}
