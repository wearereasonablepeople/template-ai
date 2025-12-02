import { HttpService } from '@infrastructure/services/http/http.service';
import { app } from '@warp-org/container';

/**
 * Bootstrap the application.
 */
async function bootstrap() {
    await app(HttpService).bootstrap();
}

/**
 * Start the bootstrap.
 */
void bootstrap();
