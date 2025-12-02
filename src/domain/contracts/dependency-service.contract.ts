import { Promisable } from '@shared/types';

/**
 * Dependency service contract.
 */
export abstract class DependencyServiceContract {
    /**
     * Create dependency to be used as a tool for an agent.
     */
    abstract create(): any;

    /**
     * Contain the implementation of the dependency.
     */
    abstract call(): Promisable<any>;
}
