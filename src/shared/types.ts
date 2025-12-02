/**
 * Promisable type.
 */
export type Promisable<T> = T | PromiseLike<T>;

/**
 * Might-be asynchronous function type.
 */
export type AwaitableFn<T, U = any> = (...args: U[]) => Promisable<T>;
