/**
 * Dependency service contract.
 */
export abstract class DependencyServiceContract {
    /**
     * Retrieve a serializable tool descriptor that can be registered with the agent runtime.
     */
    abstract create(): any;
}
