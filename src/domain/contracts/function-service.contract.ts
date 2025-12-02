import { Promisable } from '@shared/types';

/**
 * Function service contract.
 */
export abstract class FunctionServiceContract {
    /**
     * Create function to be used by an agent.
     */
    abstract create(): any;

    /**
     * Contain the implementation of the function.
     *
     * @param args
     */
    abstract call(...args: any[]): Promisable<any>;
}
