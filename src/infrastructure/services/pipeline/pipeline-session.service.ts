import { AsyncLocalStorage } from 'node:async_hooks';
import { AwaitableFn } from '@shared/types';

/**
 * Request session storage.
 */
export interface RequestSessionStorage {
    /**
     * Current request session identifier.
     */
    sessionId: string;
}

/**
 * Request session service.
 */
export class PipelineSessionService {
    /**
     * Storage for per-request sessions.
     *
     * @private
     */
    private readonly storage = new AsyncLocalStorage<RequestSessionStorage>();

    /**
     * Call a function within the provided session request.
     *
     * @param sessionId
     * @param fn
     */
    public async isolate<T>(sessionId: string, fn: AwaitableFn<T>) {
        this.storage.enterWith({ sessionId });

        return fn();
    }

    /**
     * Get the current session id inside current request session.
     */
    public current() {
        const store = this.storage.getStore();

        if (!store) {
            return null;
        }

        return store.sessionId;
    }
}
