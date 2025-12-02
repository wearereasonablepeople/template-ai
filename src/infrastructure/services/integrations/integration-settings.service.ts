import { OpenAI, OpenAIEmbedding } from '@llamaindex/openai';
import { Settings } from '@llamaindex/core/global';
import { Settings as _Settings } from 'llamaindex';

/**
 * Integration settings service.
 */
export class IntegrationSettingsService {
    /**
     * The embed.
     */
    public embed: OpenAIEmbedding;

    /**
     * The large language model.
     */
    public model: OpenAI;

    /**
     * Set the settings for the large language model to use.
     *
     * @param embed
     * @param model
     */
    public setSettings(embed: OpenAIEmbedding, model: OpenAI): void {
        this.model = model;
        this.embed = embed;

        Settings.llm = model;
        _Settings.llm = model;

        Settings.embedModel = embed;
        _Settings.embedModel = embed;
    }
}
