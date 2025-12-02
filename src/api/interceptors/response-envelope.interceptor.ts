import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Response as ExpressResponse } from 'express';
import { map } from 'rxjs/operators';

/**
 * Response envelope interceptor.
 */
export class ResponseEnvelopeInterceptor implements NestInterceptor {
    /**
     * Intercept response.
     *
     * @param context
     * @param next
     */
    public intercept(context: ExecutionContext, next: CallHandler) {
        /**
         * Map the response to a standardized envelope structure.
         */
        return next.handle().pipe(
            map((data) => {
                const { statusCode } = context.switchToHttp().getResponse<ExpressResponse>();

                return {
                    statusCode,
                    data,
                };
            }),
        );
    }
}
