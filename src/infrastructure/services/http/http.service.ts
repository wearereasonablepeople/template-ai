import { NestFactory } from '@nestjs/core';
import { AppModule } from '@api/app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponseEnvelopeInterceptor } from '@api/interceptors/response-envelope.interceptor';

/**
 * Http service.
 */
export class HttpService {
    /**
     * Get the port.
     */
    public get port() {
        return process.env.PORT ?? 3000;
    }

    /**
     * Create the application.
     *
     * The application receives requests and forwards them to the related services.
     */
    public async application() {
        const app = await NestFactory.create(AppModule);

        app.useGlobalPipes(
            new ValidationPipe({
                whitelist: true,
                transform: true,
            }),
        );

        app.enableCors({ origin: true });

        app.useGlobalInterceptors(new ResponseEnvelopeInterceptor());

        return app;
    }

    /**
     * Bootstrap the application.
     */
    public async bootstrap() {
        const app = await this.application();

        await app.listen(this.port);
    }
}
