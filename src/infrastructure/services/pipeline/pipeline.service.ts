import { AwaitableFn } from '@shared/types';

/**
 * Pipeline service.
 */
export class PipelineService {
    /**
     * Global concurrency limit.
     *
     * @private
     */
    private readonly concurrency = 3;

    /**
     * Number of active tasks.
     *
     * @private
     */
    private active = 0;

    /**
     * A queue containing a registered requests to be pushed through the pipeline.
     *
     * @private
     */
    private readonly queue: Array<() => void> = [];

    /**
     * Push a request while respecting the global concurrency limit.
     *
     * @param request
     */
    public async push<T>(request: AwaitableFn<T>): Promise<T> {
        await this.acquire();

        try {
            return await request();
        } finally {
            this.release();
        }
    }

    /**
     * Acquire a slot in the pipeline queue.
     *
     * @private
     */
    private async acquire() {
        if (this.active < this.concurrency) {
            this.active++;
            return;
        }

        await new Promise<void>((resolve) => this.queue.push(resolve));
    }

    /**
     * Release a slot in the pipeline queue.
     *
     * @private
     */
    private release() {
        this.active--;
        const next = this.queue.shift();

        if (next) {
            this.active++;
            next();
        }
    }
}
