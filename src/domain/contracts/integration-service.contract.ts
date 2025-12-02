/**
 * Integration contract.
 */
export abstract class IntegrationServiceContract {
    /**
     * Bootstrap the integration.
     */
    public abstract bootstrap(): Promise<void> | void;

    /**
     * Request a response based on a question from the large language model.
     *
     * @param content
     */
    public abstract request(content: string): any;
}
